/**
 * Tab 1 Domain Module: Radiation-Free Craniosynostosis Morphometry,
 * FOHR Hydrocephalus Index, Kulkarni ETVSS, WHO 0-36m OFC Growth & Emergency Dosing.
 *
 * Verified Literature References:
 * - Loveday BP, de Chalain TB (2001) PMID 11482615 — CVAI >= 3.5% asymmetry standard
 * - O'Hayon BB et al. (1998) PMID 9917541 — Frontal and Occipital Horn Ratio (FOHR)
 * - Kulkarni AV et al. (2009) PMID 19446842 — ETV Success Score (ETVSS) derivation
 * - Kulkarni AV et al. (2010) PMID 20887100 — ETVSS vs Shunt multicenter validation
 */

export const CLINICAL_REFERENCES = [
  {
    pmid: '11482615',
    citation: 'Loveday BP, de Chalain TB. Active counterpositioning or orthotic device to treat positional plagiocephaly? J Craniofac Surg. 2001;12(4):308-315.',
    role: 'Introduced Cranial Vault Asymmetry Index (CVAI) and >= 3.5% positional plagiocephaly threshold.'
  },
  {
    pmid: '9917541',
    citation: "O'Hayon BB, Drake JM, Ossip MG, Tuli S, Clarke M. Frontal and occipital horn ratio: a linear estimate of ventricular size for multiple imaging modalities in pediatric hydrocephalus. Pediatr Neurosurg. 1998;29(5):245-249.",
    role: 'Validated FOHR = (a+b)/2c (mean 0.37, r = 0.852 vs ventricular volume) across age groups.'
  },
  {
    pmid: '19446842',
    citation: 'Kulkarni AV, Drake JM, Mallucci CL, Sgouros S, Roth J, Constantini S. Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus. J Pediatr. 2009;155(2):254-259.',
    role: 'Derived the 0-90 point ETV Success Score (ETVSS) predicting 6-month shunt-free ETV survival.'
  },
  {
    pmid: '20887100',
    citation: 'Kulkarni AV, Drake JM, Kestle JRW, Mallucci CL, Sgouros S, Constantini S. Predicting who will benefit from endoscopic third ventriculostomy compared with shunt insertion in childhood hydrocephalus using the ETV Success Score. J Neurosurg Pediatr. 2010;6(4):310-315.',
    role: 'Multicenter validation (n=1209) comparing ETV vs VP shunt hazard curves across ETVSS strata.'
  },
  {
    pmid: '32072230',
    citation: "Dhaenens BAE, Van Veelen MLC, Catsman-Berrevoets CE. Preoperative prediction of postoperative cerebellar mutism syndrome. Validation of existing MRI models and proposal of the new Rotterdam pCMS prediction model. Childs Nerv Syst. 2020;36(7):1401-1410.",
    role: 'Rotterdam pCMS preoperative MRI prediction model (0-145 pts; sensitivity 97%, specificity 84%).'
  }
];

export const CRANIAL_PHANTOMS = [
  {
    id: 'scaphocephaly',
    name: 'Scaphocephaly (Sagittal Synostosis)',
    subtitle: 'Elongated AP, narrow BP (CI < 75%)',
    clinicalNote: 'Early sagittal suture fusion produces dolichocephaly, frontal/occipital bossing, and CI < 75% with symmetric diagonals.',
    mmPerPx: 0.48,
    defaults: { apMm: 162, bpMm: 110, diagAMm: 141, diagBMm: 139, ifaDeg: 136 },
    handles: {
      apTop: { x: 380, y: 72 },
      apBottom: { x: 380, y: 408 },
      bpLeft: { x: 265, y: 240 },
      bpRight: { x: 495, y: 240 },
      diagA1: { x: 294, y: 120 },
      diagA2: { x: 468, y: 362 },
      diagB1: { x: 464, y: 122 },
      diagB2: { x: 296, y: 360 },
      fzLeft: { x: 320, y: 112 },
      glabella: { x: 380, y: 74 },
      fzRight: { x: 440, y: 112 }
    }
  },
  {
    id: 'plagiocephaly',
    name: 'Right Occipital Positional Plagiocephaly',
    subtitle: 'Parallelogram shift (CVAI >= 3.5%)',
    clinicalNote: 'Right occipital flattening with ipsilateral anterior ear displacement and right frontal bossing; open sutures with CVAI well above 3.5%.',
    mmPerPx: 0.50,
    defaults: { apMm: 142, bpMm: 122, diagAMm: 145, diagBMm: 132, ifaDeg: 135 },
    handles: {
      apTop: { x: 382, y: 98 },
      apBottom: { x: 378, y: 382 },
      bpLeft: { x: 258, y: 240 },
      bpRight: { x: 502, y: 240 },
      diagA1: { x: 290, y: 132 },
      diagA2: { x: 454, y: 372 },
      diagB1: { x: 472, y: 120 },
      diagB2: { x: 296, y: 356 },
      fzLeft: { x: 318, y: 136 },
      glabella: { x: 382, y: 100 },
      fzRight: { x: 446, y: 136 }
    }
  },
  {
    id: 'trigonocephaly',
    name: 'Metopic Synostosis (Trigonocephaly)',
    subtitle: 'Keel forehead (IFA < 115 deg)',
    clinicalNote: 'Premature metopic suture closure creates a triangular frontal ridge, hypotelorism, bitemporal narrowing, and acute interfrontal angle.',
    mmPerPx: 0.50,
    defaults: { apMm: 146, bpMm: 116, diagAMm: 134, diagBMm: 132, ifaDeg: 108 },
    handles: {
      apTop: { x: 380, y: 88 },
      apBottom: { x: 380, y: 380 },
      bpLeft: { x: 264, y: 252 },
      bpRight: { x: 496, y: 252 },
      diagA1: { x: 318, y: 136 },
      diagA2: { x: 466, y: 352 },
      diagB1: { x: 442, y: 136 },
      diagB2: { x: 294, y: 352 },
      fzLeft: { x: 324, y: 152 },
      glabella: { x: 380, y: 90 },
      fzRight: { x: 436, y: 152 }
    }
  }
];

