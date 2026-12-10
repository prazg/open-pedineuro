/**
 * Tab 2 Domain Module: Spina Bifida / Myelomeningocele L1-S4 Myotome-to-Hoffer
 * Ambulation Mapper, Sagittal MRI Clivus-Canal Angle & Vaquero Syringomyelia Index
 * Canvas Caliper, Tethered-Cord Red-Flag Triage & CIC Renal Protection Passport.
 */

export const SPINA_MYOTOME_LEVELS = [
  {
    id: 'T12',
    label: 'Thoracic / T12',
    myotomeTest: 'Trunk / Abdominal musculature only; zero active hip flexion (MRC 0/5)',
    hofferClass: 'Non-Functional / Exercise Ambulator (Wheelchair Primary)',
    hofferBadge: 'badge--rose',
    orthotic: 'Parapodium / Reciprocating Gait Orthosis (RGO) for therapeutic standing; primary wheelchair',
    orthopedicRisk: 'High risk of paralytic scoliosis (> 70%) and bilateral hip windblown deformity; monitor sitting balance & pelvic obliquity.',
    activeRoots: []
  },
  {
    id: 'L1',
    label: 'L1 (Weak Hip Flexors)',
    myotomeTest: 'Trace/weak Iliopsoas hip flexion (MRC 2–3/5); absent quadriceps',
    hofferClass: 'Non-Functional / Exercise Ambulator (Wheelchair Community)',
    hofferBadge: 'badge--rose',
    orthotic: 'HKAFO or RGO with locked knees for household exercise ambulation; wheelchair for community',
    orthopedicRisk: 'Unopposed hip flexors + adductors without abductors -> high risk of hip subluxation/dislocation.',
    activeRoots: ['L1']
  },
  {
    id: 'L2',
    label: 'L2 (Hip Flexion + Adductors)',
    myotomeTest: 'Active Iliopsoas & Hip Adductors (>= 3/5); absent or < 3/5 quadriceps',
    hofferClass: 'Exercise / Limited Household Ambulator',
    hofferBadge: 'badge--amber',
    orthotic: 'HKAFO / RGO with pelvic band; transition to wheelchair common in adolescence',
    orthopedicRisk: 'Severe flexion-adduction hip imbalance; screen hip radiographs every 6–12 months.',
    activeRoots: ['L1', 'L2']
  },
  {
    id: 'L3',
    label: 'L3 (Quadriceps Present)',
    myotomeTest: 'Active Quadriceps knee extension (>= 3/5); absent tibialis anterior',
    hofferClass: 'Household / Limited Community Ambulator',
    hofferBadge: 'badge--amber',
    orthotic: 'KAFO or Floor-Reaction AFO + crutches; wheelchair often used for long community distances',
    orthopedicRisk: 'Hip dislocation risk persists (gluteus medius weak); monitor knee valgus stress & spinal alignment.',
    activeRoots: ['L1', 'L2', 'L3']
  },
  {
    id: 'L4',
    label: 'L4 (Ankle Dorsiflexion)',
    myotomeTest: 'Active Quadriceps + Tibialis Anterior dorsiflexion + Medial Hamstrings (>= 3/5)',
    hofferClass: 'Community Ambulator (Hoffer Level I–II)',
    hofferBadge: 'badge--cyan',
    orthotic: 'Bilateral AFOs (solid/hinged) + forearm crutches or independent indoor gait',
    orthopedicRisk: 'Unopposed dorsiflexion/inversion risks calcaneovarus deformity; monitor tethered-cord foot progression.',
    activeRoots: ['L1', 'L2', 'L3', 'L4']
  },
  {
    id: 'L5',
    label: 'L5 (Hip Abductors + EHL)',
    myotomeTest: 'Active Gluteus Medius hip abduction + Extensor Hallucis Longus (>= 3/5); weak plantarflexion',
    hofferClass: 'Community Ambulator (High Functional Independence)',
    hofferBadge: 'badge--emerald',
    orthotic: 'Low-profile AFO or SMO; forearm crutches optional on uneven terrain',
    orthopedicRisk: 'Calcaneus gait due to unopposed dorsiflexion vs absent calf; Trendelenburg gait if L5 partial.',
    activeRoots: ['L1', 'L2', 'L3', 'L4', 'L5']
  },
  {
    id: 'S1',
    label: 'S1 (Plantarflexion Intact)',
    myotomeTest: 'Active Gastrocnemius-Soleus plantarflexion (>= 3/5) + Hip Extensors',
    hofferClass: 'Independent Community Ambulator',
    hofferBadge: 'badge--emerald',
    orthotic: 'SMO or supportive footwear only (minimal bracing)',
    orthopedicRisk: 'Watch closely for subtle claw toes / cavus foot or late tethered-cord urodynamic decline.',
    activeRoots: ['L1', 'L2', 'L3', 'L4', 'L5', 'S1']
  },
  {
    id: 'S2_S4',
    label: 'S2–S4 (Sacral / Sphincter)',
    myotomeTest: 'Full lower-limb strength + Foot Intrinsics + External Anal Sphincter / Bulbocavernosus reflex',
    hofferClass: 'Independent Community Ambulator (Normal Gait)',
    hofferBadge: 'badge--emerald',
    orthotic: 'No lower-limb orthosis required; neurogenic bladder/bowel surveillance still mandatory',
    orthopedicRisk: 'Even sacral-level dysraphism requires baseline urodynamics & tethered-cord vigilance during growth spurts.',
    activeRoots: ['L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2_S4']
  }
];

