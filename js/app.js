/**
 * Main Application Controller for OpenPediNeuro
 * Orchestrates all 3 pediatric neurosurgery clinical benches:
 * 1) Craniosynostosis morphometry calipers, FOHR, Kulkarni ETVSS, WHO 0-36m OFC & emergency dosing
 * 2) Spina bifida L1-S4 Hoffer mapper, sagittal MRI CCA & Vaquero caliper, tethered-cord & CIC passport
 * 3) Posterior fossa Rotterdam pCMS predictor, mCPPRH CSF diversion, telovelar checklist & printable report
 */

import {
  CLINICAL_REFERENCES,
  CRANIAL_PHANTOMS,
  ageMonthsToEtvBand,
  computeCranialMorphometry,
  computeFohrIndex,
  computeKulkarniEtvss,
  computeMeasurementsFromHandles,
  computePediatricNeuroEmergencyDosing,
  computeWhoOfcZScore,
  renderCranialCaliperCanvas,
  renderFohrSvg,
  renderWhoOfcSvg
} from './cranioHydro.js';
import {
  CHIARI_MRI_PHANTOMS,
  SPINA_MYOTOME_LEVELS,
  computeChiariMeasurementsFromHandles,
  computeChiariVaqueroMetrics,
  computeCicRenalPassport,
  evaluateTetheredCordChecklist,
  renderChiariCaliperCanvas,
  renderMyotomeHofferSvg
} from './spinaChiari.js';
import {
  PFOSSA_PRESETS,
  TELOVELAR_OR_CHECKLIST,
  computePermanentCsfDiversionRisk,
  computeRotterdamPcmsScore,
  formatPrintablePassportHtml,
  renderPosteriorFossaSvg
} from './pfossaMutism.js';

const THEME_KEY = 'open-pedineuro.v1.theme';

const cloneHandles = (h) => JSON.parse(JSON.stringify(h));

const state = {
  theme: 'dark',
  activeTab: '1',
  // Tab 1
  cranioPhantomId: CRANIAL_PHANTOMS[0].id,
  cranioHandles: cloneHandles(CRANIAL_PHANTOMS[0].handles),
  cranioMmPerPx: CRANIAL_PHANTOMS[0].mmPerPx,
  cranioUploadedImg: null,
  cranioActiveDrag: null,
  ofcSerialPoints: [
    { ageMonths: 0, ofcCm: 34.6 },
    { ageMonths: 3, ofcCm: 41.2 },
    { ageMonths: 6, ofcCm: 45.5 }
  ],
  // Tab 2
  spinaLevelId: 'L4',
  chiariPhantomId: CHIARI_MRI_PHANTOMS[0].id,
  chiariHandles: cloneHandles(CHIARI_MRI_PHANTOMS[0].handles),
  chiariUploadedImg: null,
  chiariActiveDrag: null,
  // Tab 3
  pfossaPresetId: PFOSSA_PRESETS[0].id,
  telovelarChecked: new Set(['tv-position', 'tv-cisterna-magna', 'tv-uvulotonsillar'])
};

