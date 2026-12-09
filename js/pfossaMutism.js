/**
 * Tab 3 Domain Module: Pediatric Posterior Fossa Tumor Cerebellar Mutism Syndrome (pCMS),
 * Permanent CSF Diversion Predictor (mCPPRH), Telovelar Vermis-Sparing Checklist
 * & Printable Family / OR Care Summary.
 *
 * Verified Literature Reference:
 * - Dhaenens BAE, Van Veelen MLC, Catsman-Berrevoets CE (2020) PMID 32072230
 *   (Rotterdam pCMS Prediction Model: 0-145 pts; sensitivity 97%, specificity 84%, accuracy 87%)
 */

export const PFOSSA_PRESETS = [
  {
    id: 'high-risk-mb',
    name: 'Midline Medulloblastoma (High pCMS Risk)',
    subtitle: 'Bilateral SCP/Dentate + Brainstem Comp.',
    values: {
      histology: 'medulloblastoma',
      location: 'midline',
      brainstemInvasion: true,
      dSagittalMm: 8.2,
      mcpInvasion: 'bilateral',
      scpInvasion: 'bilateral',
      dentateStatus: 'bilateral',
      ageUnder2: false,
      metastases: false,
      modSevHydro: true,
      transependymalEdema: true,
      highRiskPath: true
    }
  },
  {
    id: 'mod-risk-ependymoma',
    name: '4th Ventricle Ependymoma (Intermediate)',
    subtitle: 'Midline + Brainstem Comp. >= 5.8 mm',
    values: {
      histology: 'other',
      location: 'midline',
      brainstemInvasion: true,
      dSagittalMm: 6.8,
      mcpInvasion: 'left',
      scpInvasion: 'none',
      dentateStatus: 'unilateral',
      ageUnder2: true,
      metastases: false,
      modSevHydro: true,
      transependymalEdema: true,
      highRiskPath: true
    }
  },
  {
    id: 'low-risk-pilocytic',
    name: 'Hemispheric Pilocytic Astrocytoma (Low Risk)',
    subtitle: 'Lateral hemisphere, SCP & vermis spared',
    values: {
      histology: 'other',
      location: 'hemisphere',
      brainstemInvasion: false,
      dSagittalMm: 2.1,
      mcpInvasion: 'none',
      scpInvasion: 'none',
      dentateStatus: 'none',
      ageUnder2: false,
      metastases: false,
      modSevHydro: false,
      transependymalEdema: false,
      highRiskPath: false
    }
  }
];

export const TELOVELAR_OR_CHECKLIST = [
  {
    id: 'tv-position',
    title: 'Prone Concorde positioning with neutral cervical alignment',
    detail: 'Avoid excessive neck flexion (> 2 fingerbreadths chin-to-chest) to prevent venous congestion & spinal cord ischemia.'
  },
  {
    id: 'tv-cisterna-magna',
    title: 'Early cisterna magna opening & CSF relaxation',
    detail: 'Release CSF from the cerebellomedullary cistern before cerebellar retraction to avoid downward herniation or vermian tear.'
  },
  {
    id: 'tv-uvulotonsillar',
    title: 'Dissect uvulotonsillar & medullotonsillar clefts (Telovelar Corridor)',
    detail: 'Open the tela choroidea and inferior medullary velum rather than splitting the inferior vermis (avoid transvermian incision).'
  },
  {
    id: 'tv-dentate-scp',
    title: 'Protect bilateral Dentate Nuclei & Superior Cerebellar Peduncles (SCP)',
    detail: 'Minimize lateral self-retaining retractor pressure along the superior 4th-ventricle roof/walls; use dynamic suction-retraction only.'
  },
  {
    id: 'tv-floor-ionm',
    title: 'Respect 4th-ventricle floor & facial colliculi (BAEP + CN VII/IX–XII IONM)',
    detail: 'Leave thin (< 1–2 mm) infiltrative tumor plaques adherent to brainstem floor/SCP rather than thermal/mechanical scraping.'
  },
  {
    id: 'tv-hemostasis',
    title: 'Warm saline irrigation & zero bipolar cautery on peduncles/floor',
    detail: 'Control oozing with gentle oxidized cellulose + warm irrigation to prevent delayed vasospasm/ischemia of DTC fibers.'
  },
  {
    id: 'tv-postop-slp',
    title: 'Pre-op family counseling & Day-1 Speech-Language Pathology (SLP) consult',
    detail: 'Brief family on delayed-onset mutism (24–72h post-op), emotional lability, dysarthria, and dysphagia screening before oral intake.'
  }
];