export function renderMyotomeHofferSvg(levelId) {
  const level = SPINA_MYOTOME_LEVELS.find((l) => l.id === levelId) || SPINA_MYOTOME_LEVELS[4];
  const segments = [
    { id: 'T12', label: 'T12 Trunk', y: 26 },
    { id: 'L1', label: 'L1 Hip Flex', y: 58 },
    { id: 'L2', label: 'L2 Adduct', y: 90 },
    { id: 'L3', label: 'L3 Quads', y: 122 },
    { id: 'L4', label: 'L4 Tib Ant', y: 154 },
    { id: 'L5', label: 'L5 Glut Med/EHL', y: 186 },
    { id: 'S1', label: 'S1 Calf/PF', y: 218 },
    { id: 'S2_S4', label: 'S2–S4 Sphincter', y: 250 }
  ];

  const activeSet = new Set(level.activeRoots);

  return `
    <svg viewBox="0 0 360 290" role="img" aria-label="Spina Bifida L1 to S4 Myotome and Hoffer Ambulation Diagram">
      <rect x="14" y="14" width="160" height="262" rx="10" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.2" />
      <text x="94" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" opacity="0.72">Neuro-Segmental Level (${level.id})</text>
      ${segments
        .map((seg) => {
          const isSelected = seg.id === level.id;
          const isActive = activeSet.has(seg.id) || (level.id === 'T12' && seg.id === 'T12');
          const fill = isSelected ? '#38bdf8' : isActive ? '#10b981' : '#334155';
          const opacity = isSelected ? '0.95' : isActive ? '0.78' : '0.32';
          return `
            <rect x="26" y="${seg.y - 10}" width="136" height="23" rx="6" fill="${fill}" fill-opacity="${opacity}" stroke="${isSelected ? '#ffffff' : fill}" stroke-width="${isSelected ? 1.8 : 1}" />
            <text x="94" y="${seg.y + 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f8fafc">${seg.label}</text>
          `;
        })
        .join('')}

      <!-- Stylized Lower Limb & Orthotic Brace Tier -->
      <text x="270" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#38bdf8">Orthotic &amp; Gait Tier</text>
      <circle cx="270" cy="60" r="14" fill="none" stroke="#94a3b8" stroke-width="2" />
      <line x1="270" y1="74" x2="270" y2="128" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
      <!-- Hip / Thigh -->
      <line x1="270" y1="128" x2="246" y2="188" stroke="${activeSet.has('L3') ? '#10b981' : '#fb7185'}" stroke-width="5" stroke-linecap="round" />
      <line x1="270" y1="128" x2="294" y2="188" stroke="${activeSet.has('L3') ? '#10b981' : '#fb7185'}" stroke-width="5" stroke-linecap="round" />
      <!-- Shin / Ankle -->
      <line x1="246" y1="188" x2="244" y2="242" stroke="${activeSet.has('L4') ? '#10b981' : '#f59e0b'}" stroke-width="4.5" stroke-linecap="round" />
      <line x1="294" y1="188" x2="296" y2="242" stroke="${activeSet.has('L4') ? '#10b981' : '#f59e0b'}" stroke-width="4.5" stroke-linecap="round" />
      <!-- Feet -->
      <line x1="244" y1="242" x2="232" y2="244" stroke="${activeSet.has('S1') ? '#10b981' : '#f59e0b'}" stroke-width="4" stroke-linecap="round" />
      <line x1="296" y1="242" x2="308" y2="244" stroke="${activeSet.has('S1') ? '#10b981' : '#f59e0b'}" stroke-width="4" stroke-linecap="round" />

      <!-- Brace Highlight -->
      ${
        ['T12', 'L1', 'L2'].includes(level.id)
          ? '<rect x="234" y="122" width="72" height="126" rx="8" fill="none" stroke="#fb7185" stroke-width="2" stroke-dasharray="4 3" /><text x="270" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#fb7185">HKAFO / RGO / Wheelchair</text>'
          : level.id === 'L3'
            ? '<rect x="236" y="155" width="68" height="92" rx="8" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" /><text x="270" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">KAFO / Household Gait</text>'
            : ['L4', 'L5'].includes(level.id)
              ? '<rect x="236" y="196" width="68" height="52" rx="6" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" /><text x="270" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#38bdf8">AFO / Community Gait</text>'
              : '<text x="270" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">SMO / Independent Gait</text>'
      }
    </svg>
  `;
}