function dist(a, b) {
  return Math.hypot((a?.x || 0) - (b?.x || 0), (a?.y || 0) - (b?.y || 0));
}

export function computeAngleDeg(p1, vertex, p2) {
  const v1x = p1.x - vertex.x;
  const v1y = p1.y - vertex.y;
  const v2x = p2.x - vertex.x;
  const v2y = p2.y - vertex.y;
  const mag1 = Math.hypot(v1x, v1y);
  const mag2 = Math.hypot(v2x, v2y);
  if (mag1 < 1e-6 || mag2 < 1e-6) return 135;
  const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (mag1 * mag2)));
  return Number(((Math.acos(cos) * 180) / Math.PI).toFixed(1));
}

export function computeMeasurementsFromHandles(handles, mmPerPx = 0.5) {
  const apMm = Number((dist(handles.apTop, handles.apBottom) * mmPerPx).toFixed(1));
  const bpMm = Number((dist(handles.bpLeft, handles.bpRight) * mmPerPx).toFixed(1));
  const diagAMm = Number((dist(handles.diagA1, handles.diagA2) * mmPerPx).toFixed(1));
  const diagBMm = Number((dist(handles.diagB1, handles.diagB2) * mmPerPx).toFixed(1));
  const ifaDeg = computeAngleDeg(handles.fzLeft, handles.glabella, handles.fzRight);
  return { apMm, bpMm, diagAMm, diagBMm, ifaDeg };
}

export function computeCranialMorphometry({ apMm, bpMm, diagAMm, diagBMm, ifaDeg }) {
  const safeAp = Math.max(40, Number(apMm) || 145);
  const safeBp = Math.max(40, Number(bpMm) || 115);
  const safeA = Math.max(40, Number(diagAMm) || 135);
  const safeB = Math.max(40, Number(diagBMm) || 135);
  const safeIfa = Math.max(60, Math.min(175, Number(ifaDeg) || 135));

  const cephalicIndexPct = Number(((safeBp / safeAp) * 100).toFixed(1));
  const cvaMm = Number(Math.abs(safeA - safeB).toFixed(1));
  const shorterDiag = Math.min(safeA, safeB);
  const longerDiag = Math.max(safeA, safeB);
  // Loveday & de Chalain 2001 (PMID 11482615) shorter-diagonal formula + CHOA longer-diagonal variant
  const cvaiShorterPct = Number(((cvaMm / shorterDiag) * 100).toFixed(1));
  const cvaiLongerPct = Number(((cvaMm / longerDiag) * 100).toFixed(1));

  let ciClass = 'Normocephalic (75%–85%)';
  let ciAlert = 'ok';
  if (cephalicIndexPct < 75) {
    ciClass = 'Dolichocephaly / Scaphocephaly (< 75%)';
    ciAlert = 'warn';
  } else if (cephalicIndexPct > 85) {
    ciClass = 'Brachycephaly (> 85%)';
    ciAlert = 'warn';
  }

  let cvaiSeverity = 'Normal (< 3.5%)';
  let cvaiAlert = 'ok';
  if (cvaiShorterPct >= 11.0) {
    cvaiSeverity = 'Very Severe Asymmetry (>= 11.0%)';
    cvaiAlert = 'danger';
  } else if (cvaiShorterPct >= 8.75) {
    cvaiSeverity = 'Severe Asymmetry (8.75%–10.9%)';
    cvaiAlert = 'danger';
  } else if (cvaiShorterPct >= 6.25) {
    cvaiSeverity = 'Moderate Asymmetry (6.25%–8.74%)';
    cvaiAlert = 'warn';
  } else if (cvaiShorterPct >= 3.5) {
    cvaiSeverity = 'Mild Positional Asymmetry (>= 3.5% threshold)';
    cvaiAlert = 'warn';
  }

  let ifaClass = 'Normal Frontal Contour (>= 124 deg)';
  let ifaAlert = 'ok';
  if (safeIfa < 115) {
    ifaClass = 'Severe Metopic Trigonocephaly Angle (< 115 deg)';
    ifaAlert = 'danger';
  } else if (safeIfa < 124) {
    ifaClass = 'Borderline Narrow Interfrontal Angle (115–123 deg)';
    ifaAlert = 'warn';
  }

  const exceedsCvaiThreshold = cvaiShorterPct >= 3.5;
  const overallSeverity =
    cvaiAlert === 'danger' || ifaAlert === 'danger'
      ? 'danger'
      : ciAlert === 'warn' || cvaiAlert === 'warn' || ifaAlert === 'warn'
        ? 'warn'
        : 'ok';

  return {
    cephalicIndexPct,
    cvaMm,
    cvaiShorterPct,
    cvaiLongerPct,
    ifaDeg: Number(safeIfa.toFixed(1)),
    ciClass,
    cvaiSeverity,
    ifaClass,
    exceedsCvaiThreshold,
    overallSeverity
  };
}

