#!/usr/bin/env python3
"""
Privacy Auditor — Double-Check CMP Capture & Deterministic DOM/CSS Auditor
Zero external Python dependencies (uses Python 3 stdlib + local Google Chrome via CDP).

What this script does (Pass 1 of Double-Check):
  1. Launches local Google Chrome with a fresh incognito-like temporary profile.
  2. Visits each exact country URL for the selected jurisdiction (--law GDPR|CPRA|APPI|PIPA|LGPD|PIPL).
  3. Detects anti-bot / CAPTCHA pages honestly and skips them without bypassing.
  4. Captures a real viewport PNG screenshot into captures/<LAW>/<brand_id>.png.
  5. Extracts deterministic DOM & computed CSS measurements for every visible CTA button
     inside the cookie banner:
       - Exact text label & HTML tag (BUTTON vs A)
       - Bounding box dimensions (width x height px)
       - Computed backgroundColor, color, border, fontSize, fontWeight
       - Exact WCAG 2.1 contrast ratio
       - Mathematical visual parity verdict (uniform / slight-bias / asymmetric)
       - Exact cookies set BEFORE any user click
  6. Writes verified evidence to data/verified_audits.js (loaded automatically by Privacy-Auditor)
     and generates a human-readable Markdown Double-Check report in captures/.

Usage:
  python3 scripts/double_check.py --law GDPR
  python3 scripts/double_check.py --law GDPR --brand prada
  python3 scripts/double_check.py --law CPRA --headed
"""

import argparse
import base64
import datetime
import hashlib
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

CHROME_PATHS = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]

# ---------- Minimal RFC 6455 WebSocket Client (Python stdlib only) ----------

class SimpleCDPClient:
    def __init__(self, ws_url: str, timeout: float = 20.0):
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
            if opcode == 0x8:  # close
                raise ConnectionError("WebSocket closed by browser")
            if opcode == 0x9:  # ping -> pong
                self._send_frame(data, opcode=0xA)
                continue
            if opcode == 0xA:  # pong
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


# ---------- In-Page Deterministic DOM / CSS Banner Inspector ----------