export const CHIARI_MRI_PHANTOMS = [
  {
    id: 'chiari2-syrinx',
    name: 'Chiari II + Cervical Syrinx',
    defaults: { ccaDeg: 141, herniationMm: 11.0, syrinxMm: 5.8, cordMm: 9.4 },
    handles: {
      clivusTop: { x: 250, y: 78 },
      clivusBot: { x: 318, y: 186 }, // basion / Wackenheim vertex
      c2InfPost: { x: 342, y: 292 },
      mcRaePost: { x: 432, y: 194 }, // opisthion
      pegTip: { x: 386, y: 268 },
      syrinxL: { x: 360, y: 360 },
      syrinxR: { x: 398, y: 360 },
      cordL: { x: 348, y: 382 },
      cordR: { x: 410, y: 382 }
    }
  },
  {
    id: 'basilar-invag-tense',
    name: 'Basilar Invagination (CCA < 135 deg) + Tense Syrinx',
    defaults: { ccaDeg: 124, herniationMm: 15.5, syrinxMm: 7.8, cordMm: 10.0 },
    handles: {
      clivusTop: { x: 244, y: 84 },
      clivusBot: { x: 334, y: 176 },
      c2InfPost: { x: 316, y: 292 },
      mcRaePost: { x: 436, y: 192 },
      pegTip: { x: 392, y: 288 },
      syrinxL: { x: 354, y: 356 },
      syrinxR: { x: 404, y: 356 },
      cordL: { x: 346, y: 380 },
      cordR: { x: 412, y: 380 }
    }
  },
  {
    id: 'normal-ccj',
    name: 'Normal / Post-Decompression CCJ',
    defaults: { ccaDeg: 158, herniationMm: 2.0, syrinxMm: 1.8, cordMm: 8.6 },
    handles: {
      clivusTop: { x: 262, y: 74 },
      clivusBot: { x: 316, y: 184 },
      c2InfPost: { x: 354, y: 294 },
      mcRaePost: { x: 432, y: 188 },
      pegTip: { x: 388, y: 200 },
      syrinxL: { x: 373, y: 358 },
      syrinxR: { x: 385, y: 358 },
      cordL: { x: 350, y: 382 },
      cordR: { x: 408, y: 382 }
    }
  }
];

export function computeChiariMeasurementsFromHandles(handles, mmPerPx = 0.16) {
  const v1x = handles.clivusTop.x - handles.clivusBot.x;
  const v1y = handles.clivusTop.y - handles.clivusBot.y;
  const v2x = handles.c2InfPost.x - handles.clivusBot.x;
  const v2y = handles.c2InfPost.y - handles.clivusBot.y;
  const m1 = Math.hypot(v1x, v1y);
  const m2 = Math.hypot(v2x, v2y);
  let ccaDeg = 150;
  if (m1 > 1e-4 && m2 > 1e-4) {
    const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)));
    ccaDeg = Number(((Math.acos(cos) * 180) / Math.PI).toFixed(1));
  }

  // Perpendicular descent below McRae line (clivusBot -> mcRaePost)
  const bx = handles.clivusBot.x;
  const by = handles.clivusBot.y;
  const ox = handles.mcRaePost.x;
  const oy = handles.mcRaePost.y;
  const lineLen = Math.hypot(ox - bx, oy - by) || 1;
  // Cross product sign so downward herniation is positive
  const signedDistPx = ((ox - bx) * (handles.pegTip.y - by) - (oy - by) * (handles.pegTip.x - bx)) / lineLen;
  const herniationMm = Number(Math.max(0, signedDistPx * mmPerPx).toFixed(1));

  const syrinxMm = Number((Math.hypot(handles.syrinxR.x - handles.syrinxL.x, handles.syrinxR.y - handles.syrinxL.y) * mmPerPx).toFixed(1));
  const cordMm = Number(Math.max(4, Math.hypot(handles.cordR.x - handles.cordL.x, handles.cordR.y - handles.cordL.y) * mmPerPx).toFixed(1));
  return { ccaDeg, herniationMm, syrinxMm, cordMm };
}