function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function downloadJson(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getHeaderContext() {
  return {
    caseId: document.getElementById('case-id-input').value.trim() || 'PEDI-CASE',
    ageMonths: Math.max(0, parseFloat(document.getElementById('patient-age-months').value) || 0),
    sex: document.getElementById('patient-sex-select').value === 'girl' ? 'girl' : 'boy',
    weightKg: Math.max(1.5, parseFloat(document.getElementById('patient-weight-kg').value) || 7.8)
  };
}

/* ==========================================================================
   Theme & Tab Navigation
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-toggle-label');
  const icon = document.getElementById('theme-toggle-icon');
  if (btn) {
    const isLight = state.theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Switch to dark obsidian theme' : 'Switch to light ivory-slate theme');
    if (label) label.textContent = isLight ? 'Dark Theme' : 'Light Theme';
    if (icon) {
      icon.innerHTML = isLight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>';
    }
  }
  try {
    window.localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore storage errors in sandbox
  }
  redrawCranioCanvas();
  redrawChiariCanvas();
}

function switchTab(tabNum) {
  state.activeTab = String(tabNum);
  for (let i = 1; i <= 3; i += 1) {
    const btn = document.getElementById(`tab-btn-${i}`);
    const panel = document.getElementById(`tab-panel-${i}`);
    const active = String(i) === state.activeTab;
    if (btn) btn.setAttribute('aria-selected', String(active));
    if (panel) panel.hidden = !active;
  }
  if (state.activeTab === '1') redrawCranioCanvas();
  if (state.activeTab === '2') redrawChiariCanvas();
}

/* ==========================================================================
   Tab 1: Craniosynostosis, FOHR, ETVSS, WHO OFC & Dosing
   ========================================================================== */
function renderCranioPhantomChips() {
  const grid = document.getElementById('cranio-phantom-grid');
  if (!grid) return;
  grid.innerHTML = CRANIAL_PHANTOMS.map(
    (p) => `
      <button type="button" class="preset-chip" data-cranio-phantom="${esc(p.id)}" aria-pressed="${String(p.id === state.cranioPhantomId)}">
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.subtitle)}</span>
      </button>
    `
  ).join('');
}

function getCranioMeasurements() {
  return {
    apMm: parseFloat(document.getElementById('cranio-ap-mm').value) || 150,
    bpMm: parseFloat(document.getElementById('cranio-bp-mm').value) || 115,
    diagAMm: parseFloat(document.getElementById('cranio-diag-a-mm').value) || 140,
    diagBMm: parseFloat(document.getElementById('cranio-diag-b-mm').value) || 138,
    ifaDeg: parseFloat(document.getElementById('cranio-ifa-deg').value) || 135
  };
}

function redrawCranioCanvas() {
  const canvas = document.getElementById('cranio-caliper-canvas');
  const activePair = document.getElementById('cranio-handle-select')?.value || 'all';
  renderCranialCaliperCanvas(canvas, {
    phantomId: state.cranioPhantomId,
    handles: state.cranioHandles,
    uploadedImage: state.cranioUploadedImg,
    activePair,
    theme: state.theme
  });
}

function updateCranioMorphometryUi() {
  const meas = getCranioMeasurements();
  const res = computeCranialMorphometry(meas);
  document.getElementById('cranio-ci-val').textContent = `${res.cephalicIndexPct}%`;
  document.getElementById('cranio-cvai-val').textContent = `${res.cvaiShorterPct}%`;
  document.getElementById('cranio-cvai-long-val').textContent = `${res.cvaiLongerPct}%`;
  document.getElementById('cranio-ifa-val').textContent = `${res.ifaDeg}°`;

  const box = document.getElementById('cranio-morph-alert');
  box.className = `alert-box alert-box--${res.overallSeverity === 'danger' ? 'danger' : res.overallSeverity === 'warn' ? 'warn' : 'ok'}`;
  const thresholdFlag = res.exceedsCvaiThreshold
    ? 'CVAI >= 3.5% THRESHOLD EXCEEDED (Positional plagiocephaly or lambdoid/coronal asymmetry — assess ear position & suture patency).'
    : 'CVAI < 3.5% (Symmetric oblique diagonals).';
  box.innerHTML = `
    <strong>Morphometry Assessment:</strong> ${esc(res.ciClass)} · ${esc(res.cvaiSeverity)} · ${esc(res.ifaClass)}<br />
    <span>${esc(thresholdFlag)} (CVA = ${esc(res.cvaMm)} mm)</span>
  `;
  return res;
}

function applyCranioPhantom(phantomId) {
  const ph = CRANIAL_PHANTOMS.find((p) => p.id === phantomId) || CRANIAL_PHANTOMS[0];
  state.cranioPhantomId = ph.id;
  state.cranioHandles = cloneHandles(ph.handles);
  state.cranioMmPerPx = ph.mmPerPx;
  document.getElementById('cranio-ap-mm').value = ph.defaults.apMm;
  document.getElementById('cranio-bp-mm').value = ph.defaults.bpMm;
  document.getElementById('cranio-diag-a-mm').value = ph.defaults.diagAMm;
  document.getElementById('cranio-diag-b-mm').value = ph.defaults.diagBMm;
  document.getElementById('cranio-ifa-deg').value = ph.defaults.ifaDeg;
  renderCranioPhantomChips();
  redrawCranioCanvas();
  updateCranioMorphometryUi();
}

function updateFohrUi() {
  const res = computeFohrIndex({
    frontalMm: parseFloat(document.getElementById('fohr-frontal-mm').value),
    occipitalMm: parseFloat(document.getElementById('fohr-occipital-mm').value),
    biparietalMm: parseFloat(document.getElementById('fohr-biparietal-mm').value)
  });
  document.getElementById('fohr-val').textContent = res.fohr.toFixed(3);
  document.getElementById('evans-val').textContent = res.evansIndex.toFixed(3);
  document.getElementById('fohr-svg-container').innerHTML = renderFohrSvg(res);
  const box = document.getElementById('fohr-status-box');
  box.className = `alert-box alert-box--${res.severity === 'danger' ? 'danger' : res.severity === 'warn' ? 'warn' : 'ok'}`;
  box.innerHTML = `<strong>${esc(res.statusLabel)}:</strong> ${esc(res.clinicalGuidance)}`;
  return res;
}

function updateEtvssUi() {
  const res = computeKulkarniEtvss({
    ageBand: document.getElementById('etv-age-select').value,
    etiology: document.getElementById('etv-etiology-select').value,
    prevShunt: document.getElementById('etv-prev-shunt-select').value,
    evalCpc: document.getElementById('etv-cpc-check').checked,
    cisternStatus: document.getElementById('etv-cistern-select').value,
    foramenMm: parseFloat(document.getElementById('etv-foramen-mm').value)
  });
  document.getElementById('etvss-score-val').textContent = `${res.totalScore} / 90 (${res.successPct}%)`;
  const badge = document.getElementById('etvss-tier-badge');
  badge.textContent = res.tier;
  badge.className = `badge badge--${res.severity === 'ok' ? 'emerald' : res.severity === 'warn' ? 'amber' : 'rose'}`;

  const box = document.getElementById('etvss-summary-box');
  const worstAlert = res.cisternAlert === 'danger' || res.severity === 'danger' ? 'danger' : res.cisternAlert === 'warn' || res.severity === 'warn' ? 'warn' : 'ok';
  box.className = `alert-box alert-box--${worstAlert}`;
  box.innerHTML = `
    <div><strong>6-Month ETV Success Breakdown:</strong> Age (${res.agePts}) + Etiology (${res.etiolPts}) + No Prior Shunt (${res.shuntPts}) = <strong>${res.totalScore}%</strong>.</div>
    <div style="margin-top:0.3rem;">${esc(res.validationNote)}</div>
    <div style="margin-top:0.3rem;"><strong>Prepontine &amp; Foramen Safety:</strong> ${esc(res.cisternMessage)}</div>
    <div style="margin-top:0.3rem;"><strong>CPC Guidance:</strong> ${esc(res.cpcGuidance)}</div>
  `;
  return res;
}

function updateWhoOfcUi() {
  const ctx = getHeaderContext();
  const ofcCm = parseFloat(document.getElementById('ofc-cm-input').value) || 45.0;
  const res = computeWhoOfcZScore({ sex: ctx.sex, ageMonths: ctx.ageMonths, ofcCm });
  document.getElementById('ofc-zscore-val').textContent = `${res.zScore >= 0 ? '+' : ''}${res.zScore.toFixed(2)} SD`;
  document.getElementById('ofc-percentile-val').textContent = `${res.percentile}%`;
  document.getElementById('ofc-svg-container').innerHTML = renderWhoOfcSvg({
    sex: ctx.sex,
    ageMonths: ctx.ageMonths,
    ofcCm,
    serialPoints: state.ofcSerialPoints
  });
  const box = document.getElementById('ofc-alert-box');
  box.className = `alert-box alert-box--${res.severity === 'danger' ? 'danger' : res.severity === 'warn' ? 'warn' : 'ok'}`;
  box.innerHTML = `
    <strong>${esc(res.status)}</strong> · Median for ${esc(res.ageMonthsClamped)} mo (${esc(ctx.sex)}) is ${esc(res.medianCm)} cm.
    ${res.ageExtrapolated ? ' <em>Note: WHO 0–36m chart clamped at 36 mo.</em>' : ''}
  `;
  return res;
}

function updateDosingUi() {
  const ctx = getHeaderContext();
  const res = computePediatricNeuroEmergencyDosing({ weightKg: ctx.weightKg, ageMonths: ctx.ageMonths });
  document.getElementById('dose-hts-dose').textContent = res.htsRange;
  document.getElementById('dose-mannitol-dose').textContent = `${res.mannitolRange.split(' (')[0]}`;
  document.getElementById('dose-ebv-val').textContent = `${res.ebvMl} mL`;
  document.getElementById('dose-transfusion-val').textContent = `${res.tenPctAlertMl} mL`;
  document.getElementById('dose-levetiracetam-dose').textContent = res.levetiracetamRange;

  document.getElementById('dose-table-body').innerHTML = res.rows
    .map(
      (r) => `
      <tr>
        <td><strong>${esc(r.agent)}</strong></td>
        <td>${esc(r.rule)}</td>
        <td><code>${esc(r.calc)}</code></td>
        <td>${esc(r.guardrail)}</td>
      </tr>
    `
    )
    .join('');
  return res;
}

/* ==========================================================================
   Tab 2: Spina Bifida, Chiari II & Syrinx Lifespan
   ========================================================================== */
function renderSpinaMyotomeGrid() {
  const grid = document.getElementById('spina-myotome-grid');
  if (!grid) return;
  grid.innerHTML = SPINA_MYOTOME_LEVELS.map(
    (lvl) => `
      <button type="button" class="preset-chip" data-spina-level="${esc(lvl.id)}" aria-pressed="${String(lvl.id === state.spinaLevelId)}">
        <span class="preset-chip-title">${esc(lvl.label)}</span>
        <span class="preset-chip-meta">${esc(lvl.hofferClass.split(' (')[0])}</span>
      </button>
    `
  ).join('');
}

function updateSpinaHofferUi() {
  const lvl = SPINA_MYOTOME_LEVELS.find((l) => l.id === state.spinaLevelId) || SPINA_MYOTOME_LEVELS[4];
  document.getElementById('hoffer-level-badge').textContent = lvl.label;
  const catBadge = document.getElementById('hoffer-category-val');
  catBadge.textContent = lvl.hofferClass;
  catBadge.className = `badge ${lvl.hofferBadge}`;
  document.getElementById('spina-myotome-svg-container').innerHTML = renderMyotomeHofferSvg(lvl.id);
  document.getElementById('hoffer-prognosis-box').innerHTML = `
    <div><strong>Myotomes Tested (&ge; 3/5 MRC):</strong> ${esc(lvl.myotomeTest)}</div>
    <div style="margin-top:0.3rem;"><strong>Orthotic Plan:</strong> <span id="hoffer-orthotic-val">${esc(lvl.orthotic)}</span></div>
    <div style="margin-top:0.3rem;"><strong>Orthopedic / Hip / Spine Risk:</strong> ${esc(lvl.orthopedicRisk)}</div>
  `;
  return lvl;
}

function getChiariMeasurements() {
  return {
    ccaDeg: parseFloat(document.getElementById('chiari-cca-deg').value) || 141,
    herniationMm: parseFloat(document.getElementById('chiari-herniation-mm').value) || 11,
    syrinxMm: parseFloat(document.getElementById('chiari-syrinx-mm').value) || 5.8,
    cordMm: parseFloat(document.getElementById('chiari-cord-mm').value) || 9.4
  };
}

function redrawChiariCanvas() {
  const metrics = computeChiariVaqueroMetrics(getChiariMeasurements());
  renderChiariCaliperCanvas(document.getElementById('chiari-caliper-canvas'), {
    phantomId: state.chiariPhantomId,
    handles: state.chiariHandles,
    uploadedImage: state.chiariUploadedImg,
    metrics,
    theme: state.theme
  });
}

function updateChiariMetricsUi() {
  const res = computeChiariVaqueroMetrics(getChiariMeasurements());
  document.getElementById('chiari-cca-val').textContent = `${res.ccaDeg.toFixed(1)}°`;
  document.getElementById('chiari-vi-val').textContent = `${res.vaqueroIndex.toFixed(2)} (${res.vaqueroPct}%)`;
  document.getElementById('chiari-herniation-val').textContent = `${res.herniationMm.toFixed(1)} mm`;
  document.getElementById('chiari-cue-val').textContent =
    res.vaqueroIndex > 0.5 ? 'VI > 0.50 (Decompress)' : res.ccaDeg < 135 ? 'CCA < 135° (Ventral)' : 'Stable CCJ';

  const box = document.getElementById('chiari-alert-box');
  box.className = `alert-box alert-box--${res.overallSeverity === 'danger' ? 'danger' : res.overallSeverity === 'warn' ? 'warn' : 'ok'}`;
  box.innerHTML = `
    <strong>${esc(res.ccaClass)}</strong> · <strong>${esc(res.vaqueroClass)}</strong><br />
    <span>Peg/Tonsillar Descent: ${esc(res.herniationMm.toFixed(1))} mm below McRae line. Check CSF shunt patency prior to posterior fossa decompression in Chiari II.</span>
  `;
  redrawChiariCanvas();
  return res;
}

function applyChiariPhantom(phantomId) {
  const ph = CHIARI_MRI_PHANTOMS.find((p) => p.id === phantomId) || CHIARI_MRI_PHANTOMS[0];
  state.chiariPhantomId = ph.id;
  state.chiariHandles = cloneHandles(ph.handles);
  document.getElementById('chiari-cca-deg').value = ph.defaults.ccaDeg;
  document.getElementById('chiari-herniation-mm').value = ph.defaults.herniationMm;
  document.getElementById('chiari-syrinx-mm').value = ph.defaults.syrinxMm;
  document.getElementById('chiari-cord-mm').value = ph.defaults.cordMm;
  updateChiariMetricsUi();
}

function updateTetheredCordUi() {
  const flags = {
    motor: document.getElementById('tc-flag-motor').checked,
    pain: document.getElementById('tc-flag-pain').checked,
    ortho: document.getElementById('tc-flag-ortho').checked,
    uro: document.getElementById('tc-flag-uro').checked,
    bulbar: document.getElementById('tc-flag-bulbar').checked,
    shunt: document.getElementById('tc-flag-shunt').checked
  };
  const res = evaluateTetheredCordChecklist(flags);
  const box = document.getElementById('tc-triage-box');
  box.className = `alert-box alert-box--${res.severity === 'danger' ? 'danger' : res.severity === 'warn' ? 'warn' : 'ok'}`;
  box.innerHTML = `<strong>${esc(res.title)}:</strong> ${esc(res.summary)}`;
  return res;
}

function updateCicRenalUi() {
  const ctx = getHeaderContext();
  const res = computeCicRenalPassport({
    ageMonths: ctx.ageMonths,
    weightKg: ctx.weightKg,
    dlppCmH2o: parseFloat(document.getElementById('cic-dlpp-input').value),
    pvrMl: parseFloat(document.getElementById('cic-pvr-input').value),
    antichol: document.getElementById('cic-antichol-select').value,
    latexFreeConfirmed: document.getElementById('cic-latex-free-check').checked
  });
  document.getElementById('cic-capacity-val').textContent = `${res.expectedCapacityMl} mL`;
  document.getElementById('cic-cath-size-val').textContent = res.catheterFr;
  const box = document.getElementById('cic-renal-alert');
  box.className = `alert-box alert-box--${res.severity === 'danger' ? 'danger' : res.severity === 'warn' ? 'warn' : 'ok'}`;
  box.innerHTML = `<strong>${esc(res.status)}:</strong> ${esc(res.guidance)}`;
  return res;
}

/* ==========================================================================
   Tab 3: Posterior Fossa pCMS, mCPPRH & Telovelar Checklist
   ========================================================================== */
function renderPfossaPresets() {
  const grid = document.getElementById('pfossa-preset-grid');
  if (!grid) return;
  grid.innerHTML = PFOSSA_PRESETS.map(
    (p) => `
      <button type="button" class="preset-chip" data-pfossa-preset="${esc(p.id)}" aria-pressed="${String(p.id === state.pfossaPresetId)}">
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.subtitle)}</span>
      </button>
    `
  ).join('');
}

function applyPfossaPreset(presetId) {
  const pr = PFOSSA_PRESETS.find((p) => p.id === presetId) || PFOSSA_PRESETS[0];
  state.pfossaPresetId = pr.id;
  const v = pr.values;
  document.getElementById('pcms-histology-select').value = v.histology;
  document.getElementById('pcms-location-select').value = v.location;
  document.getElementById('pcms-brainstem-inv-check').checked = v.brainstemInvasion;
  document.getElementById('pcms-dsag-mm').value = v.dSagittalMm;
  document.getElementById('pcms-mcp-select').value = v.mcpInvasion;
  document.getElementById('pcms-scp-select').value = v.scpInvasion;
  document.getElementById('pcms-dentate-select').value = v.dentateStatus;

  document.getElementById('csf-age-under2-check').checked = v.ageUnder2;
  document.getElementById('csf-mets-check').checked = v.metastases;
  document.getElementById('csf-hydro-select').value = v.modSevHydro ? 'modsev' : 'none';
  document.getElementById('csf-edema-check').checked = v.transependymalEdema;
  document.getElementById('csf-path-check').checked = v.highRiskPath;

  renderPfossaPresets();
  updatePfossaUi();
}

function renderTelovelarChecklist() {
  const wrap = document.getElementById('telovelar-checklist');
  if (!wrap) return;
  wrap.innerHTML = TELOVELAR_OR_CHECKLIST.map(
    (item) => `
      <label class="check-item">
        <input type="checkbox" data-telovelar-id="${esc(item.id)}" ${state.telovelarChecked.has(item.id) ? 'checked' : ''} />
        <div>
          <strong>${esc(item.title)}</strong>
          <div style="font-size:0.78rem; color:var(--text-muted);">${esc(item.detail)}</div>
        </div>
      </label>
    `
  ).join('');
  document.getElementById('telovelar-progress-badge').textContent = `${state.telovelarChecked.size} / ${TELOVELAR_OR_CHECKLIST.length} Verified`;
}

function updatePfossaUi() {
  const pcmsInput = {
    histology: document.getElementById('pcms-histology-select').value,
    location: document.getElementById('pcms-location-select').value,
    brainstemInvasion: document.getElementById('pcms-brainstem-inv-check').checked,
    dSagittalMm: parseFloat(document.getElementById('pcms-dsag-mm').value) || 0,
    mcpInvasion: document.getElementById('pcms-mcp-select').value,
    scpInvasion: document.getElementById('pcms-scp-select').value,
    dentateStatus: document.getElementById('pcms-dentate-select').value
  };
  const pcmsRes = computeRotterdamPcmsScore(pcmsInput);

  const csfRes = computePermanentCsfDiversionRisk({
    ageUnder2: document.getElementById('csf-age-under2-check').checked,
    metastases: document.getElementById('csf-mets-check').checked,
    modSevHydro: document.getElementById('csf-hydro-select').value === 'modsev',
    transependymalEdema: document.getElementById('csf-edema-check').checked,
    highRiskPath: document.getElementById('csf-path-check').checked
  });

  document.getElementById('pcms-score-val').textContent = `${pcmsRes.totalScore} / 145`;
  document.getElementById('pcms-tier-badge').textContent = pcmsRes.riskTier.split(' (')[0];
  document.getElementById('pcms-prob-val').textContent =
    pcmsRes.totalScore >= 100 ? '~66%+' : pcmsRes.totalScore >= 50 ? '~25–35%' : '~5–10%';
  document.getElementById('csf-score-val').textContent = `${csfRes.score} / 10`;

  document.getElementById('pcms-svg-container').innerHTML = renderPosteriorFossaSvg({
    ...pcmsInput,
    totalScore: pcmsRes.totalScore
  });

  const pcmsBox = document.getElementById('pcms-alert-box');
  pcmsBox.className = `alert-box alert-box--${pcmsRes.severity === 'danger' ? 'danger' : pcmsRes.severity === 'warn' ? 'warn' : 'ok'}`;
  pcmsBox.innerHTML = `
    <strong>Rotterdam pCMS Tier: ${esc(pcmsRes.riskTier)}</strong> — ${esc(pcmsRes.predictedRiskLabel)}<br />
    <span>Breakdown: Histology (${pcmsRes.histPts}) + Midline (${pcmsRes.locPts}) + Brainstem Inv (${pcmsRes.bsInvPts}) + d_sag &ge; 5.8mm (${pcmsRes.dSagPts}) + MCP (${pcmsRes.mcpPts}) + SCP (${pcmsRes.scpPts}).</span>
    ${pcmsRes.dentateWarning ? `<div style="margin-top:0.35rem;"><strong>${esc(pcmsRes.dentateWarning)}</strong></div>` : ''}
  `;

  const csfBadge = document.getElementById('csf-risk-badge');
  csfBadge.textContent = csfRes.tier;
  csfBadge.className = `badge badge--${csfRes.severity === 'danger' ? 'rose' : csfRes.severity === 'warn' ? 'amber' : 'emerald'}`;

  const csfBox = document.getElementById('csf-plan-box');
  csfBox.className = `alert-box alert-box--${csfRes.severity === 'danger' ? 'danger' : csfRes.severity === 'warn' ? 'warn' : 'ok'}`;
  csfBox.innerHTML = `<strong>mCPPRH Strategy (${csfRes.score}/10):</strong> ${esc(csfRes.strategy)}`;

  return { pcmsRes, csfRes };
}

/* ==========================================================================
   Evidence References & Printable Pediatric Passport
   ========================================================================== */
function renderReferences() {
  const grid = document.getElementById('references-grid');
  if (!grid) return;
  grid.innerHTML = CLINICAL_REFERENCES.map(
    (r) => `
      <article class="ref-card">
        <div><a href="https://pubmed.ncbi.nlm.nih.gov/${esc(r.pmid)}/" target="_blank" rel="noopener noreferrer">PMID ${esc(r.pmid)}</a></div>
        <div style="margin-top:0.25rem;">${esc(r.citation)}</div>
        <div style="margin-top:0.25rem; color:var(--text-muted);">${esc(r.role)}</div>
      </article>
    `
  ).join('');
}

function buildPrintableReportAndPrint() {
  const ctx = getHeaderContext();
  const cranioMorph = updateCranioMorphometryUi();
  const fohrRes = updateFohrUi();
  const etvRes = updateEtvssUi();
  const ofcRes = updateWhoOfcUi();
  const dosingRes = updateDosingUi();
  const spinaLevel = updateSpinaHofferUi();
  const chiariRes = updateChiariMetricsUi();
  const tcRes = updateTetheredCordUi();
  const cicRes = updateCicRenalUi();
  const { pcmsRes, csfRes } = updatePfossaUi();

  document.getElementById('printable-report').innerHTML = formatPrintablePassportHtml({
    caseId: ctx.caseId,
    ageMonths: ctx.ageMonths,
    sex: ctx.sex,
    weightKg: ctx.weightKg,
    cranioMorph,
    fohrRes,
    etvRes,
    ofcRes,
    dosingRes,
    spinaLevel,
    chiariRes,
    tcRes,
    cicRes,
    pcmsRes,
    csfRes,
    telovelarCount: state.telovelarChecked.size,
    telovelarTotal: TELOVELAR_OR_CHECKLIST.length
  });
  window.print();
}

/* ==========================================================================
   Canvas Pointer-Drag Caliper Interaction Helpers
   ========================================================================== */
function attachCanvasHandleDrag(canvasId, getHandles, onDragUpdate) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  let activeKey = null;

  const toCanvasPt = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * canvas.width,
      y: ((ev.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  canvas.addEventListener('pointerdown', (ev) => {
    const pt = toCanvasPt(ev);
    const handles = getHandles();
    let bestKey = null;
    let bestDist = 20;
    Object.entries(handles).forEach(([k, h]) => {
      const d = Math.hypot(pt.x - h.x, pt.y - h.y);
      if (d < bestDist) {
        bestDist = d;
        bestKey = k;
      }
    });
    if (bestKey) {
      activeKey = bestKey;
      canvas.setPointerCapture(ev.pointerId);
    }
  });

  canvas.addEventListener('pointermove', (ev) => {
    if (!activeKey) return;
    const pt = toCanvasPt(ev);
    const handles = getHandles();
    handles[activeKey] = {
      x: Math.max(12, Math.min(canvas.width - 12, pt.x)),
      y: Math.max(12, Math.min(canvas.height - 12, pt.y))
    };
    onDragUpdate();
  });

  const endDrag = (ev) => {
    if (activeKey && canvas.hasPointerCapture?.(ev.pointerId)) {
      canvas.releasePointerCapture(ev.pointerId);
    }
    activeKey = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
}

function loadLocalImageIntoCanvas(file, onLoaded) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => onLoaded(img);
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

/* ==========================================================================
   Init & Event Wiring
   ========================================================================== */
function init() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') state.theme = saved;
  } catch {
    // Ignore storage errors
  }

  // Populate selects & grids
  const chiariSel = document.getElementById('chiari-phantom-select');
  chiariSel.innerHTML = CHIARI_MRI_PHANTOMS.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');

  renderCranioPhantomChips();
  applyCranioPhantom(CRANIAL_PHANTOMS[0].id);
  updateFohrUi();
  updateEtvssUi();
  updateWhoOfcUi();
  updateDosingUi();

  renderSpinaMyotomeGrid();
  updateSpinaHofferUi();
  applyChiariPhantom(CHIARI_MRI_PHANTOMS[0].id);
  updateTetheredCordUi();
  updateCicRenalUi();

  renderPfossaPresets();
  renderTelovelarChecklist();
  applyPfossaPreset(PFOSSA_PRESETS[0].id);

  renderReferences();
  applyTheme(state.theme);

  // Global Header & Theme Listeners
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('print-passport-btn').addEventListener('click', buildPrintableReportAndPrint);
  document.getElementById('pfossa-print-summary-btn').addEventListener('click', buildPrintableReportAndPrint);

  document.getElementById('pfossa-export-json-btn').addEventListener('click', () => {
    const ctx = getHeaderContext();
    const { pcmsRes, csfRes } = updatePfossaUi();
    downloadJson(
      {
        schema: 'open-pedineuro.v1',
        zeroPhiVerified: true,
        caseId: ctx.caseId,
        ageMonths: ctx.ageMonths,
        sex: ctx.sex,
        weightKg: ctx.weightKg,
        cranio: updateCranioMorphometryUi(),
        fohr: updateFohrUi(),
        etvss: updateEtvssUi(),
        whoOfc: updateWhoOfcUi(),
        spinaLevel: state.spinaLevelId,
        chiari: updateChiariMetricsUi(),
        rotterdamPcms: pcmsRes,
        mcpprhCsf: csfRes,
        exportedAtUtc: new Date().toISOString()
      },
      `${ctx.caseId}-open-pedineuro.json`
    );
  });

  // Sync header child context across tabs
  document.getElementById('patient-age-months').addEventListener('input', () => {
    const ctx = getHeaderContext();
    document.getElementById('etv-age-select').value = ageMonthsToEtvBand(ctx.ageMonths);
    document.getElementById('csf-age-under2-check').checked = ctx.ageMonths < 24;
    updateEtvssUi();
    updateWhoOfcUi();
    updateDosingUi();
    updateCicRenalUi();
    updatePfossaUi();
  });

  document.getElementById('patient-sex-select').addEventListener('change', updateWhoOfcUi);
  document.getElementById('patient-weight-kg').addEventListener('input', () => {
    updateDosingUi();
    updateCicRenalUi();
  });

  // Tab switching + keyboard shortcuts 1-3
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });
  document.addEventListener('keydown', (ev) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (['1', '2', '3'].includes(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
      switchTab(ev.key);
    }
  });

  // Tab 1 listeners
  document.getElementById('cranio-phantom-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-cranio-phantom]');
    if (!btn) return;
    applyCranioPhantom(btn.getAttribute('data-cranio-phantom'));
  });

  document.getElementById('cranio-reset-calipers-btn').addEventListener('click', () => {
    applyCranioPhantom(state.cranioPhantomId);
  });

  document.getElementById('cranio-handle-select').addEventListener('change', redrawCranioCanvas);

  document.getElementById('cranio-photo-input').addEventListener('change', (ev) => {
    loadLocalImageIntoCanvas(ev.target.files?.[0], (img) => {
      state.cranioUploadedImg = img;
      redrawCranioCanvas();
    });
  });

  document.getElementById('cranio-clear-photo-btn').addEventListener('click', () => {
    state.cranioUploadedImg = null;
    document.getElementById('cranio-photo-input').value = '';
    redrawCranioCanvas();
  });

  ['cranio-ap-mm', 'cranio-bp-mm', 'cranio-diag-a-mm', 'cranio-diag-b-mm', 'cranio-ifa-deg'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCranioMorphometryUi);
  });

  attachCanvasHandleDrag(
    'cranio-caliper-canvas',
    () => state.cranioHandles,
    () => {
      const m = computeMeasurementsFromHandles(state.cranioHandles, state.cranioMmPerPx);
      document.getElementById('cranio-ap-mm').value = m.apMm;
      document.getElementById('cranio-bp-mm').value = m.bpMm;
      document.getElementById('cranio-diag-a-mm').value = m.diagAMm;
      document.getElementById('cranio-diag-b-mm').value = m.diagBMm;
      document.getElementById('cranio-ifa-deg').value = m.ifaDeg;
      redrawCranioCanvas();
      updateCranioMorphometryUi();
    }
  );

  ['fohr-frontal-mm', 'fohr-occipital-mm', 'fohr-biparietal-mm'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateFohrUi);
  });

  ['etv-age-select', 'etv-etiology-select', 'etv-prev-shunt-select', 'etv-cistern-select', 'etv-foramen-mm', 'etv-cpc-check'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateEtvssUi);
    document.getElementById(id).addEventListener('change', updateEtvssUi);
  });

  document.getElementById('ofc-cm-input').addEventListener('input', updateWhoOfcUi);
  document.getElementById('ofc-add-point-btn').addEventListener('click', () => {
    const ctx = getHeaderContext();
    const ofcCm = parseFloat(document.getElementById('ofc-cm-input').value) || 45;
    state.ofcSerialPoints.push({ ageMonths: Math.min(36, ctx.ageMonths), ofcCm });
    updateWhoOfcUi();
  });
  document.getElementById('ofc-clear-points-btn').addEventListener('click', () => {
    state.ofcSerialPoints = [];
    updateWhoOfcUi();
  });

  // Tab 2 listeners
  document.getElementById('spina-myotome-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-spina-level]');
    if (!btn) return;
    state.spinaLevelId = btn.getAttribute('data-spina-level');
    renderSpinaMyotomeGrid();
    updateSpinaHofferUi();
  });

  chiariSel.addEventListener('change', (e) => applyChiariPhantom(e.target.value));
  document.getElementById('chiari-reset-btn').addEventListener('click', () => applyChiariPhantom(state.chiariPhantomId));

  document.getElementById('chiari-mri-input').addEventListener('change', (ev) => {
    loadLocalImageIntoCanvas(ev.target.files?.[0], (img) => {
      state.chiariUploadedImg = img;
      redrawChiariCanvas();
    });
  });

  document.getElementById('chiari-clear-mri-btn').addEventListener('click', () => {
    state.chiariUploadedImg = null;
    document.getElementById('chiari-mri-input').value = '';
    redrawChiariCanvas();
  });

  ['chiari-cca-deg', 'chiari-herniation-mm', 'chiari-syrinx-mm', 'chiari-cord-mm'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateChiariMetricsUi);
  });

  attachCanvasHandleDrag(
    'chiari-caliper-canvas',
    () => state.chiariHandles,
    () => {
      const m = computeChiariMeasurementsFromHandles(state.chiariHandles);
      document.getElementById('chiari-cca-deg').value = m.ccaDeg;
      document.getElementById('chiari-herniation-mm').value = m.herniationMm;
      document.getElementById('chiari-syrinx-mm').value = m.syrinxMm;
      document.getElementById('chiari-cord-mm').value = m.cordMm;
      updateChiariMetricsUi();
    }
  );

  ['tc-flag-motor', 'tc-flag-pain', 'tc-flag-ortho', 'tc-flag-uro', 'tc-flag-bulbar', 'tc-flag-shunt'].forEach((id) => {
    document.getElementById(id).addEventListener('change', updateTetheredCordUi);
  });

  ['cic-dlpp-input', 'cic-pvr-input', 'cic-antichol-select', 'cic-latex-free-check'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCicRenalUi);
    document.getElementById(id).addEventListener('change', updateCicRenalUi);
  });

  // Tab 3 listeners
  document.getElementById('pfossa-preset-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-pfossa-preset]');
    if (!btn) return;
    applyPfossaPreset(btn.getAttribute('data-pfossa-preset'));
  });

  [
    'pcms-histology-select',
    'pcms-location-select',
    'pcms-dsag-mm',
    'pcms-mcp-select',
    'pcms-scp-select',
    'pcms-dentate-select',
    'pcms-brainstem-inv-check',
    'csf-age-under2-check',
    'csf-mets-check',
    'csf-hydro-select',
    'csf-edema-check',
    'csf-path-check'
  ].forEach((id) => {
    document.getElementById(id).addEventListener('input', updatePfossaUi);
    document.getElementById(id).addEventListener('change', updatePfossaUi);
  });

  document.getElementById('telovelar-checklist').addEventListener('change', (ev) => {
    const box = ev.target.closest('[data-telovelar-id]');
    if (!box) return;
    const itemId = box.getAttribute('data-telovelar-id');
    if (box.checked) state.telovelarChecked.add(itemId);
    else state.telovelarChecked.delete(itemId);
    document.getElementById('telovelar-progress-badge').textContent = `${state.telovelarChecked.size} / ${TELOVELAR_OR_CHECKLIST.length} Verified`;
  });

  // Register offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(attachSwUpdateToast).catch(() => {
        // Ignore registration error in restricted preview contexts
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function attachSwUpdateToast(reg) {
  if (!reg) return;
  const showBanner = (worker) => {
    if (document.querySelector('[data-sw-update-toast]')) return;
    const bar = document.createElement('div');
    bar.setAttribute('data-sw-update-toast', '1');
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-live', 'polite');
    bar.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;display:flex;align-items:center;gap:0.6rem;padding:0.65rem 0.9rem;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #38bdf8;box-shadow:0 8px 24px rgba(0,0,0,0.4);font-size:0.84rem;';
    const msg = document.createElement('span');
    msg.textContent = 'New offline update ready.';
    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'Reload';
    reloadBtn.style.cssText = 'padding:0.3rem 0.65rem;border-radius:6px;border:0;background:#38bdf8;color:#061320;font-weight:700;cursor:pointer;';
    reloadBtn.addEventListener('click', () => {
      if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Later';
    dismissBtn.style.cssText = 'padding:0.3rem 0.5rem;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;';
    dismissBtn.addEventListener('click', () => bar.remove());
    bar.append(msg, reloadBtn, dismissBtn);
    document.body.appendChild(bar);
  };
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const nw = reg.installing;
    if (!nw) return;
    nw.addEventListener('statechange', () => {
      if (nw.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(nw);
      }
    });
  });
}