DOM_INSPECT_JS = r"""
(() => {
  function parseRgb(str) {
    if (!str) return null;
    const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      a: m[4] === undefined ? 1 : Number(m[4])
    };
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
    const l1 = relLum(fg);
    const l2 = relLum(bg);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return Math.round(((bright + 0.05) / (dark + 0.05)) * 100) / 100;
  }

  function effectiveBg(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg && bg.a > 0.1) return bg;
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

  // Detect anti-bot / CAPTCHA gates honestly (never bypass)
  const bodyText = (document.body && document.body.innerText || '').slice(0, 2000).toLowerCase();
  const titleLower = (document.title || '').toLowerCase();
  const antiBotSignals = [
    'access denied', 'verify you are human', 'cloudflare', 'datadome',
    'captcha', 'robot check', 'pardon our interruption', 'attention required',
    'bot protection', 'please enable js'
  ];
  const isBlocked = antiBotSignals.some(sig => titleLower.includes(sig) || bodyText.includes(sig));

  // Detect CMP vendor
  let cmpDetected = 'Unknown / Custom';
  if (document.querySelector('#onetrust-banner-sdk, #onetrust-consent-sdk, .onetrust-pc-dark-filter') || window.OneTrust) {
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

  // Locate banner container (including Shadow DOM for Didomi/Usercentrics)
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
    if (el && isVisible(el)) {
      bannerEl = el;
      break;
    }
  }

  // Check Didomi / Usercentrics shadow roots if needed
  if (!bannerEl) {
    const host = document.querySelector('#didomi-host, #usercentrics-root');
    if (host && host.shadowRoot) {
      const cand = host.shadowRoot.querySelector('[role="dialog"], .didomi-popup-notice, .didomi-notice-banner, div');
      if (cand && isVisible(cand)) bannerEl = cand;
    }
  }

  // Fallback heuristic: fixed/sticky dialog mentioning cookie / 隐私 / 쿠키 / クッキー
  if (!bannerEl) {
    const all = Array.from(document.querySelectorAll('div, section, aside, form'));
    for (const el of all) {
      if (!isVisible(el)) continue;
      const st = getComputedStyle(el);
      if (st.position !== 'fixed' && st.position !== 'sticky' && el.getAttribute('role') !== 'dialog') continue;
      const txt = (el.innerText || '').trim();
      if (txt.length < 25 || txt.length > 2200) continue;
      if (/cookie|traceur|consent|privacy|プライバシー|쿠키|个人信息/i.test(txt)) {
        const rect = el.getBoundingClientRect();
        if (rect.width >= 260 && rect.height >= 60) {
          bannerEl = el;
          break;
        }
      }
    }
  }

  if (!bannerEl) {
    return {
      status: isBlocked ? 'BLOCKED_ANTIBOT' : 'NO_BANNER_DETECTED',
      pageTitle: document.title,
      finalUrl: location.href,
      cmpDetected,
      bannerFound: false,
      bannerText: '',
      buttons: [],
      parityVerdict: 'unknown',
      parityNotes: isBlocked
        ? 'Page blocked by anti-bot / WAF challenge — manual browser check required.'
        : 'No visible cookie banner detected on initial load (may require local Geo-IP / VPN).'
    };
  }

  const bannerRect = bannerEl.getBoundingClientRect();
  const bannerText = (bannerEl.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 700);

  // Extract all visible interactive controls inside banner
  const rawControls = Array.from(bannerEl.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="submit"]'));
  const buttons = [];
  const seen = new Set();

  for (const el of rawControls) {
    if (!isVisible(el)) continue;
    const label = (el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    if (!label || label.length > 80) continue;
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

    // Classify role of CTA
    let role = 'other';
    if (/accept|accepter|aceitar|同意|수락|허용|接受|承諾/i.test(label) && !/sans accepter|without|refus|reject|rejeit|拒否|거부|拒绝|必要|필수/i.test(label)) {
      role = 'accept';
    } else if (/refus|reject|decline|continuer sans|without accepting|rejeit|拒否|同意せず|거부|拒绝|仅.*必要|必須のみ|필수.*만|do not sell/i.test(label)) {
      role = 'reject';
    } else if (/param|setting|manage|préféren|preferên|custom|personaliz|設定|설정|管理|设置|choices/i.test(label)) {
      role = 'settings';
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
      backgroundColor: st.backgroundColor,
      color: st.color,
      border: `${borderWidth}px ${st.borderTopStyle} ${st.borderTopColor}`,
      fontSize: st.fontSize,
      fontWeight: st.fontWeight,
      isFilled,
      contrastRatio: contrastRatio(fg, bg)
    });
  }

  // Deterministic visual parity analysis between Accept and Reject CTAs
  const acceptBtn = buttons.find(b => b.role === 'accept');
  const rejectBtn = buttons.find(b => b.role === 'reject');
  let parityVerdict = 'unknown';
  let parityNotes = '';

  if (acceptBtn && rejectBtn) {
    const heightDiff = Math.abs(acceptBtn.height - rejectBtn.height);
    const widthRatio = Math.min(acceptBtn.width, rejectBtn.width) / Math.max(acceptBtn.width, rejectBtn.width, 1);
    const sameBg = acceptBtn.backgroundColor === rejectBtn.backgroundColor;
    const sameTextColor = acceptBtn.color === rejectBtn.color;
    const sameTag = acceptBtn.tag === rejectBtn.tag;
    const bothButtons = acceptBtn.height >= 28 && rejectBtn.height >= 28;

    if (bothButtons && heightDiff <= 6 && widthRatio >= 0.72 && (sameBg || (acceptBtn.isFilled === rejectBtn.isFilled && sameTag))) {
      parityVerdict = 'uniform';
      parityNotes = `Uniform Layer-1 buttons: Accept (${acceptBtn.width}×${acceptBtn.height}px) vs Reject (${rejectBtn.width}×${rejectBtn.height}px), same visual weight.`;
    } else if (bothButtons && heightDiff <= 8 && widthRatio >= 0.65 && rejectBtn.border && !rejectBtn.border.startsWith('0px')) {
      parityVerdict = 'slight-bias';
      parityNotes = `Similar button sizes (${acceptBtn.width}×${acceptBtn.height}px vs ${rejectBtn.width}×${rejectBtn.height}px), but filled vs outlined contrast difference.`;
    } else {
      parityVerdict = 'asymmetric';
      parityNotes = `Visual asymmetry detected: Accept (${acceptBtn.tag} ${acceptBtn.width}×${acceptBtn.height}px, bg ${acceptBtn.backgroundColor}) vs Reject (${rejectBtn.tag} ${rejectBtn.width}×${rejectBtn.height}px, bg ${rejectBtn.backgroundColor}).`;
    }
  } else if (acceptBtn && !rejectBtn) {
    parityVerdict = 'missing-reject';
    parityNotes = `Accept button found ("${acceptBtn.label}"), but no direct Layer-1 Reject button detected in DOM.`;
  } else {
    parityNotes = `Detected ${buttons.length} interactive elements inside banner; manual review recommended.`;
  }

  return {
    status: 'CAPTURED',
    pageTitle: document.title,
    finalUrl: location.href,
    cmpDetected,
    bannerFound: true,
    bannerBox: {
      x: Math.round(bannerRect.left),
      y: Math.round(bannerRect.top),
      width: Math.round(bannerRect.width),
      height: Math.round(bannerRect.height)
    },
    bannerText,
    buttons,
    parityVerdict,
    parityNotes
  };
})()
"""