export function renderCranialCaliperCanvas(canvas, { phantomId, handles, uploadedImage, activePair = 'all', theme = 'dark' }) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const isLight = theme === 'light';

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = isLight ? '#0f172a' : '#060b14';
  ctx.fillRect(0, 0, w, h);

  // Subtle calibration grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < w; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 40; gy < h; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  if (uploadedImage) {
    const scale = Math.min((w - 30) / uploadedImage.width, (h - 30) / uploadedImage.height);
    const iw = uploadedImage.width * scale;
    const ih = uploadedImage.height * scale;
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.drawImage(uploadedImage, (w - iw) / 2, (h - ih) / 2, iw, ih);
    ctx.restore();
  } else {
    // Draw anatomical top-down cranial phantom contour
    ctx.save();
    ctx.translate(w / 2, h / 2);

    // Nose orientation triangle (top = Anterior)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (phantomId === 'trigonocephaly') {
      ctx.moveTo(-12, -150);
      ctx.lineTo(0, -172);
      ctx.lineTo(12, -150);
    } else if (phantomId === 'scaphocephaly') {
      ctx.moveTo(-12, -166);
      ctx.lineTo(0, -184);
      ctx.lineTo(12, -166);
    } else {
      ctx.moveTo(-12, -140);
      ctx.lineTo(0, -158);
      ctx.lineTo(12, -140);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ears
    const rightEarShiftY = phantomId === 'plagiocephaly' ? -18 : 0;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.strokeStyle = '#64748b';
    ctx.beginPath();
    ctx.ellipse(-130, 0, 11, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(130, rightEarShiftY, 11, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cranial vault contour
    ctx.fillStyle = 'rgba(30, 49, 79, 0.55)';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    if (phantomId === 'scaphocephaly') {
      ctx.ellipse(0, 0, 114, 168, 0, 0, Math.PI * 2);
    } else if (phantomId === 'plagiocephaly') {
      // Parallelogram with right posterior flattening
      ctx.moveTo(0, -142);
      ctx.bezierCurveTo(78, -145, 124, -75, 122, 10);
      ctx.bezierCurveTo(118, 86, 68, 124, 18, 134);
      ctx.bezierCurveTo(-48, 148, -118, 106, -124, 18);
      ctx.bezierCurveTo(-128, -72, -72, -138, 0, -142);
    } else if (phantomId === 'trigonocephaly') {
      // Triangular metopic keel anteriorly
      ctx.moveTo(0, -152);
      ctx.bezierCurveTo(52, -120, 112, -55, 116, 20);
      ctx.bezierCurveTo(118, 98, 66, 142, 0, 142);
      ctx.bezierCurveTo(-66, 142, -118, 98, -116, 20);
      ctx.bezierCurveTo(-112, -55, -52, -120, 0, -152);
    } else {
      ctx.ellipse(0, 0, 120, 145, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Suture lines cue
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    if (phantomId === 'scaphocephaly') {
      // Thickened fused sagittal keel
      ctx.strokeStyle = '#fb7185';
      ctx.setLineDash([]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -110);
      ctx.lineTo(0, 115);
      ctx.stroke();
    } else if (phantomId === 'trigonocephaly') {
      // Fused metopic keel
      ctx.strokeStyle = '#fb7185';
      ctx.setLineDash([]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -148);
      ctx.lineTo(0, -45);
      ctx.stroke();
    } else {
      // Open coronal & sagittal sutures
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(0, 100);
      ctx.moveTo(-105, -26);
      ctx.quadraticCurveTo(0, -42, 105, -26);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Orientation text labels
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText('ANTERIOR (NOSE)', 14, 22);
  ctx.fillText('LEFT', 14, h / 2);
  ctx.fillText('RIGHT', w - 54, h / 2);
  ctx.fillText('POSTERIOR (OCCIPUT)', 14, h - 14);

  const drawSegment = (p1, p2, color, label, dashed = false, dim = false) => {
    ctx.save();
    ctx.globalAlpha = dim ? 0.25 : 0.95;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    if (dashed) ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    ctx.fillStyle = 'rgba(6, 11, 20, 0.85)';
    ctx.fillRect(mx - 22, my - 10, 44, 18);
    ctx.fillStyle = color;
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, mx, my + 3);
    ctx.restore();
  };

  const showOnly = activePair !== 'all';
  drawSegment(handles.apTop, handles.apBottom, '#38bdf8', 'AP', false, showOnly && activePair !== 'ap');
  drawSegment(handles.bpLeft, handles.bpRight, '#10b981', 'BP', false, showOnly && activePair !== 'bp');
  drawSegment(handles.diagA1, handles.diagA2, '#f59e0b', 'Diag A', true, showOnly && activePair !== 'diagA');
  drawSegment(handles.diagB1, handles.diagB2, '#fb7185', 'Diag B', true, showOnly && activePair !== 'diagB');

  // Metopic interfrontal angle lines
  ctx.save();
  ctx.globalAlpha = showOnly && activePair !== 'ifa' ? 0.25 : 0.95;
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(handles.fzLeft.x, handles.fzLeft.y);
  ctx.lineTo(handles.glabella.x, handles.glabella.y);
  ctx.lineTo(handles.fzRight.x, handles.fzRight.y);
  ctx.stroke();
  ctx.restore();

  // Handle nodes
  const handleColors = {
    apTop: '#38bdf8',
    apBottom: '#38bdf8',
    bpLeft: '#10b981',
    bpRight: '#10b981',
    diagA1: '#f59e0b',
    diagA2: '#f59e0b',
    diagB1: '#fb7185',
    diagB2: '#fb7185',
    fzLeft: '#c084fc',
    glabella: '#c084fc',
    fzRight: '#c084fc'
  };

  Object.entries(handles).forEach(([key, pt]) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = handleColors[key] || '#38bdf8';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#060b14';
    ctx.stroke();
  });
}

export function computeFohrIndex({ frontalMm, occipitalMm, biparietalMm }) {
  const a = Math.max(5, Number(frontalMm) || 38);
  const b = Math.max(5, Number(occipitalMm) || 52);
  const c = Math.max(40, Number(biparietalMm) || 112);

  // O'Hayon 1998 (PMID 9917541)
  const fohr = Number(((a + b) / (2 * c)).toFixed(3));
  const evansIndex = Number((a / c).toFixed(3));

  let statusLabel = 'Normal Ventricular Caliber (Mean ~0.37)';
  let severity = 'ok';
  let clinicalGuidance = 'Within normal pediatric age-independent reference range (O’Hayon 1998 mean 0.37).';
  if (fohr >= 0.45) {
    statusLabel = 'Moderate-to-Severe Ventriculomegaly / Hydrocephalus (>= 0.45)';
    severity = 'danger';
    clinicalGuidance = 'Significant combined frontal + occipital dilation; correlate with clinical ICP, OFC velocity, ETVSS, or shunt patency.';
  } else if (fohr >= 0.40) {
    statusLabel = 'Mild / Borderline Ventriculomegaly (0.40–0.44)';
    severity = 'warn';
    clinicalGuidance = 'Borderline ventricular enlargement; track serial FOHR & WHO head circumference trajectory.';
  }

  return { frontalMm: a, occipitalMm: b, biparietalMm: c, fohr, evansIndex, statusLabel, severity, clinicalGuidance };
}

export function renderFohrSvg({ frontalMm, occipitalMm, biparietalMm, fohr }) {
  const cx = 160;
  const cy = 120;
  const skullRx = 102;
  const skullRy = 122;
  const scale = (skullRx * 2) / Math.max(40, biparietalMm);
  const fHalf = Math.min(skullRx - 14, (frontalMm * scale) / 2);
  const oHalf = Math.min(skullRx - 14, (occipitalMm * scale) / 2);

  const ventColor = fohr >= 0.45 ? '#fb7185' : fohr >= 0.40 ? '#f59e0b' : '#38bdf8';

  return `
    <svg viewBox="0 0 320 245" role="img" aria-label="Axial FOHR hydrocephalus index diagram">
      <ellipse cx="${cx}" cy="${cy}" rx="${skullRx}" ry="${skullRy}" fill="none" stroke="currentColor" stroke-opacity="0.38" stroke-width="4" />
      <ellipse cx="${cx}" cy="${cy}" rx="${skullRx - 8}" ry="${skullRy - 8}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5" />

      <!-- Lateral ventricles stylized butterfly -->
      <path d="M ${cx - 8} ${cy - 18} Q ${cx - fHalf} ${cy - 44} ${cx - fHalf} ${cy - 54} Q ${cx - 10} ${cy - 28} ${cx - 6} ${cy - 6} Q ${cx - 14} ${cy + 28} ${cx - oHalf} ${cy + 64} Q ${cx - 16} ${cy + 50} ${cx - 4} ${cy + 14} Z"
            fill="${ventColor}" fill-opacity="0.34" stroke="${ventColor}" stroke-width="2" />
      <path d="M ${cx + 8} ${cy - 18} Q ${cx + fHalf} ${cy - 44} ${cx + fHalf} ${cy - 54} Q ${cx + 10} ${cy - 28} ${cx + 6} ${cy - 6} Q ${cx + 14} ${cy + 28} ${cx + oHalf} ${cy + 64} Q ${cx + 16} ${cy + 50} ${cx + 4} ${cy + 14} Z"
            fill="${ventColor}" fill-opacity="0.34" stroke="${ventColor}" stroke-width="2" />

      <!-- Measurement calipers -->
      <line x1="${cx - fHalf}" y1="${cy - 52}" x2="${cx + fHalf}" y2="${cy - 52}" stroke="#38bdf8" stroke-width="2.5" />
      <line x1="${cx - oHalf}" y1="${cy + 62}" x2="${cx + oHalf}" y2="${cy + 62}" stroke="#f59e0b" stroke-width="2.5" />
      <line x1="${cx - skullRx + 8}" y1="${cy}" x2="${cx + skullRx - 8}" y2="${cy}" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3" />

      <text x="${cx}" y="${cy - 60}" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">a = ${frontalMm} mm (Frontal)</text>
      <text x="${cx}" y="${cy + 78}" text-anchor="middle" font-size="11" font-weight="700" fill="#f59e0b">b = ${occipitalMm} mm (Occipital)</text>
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">c = ${biparietalMm} mm (Inner Skull)</text>
      <text x="${cx}" y="236" text-anchor="middle" font-size="11.5" font-weight="800" fill="${ventColor}">FOHR = (a+b)/(2c) = ${fohr.toFixed(3)}</text>
    </svg>
  `;
}

export function ageMonthsToEtvBand(ageMonths) {
  const m = Number(ageMonths) || 0;
  if (m < 1) return 'lt_1mo';
  if (m < 6) return '1_to_6mo';
  if (m < 12) return '6_to_12mo';
  if (m < 120) return '1_to_10yr';
  return 'ge_10yr';
}

export function computeKulkarniEtvss({
  ageBand = '6_to_12mo',
  etiology = 'aqueductal_stenosis',
  prevShunt = 'no',
  evalCpc = false,
  cisternStatus = 'adequate',
  foramenMm = 6.0
}) {
  const AGE_PTS = {
    lt_1mo: 0,
    '1_to_6mo': 10,
    '6_to_12mo': 30,
    '1_to_10yr': 40,
    ge_10yr: 50
  };
  const ETIOLOGY_PTS = {
    post_infectious: 0,
    post_hemorrhagic: 20,
    myelomeningocele: 20,
    non_tectal_tumor: 20,
    aqueductal_stenosis: 30,
    tectal_tumor: 30,
    other: 30
  };

  const agePts = AGE_PTS[ageBand] ?? 30;
  const etiolPts = ETIOLOGY_PTS[etiology] ?? 20;
  const shuntPts = prevShunt === 'no' ? 10 : 0;
  const totalScore = agePts + etiolPts + shuntPts;

  let tier = 'MODERATE (50–70)';
  let severity = 'warn';
  let validationNote =
    'Kulkarni 2010 (PMID 20887100): Early ETV failure risk is slightly higher than shunt in the first 3–6 months, aligning over long-term follow-up.';
  if (totalScore >= 80) {
    tier = 'HIGH (>= 80)';
    severity = 'ok';
    validationNote =
      'Kulkarni 2010 (PMID 20887100): High-ETVSS patients enjoy consistently lower failure risk with ETV than VP shunt from day 1 onward.';
  } else if (totalScore <= 40) {
    tier = 'LOW (<= 40)';
    severity = 'danger';
    validationNote =
      'Kulkarni 2010 (PMID 20887100): High early ETV failure risk (< 50% 6-mo success); discuss ETV+CPC (if infant) vs primary VP shunt.';
  }

  let cpcGuidance = 'Standard ETV without CPC.';
  if (evalCpc) {
    if (ageBand === 'lt_1mo' || ageBand === '1_to_6mo' || ageBand === '6_to_12mo') {
      cpcGuidance =
        'Infant < 12 mo: Adjunctive bilateral Choroid Plexus Cauterization (ETV+CPC) markedly reduces CSF production in post-hemorrhagic / myelomeningocele hydrocephalus (avoid if isolated obstructive aqueductal tumor without open CSF absorption pathways).';
    } else {
      cpcGuidance =
        'Child >= 1 yr: CPC adds modest marginal benefit compared to infants; prioritize classic ETV fenestration & Liliequist membrane opening.';
    }
  }

  const safeForamen = Number(foramenMm) || 6.0;
  let cisternAlert = 'ok';
  let cisternMessage = 'Prepontine cistern adequate (>= 3 mm); safe trajectory anterior to basilar bifurcation.';
  if (cisternStatus === 'effaced') {
    cisternAlert = 'danger';
    cisternMessage =
      'CRITICAL BASILAR RISK: Effaced prepontine cistern / basilar artery adherent to 3rd ventricle floor — ETV stoma carries high vascular injury hazard; abort ETV or convert to shunt.';
  } else if (cisternStatus === 'narrow') {
    cisternAlert = 'warn';
    cisternMessage =
      'Narrow prepontine cistern (< 2 mm): Use blunt Fogarty/microforceps dilation only after direct visualization of basilar tip and Liliequist membrane.';
  }
  if (safeForamen < 4.0) {
    cisternAlert = cisternAlert === 'danger' ? 'danger' : 'warn';
    cisternMessage += ` Foramen of Monro narrow (${safeForamen.toFixed(1)} mm < 4 mm): risk of fornix contusion with standard rigid endoscope.`;
  }

  return {
    agePts,
    etiolPts,
    shuntPts,
    totalScore,
    successPct: totalScore,
    tier,
    severity,
    validationNote,
    cpcGuidance,
    cisternAlert,
    cisternMessage
  };
}

// Official WHO 0-36 month Head Circumference Reference Bands (cm)
export const WHO_OFC_TABLE = {
  boy: [
    { m: 0, sd_n3: 30.7, sd_n2: 31.9, sd_n1: 33.2, median: 34.5, sd_p1: 35.7, sd_p2: 37.0, sd_p3: 38.3 },
    { m: 3, sd_n3: 37.0, sd_n2: 38.1, sd_n1: 39.3, median: 40.5, sd_p1: 41.7, sd_p2: 42.9, sd_p3: 44.1 },
    { m: 6, sd_n3: 39.7, sd_n2: 40.9, sd_n1: 42.1, median: 43.3, sd_p1: 44.6, sd_p2: 45.8, sd_p3: 47.0 },
    { m: 9, sd_n3: 41.2, sd_n2: 42.5, sd_n1: 43.7, median: 45.0, sd_p1: 46.3, sd_p2: 47.5, sd_p3: 48.8 },
    { m: 12, sd_n3: 42.2, sd_n2: 43.5, sd_n1: 44.8, median: 46.1, sd_p1: 47.4, sd_p2: 48.6, sd_p3: 49.9 },
    { m: 18, sd_n3: 43.4, sd_n2: 44.7, sd_n1: 46.0, median: 47.4, sd_p1: 48.7, sd_p2: 50.0, sd_p3: 51.4 },
    { m: 24, sd_n3: 44.2, sd_n2: 45.5, sd_n1: 46.9, median: 48.3, sd_p1: 49.6, sd_p2: 51.0, sd_p3: 52.3 },
    { m: 36, sd_n3: 45.1, sd_n2: 46.5, sd_n1: 47.9, median: 49.3, sd_p1: 50.7, sd_p2: 52.1, sd_p3: 53.6 }
  ],
  girl: [
    { m: 0, sd_n3: 30.3, sd_n2: 31.5, sd_n1: 32.7, median: 33.9, sd_p1: 35.1, sd_p2: 36.2, sd_p3: 37.4 },
    { m: 3, sd_n3: 35.8, sd_n2: 37.1, sd_n1: 38.3, median: 39.5, sd_p1: 40.8, sd_p2: 42.0, sd_p3: 43.3 },
    { m: 6, sd_n3: 38.3, sd_n2: 39.6, sd_n1: 40.9, median: 42.2, sd_p1: 43.5, sd_p2: 44.8, sd_p3: 46.1 },
    { m: 9, sd_n3: 39.8, sd_n2: 41.2, sd_n1: 42.5, median: 43.8, sd_p1: 45.2, sd_p2: 46.5, sd_p3: 47.8 },
    { m: 12, sd_n3: 40.8, sd_n2: 42.2, sd_n1: 43.5, median: 44.9, sd_p1: 46.3, sd_p2: 47.6, sd_p3: 49.0 },
    { m: 18, sd_n3: 42.1, sd_n2: 43.5, sd_n1: 44.9, median: 46.2, sd_p1: 47.6, sd_p2: 49.0, sd_p3: 50.4 },
    { m: 24, sd_n3: 43.0, sd_n2: 44.4, sd_n1: 45.8, median: 47.2, sd_p1: 48.6, sd_p2: 50.0, sd_p3: 51.4 },
    { m: 36, sd_n3: 44.0, sd_n2: 45.4, sd_n1: 46.8, median: 48.2, sd_p1: 49.7, sd_p2: 51.1, sd_p3: 52.6 }
  ]
};

export function interpolateWhoOfcAtAge(sex, ageMonths) {
  const rows = WHO_OFC_TABLE[sex === 'girl' ? 'girl' : 'boy'];
  const clamped = Math.max(0, Math.min(36, Number(ageMonths) || 0));
  for (let i = 0; i < rows.length - 1; i += 1) {
    const a = rows[i];
    const b = rows[i + 1];
    if (clamped >= a.m && clamped <= b.m) {
      const t = (clamped - a.m) / (b.m - a.m);
      const lerp = (k) => a[k] + t * (b[k] - a[k]);
      return {
        m: clamped,
        sd_n3: lerp('sd_n3'),
        sd_n2: lerp('sd_n2'),
        sd_n1: lerp('sd_n1'),
        median: lerp('median'),
        sd_p1: lerp('sd_p1'),
        sd_p2: lerp('sd_p2'),
        sd_p3: lerp('sd_p3')
      };
    }
  }
  return rows[rows.length - 1];
}

function normalCdfApprox(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z >= 0 ? 1 - p : p;
}

export function computeWhoOfcZScore({ sex = 'boy', ageMonths = 6, ofcCm = 45.5 }) {
  const clampedAge = Math.max(0, Math.min(36, Number(ageMonths) || 0));
  const ref = interpolateWhoOfcAtAge(sex, clampedAge);
  const val = Number(ofcCm) || ref.median;

  // Piecewise SD calculation honoring WHO LMS skewness
  let z = 0;
  if (val >= ref.median) {
    const sdUpper = (ref.sd_p3 - ref.median) / 3;
    z = (val - ref.median) / Math.max(0.5, sdUpper);
  } else {
    const sdLower = (ref.median - ref.sd_n3) / 3;
    z = (val - ref.median) / Math.max(0.5, sdLower);
  }
  const zRounded = Number(z.toFixed(2));
  const pct = Math.max(0.1, Math.min(99.9, Number((normalCdfApprox(zRounded) * 100).toFixed(1))));

  let status = 'Normal OFC Trajectory (-2 SD to +2 SD)';
  let severity = 'ok';
  if (zRounded > 2.0) {
    status = 'Macrocephaly / Progressive Hydrocephalus Alert (> +2 SD)';
    severity = 'danger';
  } else if (zRounded < -2.0) {
    status = 'Microcephaly / Multisuture Synostosis Alert (< -2 SD)';
    severity = 'warn';
  }

  return {
    ageMonthsClamped: clampedAge,
    ageExtrapolated: Number(ageMonths) > 36,
    medianCm: Number(ref.median.toFixed(1)),
    zScore: zRounded,
    percentile: pct,
    status,
    severity
  };
}

export function renderWhoOfcSvg({ sex = 'boy', ageMonths = 6, ofcCm = 45.5, serialPoints = [] }) {
  const rows = WHO_OFC_TABLE[sex === 'girl' ? 'girl' : 'boy'];
  const w = 540;
  const h = 270;
  const padL = 46;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  const xOf = (m) => padL + (Math.max(0, Math.min(36, m)) / 36) * pw;
  const yOf = (cm) => padT + ph - ((Math.max(29, Math.min(55, cm)) - 29) / (55 - 29)) * ph;

  const poly = (key) => rows.map((r) => `${xOf(r.m).toFixed(1)},${yOf(r[key]).toFixed(1)}`).join(' ');

  const gridMonths = [0, 6, 12, 18, 24, 30, 36];
  const gridCm = [30, 35, 40, 45, 50, 55];

  const clampedAge = Math.max(0, Math.min(36, Number(ageMonths) || 0));
  const cx = xOf(clampedAge);
  const cy = yOf(Number(ofcCm) || 44);

  const serialPoly =
    serialPoints.length > 1
      ? serialPoints
          .slice()
          .sort((a, b) => a.ageMonths - b.ageMonths)
          .map((p) => `${xOf(p.ageMonths).toFixed(1)},${yOf(p.ofcCm).toFixed(1)}`)
          .join(' ')
      : '';

  return `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="WHO 0 to 36 month head circumference Z-score chart">
      ${gridCm
        .map(
          (cm) => `
        <line x1="${padL}" y1="${yOf(cm)}" x2="${w - padR}" y2="${yOf(cm)}" stroke="currentColor" stroke-opacity="0.12" />
        <text x="${padL - 6}" y="${yOf(cm) + 4}" text-anchor="end" font-size="10" fill="currentColor" opacity="0.72">${cm}</text>
      `
        )
        .join('')}
      ${gridMonths
        .map(
          (m) => `
        <line x1="${xOf(m)}" y1="${padT}" x2="${xOf(m)}" y2="${h - padB}" stroke="currentColor" stroke-opacity="0.12" />
        <text x="${xOf(m)}" y="${h - padB + 15}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.72">${m}m</text>
      `
        )
        .join('')}

      <!-- WHO SD Curves -->
      <polyline points="${poly('sd_p3')}" fill="none" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="4 3" />
      <polyline points="${poly('sd_p2')}" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3" />
      <polyline points="${poly('median')}" fill="none" stroke="#10b981" stroke-width="2.4" />
      <polyline points="${poly('sd_n2')}" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 3" />
      <polyline points="${poly('sd_n3')}" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3" />

      <text x="${w - padR - 2}" y="${yOf(rows[rows.length - 1].sd_p3) - 4}" text-anchor="end" font-size="9.5" fill="#fb7185">+3 SD</text>
      <text x="${w - padR - 2}" y="${yOf(rows[rows.length - 1].sd_p2) - 4}" text-anchor="end" font-size="9.5" fill="#f59e0b">+2 SD</text>
      <text x="${w - padR - 2}" y="${yOf(rows[rows.length - 1].median) - 4}" text-anchor="end" font-size="9.5" fill="#10b981">0 SD</text>
      <text x="${w - padR - 2}" y="${yOf(rows[rows.length - 1].sd_n2) + 11}" text-anchor="end" font-size="9.5" fill="#38bdf8">-2 SD</text>

      ${serialPoly ? `<polyline points="${serialPoly}" fill="none" stroke="#c084fc" stroke-width="2" />` : ''}
      ${serialPoints
        .map(
          (p) =>
            `<circle cx="${xOf(p.ageMonths).toFixed(1)}" cy="${yOf(p.ofcCm).toFixed(1)}" r="4" fill="#c084fc" stroke="#060b14" stroke-width="1.2" />`
        )
        .join('')}

      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.8" fill="#38bdf8" stroke="#ffffff" stroke-width="1.8" />
      <text x="${padL}" y="13" font-size="10.5" font-weight="700" fill="currentColor">WHO 0–36m OFC (${sex === 'girl' ? 'Girls' : 'Boys'}) · cm vs Age (mo)</text>
    </svg>
  `;
}

function numOr(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function computePediatricNeuroEmergencyDosing({ weightKg = 7.8, ageMonths = 6 }) {
  const rawW = numOr(weightKg, 7.8);
  const weightClamped = rawW < 0.4 || rawW > 120;
  const w = Math.max(0.4, Math.min(120, rawW));
  const ageM = Math.max(0, numOr(ageMonths, 0));
  const isPretermNeonate = w < 2.0;

  const fmtVol = (v) => (w < 2.0 ? Number(v.toFixed(1)) : Math.round(v));

  // 3% Hypertonic Saline: 2-5 mL/kg IV bolus (max 250 mL)
  const htsMinMl = Math.min(250, fmtVol(w * 2));
  const htsMaxMl = Math.min(250, fmtVol(w * 5));

  // 20% Mannitol: 0.25-1.0 g/kg IV (max 100 g); 20% = 0.2 g/mL
  const manMinG = Number(Math.min(100, w * 0.25).toFixed(2));
  const manMaxG = Number(Math.min(100, w * 1.0).toFixed(2));
  const manMinMl = fmtVol(manMinG / 0.2);
  const manMaxMl = fmtVol(manMaxG / 0.2);

  // Levetiracetam IV Load: 20-60 mg/kg (ESETT status dose 60 mg/kg, max 4500 mg)
  const levProphMg = Math.min(3000, Math.round(w * 20));
  const levStatusMg = Math.min(4500, Math.round(w * 60));

  // Estimated Circulating Blood Volume (EBV) & 10% Craniosynostosis Transfusion Threshold
  // Preterm neonates (<2 kg): ~90 mL/kg; Term neonate (<1 mo): ~85 mL/kg; Infant: 80 mL/kg; Child: 75 mL/kg
  const ebvFactor = isPretermNeonate ? 90 : ageM < 1 ? 85 : ageM <= 12 ? 80 : 75;
  const ebvMl = Math.round(w * ebvFactor);
  const tenPctAlertMl = fmtVol(ebvMl * 0.1);
  const prbcBolusMinMl = fmtVol(w * 10);
  const prbcBolusMaxMl = fmtVol(w * 15);

  const rows = [];
  if (isPretermNeonate || weightClamped) {
    rows.push({
      agent: 'NICU / PRETERM WEIGHT GUARDRAIL',
      rule: weightClamped ? `Input ${rawW} kg clamped to valid range (0.4–120 kg)` : `Preterm / ELBW Weight (${w.toFixed(2)} kg)`,
      calc: `${w.toFixed(2)} kg active`,
      guardrail: 'MANDATORY NICU PHARMACIST DOUBLE-CHECK: Verify osmotherapy & blood-product syringe pump volumes for neonates < 2.0 kg (EBV 90 mL/kg).'
    });
  }
  rows.push(
    {
      agent: '3% Hypertonic Saline (Acute ICP)',
      rule: '2–5 mL/kg IV over 10–20 min (cap 250 mL)',
      calc: `${htsMinMl}–${htsMaxMl} mL`,
      guardrail: 'Verify serum Na+ < 160 mEq/L; avoid rapid overcorrection in chronic hyponatremia.'
    },
    {
      agent: '20% Mannitol (Osmotic Herniation)',
      rule: '0.25–1.0 g/kg IV (1.25–5 mL/kg; cap 100 g)',
      calc: `${manMinG}–${manMaxG} g (${manMinMl}–${manMaxMl} mL)`,
      guardrail: 'Maintain euvolemia & MAP; monitor urine output and serum osmolality < 320 mOsm/kg.'
    },
    {
      agent: 'Levetiracetam IV Load',
      rule: '20 mg/kg prophylaxis · 60 mg/kg status (cap 4500 mg)',
      calc: `${levProphMg} mg / ${levStatusMg} mg`,
      guardrail: 'Infuse over 10–15 min; non-sedating seizure protection in TBI & craniofacial OR.'
    },
    {
      agent: `Estimated Blood Volume (${ebvFactor} mL/kg)`,
      rule: `10% acute blood loss alert · PRBC 10–15 mL/kg`,
      calc: `EBV ${ebvMl} mL · 10% = ${tenPctAlertMl} mL`,
      guardrail: `Craniosynostosis OR alert at >= ${tenPctAlertMl} mL EBL; type & crossmatch PRBC ${prbcBolusMinMl}–${prbcBolusMaxMl} mL.`
    }
  );

  return {
    weightKg: w,
    weightClamped,
    isPretermNeonate,
    ageMonths: ageM,
    ebvFactor,
    ebvMl,
    tenPctAlertMl,
    prbcRange: `${prbcBolusMinMl}–${prbcBolusMaxMl} mL`,
    htsRange: `${htsMinMl}–${htsMaxMl} mL`,
    mannitolRange: `${manMinG}–${manMaxG} g (${manMinMl}–${manMaxMl} mL of 20%)`,
    levetiracetamRange: `${levProphMg} mg (20 mg/kg) / ${levStatusMg} mg (60 mg/kg ESETT)`,
    rows
  };
}
