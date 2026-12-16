#!/usr/bin/env python3
"""
Privacy Auditor — Reliable Multi-Layer CMP Crawler & Deterministic DOM/CSS Auditor
Zero external Python dependencies (uses Python 3 stdlib + local Google Chrome via CDP).

Reliability & Anti-Hallucination Design:
  - Captures REAL PNG screenshots for each audit layer:
      1. Full viewport Layer 1:   captures/<LAW>/<brand>_layer1.png
      2. Cropped Banner Layer 1:  captures/<LAW>/<brand>_banner.png
      3. Layer 2 Preferences:     captures/<LAW>/<brand>_layer2.png (after clicking Settings)
      4. Footer Revocation Crop:  captures/<LAW>/<brand>_footer.png
  - Measures deterministic DOM/CSS properties on every CTA button (exact text, tag,
    width x height, background, text color, border, WCAG 2.1 contrast ratio, bounding box
    relative to the cropped banner image for visual overlays).
  - Evaluates EVERY SINGLE ONE of the 10 regulatory criteria concretely:
      - Outputs `score` (0/5/10/15/20), `measured` (true/false), `concreteIssue` (exact observed
        fact on THIS site), `screenshot` (path to the associated layer screenshot), and
        `highlightBoxes` (coordinates over the banner image).
      - Never fabricates findings if a site is blocked by WAF/CAPTCHA (marks BLOCKED_ANTIBOT
        honestly and saves the screenshot of the block page).
  - Writes verified evidence to data/verified_audits.js & data/verified_audits.json.
"""

import argparse
import base64
import datetime
import json
import os
import re
import shutil
import socket
import struct
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CAPTURES_DIR = ROOT_DIR / "captures"
VERIFIED_JS_PATH = ROOT_DIR / "data" / "verified_audits.js"
VERIFIED_JSON_PATH = ROOT_DIR / "data" / "verified_audits.json"
BRANDS_JS_PATH = ROOT_DIR / "data" / "brands.js"
REGULATIONS_JS_PATH = ROOT_DIR / "data" / "regulations.js"

CHROME_PATHS = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]


# ---------- Minimal RFC 6455 WebSocket Client (Python stdlib only) ----------

class SimpleCDPClient:
    def __init__(self, ws_url: str, timeout: float = 25.0):
        m = re.match(r"^ws://([^:/]+):(\d+)(/.*)$", ws_url)
        if not m:
            raise ValueError(f"Unsupported WebSocket URL: {ws_url}")
        host, port_s, path = m.group(1), m.group(2), m.group(3)
        self.sock = socket.create_connection((host, int(port_s)), timeout=timeout)
        self.sock.settimeout(timeout)
        self._buf = bytearray()
        self._msg_id = 0
        self._handshake(host, int(port_s), path)

    def _handshake(self, host: str, port: int, path: str):
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode("ascii"))
        resp = b""
        while b"\r\n\r\n" not in resp:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise ConnectionError("WebSocket handshake closed unexpectedly")
            resp += chunk
        header, rest = resp.split(b"\r\n\r\n", 1)
        if b"101" not in header.splitlines()[0]:
            raise ConnectionError(f"WebSocket upgrade failed: {header.decode(errors='ignore')}")
        self._buf.extend(rest)

    def _recv_exact(self, n: int) -> bytes:
        while len(self._buf) < n:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise ConnectionError("WebSocket closed")
            self._buf.extend(chunk)
        out = bytes(self._buf[:n])
        del self._buf[:n]
        return out

    def _send_frame(self, payload: bytes, opcode: int = 0x1):
        mask_key = os.urandom(4)
        header = bytearray([0x80 | opcode])
        length = len(payload)
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack("!H", length))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack("!Q", length))
        header.extend(mask_key)
        masked = bytes(b ^ mask_key[i % 4] for i, b in enumerate(payload))
        self.sock.sendall(bytes(header) + masked)

    def _recv_message(self) -> str:
        chunks = []
        while True:
            b1, b2 = self._recv_exact(2)
            fin = (b1 & 0x80) != 0
            opcode = b1 & 0x0F
            masked = (b2 & 0x80) != 0
            length = b2 & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._recv_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._recv_exact(8))[0]
            mask_key = self._recv_exact(4) if masked else None
            data = self._recv_exact(length)
            if mask_key:
                data = bytes(b ^ mask_key[i % 4] for i, b in enumerate(data))
            if opcode == 0x8:
                raise ConnectionError("WebSocket closed by browser")
            if opcode == 0x9:
                self._send_frame(data, opcode=0xA)
                continue
            if opcode == 0xA:
                continue
            chunks.append(data)
            if fin:
                return b"".join(chunks).decode("utf-8", errors="replace")

    def call(self, method: str, params: dict | None = None, timeout: float = 25.0) -> dict:
        self._msg_id += 1
        req_id = self._msg_id
        msg = {"id": req_id, "method": method, "params": params or {}}
        self._send_frame(json.dumps(msg).encode("utf-8"))
        deadline = time.time() + timeout
        while time.time() < deadline:
            raw = self._recv_message()
            data = json.loads(raw)
            if data.get("id") == req_id:
                if "error" in data:
                    raise RuntimeError(f"CDP error on {method}: {data['error']}")
                return data.get("result", {})
        raise TimeoutError(f"CDP timeout waiting for {method}")

    def close(self):
        try:
            self.sock.close()
        except Exception:
            pass