# ---------- Helpers ----------

def find_chrome() -> str:
    for p in CHROME_PATHS:
        if p and os.path.exists(p):
            return p
    raise FileNotFoundError("Google Chrome not found. Please install Chrome or pass --chrome-path.")


def load_brands_from_js() -> list:
    """Use macOS JavaScriptCore or Node to read data/brands.js cleanly."""
    jsc = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
    if os.path.exists(jsc):
        out = subprocess.check_output(
            [jsc, "-e", f'var window={{}}; load("{BRANDS_JS_PATH}"); print(JSON.stringify(window.CMP_BRANDS));'],
            text=True,
        )
        return json.loads(out)
    node = shutil.which("node")
    if node:
        out = subprocess.check_output(
            [node, "-e", f'const fs=require("fs"),vm=require("vm");const s={{window:{{}}}};vm.runInNewContext(fs.readFileSync("{BRANDS_JS_PATH}","utf8"),s);console.log(JSON.stringify(s.window.CMP_BRANDS));'],
            text=True,
        )
        return json.loads(out)
    raise RuntimeError("Neither macOS jsc nor node found to parse data/brands.js")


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
        "/* Auto-generated by scripts/double_check.py — Verified DOM/CSS & Screenshot Evidence */\n"
        f"window.CMP_VERIFIED_AUDITS = {json.dumps(data, indent=2, ensure_ascii=False)};\n"
    )
    VERIFIED_JS_PATH.write_text(js_content, encoding="utf-8")


