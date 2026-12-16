/* ==========================================================================
   CMP Luxury Observatory — Main Application Logic
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'cmp_luxury_observatory_state_v5';
  const THRESHOLD = 65;

  const REGULATIONS = window.CMP_REGULATIONS;
  const LAW_ORDER = window.CMP_REGULATION_ORDER;
  const SCORE_LEVELS = window.CMP_SCORE_LEVELS;
  let VERIFIED_EVIDENCE = cloneData(window.CMP_VERIFIED_AUDITS || {});

  // Deep clone baseline brands so user edits can be cleanly reset
  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadBrandsState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          brands: cloneData(window.CMP_BRANDS),
          editedKeys: {},
          verificationStages: { prada_GDPR: 'check1' },
          customScreenshots: {},
          criterionScreenshots: {}
        };
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.brands) || !parsed.brands.length) {
        return {
          brands: cloneData(window.CMP_BRANDS),
          editedKeys: {},
          verificationStages: { prada_GDPR: 'check1' },
          customScreenshots: {},
          criterionScreenshots: {}
        };
      }
      return {
        brands: parsed.brands,
        editedKeys: parsed.editedKeys || {},
        verificationStages: parsed.verificationStages || { prada_GDPR: 'check1' },
        customScreenshots: parsed.customScreenshots || {},
        criterionScreenshots: parsed.criterionScreenshots || {}
      };
    } catch (e) {
      return {
        brands: cloneData(window.CMP_BRANDS),
        editedKeys: {},
        verificationStages: { prada_GDPR: 'check1' },
        customScreenshots: {},
        criterionScreenshots: {}
      };
    }
  }

  const persisted = loadBrandsState();

  const state = {
    brands: persisted.brands,
    editedKeys: persisted.editedKeys,
    verificationStages: persisted.verificationStages,
    customScreenshots: persisted.customScreenshots,
    criterionScreenshots: persisted.criterionScreenshots,
    activeLaw: 'GDPR',
    activeGroup: 'ALL',
    activeCriteriaTab: 'ux',
    spotlightVca: true,
    searchQuery: '',
    sortBy: 'global_desc',
    drawerBrandId: null,
    matrixExpanded: false,
    matrixScale: 'log',
    crawlPollTimer: null
  };

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          brands: state.brands,
          editedKeys: state.editedKeys,
          verificationStages: state.verificationStages,
          customScreenshots: state.customScreenshots,
          criterionScreenshots: state.criterionScreenshots
        })
      );
    } catch (e) {
      // ignore quota errors
    }
    updateResetButtonVisibility();
  }

  function applyVerifiedEvidenceToState(evMap, forceOverwrite) {
    if (!evMap || typeof evMap !== 'object') return;
    Object.keys(evMap).forEach((key) => {
      const ev = evMap[key];
      if (!ev || !ev.bannerFound) return;
      const sepIdx = key.lastIndexOf('_');
      if (sepIdx === -1) return;
      const brandId = key.slice(0, sepIdx);
      const lawId = key.slice(sepIdx + 1);
      const brand = state.brands.find((b) => b.id === brandId);
      if (!brand || !brand.audits || !brand.audits[lawId]) return;

      if (forceOverwrite || !state.editedKeys[key]) {
        if (Array.isArray(ev.uxScoresMeasured) && ev.uxScoresMeasured.length === 5) {
          brand.audits[lawId].ux = ev.uxScoresMeasured.slice();
        }
        if (Array.isArray(ev.wordingScoresMeasured) && ev.wordingScoresMeasured.length === 5) {
          brand.audits[lawId].wording = ev.wordingScoresMeasured.slice();
        }
        if (ev.parityNotes) {
          brand.audits[lawId].keyFinding = `[Crawl vérifié · ${ev.cmpDetected || brand.cmp}] ${ev.parityNotes}`;
        }
        if (ev.cmpDetected && ev.cmpDetected !== 'Unknown / Custom') {
          brand.cmp = ev.cmpDetected;
        }
      }
      if (state.verificationStages[key] !== 'verified') {
        state.verificationStages[key] = 'check1';
      }
    });
  }

  function getCriterionEvidence(brandId, lawId, type, idx) {
    const ev = getEvidence(brandId, lawId);
    if (!ev || !ev.criteriaEvidence || !Array.isArray(ev.criteriaEvidence[type])) return null;
    return ev.criteriaEvidence[type][idx] || null;
  }

  function openLightbox(src, caption) {
    const ov = document.getElementById('lightboxOverlay');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    if (!ov || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption || '';
    ov.classList.remove('hidden');
  }

  function closeLightbox() {
    const ov = document.getElementById('lightboxOverlay');
    if (ov) ov.classList.add('hidden');
  }

  function getEvidence(brandId, lawId) {
    return VERIFIED_EVIDENCE[`${brandId}_${lawId}`] || null;
  }

  function getVerificationStage(brandId, lawId) {
    const key = `${brandId}_${lawId}`;
    if (state.verificationStages[key]) return state.verificationStages[key];
    const ev = getEvidence(brandId, lawId);
    if (ev && ev.bannerFound) return ev.verificationStage || 'check1';
    if (state.customScreenshots[key]) return 'check1';
    return 'unverified';
  }

  function getVerificationMeta(stage) {
    if (stage === 'verified') {
      return { label: 'Double-Check ✓', tone: 'success' };
    }
    if (stage === 'check1') {
      return { label: 'Check 1 · Capture', tone: 'info' };
    }
    return { label: 'À vérifier', tone: 'neutral' };
  }

  function getDiscrepancy(brand, lawId) {
    const ev = getEvidence(brand.id, lawId);
    if (!ev || !ev.bannerFound) return null;
    const uxParityScore = Number(brand.audits[lawId].ux[0] || 0);
    if (ev.parityVerdict === 'uniform' && uxParityScore < 15) {
      return `Mesure DOM : boutons uniformes (${ev.parityNotes}), alors que la note UX parité est de ${uxParityScore}/20. Vérifiez et remontez la note si confirmé sur capture.`;
    }
    if ((ev.parityVerdict === 'asymmetric' || ev.parityVerdict === 'missing-reject') && uxParityScore >= 20) {
      return `Mesure DOM : ${ev.parityNotes}, alors que la note UX parité est de 20/20. Contrôle visuel requis.`;
    }
    return null;
  }

  function sum(arr) {
    return arr.reduce((acc, v) => acc + Number(v || 0), 0);
  }

  function hasLawVersion(brand, lawId) {
    return Boolean(brand && brand.urls && brand.urls[lawId] && brand.audits && brand.audits[lawId]);
  }

  function getAvailableBrands(lawId) {
    return state.brands.filter((b) => hasLawVersion(b, lawId));
  }

  function getBrandScores(brand, lawId) {
    const audit = brand.audits[lawId];
    const ux = sum(audit.ux);
    const wording = sum(audit.wording);
    const global = Math.round((ux + wording) / 2);
    return { ux, wording, global };
  }

  function getDeductions(brand, lawId, lang) {
    const reg = REGULATIONS[lawId];
    const audit = brand.audits[lawId];
    if (!audit) return [];
    const items = [];
    reg.uxCriteria.forEach((c, idx) => {
      const score = Number(audit.ux[idx] || 0);
      const lost = 20 - score;
      if (lost > 0) {
        items.push({
          axis: 'UX',
          score,
          lost,
          ref: c.ref,
          fullLabel: c.label,
          label: lang === 'en' ? (c.shortLabelEn || c.label) : (c.shortLabel || c.label),
          recommendation: c.recommendation || ''
        });
      }
    });
    reg.wordingCriteria.forEach((c, idx) => {
      const score = Number(audit.wording[idx] || 0);
      const lost = 20 - score;
      if (lost > 0) {
        items.push({
          axis: 'W',
          score,
          lost,
          ref: c.ref,
          fullLabel: c.label,
          label: lang === 'en' ? (c.shortLabelEn || c.label) : (c.shortLabel || c.label),
          recommendation: c.recommendation || ''
        });
      }
    });
    return items.sort((a, b) => b.lost - a.lost);
  }

  function getQuadrantInfo(ux, wording) {
    if (ux >= THRESHOLD && wording >= THRESHOLD) {
      return {
        id: 'exemplary',
        label: 'Exemplaire',
        short: 'Conforme',
        tone: 'success',
        color: '#1A6B4F'
      };
    }
    if (ux >= THRESHOLD && wording < THRESHOLD) {
      return {
        id: 'ux_only',
        label: 'Wording lacunaire',
        short: 'Wording faible',
        tone: 'warn',
        color: '#B5690A'
      };
    }
    if (ux < THRESHOLD && wording >= THRESHOLD) {
      return {
        id: 'wording_only',
        label: 'Dark patterns UX',
        short: 'UX asymétrique',
        tone: 'warn',
        color: '#B5690A'
      };
    }
    return {
      id: 'risk',
      label: 'Risque élevé',
      short: 'Non conforme',
      tone: 'danger',
      color: '#B42318'
    };
  }

  function getBarColor(score) {
    if (score >= 80) return '#1A6B4F';
    if (score >= THRESHOLD) return '#4A8F73';
    if (score >= 50) return '#C27803';
    return '#B42318';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateResetButtonVisibility() {
    const hasEdits =
      Object.keys(state.editedKeys).length > 0 ||
      state.brands.length !== window.CMP_BRANDS.length;
    const btn = document.getElementById('btnResetEdits');
    if (btn) btn.classList.toggle('hidden', !hasEdits);
  }

  /* ---------- Render Law Switcher ---------- */
  function renderLawSwitcher() {
    const container = document.getElementById('lawSwitcher');
    container.innerHTML = LAW_ORDER.map((lawId) => {
      const reg = REGULATIONS[lawId];
      const avail = getAvailableBrands(lawId);
      const avgGlobal = avail.length
        ? Math.round(
            avail.reduce((acc, b) => acc + getBrandScores(b, lawId).global, 0) / avail.length
          )
        : 0;
      const isActive = state.activeLaw === lawId;
      const aliasTag = reg.aliasNote ? ` · <span style="opacity:0.75;font-weight:400;">ex-LGPR</span>` : '';
      return `
        <button
          type="button"
          class="law-btn ${isActive ? 'active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-law="${lawId}"
        >
          <div class="law-btn-top">
            <span class="law-btn-title">
              <span class="law-btn-flag">${reg.flag}</span>
              ${reg.code}${aliasTag}
            </span>
            <span class="law-btn-avg">${avgGlobal}/100</span>
          </div>
          <div class="law-btn-country">${escapeHtml(reg.country)} · ${avail.length} sites</div>
          <div class="law-btn-model">${escapeHtml(reg.consentModel)}</div>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.law-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLaw = btn.dataset.law;
        renderAll();
      });
    });
  }

  /* ---------- Render Legal Context Banner ---------- */
  function renderLegalContext() {
    const reg = REGULATIONS[state.activeLaw];
    const el = document.getElementById('legalContextCard');
    el.innerHTML = `
      <div>
        <div class="legal-context-head">
          <h2 class="legal-law-name">${reg.flag} ${escapeHtml(reg.name)}</h2>
          <span class="mono-tag">${escapeHtml(reg.latestUpdate)}</span>
        </div>
        <p class="legal-summary">${escapeHtml(reg.legalBasisSummary)}</p>
      </div>
      <div class="legal-meta-grid">
        <div class="legal-meta-item">
          <label>Autorité de contrôle</label>
          <span>${escapeHtml(reg.authority)}</span>
        </div>
        <div class="legal-meta-item">
          <label>Modèle juridique</label>
          <span>${escapeHtml(reg.consentModel)}</span>
        </div>
        <div class="legal-meta-item">
          <label>Pays / Langue auditée</label>
          <span>${escapeHtml(reg.country)} · ${escapeHtml(reg.language)}</span>
        </div>
        <div class="legal-meta-item">
          <label>Sanction maximale</label>
          <span class="penalty-text">${escapeHtml(reg.maxPenalty)}</span>
        </div>
      </div>
    `;
  }

  /* ---------- Render SVG 2D Matrix (English, White BG, Century Gothic) ---------- */
  function renderMatrix() {
    const reg = REGULATIONS[state.activeLaw];
    const countryEn = reg.countryEn || reg.country;
    const FONT = "'Century Gothic', 'Jost', 'Avenir Next', 'Futura', sans-serif";
    const findingsEnMap = window.CMP_FINDINGS_EN || {};

    document.getElementById('matrixTitle').textContent = `Compliance Matrix — ${reg.code} (${countryEn})`;
    document.getElementById('matrixCountryBadge').textContent = `${reg.flag} ${countryEn} · ${reg.countryCode}`;

    const svg = document.getElementById('matrixSvg');
    const stageEl = svg.parentElement;
    let W = 820;
    let H = 520;
    if (state.matrixExpanded && stageEl) {
      W = Math.max(640, Math.round(stageEl.clientWidth || window.innerWidth - 52));
      H = Math.max(400, Math.round(stageEl.clientHeight || window.innerHeight - 170));
    }
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const pad = state.matrixExpanded
      ? { top: 40, right: 56, bottom: 58, left: 74 }
      : { top: 36, right: 48, bottom: 56, left: 68 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    // Reverse-logarithmic scale on distance to 100: expands the dense 60..100 luxury zone
    const LOG_K = 0.08;
    const LOG_MAX = Math.log(1 + 100 * LOG_K);
    const norm = (v) => {
      const clamped = Math.max(0, Math.min(100, v));
      if (state.matrixScale === 'log') {
        return 1 - Math.log(1 + LOG_K * (100 - clamped)) / LOG_MAX;
      }
      return clamped / 100;
    };

    const xScale = (v) => pad.left + norm(v) * plotW;
    const yScale = (v) => pad.top + plotH - norm(v) * plotH;

    const tx = xScale(THRESHOLD);
    const ty = yScale(THRESHOLD);

    // Compute visible brands (only those deployed in this country) and averages
    const allWithScores = getAvailableBrands(state.activeLaw).map((b) => {
      const scores = getBrandScores(b, state.activeLaw);
      const matchesGroup = state.activeGroup === 'ALL' || b.group === state.activeGroup;
      return { brand: b, ...scores, matchesGroup };
    });

    const activeSubset = allWithScores.filter((d) => d.matchesGroup);
    const avgWording = activeSubset.length
      ? activeSubset.reduce((s, d) => s + d.wording, 0) / activeSubset.length
      : 0;
    const avgUx = activeSubset.length
      ? activeSubset.reduce((s, d) => s + d.ux, 0) / activeSubset.length
      : 0;

    // Smart collision avoidance for overlapping coordinates
    const coordCount = {};
    const positioned = allWithScores.map((item) => {
      const key = `${item.wording}_${item.ux}`;
      const idx = coordCount[key] || 0;
      coordCount[key] = idx + 1;
      const angle = idx * 2.1;
      const radius = idx === 0 ? 0 : 12;
      const cx = xScale(item.wording) + Math.cos(angle) * radius;
      const cy = yScale(item.ux) + Math.sin(angle) * radius;
      return { ...item, cx, cy };
    });

    // Smart label placement to avoid overlapping text labels
    const placedLabels = [];
    positioned.forEach((p) => {
      const candidates = [
        { dx: 18, dy: 4, anchor: 'start' },
        { dx: -18, dy: 4, anchor: 'end' },
        { dx: 0, dy: -20, anchor: 'middle' },
        { dx: 0, dy: 26, anchor: 'middle' },
        { dx: 16, dy: -14, anchor: 'start' },
        { dx: -16, dy: -14, anchor: 'end' },
        { dx: 16, dy: 20, anchor: 'start' },
        { dx: -16, dy: 20, anchor: 'end' }
      ];

      const estW = p.brand.shortName.length * 7 + 8;
      const estH = 16;

      let chosen = candidates[0];
      for (const c of candidates) {
        const lx = p.cx + c.dx;
        const ly = p.cy + c.dy;
        const boxLeft = c.anchor === 'start' ? lx : c.anchor === 'end' ? lx - estW : lx - estW / 2;
        const boxRight = boxLeft + estW;
        const boxTop = ly - 11;
        const boxBottom = boxTop + estH;

        if (boxLeft < pad.left + 2 || boxRight > W - pad.right + 16 || boxTop < pad.top + 2 || boxBottom > pad.top + plotH - 2) {
          continue;
        }

        const collidesNode = positioned.some(
          (other) =>
            other.brand.id !== p.brand.id &&
            other.cx + 15 > boxLeft &&
            other.cx - 15 < boxRight &&
            other.cy + 15 > boxTop &&
            other.cy - 15 < boxBottom
        );

        const collidesLabel = placedLabels.some(
          (b) => !(boxRight < b.left || boxLeft > b.right || boxBottom < b.top || boxTop > b.bottom)
        );

        if (!collidesNode && !collidesLabel) {
          chosen = c;
          break;
        }
      }

      const lx = p.cx + chosen.dx;
      const ly = p.cy + chosen.dy;
      const boxLeft = chosen.anchor === 'start' ? lx : chosen.anchor === 'end' ? lx - estW : lx - estW / 2;
      placedLabels.push({ left: boxLeft, right: boxLeft + estW, top: ly - 11, bottom: ly - 11 + estH });
      p.labelPos = { x: lx, y: ly, anchor: chosen.anchor };
    });

    // Pure white canvas backdrop
    const bgSvg = `<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF" />`;

    // Grid ticks (non-uniform ticks highlight logarithmic progression clearly)
    const ticks = state.matrixScale === 'log' ? [0, 30, 50, 65, 75, 85, 90, 95, 100] : [0, 20, 40, 60, 80, 100];
    const gridLinesSvg = ticks
      .map((t) => {
        const gx = xScale(t);
        const gy = yScale(t);
        return `
          <line x1="${gx}" y1="${pad.top}" x2="${gx}" y2="${pad.top + plotH}" stroke="#ECECEC" stroke-width="1" />
          <line x1="${pad.left}" y1="${gy}" x2="${pad.left + plotW}" y2="${gy}" stroke="#ECECEC" stroke-width="1" />
          <text x="${gx}" y="${pad.top + plotH + 20}" text-anchor="middle" fill="#6E6E6E" font-family="${FONT}" font-size="11">${t}</text>
          <text x="${pad.left - 12}" y="${gy + 4}" text-anchor="end" fill="#6E6E6E" font-family="${FONT}" font-size="11">${t}</text>
        `;
      })
      .join('');

    // Quadrant backgrounds (subtle translucent tints over pure white)
    const quadrantsSvg = `
      <!-- Top-Right: Exemplary -->
      <rect x="${tx}" y="${pad.top}" width="${pad.left + plotW - tx}" height="${ty - pad.top}" fill="#EAF5F0" fill-opacity="0.52" />
      <!-- Top-Left: Clean UX, Weak Wording -->
      <rect x="${pad.left}" y="${pad.top}" width="${tx - pad.left}" height="${ty - pad.top}" fill="#FDF4E6" fill-opacity="0.45" />
      <!-- Bottom-Right: Solid Wording, UX Dark Patterns -->
      <rect x="${tx}" y="${ty}" width="${pad.left + plotW - tx}" height="${pad.top + plotH - ty}" fill="#FDF4E6" fill-opacity="0.45" />
      <!-- Bottom-Left: High Regulatory Risk -->
      <rect x="${pad.left}" y="${ty}" width="${tx - pad.left}" height="${pad.top + plotH - ty}" fill="#FDECEB" fill-opacity="0.48" />

      <!-- Quadrant threshold lines (65 / 65) -->
      <line x1="${tx}" y1="${pad.top}" x2="${tx}" y2="${pad.top + plotH}" stroke="#BDBDBD" stroke-width="1.2" />
      <line x1="${pad.left}" y1="${ty}" x2="${pad.left + plotW}" y2="${ty}" stroke="#BDBDBD" stroke-width="1.2" />

      <!-- Quadrant Labels (English) -->
      <text x="${pad.left + plotW - 10}" y="${pad.top + 18}" text-anchor="end" fill="#1A6B4F" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="0.06em">EXEMPLARY · COMPLIANT</text>
      <text x="${pad.left + 10}" y="${pad.top + 18}" text-anchor="start" fill="#9A5B0A" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="0.06em">CLEAN UX · WEAK WORDING</text>
      <text x="${pad.left + plotW - 10}" y="${pad.top + plotH - 10}" text-anchor="end" fill="#9A5B0A" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="0.06em">SOLID WORDING · UX DARK PATTERNS</text>
      <text x="${pad.left + 10}" y="${pad.top + plotH - 10}" text-anchor="start" fill="#B42318" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="0.06em">HIGH REGULATORY RISK</text>
    `;

    // Market Average Crosshairs
    const ax = xScale(avgWording);
    const ay = yScale(avgUx);
    const avgSvg = `
      <line x1="${ax}" y1="${pad.top}" x2="${ax}" y2="${pad.top + plotH}" stroke="#8C6E3A" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.75" />
      <line x1="${pad.left}" y1="${ay}" x2="${pad.left + plotW}" y2="${ay}" stroke="#8C6E3A" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.75" />
      <rect x="${ax - 36}" y="${pad.top - 23}" width="72" height="18" rx="4" fill="#FFFFFF" stroke="#B5945B" stroke-width="1" />
      <text x="${ax}" y="${pad.top - 10}" text-anchor="middle" fill="#8C6E3A" font-family="${FONT}" font-size="10.5" font-weight="700">Avg ${Math.round(avgWording)}</text>
      <rect x="${pad.left + plotW + 5}" y="${ay - 9}" width="38" height="18" rx="4" fill="#FFFFFF" stroke="#B5945B" stroke-width="1" />
      <text x="${pad.left + plotW + 24}" y="${ay + 3.5}" text-anchor="middle" fill="#8C6E3A" font-family="${FONT}" font-size="10.5" font-weight="700">${Math.round(avgUx)}</text>
    `;

    // Brand nodes (render VCA ecosystem last so they sit on top)
    const sortedForPaint = [...positioned].sort(
      (a, b) =>
        ((a.brand.featured ? 2 : a.brand.vcaEcosystem ? 1 : 0) -
          (b.brand.featured ? 2 : b.brand.vcaEcosystem ? 1 : 0))
    );

    const nodesSvg = sortedForPaint
      .map((p) => {
        const q = getQuadrantInfo(p.ux, p.wording);
        const isVca = p.brand.featured && state.spotlightVca;
        const isVcaEco = p.brand.vcaEcosystem && state.spotlightVca;
        const fill = isVca ? '#B5945B' : isVcaEco ? '#9A7B4F' : q.color;
        const scaleBoost = state.matrixExpanded ? 1.18 : 1;
        const r = (isVca ? 14.5 : isVcaEco ? 13.5 : 12.5) * scaleBoost;
        const dimmedClass = p.matchesGroup ? '' : 'dimmed';

        return `
          <g class="brand-node ${dimmedClass}" data-brand-id="${p.brand.id}" tabindex="0" role="button" aria-label="${escapeHtml(p.brand.name)}: Visual UX ${p.ux}/100, Wording ${p.wording}/100">
            ${
              isVca || isVcaEco
                ? `<circle cx="${p.cx}" cy="${p.cy}" r="${r + 7}" fill="#B5945B" fill-opacity="${isVca ? 0.18 : 0.12}" />
                   <circle cx="${p.cx}" cy="${p.cy}" r="${r + 3.5}" fill="none" stroke="#B5945B" stroke-width="${isVca ? 1.5 : 1.1}" stroke-dasharray="3 2" />`
                : ''
            }
            <circle class="node-circle" cx="${p.cx}" cy="${p.cy}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.2" />
            <text x="${p.cx}" y="${p.cy + 3.5}" text-anchor="middle" fill="#FFFFFF" font-family="${FONT}" font-size="${(p.brand.monogram.length > 2 ? 8.5 : 9.5) * scaleBoost}" font-weight="700">${escapeHtml(p.brand.monogram)}</text>
            <text
              x="${p.labelPos.x}"
              y="${p.labelPos.y}"
              text-anchor="${p.labelPos.anchor}"
              fill="${isVca ? '#7A5B26' : '#161513'}"
              font-family="${FONT}"
              font-size="${(isVca ? 12 : 11.5) * (state.matrixExpanded ? 1.12 : 1)}"
              font-weight="${isVca ? 700 : 600}"
              paint-order="stroke"
              stroke="#FFFFFF"
              stroke-width="3.5"
              stroke-linejoin="round"
            >${escapeHtml(p.brand.shortName)}</text>
          </g>
        `;
      })
      .join('');

    // Axes titles (English, clearly indicating active scale)
    const scaleTag = state.matrixScale === 'log' ? ' · Log scale' : ' · Linear scale';
    const axesSvg = `
      <rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="none" stroke="#CCCCCC" stroke-width="1.2" />
      <text x="${pad.left + plotW / 2}" y="${H - 12}" text-anchor="middle" fill="#161513" font-family="${FONT}" font-size="12.5" font-weight="700">
        WORDING — Textual Compliance (/100${scaleTag}) →
      </text>
      <text transform="translate(18, ${pad.top + plotH / 2}) rotate(-90)" text-anchor="middle" fill="#161513" font-family="${FONT}" font-size="12.5" font-weight="700">
        UX — Visual Compliance (/100${scaleTag}) →
      </text>
    `;

    svg.innerHTML = bgSvg + quadrantsSvg + gridLinesSvg + avgSvg + axesSvg + nodesSvg;

    // Bind tooltip & click events on brand nodes
    const tooltip = document.getElementById('matrixTooltip');
    const stage = svg.parentElement;

    svg.querySelectorAll('.brand-node').forEach((node) => {
      const brandId = node.dataset.brandId;
      const brand = state.brands.find((b) => b.id === brandId);
      const scores = getBrandScores(brand, state.activeLaw);
      const audit = brand.audits[state.activeLaw];
      const url = brand.urls[state.activeLaw];
      const groupEn = brand.group === 'Indépendant' ? 'Independent' : brand.group;
      const findingEn =
        (findingsEnMap[brand.id] && findingsEnMap[brand.id][state.activeLaw]) || audit.keyFinding;
      const deductionsEn = getDeductions(brand, state.activeLaw, 'en');
      const dedChipsHtml = deductionsEn.length
        ? deductionsEn
            .slice(0, 4)
            .map((d) => `<span class="tt-ded-chip">${d.axis} −${d.lost} ${escapeHtml(d.label)}</span>`)
            .join('')
        : '<span class="tt-ded-chip perfect">No deductions (100/100)</span>';

      const showTip = (evt) => {
        tooltip.innerHTML = `
          <div class="tt-head">
            <span class="tt-brand">${escapeHtml(brand.name)}</span>
            <span class="tt-group">${escapeHtml(groupEn)} · ${escapeHtml(brand.cmp)}</span>
          </div>
          <div class="tt-url">${escapeHtml(url)}</div>
          <div class="tt-scores">
            <div class="tt-metric"><label>Visual UX</label><strong>${scores.ux}/100</strong></div>
            <div class="tt-metric"><label>Wording</label><strong>${scores.wording}/100</strong></div>
            <div class="tt-metric"><label>Overall</label><strong>${scores.global}/100</strong></div>
          </div>
          <div class="tt-rationale-label">Score rationale</div>
          <div class="tt-finding">${escapeHtml(findingEn)}</div>
          <div class="tt-deductions">${dedChipsHtml}</div>
        `;
        tooltip.classList.remove('hidden');

        const rect = stage.getBoundingClientRect();
        let left = evt.clientX - rect.left + 16;
        let top = evt.clientY - rect.top - 24;
        if (left + 290 > rect.width) left = evt.clientX - rect.left - 296;
        if (top + 220 > rect.height) top = rect.height - 228;
        if (top < 8) top = 8;
        if (left < 8) left = 8;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
      };

      node.addEventListener('mouseenter', showTip);
      node.addEventListener('mousemove', showTip);
      node.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      node.addEventListener('click', () => openDrawer(brandId));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(brandId);
        }
      });
    });
  }

  /* ---------- Render KPIs, VCA Spotlight & Active Criteria ---------- */
  function renderSidePanel() {
    const reg = REGULATIONS[state.activeLaw];
    const scored = getAvailableBrands(state.activeLaw)
      .map((b) => ({ brand: b, ...getBrandScores(b, state.activeLaw) }))
      .sort((a, b) => b.global - a.global || b.ux - a.ux);

    const avgUx = Math.round(scored.reduce((s, d) => s + d.ux, 0) / scored.length);
    const avgWording = Math.round(scored.reduce((s, d) => s + d.wording, 0) / scored.length);
    const avgGlobal = Math.round((avgUx + avgWording) / 2);
    const compliantCount = scored.filter((d) => d.ux >= THRESHOLD && d.wording >= THRESHOLD).length;

    document.getElementById('kpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Moyenne UX</div>
        <div class="kpi-value">${avgUx}<span style="font-size:13px;color:var(--ink-muted)">/100</span></div>
        <div class="kpi-sub">Conformité visuelle</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Moyenne Wording</div>
        <div class="kpi-value">${avgWording}<span style="font-size:13px;color:var(--ink-muted)">/100</span></div>
        <div class="kpi-sub">Conformité textuelle</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Score Global</div>
        <div class="kpi-value">${avgGlobal}<span style="font-size:13px;color:var(--ink-muted)">/100</span></div>
        <div class="kpi-sub">Panel ${scored.length} maisons</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Quadrant Exemplaire</div>
        <div class="kpi-value">${compliantCount}<span style="font-size:13px;color:var(--ink-muted)">/${scored.length}</span></div>
        <div class="kpi-sub">≥ ${THRESHOLD} UX &amp; Wording</div>
      </div>
    `;

    // Van Cleef & Arpels spotlight card
    const vcaIndex = scored.findIndex((d) => d.brand.id === 'vca');
    if (vcaIndex !== -1) {
      const vca = scored[vcaIndex];
      const audit = vca.brand.audits[state.activeLaw];
      const delta = vca.global - avgGlobal;
      const deltaStr = delta >= 0 ? `+${delta} pts vs marché` : `${delta} pts vs marché`;
      document.getElementById('vcaSpotlightCard').innerHTML = `
        <div class="vca-card-top">
          <span class="vca-pill">Maison incluse · Focus</span>
          <span class="vca-rank">Rang #${vcaIndex + 1}/${scored.length} · ${deltaStr}</span>
        </div>
        <h3>Van Cleef &amp; Arpels (${reg.countryCode})</h3>
        <div class="vca-metrics">
          <div class="vca-metric"><label>UX Visuel</label><strong>${vca.ux}</strong></div>
          <div class="vca-metric"><label>Wording</label><strong>${vca.wording}</strong></div>
          <div class="vca-metric"><label>Global</label><strong>${vca.global}</strong></div>
        </div>
        <p class="vca-finding">${escapeHtml(audit.keyFinding)}</p>
        <button type="button" class="btn vca-open-btn" id="btnInspectVca">
          Ouvrir l'audit Van Cleef &amp; Arpels (${reg.code})
        </button>
      `;
      document.getElementById('btnInspectVca').addEventListener('click', () => openDrawer('vca'));
    }

    // Active legal criteria list
    document.getElementById('criteriaLawTag').textContent = `${reg.code} · ${reg.countryCode}`;
    const list = state.activeCriteriaTab === 'ux' ? reg.uxCriteria : reg.wordingCriteria;
    document.getElementById('criteriaList').innerHTML = list
      .map(
        (c) => `
        <li class="criteria-item">
          <div class="criteria-item-top">
            <strong>${escapeHtml(c.label)}</strong>
            <span class="criteria-ref">${escapeHtml(c.ref)}</span>
          </div>
          <p>${escapeHtml(c.desc)}</p>
        </li>
      `
      )
      .join('');
  }

  /* ---------- Render Table of Analyzed Links Below Matrix ---------- */
  function renderTable() {
    const reg = REGULATIONS[state.activeLaw];
    document.getElementById('tableSectionTitle').textContent =
      `Liens analysés & classement — ${reg.country} (${reg.code})`;
    document.getElementById('tableSectionSub').textContent =
      `URLs exactes auditées pour la juridiction ${reg.code} (${reg.language}), CMP détectée et diagnostic conformité.`;

    const q = state.searchQuery.trim().toLowerCase();

    const available = getAvailableBrands(state.activeLaw);
    const unavailable = state.brands.filter((b) => !hasLawVersion(b, state.activeLaw));

    let rows = available.map((brand) => {
      const scores = getBrandScores(brand, state.activeLaw);
      const url = brand.urls[state.activeLaw];
      const audit = brand.audits[state.activeLaw];
      return { brand, ...scores, url, audit };
    });

    if (state.activeGroup !== 'ALL') {
      rows = rows.filter((r) => r.brand.group === state.activeGroup);
    }

    if (q) {
      rows = rows.filter(
        (r) =>
          r.brand.name.toLowerCase().includes(q) ||
          r.brand.group.toLowerCase().includes(q) ||
          r.brand.cmp.toLowerCase().includes(q) ||
          r.url.toLowerCase().includes(q)
      );
    }

    rows.sort((a, b) => {
      switch (state.sortBy) {
        case 'ux_desc':
          return b.ux - a.ux || b.wording - a.wording;
        case 'wording_desc':
          return b.wording - a.wording || b.ux - a.ux;
        case 'name_asc':
          return a.brand.name.localeCompare(b.brand.name, 'fr');
        case 'global_desc':
        default:
          return b.global - a.global || b.ux - a.ux;
      }
    });

    const tbody = document.getElementById('benchmarkTableBody');
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:28px;color:var(--ink-muted);">Aucune maison ne correspond à votre filtre.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((r, idx) => {
        const quad = getQuadrantInfo(r.ux, r.wording);
        const shortUrl = r.url.replace(/^https?:\/\/(www\.)?/, '');
        const vStage = getVerificationStage(r.brand.id, state.activeLaw);
        const vMeta = getVerificationMeta(vStage);
        const discrepancy = getDiscrepancy(r.brand, state.activeLaw);
        const deductionsFr = getDeductions(r.brand, state.activeLaw, 'fr');
        const dedHtml = deductionsFr.length
          ? deductionsFr
              .slice(0, 3)
              .map(
                (d) =>
                  `<span class="ded-chip ${d.lost >= 10 ? 'severe' : ''}">${d.axis} −${d.lost} ${escapeHtml(d.label)}</span>`
              )
              .join('') +
            (deductionsFr.length > 3
              ? `<span class="ded-chip">+${deductionsFr.length - 3} autres</span>`
              : '')
          : '<span class="ded-chip perfect">Aucun point déduit</span>';

        const topReco = deductionsFr[0];
        const recoPreviewHtml = topReco && topReco.recommendation
          ? `<div class="table-reco-preview"><span class="table-reco-count">Action prioritaire (+${topReco.lost} pts) :</span> ${escapeHtml(topReco.recommendation)}${deductionsFr.length > 1 ? ` <em>(+${deductionsFr.length - 1} autre${deductionsFr.length > 2 ? 's' : ''} dans l'audit)</em>` : ''}</div>`
          : '';

        return `
          <tr class="${r.brand.featured || r.brand.vcaEcosystem ? 'row-featured' : ''}">
            <td class="rank-num">#${idx + 1}</td>
            <td>
              <div class="brand-cell">
                <span class="brand-avatar" style="background:${r.brand.brandColor}">${escapeHtml(r.brand.monogram)}</span>
                <div>
                  <div class="brand-name-main">
                    ${escapeHtml(r.brand.name)}
                    ${r.brand.featured ? '<span class="star-badge">Clé</span>' : r.brand.vcaEcosystem ? '<span class="star-badge">Écosystème VCA</span>' : ''}
                  </div>
                  <div class="brand-group-sub">${escapeHtml(r.brand.group)} · ${escapeHtml(r.brand.sector)}</div>
                </div>
              </div>
            </td>
            <td>
              <a class="url-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" title="Ouvrir ${escapeHtml(r.url)}">
                <span>${escapeHtml(shortUrl)}</span>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </td>
            <td><span class="mono-tag">${escapeHtml(r.brand.cmp)}</span></td>
            <td>
              <span class="verify-pill tone-${vMeta.tone}" title="${discrepancy ? 'Écart détecté entre mesure DOM et note actuelle' : vMeta.label}">
                ${discrepancy ? '⚠️ ' : ''}${vMeta.label}
              </span>
            </td>
            <td class="score-bar-cell">
              <div class="score-bar-top">${r.ux}</div>
              <div class="score-track"><div class="score-fill" style="width:${r.ux}%;background:${getBarColor(r.ux)}"></div></div>
            </td>
            <td class="score-bar-cell">
              <div class="score-bar-top">${r.wording}</div>
              <div class="score-track"><div class="score-fill" style="width:${r.wording}%;background:${getBarColor(r.wording)}"></div></div>
            </td>
            <td><span class="global-pill tone-${quad.tone}">${r.global}</span></td>
            <td><span class="status-badge tone-${quad.tone}">${quad.label}</span></td>
            <td class="finding-cell">
              <div>${escapeHtml(r.audit.keyFinding)}</div>
              <div class="deduction-chips">${dedHtml}</div>
              ${recoPreviewHtml}
            </td>
            <td>
              <button type="button" class="btn btn-outline audit-row-btn" data-open-brand="${r.brand.id}">
                Auditer
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    // Show subtle note below table if some sites are not deployed in this jurisdiction
    let unavailNoteEl = document.getElementById('unavailableSitesNote');
    if (!unavailNoteEl) {
      unavailNoteEl = document.createElement('div');
      unavailNoteEl.id = 'unavailableSitesNote';
      unavailNoteEl.className = 'unavailable-note hidden';
      tbody.closest('.table-section').appendChild(unavailNoteEl);
    }
    if (unavailable.length) {
      unavailNoteEl.classList.remove('hidden');
      unavailNoteEl.innerHTML = `<strong>Versions non déployées pour ${escapeHtml(reg.country)} (${reg.code}) :</strong> ${unavailable
        .map((b) => escapeHtml(b.name))
        .join(', ')} — exclus de cette matrice afin de ne benchmarker que les bannières réellement disponibles dans ce pays.`;
    } else {
      unavailNoteEl.classList.add('hidden');
    }

    tbody.querySelectorAll('[data-open-brand]').forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.openBrand));
    });
  }

  /* ---------- Slide-Over Audit Drawer ---------- */
  function openDrawer(brandId) {
    state.drawerBrandId = brandId;
    document.getElementById('drawerBackdrop').classList.remove('hidden');
    document.getElementById('auditDrawer').classList.remove('hidden');
    renderDrawer();
  }

  function closeDrawer() {
    state.drawerBrandId = null;
    document.getElementById('drawerBackdrop').classList.add('hidden');
    document.getElementById('auditDrawer').classList.add('hidden');
  }

  function renderDrawer() {
    if (!state.drawerBrandId) return;
    const brand = state.brands.find((b) => b.id === state.drawerBrandId);
    if (!brand) return;

    let lawId = state.activeLaw;
    if (!hasLawVersion(brand, lawId)) {
      const firstAvail = LAW_ORDER.find((id) => hasLawVersion(brand, id));
      if (!firstAvail) return;
      lawId = firstAvail;
      state.activeLaw = firstAvail;
    }
    const reg = REGULATIONS[lawId];
    const audit = brand.audits[lawId];
    const scores = getBrandScores(brand, lawId);
    const quad = getQuadrantInfo(scores.ux, scores.wording);
    const url = brand.urls[lawId];
    const editKey = `${brand.id}_${lawId}`;

    document.getElementById('drawerGroupTag').textContent = brand.group;
    document.getElementById('drawerCmpTag').textContent = `CMP : ${brand.cmp}`;
    document.getElementById('drawerEditedBadge').classList.toggle('hidden', !state.editedKeys[editKey]);
    document.getElementById('drawerBrandTitle').textContent = brand.name;

    const urlLink = document.getElementById('drawerUrlLink');
    urlLink.textContent = `${reg.flag} ${url} ↗`;
    urlLink.href = url;

    // Law switcher tabs inside drawer (disable unavailable jurisdictions)
    const tabWrap = document.getElementById('drawerLawTabs');
    tabWrap.innerHTML = LAW_ORDER.map((id) => {
      const r = REGULATIONS[id];
      const avail = hasLawVersion(brand, id);
      if (!avail) {
        return `
          <button type="button" class="drawer-law-btn" disabled style="opacity:0.42;cursor:not-allowed;" title="Non déployé pour ${escapeHtml(r.country)}">
            ${r.flag} ${r.code} (N/A)
          </button>
        `;
      }
      const s = getBrandScores(brand, id);
      return `
        <button type="button" class="drawer-law-btn ${id === lawId ? 'active' : ''}" data-drawer-law="${id}">
          ${r.flag} ${r.code} (${s.global})
        </button>
      `;
    }).join('');

    tabWrap.querySelectorAll('.drawer-law-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLaw = btn.dataset.drawerLaw;
        renderAll();
        renderDrawer();
      });
    });

    // Visual banner wireframe
    const mock = audit.bannerMock;
    const secClass =
      mock.visualParity === 'equal'
        ? 'mock-cta mock-cta-equal'
        : mock.visualParity === 'slight-bias'
        ? 'mock-cta mock-cta-outline'
        : 'mock-cta mock-cta-weak';
    const parityLabel =
      mock.visualParity === 'equal'
        ? 'Parité visuelle respectée'
        : mock.visualParity === 'slight-bias'
        ? 'Léger contraste asymétrique'
        : 'Asymétrie visuelle / friction';

    const renderCriteriaBlock = (type, title, criteriaList, currentValues) => {
      const total = sum(currentValues);
      return `
        <div>
          <h3 class="audit-group-title">
            <span>${title}</span>
            <span class="mono-tag">${total} / 100</span>
          </h3>
          ${criteriaList
            .map((c, idx) => {
              const val = currentValues[idx];
              const cEv = getCriterionEvidence(brand.id, lawId, type, idx);
              const shotKey = `${brand.id}_${lawId}_${c.id}`;
              const specificShot = state.criterionScreenshots[shotKey];
              const autoShot = cEv && cEv.screenshot ? `${cEv.screenshot}?t=${encodeURIComponent(evidence && evidence.capturedAt || '1')}` : null;
              const fallbackBrandShot = state.customScreenshots[editKey] || (evidence && evidence.screenshotPath ? `${evidence.screenshotPath}?t=${encodeURIComponent(evidence.capturedAt || '1')}` : null);
              const finalShot = specificShot || autoShot || fallbackBrandShot;

              // Concrete issue text & tone
              let concreteTone = 'tone-unverified';
              let concreteBadge = 'Non crawlé · Estimation';
              let concreteText = '';
              if (cEv && cEv.concreteIssue) {
                concreteTone = val === 20 ? 'tone-pass' : val >= 10 ? 'tone-warn' : 'tone-fail';
                concreteBadge = cEv.measured ? 'Mesuré par crawl DOM ✓' : 'Capture crawl · Revue visuelle';
                concreteText = cEv.concreteIssue;
              } else if (evidence && evidence.status === 'BLOCKED_ANTIBOT') {
                concreteTone = 'tone-warn';
                concreteBadge = 'Bloqué anti-bot (WAF)';
                concreteText = 'Le site a bloqué le crawl automatisé (anti-bot/WAF). Importez une capture d\'écran manuelle ci-dessous pour valider ce critère sans erreur.';
              } else if (val === 20) {
                concreteTone = 'tone-pass';
                concreteBadge = 'Estimation (à confirmer par crawl)';
                concreteText = `Aucun écart signalé sur ce point (${c.label}) — lancez un crawl réel ou importez une capture pour confirmer.`;
              } else {
                concreteTone = val >= 10 ? 'tone-warn' : 'tone-fail';
                concreteBadge = 'Estimation non crawlée (−' + (20 - val) + ' pts)';
                concreteText = `Écart estimé (−${20 - val} pts) sur « ${c.label} » : ${c.desc} — Lancez « Actualiser l'audit (Crawl) » pour vérifier ce constat sur la vraie page.`;
              }

              const shotLabel = specificShot
                ? 'Capture dédiée importée'
                : autoShot
                ? (autoShot.includes('_layer2') ? 'Capture réelle · Niveau 2 (Préférences)' : autoShot.includes('_footer') ? 'Capture réelle · Pied de page' : 'Capture réelle · Bannière Niveau 1')
                : 'Capture bannière associée';

              const shotHtml = finalShot
                ? `
                  <div class="criterion-shot-block">
                    <div class="criterion-shot-bar">
                      <span><strong>Screenshot associé :</strong> ${shotLabel}</span>
                      <label class="mini-upload-btn" title="Importer une capture spécifique à ce critère">
                        Remplacer
                        <input type="file" class="hidden criterion-shot-input" data-shot-key="${shotKey}" accept="image/*" />
                      </label>
                    </div>
                    <div class="criterion-shot-stage" data-zoom-src="${escapeHtml(finalShot)}" data-zoom-caption="${escapeHtml(brand.name + ' (' + reg.code + ') — ' + c.label + ' : ' + concreteText)}">
                      <img src="${escapeHtml(finalShot)}" alt="Screenshot ${escapeHtml(c.label)}" loading="lazy" />
                    </div>
                  </div>
                `
                : `
                  <div class="criterion-shot-empty">
                    <span>Aucun screenshot capturé sur ce point (lancez le crawl ou importez une capture).</span>
                    <label class="mini-upload-btn">
                      + Screenshot
                      <input type="file" class="hidden criterion-shot-input" data-shot-key="${shotKey}" accept="image/*" />
                    </label>
                  </div>
                `;

              return `
                <div class="audit-criterion-row">
                  <div class="audit-criterion-head">
                    <strong>${escapeHtml(c.label)}</strong>
                    <span class="criteria-ref">${escapeHtml(c.ref)}</span>
                  </div>
                  <p class="audit-criterion-desc">${escapeHtml(c.desc)}</p>
                  <div class="score-selector" role="group" aria-label="${escapeHtml(c.label)}">
                    ${SCORE_LEVELS.map((lvl) => {
                      const isSel = val === lvl.value;
                      return `
                        <button
                          type="button"
                          class="score-opt ${isSel ? `selected-${lvl.tone}` : ''}"
                          data-score-type="${type}"
                          data-score-idx="${idx}"
                          data-score-val="${lvl.value}"
                          title="${lvl.label} (${lvl.value}/20)"
                        >${lvl.short} · ${lvl.label.slice(0, 4)}.</button>
                      `;
                    }).join('')}
                  </div>
                  <div class="criterion-concrete-box ${concreteTone}">
                    <div class="criterion-concrete-head">
                      <span>Constat concret sur ${escapeHtml(brand.shortName)}</span>
                      <span class="mono-tag">${escapeHtml(concreteBadge)}</span>
                    </div>
                    <div>${escapeHtml(concreteText)}</div>
                  </div>
                  ${shotHtml}
                  ${
                    val < 20 && c.recommendation
                      ? `<div class="criterion-reco-box"><strong>Recommandation (+${20 - val} pts) :</strong> ${escapeHtml(c.recommendation)}</div>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    };

    const drawerDeductions = getDeductions(brand, lawId, 'fr');
    const drawerDedHtml = drawerDeductions.length
      ? drawerDeductions
          .map(
            (d) =>
              `<span class="ded-chip ${d.lost >= 10 ? 'severe' : ''}">${d.axis} −${d.lost} pts · ${escapeHtml(d.label)}</span>`
          )
          .join('')
      : '<span class="ded-chip perfect">Aucun point déduit — conformité maximale sur les 10 critères</span>';

    const vStage = getVerificationStage(brand.id, lawId);
    const evidence = getEvidence(brand.id, lawId);
    const customShot = state.customScreenshots[editKey];
    const realShotSrc = customShot || (evidence && evidence.screenshotPath ? evidence.screenshotPath : null);
    const discrepancy = getDiscrepancy(brand, lawId);

    const domProofHtml = evidence && evidence.bannerFound
      ? `
        <div class="proof-card">
          <div class="proof-head">
            <span><strong>Mesures DOM / CSS réelles</strong> · CMP : ${escapeHtml(evidence.cmpDetected || brand.cmp)}</span>
            <span class="mono-tag">Cookies avant clic : ${evidence.preConsentCookieCount ?? '—'} · Parité : ${escapeHtml(evidence.parityVerdict || 'unknown')}</span>
          </div>
          <div style="padding:8px 12px;font-size:11.5px;color:var(--ink-secondary);border-bottom:1px solid var(--border);">
            ${escapeHtml(evidence.parityNotes || '')}
          </div>
          ${
            Array.isArray(evidence.buttons) && evidence.buttons.length
              ? `
                <div style="overflow-x:auto;">
                  <table class="dom-proof-table">
                    <thead>
                      <tr>
                        <th>Libellé exact (DOM)</th>
                        <th>Rôle</th>
                        <th>Taille</th>
                        <th>Contraste</th>
                        <th>Fond / Texte</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${evidence.buttons
                        .slice(0, 8)
                        .map(
                          (btn) => `
                        <tr>
                          <td><strong>${escapeHtml(btn.label)}</strong> <span style="color:var(--ink-muted)">(${escapeHtml(btn.tag)})</span></td>
                          <td><span class="mono-tag">${escapeHtml(btn.role)}</span></td>
                          <td>${btn.width}×${btn.height}px</td>
                          <td>${btn.contrastRatio ? btn.contrastRatio + ':1' : '—'}</td>
                          <td>
                            <span class="color-dot-preview" style="background:${escapeHtml(btn.backgroundColor)}"></span>
                            <span class="color-dot-preview" style="background:${escapeHtml(btn.color)}"></span>
                          </td>
                        </tr>
                      `
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>
              `
              : ''
          }
        </div>
      `
      : '';

    const visualProofBlock = realShotSrc
      ? `
        <div class="proof-card">
          <div class="proof-head">
            <span><strong>Capture réelle de la bannière</strong></span>
            <span class="verify-pill tone-success">Preuve visuelle chargée</span>
          </div>
          <div class="proof-img-wrap">
            <img src="${escapeHtml(realShotSrc)}" alt="Capture bannière ${escapeHtml(brand.name)} ${reg.code}" />
          </div>
          <div class="proof-upload-row">
            <span>${evidence && evidence.capturedAt ? 'Capturée le ' + escapeHtml(evidence.capturedAt.slice(0, 10)) : 'Capture importée localement'}</span>
            <label class="upload-label-btn">
              Remplacer la capture
              <input type="file" id="drawerShotUpload" accept="image/*" class="hidden" />
            </label>
          </div>
        </div>
      `
      : `
        <div class="banner-preview-box">
          <div class="banner-preview-bar">
            <span><strong>Aperçu indicatif (non capturé) :</strong> ${escapeHtml(mock.position)}</span>
            <span class="verify-pill tone-neutral">À vérifier sur capture réelle</span>
          </div>
          <div class="banner-preview-inner">
            <p class="banner-preview-text">${escapeHtml(mock.text)}</p>
            <div class="banner-preview-ctas">
              <span class="mock-cta mock-cta-primary">${escapeHtml(mock.primaryCta)}</span>
              <span class="${secClass}">${escapeHtml(mock.secondaryCta)}</span>
              <span class="mock-cta mock-cta-tertiary">${escapeHtml(mock.tertiaryCta)}</span>
            </div>
          </div>
          <div class="proof-upload-row">
            <span>Ajoutez une capture réelle (ou lancez <code>scripts/double_check.py</code>)</span>
            <label class="upload-label-btn">
              Importer screenshot
              <input type="file" id="drawerShotUpload" accept="image/*" class="hidden" />
            </label>
          </div>
        </div>
      `;

    const body = document.getElementById('drawerBody');
    body.innerHTML = `
      <div>
        <div class="audit-group-title" style="margin-bottom:6px;">
          <span>Statut Double-Check (${reg.code})</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="verify-pill tone-${getVerificationMeta(vStage).tone}">${getVerificationMeta(vStage).label}</span>
            <button type="button" class="btn btn-crawl" id="btnRecrawlThisBrand" style="padding:4px 9px;font-size:11px;">Re-crawler ce site</button>
          </div>
        </div>
        <div class="verify-bar" role="group" aria-label="Statut de vérification">
          <button type="button" class="verify-step-btn ${vStage === 'unverified' ? 'active-unverified' : ''}" data-set-stage="unverified">1. À vérifier</button>
          <button type="button" class="verify-step-btn ${vStage === 'check1' ? 'active-check1' : ''}" data-set-stage="check1">2. Check 1 · Capture</button>
          <button type="button" class="verify-step-btn ${vStage === 'verified' ? 'active-verified' : ''}" data-set-stage="verified">3. Double-Check ✓</button>
        </div>
      </div>

      ${discrepancy ? `<div class="discrepancy-alert"><strong>⚠️ Écart Double-Check détecté :</strong> ${escapeHtml(discrepancy)}</div>` : ''}

      <div class="drawer-score-summary">
        <div class="drawer-stat">
          <label>UX Visuel</label>
          <strong style="color:${getBarColor(scores.ux)}">${scores.ux}/100</strong>
        </div>
        <div class="drawer-stat">
          <label>Wording</label>
          <strong style="color:${getBarColor(scores.wording)}">${scores.wording}/100</strong>
        </div>
        <div class="drawer-stat">
          <label>Quadrant</label>
          <strong style="font-size:15px;display:block;margin-top:6px;color:${quad.color}">${quad.label}</strong>
        </div>
      </div>

      <div class="drawer-rationale-card">
        <h4>Pourquoi cette note (${scores.global}/100) ?</h4>
        <p>${escapeHtml(audit.keyFinding)}</p>
        <div class="deduction-chips">${drawerDedHtml}</div>
      </div>

      ${
        drawerDeductions.length
          ? `
            <div class="reco-plan-card">
              <h4>
                <span>Plan d'action — Recommandations prioritaires</span>
                <span class="mono-tag">${drawerDeductions.length} action${drawerDeductions.length > 1 ? 's' : ''}</span>
              </h4>
              <ul class="reco-list">
                ${drawerDeductions
                  .map(
                    (d) => `
                  <li class="reco-item">
                    <div class="reco-item-head">
                      <strong>[${d.axis}] ${escapeHtml(d.fullLabel)} (${d.score}/20)</strong>
                      <span class="reco-gain">+${d.lost} pts</span>
                    </div>
                    <div>${escapeHtml(d.recommendation)}</div>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>
          `
          : `
            <div class="reco-plan-card">
              <h4><span>Plan d'action</span><span class="mono-tag">100/100</span></h4>
              <div style="font-size:12px;color:var(--success);">Conformité maximale atteinte sur les 10 critères ${reg.code} — aucune action corrective requise.</div>
            </div>
          `
      }

      ${visualProofBlock}
      ${domProofHtml}

      <div>
        <h3 class="audit-group-title"><span>Note d'analyse (éditable)</span></h3>
        <textarea id="drawerNoteInput" class="note-textarea">${escapeHtml(audit.keyFinding)}</textarea>
      </div>

      ${renderCriteriaBlock('ux', `Conformité Visuelle — UX (${reg.code})`, reg.uxCriteria, audit.ux)}
      ${renderCriteriaBlock('wording', `Conformité Textuelle — Wording (${reg.code})`, reg.wordingCriteria, audit.wording)}
    `;

    // Bind re-crawl this specific brand button (opens security popup pre-filtered)
    const btnRecrawl = document.getElementById('btnRecrawlThisBrand');
    if (btnRecrawl) {
      btnRecrawl.addEventListener('click', () => showCrawlSecurityModal(brand.id));
    }

    // Bind lightbox zoom on any criterion screenshot
    body.querySelectorAll('[data-zoom-src]').forEach((stage) => {
      stage.addEventListener('click', () => {
        openLightbox(stage.dataset.zoomSrc, stage.dataset.zoomCaption);
      });
    });

    // Bind per-criterion screenshot uploads
    body.querySelectorAll('.criterion-shot-input').forEach((inp) => {
      inp.addEventListener('change', (evt) => {
        const file = evt.target.files && evt.target.files[0];
        if (!file) return;
        const shotKey = inp.dataset.shotKey;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxW = 960;
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            state.criterionScreenshots[shotKey] = canvas.toDataURL('image/jpeg', 0.82);
            if (getVerificationStage(brand.id, lawId) === 'unverified') {
              state.verificationStages[editKey] = 'check1';
            }
            saveState();
            renderAll();
            renderDrawer();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    });

    // Bind verification stage switcher
    body.querySelectorAll('[data-set-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.verificationStages[editKey] = btn.dataset.setStage;
        saveState();
        renderAll();
        renderDrawer();
      });
    });

    // Bind real screenshot upload (resized client-side for localStorage efficiency)
    const uploadInput = document.getElementById('drawerShotUpload');
    if (uploadInput) {
      uploadInput.addEventListener('change', (evt) => {
        const file = evt.target.files && evt.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxW = 900;
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            state.customScreenshots[editKey] = canvas.toDataURL('image/jpeg', 0.82);
            if (getVerificationStage(brand.id, lawId) === 'unverified') {
              state.verificationStages[editKey] = 'check1';
            }
            saveState();
            renderAll();
            renderDrawer();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    // Bind interactive score selectors
    body.querySelectorAll('.score-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.scoreType;
        const idx = Number(btn.dataset.scoreIdx);
        const val = Number(btn.dataset.scoreVal);
        brand.audits[lawId][type][idx] = val;
        state.editedKeys[editKey] = true;
        saveState();
        renderAll();
        renderDrawer();
      });
    });

    // Bind editable diagnostic note
    const noteEl = document.getElementById('drawerNoteInput');
    noteEl.addEventListener('change', () => {
      brand.audits[lawId].keyFinding = noteEl.value.trim();
      state.editedKeys[editKey] = true;
      saveState();
      renderAll();
    });
  }

  /* ---------- Modals (Compare 5 Laws / Add Site / Methodology) ---------- */
  function openModal(title, htmlContent) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = htmlContent;
    document.getElementById('modalOverlay').classList.remove('hidden');
  }

  function closeModal() {
    if (state.crawlPollTimer) {
      clearInterval(state.crawlPollTimer);
      state.crawlPollTimer = null;
    }
    document.getElementById('modalOverlay').classList.add('hidden');
  }

  /* ---------- Security Confirmation Popup & Live Crawl Launcher ---------- */
  async function showCrawlSecurityModal(preselectedBrandId) {
    const lawId = state.activeLaw;
    const reg = REGULATIONS[lawId];
    const availBrands = getAvailableBrands(lawId);

    let backendOnline = false;
    let chromeReady = false;
    try {
      const resp = await fetch('/api/health', { cache: 'no-store' });
      if (resp.ok) {
        const info = await resp.json();
        backendOnline = Boolean(info && info.ok);
        chromeReady = Boolean(info && info.chrome);
      }
    } catch (e) {
      backendOnline = false;
    }

    const brandOptions =
      `<option value="ALL"${!preselectedBrandId ? ' selected' : ''}>Tous les sites déployés pour ${reg.code} (${availBrands.length} sites)</option>` +
      availBrands
        .map(
          (b) =>
            `<option value="${b.id}"${preselectedBrandId === b.id ? ' selected' : ''}>${escapeHtml(b.name)} — ${escapeHtml(b.urls[lawId])}</option>`
        )
        .join('');

    const backendBanner = backendOnline
      ? `<div style="padding:9px 12px;border-radius:7px;background:var(--success-bg);color:var(--success);font-size:12px;font-weight:600;">✓ Serveur d'audit local connecté (${chromeReady ? 'Google Chrome détecté' : '⚠️ Chrome non détecté'}) — prêt à crawler en direct.</div>`
      : `<div class="discrepancy-alert"><strong>Serveur local de crawl non détecté :</strong> le crawl en direct depuis le navigateur nécessite de lancer le serveur local <code>python3 server.py</code> (sur un hébergement statique type GitHub Pages, les crawls Chrome s'exécutent uniquement en local).<div class="cli-code-box" style="margin-top:6px;">cd /Users/covindassamyclement/Documents/Privacy-Auditor && python3 server.py</div></div>`;

    openModal(
      `⚠️ Confirmation de sécurité — Actualiser l'audit (${reg.flag} ${reg.code})`,
      `
        <div id="crawlModalContainer" style="display:flex;flex-direction:column;gap:14px;">
          ${backendBanner}

          <div class="security-warning-box">
            <strong>Vérifications de sécurité avant lancement du crawl :</strong>
            <ul>
              <li><strong>Connexions externes réelles :</strong> Google Chrome va ouvrir une session en profil vierge sur les URLs officielles sélectionnées pour capturer le Niveau 1, le Niveau 2 (Préférences) et le pied de page.</li>
              <li><strong>Cohérence Geo-IP / VPN :</strong> les CMP entreprise (OneTrust, Didomi) adaptent la bannière à votre adresse IP. Pour <strong>${escapeHtml(reg.country)} (${reg.code})</strong>, assurez-vous que votre IP / VPN correspond bien au pays cible.</li>
              <li><strong>Respect strict anti-bot :</strong> aucun contournement de CAPTCHA ou WAF n'est tenté ; tout site protégé est simplement marqué <code>Bloqué anti-bot</code> pour revue manuelle.</li>
              <li><strong>Mise à jour des preuves :</strong> les nouvelles captures PNG, mesures DOM/CSS et notes mesurées remplaceront les données précédentes pour le périmètre choisi.</li>
            </ul>
          </div>

          <div class="form-grid">
            <div class="form-field full">
              <label for="crawlScopeSelect">Périmètre du crawl (${reg.flag} ${reg.country})</label>
              <select id="crawlScopeSelect">${brandOptions}</select>
            </div>
            <div class="form-field">
              <label for="crawlModeSelect">Mode Google Chrome</label>
              <select id="crawlModeSelect">
                <option value="headed" selected>Fenêtre visible (Recommandé · moins bloqué)</option>
                <option value="headless">Headless (arrière-plan)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="crawlWaitSelect">Temps d'attente chargement CMP</label>
              <select id="crawlWaitSelect">
                <option value="6" selected>6 secondes (Standard)</option>
                <option value="9">9 secondes (Sites lourds / VPN lent)</option>
              </select>
            </div>
          </div>

          <label class="security-confirm-check">
            <input type="checkbox" id="crawlSecurityCheckbox" />
            <span>Je confirme vouloir lancer ce crawl réel sur les sites sélectionnés, j'ai vérifié mon IP/VPN pour ${escapeHtml(reg.country)} et j'accepte d'actualiser les captures et notes locales.</span>
          </label>

          <div class="form-actions">
            <button type="button" class="btn btn-ghost" id="btnCancelCrawl">Annuler</button>
            <button type="button" class="btn btn-crawl" id="btnConfirmLaunchCrawl" disabled>
              Confirmer et lancer le crawl
            </button>
          </div>
        </div>
      `
    );

    const chk = document.getElementById('crawlSecurityCheckbox');
    const btnLaunch = document.getElementById('btnConfirmLaunchCrawl');
    document.getElementById('btnCancelCrawl').addEventListener('click', closeModal);

    chk.addEventListener('change', () => {
      btnLaunch.disabled = !(chk.checked && backendOnline && chromeReady);
    });

    btnLaunch.addEventListener('click', async () => {
      const scopeVal = document.getElementById('crawlScopeSelect').value;
      const headed = document.getElementById('crawlModeSelect').value === 'headed';
      const waitSec = Number(document.getElementById('crawlWaitSelect').value || 6);
      const brandsPayload = scopeVal === 'ALL' ? 'ALL' : [scopeVal];

      btnLaunch.disabled = true;
      btnLaunch.textContent = 'Lancement en cours…';

      try {
        const startResp = await fetch('/api/crawl', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            law: lawId,
            brands: brandsPayload,
            headed,
            waitSec,
            confirmed: true
          })
        });
        const startData = await startResp.json();
        if (!startResp.ok) {
          alert(startData.error || 'Impossible de lancer le crawl.');
          btnLaunch.disabled = false;
          btnLaunch.textContent = 'Confirmer et lancer le crawl';
          return;
        }
        renderCrawlProgressView(lawId);
      } catch (err) {
        alert('Erreur de connexion au serveur local de crawl : ' + err.message);
        btnLaunch.disabled = false;
        btnLaunch.textContent = 'Confirmer et lancer le crawl';
      }
    });
  }

  function renderCrawlProgressView(lawId) {
    const reg = REGULATIONS[lawId];
    const container = document.getElementById('crawlModalContainer');
    if (!container) return;

    container.innerHTML = `
      <div class="crawl-progress-wrap">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <strong id="crawlStatusHeadline">Crawl ${reg.flag} ${reg.code} en cours…</strong>
          <span id="crawlProgressCount" class="mono-tag">0 / …</span>
        </div>
        <div class="crawl-bar-track">
          <div id="crawlBarFill" class="crawl-bar-fill" style="width:6%"></div>
        </div>
        <div id="crawlLogBox" class="crawl-log-box">Initialisation de Google Chrome…</div>
        <div class="form-actions">
          <button type="button" class="btn btn-primary hidden" id="btnFinishCrawlModal">
            Appliquer les résultats et fermer
          </button>
        </div>
      </div>
    `;

    const poll = async () => {
      try {
        const r = await fetch('/api/crawl/status', { cache: 'no-store' });
        if (!r.ok) return;
        const st = await r.json();
        const pct = st.total > 0 ? Math.min(100, Math.round((st.completed / st.total) * 100)) : 10;
        const bar = document.getElementById('crawlBarFill');
        const cnt = document.getElementById('crawlProgressCount');
        const head = document.getElementById('crawlStatusHeadline');
        const logBox = document.getElementById('crawlLogBox');
        if (bar) bar.style.width = `${st.running ? Math.max(8, pct) : 100}%`;
        if (cnt) cnt.textContent = `${st.completed || 0} / ${st.total || '…'}`;
        if (head) {
          head.textContent = st.running
            ? `Crawl en cours : ${st.currentBrand || 'chargement…'}`
            : st.error
            ? `Crawl interrompu : ${st.error}`
            : `✓ Crawl ${reg.code} terminé — preuves & screenshots actualisés`;
        }
        if (logBox && Array.isArray(st.logs)) {
          logBox.innerHTML = st.logs.map((line) => `<div>${escapeHtml(line)}</div>`).join('');
          logBox.scrollTop = logBox.scrollHeight;
        }

        if (!st.running) {
          clearInterval(state.crawlPollTimer);
          state.crawlPollTimer = null;
          // Fetch fresh verified evidence immediately and sync into live UI
          const vr = await fetch('/api/verified', { cache: 'no-store' });
          if (vr.ok) {
            VERIFIED_EVIDENCE = await vr.json();
            applyVerifiedEvidenceToState(VERIFIED_EVIDENCE, true);
            saveState();
            renderAll();
            if (state.drawerBrandId) renderDrawer();
          }
          const btnDone = document.getElementById('btnFinishCrawlModal');
          if (btnDone) {
            btnDone.classList.remove('hidden');
            btnDone.addEventListener('click', closeModal);
          }
        }
      } catch (e) {
        // retry next tick
      }
    };

    poll();
    state.crawlPollTimer = setInterval(poll, 1000);
  }

  function showDoubleCheckModal() {
    const lawId = state.activeLaw;
    const reg = REGULATIONS[lawId];
    const availBrands = getAvailableBrands(lawId);
    let verifiedCount = 0;
    let check1Count = 0;
    let unverifiedCount = 0;
    const discrepancies = [];

    const rowsHtml = availBrands
      .map((b) => {
        const st = getVerificationStage(b.id, lawId);
        if (st === 'verified') verifiedCount++;
        else if (st === 'check1') check1Count++;
        else unverifiedCount++;
        const meta = getVerificationMeta(st);
        const ev = getEvidence(b.id, lawId);
        const disc = getDiscrepancy(b, lawId);
        if (disc) discrepancies.push({ brand: b.name, text: disc });
        return `
          <tr>
            <td style="text-align:left;font-weight:600;">${escapeHtml(b.name)}</td>
            <td><span class="verify-pill tone-${meta.tone}">${meta.label}</span></td>
            <td>${ev && ev.bannerFound ? escapeHtml(ev.parityVerdict) : '—'}</td>
            <td>${ev && ev.preConsentCookieCount !== undefined ? ev.preConsentCookieCount : '—'}</td>
            <td><button type="button" class="btn btn-outline audit-row-btn" data-dc-open="${b.id}">Vérifier</button></td>
          </tr>
        `;
      })
      .join('');

    openModal(
      `Protocole Double-Check — ${reg.flag} ${reg.code} (${reg.country})`,
      `
        <div style="display:flex;flex-direction:column;gap:14px;font-size:13px;color:var(--ink-secondary);">
          <div class="drawer-score-summary">
            <div class="drawer-stat"><label>Double-Check ✓</label><strong style="color:var(--success)">${verifiedCount}/${availBrands.length}</strong></div>
            <div class="drawer-stat"><label>Check 1 (Capture/DOM)</label><strong style="color:#1D5BBF">${check1Count}/${availBrands.length}</strong></div>
            <div class="drawer-stat"><label>À vérifier</label><strong style="color:var(--ink-muted)">${unverifiedCount}/${availBrands.length}</strong></div>
          </div>

          ${
            discrepancies.length
              ? `<div class="discrepancy-alert"><strong>⚠️ ${discrepancies.length} écart(s) détecté(s) entre DOM mesuré et note manuelle :</strong><br/>${discrepancies.map((d) => `• <strong>${escapeHtml(d.brand)}</strong> : ${escapeHtml(d.text)}`).join('<br/>')}</div>`
              : ''
          }

          <div>
            <strong>Lancer la Passe 1 automatique (Chrome local + mesures CSS/DOM + captures PNG) :</strong>
            <div class="cli-code-box">python3 scripts/double_check.py --law ${reg.code} --headed</div>
            <p style="margin:4px 0 0;font-size:12px;color:var(--ink-muted);">
              Le script ouvre chaque URL en profil vierge, capture la bannière dans <code>captures/${reg.code}/</code>, mesure exactement la taille, les couleurs et le contraste WCAG de chaque bouton, compte les cookies avant clic et met à jour <code>data/verified_audits.js</code>. Pour les pays hors France, activez d'abord votre VPN dans le pays cible.
            </p>
          </div>

          <div class="table-wrapper">
            <table class="heatmap-table">
              <thead>
                <tr>
                  <th>Maison</th>
                  <th>Statut</th>
                  <th>Parité DOM</th>
                  <th>Cookies avant clic</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      `
    );

    document.querySelectorAll('[data-dc-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal();
        openDrawer(btn.dataset.dcOpen);
      });
    });
  }

  function showCompareModal() {
    const headerCols = LAW_ORDER.map((id) => `<th>${REGULATIONS[id].flag} ${id}<br/><small style="font-weight:400;color:var(--ink-muted)">${REGULATIONS[id].countryCode}</small></th>`).join('');

    const bodyRows = state.brands
      .map((b) => {
        let totalSum = 0;
        let availCount = 0;
        const cells = LAW_ORDER.map((lawId) => {
          if (!hasLawVersion(b, lawId)) {
            return `<td><span class="verify-pill tone-neutral" title="Non déployé dans ce pays">N/A</span></td>`;
          }
          const s = getBrandScores(b, lawId);
          totalSum += s.global;
          availCount++;
          const q = getQuadrantInfo(s.ux, s.wording);
          return `
            <td>
              <span class="heat-cell tone-${q.tone}" data-jump-brand="${b.id}" data-jump-law="${lawId}" title="Cliquer pour auditer ${escapeHtml(b.name)} (${lawId})">
                <strong>${s.global}</strong>
                <small>UX ${s.ux} · W ${s.wording}</small>
              </span>
            </td>
          `;
        }).join('');

        const avgAvail = availCount ? Math.round(totalSum / availCount) : 0;
        const badge = b.featured
          ? '<span class="star-badge">Clé</span>'
          : b.vcaEcosystem
          ? '<span class="star-badge">Écosystème VCA</span>'
          : '';
        return `
          <tr class="${b.featured || b.vcaEcosystem ? 'row-featured' : ''}">
            <td>${escapeHtml(b.name)} ${badge}</td>
            ${cells}
            <td><strong style="font-family:var(--font-mono);font-size:14px;">${avgAvail}</strong><br/><small style="color:var(--ink-muted)">${availCount}/6 pays</small></td>
          </tr>
        `;
      })
      .join('');

    openModal(
      `Comparatif Global — Les ${state.brands.length} Sites sur les 6 Législations`,
      `
        <p style="margin-top:0;color:var(--ink-secondary);font-size:13px;">
          Vue consolidée des scores globaux (UX &amp; Wording) par pays. Cliquez sur une cellule pour ouvrir l'audit détaillé de la maison dans la juridiction correspondante.
        </p>
        <div class="table-wrapper">
          <table class="heatmap-table">
            <thead>
              <tr>
                <th>Maison</th>
                ${headerCols}
                <th>Moy. 6 lois</th>
              </tr>
            </thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      `
    );

    document.querySelectorAll('[data-jump-brand]').forEach((cell) => {
      cell.addEventListener('click', () => {
        state.activeLaw = cell.dataset.jumpLaw;
        closeModal();
        renderAll();
        openDrawer(cell.dataset.jumpBrand);
      });
    });
  }

  function showAddBrandModal() {
    openModal(
      'Ajouter une marque / un site au benchmark',
      `
        <form id="addBrandForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="fName">Nom de la Maison *</label>
              <input id="fName" required placeholder="ex. Burberry" />
            </div>
            <div class="form-field">
              <label for="fGroup">Groupe</label>
              <select id="fGroup">
                <option value="Indépendant">Indépendant</option>
                <option value="LVMH">LVMH</option>
                <option value="Richemont">Richemont</option>
                <option value="Kering">Kering</option>
              </select>
            </div>
            <div class="form-field">
              <label for="fCmp">CMP détectée</label>
              <input id="fCmp" value="OneTrust" placeholder="OneTrust, Didomi, Cookiebot..." />
            </div>
            <div class="form-field">
              <label for="fSector">Secteur</label>
              <input id="fSector" value="Mode & Luxe" />
            </div>
            <div class="form-field full">
              <label for="fUrlGDPR">🇫🇷 URL France (GDPR) *</label>
              <input id="fUrlGDPR" type="url" required placeholder="https://fr.burberry.com/" />
            </div>
            <div class="form-field">
              <label for="fUrlCPRA">🇺🇸 URL USA (CPRA)</label>
              <input id="fUrlCPRA" type="url" placeholder="https://us.burberry.com/" />
            </div>
            <div class="form-field">
              <label for="fUrlAPPI">🇯🇵 URL Japon (APPI)</label>
              <input id="fUrlAPPI" type="url" placeholder="https://jp.burberry.com/" />
            </div>
            <div class="form-field">
              <label for="fUrlPIPA">🇰🇷 URL Corée du Sud (PIPA)</label>
              <input id="fUrlPIPA" type="url" placeholder="https://kr.burberry.com/" />
            </div>
            <div class="form-field">
              <label for="fUrlLGPD">🇧🇷 URL Brésil (LGPD)</label>
              <input id="fUrlLGPD" type="url" placeholder="https://br.burberry.com/" />
            </div>
            <div class="form-field full">
              <label for="fUrlPIPL">🇨🇳 URL Chine (PIPL)</label>
              <input id="fUrlPIPL" type="url" placeholder="https://www.burberry.cn/" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-ghost" id="btnCancelAdd">Annuler</button>
            <button type="submit" class="btn btn-primary">Ajouter et auditer</button>
          </div>
        </form>
      `
    );

    document.getElementById('btnCancelAdd').addEventListener('click', closeModal);
    document.getElementById('addBrandForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const group = document.getElementById('fGroup').value;
      const cmp = document.getElementById('fCmp').value.trim() || 'Inconnue';
      const sector = document.getElementById('fSector').value.trim() || 'Luxe';
      const frUrl = document.getElementById('fUrlGDPR').value.trim();

      const monogram = name
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 3);

      const id = 'custom_' + Date.now();
      const urls = {
        GDPR: frUrl,
        CPRA: document.getElementById('fUrlCPRA').value.trim() || frUrl,
        APPI: document.getElementById('fUrlAPPI').value.trim() || frUrl,
        PIPA: document.getElementById('fUrlPIPA').value.trim() || frUrl,
        LGPD: document.getElementById('fUrlLGPD').value.trim() || frUrl,
        PIPL: document.getElementById('fUrlPIPL').value.trim() || frUrl
      };

      const defaultAudit = () => ({
        ux: [10, 10, 10, 10, 10],
        wording: [10, 10, 10, 10, 10],
        keyFinding: 'Audit initialisé (50/50) — cliquez sur les critères ci-dessous pour noter ce site.',
        bannerMock: {
          position: 'Bandeau personnalisé',
          text: `${name} utilise des cookies. Ajustez la grille d'audit après inspection locale.`,
          primaryCta: 'Accepter',
          secondaryCta: 'Refuser',
          tertiaryCta: 'Paramètres',
          visualParity: 'slight-bias'
        }
      });

      const newBrand = {
        id,
        name,
        shortName: name,
        monogram,
        group,
        sector,
        featured: false,
        cmp,
        brandColor: '#5B6C8F',
        urls,
        audits: {
          GDPR: defaultAudit(),
          CPRA: defaultAudit(),
          APPI: defaultAudit(),
          PIPA: defaultAudit(),
          LGPD: defaultAudit(),
          PIPL: defaultAudit()
        }
      };

      state.brands.push(newBrand);
      saveState();
      closeModal();
      renderAll();
      openDrawer(id);
    });
  }

  function showMethodologyModal() {
    openModal(
      'Méthodologie, Textes de Lois 2024–2026 & Protocole Geo-IP',
      `
        <div style="display:flex;flex-direction:column;gap:14px;font-size:13px;color:var(--ink-secondary);line-height:1.6;">
          <p style="margin:0;">
            <strong>1. Double axe de notation (0 à 100 par axe) :</strong><br/>
            Chaque bannière est évaluée sur <strong>5 critères UX (conformité visuelle)</strong> et <strong>5 critères Wording (conformité textuelle)</strong> spécifiquement dérivés des textes en vigueur dans le pays cible. Chaque critère est noté sur 5 paliers (<code>0</code> Non conforme · <code>5</code> Faible · <code>10</code> Partiel · <code>15</code> Bon · <code>20</code> Exemplaire), pour un total exact de 100 points par axe. Le seuil du quadrant <strong>Exemplaire</strong> est fixé à <strong>≥ 65/100</strong> sur les deux axes.
          </p>
          <p style="margin:0;">
            <strong>2. Référentiels juridiques intégrés (dernières versions 2024–2026) :</strong>
          </p>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            <li><strong>GDPR (France / UE)</strong> — RGPD Art. 5 &amp; 7, Loi Informatique &amp; Libertés Art. 82, Lignes directrices CNIL et rapport EDPB Cookie Banner Taskforce sur les dark patterns.</li>
            <li><strong>CPRA (États-Unis / Californie)</strong> — CCPA amendé par CPRA (§1798.135, Regs §7004 &amp; §7025), <em>CPPA Enforcement Advisory 2024-02</em> (Symmetry in Choice) et obligation de respect du signal navigateur <strong>Global Privacy Control (GPC)</strong>.</li>
            <li><strong>APPI (Japon)</strong> — <em>Act on the Protection of Personal Information</em> Art. 26-2/31 sur les <em>Personally Referable Information</em> (PRI) + <em>Telecommunications Business Act</em> (TBA Art. 27-12, 外部送信規律).</li>
            <li><strong>PIPA (Corée du Sud)</strong> — Directive PIPC de janvier 2024 sur les données comportementales (행태정보) et <strong>amendement PIPA entré en vigueur le 11 septembre 2026</strong> portant les sanctions jusqu'à 10 % du CA annuel.</li>
            <li><strong>LGPD (Brésil — parfois notée « LGPR »)</strong> — <em>Lei nº 13.709/2018</em> (Art. 6, 8 &amp; 9) et <em>Guia Orientativo sobre Cookies</em> de l'ANPD (parité « Rejeitar Tudo » au 1er niveau, portugais natif, interdiction du consentement implicite).</li>
            <li><strong>PIPL (Chine continentale)</strong> — <em>Personal Information Protection Law</em> (Art. 14, 17, 23, 29 &amp; 39), <strong>Mesures d'audit de conformité CAC</strong> (en vigueur depuis le 1er mai 2025) et standards <strong>TC260 / MIIT</strong> (consentement séparé « 单独同意 », chinois simplifié intégral, interdiction du consentement groupé et des dark patterns).</li>
          </ul>
          <p style="margin:0;padding:12px 14px;background:var(--gold-soft);border:1px solid rgba(181,148,91,0.45);border-radius:8px;color:var(--ink);">
            <strong>3. Vérification terrain &amp; Geo-IP :</strong><br/>
            Les CMP entreprise déployées par les maisons de luxe (OneTrust, Didomi) combinent l'URL locale et la <strong>géolocalisation IP</strong> pour servir la bannière adaptée au pays. Le jeu de données préchargé constitue un benchmark de référence calibré par pays et par CMP ; pour vos audits live, connectez un VPN dans le pays cible (Paris, Los Angeles, Tokyo, Séoul, São Paulo), ouvrez les liens listés sous la matrice en navigation privée, et mettez à jour chaque critère directement dans le tiroir d'audit (sauvegarde locale automatique + export CSV).
          </p>
        </div>
      `
    );
  }

  /* ---------- Export CSV ---------- */
  function exportCurrentLawCsv() {
    const reg = REGULATIONS[state.activeLaw];
    const headers = [
      'Legislation',
      'Pays',
      'Maison',
      'Groupe',
      'Secteur',
      'URL Analysee',
      'CMP',
      'Statut Double-Check',
      'Score UX (/100)',
      'Score Wording (/100)',
      'Score Global (/100)',
      'Quadrant',
      'Raison de la note',
      'Recommandations actionnables'
    ];

    const lines = [headers.join(';')];
    getAvailableBrands(state.activeLaw).forEach((b) => {
      const s = getBrandScores(b, state.activeLaw);
      const q = getQuadrantInfo(s.ux, s.wording);
      const vMeta = getVerificationMeta(getVerificationStage(b.id, state.activeLaw));
      const recos = getDeductions(b, state.activeLaw, 'fr')
        .map((d) => `[${d.axis} +${d.lost} pts - ${d.label}] ${d.recommendation}`)
        .join(' | ');
      const row = [
        reg.code,
        reg.country,
        b.name,
        b.group,
        b.sector,
        b.urls[state.activeLaw],
        b.cmp,
        vMeta.label,
        s.ux,
        s.wording,
        s.global,
        q.label,
        b.audits[state.activeLaw].keyFinding,
        recos || 'Conformite maximale (aucune action requise)'
      ].map((val) => `"${String(val).replace(/"/g, '""')}"`);
      lines.push(row.join(';'));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `benchmark-cmp-luxe-${reg.code.toLowerCase()}-${reg.countryCode.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  /* ---------- Update Filter Counts ---------- */
  function updateGroupChipCounts() {
    const avail = getAvailableBrands(state.activeLaw);
    const counts = { ALL: avail.length };
    avail.forEach((b) => {
      counts[b.group] = (counts[b.group] || 0) + 1;
    });
    document.querySelectorAll('#groupFilters .filter-chip').forEach((chip) => {
      const g = chip.dataset.group;
      const baseLabel = g === 'ALL' ? 'All' : g === 'Indépendant' ? 'Independent' : g;
      chip.textContent = `${baseLabel} (${counts[g] || 0})`;
      chip.classList.toggle('active', state.activeGroup === g);
    });
  }

  /* ---------- Fullscreen Matrix Toggle & Responsive Resize ---------- */
  function renderExpandedLawBar() {
    const bar = document.getElementById('expandedLawBar');
    if (!bar) return;
    bar.classList.toggle('hidden', !state.matrixExpanded);
    if (!state.matrixExpanded) return;
    bar.innerHTML = LAW_ORDER.map((id) => {
      const r = REGULATIONS[id];
      return `
        <button type="button" class="expanded-law-pill ${id === state.activeLaw ? 'active' : ''}" data-exp-law="${id}">
          ${r.flag} ${r.code}
        </button>
      `;
    }).join('');
    bar.querySelectorAll('[data-exp-law]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLaw = btn.dataset.expLaw;
        renderAll();
      });
    });
  }

  function setMatrixExpanded(expanded) {
    state.matrixExpanded = Boolean(expanded);
    const card = document.getElementById('matrixCard');
    const btn = document.getElementById('btnExpandMatrix');
    const label = document.getElementById('expandBtnLabel');
    if (!card || !btn) return;

    card.classList.toggle('is-expanded', state.matrixExpanded);
    document.body.classList.toggle('matrix-expanded-lock', state.matrixExpanded);
    btn.setAttribute('aria-pressed', String(state.matrixExpanded));
    btn.querySelector('.icon-expand').classList.toggle('hidden', state.matrixExpanded);
    btn.querySelector('.icon-collapse').classList.toggle('hidden', !state.matrixExpanded);
    if (label) label.textContent = state.matrixExpanded ? 'Réduire' : 'Agrandir';

    renderExpandedLawBar();
    // Wait one frame so CSS layout computes the new stage width/height
    requestAnimationFrame(() => renderMatrix());
  }

  /* ---------- Master Render ---------- */
  function renderAll() {
    renderLawSwitcher();
    renderLegalContext();
    updateGroupChipCounts();
    renderExpandedLawBar();
    renderMatrix();
    renderSidePanel();
    renderTable();
    updateResetButtonVisibility();
  }

  /* ---------- Global Event Listeners ---------- */
  function bindEvents() {
    // Group filters
    document.querySelectorAll('#groupFilters .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeGroup = chip.dataset.group;
        renderAll();
      });
    });

    // Criteria reference tabs
    document.querySelectorAll('[data-criteria-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeCriteriaTab = tab.dataset.criteriaTab;
        document.querySelectorAll('[data-criteria-tab]').forEach((t) =>
          t.classList.toggle('active', t === tab)
        );
        renderSidePanel();
      });
    });

    // Spotlight VCA toggle
    const btnVca = document.getElementById('btnSpotlightVca');
    btnVca.addEventListener('click', () => {
      state.spotlightVca = !state.spotlightVca;
      btnVca.classList.toggle('active', state.spotlightVca);
      btnVca.setAttribute('aria-pressed', String(state.spotlightVca));
      renderMatrix();
    });

    // Reset edits
    document.getElementById('btnResetEdits').addEventListener('click', () => {
      if (!confirm('Réinitialiser tous les scores modifiés, captures importées et sites ajoutés aux valeurs initiales ?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state.brands = cloneData(window.CMP_BRANDS);
      state.editedKeys = {};
      state.verificationStages = { prada_GDPR: 'check1' };
      state.customScreenshots = {};
      state.criterionScreenshots = {};
      applyVerifiedEvidenceToState(VERIFIED_EVIDENCE, false);
      renderAll();
      if (state.drawerBrandId) renderDrawer();
    });

    // Search & Sort
    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderTable();
    });
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderTable();
    });

    // Drawer close
    document.getElementById('btnCloseDrawer').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);

    // Top bar actions
    document.getElementById('btnRunCrawl').addEventListener('click', () => showCrawlSecurityModal(null));
    document.getElementById('btnDoubleCheck').addEventListener('click', showDoubleCheckModal);
    document.getElementById('btnCompareAll').addEventListener('click', showCompareModal);
    document.getElementById('btnAddBrand').addEventListener('click', showAddBrandModal);
    document.getElementById('btnExportCsv').addEventListener('click', exportCurrentLawCsv);
    document.getElementById('btnMethodology').addEventListener('click', showMethodologyModal);

    // Lightbox close
    const btnCloseLb = document.getElementById('btnCloseLightbox');
    const lbOverlay = document.getElementById('lightboxOverlay');
    if (btnCloseLb) btnCloseLb.addEventListener('click', closeLightbox);
    if (lbOverlay) {
      lbOverlay.addEventListener('click', (e) => {
        if (e.target.id === 'lightboxOverlay') closeLightbox();
      });
    }

    // Modal close
    document.getElementById('btnCloseModal').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'modalOverlay') closeModal();
    });

    // Scale toggle (Log / Linear)
    document.querySelectorAll('#scaleToggle .scale-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.matrixScale = pill.dataset.scale;
        document.querySelectorAll('#scaleToggle .scale-pill').forEach((p) =>
          p.classList.toggle('active', p === pill)
        );
        renderMatrix();
      });
    });

    // Expand / collapse fullscreen matrix
    const btnExpand = document.getElementById('btnExpandMatrix');
    if (btnExpand) {
      btnExpand.addEventListener('click', () => setMatrixExpanded(!state.matrixExpanded));
    }

    // Responsive re-render on window resize when matrix is expanded
    let resizeRaf = null;
    window.addEventListener('resize', () => {
      if (!state.matrixExpanded) return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => renderMatrix());
    });

    // Escape key closes lightbox -> modal -> drawer -> expanded matrix in priority order
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const lb = document.getElementById('lightboxOverlay');
        const modal = document.getElementById('modalOverlay');
        if (lb && !lb.classList.contains('hidden')) {
          closeLightbox();
        } else if (modal && !modal.classList.contains('hidden')) {
          closeModal();
        } else if (state.drawerBrandId) {
          closeDrawer();
        } else if (state.matrixExpanded) {
          setMatrixExpanded(false);
        }
      }
    });
  }

  // Boot: apply any existing verified crawl evidence & also refresh from /api/verified if local server is active
  applyVerifiedEvidenceToState(VERIFIED_EVIDENCE, false);
  bindEvents();
  renderAll();

  fetch('/api/verified', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((fresh) => {
      if (fresh && Object.keys(fresh).length) {
        VERIFIED_EVIDENCE = fresh;
        applyVerifiedEvidenceToState(VERIFIED_EVIDENCE, false);
        renderAll();
      }
    })
    .catch(() => {});
})();