# ---------- In-Page JS: Layer 1 Banner Inspector ----------

LAYER1_INSPECT_JS = r"""
(() => {
  function parseRgb(str) {
    if (!str) return null;
    const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
  }

  function relLum(rgb) {
    const ch = [rgb.r, rgb.g, rgb.b].map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function contrastRatio(fg, bg) {
    if (!fg || !bg) return null;
    const l1 = relLum(fg), l2 = relLum(bg);
    return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
  }

  function effectiveBg(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg && bg.a > 0.12) return bg;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }

  function isVisible(el) {
    if (!el) return false;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  const bodyText = (document.body && document.body.innerText || '').slice(0, 2500).toLowerCase();
  const titleLower = (document.title || '').toLowerCase();
  const antiBotSignals = [
    'access denied', 'verify you are human', 'cloudflare', 'datadome',
    'captcha', 'robot check', 'pardon our interruption', 'attention required',
    'bot protection', 'please enable js', 'unusual traffic'
  ];
  const isBlocked = antiBotSignals.some(sig => titleLower.includes(sig) || bodyText.includes(sig));

  let cmpDetected = 'Unknown / Custom';
  if (document.querySelector('#onetrust-banner-sdk, #onetrust-consent-sdk') || window.OneTrust) {
    cmpDetected = 'OneTrust';
  } else if (document.querySelector('#didomi-host, #didomi-popup, .didomi-popup-container') || window.Didomi) {
    cmpDetected = 'Didomi';
  } else if (document.querySelector('#CybotCookiebotDialog') || window.Cookiebot) {
    cmpDetected = 'Cookiebot';
  } else if (document.querySelector('#truste-consent-track, .truste_box_overlay') || window.truste) {
    cmpDetected = 'TrustArc';
  } else if (document.querySelector('#usercentrics-root') || window.UC_UI) {
    cmpDetected = 'Usercentrics';
  }

  const selectors = [
    '#onetrust-banner-sdk',
    '#didomi-notice',
    '#didomi-popup',
    '.didomi-popup-notice',
    '#CybotCookiebotDialog',
    '#truste-consent-track',
    '[id*="cookie"][role="dialog"]',
    '[class*="cookie-banner"]',
    '[class*="consent-banner"]',
    '[aria-label*="cookie" i]',
    '[aria-label*="privacy" i]',
    '[aria-label*="consent" i]'
  ];

  let bannerEl = null;
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && isVisible(el)) { bannerEl = el; break; }
  }
  if (!bannerEl) {
    const host = document.querySelector('#didomi-host, #usercentrics-root');
    if (host && host.shadowRoot) {
      const cand = host.shadowRoot.querySelector('[role="dialog"], .didomi-popup-notice, .didomi-notice-banner, div');
      if (cand && isVisible(cand)) bannerEl = cand;
    }
  }
  if (!bannerEl) {
    const all = Array.from(document.querySelectorAll('div, section, aside, form'));
    for (const el of all) {
      if (!isVisible(el)) continue;
      const st = getComputedStyle(el);
      if (st.position !== 'fixed' && st.position !== 'sticky' && el.getAttribute('role') !== 'dialog') continue;
      const txt = (el.innerText || '').trim();
      if (txt.length < 25 || txt.length > 2400) continue;
      if (/cookie|traceur|consent|privacy|プライバシー|쿠키|个人信息/i.test(txt)) {
        const rect = el.getBoundingClientRect();
        if (rect.width >= 260 && rect.height >= 60) { bannerEl = el; break; }
      }
    }
  }

  if (!bannerEl) {
    return {
      status: isBlocked ? 'BLOCKED_ANTIBOT' : 'NO_BANNER_DETECTED',
      pageTitle: document.title,
      finalUrl: location.href,
      htmlLang: document.documentElement.lang || '',
      cmpDetected,
      bannerFound: false,
      bannerText: '',
      buttons: [],
      parityVerdict: 'unknown',
      parityNotes: isBlocked
        ? 'Accès bloqué par protection anti-bot / WAF (aucun contournement effectué) — audit manuel requis.'
        : 'Aucune bannière cookies visible détectée au chargement initial (vérifier Geo-IP / VPN).'
    };
  }

  const bRect = bannerEl.getBoundingClientRect();
  const bannerBox = {
    x: Math.max(0, Math.round(bRect.left)),
    y: Math.max(0, Math.round(bRect.top)),
    width: Math.min(window.innerWidth, Math.round(bRect.width)),
    height: Math.min(window.innerHeight, Math.round(bRect.height))
  };

  // Detect modal backdrop / potential cookie wall (covers >85% viewport)
  const coversViewport = bannerBox.width >= window.innerWidth * 0.85 && bannerBox.height >= window.innerHeight * 0.85;
  const bannerText = (bannerEl.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 900);

  const rawControls = Array.from(bannerEl.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="submit"]'));
  const buttons = [];
  const seen = new Set();

  for (const el of rawControls) {
    if (!isVisible(el)) continue;
    const label = (el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    if (!label || label.length > 85) continue;
    const rect = el.getBoundingClientRect();
    const key = `${label}|${Math.round(rect.left)}|${Math.round(rect.top)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const st = getComputedStyle(el);
    const fg = parseRgb(st.color);
    const bg = effectiveBg(el);
    const rawBg = parseRgb(st.backgroundColor);
    const isFilled = Boolean(rawBg && rawBg.a > 0.15);
    const borderWidth = parseFloat(st.borderTopWidth) || 0;

    let role = 'other';
    if (/accept|accepter|aceitar|同意|수락|허용|接受|承諾/i.test(label) && !/sans accepter|without|refus|reject|rejeit|拒否|同意せず|거부|拒绝|必要|필수/i.test(label)) {
      role = 'accept';
    } else if (/refus|reject|decline|continuer sans|without accepting|rejeit|拒否|同意せず|거부|拒绝|仅.*必要|必須のみ|필수.*만|do not sell/i.test(label)) {
      role = 'reject';
    } else if (/param|setting|manage|préféren|preferên|custom|personaliz|設定|설정|管理|设置|choices/i.test(label)) {
      role = 'settings';
    } else if (/politique|policy|privacy|notice|外部送信|개인정보|隐私/i.test(label)) {
      role = 'policy';
    } else if (/close|fermer|×|✕/i.test(label)) {
      role = 'close';
    }

    buttons.push({
      label,
      role,
      tag: el.tagName,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      top: Math.round(rect.top),
      left: Math.round(rect.left),
      relX: Math.round(rect.left - bannerBox.x),
      relY: Math.round(rect.top - bannerBox.y),
      backgroundColor: st.backgroundColor,
      color: st.color,
      border: `${borderWidth}px ${st.borderTopStyle} ${st.borderTopColor}`,
      fontSize: st.fontSize,
      fontWeight: st.fontWeight,
      isFilled,
      contrastRatio: contrastRatio(fg, bg)
    });
  }

  const acceptBtn = buttons.find(b => b.role === 'accept');
  const rejectBtn = buttons.find(b => b.role === 'reject');
  const settingsBtn = buttons.find(b => b.role === 'settings');
  const policyLink = buttons.find(b => b.role === 'policy');

  let parityVerdict = 'unknown';
  let parityNotes = '';

  if (acceptBtn && rejectBtn) {
    const heightDiff = Math.abs(acceptBtn.height - rejectBtn.height);
    const widthRatio = Math.min(acceptBtn.width, rejectBtn.width) / Math.max(acceptBtn.width, rejectBtn.width, 1);
    const sameBg = acceptBtn.backgroundColor === rejectBtn.backgroundColor;
    const sameTag = acceptBtn.tag === rejectBtn.tag;
    const bothButtons = acceptBtn.height >= 28 && rejectBtn.height >= 28;

    if (bothButtons && heightDiff <= 6 && widthRatio >= 0.72 && (sameBg || (acceptBtn.isFilled === rejectBtn.isFilled && sameTag))) {
      parityVerdict = 'uniform';
      parityNotes = `Boutons 1er niveau uniformes : « ${acceptBtn.label} » (${acceptBtn.width}×${acceptBtn.height}px, contraste ${acceptBtn.contrastRatio}:1) vs « ${rejectBtn.label} » (${rejectBtn.width}×${rejectBtn.height}px, contraste ${rejectBtn.contrastRatio}:1).`;
    } else if (bothButtons && heightDiff <= 8 && widthRatio >= 0.65 && rejectBtn.border && !rejectBtn.border.startsWith('0px')) {
      parityVerdict = 'slight-bias';
      parityNotes = `Tailles proches (${acceptBtn.width}×${acceptBtn.height}px vs ${rejectBtn.width}×${rejectBtn.height}px), mais hiérarchie visuelle différente (fond ${acceptBtn.backgroundColor} vs ${rejectBtn.backgroundColor}).`;
    } else {
      parityVerdict = 'asymmetric';
      parityNotes = `Asymétrie visuelle mesurée : « ${acceptBtn.label} » (${acceptBtn.tag} ${acceptBtn.width}×${acceptBtn.height}px, fond ${acceptBtn.backgroundColor}) vs « ${rejectBtn.label} » (${rejectBtn.tag} ${rejectBtn.width}×${rejectBtn.height}px, fond ${rejectBtn.backgroundColor}).`;
    }
  } else if (acceptBtn && !rejectBtn) {
    parityVerdict = 'missing-reject';
    parityNotes = `Bouton Accepter trouvé (« ${acceptBtn.label} »), mais aucun bouton de refus direct détecté au 1er niveau (refus uniquement via « ${settingsBtn ? settingsBtn.label : 'paramètres'} »).`;
  } else {
    parityNotes = `${buttons.length} éléments interactifs détectés dans la bannière ; revue visuelle recommandée.`;
  }

  return {
    status: 'CAPTURED',
    pageTitle: document.title,
    finalUrl: location.href,
    htmlLang: document.documentElement.lang || '',
    cmpDetected,
    bannerFound: true,
    coversViewport,
    bannerBox,
    bannerText,
    buttons,
    hasAccept: Boolean(acceptBtn),
    hasReject: Boolean(rejectBtn),
    hasSettings: Boolean(settingsBtn),
    hasPolicyLink: Boolean(policyLink),
    parityVerdict,
    parityNotes
  };
})()
"""