export function computeChiariVaqueroMetrics({ ccaDeg = 141, herniationMm = 11.0, syrinxMm = 5.8, cordMm = 9.4 }) {
  const cca = Math.max(85, Math.min(180, Number(ccaDeg) || 145));
  const hern = Math.max(0, Number(herniationMm) || 0);
  const syr = Math.max(0, Number(syrinxMm) || 0);
  const cord = Math.max(3, Number(cordMm) || 9);

  const vaqueroIndex = Number((syr / cord).toFixed(2));
  const vaqueroPct = Number((vaqueroIndex * 100).toFixed(0));

  let ccaClass = 'Normal CCJ Alignment (150–180 deg)';
  let ccaSeverity = 'ok';
  if (cca < 135) {
    ccaClass = 'Pathological Ventral Brainstem Compression (< 135 deg)';
    ccaSeverity = 'danger';
  } else if (cca < 150) {
    ccaClass = 'Borderline Ventral Kyphosis (135–149 deg)';
    ccaSeverity = 'warn';
  }

  let vaqueroClass = 'Small / Non-Tense Cavity (VI <= 0.50)';
  let vaqueroSeverity = 'ok';
  if (vaqueroIndex > 0.5) {
    vaqueroClass = 'Tense Syringomyelia (Vaquero Index > 0.50)';
    vaqueroSeverity = 'danger';
  }

  const overallSeverity =
    ccaSeverity === 'danger' || vaqueroSeverity === 'danger'
      ? 'danger'
      : ccaSeverity === 'warn' || hern >= 5
        ? 'warn'
        : 'ok';

  return {
    ccaDeg: Number(cca.toFixed(1)),
    herniationMm: Number(hern.toFixed(1)),
    syrinxMm: Number(syr.toFixed(1)),
    cordMm: Number(cord.toFixed(1)),
    vaqueroIndex,
    vaqueroPct,
    ccaClass,
    ccaSeverity,
    vaqueroClass,
    vaqueroSeverity,
    overallSeverity
  };
}