export function computeRotterdamPcmsScore({
  histology = 'medulloblastoma',
  location = 'midline',
  brainstemInvasion = false,
  dSagittalMm = 6.5,
  mcpInvasion = 'none',
  scpInvasion = 'none',
  dentateStatus = 'none'
}) {
  const histPts = histology === 'medulloblastoma' ? 15 : 0;
  const locPts = location === 'midline' ? 10 : 0;
  const bsInvPts = brainstemInvasion ? 35 : 0;
  const dSag = Math.max(0, Number(dSagittalMm) || 0);
  const dSagPts = dSag >= 5.8 ? 20 : 0; // >= 0.58 cm threshold from Rotterdam model

  const MCP_PTS = { none: 0, left: 20, right: 40, bilateral: 40 };
  const SCP_PTS = { none: 0, left: 10, right: 20, bilateral: 25 };

  const mcpPts = MCP_PTS[mcpInvasion] ?? 0;
  const scpPts = SCP_PTS[scpInvasion] ?? 0;
  const totalScore = histPts + locPts + bsInvPts + dSagPts + mcpPts + scpPts; // 0 to 145

  let riskTier = 'LOW RISK (0–49)';
  let severity = 'ok';
  let predictedRiskLabel = 'Low Predicted pCMS Risk (~5–10%)';
  if (totalScore >= 100) {
    riskTier = 'HIGH RISK (100–145)';
    severity = 'danger';
    predictedRiskLabel = 'High Predicted pCMS Risk (~66%+ cohort probability)';
  } else if (totalScore >= 50) {
    riskTier = 'INTERMEDIATE RISK (50–99)';
    severity = 'warn';
    predictedRiskLabel = 'Intermediate Predicted pCMS Risk (~25–35%)';
  }

  let dentateWarning = '';
  if (dentateStatus === 'bilateral') {
    dentateWarning =
      'BILATERAL DENTATE / DTC ALERT: Direct effacement or invasion of bilateral dentate nuclei severely compounds risk of dentato-thalamo-cortical pathway disruption (mutism + ataxia).';
  } else if (dentateStatus === 'unilateral') {
    dentateWarning =
      'Unilateral dentate involvement detected: avoid contralateral dentate/SCP retraction during tumor mobilization.';
  }

  return {
    histPts,
    locPts,
    bsInvPts,
    dSagMm: Number(dSag.toFixed(1)),
    dSagPts,
    mcpPts,
    scpPts,
    dentateStatus,
    dentateWarning,
    totalScore,
    riskTier,
    severity,
    predictedRiskLabel
  };
}

export function computePermanentCsfDiversionRisk({
  ageUnder2 = false,
  metastases = false,
  modSevHydro = true,
  transependymalEdema = true,
  highRiskPath = true
}) {
  // Modified Canadian Preoperative Prediction Rule for Hydrocephalus (mCPPRH, 0-10)
  const score =
    (ageUnder2 ? 3 : 0) +
    (metastases ? 3 : 0) +
    (modSevHydro ? 2 : 0) +
    (transependymalEdema ? 1 : 0) +
    (highRiskPath ? 1 : 0);

  let tier = 'LOW RISK (0–2 / 10)';
  let severity = 'ok';
  let strategy =
    'Low risk (< 15%) of permanent post-resection shunt dependence: initiate dexamethasone, proceed with tumor resection + temporary EVD if symptomatic, and attempt early post-op EVD wean.';

  if (score >= 5) {
    tier = 'HIGH RISK (5–10 / 10)';
    severity = 'danger';
    strategy =
      'High risk (~45–75%) of persistent post-resection hydrocephalus: consider pre-resection Endoscopic Third Ventriculostomy (ETV) if obstructive aqueductal dilation + safe prepontine cistern, or structured post-resection shunt/ETV readiness.';
  } else if (score >= 3) {
    tier = 'MODERATE RISK (3–4 / 10)';
    severity = 'warn';
    strategy =
      'Moderate risk (~25–40%) of persistent hydrocephalus: place peri-operative EVD with gradual post-resection clamp trial and serial FOHR / papilledema checks.';
  }

  return { score, tier, severity, strategy };
}