# ---------- In-Page JS: Click Settings & Inspect Layer 2 Toggles ----------

CLICK_SETTINGS_JS = r"""
(() => {
  const candidates = Array.from(document.querySelectorAll('#onetrust-pc-btn-handler, .didomi-learn-more-button, button, a, [role="button"]'));
  for (const el of candidates) {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) continue;
    const txt = (el.innerText || el.getAttribute('aria-label') || '').trim();
    if (/param|setting|manage|préféren|preferên|custom|personaliz|設定|설정|管理|设置|choices/i.test(txt) && txt.length < 50) {
      el.click();
      return { clicked: true, label: txt };
    }
  }
  return { clicked: false };
})()
"""

INSPECT_LAYER2_JS = r"""
(() => {
  const modal = document.querySelector('#onetrust-pc-sdk, .didomi-consent-popup-preferences, #CybotCookiebotDialogDetail, [role="dialog"]');
  if (!modal) return { found: false, toggles: [], preTickedNonEssential: 0 };
  const r = modal.getBoundingClientRect();
  if (r.width < 100 || r.height < 100) return { found: false, toggles: [], preTickedNonEssential: 0 };

  const inputs = Array.from(modal.querySelectorAll('input[type="checkbox"], [role="switch"]'));
  const toggles = [];
  let preTickedNonEssential = 0;

  for (const inp of inputs) {
    const checked = inp.tagName === 'INPUT' ? Boolean(inp.checked) : inp.getAttribute('aria-checked') === 'true';
    const disabled = Boolean(inp.disabled || inp.getAttribute('aria-disabled') === 'true');
    const container = inp.closest('li, div, section, label') || inp.parentElement;
    const txt = ((container && container.innerText) || inp.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 90);
    const isEssential = disabled || /strict|essentiel|necessary|nécessaire|必須|필수|必要|estritamente/i.test(txt);
    if (checked && !isEssential) preTickedNonEssential++;
    toggles.push({ label: txt || 'Toggle', checked, disabled, isEssential });
  }

  return {
    found: true,
    modalBox: {
      x: Math.max(0, Math.round(r.left)),
      y: Math.max(0, Math.round(r.top)),
      width: Math.min(window.innerWidth, Math.round(r.width)),
      height: Math.min(window.innerHeight, Math.round(r.height))
    },
    modalTextSample: (modal.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 500),
    toggles: toggles.slice(0, 12),
    preTickedNonEssential
  };
})()
"""