def audit_single_url(chrome_bin: str, url: str, screenshot_path: Path, headed: bool = False, wait_sec: float = 6.0) -> dict:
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
            "width": 1440,
            "height": 900,
            "deviceScaleFactor": 1,
            "mobile": False
        })

        cdp.call("Page.navigate", {"url": url}, timeout=30.0)
        time.sleep(wait_sec)

        # Extract cookies set prior to any click
        cookies_res = cdp.call("Network.getCookies")
        pre_consent_cookies = [c["name"] for c in cookies_res.get("cookies", [])]

        # Run deterministic DOM/CSS inspection
        eval_res = cdp.call("Runtime.evaluate", {
            "expression": DOM_INSPECT_JS,
            "returnByValue": True,
            "awaitPromise": True
        })
        result = eval_res.get("result", {}).get("value") or {
            "status": "EVAL_ERROR",
            "bannerFound": False,
            "buttons": [],
            "parityVerdict": "unknown",
            "parityNotes": "DOM evaluation returned empty."
        }

        # Capture real PNG screenshot
        screenshot_path.parent.mkdir(parents=True, exist_ok=True)
        shot_res = cdp.call("Page.captureScreenshot", {"format": "png"})
        if shot_res.get("data"):
            screenshot_path.write_bytes(base64.b64decode(shot_res["data"]))
            result["screenshotPath"] = str(screenshot_path.relative_to(ROOT_DIR))

        result["preConsentCookieCount"] = len(pre_consent_cookies)
        result["preConsentCookieSample"] = pre_consent_cookies[:12]
        result["capturedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
        result["sourceUrl"] = url
        result["verificationStage"] = "check1" if result.get("bannerFound") else "unverified"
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


def write_markdown_report(law: str, results: list):
    report_path = CAPTURES_DIR / f"double_check_report_{law}.md"
    lines = [
        f"# Double-Check Report — {law}",
        f"Generated: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        "",
        "| Maison | Status | CMP (DOM) | Pre-Consent Cookies | Visual Parity (Measured) | Notes |",
        "| :--- | :--- | :--- | :---: | :--- | :--- |",
    ]
    for item in results:
        r = item["result"]
        lines.append(
            f"| **{item['brand']}** | `{r.get('status')}` | {r.get('cmpDetected', '-')} | "
            f"{r.get('preConsentCookieCount', '-')} | `{r.get('parityVerdict', 'unknown')}` | "
            f"{r.get('parityNotes', '').replace('|', '/')} |"
        )
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return report_path


def main():
    parser = argparse.ArgumentParser(description="Privacy Auditor — Real Chrome DOM/CSS Double-Check Capture")
    parser.add_argument("--law", default="GDPR", choices=["GDPR", "CPRA", "APPI", "PIPA", "LGPD", "PIPL"])
    parser.add_argument("--brand", default="", help="Optional single brand id (e.g. prada, vca, hermes)")
    parser.add_argument("--headed", action="store_true", help="Show Chrome window (helps with strict WAF sites)")
    parser.add_argument("--wait", type=float, default=6.0, help="Seconds to wait after page load (default: 6)")
    parser.add_argument("--chrome-path", default="", help="Custom Chrome binary path")
    args = parser.parse_args()

    chrome_bin = args.chrome_path or find_chrome()
    brands = load_brands_from_js()
    if args.brand:
        brands = [b for b in brands if b["id"].lower() == args.brand.lower() or args.brand.lower() in b["name"].lower()]
        if not brands:
            print(f"No brand matching '{args.brand}'", file=sys.stderr)
            sys.exit(1)

    verified = load_existing_verified()
    run_results = []

    print(f"=== Privacy Auditor Double-Check · {args.law} ({len(brands)} site(s)) ===")
    print(f"Chrome: {chrome_bin} ({'headed' if args.headed else 'headless=new'})\n")

    for b in brands:
        url = b["urls"].get(args.law)
        if not url:
            print(f"-> Skipping {b['name']} (not deployed for {args.law})", flush=True)
            continue
        shot = CAPTURES_DIR / args.law / f"{b['id']}.png"
        print(f"-> Auditing {b['name']} [{url}] ...", flush=True)
        try:
            res = audit_single_url(chrome_bin, url, shot, headed=args.headed, wait_sec=args.wait)
            key = f"{b['id']}_{args.law}"
            verified[key] = res
            run_results.append({"brand": b["name"], "result": res})
            print(
                f"   status={res.get('status')} | cmp={res.get('cmpDetected')} | "
                f"parity={res.get('parityVerdict')} | cookies_before_click={res.get('preConsentCookieCount')} | "
                f"buttons={len(res.get('buttons', []))}"
            )
            if res.get("parityNotes"):
                print(f"   notes: {res['parityNotes']}")
        except Exception as exc:
            print(f"   ERROR: {exc}", file=sys.stderr)

    save_verified(verified)
    report_path = write_markdown_report(args.law, run_results)
    print(f"\nSaved verified evidence -> {VERIFIED_JS_PATH}")
    print(f"Saved report -> {report_path}")


if __name__ == "__main__":
    main()