export function renderPosteriorFossaSvg({
  location = 'midline',
  brainstemInvasion = false,
  dSagittalMm = 6.5,
  mcpInvasion = 'none',
  scpInvasion = 'none',
  dentateStatus = 'none',
  totalScore = 0
}) {
  const tumorCx = location === 'midline' ? 185 : 122;
  const tumorCy = 152;
  const bsCompressed = dSagittalMm >= 5.8 || brainstemInvasion;
  const tumorColor = totalScore >= 100 ? '#fb7185' : totalScore >= 50 ? '#f59e0b' : '#38bdf8';

  const scpLeftColor = scpInvasion === 'left' || scpInvasion === 'bilateral' ? '#fb7185' : '#10b981';
  const scpRightColor = scpInvasion === 'right' || scpInvasion === 'bilateral' ? '#fb7185' : '#10b981';
  const mcpLeftColor = mcpInvasion === 'left' || mcpInvasion === 'bilateral' ? '#fb7185' : '#94a3b8';
  const mcpRightColor = mcpInvasion === 'right' || mcpInvasion === 'bilateral' ? '#fb7185' : '#94a3b8';
  const dentateColor = dentateStatus === 'bilateral' ? '#fb7185' : dentateStatus === 'unilateral' ? '#f59e0b' : '#10b981';

  return `
    <svg viewBox="0 0 370 280" role="img" aria-label="Posterior Fossa Axial Corridor and Dentato-Thalamo-Cortical Schematic">
      <!-- Posterior Fossa Skull Contour -->
      <path d="M 55 150 Q 55 46 185 46 Q 315 46 315 150 Q 315 245 185 245 Q 55 245 55 150 Z"
            fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.28" stroke-width="2.5" />

      <!-- Pons / Brainstem Anteriorly -->
      <ellipse cx="185" cy="${bsCompressed ? 86 : 92}" rx="48" ry="${bsCompressed ? 22 : 28}"
               fill="rgba(56, 189, 248, 0.16)" stroke="${brainstemInvasion ? '#fb7185' : '#38bdf8'}" stroke-width="2" />
      <text x="185" y="${bsCompressed ? 88 : 95}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#38bdf8">Pons / Brainstem</text>

      <!-- Middle Cerebellar Peduncles (MCP) -->
      <path d="M 138 96 Q 108 118 96 146" fill="none" stroke="${mcpLeftColor}" stroke-width="7" stroke-linecap="round" opacity="0.7" />
      <path d="M 232 96 Q 262 118 274 146" fill="none" stroke="${mcpRightColor}" stroke-width="7" stroke-linecap="round" opacity="0.7" />
      <text x="84" y="114" text-anchor="end" font-size="9.5" font-weight="700" fill="${mcpLeftColor}">L MCP</text>
      <text x="286" y="114" text-anchor="start" font-size="9.5" font-weight="700" fill="${mcpRightColor}">R MCP</text>

      <!-- Superior Cerebellar Peduncles (SCP) -->
      <line x1="158" y1="110" x2="146" y2="148" stroke="${scpLeftColor}" stroke-width="5.5" stroke-linecap="round" />
      <line x1="212" y1="110" x2="224" y2="148" stroke="${scpRightColor}" stroke-width="5.5" stroke-linecap="round" />
      <text x="148" y="128" text-anchor="end" font-size="9.5" font-weight="700" fill="${scpLeftColor}">L SCP</text>
      <text x="222" y="128" text-anchor="start" font-size="9.5" font-weight="700" fill="${scpRightColor}">R SCP</text>

      <!-- Dentate Nuclei -->
      <circle cx="142" cy="158" r="10" fill="${dentateColor}" fill-opacity="0.32" stroke="${dentateColor}" stroke-width="2" />
      <circle cx="228" cy="158" r="10" fill="${dentateColor}" fill-opacity="0.32" stroke="${dentateColor}" stroke-width="2" />
      <text x="128" y="176" text-anchor="end" font-size="9" font-weight="700" fill="${dentateColor}">Dentate</text>
      <text x="242" y="176" text-anchor="start" font-size="9" font-weight="700" fill="${dentateColor}">Dentate</text>

      <!-- 4th Ventricle + Tumor Mass -->
      <circle cx="${tumorCx}" cy="${tumorCy}" r="34" fill="${tumorColor}" fill-opacity="0.32" stroke="${tumorColor}" stroke-width="2.5" />
      <text x="${tumorCx}" y="${tumorCy + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${tumorColor}">Tumor</text>

      <!-- Vermis posteriorly -->
      <rect x="165" y="196" width="40" height="32" rx="10" fill="rgba(16, 185, 129, 0.18)" stroke="#10b981" stroke-width="1.8" />
      <text x="185" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">Vermis</text>

      <!-- Telovelar Vermis-Sparing Trajectory Arrows -->
      <path d="M 142 252 Q 152 214 162 186" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 3" />
      <path d="M 228 252 Q 218 214 208 186" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 3" />
      <text x="185" y="268" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">Telovelar Vermis-Sparing Corridor (Avoid Splitting Vermis)</text>
    </svg>
  `;
}