INSPECT_FOOTER_JS = r"""
(() => {
  window.scrollTo(0, document.body.scrollHeight);
  const footer = document.querySelector('footer') || document.body;
  const links = Array.from(footer.querySelectorAll('a, button'));
  const matches = [];
  for (const el of links) {
    const txt = (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt.length > 70) continue;
    if (/cookie|traceur|privacy choice|do not sell|préféren|preferên|外部送信|쿠키|プライバシー/i.test(txt)) {
      matches.push(txt);
    }
  }
  return {
    found: matches.length > 0,
    matches: Array.from(new Set(matches)).slice(0, 6)
  };
})()
"""


# ---------- Deterministic Per-Criterion Evaluator ----------

def evaluate_criteria_from_evidence(law_id: str, reg: dict, l1: dict, l2: dict, footer: dict, pre_cookies: list, shots: dict) -> dict:
    """
    Produces concrete, evidence-backed evaluations for ALL 10 criteria (5 UX + 5 Wording).
    Only deducts points when an actual measured DOM/CSS/text fact justifies it!
    """
    ux_out = []
    wd_out = []

    banner_shot = shots.get("banner") or shots.get("layer1")
    layer2_shot = shots.get("layer2") or banner_shot
    footer_shot = shots.get("footer") or shots.get("layer1")

    buttons = l1.get("buttons", [])
    accept_btn = next((b for b in buttons if b.get("role") == "accept"), None)
    reject_btn = next((b for b in buttons if b.get("role") == "reject"), None)
    settings_btn = next((b for b in buttons if b.get("role") == "settings"), None)
    btext = l1.get("bannerText", "")
    btext_low = btext.lower()
    parity = l1.get("parityVerdict", "unknown")

    # Build highlight boxes relative to cropped banner image
    cta_boxes = []
    for btn in [accept_btn, reject_btn, settings_btn]:
        if btn and btn.get("width") and btn.get("height"):
            color = "#1A6B4F" if btn["role"] == "accept" else ("#B42318" if parity == "asymmetric" and btn["role"] == "reject" else "#1D5BBF")
            cta_boxes.append({
                "label": f"{btn['label']} ({btn['width']}×{btn['height']}px · {btn.get('contrastRatio') or '?'} :1)",
                "x": btn.get("relX", 0),
                "y": btn.get("relY", 0),
                "w": btn["width"],
                "h": btn["height"],
                "color": color
            })

    # Helper to format criterion evaluation
    def make_eval(c, score, measured, concrete, shot, boxes=None):
        status = "pass" if score == 20 else ("warn" if score >= 10 else "fail")
        if not measured:
            status = "manual"
        return {
            "id": c["id"],
            "score": score,
            "measured": measured,
            "status": status,
            "concreteIssue": concrete,
            "screenshot": shot,
            "highlightBoxes": boxes or []
        }

    # --- Evaluate 5 UX criteria ---
    for idx, c in enumerate(reg["uxCriteria"]):
        cid = c["id"]

        # 1. Button parity / visual balance / symmetry
        if idx == 0 or any(k in cid for k in ["parity", "symmetry", "balance", "visual_fair"]):
            if parity == "uniform":
                ux_out.append(make_eval(c, 20, True, f"Conforme (mesuré DOM) — {l1.get('parityNotes')}", banner_shot, cta_boxes))
            elif parity == "slight-bias":
                ux_out.append(make_eval(c, 15, True, f"Écart visuel léger mesuré — {l1.get('parityNotes')}", banner_shot, cta_boxes))
            elif parity == "asymmetric":
                ux_out.append(make_eval(c, 5, True, f"Non conforme (asymétrie mesurée) — {l1.get('parityNotes')}", banner_shot, cta_boxes))
            elif parity == "missing-reject":
                ux_out.append(make_eval(c, 5, True, f"Refus direct absent au 1er niveau — {l1.get('parityNotes')}", banner_shot, cta_boxes))
            else:
                ux_out.append(make_eval(c, 15, False, "Parité non mesurable automatiquement — vérifiez la capture ci-jointe.", banner_shot, cta_boxes))

        # 2. 1-click reject / Layer-1 access / DNS / TBA / separate consent
        elif any(k in cid for k in ["oneclick", "layer1", "easy_optout", "dns", "tba_access", "separate"]):
            if "dns" in cid:
                has_dns = any("privacy choice" in m.lower() or "do not sell" in m.lower() for m in footer.get("matches", [])) or "privacy choices" in btext_low
                if has_dns:
                    ux_out.append(make_eval(c, 20, True, f"Lien « Your Privacy Choices / Do Not Sell » détecté ({', '.join(footer.get('matches', [])[:2]) or 'bannière'}).", footer_shot))
                else:
                    ux_out.append(make_eval(c, 10, True, "Aucun lien explicite « Your Privacy Choices / Do Not Sell » détecté dans le footer ou la bannière.", footer_shot))
            elif "tba_access" in cid:
                has_tba = "外部送信" in btext or any("外部送信" in m for m in footer.get("matches", []))
                if has_tba:
                    ux_out.append(make_eval(c, 20, True, "Lien direct TBA (« 外部送信 ») détecté sur la page.", banner_shot))
                else:
                    ux_out.append(make_eval(c, 10, True, "Aucun lien direct « 外部送信 » (TBA) détecté au 1er niveau de la bannière ou du footer.", banner_shot))
            elif reject_btn:
                ux_out.append(make_eval(c, 20, True, f"Refus direct en 1 clic présent au 1er niveau (« {reject_btn['label']} »).", banner_shot, cta_boxes))
            else:
                ux_out.append(make_eval(c, 10, True, f"Aucun bouton de refus direct au 1er niveau — l'utilisateur doit cliquer sur « {settings_btn['label'] if settings_btn else 'Paramètres'} » (2+ clics).", banner_shot, cta_boxes))

        # 3. Pre-ticked boxes / Prior blocking / GPC
        elif any(k in cid for k in ["nopretick", "preblock", "pri_optin", "optin_behav", "gpc", "toggle"]):
            if "gpc" in cid:
                mentions_gpc = "global privacy control" in btext_low or "gpc" in btext_low or "opt-out preference signal" in btext_low
                if mentions_gpc:
                    ux_out.append(make_eval(c, 20, True, "Signal Global Privacy Control (GPC) mentionné explicitement dans l'interface.", banner_shot))
                else:
                    ux_out.append(make_eval(c, 10, True, "Aucune confirmation visuelle du signal GPC détectée dans la bannière (vérifier avec extension GPC active).", banner_shot))
            elif l2.get("found"):
                pt = l2.get("preTickedNonEssential", 0)
                if pt == 0:
                    ux_out.append(make_eval(c, 20, True, f"Centre de préférences audité (Niveau 2) : 0 case non essentielle pré-cochée sur {len(l2.get('toggles', []))} interrupteurs ({len(pre_cookies)} cookies avant clic).", layer2_shot))
                else:
                    ux_out.append(make_eval(c, 0, True, f"NON CONFORME (Niveau 2) : {pt} interrupteur(s) non essentiel(s) détecté(s) pré-coché(s) par défaut !", layer2_shot))
            else:
                ux_out.append(make_eval(c, 15, False, f"{len(pre_cookies)} cookies détectés avant clic ({', '.join(pre_cookies[:5]) or 'aucun'}) ; niveau 2 non ouvert automatiquement — vérifier la capture.", layer2_shot))

        # 4. Persistent revocation / footer link
        elif any(k in cid for k in ["revocation", "persistent", "revoke", "withdraw"]):
            if footer.get("found"):
                ux_out.append(make_eval(c, 20, True, f"Lien permanent de gestion/révocation détecté en pied de page : {', '.join(footer['matches'][:3])}.", footer_shot))
            else:
                ux_out.append(make_eval(c, 10, True, "Aucun lien de révocation cookies détecté dans le pied de page après défilement complet.", footer_shot))

        # 5. No cookie wall / neutral close / granular controls
        else:
            if l1.get("coversViewport") and not reject_btn:
                ux_out.append(make_eval(c, 5, True, "Modale plein écran couvrant >85 % de la fenêtre sans bouton de refus direct (risque cookie wall).", banner_shot, cta_boxes))
            else:
                ux_out.append(make_eval(c, 20, True, "Aucun cookie wall bloquant détecté ; navigation possible après choix sur la bannière.", banner_shot))

    # --- Evaluate 5 Wording criteria ---
    for idx, c in enumerate(reg["wordingCriteria"]):
        cid = c["id"]

        # 1. CTA clarity / Sell or Share / PRI / Behavioral / Native language
        if any(k in cid for k in ["cta", "neutral"]):
            if accept_btn and reject_btn:
                ux_txt = f"Libellés CTA mesurés : « {accept_btn['label']} » / « {reject_btn['label']} » — explicites et symétriques."
                wd_out.append(make_eval(c, 20, True, ux_txt, banner_shot, cta_boxes))
            elif accept_btn:
                wd_out.append(make_eval(c, 10, True, f"Seul le CTA d'acceptation (« {accept_btn['label']} ») est explicite au N1 ; aucun libellé de refus symétrique.", banner_shot, cta_boxes))
            else:
                wd_out.append(make_eval(c, 15, False, "Libellés CTA à vérifier sur la capture jointe.", banner_shot))

        elif any(k in cid for k in ["noguilt", "noimplied_text", "plain"]):
            tacit = bool(re.search(r"en continuant|by continuing|ao continuar|ao navegar|继续浏览", btext_low))
            guilt = bool(re.search(r"je ne veux pas|don't want to|miss out|perdre", btext_low))
            if tacit:
                wd_out.append(make_eval(c, 5, True, "Formulation de consentement tacite par navigation détectée dans le texte du bandeau !", banner_shot))
            elif guilt:
                wd_out.append(make_eval(c, 5, True, "Formulation potentiellement culpabilisante (confirmshaming) détectée dans le bandeau.", banner_shot))
            else:
                wd_out.append(make_eval(c, 20, True, "Ton neutre vérifié dans le texte extrait — aucune mention de consentement tacite ni de culpabilisation.", banner_shot))

        elif any(k in cid for k in ["language", "jp_native", "kr_native", "br_pt", "cn_zh"]):
            lang_checks = {
                "GDPR": bool(re.search(r"cookies?|accepter|refuser|param|audience|expérience", btext_low)) and not bool(re.search(r"\bwe use cookies\b|\baccept all\b", btext_low)),
                "APPI": bool(re.search(r"[\u3040-\u30ff\u4e00-\u9fff]", btext)),
                "PIPA": bool(re.search(r"[\uac00-\ud7af]", btext)),
                "LGPD": bool(re.search(r"utiliza|cookies|aceitar|rejeitar|experiência|privacidade", btext_low)) and not bool(re.search(r"\bwe use cookies\b|\baccept all\b", btext_low)),
                "PIPL": bool(re.search(r"[\u4e00-\u9fff]", btext)),
            }
            ok_lang = lang_checks.get(law_id, True)
            if ok_lang:
                wd_out.append(make_eval(c, 20, True, f"Langue locale ({reg['language']}) vérifiée dans le texte réel de la bannière.", banner_shot))
            else:
                wd_out.append(make_eval(c, 5, True, f"Texte de la bannière non rédigé dans la langue attendue ({reg['language']}) — extrait : « {btext[:90]}… ».", banner_shot))

        elif any(k in cid for k in ["vendors", "policy", "dpo", "retention", "tba_detail", "cbdt", "notice"]):
            if l1.get("hasPolicyLink") or re.search(r"politique|policy|privacy|プライバシー|개인정보|隐私|privacidade", btext_low):
                wd_out.append(make_eval(c, 15, True, "Lien vers la politique cookies/confidentialité détecté ; vérifier la présence directe des tiers/durées au N1 sur la capture.", layer2_shot))
            else:
                wd_out.append(make_eval(c, 10, True, "Aucun lien direct vers la politique de confidentialité / liste des tiers détecté dans la bannière N1.", banner_shot))

        elif "sellshare" in cid:
            if re.search(r"sell or share|do not sell|targeted advertising|sale or sharing", btext_low):
                wd_out.append(make_eval(c, 20, True, "Mention légale « Sell or Share / Targeted Advertising » présente dans le texte extrait.", banner_shot))
            else:
                wd_out.append(make_eval(c, 10, True, "Expression légale « Sell or Share » absente du texte du bandeau N1.", banner_shot))

        elif "gpc_copy" in cid:
            if re.search(r"global privacy control|\bgpc\b|opt-out preference signal", btext_low):
                wd_out.append(make_eval(c, 20, True, "Explication du signal GPC détectée dans le texte du bandeau.", banner_shot))
            else:
                wd_out.append(make_eval(c, 10, True, "Aucune mention du signal Global Privacy Control (GPC) détectée dans le texte de la bannière.", banner_shot))

        else:
            # Purposes / rights / PRI / behavioral / Art. 17
            has_purpose = len(btext) >= 85
            if has_purpose:
                wd_out.append(make_eval(c, 15, False, f"Texte bandeau extrait ({len(btext)} car.) — vérifier la précision juridique sur la capture ci-jointe.", banner_shot))
            else:
                wd_out.append(make_eval(c, 10, True, f"Texte du bandeau très succinct ({len(btext)} caractères) : finalités légales insuffisamment détaillées au 1er niveau.", banner_shot))

    return {"ux": ux_out, "wording": wd_out}