export function renderChiariCaliperCanvas(canvas, { phantomId, handles, uploadedImage, metrics, theme = 'dark' }) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = theme === 'light' ? '#0f172a' : '#060b14';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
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
    const scale = Math.min((w - 24) / uploadedImage.width, (h - 24) / uploadedImage.height);
    const iw = uploadedImage.width * scale;
    const ih = uploadedImage.height * scale;
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.drawImage(uploadedImage, (w - iw) / 2, (h - ih) / 2, iw, ih);
    ctx.restore();
  } else {
    // Draw stylized sagittal T2 MRI anatomy: clivus, odontoid/C2, cerebellar vermis/peg, cervical cord, syrinx
    ctx.save();
    // Posterior fossa / occipital bone contour
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(230, 50);
    ctx.quadraticCurveTo(360, 26, 480, 96);
    ctx.quadraticCurveTo(476, 158, 434, 194);
    ctx.stroke();

    // Clivus bone wedge
    ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(handles.clivusTop.x - 20, handles.clivusTop.y);
    ctx.lineTo(handles.clivusTop.x, handles.clivusTop.y);
    ctx.lineTo(handles.clivusBot.x, handles.clivusBot.y);
    ctx.lineTo(handles.clivusBot.x - 24, handles.clivusBot.y - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // C2 / Odontoid body
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(handles.clivusBot.x - 16, handles.clivusBot.y + 18, 30, 86, 6);
    } else {
      ctx.rect(handles.clivusBot.x - 16, handles.clivusBot.y + 18, 30, 86);
    }
    ctx.fill();
    ctx.stroke();

    // Brainstem + Cervical Spinal Cord
    const cordMidX = (handles.cordL.x + handles.cordR.x) / 2;
    const cordHalfW = Math.max(16, Math.abs(handles.cordR.x - handles.cordL.x) / 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(handles.clivusTop.x + 12, handles.clivusTop.y + 8);
    ctx.quadraticCurveTo(handles.clivusBot.x + 28, handles.clivusBot.y + 10, cordMidX - cordHalfW, 415);
    ctx.lineTo(cordMidX + cordHalfW, 415);
    ctx.quadraticCurveTo(handles.clivusBot.x + 76, handles.clivusBot.y + 10, 396, 86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cerebellum + Peg herniation
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(392, 84);
    ctx.quadraticCurveTo(465, 92, 434, 188);
    ctx.quadraticCurveTo(412, 232, handles.pegTip.x, handles.pegTip.y);
    ctx.quadraticCurveTo(372, 224, 376, 178);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Syrinx cavity (fluid bright T2 cyst inside cord)
    const syrMidX = (handles.syrinxL.x + handles.syrinxR.x) / 2;
    const syrHalfW = Math.max(3, Math.abs(handles.syrinxR.x - handles.syrinxL.x) / 2);
    ctx.fillStyle = phantomId === 'normal-ccj' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(251, 113, 133, 0.48)';
    ctx.strokeStyle = phantomId === 'normal-ccj' ? '#10b981' : '#fb7185';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(syrMidX, 360, syrHalfW, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Caliper overlays: Clivus-Canal Angle (cyan), McRae line (emerald dashed), Syrinx (rose), Cord (amber)
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(handles.clivusTop.x, handles.clivusTop.y);
  ctx.lineTo(handles.clivusBot.x, handles.clivusBot.y);
  ctx.lineTo(handles.c2InfPost.x, handles.c2InfPost.y);
  ctx.stroke();

  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(handles.clivusBot.x, handles.clivusBot.y);
  ctx.lineTo(handles.mcRaePost.x, handles.mcRaePost.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Syrinx & Cord horizontal calipers
  ctx.strokeStyle = '#fb7185';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(handles.syrinxL.x, handles.syrinxL.y);
  ctx.lineTo(handles.syrinxR.x, handles.syrinxR.y);
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(handles.cordL.x, handles.cordL.y);
  ctx.lineTo(handles.cordR.x, handles.cordR.y);
  ctx.stroke();

  // Handle nodes
  Object.entries(handles).forEach(([k, pt]) => {
    const color = k.startsWith('syrinx')
      ? '#fb7185'
      : k.startsWith('cord')
        ? '#f59e0b'
        : k === 'mcRaePost' || k === 'pegTip'
          ? '#10b981'
          : '#38bdf8';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 5.8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#060b14';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // Readout HUD box
  ctx.fillStyle = 'rgba(6, 11, 20, 0.88)';
  ctx.fillRect(14, 14, 212, 86);
  ctx.strokeStyle = '#1e314f';
  ctx.strokeRect(14, 14, 212, 86);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px ui-monospace, monospace';
  ctx.fillText(`CCA: ${metrics.ccaDeg.toFixed(1)} deg`, 24, 36);
  ctx.fillStyle = '#10b981';
  ctx.fillText(`Peg Descent: ${metrics.herniationMm.toFixed(1)} mm`, 24, 56);
  ctx.fillStyle = metrics.vaqueroIndex > 0.5 ? '#fb7185' : '#f59e0b';
  ctx.fillText(`Vaquero Index: ${metrics.vaqueroIndex.toFixed(2)} (${metrics.vaqueroPct}%)`, 24, 76);
}

export function evaluateTetheredCordChecklist(flags) {
  const activeCount = Object.values(flags).filter(Boolean).length;
  if (flags.shunt) {
    return {
      severity: 'danger',
      title: 'PRIORITY 1: RULE OUT OCCULT CSF SHUNT / ETV MALFUNCTION FIRST',
      summary:
        'In shunted spina bifida patients, rising ICP or occult shunt obstruction frequently mimics tethered-cord deterioration and drives progressive syringomyelia. Obtain urgent CT/fast-MRI + shunt tap/series BEFORE scheduling untethering.'
    };
  }
  if (flags.bulbar) {
    return {
      severity: 'danger',
      title: 'URGENT CHIARI II BRAINSTEM / BULBAR COMPROMISE',
      summary:
        'Inspiratory stridor, dysphagia, weak cry, or central apnea in Chiari II represents life-threatening hindbrain/brainstem traction or shunt failure. Immediate neurosurgical & airway evaluation required.'
    };
  }
  if (activeCount >= 2) {
    return {
      severity: 'warn',
      title: `SYMTOMATIC TETHERED CORD RED FLAGS (${activeCount} active)`,
      summary:
        'Progressive motor/gait decline, back/leg flexion pain, scoliosis/cavovarus, or urodynamic hostility warrants whole-spine MRI, formal urodynamics, and multidisciplinary tethered-cord release evaluation.'
    };
  }
  if (activeCount === 1) {
    return {
      severity: 'warn',
      title: 'EARLY CLINICAL CHANGE — SHORT-INTERVAL SURVEILLANCE',
      summary:
        'Single new finding detected; repeat baseline MRC motor exam, post-void residual / urodynamics, and correlate with longitudinal scoliosis/foot exam.'
    };
  }
  return {
    severity: 'ok',
    title: 'STABLE LIFESPAN NEUROLOGICAL BASELINE',
    summary:
      'No acute tethered-cord, shunt-malfunction, or Chiari II brainstem red flags selected. Continue annual multidisciplinary spina bifida clinic surveillance.'
  };
}

function numOr(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function computeCicRenalPassport({
  ageMonths = 6,
  weightKg = 7.8,
  dlppCmH2o = 28,
  pvrMl = 45,
  antichol = 'none',
  latexFreeConfirmed = true
}) {
  const ageM = Math.max(0, numOr(ageMonths, 0));
  const ageY = ageM / 12;
  const w = Math.max(0.4, Math.min(120, numOr(weightKg, 7.8)));
  const dlpp = Math.max(5, numOr(dlppCmH2o, 28));
  const pvr = Math.max(0, numOr(pvrMl, 0));

  // Koff formula >= 2 yr: (Age_yr + 2) * 30 mL; Infant < 2 yr: ~7 mL/kg (neonatal floor 10 mL)
  const expectedCapacityMl = ageM < 24 ? Math.round(Math.max(w < 4 ? 10 : 30, w * 7)) : Math.round((ageY + 2) * 30);

  let catheterFr = '6–8 Fr Hydrophilic (Latex-Free)';
  if (ageM >= 144) catheterFr = '12–14 Fr Hydrophilic (Latex-Free)';
  else if (ageM >= 72) catheterFr = '10–12 Fr Hydrophilic (Latex-Free)';
  else if (ageM >= 12) catheterFr = '8–10 Fr Hydrophilic (Latex-Free)';

  const pvrPct = Math.round((pvr / Math.max(20, expectedCapacityMl)) * 100);
  const highDlpp = dlpp >= 40;

  let severity = 'ok';
  let status = 'Safe Low-Pressure Storage (DLPP < 40 cmH2O)';
  let guidance = `Perform latex-free CIC every 3–4 hours (5–6x/day). Target residual < 20% of ${expectedCapacityMl} mL expected capacity; repeat renal US every 6–12 months.`;

  if (highDlpp) {
    severity = 'danger';
    status = `HIGH UPPER-TRACT RENAL RISK: DLPP ${dlpp} cmH2O (>= 40 cmH2O Ceiling)`;
    guidance =
      antichol === 'none'
        ? 'High detrusor leak-point pressure (>= 40 cmH2O) causes vesicoureteral reflux & hydronephrosis! Initiate strict q3h CIC + anticholinergic (e.g., oxybutynin) & obtain urgent renal US/VCUG.'
        : `DLPP remains >= 40 cmH2O despite ${antichol}; escalate CIC frequency, verify compliance, obtain renal US/VCUG, and consider botulinum toxin / augmentation consult.`;
  } else if (pvrPct >= 35) {
    severity = 'warn';
    status = `Elevated Post-Void Residual (${pvr} mL = ${pvrPct}% of expected capacity)`;
    guidance = 'Ensure complete bladder emptying with 5–6x/day CIC schedule and double-void / Crede avoidance if VUR present.';
  }

  if (!latexFreeConfirmed) {
    severity = 'danger';
    status = 'CRITICAL SAFETY ALERT: CONFIRM STRICT LATEX-FREE ENVIRONMENT';
    guidance =
      'Patients with myelomeningocele carry severe IgE-mediated latex anaphylaxis risk. Use strictly latex-free catheters, gloves, and OR equipment.';
  }

  return {
    expectedCapacityMl,
    catheterFr,
    pvrPct,
    highDlpp,
    severity,
    status,
    guidance
  };
}
