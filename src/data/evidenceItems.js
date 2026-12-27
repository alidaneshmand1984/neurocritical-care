// Curated, PubMed-verified neurocritical care evidence cards.
// Every PMID, DOI, publication date, event rate, effect size, and CI below
// was verified directly against NCBI PubMed E-utilities XML abstracts on 2026-12-26.
// Any detail not supported by the accessible abstract is intentionally omitted.

export const VERIFIED_CORPUS_DATE = '2026-12-26';

export const EVIDENCE_ITEMS = [
  {
    id: 'ev-escape-mevo',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ischemic_stroke',
    shortName: 'ESCAPE-MeVO',
    citation: 'Goyal M et al. N Engl J Med. 2025 Apr 10.',
    publicationDate: '2025 Apr 10',
    pmid: '39908448',
    doi: '10.1056/NEJMoa2411668',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39908448/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2411668',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In acute ischemic stroke from a medium-vessel occlusion (predominantly MCA branches) within 12 hours, should we pursue endovascular thrombectomy in addition to usual medical care?',
    quickTake5Min:
      'Neutral primary outcome (mRS 0–1: 41.6% EVT vs 43.1% usual care; aRR 0.95, 95% CI 0.79–1.15) with higher 90-day mortality (13.3% vs 8.4%) and more sICH (5.4% vs 2.2%). Do not routinely extrapolate LVO thrombectomy protocols to medium-vessel occlusions.',
    pico: {
      population:
        '530 adults across 5 countries with acute ischemic stroke due to medium-vessel occlusion (84.7% primary MCA branch occlusions) presenting within 12 hours from last known well with favorable baseline noninvasive brain imaging.',
      intervention: 'Endovascular thrombectomy (EVT) plus usual care (n = 255).',
      comparator: 'Usual medical care alone (n = 275).',
      primaryOutcome: 'Percentage of patients achieving mRS 0 or 1 at 90 days.',
      principalLimitation:
        'Open-label treatment assignment (blinded outcome evaluation); abstract does not provide procedural recanalization rates, exact branch-size breakdown (proximal vs distal M2/M3), or IV thrombolysis rates by arm.',
    },
    primaryResult: {
      headline: 'No benefit in 90-day excellent functional outcome (mRS 0–1)',
      metrics: [
        { label: 'EVT + Usual Care', value: '106 / 255 (41.6%)' },
        { label: 'Usual Care Alone', value: '118 / 274 (43.1%)' },
        { label: 'Adjusted Rate Ratio', value: '0.95 (95% CI, 0.79 to 1.15; P = 0.61)' },
      ],
      note: 'Prespecified primary efficacy endpoint was strictly neutral; concordant with the simultaneous DISTAL trial (NEJM 2025 Apr 10, PMID 39908430; common OR 0.90, 95% CI 0.67–1.22, P = 0.50).',
    },
    secondaryExploratory: [
      '90-day mortality (safety/secondary): 13.3% in the EVT group vs 8.4% in usual care (adjusted HR 1.82; 95% CI, 1.06 to 3.12).',
      'Symptomatic intracranial hemorrhage (safety): 14 / 257 (5.4%) with EVT vs 6 / 272 (2.2%) with usual care.',
    ],
    guidelineComparison: {
      guidelineName: 'AHA/ASA Acute Ischemic Stroke Guidelines (2019 Update & 2026 Guideline, PMID 41582814)',
      guidelineDate: '2019 / Updated Aug 2026',
      guidelineStance:
        'Strong Class I recommendation for EVT applies to proximal large-vessel occlusions (ICA/M1); prior guidance noted uncertain/weak evidence (Class IIb) for selected M2/M3 occlusions.',
      studyResult:
        'Both ESCAPE-MeVO (mRS 0–1: 41.6% vs 43.1%) and DISTAL (cOR 0.90, 95% CI 0.67–1.22) showed no functional benefit of routine EVT for medium/distal vessel occlusions, with a mortality and sICH signal in ESCAPE-MeVO.',
      comparability:
        'Populations differ from classic M1 LVO trials: smaller ischemic territories, lower baseline deficit severity (median NIHSS 6 in DISTAL), and higher technical perforation/hemorrhage risk in smaller-caliber vessels.',
    },
    roundsAction: {
      changesPractice: true,
      summary:
        'Stop treating non-dominant M2/M3 medium-vessel occlusions as default thrombectomy cases; prioritize rapid IV thrombolysis (when eligible) and reserve EVT for carefully selected proximal dominant-division occlusions with severe disabling deficits rather than routine MeVO intervention.',
    },
    externalQuestion:
      'In adults with acute ischemic stroke from medium-vessel occlusion (M2/M3/A2/P2) within 12–24 hours, how do ESCAPE-MeVO and DISTAL change EVT selection criteria for dominant versus non-dominant M2 branches?',
    teachOnRounds: {
      fellowQuestion:
        'A patient arrives 4 hours after onset with an isolated non-dominant M2 occlusion, NIHSS 7, and receives IV tenecteplase. The interventionalist asks whether to proceed immediately to thrombectomy. How do you frame the risk–benefit using ESCAPE-MeVO and DISTAL?',
      attendingAnswer:
        'Both ESCAPE-MeVO and DISTAL failed to show 90-day functional benefit for routine MeVO thrombectomy over best medical care, and ESCAPE-MeVO showed higher 90-day mortality (13.3% vs 8.4%, aHR 1.82) and more sICH (5.4% vs 2.2%). In smaller, more tortuous distal vessels, procedural injury and hemorrhage offset modest incremental reperfusion gains over modern IV thrombolysis.',
    },
  },
  {
    id: 'ev-enrich',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ich',
    shortName: 'ENRICH',
    citation: 'Pradilla G et al. N Engl J Med. 2024 Apr 11.',
    publicationDate: '2024 Apr 11',
    pmid: '38598795',
    doi: '10.1056/NEJMoa2308440',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38598795/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2308440',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'For a patient with a 30–80 mL supratentorial intracerebral hemorrhage presenting within 24 hours, does early minimally invasive hematoma evacuation improve 180-day functional outcome—and does location matter?',
    quickTake5Min:
      'Positive overall primary outcome (uw-mRS 0.458 vs 0.374; diff +0.084, 95% Bayesian CrI 0.005–0.163), driven entirely by lobar ICH (+0.127, CrI 0.035–0.219). Anterior basal ganglia enrollment halted early for futility (-0.013, CrI -0.147–0.116).',
    pico: {
      population:
        '300 adults with acute supratentorial lobar (69.3%) or anterior basal ganglia (30.7%) ICH of 30–80 mL randomized within 24 hours of last known well. After 175 patients, an adaptive enrichment rule halted anterior basal ganglia enrollment.',
      intervention: 'Early minimally invasive parafascicular surgical evacuation plus guideline-based medical management.',
      comparator: 'Guideline-based medical management alone.',
      primaryOutcome: 'Mean utility-weighted modified Rankin Scale (uw-mRS; 0 to 1, higher is better) at 180 days (prespecified superiority threshold: posterior probability ≥0.975).',
      principalLimitation:
        'Industry-funded (Nico) using a specific transsulcal parafascicular system; adaptive enrichment shifted the final cohort to nearly 70% lobar ICH, leaving deep/basal ganglia ICH underpowered and without benefit.',
    },
    primaryResult: {
      headline: 'Superior 180-day uw-mRS with early minimally invasive evacuation (posterior probability 0.981)',
      metrics: [
        { label: 'Surgery Group (180d uw-mRS)', value: '0.458' },
        { label: 'Medical Control (180d uw-mRS)', value: '0.374' },
        { label: 'Mean Difference (95% CrI)', value: '+0.084 (0.005 to 0.163)' },
        { label: '30-Day Mortality (Safety)', value: '9.3% surgery vs 18.0% control' },
      ],
      note: 'Primary endpoint met the prespecified Bayesian superiority threshold (0.981 ≥ 0.975).',
    },
    secondaryExploratory: [
      'Prespecified location strata (adaptive enrichment): Lobar ICH mean difference +0.127 (95% Bayesian CrI, 0.035 to 0.219) vs Anterior basal ganglia ICH mean difference -0.013 (95% Bayesian CrI, -0.147 to 0.116).',
      'Postoperative rebleeding with neurologic deterioration occurred in 5 surgical patients (3.3%).',
    ],
    guidelineComparison: {
      guidelineName: '2022 AHA/ASA Guideline for Spontaneous ICH (PMID 35579034)',
      guidelineDate: 'July 2022',
      guidelineStance:
        'Prior to ENRICH, minimally invasive evacuation for supratentorial ICH >20–30 mL carried a Class 2b recommendation for reducing mortality, with uncertain functional outcome benefit (based largely on MISTIE III).',
      studyResult:
        'ENRICH demonstrated improved 180-day functional outcome (uw-mRS) specifically driven by lobar ICH (30–80 mL) evacuated within 24 hours.',
      comparability:
        'Unlike MISTIE III (which enrolled predominantly deep ICH with longer time-to-evacuation via catheter thrombolysis), ENRICH operated within 24h via direct mechanical evacuation and enriched for lobar hemorrhages.',
    },
    roundsAction: {
      changesPractice: true,
      summary:
        'Obtain early neurosurgical consultation within the first 24 hours for 30–80 mL supratentorial LOBAR ICH if your center has minimally invasive parafascicular capability; do not extrapolate ENRICH to deep basal ganglia or thalamic hemorrhages.',
    },
    externalQuestion:
      'In spontaneous supratentorial lobar ICH (30–80 mL) within 24 hours, which patient and imaging factors (e.g., CTA spot sign, coagulopathy, GCS, CAA suspicion) affect eligibility for minimally invasive evacuation based on ENRICH?',
    teachOnRounds: {
      fellowQuestion:
        'A 64-year-old presents 6 hours after onset with a 50 mL right putaminal ICH. A resident cites ENRICH to push for minimally invasive evacuation. What critical trial design detail corrects this reasoning?',
      attendingAnswer:
        'ENRICH used an adaptive enrichment rule that stopped enrolling anterior basal ganglia hemorrhages after 175 patients because of futility (between-group uw-mRS difference -0.013, 95% CrI -0.147 to 0.116). The positive overall result (+0.084) was driven exclusively by lobar hemorrhages (+0.127).',
    },
  },
  {
    id: 'ev-sahara',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'sah',
    shortName: 'SAHARA',
    citation: 'English SW et al. N Engl J Med. 2025 Mar 13.',
    publicationDate: '2025 Mar 13',
    pmid: '39655786',
    doi: '10.1056/NEJMoa2410962',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39655786/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2410962',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In critically ill adults with aneurysmal subarachnoid hemorrhage and anemia, does mandatory RBC transfusion at hemoglobin ≤10 g/dL reduce 12-month unfavorable neurologic outcome compared with a restrictive ≤8 g/dL trigger?',
    quickTake5Min:
      'Neutral primary outcome: unfavorable 12-month outcome (mRS ≥4) occurred in 33.5% liberal vs 37.7% restrictive (RR 0.88, 95% CI 0.72–1.09; P = 0.22). Do not mandate routine transfusion at Hgb ≤10 g/dL in uncomplicated aSAH.',
    pico: {
      population: '742 critically ill adults across 23 centers with acute aneurysmal SAH and anemia (725 analyzed at 12 months; 97.7% follow-up).',
      intervention: 'Liberal transfusion strategy: mandatory RBC transfusion at hemoglobin ≤10 g/dL.',
      comparator: 'Restrictive transfusion strategy: optional RBC transfusion at hemoglobin ≤8 g/dL.',
      primaryOutcome: 'Unfavorable neurologic outcome at 12 months, defined as mRS ≥4.',
      principalLimitation:
        'The restrictive threshold was ≤8 g/dL (not ≤7 g/dL as in TRAIN/HEMOTION), narrowing hemoglobin separation; the 95% CI (0.72–1.09) cannot exclude a modest clinically relevant benefit in active DCI subgroups.',
    },
    primaryResult: {
      headline: 'No statistically significant reduction in 12-month unfavorable outcome (mRS ≥4)',
      metrics: [
        { label: 'Liberal (≤10 g/dL)', value: '122 / 364 (33.5%)' },
        { label: 'Restrictive (≤8 g/dL)', value: '136 / 361 (37.7%)' },
        { label: 'Risk Ratio (95% CI)', value: '0.88 (0.72 to 1.09; P = 0.22)' },
      ],
      note: 'Absolute difference of -4.2 percentage points was not statistically significant on the prespecified primary analysis.',
    },
    secondaryExploratory: [
      '12-month Functional Independence Measure (FIM): 82.8 ± 54.6 liberal vs 79.8 ± 54.5 restrictive (mean difference 3.01; 95% CI, -5.49 to 11.51).',
      'EQ-5D-5L utility index: 0.5 ± 0.4 in both groups (mean difference 0.02; 95% CI, -0.04 to 0.09); VAS 52.1 vs 50.0 (mean difference 2.08; 95% CI, -3.76 to 7.93).',
      'Adverse event rates were similar between strategies.',
    ],
    guidelineComparison: {
      guidelineName: '2023 AHA/ASA aSAH Guideline (PMID 37212182) vs TRAIN Trial (JAMA Nov 2024, PMID 39382241)',
      guidelineDate: 'Jul 2023 / Nov 2024',
      guidelineStance:
        'The 2023 AHA/ASA aSAH guideline noted optimal Hgb targets remained uncertain. Meanwhile, TRAIN (mixed TBI/aSAH/ICH, trigger <9 vs <7 g/dL) reported a 10.0% absolute reduction in unfavorable GOSE at 180 days (aRR 0.86, P = 0.002).',
      studyResult:
        'SAHARA (aSAH-only, ≤10 vs ≤8 g/dL) showed no significant reduction in 12-month mRS ≥4 (RR 0.88, P = 0.22).',
      comparability:
        'Critical comparator difference: SAHARA tested ≤10 vs ≤8 g/dL (not allowing Hgb to drift to 7 g/dL), whereas TRAIN compared <9 vs <7 g/dL. Together they argue against letting aSAH Hgb fall below 8 g/dL, without proving routine transfusion at 9–10 g/dL.',
    },
    roundsAction: {
      changesPractice: false,
      summary:
        'SAHARA does not justify mandating transfusion at Hgb ≤10 g/dL in all aSAH patients; a pragmatic floor around 8–9 g/dL (avoiding Hgb <7–8 g/dL per TRAIN and individualizing upward during active refractory DCI) remains well supported.',
    },
    externalQuestion:
      'How should an attending reconcile SAHARA (≤10 vs ≤8 g/dL, neutral), HEMOTION (≤10 vs ≤7 g/dL, neutral), and TRAIN (<9 vs <7 g/dL, positive) when setting hemoglobin triggers in aneurysmal SAH with symptomatic delayed cerebral ischemia?',
    teachOnRounds: {
      fellowQuestion:
        'Your aSAH patient on day 6 has Hgb 8.6 g/dL and no new focal deficits. A fellow asks whether TRAIN means we must transfuse to >9 g/dL immediately, or whether SAHARA says we can wait. How do you reconcile both trials?',
      attendingAnswer:
        'Compare the control arms: TRAIN compared <9 against <7 g/dL (where restrictive patients dropped into the 7s and had more cerebral ischemia, 13.5% vs 8.8%), whereas SAHARA compared ≤10 against ≤8 g/dL and found no significant benefit at 12 months. So avoiding Hgb <8 g/dL is reasonable, while automatically transfusing stable patients at 8.6–9.9 g/dL is not mandated by SAHARA.',
    },
  },
  {
    id: 'ev-train',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'tbi',
    shortName: 'TRAIN',
    citation: 'Taccone FS et al. JAMA. 2024 Nov 19.',
    publicationDate: '2024 Nov 19',
    pmid: '39382241',
    doi: '10.1001/jama.2024.20424',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39382241/',
    doiUrl: 'https://doi.org/10.1001/jama.2024.20424',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In critically ill patients with acute brain injury (TBI, aSAH, or ICH) and hemoglobin <9 g/dL, does transfusing at <9 g/dL improve 180-day neurologic outcome compared with waiting until <7 g/dL?',
    quickTake5Min:
      'Positive primary outcome: unfavorable 180d GOSE (1–5) was 62.6% liberal (<9 g/dL) vs 72.6% restrictive (<7 g/dL) — ARD -10.0% (95% CI -16.5% to -3.6%, P = 0.002), with fewer cerebral ischemic events (8.8% vs 13.5%). Contrast with neutral HEMOTION in TBI alone.',
    pico: {
      population:
        '850 adults across 72 ICUs in 22 countries with TBI, aSAH, or ICH, Hgb <9 g/dL within 10 days of injury, and expected ICU stay ≥72h (806 analyzed for primary outcome).',
      intervention: 'Liberal RBC transfusion triggered at Hgb <9 g/dL for 28 days (median 2 units [IQR 1–3]).',
      comparator: 'Restrictive RBC transfusion triggered at Hgb <7 g/dL for 28 days (median 0 units [IQR 0–1]).',
      primaryOutcome: 'Unfavorable neurologic outcome (GOSE 1–5) at 180 days.',
      principalLimitation:
        'Open-label pragmatic trial with a heterogeneous acute brain injury cohort (TBI + aSAH + ICH) and small median transfusion separation (1.0 unit mean difference); contrasts with the neutral HEMOTION TBI-only trial (NEJM Aug 2024).',
    },
    primaryResult: {
      headline: '10.0% absolute reduction in unfavorable 180-day neurologic outcome (GOSE 1–5)',
      metrics: [
        { label: 'Liberal (<9 g/dL)', value: '246 / 393 (62.6%)' },
        { label: 'Restrictive (<7 g/dL)', value: '300 / 413 (72.6%)' },
        { label: 'Absolute Risk Difference', value: '-10.0% (95% CI, -16.5% to -3.6%)' },
        { label: 'Adjusted Relative Risk', value: '0.86 (95% CI, 0.79 to 0.94; P = 0.002)' },
      ],
      note: 'Effect was reported as consistent across prespecified subgroups in the abstract.',
    },
    secondaryExploratory: [
      'Cerebral ischemic events after randomization (prespecified SAE): 35 / 397 (8.8%) liberal vs 57 / 423 (13.5%) restrictive (RR 0.65; 95% CI, 0.44 to 0.97).',
      'Blood utilization: absolute mean difference of 1.0 unit (95% CI, 0.87 to 1.12 units) between strategies.',
    ],
    guidelineComparison: {
      guidelineName: 'HEMOTION Trial (NEJM Aug 2024, PMID 38869931) & General ICU Restrictive Triggers',
      guidelineDate: 'Aug 2024',
      guidelineStance:
        'General ICU guidelines favor Hgb <7 g/dL; HEMOTION (TBI-only, ≤10 vs ≤7 g/dL, sliding dichotomy GOSE) was neutral (68.4% vs 73.5%, adj ARD 5.4 pp, 95% CI -2.9 to 13.7) with higher ARDS in the liberal arm (3.3% vs 0.8%).',
      studyResult:
        'TRAIN (<9 vs <7 g/dL across TBI/aSAH/ICH) showed significantly better 180-day GOSE (62.6% vs 72.6%, P = 0.002) and fewer cerebral ischemic events.',
      comparability:
        'Different outcome definitions (fixed GOSE 1–5 in TRAIN vs prognostic sliding dichotomy in HEMOTION), different liberal ceilings (9 vs 10 g/dL — lowering transfusion-related pulmonary harm in TRAIN), and broader ABI mix.',
    },
    roundsAction: {
      changesPractice: true,
      summary:
        'Stop defaulting automatically to a general-ICU Hgb <7 g/dL trigger in severe acute brain injury during the peak secondary-injury window; targeting Hgb ≥8–9 g/dL (rather than pushing to >10 g/dL where ARDS rose in HEMOTION) offers the best signal-to-harm balance.',
    },
    externalQuestion:
      'In severe TBI and acute brain injury, what accounts for the divergent primary outcomes of TRAIN (JAMA 2024, Hgb <9 vs <7 g/dL) and HEMOTION (NEJM 2024, Hgb ≤10 vs ≤7 g/dL), and what hemoglobin threshold should be used during elevated ICP or low PbtO2?',
    teachOnRounds: {
      fellowQuestion:
        'Why might a <9 g/dL target in TRAIN have outperformed a ≤10 g/dL target in HEMOTION on clinical outcomes and pulmonary complications?',
      attendingAnswer:
        'In HEMOTION, pushing Hgb above 10 g/dL (median ICU Hgb 10.8 g/dL) exposed patients to greater transfusion volume and quadrupled ARDS (3.3% vs 0.8%), whereas TRAIN required a mean difference of only 1.0 unit to keep Hgb ≥9 g/dL and still reduced cerebral ischemic events (8.8% vs 13.5%). Outcomes also differed (fixed GOSE 1–5 vs sliding dichotomy).',
    },
  },
  {
    id: 'ev-andexanet',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ich',
    shortName: 'ANNEXA-I',
    citation: 'Connolly SJ et al. N Engl J Med. 2024 May 16.',
    publicationDate: '2024 May 16',
    pmid: '38749032',
    doi: '10.1056/NEJMoa2313040',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38749032/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2313040',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In factor Xa inhibitor-associated acute ICH presenting within 15 hours of last dose, does andexanet alfa improve clinical outcomes compared with usual care (predominantly 4-factor PCC)?',
    quickTake5Min:
      'Higher 12-hour hemostatic efficacy (67.0% vs 53.1%; adj diff +13.4 pp, P = 0.003), BUT thrombotic events nearly doubled (10.3% vs 5.6%, P = 0.048), ischemic stroke rose (6.5% vs 1.5%), and 30-day mRS and mortality did not differ.',
    pico: {
      population:
        '530 patients with acute ICH who had taken a factor Xa inhibitor within 15 hours (efficacy interim analysis n = 452; safety analysis n = 530; AF was most common indication).',
      intervention: 'Andexanet alfa (n = 263).',
      comparator: 'Usual care (n = 267; 85.5% received prothrombin complex concentrate).',
      primaryOutcome:
        'Composite hemostatic efficacy at 12h: hematoma expansion ≤35%, NIHSS increase <7 points, and no rescue therapy between 3h and 12h.',
      principalLimitation:
        'Surrogate radiographic/early clinical primary endpoint rather than 90-day functional outcome; stopped at interim analysis for hemostatic efficacy, leaving functional outcomes underpowered while revealing an ischemic stroke hazard.',
    },
    primaryResult: {
      headline: 'Better 12-hour hemostatic efficacy, offset by increased thrombosis and no 30-day clinical gain',
      metrics: [
        { label: 'Andexanet Hemostatic Efficacy', value: '150 / 224 (67.0%)' },
        { label: 'Usual Care (85.5% PCC)', value: '121 / 228 (53.1%)' },
        { label: 'Adjusted Difference', value: '+13.4 percentage points (95% CI, 4.6 to 22.2; P = 0.003)' },
        { label: 'Anti-Xa Nadir Reduction (1–2h)', value: '94.5% vs 26.9% (P < 0.001)' },
      ],
      note: 'Trial met its prespecified surrogate hemostatic efficacy endpoint at interim analysis.',
    },
    secondaryExploratory: [
      'Thrombotic events (safety): 27 / 263 (10.3%) with andexanet vs 15 / 267 (5.6%) with usual care (difference +4.6 pp; 95% CI, 0.1 to 9.2; P = 0.048).',
      'Ischemic stroke: 17 patients (6.5%) with andexanet vs 4 patients (1.5%) with usual care.',
      'No appreciable differences between groups in 30-day mRS score or 30-day mortality.',
    ],
    guidelineComparison: {
      guidelineName: '2022 AHA/ASA ICH Guideline (PMID 35579034)',
      guidelineDate: 'July 2022',
      guidelineStance:
        'Suggested andexanet alfa as reasonable to reverse direct factor Xa inhibitors (Class 2a) with 4F-PCC as an alternative (Class 2b) prior to randomized comparative data.',
      studyResult:
        'ANNEXA-I confirmed superior 12-hour hematoma-expansion control over PCC-based usual care, but demonstrated a 4.6% absolute excess in thrombotic events (especially ischemic stroke: 6.5% vs 1.5%) without a 30-day mRS or survival benefit.',
      comparability:
        'Directly tests the guideline comparison (andexanet vs 4F-PCC usual care), highlighting that surrogate expansion control does not automatically translate into net clinical benefit when prothrombotic risk is high.',
    },
    roundsAction: {
      changesPractice: true,
      summary:
        'Do not treat andexanet alfa as an unconditional upgrade over 4F-PCC: reserve it for early high-expansion-risk ICH (recent factor Xa dose, moderate-to-large/expanding hematoma, low baseline arterial thrombotic risk), and initiate early VTE prophylaxis once imaging stabilizes.',
    },
    externalQuestion:
      'In factor Xa inhibitor-associated ICH, how should clinicians weigh andexanet alfa versus 4-factor PCC given ANNEXA-I (improved 12-hour hemostatic efficacy vs 6.5% ischemic stroke rate and neutral 30-day mRS)?',
    teachOnRounds: {
      fellowQuestion:
        'A patient on apixaban for AF and a recent coronary stent presents 3 hours after onset of a 12 mL thalamic ICH. Why does ANNEXA-I argue for caution before automatically ordering andexanet alfa?',
      attendingAnswer:
        'While andexanet improved 12h hemostatic efficacy by 13.4 percentage points over usual care (85.5% PCC), it increased thrombotic events (10.3% vs 5.6%, P = 0.048) including a fourfold jump in ischemic stroke (6.5% vs 1.5%), with no 30-day mRS or mortality advantage—likely via tissue factor pathway inhibitor (TFPI) sequestration.',
    },
  },
  {
    id: 'ev-switch',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ich',
    shortName: 'SWITCH',
    citation: 'Beck J et al. Lancet. 2024 Jun 01.',
    publicationDate: '2024 Jun 01',
    pmid: '38761811',
    doi: '10.1016/S0140-6736(24)00702-5',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38761811/',
    doiUrl: 'https://doi.org/10.1016/S0140-6736(24)00702-5',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In severe deep supratentorial ICH (basal ganglia or thalamus, median 57 mL), does decompressive craniectomy without clot evacuation reduce severe disability or death (mRS 5–6) at 6 months?',
    quickTake5Min:
      'Borderline non-significant primary ITT result after early funding termination: mRS 5–6 at 180d was 44% DC vs 58% BMT (aRR 0.77, 95% CI 0.59–1.01; P = 0.057). Survival in both arms carried high rates of severe disability (mRS 4).',
    pico: {
      population:
        '197 consenting adults (aged 18–75, median age 61, median hematoma volume 57 mL [IQR 44–74]) across 42 European centers with severe basal ganglia or thalamic ICH.',
      intervention: 'Decompressive craniectomy plus best medical treatment (n = 96).',
      comparator: 'Best medical treatment alone (n = 101).',
      primaryOutcome: 'Severe disability or death (mRS 5–6) at 180 days in the intention-to-treat population.',
      principalLimitation:
        'Stopped early due to lack of funding (201 randomized of planned sample), leaving the primary ITT result underpowered (P = 0.057); applies strictly to deep ICH and not lobar ICH.',
    },
    primaryResult: {
      headline: 'Weak/borderline signal toward lower mRS 5–6 (stopped early; P = 0.057)',
      metrics: [
        { label: 'Decompressive Craniectomy + BMT', value: '42 / 95 (44%)' },
        { label: 'Best Medical Treatment Alone', value: '55 (58%)' },
        { label: 'Adjusted Risk Ratio', value: '0.77 (95% CI, 0.59 to 1.01; P = 0.057)' },
        { label: 'Adjusted Risk Difference', value: '-13% (95% CI, -26% to 0%)' },
      ],
      note: 'ITT denominator for DC was 95 (42/95 = 44%); BMT had 55 events (58% of analyzed BMT participants). Primary endpoint did not cross P < 0.05.',
    },
    secondaryExploratory: [
      'Per-protocol analysis: mRS 5–6 in 36 / 77 (47%) DC vs 44 / 73 (60%) BMT (aRR 0.76, 95% CI 0.58–1.00; aRD -15%, 95% CI -28% to 0%).',
      'Severe adverse events: 42 / 103 (41%) DC vs 41 / 94 (44%) BMT.',
      'Crucial clinical caveat from authors: survival in BOTH groups was associated with severe disability.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'SWITCH does not establish decompressive craniectomy as standard care for deep ICH because the primary endpoint missed statistical significance after early stopping and most salvaged survivors remain severely dependent (mRS 4); use it strictly for goals-of-care-aligned lifesaving decompression.',
    },
    externalQuestion:
      'In severe deep basal ganglia or thalamic ICH (>40–50 mL) with impending herniation, how should clinicians counsel families using SWITCH trial 180-day mRS distributions (including mRS 4 survival rates)?',
    teachOnRounds: {
      fellowQuestion:
        'A family asks whether decompressive craniectomy for a 60 mL left basal ganglia hemorrhage will let their 58-year-old father walk independently again. How do you counsel them accurately from SWITCH?',
      attendingAnswer:
        'SWITCH dichotomized outcome at mRS 5–6 (bedbound/dead) vs 0–4—meaning an mRS of 4 (unable to walk or attend bodily needs without assistance) counted as a "favorable" endpoint. Even with a borderline 13% shift out of mRS 5–6 (P = 0.057), survival remains heavily weighted toward severe disability.',
    },
  },
  {
    id: 'ev-oxytc',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'tbi',
    shortName: 'OXY-TC',
    citation: 'Payen JF et al. Lancet Neurol. 2023 Nov.',
    publicationDate: '2023 Nov',
    pmid: '37863590',
    doi: '10.1016/S1474-4422(23)00290-9',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/37863590/',
    doiUrl: 'https://doi.org/10.1016/S1474-4422(23)00290-9',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In severe non-penetrating TBI, does routine combined ICP + brain tissue oxygen (PbtO2) monitoring reduce poor 6-month neurologic outcome compared with ICP monitoring alone?',
    quickTake5Min:
      'Strictly neutral primary outcome (GOSE 1–4 at 6m: 52% ICP+PbtO2 vs 51% ICP alone; OR 1.0, 95% CI 0.6–1.7; P = 0.95) with significantly more catheter dysfunction (8% vs 1%) and catheter-related ICH (4% vs 0%).',
    pico: {
      population:
        '318 adults (aged 18–75) across 25 French tertiary centers with severe non-penetrating TBI randomized within 16 hours of injury (mITT analysis n = 291 after 27 protocol violations).',
      intervention: 'Combined ICP + PbtO2-guided therapy (n = 147 analyzed).',
      comparator: 'ICP-only guided therapy (n = 144 analyzed).',
      primaryOutcome: 'Proportion of patients with poor neurologic outcome (GOSE 1–4) at 6 months.',
      principalLimitation:
        '27 protocol violations excluded from mITT, relatively high catheter failure rate (8%), and potential dilution from enrolling patients without baseline intracranial hypertension (awaiting BOOST-3 and BONANZA for definitive resolution).',
    },
    primaryResult: {
      headline: 'No reduction in poor 6-month neurologic outcome (GOSE 1–4)',
      metrics: [
        { label: 'ICP + PbtO2 Group', value: '52% (95% CI, 43% to 60%)' },
        { label: 'ICP Only Group', value: '51% (95% CI, 43% to 60%)' },
        { label: 'Odds Ratio', value: '1.0 (95% CI, 0.6 to 1.7; P = 0.95)' },
      ],
      note: '12-month mortality was also virtually identical (34 deaths vs 33 deaths).',
    },
    secondaryExploratory: [
      'Catheter dysfunction: 12 / 147 (8%) in ICP + PbtO2 vs 2 / 144 (1%) in ICP alone (P = 0.011).',
      'Catheter-related intracerebral hematoma: 6 (4%) in ICP + PbtO2 vs 0 (0%) in ICP alone (P = 0.030).',
      'Authors highlight that targeted monitoring in high-admission-ICP subgroups remains an open hypothesis (BOOST-3 / BONANZA).',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'OXY-TC does not support universal PbtO2 bolt placement in all severe TBI patients (given neutral GOSE and a 4% catheter-hemorrhage rate); if your institution uses PbtO2, focus it on high-risk patients with refractory ICP or complex CPP/FiO2 titration while awaiting BOOST-3.',
    },
    externalQuestion:
      'How do OXY-TC (Lancet Neurol 2023) and BOOST-2 inform patient selection for PbtO2 monitoring in severe TBI while BOOST-3 and BONANZA results are pending?',
    teachOnRounds: {
      fellowQuestion:
        'Before placing a dual-lumen ICP/PbtO2 bolt in a severe TBI patient with normal initial ICP, what procedural safety numbers from OXY-TC should factor into your risk–benefit assessment?',
      attendingAnswer:
        'In OXY-TC, adding a PbtO2 catheter yielded no 6-month GOSE improvement (52% vs 51%, OR 1.0) while increasing catheter dysfunction (8% vs 1%, P = 0.011) and catheter-related intracerebral hematoma (4% vs 0%, P = 0.030). Multimodal monitoring must be coupled to disciplined placement and clear actionable triggers.',
    },
  },
  {
    id: 'ev-aan-dnc',
    category: 'new_evidence',
    studyDesign: 'Practice Guideline',
    topicId: 'brain_death',
    shortName: '2023 AAN BD/DNC Guideline',
    citation: 'Greer DM et al. Neurology. 2023 Dec 12.',
    publicationDate: '2023 Dec 12',
    pmid: '37821233',
    doi: '10.1212/WNL.0000000000207740',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/37821233/',
    doiUrl: 'https://doi.org/10.1212/WNL.0000000000207740',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'What changed in the unified 2023 AAN/AAP/CNS/SCCM Brain Death / Death by Neurologic Criteria consensus guideline for complex ICU contexts such as ECMO, TTM, and primary infratentorial injury?',
    quickTake5Min:
      'Replaces both the 2010 adult AAN and 2011 pediatric guidelines with 85 unified consensus recommendations explicitly addressing ECMO, targeted temperature management, and primary infratentorial injury.',
    pico: {
      population: 'Infants, children, and adults undergoing evaluation for brain death / death by neurologic criteria (BD/DNC).',
      intervention: 'Standardized 7-domain clinical, apnea, and ancillary evaluation framework (85 modified-Delphi consensus recommendations).',
      comparator: 'Fragmented 2010 adult AAN and 2011 pediatric AAP/CNS/SCCM guidelines.',
      primaryOutcome: 'Diagnostic certainty and zero false-positive BD/DNC determinations across all ages and ICU support modalities.',
      principalLimitation:
        'Due to the inherent lack of randomized trials in BD/DNC determination, recommendations rely on an evidence-informed formal consensus (modified Delphi) process; verify exact local institutional policy alignment.',
    },
    primaryResult: {
      headline: '85 unified consensus recommendations across 7 clinical domains (adult + pediatric)',
      metrics: [
        { label: 'Scope', value: 'Single unified adult & pediatric guideline' },
        { label: 'Methodology', value: 'Evidence-informed modified Delphi (2017 AAN manual)' },
        { label: 'Key Special Contexts Added', value: 'ECMO, TTM, primary infratentorial injury' },
      ],
      note: 'Covers: (1) general principles, (2) examiner qualifications, (3) prerequisites, (4) neurologic exam, (5) apnea test, (6) ancillary testing, and (7) special considerations. Consult full text for exact numerical thresholds (e.g., BP, temp, drug washout, ancillary criteria) before bedside execution.',
    },
    secondaryExploratory: [
      'Explicitly highlights primary infratentorial brain injury (where brainstem reflexes may be lost despite preserved supratentorial perfusion/function) as a special-consideration scenario requiring strict adherence to guideline prerequisites/ancillary pathways.',
      'Addresses apnea testing and prerequisite stabilization on VA/VV-ECMO and after targeted temperature management.',
    ],
    roundsAction: {
      changesPractice: true,
      summary:
        'Audit your hospital BD/DNC policy against the 2023 AAN/AAP/CNS/SCCM consensus guideline—especially for primary posterior fossa lesions, post-TTM waiting periods, and ECMO sweep-gas apnea testing—and confirm institutional checklists match.',
    },
    externalQuestion:
      'Under the 2023 AAN/AAP/CNS/SCCM BD/DNC Consensus Guideline, what are the exact prerequisites, minimum blood pressure/temperature thresholds, primary infratentorial injury rules, and VA-ECMO apnea test protocols?',
    teachOnRounds: {
      fellowQuestion:
        'A patient with a massive cerebellar hemorrhage and brainstem compression has absent brainstem reflexes and no motor response, yet supratentorial structures have minimal edema on CT. Why does the 2023 BD/DNC guideline flag primary infratentorial injury as a critical pitfall?',
      attendingAnswer:
        'In isolated primary infratentorial injury, clinical brainstem areflexia can occur while the cerebral hemispheres remain perfused and potentially functional ("whole-brain" death criterion not met). The 2023 guideline explicitly singles out primary infratentorial injury as a special consideration where clinical exam alone can risk false-positive determination unless supratentorial devastation/ancillary criteria are rigorously satisfied per full guideline protocol.',
    },
  },
  {
    id: 'ev-ean-gbs',
    category: 'new_evidence',
    studyDesign: 'Practice Guideline',
    topicId: 'neuromuscular',
    shortName: '2023 EAN/PNS GBS Guideline',
    citation: 'van Doorn PA et al. Eur J Neurol. 2023 Dec.',
    publicationDate: '2023 Dec',
    pmid: '37814552',
    doi: '10.1111/ene.16073',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/37814552/',
    doiUrl: 'https://doi.org/10.1111/ene.16073',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In a severe Guillain-Barré syndrome patient failing to improve after initial IVIg, should we give a second course of IVIg, switch immediately to plasma exchange, or add corticosteroids?',
    quickTake5Min:
      'GRADE guideline recommends AGAINST a second IVIg course in poor-prognosis GBS, AGAINST PLEX followed immediately by IVIg, and AGAINST oral/IV corticosteroids. Use mEGRIS to stratify ventilation risk.',
    pico: {
      population: 'Patients with suspected or confirmed Guillain-Barré syndrome across diagnostic, ICU triage, treatment, and prognostic stages.',
      intervention: '14 GRADE PICO frameworks: IVIg (0.4 g/kg × 5d within 2w [GPP 2–4w]) or PLEX (12–15 L over 4–5 exchanges in 1–2w within 4w) for patients unable to walk unaided; mEGRIS/mEGOS risk stratification.',
      comparator: 'Second IVIg course, sequential PLEX→IVIg, corticosteroids, routine broad anti-ganglioside panels.',
      primaryOutcome: 'Disability recovery, avoidance of futile/harmful immunotherapy escalation, and accurate ICU triage.',
      principalLimitation:
        'Several diagnostic and ICU triage items remain Good Practice Points (GPPs) rather than high-certainty RCT recommendations; does not replace individualized assessment in treatment-related fluctuations (TRFs) vs A-CIDP.',
    },
    primaryResult: {
      headline: 'Strong GRADE recommendations against second IVIg course in poor prognosis and against steroids',
      metrics: [
        { label: 'First-Line Options', value: 'IVIg 0.4 g/kg × 5d OR PLEX 12–15 L (4–5 sessions)' },
        { label: 'Second IVIg (Poor Prognosis)', value: 'Recommended AGAINST' },
        { label: 'PLEX → Immediate IVIg / Steroids', value: 'Recommended AGAINST (weak against IV steroids)' },
        { label: 'Prognostic / ICU Scores', value: 'Use mEGRIS (ventilation) & mEGOS (outcome)' },
      ],
      note: 'Also flags: reconsider diagnosis as A-CIDP if progression continues >8 weeks from onset (~5% of initially diagnosed GBS); reserve anti-GQ1b for suspected Miller Fisher syndrome and nodal-paranodal antibodies for autoimmune nodopathy.',
    },
    secondaryExploratory: [
      'Weakly recommends gabapentinoids, tricyclic antidepressants, or carbamazepine for neuropathic pain in GBS.',
      'Does not recommend routine broad anti-ganglioside antibody testing in typical motor-sensory GBS.',
    ],
    roundsAction: {
      changesPractice: true,
      summary:
        'Resist the ICU reflex to stack a second course of IVIg (or PLEX immediately followed by IVIg) simply because a severely weak GBS patient has not yet turned around—instead calculate mEGRIS early for airway triage and verify you are not missing a treatment-related fluctuation or A-CIDP.',
    },
    externalQuestion:
      'Per the 2023 EAN/PNS Guillain-Barré syndrome guideline, how do we distinguish a treatment-related fluctuation (where repeat IVIg may still be considered) from poor prognosis without fluctuation (where a second IVIg course is recommended against)?',
    teachOnRounds: {
      fellowQuestion:
        'Day 9 of severe AIDP: the patient finished IVIg 4 days ago, remains intubated with MRC sum score 12, and the team asks for a second 5-day IVIg course. What does the 2023 EAN/PNS guideline advise?',
      attendingAnswer:
        'The 2023 EAN/PNS guideline recommends AGAINST a second IVIg course in GBS patients with poor prognosis (informed by SID-GBS showing no benefit and higher thromboembolic/adverse events). Distinguish persistent nadir from a true treatment-related fluctuation (initial improvement/stabilization followed by secondary worsening) or progression past 8 weeks (A-CIDP, ~5%).',
    },
  },
  {
    id: 'ev-esett',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'status_epilepticus',
    shortName: 'ESETT',
    citation: 'Kapur J et al. N Engl J Med. 2019 Nov 28.',
    publicationDate: '2019 Nov 28',
    pmid: '31774955',
    doi: '10.1056/NEJMoa1905795',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/31774955/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa1905795',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In benzodiazepine-refractory convulsive status epilepticus, is levetiracetam, fosphenytoin, or valproate superior as second-line IV therapy?',
    quickTake5Min:
      'Foundational equivalence: seizure cessation + improved alertness at 60 min occurred in 47% levetiracetam, 45% fosphenytoin, and 46% valproate (stopped for futility of superiority/inferiority). Choose based on comorbidity, hemodynamics, and full weight-based dosing.',
    pico: {
      population: '384 children and adults (400 randomizations including 16 reenrollments) with benzodiazepine-refractory convulsive status epilepticus; 10% were later adjudicated as psychogenic non-epileptic seizures.',
      intervention: 'Blinded IV levetiracetam (n = 145), fosphenytoin (n = 118), or valproate (n = 121) using response-adaptive randomization.',
      comparator: 'Three-way head-to-head comparison.',
      primaryOutcome: 'Absence of clinically evident seizures AND improvement in level of consciousness at 60 minutes without additional antiseizure medication.',
      principalLimitation:
        'Stopped at planned interim analysis for futility of finding superiority/inferiority; 10% enrolled patients had psychogenic seizures; does not directly compare lacosamide or brivaracetam.',
    },
    primaryResult: {
      headline: 'Equivalent ~45–47% 60-minute cessation across all three agents',
      metrics: [
        { label: 'Levetiracetam', value: '68 / 145 (47%; 95% CrI, 39% to 55%)' },
        { label: 'Fosphenytoin', value: '53 / 118 (45%; 95% CrI, 36% to 54%)' },
        { label: 'Valproate', value: '56 / 121 (46%; 95% CrI, 38% to 55%)' },
        { label: 'Posterior Prob. Most Effective', value: 'LEV 0.41 | VPA 0.35 | fPHT 0.24' },
      ],
      note: 'All three agents remain equally valid first-choice second-line drugs when adequately dosed.',
    },
    secondaryExploratory: [
      'Numerically more hypotension and endotracheal intubation with fosphenytoin, and numerically more deaths with levetiracetam, though none reached statistical significance.',
      'Half of patients failed second-line monotherapy — prepare third-line anesthetic infusion early rather than delaying for sequential half-dosed ASMs.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational benchmark: ensure rapid, full weight-based loading of whichever agent best fits the patient (avoid fosphenytoin in shock/conduction disease, avoid valproate in liver failure/pregnancy/mitochondrial disease) and anticipate refractory SE in >50%.',
    },
    externalQuestion:
      'Following ESETT, what are the weight-based loading doses and max caps for levetiracetam, fosphenytoin, and valproate in established status epilepticus, and when is IV lacosamide an acceptable alternative?',
    teachOnRounds: {
      fellowQuestion:
        'Why did ESETT still show >50% treatment failure at 60 minutes despite rapid randomized second-line therapy, and what operational error in real-world EDs/ICUs makes that rate even worse?',
      attendingAnswer:
        'Even with full ESETT doses, ~53–55% fail to achieve both seizure cessation and improved consciousness by 60 minutes (plus 10% were PNES). Real-world outcomes worsen primarily due to underdosing first-line benzodiazepines and delaying full weight-based second-line loads (e.g., giving 1 g levetiracetam instead of 60 mg/kg up to 4.5 g).',
    },
  },
  {
    id: 'ev-telstar',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'cardiac_arrest',
    shortName: 'TELSTAR',
    citation: 'Ruijter BJ et al. N Engl J Med. 2022 Feb 24.',
    publicationDate: '2022 Feb 24',
    pmid: '35196426',
    doi: '10.1056/NEJMoa2115998',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/35196426/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2115998',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In comatose cardiac arrest survivors with rhythmic or periodic EEG patterns (GPDs, myoclonic status patterns), does aggressive 48-hour antiseizure suppression improve 3-month neurologic outcome?',
    quickTake5Min:
      'Foundational negative trial: poor 3-month outcome (CPC 3–5) was 90% with aggressive EEG suppression vs 92% standard care (diff 2 pp, 95% CI -7 to 11; P = 0.68), despite 56% vs 2% complete 48h EEG suppression.',
    pico: {
      population:
        '172 comatose cardiac arrest survivors with rhythmic or periodic EEG patterns on cEEG (median onset 35h post-arrest; 62% had myoclonus).',
      intervention: 'Stepwise antiseizure medications + anesthetics targeting ≥48h complete suppression of rhythmic/periodic EEG activity plus standard care (n = 88).',
      comparator: 'Standard care alone including TTM (n = 84).',
      primaryOutcome: 'Poor neurologic outcome (CPC 3–5: severe disability, coma, or death) at 3 months.',
      principalLimitation:
        'Open-label design; cohort heavily dominated by generalized periodic discharges (GPDs) on suppressed background—generalizability to rare patients with continuous reactive background and unequivocal focal electrographic seizures is limited.',
    },
    primaryResult: {
      headline: 'No improvement in 3-month neurologic outcome despite 56% EEG suppression',
      metrics: [
        { label: 'Antiseizure Suppression Group', value: '79 / 88 (90% poor CPC)' },
        { label: 'Standard Care Alone', value: '77 / 84 (92% poor CPC)' },
        { label: 'Absolute Difference', value: '2 percentage points (95% CI, -7 to 11; P = 0.68)' },
        { label: '3-Month Mortality', value: '80% vs 82%' },
      ],
      note: '48-hour complete suppression was achieved in 56% vs 2%, proving EEG cosmetics did not reverse anoxic neuronal death.',
    },
    secondaryExploratory: [
      'Mean ICU length of stay and mean duration of mechanical ventilation were slightly longer in the antiseizure-treatment group.',
      '62% of patients with available data had myoclonus—reinforcing that generalized periodic discharges post-arrest are usually a marker of severe hypoxic-ischemic injury rather than a treatable cause of coma.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational practice: do not escalate to deep anesthetic infusions merely to suppress generalized periodic discharges on a flat/discontinuous post-arrest background; reserve a time-limited ASM trial for rare patients with preserved/continuous background and evolving electrographic seizures.',
    },
    externalQuestion:
      'In post-cardiac arrest coma, which specific EEG features (continuous reactive background, non-GPDs, late-onset focal evolving seizures) identify the small subgroup who might still merit antiseizure therapy after TELSTAR?',
    teachOnRounds: {
      fellowQuestion:
        'At 36 hours post-arrest, cEEG shows 1.5 Hz generalized periodic discharges on a suppressed background with synchronous myoclonus. The team wants to add propofol + midazolam to achieve burst suppression. What does TELSTAR teach us?',
      attendingAnswer:
        'TELSTAR showed that suppressing rhythmic and periodic post-arrest EEG patterns for 48 hours (achieved in 56% vs 2%) did not improve 3-month CPC (90% vs 92% poor outcome, P = 0.68) and prolonged ICU stay and mechanical ventilation. Treat clinical myoclonus only if it interferes with ventilation/care, and avoid confounding multimodal neuroprognostication with unnecessary deep anesthetics.',
    },
  },
  {
    id: 'ev-ttm2',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'cardiac_arrest',
    shortName: 'TTM2',
    citation: 'Dankiewicz J et al. N Engl J Med. 2021 Jun 17.',
    publicationDate: '2021 Jun 17',
    pmid: '34133859',
    doi: '10.1056/NEJMoa2100591',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/34133859/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2100591',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'After out-of-hospital cardiac arrest of presumed cardiac cause, does targeted hypothermia at 33°C reduce 6-month mortality compared with active fever prevention (normothermia <37.8°C)?',
    quickTake5Min:
      'Foundational landmark: 6-month mortality was 50% (33°C) vs 48% (normothermia <37.8°C; RR 1.04, 95% CI 0.94–1.14; P = 0.37), with significantly more hemodynamically compromising arrhythmias at 33°C (24% vs 17%, P < 0.001).',
    pico: {
      population: '1,900 comatose adults after OHCA of presumed cardiac or unknown cause (1,850 evaluated for primary outcome).',
      intervention: 'Targeted hypothermia at 33°C followed by controlled rewarming.',
      comparator: 'Targeted normothermia with early active treatment of fever (body temperature ≥37.8°C).',
      primaryOutcome: 'All-cause mortality at 6 months.',
      principalLimitation:
        'High bystander CPR rate and predominantly cardiac/shockable European cohort; does not imply "no temperature management"—active fever prevention (<37.8°C) was strictly enforced in the control arm.',
    },
    primaryResult: {
      headline: 'No mortality or functional benefit from 33°C hypothermia over strict fever prevention',
      metrics: [
        { label: 'Hypothermia (33°C) 6m Death', value: '465 / 925 (50%)' },
        { label: 'Normothermia (<37.8°C) 6m Death', value: '446 / 925 (48%)' },
        { label: 'Relative Risk (95% CI)', value: '1.04 (0.94 to 1.14; P = 0.37)' },
        { label: 'Poor Functional Outcome (mRS ≥4)', value: '55% vs 55% (RR 1.00; 95% CI, 0.92–1.09)' },
      ],
      note: 'Consistent across prespecified subgroups (sex, age, initial rhythm, time to ROSC, admission shock).',
    },
    secondaryExploratory: [
      'Arrhythmia resulting in hemodynamic compromise was significantly more frequent with 33°C hypothermia: 24% vs 17% (P < 0.001).',
      'Pneumonia, sepsis, bleeding, and device-related skin complications did not differ significantly.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational standard: enforce active fever prevention (<37.5–37.8°C) rather than abandoning temperature control; avoid routine 33°C cooling given excess unstable arrhythmias without survival benefit.',
    },
    externalQuestion:
      'Post-TTM2, how should active fever prevention protocols be implemented for at least 72 hours after OHCA and IHCA, and is there any remaining role for 33°C in severe non-shockable or prolonged-ROSC arrest?',
    teachOnRounds: {
      fellowQuestion:
        'A resident says "TTM2 proved temperature management doesn\'t matter, so we don\'t need surface cooling pads anymore." What is the crucial misinterpretation?',
      attendingAnswer:
        'TTM2 did NOT compare hypothermia to no temperature control—it compared 33°C to protocolized normothermia with active treatment of fever ≥37.8°C (including device cooling when needed). Abandoning active fever control allows hyperthermia, which worsens secondary anoxic injury.',
    },
  },
  {
    id: 'ev-degans',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'cns_infections',
    shortName: 'European Dexamethasone Meningitis Trial',
    citation: 'de Gans J, van de Beek D. N Engl J Med. 2002 Nov 14.',
    publicationDate: '2002 Nov 14',
    pmid: '12432041',
    doi: '10.1056/NEJMoa021334',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/12432041/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa021334',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In adults with suspected acute community-acquired bacterial meningitis, does adjunctive dexamethasone given before or with the first antibiotic dose reduce unfavorable outcome and mortality?',
    quickTake5Min:
      'Foundational RCT: dexamethasone 10 mg IV q6h × 4d reduced unfavorable 8-week GOS (RR 0.59, 95% CI 0.37–0.94; P = 0.03) and mortality (RR 0.48, 95% CI 0.24–0.96; P = 0.04), driven most strongly by pneumococcal meningitis (26% vs 52%).',
    pico: {
      population: '301 adults with acute bacterial meningitis across European centers (157 dexamethasone, 144 placebo).',
      intervention: 'IV dexamethasone 10 mg given 15–20 minutes before or WITH the first dose of antibiotics, then q6h for 4 days.',
      comparator: 'Matched placebo.',
      primaryOutcome: 'Unfavorable outcome on Glasgow Outcome Scale (score 1–4 vs 5) at 8 weeks.',
      principalLimitation:
        'Benefit concentrated in Streptococcus pneumoniae; does not apply to nosocomial/post-neurosurgical ventriculitis or Listeria monocytogenes (where continuation may be harmful once identified).',
    },
    primaryResult: {
      headline: '41% relative reduction in unfavorable 8-week outcome and 52% relative reduction in mortality',
      metrics: [
        { label: 'Unfavorable GOS (1–4) at 8 Weeks', value: 'RR 0.59 (95% CI, 0.37 to 0.94; P = 0.03)' },
        { label: 'Mortality', value: 'RR 0.48 (95% CI, 0.24 to 0.96; P = 0.04)' },
        { label: 'GI Bleeding (Safety)', value: '2 dexamethasone vs 5 placebo patients' },
      ],
      note: 'Timing matters mechanistically: attenuate antibiotic-induced subarachnoid inflammatory lysis before or simultaneously with first antimicrobial dose.',
    },
    secondaryExploratory: [
      'Causative-organism subgroup (Streptococcus pneumoniae): unfavorable outcome in 26% dexamethasone vs 52% placebo (RR 0.50; 95% CI, 0.30 to 0.83; P = 0.006).',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational rule: administer dexamethasone 10 mg IV prior to or simultaneously with empiric vancomycin + ceftriaxone in suspected community-acquired bacterial meningitis—never delay antibiotics for LP/CT, and discontinue dexamethasone if cultures identify a non-pneumococcal pathogen (especially Listeria).',
    },
    externalQuestion:
      'In adults with acute bacterial meningitis, what is the latest evidence on continuing versus stopping dexamethasone once CSF Gram stain or multiplex PCR identifies Listeria, N. meningitidis, or H. influenzae?',
    teachOnRounds: {
      fellowQuestion:
        'A patient with suspected community-acquired bacterial meningitis received ceftriaxone 6 hours ago at an outside ED without steroids. Should you start dexamethasone now, and when do you stop it if already started?',
      attendingAnswer:
        'The trial benefit relied on administering dexamethasone 15–20 minutes before or WITH the first antibiotic dose to blunt the initial bacteriolytic cytokine surge; starting >4 hours after antibiotics lacks proven benefit. If started appropriately, continue for 4 days for confirmed S. pneumoniae (where unfavorable outcome dropped from 52% to 26%) and stop if Listeria or non-bacterial etiology is confirmed.',
    },
  },
  {
    id: 'ev-distal',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ischemic_stroke',
    shortName: 'DISTAL',
    citation: 'Psychogios M et al. N Engl J Med. 2025 Apr 10.',
    publicationDate: '2025 Apr 10',
    pmid: '39908430',
    doi: '10.1056/NEJMoa2408954',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39908430/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2408954',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'Within 24 hours of isolated medium or distal vessel occlusion (non-dominant/codominant M2, M3/M4, A1–A3, P1–P3), does endovascular thrombectomy improve 90-day disability distribution compared with best medical treatment alone?',
    quickTake5Min:
      'Neutral primary outcome (common OR for mRS shift 0.90, 95% CI 0.67–1.22; P = 0.50; n = 543, median NIHSS 6, 65.4% received IVT), with numerically higher sICH (5.9% vs 2.6%). Confirms ESCAPE-MeVO against routine MeVO/DMVO EVT.',
    pico: {
      population:
        '543 adults (median age 77, median admission NIHSS 6 [IQR 5–9], 65.4% received IV thrombolysis) within 24h of isolated medium/distal vessel occlusion (M2 44.0%, M3 26.9%, P2 13.4%, P1 5.5%).',
      intervention: 'Endovascular thrombectomy plus best medical treatment (n = 271).',
      comparator: 'Best medical treatment alone (n = 272).',
      primaryOutcome: 'Ordinal distribution of modified Rankin Scale (mRS) scores at 90 days.',
      principalLimitation:
        'Relatively mild median baseline deficit (NIHSS 6) and heterogeneous distal targets (M2 through M4, ACA, PCA); abstract does not detail reperfusion grades or dominant M2 subgroup separation.',
    },
    primaryResult: {
      headline: 'No shift toward lower 90-day disability with EVT plus best medical therapy',
      metrics: [
        { label: 'Common OR (mRS Shift)', value: '0.90 (95% CI, 0.67 to 1.22; P = 0.50)' },
        { label: '90-Day Mortality', value: '15.5% EVT vs 14.0% BMT' },
        { label: 'Symptomatic ICH', value: '5.9% EVT vs 2.6% BMT' },
        { label: 'Baseline IV Thrombolysis', value: '65.4% overall' },
      ],
      note: 'Published back-to-back with ESCAPE-MeVO (PMID 39908448); both trials independently converged on neutral efficacy.',
    },
    secondaryExploratory: [
      'Predominant occlusions were non-dominant/codominant M2 (44.0%), M3 (26.9%), P2 (13.4%), and P1 (5.5%).',
      'Symptomatic ICH was more than numerically doubled in the EVT arm (5.9% vs 2.6%) without offsetting functional benefit.',
    ],
    roundsAction: {
      changesPractice: true,
      summary:
        'Reinforces medical-first management (prompt IV thrombolysis + secondary prevention) for isolated M3/M4, non-dominant M2, and distal ACA/PCA occlusions with mild-to-moderate NIHSS rather than routine catheter thrombectomy.',
    },
    externalQuestion:
      'Comparing DISTAL (NEJM 2025) and ESCAPE-MeVO (NEJM 2025), are there any distal occlusion subsets (e.g., isolated P1 with high NIHSS or thrombolysis-ineligible proximal dominant M2) where EVT may still be individualized?',
    teachOnRounds: {
      fellowQuestion:
        'Why did 65.4% IV thrombolysis use and a median NIHSS of 6 in DISTAL make it much harder for EVT to beat best medical treatment than in historic M1 LVO trials?',
      attendingAnswer:
        'Smaller distal clots have higher spontaneous and IV-thrombolysis recanalization rates and lower baseline disability ceilings, while smaller tortuous arteries carry higher perforation and sICH rates (5.9% vs 2.6%)—erasing the net benefit seen in proximal ICA/M1 LVO.',
    },
  },
  {
    id: 'ev-hemotion',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'tbi',
    shortName: 'HEMOTION',
    citation: 'Turgeon AF et al. N Engl J Med. 2024 Aug 22.',
    publicationDate: '2024 Aug 22',
    pmid: '38869931',
    doi: '10.1056/NEJMoa2404360',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38869931/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2404360',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In critically ill adults with moderate or severe TBI and anemia, does a liberal RBC transfusion threshold (≤10 g/dL) improve 6-month GOSE compared with a restrictive threshold (≤7 g/dL)?',
    quickTake5Min:
      'Neutral primary outcome: unfavorable 6-month GOSE (sliding dichotomy) occurred in 68.4% liberal vs 73.5% restrictive (adj ARD 5.4 pp, 95% CI -2.9 to 13.7), while ARDS quadrupled (3.3% vs 0.8%).',
    pico: {
      population: '742 critically ill adults with moderate or severe TBI and anemia (722 analyzed for 6-month primary outcome).',
      intervention: 'Liberal RBC transfusion initiated at Hgb ≤10 g/dL (achieved median ICU Hgb 10.8 g/dL).',
      comparator: 'Restrictive RBC transfusion initiated at Hgb ≤7 g/dL (achieved median ICU Hgb 8.8 g/dL).',
      primaryOutcome: 'Unfavorable GOSE at 6 months categorized via baseline prognosis-adjusted sliding dichotomy.',
      principalLimitation:
        'Wide confidence interval (-2.9 to +13.7 percentage points) leaves room for modest benefit in survivors (some quality-of-life/FIM scales favored liberal), while contrasting with TRAIN’s positive <9 vs <7 g/dL result.',
    },
    primaryResult: {
      headline: 'No statistically significant reduction in unfavorable 6-month sliding-dichotomy GOSE',
      metrics: [
        { label: 'Liberal (≤10 g/dL)', value: '249 / 364 (68.4%)' },
        { label: 'Restrictive (≤7 g/dL)', value: '263 / 358 (73.5%)' },
        { label: 'Adjusted Absolute Diff.', value: '5.4 pp (95% CI, -2.9 to 13.7)' },
        { label: 'Median ICU Hgb Achieved', value: '10.8 vs 8.8 g/dL' },
      ],
      note: 'Primary endpoint crossed zero; mortality and depression did not differ between strategies.',
    },
    secondaryExploratory: [
      'Among survivors, liberal transfusion was associated with higher scores on some (but not all) functional independence and quality-of-life scales (secondary/exploratory).',
      'ARDS occurred in 3.3% of liberal-arm patients vs 0.8% of restrictive-arm patients; VTE was identical (8.4% vs 8.4%).',
    ],
    guidelineComparison: {
      guidelineName: 'TRAIN Trial (JAMA Nov 2024, PMID 39382241)',
      guidelineDate: 'Nov 2024',
      guidelineStance:
        'TRAIN (<9 vs <7 g/dL across TBI/aSAH/ICH) showed a 10.0% absolute reduction in unfavorable fixed GOSE 1–5 at 180 days (P = 0.002).',
      studyResult:
        'HEMOTION (TBI-only, ≤10 vs ≤7 g/dL, sliding dichotomy GOSE) showed a non-significant 5.4 pp difference with more ARDS (3.3% vs 0.8%).',
      comparability:
        'Both point in the same numerical direction against letting acute brain injury Hgb drop to 7 g/dL, while HEMOTION’s higher ceiling (median 10.8 g/dL) carried a pulmonary/ARDS cost—supporting an intermediate floor around 8–9 g/dL.',
    },
    roundsAction: {
      changesPractice: false,
      summary:
        'Do not routinely transfuse moderate–severe TBI patients to maintain Hgb >10 g/dL given neutral primary GOSE and fourfold higher ARDS; instead synthesize HEMOTION + TRAIN by targeting an intermediate ~8–9 g/dL floor during active secondary-injury risk.',
    },
    externalQuestion:
      'Synthesizing HEMOTION (NEJM 2024) and TRAIN (JAMA 2024), what hemoglobin trigger balances cerebral oxygen delivery against ARDS/TACO risk in severe TBI?',
    teachOnRounds: {
      fellowQuestion:
        'Notice the median ICU hemoglobin in HEMOTION’s "restrictive (≤7 g/dL)" arm was actually 8.8 g/dL. How does that separation—and the 3.3% vs 0.8% ARDS rate—guide your ICU transfusion order?',
      attendingAnswer:
        'Maintaining Hgb above 10 g/dL required pushing median Hgb to 10.8 g/dL, quadrupled ARDS (3.3% vs 0.8%), and missed statistical significance on primary GOSE. Keeping Hgb safely ≥8–9 g/dL avoids deep anemia without chasing >10 g/dL transfusion volume overload.',
    },
  },
  {
    id: 'ev-aha-ais-2026',
    category: 'new_evidence',
    studyDesign: 'Practice Guideline',
    topicId: 'ischemic_stroke',
    shortName: '2026 AHA/ASA AIS Guideline',
    citation: 'AHA/ASA Writing Group. Stroke. 2026 Aug.',
    publicationDate: '2026 Aug',
    pmid: '41582814',
    doi: '10.1161/STR.0000000000000513',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/41582814/',
    doiUrl: 'https://doi.org/10.1161/STR.0000000000000513',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'What major domains were updated in the 2026 AHA/ASA Guideline for the Early Management of Patients With Acute Ischemic Stroke replacing the 2018/2019 guidelines?',
    quickTake5Min:
      'Replaces the 2018/2019 AIS guidelines (literature through Mar 2025): updates thrombolytic agent choice and eligibility, modifies thrombolysis contraindications, revises EVT eligibility criteria, updates hyperglycemia & dysphagia care, and adds focused pediatric AIS guidance.',
    pico: {
      population: 'Patients with acute ischemic stroke from prehospital evaluation through acute reperfusion, early ICU/in-hospital complication management, and early secondary prevention (including dedicated pediatric consideration).',
      intervention: 'Updated 2026 AHA/ASA evidence-based clinical practice recommendations.',
      comparator: '2018 AHA/ASA AIS Guideline and 2019 Update.',
      primaryOutcome: 'Updated Class of Recommendation / Level of Evidence guidance across reperfusion and acute stroke care.',
      principalLimitation:
        'PubMed abstract outlines updated scope and literature cutoff (Sept–Dec 2024 search + high-impact articles through March 2025); consult the full Stroke guideline PDF for exact Class/LOE tables, dosing, and imaging cutoff thresholds.',
    },
    primaryResult: {
      headline: 'Comprehensive replacement of 2018/2019 AIS guidelines incorporating trials through March 2025',
      metrics: [
        { label: 'Replaces', value: '2018 Guideline & 2019 Update' },
        { label: 'Evidence Cutoff', value: 'Search Dec 2024 + key trials thru Mar 2025' },
        { label: 'Core Updated Areas', value: 'Thrombolytic choice/contraindications, EVT eligibility' },
        { label: 'In-Hospital Updates', value: 'Hyperglycemia, dysphagia & pediatric focus' },
      ],
      note: 'Only scope elements verified in the PubMed abstract are summarized here; open the DOI/PMID full guideline for specific numerical BP, ASPECTS, and time-window recommendation classes.',
    },
    secondaryExploratory: [
      'Note: Trials published in April 2025 or later (such as ESCAPE-MeVO and DISTAL, published Apr 10, 2025) fall right at/after the March 2025 supplementary cutoff—verify institutional stroke protocols against both the 2026 guideline full text and post-March 2025 MeVO trials.',
    ],
    roundsAction: {
      changesPractice: true,
      summary:
        'Review your stroke center’s acute thrombolysis eligibility/contraindication checklist, EVT imaging selection pathways, and inpatient hyperglycemia/dysphagia orders against the full 2026 AHA/ASA AIS Guideline text.',
    },
    externalQuestion:
      'What are the exact Class I and Class IIa recommendation changes in the 2026 AHA/ASA Acute Ischemic Stroke Guideline regarding tenecteplase, extended-window thrombolysis, large-core EVT, and post-EVT blood pressure targets?',
    teachOnRounds: {
      fellowQuestion:
        'Whenever a major society guideline drops (like the 2026 AHA/ASA AIS Guideline), why is checking the literature search cutoff date essential before assuming it settles every 2025–2026 trial?',
      attendingAnswer:
        'The 2026 AIS guideline completed its primary search in late 2024 with select additions through March 2025—meaning practice-shaping trials published afterward (like ESCAPE-MeVO and DISTAL in April 2025) require attending synthesis alongside the formal guideline tables.',
    },
  },
  {
    id: 'ev-aha-sah-2023',
    category: 'new_evidence',
    studyDesign: 'Practice Guideline',
    topicId: 'sah',
    shortName: '2023 AHA/ASA aSAH Guideline',
    citation: 'Hoh BL et al. Stroke. 2023 Jul.',
    publicationDate: '2023 Jul',
    pmid: '37212182',
    doi: '10.1161/STR.0000000000000436',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/37212182/',
    doiUrl: 'https://doi.org/10.1161/STR.0000000000000436',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'What is the evidence scope and update cycle of the 2023 AHA/ASA Aneurysmal Subarachnoid Hemorrhage Guideline replacing the 2012 guideline?',
    quickTake5Min:
      'Replaces the 2012 aSAH guideline with a decade of new trial evidence (literature searched through June 2022, key updates through Nov 2022) covering diagnosis, aneurysm securement, ICU fluid/hemodynamic care, DCI, and recovery—must now be read alongside newer 2024–2025 transfusion trials (SAHARA, TRAIN).',
    pico: {
      population: 'Patients with aneurysmal subarachnoid hemorrhage across diagnosis, aneurysm obliteration, neuro-ICU complication prevention, and recovery.',
      intervention: 'Updated 2023 AHA/ASA patient-centric aSAH guideline recommendations.',
      comparator: '2012 AHA/ASA aSAH Guideline.',
      primaryOutcome: 'Updated Class of Recommendation and Level of Evidence framework across the aSAH care continuum.',
      principalLimitation:
        'Literature cutoff was November 2022—preceding major 2024–2025 neuro-ICU trials (SAHARA and TRAIN transfusion trials). Consult full guideline text for exact COR/LOE statements.',
    },
    primaryResult: {
      headline: 'Replaced 11-year-old 2012 aSAH guideline with updated literature through November 2022',
      metrics: [
        { label: 'Replaces', value: '2012 AHA/ASA aSAH Guideline' },
        { label: 'Primary Search Window', value: 'Mar–Jun 2022 (+ select studies thru Nov 2022)' },
        { label: 'Post-Guideline Evidence Gap', value: 'Precedes SAHARA (2025) & TRAIN (2024)' },
      ],
      note: 'Summary strictly reflects the accessible PubMed abstract; open the verified DOI/PMID full guideline for exact recommendation tables (e.g., euvolemia, nimodipine, antifibrinolytics, BP targets, seizure prophylaxis).',
    },
    secondaryExploratory: [
      'Pair this guideline with the 2025 SAHARA RCT (PMID 39655786) and 2024 TRAIN RCT (PMID 39382241) when deciding RBC transfusion triggers during the DCI window.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Use the 2023 AHA/ASA aSAH Guideline as your baseline ICU framework, while actively layering post-2022 randomized evidence (such as SAHARA and TRAIN for anemia thresholds) on top of its Nov 2022 evidence cutoff.',
    },
    externalQuestion:
      'Summarize the highest-impact Class I and Class III (Harm/No Benefit) changes in the 2023 AHA/ASA aSAH Guideline compared with 2012—specifically regarding antifibrinolytics, prophylactic hypervolemia, statins, magnesium, and seizure prophylaxis.',
    teachOnRounds: {
      fellowQuestion:
        'Why do we explicitly teach fellows to check the evidence-cutoff date of the 2023 AHA/ASA aSAH guideline when managing hemoglobin and transfusion thresholds on rounds?',
      attendingAnswer:
        'Because its evidence review closed in November 2022—before both TRAIN (JAMA Nov 2024) and SAHARA (NEJM Mar 2025) reported randomized transfusion outcomes. Guidelines anchor baseline care, but attendings must bridge the post-cutoff trial gap.',
    },
  },
  {
    id: 'ev-interact3',
    category: 'new_evidence',
    studyDesign: 'Randomized Trial',
    topicId: 'ich',
    shortName: 'INTERACT3',
    citation: 'Ma L et al. Lancet. 2023 Jul 01.',
    publicationDate: '2023 Jul 1',
    pmid: '37245517',
    doi: '10.1016/S0140-6736(23)00806-1',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/37245517/',
    doiUrl: 'https://doi.org/10.1016/S0140-6736(23)00806-1',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In acute spontaneous ICH, does implementing a protocolized early care bundle (intensive BP lowering + physiological control of glucose, fever, and anticoagulation reversal) improve functional outcome?',
    quickTake5Min:
      'Positive stepped-wedge cluster RCT across 121 hospitals (n = 7,036 mITT): lower likelihood of poor functional outcome (common OR 0.86, 95% CI 0.76–0.97; P = 0.015) and fewer serious adverse events (16.0% vs 20.1%, P = 0.0098).',
    pico: {
      population: '7,036 adults with acute ICH enrolled across 121 hospitals in 10 countries (3,221 care bundle, 3,815 usual care; primary outcome available in 2,892 vs 3,363).',
      intervention: 'Goal-directed acute care bundle protocol for early intensive blood pressure lowering and physiological control (glycemic, temperature, and anticoagulation management) within several hours of onset.',
      comparator: 'Usual institutional care.',
      primaryOutcome: 'Ordinal shift in modified Rankin Scale (mRS) functional outcome.',
      principalLimitation:
        'Stepped-wedge cluster design conducted predominantly in low- and middle-income countries (22 randomized hospitals withdrew before enrollment); cannot isolate the individual contribution of each bundle component.',
    },
    primaryResult: {
      headline: '14% lower odds of poor functional outcome plus significantly fewer serious adverse events',
      metrics: [
        { label: 'mRS Common Odds Ratio', value: '0.86 (95% CI, 0.76 to 0.97; P = 0.015)' },
        { label: 'Adjusted Sensitivity cOR', value: '0.84 (95% CI, 0.73 to 0.97; P = 0.017)' },
        { label: 'Serious Adverse Events', value: '16.0% bundle vs 20.1% usual care (P = 0.0098)' },
        { label: 'mITT Sample Size', value: '7,036 patients (121 hospitals)' },
      ],
      note: 'Consistent across sensitivity analyses adjusting for country, patient variables, and multiple imputation for missing data.',
    },
    secondaryExploratory: [
      'Demonstrates that reliable, time-critical execution of a multi-domain physiological bundle outperforms piecemeal ad-hoc medical management in acute ICH.',
    ],
    roundsAction: {
      changesPractice: true,
      summary:
        'Treat acute ICH as a time-critical "code" care bundle—simultaneously hitting early smooth BP control, rapid anticoagulation reversal, normoglycemia, and strict fever prevention rather than fixing BP alone while leaving fever or hyperglycemia unaddressed.',
    },
    externalQuestion:
      'What were the exact physiological targets and time-to-target metrics (SBP, glucose, temperature, INR reversal) used in the INTERACT3 care bundle protocol, and how do they align with US/European ICH centers?',
    teachOnRounds: {
      fellowQuestion:
        'When a single-intervention trial like ATACH-2 was neutral for intensive BP lowering alone, why did INTERACT3 succeed with a common OR of 0.86 and lower serious adverse events?',
      attendingAnswer:
        'INTERACT3 bundled smooth early BP lowering WITH structured fever control, glycemic control, and rapid anticoagulation reversal as a unified early care pathway—reducing secondary physiological insults simultaneously and lowering overall SAEs (16.0% vs 20.1%).',
    },
  },
  {
    id: 'ev-attention',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'ischemic_stroke',
    shortName: 'ATTENTION',
    citation: 'Tao C et al. N Engl J Med. 2022 Oct 13.',
    publicationDate: '2022 Oct 13',
    pmid: '36239644',
    doi: '10.1056/NEJMoa2206317',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/36239644/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa2206317',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In acute moderate-to-severe basilar-artery occlusion presenting within 12 hours, does endovascular thrombectomy improve 90-day functional status and survival over best medical care?',
    quickTake5Min:
      'Foundational landmark: 90-day good functional status (mRS 0–3) doubled (46% EVT vs 23% control; aRR 2.06, 95% CI 1.46–2.91; P < 0.001) and 90-day mortality dropped sharply (37% vs 55%; aRR 0.66, 95% CI 0.52–0.82).',
    pico: {
      population: '340 adults across 36 Chinese centers within 12 hours of acute basilar-artery occlusion (226 EVT, 114 best medical care; IVT given in 31% vs 34%).',
      intervention: 'Endovascular thrombectomy plus best medical care (2:1 randomization).',
      comparator: 'Best medical care alone.',
      primaryOutcome: 'Good functional status (mRS 0–3) at 90 days.',
      principalLimitation:
        'Enrolled exclusively in China (higher intracranial atherosclerotic disease prevalence) with ~32% IV thrombolysis rate; procedural complications occurred in 14% and sICH in 5% vs 0%.',
    },
    primaryResult: {
      headline: 'Doubled 90-day mRS 0–3 (46% vs 23%) and cut 90-day mortality by 18 percentage points',
      metrics: [
        { label: 'EVT mRS 0–3 (90d)', value: '104 / 226 (46%)' },
        { label: 'Control mRS 0–3 (90d)', value: '26 / 114 (23%)' },
        { label: 'Adjusted Rate Ratio', value: '2.06 (95% CI, 1.46 to 2.91; P < 0.001)' },
        { label: '90-Day Mortality', value: '37% EVT vs 55% control (aRR 0.66; 95% CI 0.52–0.82)' },
      ],
      note: 'Concordant with BAOCHE (6–24h window); definitively reversed earlier neutral BASICS/BEST uncertainty in moderate-to-severe BAO.',
    },
    secondaryExploratory: [
      'Symptomatic ICH (24–72h): 12 patients (5%) in EVT vs 0% in control.',
      'Procedural complications occurred in 14% of EVT patients, including 1 death from arterial perforation.',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational standard: activate emergent thrombectomy for acute moderate-to-severe basilar-artery occlusion within 12 hours (and up to 24h in eligible BAOCHE profiles) without waiting for clinical deterioration.',
    },
    externalQuestion:
      'In acute basilar-artery occlusion, how do ATTENTION and BAOCHE guide EVT selection for mild baseline deficits (NIHSS <10) and intracranial atherosclerotic rescue stenting?',
    teachOnRounds: {
      fellowQuestion:
        'Why did ATTENTION achieve such a massive benefit (NNT ~4.3 for mRS 0–3) compared with the earlier neutral BASICS trial?',
      attendingAnswer:
        'ATTENTION enrolled moderate-to-severe basilar occlusions (excluding very mild deficits where medical care already does well) with minimal crossover and modern thrombectomy workflows, showing both a 23-point absolute gain in mRS 0–3 and an 18-point absolute mortality reduction.',
    },
  },
  {
    id: 'ev-rescueicp',
    category: 'foundational_review',
    studyDesign: 'Randomized Trial',
    topicId: 'tbi',
    shortName: 'RESCUEicp',
    citation: 'Hutchinson PJ et al. N Engl J Med. 2016 Sep 22.',
    publicationDate: '2016 Sep 22',
    pmid: '27602507',
    doi: '10.1056/NEJMoa1605215',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/27602507/',
    doiUrl: 'https://doi.org/10.1056/NEJMoa1605215',
    summaryBasis: 'PubMed abstract (verified via NCBI E-utilities)',
    bedsideQuestion:
      'In severe TBI with refractory intracranial hypertension (>25 mmHg despite tier 1–2 therapy), does secondary decompressive craniectomy reduce mortality—and what functional state do salvaged survivors achieve?',
    quickTake5Min:
      'Foundational trade-off: at 6 months, decompressive craniectomy cut mortality nearly in half (26.9% vs 48.9%) but increased vegetative state (8.5% vs 2.1%) and severe disability (lower 21.9% vs 14.4%, upper 15.4% vs 8.0%), with similar moderate/good recovery.',
    pico: {
      population: '408 patients aged 10–65 with severe TBI and refractory elevated ICP >25 mmHg despite medical management.',
      intervention: 'Secondary decompressive craniectomy plus ongoing medical care (n = 201 analyzed at 6m).',
      comparator: 'Ongoing medical care including barbiturate coma option (n = 188 analyzed at 6m).',
      primaryOutcome: 'Ordinal distribution of Extended Glasgow Outcome Scale (GOS-E) at 6 months.',
      principalLimitation:
        'Proportional-odds assumption was rejected (forcing descriptive GOS-E reporting); substantial crossover from medical arm to surgery occurred; survival gain concentrated in dependent states.',
    },
    primaryResult: {
      headline: '22% absolute mortality reduction traded for higher vegetative state and severe disability (P < 0.001)',
      metrics: [
        { label: '6-Month Death', value: '26.9% surgery vs 48.9% medical' },
        { label: 'Vegetative State (6m)', value: '8.5% vs 2.1%' },
        { label: 'Lower / Upper Severe Disab.', value: '21.9% vs 14.4% / 15.4% vs 8.0%' },
        { label: 'Moderate + Good Recovery', value: '27.4% vs 26.6%' },
      ],
      note: 'At 12 months, death was 30.4% vs 52.0%, upper severe disability (independent at home) 13.4% vs 3.9%, and moderate+good recovery 32.0% vs 28.5%.',
    },
    secondaryExploratory: [
      'Median hours with ICP >25 mmHg after randomization: 5.0h surgical vs 17.0h medical (P < 0.001).',
      'Surgical adverse events were higher: 16.3% vs 9.2% (P = 0.03).',
    ],
    roundsAction: {
      changesPractice: false,
      summary:
        'Foundational goals-of-care benchmark: counsel families transparently before secondary decompressive craniectomy that surgery strongly reduces death (26.9% vs 48.9%), primarily by shifting patients into severe disability (including home-independent upper severe disability) or vegetative state rather than doubling full recovery.',
    },
    externalQuestion:
      'How do the 24-month RESCUEicp follow-up results (JAMA Neurol 2022) and DECRA trial refine patient selection and family counseling for secondary decompressive craniectomy in severe TBI?',
    teachOnRounds: {
      fellowQuestion:
        'When counseling a surrogate before secondary decompressive craniectomy for refractory ICP >25 mmHg, what is the exact RESCUEicp distinction between "lower severe disability" and "upper severe disability" on GOS-E?',
      attendingAnswer:
        'Lower severe disability means dependence on others for daily care inside the home, whereas upper severe disability means independence at home (able to be left alone ≥8h) while unable to return to work/independent community travel. At 6 months, craniectomy shifted survivors into BOTH categories (21.9% vs 14.4% lower; 15.4% vs 8.0% upper) plus vegetative state (8.5% vs 2.1%)—so surrogate values around dependence must drive the decision.',
    },
  },
];