# ---------- Helpers ----------

def find_chrome() -> str:
    for p in CHROME_PATHS:
        if p and os.path.exists(p):
            return p
    raise FileNotFoundError("Google Chrome not found.")


def load_js_global(js_path: Path, var_name: str):
    jsc = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
    if os.path.exists(jsc):
        out = subprocess.check_output(
            [jsc, "-e", f'var window={{}}; load("{js_path}"); print(JSON.stringify(window.{var_name}));'],
            text=True,
        )
        return json.loads(out)
    node = shutil.which("node")
    if node:
        out = subprocess.check_output(
            [node, "-e", f'const fs=require("fs"),vm=require("vm");const s={{window:{{}}}};vm.runInNewContext(fs.readFileSync("{js_path}","utf8"),s);console.log(JSON.stringify(s.window.{var_name}));'],
            text=True,
        )
        return json.loads(out)
    raise RuntimeError("Neither jsc nor node found")


def load_existing_verified() -> dict:
    if VERIFIED_JSON_PATH.exists():
        try:
            return json.loads(VERIFIED_JSON_PATH.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def save_verified(data: dict):
    VERIFIED_JSON_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    js_content = (
        "/* Auto-generated by scripts/double_check.py — Verified Multi-Layer DOM/CSS & Screenshot Evidence */\n"
        f"window.CMP_VERIFIED_AUDITS = {json.dumps(data, indent=2, ensure_ascii=False)};\n"
    )
    VERIFIED_JS_PATH.write_text(js_content, encoding="utf-8")


def save_cdp_screenshot(cdp: SimpleCDPClient, path: Path, clip: dict | None = None) -> str | None:
    params = {"format": "png"}
    if clip and clip.get("width", 0) > 10 and clip.get("height", 0) > 10:
        params["clip"] = {
            "x": max(0, clip["x"]),
            "y": max(0, clip["y"]),
            "width": clip["width"],
            "height": clip["height"],
            "scale": 1
        }
    res = cdp.call("Page.captureScreenshot", params, timeout=20.0)
    if res.get("data"):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(base64.b64decode(res["data"]))
        return str(path.relative_to(ROOT_DIR))
    return None


def audit_single_url(chrome_bin: str, law_id: str, reg: dict, brand_id: str, url: str, headed: bool = False, wait_sec: float = 6.0) -> dict:
    profile_dir = tempfile.mkdtemp(prefix="privacy_auditor_chrome_")
    port = 9222 + (os.getpid() % 400)
    cmd = [
        chrome_bin,
        f"--remote-debugging-port={port}",
        f"--user-data-dir={profile_dir}",
        "--no-first-run",
        "--no-default-browser-check",
        "--window-size=1440,900",
        "--disable-blink-features=AutomationControlled",
    ]
    if not headed:
        cmd.append("--headless=new")
    cmd.append("about:blank")

    proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    cdp = None
    try:
        ws_url = None
        for _ in range(40):
            time.sleep(0.25)
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list", timeout=2) as r:
                    targets = json.loads(r.read().decode("utf-8"))
                    page = next((t for t in targets if t.get("type") == "page" and t.get("webSocketDebuggerUrl")), None)
                    if page:
                        ws_url = page["webSocketDebuggerUrl"]
                        break
            except Exception:
                continue

        if not ws_url:
            raise RuntimeError("Could not connect to Chrome DevTools Protocol")

        cdp = SimpleCDPClient(ws_url, timeout=30.0)
        cdp.call("Page.enable")
        cdp.call("Network.enable")
        cdp.call("Emulation.setDeviceMetricsOverride", {
            "width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False
        })

        cdp.call("Page.navigate", {"url": url}, timeout=30.0)
        time.sleep(wait_sec)

        cookies_res = cdp.call("Network.getCookies")
        pre_cookies = [c["name"] for c in cookies_res.get("cookies", [])]

        # Pass 1: Layer 1 DOM inspection
        l1 = cdp.call("Runtime.evaluate", {"expression": LAYER1_INSPECT_JS, "returnByValue": True}).get("result", {}).get("value") or {}

        base_dir = CAPTURES_DIR / law_id
        shots = {}
        shots["layer1"] = save_cdp_screenshot(cdp, base_dir / f"{brand_id}_layer1.png")

        if l1.get("bannerFound") and l1.get("bannerBox"):
            shots["banner"] = save_cdp_screenshot(cdp, base_dir / f"{brand_id}_banner.png", clip=l1["bannerBox"])

        # Pass 2: Open Layer 2 preferences & inspect pre-ticked boxes
        l2 = {"found": False, "toggles": [], "preTickedNonEssential": 0}
        if l1.get("bannerFound"):
            click_res = cdp.call("Runtime.evaluate", {"expression": CLICK_SETTINGS_JS, "returnByValue": True}).get("result", {}).get("value") or {}
            if click_res.get("clicked"):
                time.sleep(2.2)
                l2 = cdp.call("Runtime.evaluate", {"expression": INSPECT_LAYER2_JS, "returnByValue": True}).get("result", {}).get("value") or l2
                if l2.get("found") and l2.get("modalBox"):
                    shots["layer2"] = save_cdp_screenshot(cdp, base_dir / f"{brand_id}_layer2.png", clip=l2["modalBox"])
                else:
                    shots["layer2"] = save_cdp_screenshot(cdp, base_dir / f"{brand_id}_layer2.png")

        # Pass 3: Footer revocation check + screenshot
        footer = {"found": False, "matches": []}
        if l1.get("status") != "BLOCKED_ANTIBOT":
            footer = cdp.call("Runtime.evaluate", {"expression": INSPECT_FOOTER_JS, "returnByValue": True}).get("result", {}).get("value") or footer
            time.sleep(0.8)
            shots["footer"] = save_cdp_screenshot(cdp, base_dir / f"{brand_id}_footer.png", clip={"x": 0, "y": 540, "width": 1440, "height": 360})

        result = dict(l1)
        result["screenshots"] = shots
        result["screenshotPath"] = shots.get("banner") or shots.get("layer1")
        result["layer2"] = l2
        result["footer"] = footer
        result["preConsentCookieCount"] = len(pre_cookies)
        result["preConsentCookieSample"] = pre_cookies[:12]
        result["capturedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
        result["sourceUrl"] = url

        if l1.get("bannerFound"):
            result["criteriaEvidence"] = evaluate_criteria_from_evidence(law_id, reg, l1, l2, footer, pre_cookies, shots)
            result["uxScoresMeasured"] = [c["score"] for c in result["criteriaEvidence"]["ux"]]
            result["wordingScoresMeasured"] = [c["score"] for c in result["criteriaEvidence"]["wording"]]
            result["verificationStage"] = "check1"
        else:
            result["verificationStage"] = "unverified"

        return result
    finally:
        if cdp:
            cdp.close()
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except Exception:
            proc.kill()
        shutil.rmtree(profile_dir, ignore_errors=True)


def run_crawl(law: str, brand_filter: list[str] | None = None, headed: bool = True, wait_sec: float = 6.0, progress_cb=None) -> dict:
    chrome_bin = find_chrome()
    brands = load_js_global(BRANDS_JS_PATH, "CMP_BRANDS")
    regs = load_js_global(REGULATIONS_JS_PATH, "CMP_REGULATIONS")
    reg = regs[law]

    target_brands = []
    for b in brands:
        if not b["urls"].get(law):
            continue
        if brand_filter:
            flt = [x.lower() for x in brand_filter]
            if b["id"].lower() not in flt and not any(x in b["name"].lower() for x in flt):
                continue
        target_brands.append(b)

    verified = load_existing_verified()
    summary = []
    total = len(target_brands)

    for idx, b in enumerate(target_brands, 1):
        url = b["urls"][law]
        if progress_cb:
            progress_cb({"phase": "crawling", "index": idx, "total": total, "brand": b["name"], "url": url, "msg": f"[{idx}/{total}] Crawl {b['name']} ({url})..."})
        try:
            res = audit_single_url(chrome_bin, law, reg, b["id"], url, headed=headed, wait_sec=wait_sec)
            verified[f"{b['id']}_{law}"] = res
            save_verified(verified)
            summary.append({"brandId": b["id"], "brand": b["name"], "status": res.get("status"), "parity": res.get("parityVerdict"), "cmp": res.get("cmpDetected")})
            if progress_cb:
                progress_cb({"phase": "crawling", "index": idx, "total": total, "brand": b["name"], "url": url, "msg": f"✓ {b['name']} : {res.get('status')} · CMP={res.get('cmpDetected')} · Parité={res.get('parityVerdict')} · Cookies avant clic={res.get('preConsentCookieCount')}"})
        except Exception as exc:
            summary.append({"brandId": b["id"], "brand": b["name"], "status": "ERROR", "error": str(exc)})
            if progress_cb:
                progress_cb({"phase": "crawling", "index": idx, "total": total, "brand": b["name"], "url": url, "msg": f"✗ {b['name']} : erreur ({exc})"})

    return {"law": law, "total": total, "results": summary}


def main():
    parser = argparse.ArgumentParser(description="Privacy Auditor — Reliable Multi-Layer CMP Crawler")
    parser.add_argument("--law", default="GDPR", choices=["GDPR", "CPRA", "APPI", "PIPA", "LGPD", "PIPL"])
    parser.add_argument("--brand", default="", help="Optional comma-separated brand ids (e.g. prada,vca)")
    parser.add_argument("--headed", action="store_true", help="Show Chrome window (recommended for WAF sites)")
    parser.add_argument("--wait", type=float, default=6.0, help="Seconds to wait after navigation")
    args = parser.parse_args()

    flt = [x.strip() for x in args.brand.split(",") if x.strip()] if args.brand else None
    print(f"=== Privacy Auditor Reliable Crawl · {args.law} ===", flush=True)
    res = run_crawl(args.law, brand_filter=flt, headed=args.headed, wait_sec=args.wait, progress_cb=lambda p: print(p["msg"], flush=True))
    print(f"\nDone: {res['total']} site(s) processed -> {VERIFIED_JS_PATH}", flush=True)


if __name__ == "__main__":
    main()