export function formatPrintablePassportHtml({
  caseId,
  ageMonths,
  sex,
  weightKg,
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
  telovelarCount,
  telovelarTotal
}) {
  const esc = (v) =>
    String(v ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');

  return `
    <div style="font-family: Georgia, serif; color: #000000;">
      <h1 style="margin:0 0 4pt; font-size:16pt;">OpenPediNeuro — Pediatric Neurosurgery Clinical Passport &amp; OR/Family Care Summary</h1>
      <p style="margin:0 0 8pt; font-size:9pt;">
        <strong>Non-SaMD Educational &amp; Open-Science Summary · Zero-PHI (No Patient Name/DOB/MRN Stored)</strong>
      </p>
      <p style="margin:0 0 8pt; font-size:10pt;">
        <strong>De-Identified Case ID:</strong> ${esc(caseId)} &nbsp;|&nbsp;
        <strong>Age:</strong> ${esc(ageMonths)} mo &nbsp;|&nbsp;
        <strong>Sex:</strong> ${esc(sex)} &nbsp;|&nbsp;
        <strong>Weight:</strong> ${esc(weightKg)} kg &nbsp;|&nbsp;
        <strong>Generated (UTC):</strong> ${esc(new Date().toISOString().slice(0, 19))}Z
      </p>

      <h2 style="margin:8pt 0 4pt; font-size:12pt;">1. Craniosynostosis, Hydrocephalus &amp; Growth Summary</h2>
      <table>
        <thead>
          <tr><th>Metric / Model</th><th>Measured / Score</th><th>Clinical Classification &amp; Action</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Cranial Morphometry (Loveday 2001)</td>
            <td>CI ${esc(cranioMorph.cephalicIndexPct)}% · CVAI ${esc(cranioMorph.cvaiShorterPct)}% · IFA ${esc(cranioMorph.ifaDeg)}°</td>
            <td>${esc(cranioMorph.ciClass)} | ${esc(cranioMorph.cvaiSeverity)}</td>
          </tr>
          <tr>
            <td>FOHR Ventricle Ratio (O'Hayon 1998)</td>
            <td>FOHR ${esc(fohrRes.fohr)} (Evans ${esc(fohrRes.evansIndex)})</td>
            <td>${esc(fohrRes.statusLabel)}</td>
          </tr>
          <tr>
            <td>Kulkarni ETVSS (2009 / 2010)</td>
            <td>${esc(etvRes.totalScore)} / 90 (~${esc(etvRes.successPct)}% 6-mo ETV success)</td>
            <td>${esc(etvRes.tier)} — ${esc(etvRes.cisternMessage)}</td>
          </tr>
          <tr>
            <td>WHO 0–36m OFC Z-Score</td>
            <td>Z = ${esc(ofcRes.zScore)} SD (${esc(ofcRes.percentile)}th pct)</td>
            <td>${esc(ofcRes.status)}</td>
          </tr>
          <tr>
            <td>Emergency Dosing &amp; EBV (${esc(weightKg)} kg)</td>
            <td>EBV ${esc(dosingRes.ebvMl)} mL (10% alert: ${esc(dosingRes.tenPctAlertMl)} mL)</td>
            <td>3% HTS ${esc(dosingRes.htsRange)} · Mannitol ${esc(dosingRes.mannitolRange)} · Levetiracetam ${esc(dosingRes.levetiracetamRange)}</td>
          </tr>
        </tbody>
      </table>

      <h2 style="margin:8pt 0 4pt; font-size:12pt;">2. Spina Bifida, Chiari II, Syrinx &amp; CIC Renal Passport</h2>
      <table>
        <thead>
          <tr><th>Domain</th><th>Value / Level</th><th>Surveillance &amp; Guardrail</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Myotome &amp; Hoffer Ambulation</td>
            <td>${esc(spinaLevel.label)} — ${esc(spinaLevel.hofferClass)}</td>
            <td>Orthotic: ${esc(spinaLevel.orthotic)}</td>
          </tr>
          <tr>
            <td>Sagittal CCJ &amp; Vaquero Index</td>
            <td>CCA ${esc(chiariRes.ccaDeg)}° · Descent ${esc(chiariRes.herniationMm)} mm · VI ${esc(chiariRes.vaqueroIndex)}</td>
            <td>${esc(chiariRes.ccaClass)} | ${esc(chiariRes.vaqueroClass)}</td>
          </tr>
          <tr>
            <td>Tethered-Cord / Shunt Triage</td>
            <td>${esc(tcRes.title)}</td>
            <td>${esc(tcRes.summary)}</td>
          </tr>
          <tr>
            <td>CIC Renal Protection Passport</td>
            <td>Capacity ${esc(cicRes.expectedCapacityMl)} mL · ${esc(cicRes.catheterFr)}</td>
            <td>${esc(cicRes.status)} — ${esc(cicRes.guidance)}</td>
          </tr>
        </tbody>
      </table>

      <h2 style="margin:8pt 0 4pt; font-size:12pt;">3. Posterior Fossa pCMS, CSF Diversion &amp; Family/OR Care Summary</h2>
      <table>
        <thead>
          <tr><th>Predictor / Checklist</th><th>Score / Status</th><th>Surgical &amp; Family Guidance</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Rotterdam pCMS Score (PMID 32072230)</td>
            <td>${esc(pcmsRes.totalScore)} / 145 — ${esc(pcmsRes.riskTier)}</td>
            <td>${esc(pcmsRes.predictedRiskLabel)}. ${esc(pcmsRes.dentateWarning || 'Monitor closely for delayed post-op mutism (24–72h) & involve SLP early.')}</td>
          </tr>
          <tr>
            <td>Permanent CSF Diversion (mCPPRH)</td>
            <td>${esc(csfRes.score)} / 10 — ${esc(csfRes.tier)}</td>
            <td>${esc(csfRes.strategy)}</td>
          </tr>
          <tr>
            <td>Telovelar Vermis-Sparing Checklist</td>
            <td>${esc(telovelarCount)} / ${esc(telovelarTotal)} verified</td>
            <td>Avoid splitting inferior vermis; protect bilateral dentate &amp; SCP; warm irrigation on 4th-ventricle floor.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}
