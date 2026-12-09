# OpenPediNeuro — Pediatric Neurosurgery Morphometry, ETVSS, Spina Bifida & pCMS Co-Pilot

[![Verify & Deploy OpenPediNeuro to GitHub Pages](https://github.com/prazg/open-pedineuro/actions/workflows/pages.yml/badge.svg)](https://github.com/prazg/open-pedineuro/actions/workflows/pages.yml)

**Live PWA:** [https://prazg.github.io/open-pedineuro/](https://prazg.github.io/open-pedineuro/)  
Part of the [**prazg.github.io**](https://prazg.github.io/) Open-Science & Clinical AI Observatory suite (`MIT License © 2026 Dr Prajwal Ghimire`).

OpenPediNeuro is a **zero-build, zero-PHI, offline-first Progressive Web App (PWA)** for pediatric neurosurgery clinics, craniofacial multidisciplinary boards, spina bifida lifespan surveillance, and posterior fossa neuro-oncology planning. It runs **100% locally in the browser** with zero external CDNs, zero analytics, and zero backend servers.

---

## Core Clinical Benches (3 Workspace Tabs)

1. **Tab 1 · Radiation-Free Craniosynostosis Morphometry, ETVSS & Growth Bench (`js/cranioHydro.js`):**
   - **Top-Down Infant Head Photo / Canvas Caliper:** Supports local photo inspection (zero upload) and 3 built-in synthetic phantoms (*Scaphocephaly*, *Right Occipital Positional Plagiocephaly*, *Metopic Trigonocephaly*) computing **Cephalic Index (CI %)**, **Cranial Vault Asymmetry Index (CVAI % ≥ 3.5% threshold)** per Loveday 2001, and **Metopic Interfrontal Angle (IFA °)**.
   - **FOHR Hydrocephalus Index (O'Hayon 1998):** Calculates `FOHR = (a + b) / (2c)` alongside Evans' Index with a dynamic axial ventricle SVG.
   - **Kulkarni ETVSS Calculator (2009 / 2010):** Computes the `0–90` 6-month ETV Success Score from age, etiology, and prior shunt status, plus adjunctive **Choroid Plexus Cauterization (CPC)** evaluation and **prepontine cistern / basilar artery** clearance safety guards.
   - **WHO 0–36 Month Head Circumference Z-Score Curve:** Plots sex-specific WHO `-3 SD` to `+3 SD` bands with serial trajectory tracking.
   - **Weight-Banded Neuro-Emergency Dosing & EBV:** Computes weight-scaled `3% hypertonic saline`, `20% mannitol`, `levetiracetam` loading doses, age-stratified **Estimated Circulating Blood Volume (EBV)**, and the **10% acute blood-loss transfusion alert** for craniofacial surgery.

2. **Tab 2 · Spina Bifida / Myelomeningocele Motor-Level, Chiari II & Syrinx Lifespan (`js/spinaChiari.js`):**
   - **L1–S4 Myotome-to-Hoffer Ambulation Mapper:** Maps lowest functional MRC `≥ 3/5` myotomes (`T12` through `S2–S4`) to **Hoffer Functional Ambulation**, orthotic prescriptions (`HKAFO/RGO`, `KAFO`, `AFO`, `SMO`), and hip/scoliosis orthopedic surveillance.
   - **Sagittal MRI Clivus-Canal Angle & Vaquero Syringomyelia Index Caliper:** Interactive canvas caliper with local sagittal MRI upload and 3 synthetic craniocervical phantoms computing **CCA / CXA (°)** (`< 135°` ventral compression alert), **Peg/Tonsillar Descent (mm)**, and **Vaquero Syringomyelia Index (`> 0.50` tense cavity threshold)**.
   - **Tethered-Cord Deterioration Checklist:** Multi-domain red-flag triage enforcing occult **CSF shunt/ETV malfunction rule-out FIRST** before untethering.
   - **CIC Renal Protection Passport:** Calculates Koff expected bladder capacity, latex-free catheter French sizing, and `DLPP ≥ 40 cmH2O` upper-tract renal warning thresholds.

3. **Tab 3 · Pediatric Posterior Fossa Tumor pCMS & Hydrocephalus Predictor (`js/pfossaMutism.js`):**
   - **Rotterdam Preoperative pCMS Prediction Model (2020):** Calculates the `0–145` point score (*Medulloblastoma, Midline Vermian Origin, Brainstem Invasion, Sagittal Brainstem Compression ≥ 5.8 mm, MCP & SCP Invasion*) plus bilateral dentate nucleus / dentato-thalamo-cortical tract alerts and a live posterior fossa corridor SVG.
   - **Permanent CSF Diversion Predictor (mCPPRH):** Stratifies post-resection persistent hydrocephalus risk (`0–10`) for pre-resection ETV vs EVD planning.
   - **Telovelar Vermis-Sparing OR Checklist & Printable Passport (`#printable-report`):** B&W `@media print` family/OR care summary spanning all 3 clinical benches plus De-Identified Case JSON export.

---

## Verified Peer-Reviewed Literature (5 PMIDs)

1. **PMID 11482615:** Loveday BP, de Chalain TB. *Active counterpositioning or orthotic device to treat positional plagiocephaly?* `J Craniofac Surg`. 2001;12(4):308–315.
2. **PMID 9917541:** O'Hayon BB, Drake JM, Ossip MG, Tuli S, Clarke M. *Frontal and occipital horn ratio: a linear estimate of ventricular size for multiple imaging modalities in pediatric hydrocephalus.* `Pediatr Neurosurg`. 1998;29(5):245–249.
3. **PMID 19446842:** Kulkarni AV, Drake JM, Mallucci CL, Sgouros S, Roth J, Constantini S. *Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus.* `J Pediatr`. 2009;155(2):254–259.
4. **PMID 20887100:** Kulkarni AV, Drake JM, Kestle JRW, Mallucci CL, Sgouros S, Constantini S. *Predicting who will benefit from endoscopic third ventriculostomy compared with shunt insertion in childhood hydrocephalus using the ETV Success Score.* `J Neurosurg Pediatr`. 2010;6(4):310–315.
5. **PMID 32072230:** Dhaenens BAE, Van Veelen MLC, Catsman-Berrevoets CE. *Preoperative prediction of postoperative cerebellar mutism syndrome. Validation of existing MRI models and proposal of the new Rotterdam pCMS prediction model.* `Childs Nerv Syst`. 2020;36(7):1401–1410.

---

## Verification Gate & Local Preview

Run the zero-dependency Python 3.12 verification suite locally:

```bash
python tests/verify_open_pedineuro.py
python -m http.server 8080
```

## Non-SaMD & Zero-PHI Notice

OpenPediNeuro is provided strictly for **medical education, clinical simulation, morphometric teaching, and open scientific research (Non-SaMD)**. It is **not** an FDA/CE-cleared medical device and must not replace clinical judgment or approved diagnostic workstations. All calculations and local image calipers execute strictly in browser memory with zero PHI storage or network transmission.
