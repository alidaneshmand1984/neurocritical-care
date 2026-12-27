// Fellowship-level bedside critical care pearls (general ICU + neurocritical care).
// Explicitly labels Physiologic Reasoning, Expert Practice, and Evidence-Based guidance.

export const BEDSIDE_PEARLS = [
  {
    id: 'pearl-icp-waveform',
    topicId: 'general_icu',
    relatedTopicId: 'tbi',
    domain: 'ICP Waveforms',
    visualType: 'icp_waveform',
    title: 'ICP Is “Only” 17 mmHg—Why the Waveform Demands Action Now',
    scenario:
      'Day 2 after severe TBI (fictional case): a 44-year-old intubated man has an intraparenchymal ICP monitor reading 17 mmHg (CPP 68 mmHg, Na⁺ 141 mEq/L, PaCO₂ 38 mmHg). However, bedside monitor inspection shows a distinct waveform transition over 40 minutes: the second peak (P2) now rises well above the first percussion peak (P1), the waveform is rounding, and transient 5-minute spikes to 32 mmHg appear during suctioning.',
    prompt: 'What is the most clinically important interpretation and immediate next step?',
    options: [
      {
        id: 'a',
        label: 'Reassure the team because numeric ICP remains below the 22 mmHg threshold; recheck in 2 hours.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Recognize exhausted intracranial compliance (P2 > P1) on the steep Monro-Kellie curve; inspect pupils/head position/sedation/ETCO₂ now and evaluate for CT progression or proactive osmotherapy/CSF drainage.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Hyperventilate immediately to PaCO₂ 24 mmHg to normalize P2/P1 ratio.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Zero the intraparenchymal probe at the tragus because P2 > P1 is a transducer leveling artifact.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'The normal ICP pulse waveform reflects arterial inflow transmitted through brain parenchyma: P1 (percussion wave, systolic arterial pulse) > P2 (tidal wave, intracranial compliance/reflection) > P3 (dicrotic wave, aortic valve closure). When P2 exceeds P1 (P2/P1 > 1.0), cerebrospinal fluid and venous buffering are exhausted—the patient sits on the exponential vertical inflection of the Langfitt pressure–volume curve, where even 1–2 mL of added volume (cough, suction, mild fever, hypercapnia) precipitates an abrupt Lundberg A (plateau) wave or herniation.',
    commonPitfall:
      'Treating the single numeric ICP cutoff (20–22 mmHg) in isolation while ignoring P2 > P1 morphology. By the time mean ICP crosses 25–30 mmHg persistently, compliance has already failed and secondary herniation or mass expansion (e.g., blooming contusion, hydrocephalus) may be advanced. Also remember intraparenchymal fiberoptic probes cannot be re-zeroed in situ.',
    whenItChanges:
      'In a patient with an open, large decompressive craniectomy, skull compliance is altered and P2/P1 morphology loses its classic closed-box interpretation—correlate with clinical exam, flap tension, and imaging rather than P2/P1 alone. Also verify arterial line damping/aortic insufficiency (which can alter pulse shape) before escalating aggressive tier-2 therapy.',
    teachOnRounds: {
      fellowQuestion:
        'A fellow sees ICP jump abruptly from 16 to 52 mmHg for 8 minutes while MAP stays stable, then drop back to 18 mmHg after a brief hyperventilation/sedation bolus. What is the vasodilatory cascade driving a Lundberg A (plateau) wave?',
      attendingAnswer:
        'On a steep compliance curve, a slight drop in CPP (e.g., brief hypotension or pain-induced metabolic surge) triggers intact autoregulatory cerebral arteriolar vasodilation to preserve CBF. That vasodilation increases cerebral blood volume (CBV), driving ICP sharply higher—which further reduces CPP and provokes even more vasodilation until maximal vasodilation stalls at 50–80 mmHg (plateau wave). Breaking it requires restoring CPP/vasoconstriction or reducing volume (CSF drainage/osmotherapy).',
    },
  },
  {
    id: 'pearl-evd-leveling',
    topicId: 'general_icu',
    relatedTopicId: 'sah',
    domain: 'EVD Interpretation',
    visualType: 'evd_schematic',
    title: 'Sudden ICP Drop to 4 mmHg After Bed Adjustment—Reading vs True Pressure',
    scenario:
      'A 55-year-old woman with Hunt–Hess 4 aSAH (unsecured anterior communicating artery aneurysm awaiting morning coiling) has a frontal EVD clamped to transduce ICP. After nursing raises the head of bed from 15° to 35° for oral care without re-leveling the EVD transducer, the monitor suddenly reads ICP 4 mmHg (down from 16 mmHg) and when reopened to drain at "15 cmH₂O," CSF output surges to 28 mL in 20 minutes.',
    prompt: 'What is the immediate error and highest-priority risk?',
    options: [
      {
        id: 'a',
        label: 'The EVD transducer is now positioned ABOVE the tragus (foramen of Monro), falsely lowering displayed ICP—while simultaneously lowering effective drainage resistance if the burette sits below Monro, risking aneurysmal rebleeding from excessive transmural pressure.',
        correct: true,
      },
      {
        id: 'b',
        label: 'Raising the head of bed improved jugular venous drainage so much that 28 mL CSF output in 20 minutes is expected and beneficial.',
        correct: false,
      },
      {
        id: 'c',
        label: 'The EVD should be re-leveled to the phlebostatic axis (4th intercostal space) so ICP and arterial MAP share a common reference.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Flush the EVD briskly with 10 mL sterile saline to confirm patency.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Every 1.36 cm of vertical height error equals 1 mmHg hydrostatic pressure error (10 cm ≈ 7.4 mmHg). If the patient’s head rises 15 cm above an unadjusted transducer/drip chamber, the transducer sits BELOW the foramen of Monro—which actually causes falsely HIGH ICP readings and excessive siphoning drainage when open—whereas if the transducer sits ABOVE the foramen of Monro, displayed ICP reads falsely LOW while drainage slows. Notice the bedside verification step: NEVER assume direction of error without visually laser-leveling BOTH the transducer AND the drip chamber zero-mark to the external auditory meatus (foramen of Monro)! Crucially, in an UNSECURED aneurysm, sudden overdrainage drops ICP acutely, spiking transmural wall pressure (TMP = MAP − ICP) and precipitating catastrophic aneurysmal rerupture.',
    commonPitfall:
      'Two classic ICU errors: (1) Leaving the EVD open during patient turns/head-of-bed changes (always clamp the EVD BEFORE moving the bed, then laser-level to tragus before reopening), and (2) forgetting that an arterial transducer leveled at the phlebostatic axis instead of the tragus overestimates cerebral perfusion pressure (CPP) by ~10–15 mmHg when HOB is elevated 30–45°.',
    whenItChanges:
      'Once the aneurysm IS secured, higher controlled drainage (e.g., 10–15 cmH₂O) is safe to treat hydrocephalus—still avoiding rapid >20–30 mL/h overdrainage that can cause upward transtentorial herniation (in posterior fossa mass lesions) or subdural hygroma/hematoma. Never flush an EVD routinely without neurosurgery directive; if the waveform is flat/damped, check stopcock position, air bubbles, and tubing kinks first.',
    teachOnRounds: {
      fellowQuestion:
        'When your patient’s head of bed is at 30°, where should the ARTERIAL line transducer be leveled to calculate true cerebral perfusion pressure (CPP = MAP − ICP), and how big is the difference?',
      attendingAnswer:
        'For accurate neuro-ICU CPP calculation, the Neurocritical Care Society/Brain Trauma Foundation expert consensus recommends leveling the arterial transducer to the tragus (foramen of Monro) alongside the EVD—otherwise leveling at the phlebostatic axis (~15–20 cm lower at 30° HOB) artificially inflates MAP and calculated CPP by 11–15 mmHg, masking true cerebral hypoperfusion.',
    },
  },
  {
    id: 'pearl-ards-tbi-paco2',
    topicId: 'general_icu',
    relatedTopicId: 'tbi',
    domain: 'Ventilation & PaCO₂',
    visualType: 'none',
    title: 'Severe TBI Meets Moderate ARDS—PaCO₂ vs PEEP Trade-Off',
    scenario:
      'A 38-year-old man with severe TBI (diffuse cerebral edema, ICP 21 mmHg, CPP 66 mmHg) develops aspiration ARDS on ICU day 3. On Vt 6 mL/kg PBW, RR 26, PEEP 8 cmH₂O, FiO₂ 0.70, his ABG shows pH 7.28, PaCO₂ 51 mmHg, PaO₂ 68 mmHg, plateau pressure 25 cmH₂O, and ICP has crept from 16 to 23 mmHg.',
    prompt: 'What is the most physiologically sound next ventilator adjustment?',
    options: [
      {
        id: 'a',
        label: 'Increase tidal volume to 10 mL/kg PBW to aggressively normalize PaCO₂ to 30 mmHg.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Increase respiratory rate (watching for auto-PEEP) to bring PaCO₂ toward 35–38 mmHg and cautiously titrate PEEP upward (e.g., 10–12 cmH₂O) while monitoring real-time ICP, CPP, and lung compliance.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Accept permissive hypercapnia up to PaCO₂ 65 mmHg because ARDS lung protection always supersedes ICP.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Drop PEEP to 0 cmH₂O immediately because any PEEP >5 cmH₂O always elevates ICP.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Cerebral blood flow changes roughly 2–4% per 1 mmHg change in PaCO₂ between 20 and 60 mmHg via CSF perivascular pH-mediated arteriolar tone. Rising PaCO₂ from 38 to 51 mmHg causes substantial cerebral vasodilation and CBV expansion, directly driving ICP up. Conversely, moderate PEEP (up to 12–15 cmH₂O) in stiff, low-compliance ARDS lungs transmits relatively little pressure to the pleural space and right atrium—and by recruiting alveoli and relieving hypoxemia/hypercapnia, often stabilizes or lowers ICP as long as MAP/CPP is preserved and PEEP stays below baseline ICP (Starling resistor physiology).',
    commonPitfall:
      'Two opposite errors: (1) Blindly applying medical-ICU permissive hypercapnia (PaCO₂ 55–65 mmHg) in a patient with active intracranial hypertension, triggering herniation; or (2) refusing PEEP >5 cmH₂O out of an outdated dogma, worsening hypoxic cerebral injury and driving FiO₂ toxicity.',
    whenItChanges:
      'If PEEP escalation causes a drop in MAP (reduced venous return in hypovolemia) or overdistends normal high-compliance lungs (rising driving pressure, increasing alveolar dead space and PaCO₂), PEEP WILL worsen ICP/CPP—always monitor driving pressure, MAP, ETCO₂, and ICP simultaneously during a stepwise PEEP trial, and consider circuit dead-space reduction (removing unnecessary HME/extensions) before raising Vt above 6–7 mL/kg.',
    teachOnRounds: {
      fellowQuestion:
        'Why does PEEP of 12 cmH₂O raise ICP much less in a patient with stiff ARDS lungs than in a trauma patient with completely normal lung compliance?',
      attendingAnswer:
        'Transmission of alveolar pressure to intrathoracic/central venous pressure is proportional to lung compliance relative to chest-wall compliance. Stiff ARDS lungs absorb most of the airway pressure across the parenchyma, minimizing pleural pressure rise and jugular venous outflow impedance—whereas normal compliant lungs transmit much more PEEP to the vena cava, dropping preload/MAP and impairing cerebral venous return.',
    },
  },
  {
    id: 'pearl-hyponatremia-overcorrection',
    topicId: 'general_icu',
    relatedTopicId: 'general_icu',
    domain: 'Sodium & Osmolality',
    visualType: 'none',
    title: 'Chronic Hyponatremia Just Overcorrected by 11 mEq/L in 10 Hours',
    scenario:
      'A 52-year-old woman with alcohol use disorder and chronic thiazide-associated hyponatremia presented with Na⁺ 109 mEq/L and confusion. After 1 L isotonic saline in the ED, her urine output surged to 450 mL/h (urine osmolality 95 mOsm/kg) and her repeat serum Na⁺ 10 hours later is 120 mEq/L (+11 mEq/L in 10h). She is currently awake and neurologically unchanged.',
    prompt: 'What is the immediate bedside intervention to prevent osmotic demyelination syndrome (ODS)?',
    options: [
      {
        id: 'a',
        label: 'Hold IV fluids and check Na⁺ in 6 hours; since she is asymptomatic, no active re-lowering is needed.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Give IV desmopressin (DDAVP 2 mcg) immediately to clamp free-water aquaresis AND administer D5W to actively re-lower serum Na⁺ back below the 24-hour ceiling (≤117 mEq/L, targeting ≤6–8 mEq/L total 24h rise).',
        correct: true,
      },
      {
        id: 'c',
        label: 'Switch to 0.45% saline at 100 mL/h without DDAVP.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Administer 3% hypertonic saline 100 mL because alcohol use increases cerebral edema risk.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Once hypovolemia is corrected by isotonic saline, non-osmotic ADH release abruptly shuts off, triggering massive dilute aquaresis (Uosm <100 mOsm/kg) and runaway serum Na⁺ spikes. In chronic hyponatremia (>48h)—especially with high-risk ODS modifiers (Na⁺ ≤105–110, alcoholism, malnutrition, liver disease, hypokalemia)—brain cells have depleted organic osmolytes (myo-inositol, taurine, glutamate) that take days to re-accumulate. Rapid hypertonic shrinkage triggers astrocyte apoptosis and oligodendrocyte demyelination (ODS) 2–6 days later. Proactive DDAVP + D5W re-lowering can still abort ODS even after overshoot has occurred.',
    commonPitfall:
      'Simply stopping IV saline without giving DDAVP. When the kidneys are excreting 400–600 mL/h of electrolyte-free water, stopping fluids still lets serum Na⁺ rocket upward by another 6–10 mEq/L overnight. Also remember: replacing K⁺ simultaneously raises serum Na⁺ (Edelman equation: K⁺ is osmotically active intracellularly!).',
    whenItChanges:
      'Do NOT re-lower Na⁺ in verified ACUTE hyponatremia (<24–48h, e.g., marathon runner, acute MDMA/polydipsia, acute post-TURP/post-op) where brain organic osmolyte adaptation has not occurred and herniation from cerebral edema—not ODS—is the lethal threat.',
    teachOnRounds: {
      fellowQuestion:
        'Why does aggressively repleting severe hypokalemia (K⁺ 2.6 mEq/L) during hyponatremia management unexpectedly accelerate the rise in serum sodium?',
      attendingAnswer:
        'Per the Edelman equation, serum [Na⁺] is governed by total exchangeable (Na⁺ + K⁺) divided by total body water. Administered K⁺ enters cells in exchange for Na⁺ (and shifts water intracellularly), raising serum [Na⁺] mole-for-mole just like giving equimolar sodium—so factor KCl boluses into your daily Na⁺ correction ceiling.',
    },
  },
  {
    id: 'pearl-sah-cardiomyopathy-pressors',
    topicId: 'general_icu',
    relatedTopicId: 'sah',
    domain: 'Shock & Vasopressors',
    visualType: 'none',
    title: 'Induced Hypertension for aSAH Vasospasm Meets Neurogenic Stunned Myocardium',
    scenario:
      'Day 7 post-coiling of an ACom aneurysm: a 58-year-old woman develops acute right leg weakness and abulia consistent with ACA delayed cerebral ischemia (DCI). TCD velocities doubled. Norepinephrine is escalated to push SBP from 135 to 180 mmHg, but she develops pink frothy sputum, SpO₂ drops to 88%, troponin is 1.4 ng/mL, and bedside echo reveals EF 28% with mid-ventricular hypokinesis and basal hyperkinesis (no LVOT obstruction).',
    prompt: 'How should you pivot hemodynamic augmentation for DCI?',
    options: [
      {
        id: 'a',
        label: 'Switch from norepinephrine to high-dose phenylephrine to further elevate afterload without tachycardia.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Avoid pure alpha-agonists (phenylephrine) and aggressive crystalloid boluses; add inotropic support (e.g., milrinone or dobutamine) to augment cardiac output/cerebral perfusion while carefully balancing MAP, decongesting pulmonary edema, and coordinating urgent endovascular rescue.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Give 3 L rapid normal saline ("triple-H hypervolemia") to overcome low cardiac output.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Hold all hemodynamic support and start a beta-blocker immediately for catecholamine surge.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Neurogenic stunned myocardium (stress/Takotsubo-like cardiomyopathy) results from sympathetic catecholamine excess after aSAH. Pure afterload augmentation (phenylephrine or escalating high-dose norepinephrine alone) against a stunned left ventricle increases LV wall stress, drops stroke volume/cardiac output, worsens hydrostatic pulmonary edema, and can paradoxically DECREASE cerebral oxygen delivery despite a higher brachial cuff number. Inodilators (e.g., IV milrinone—which also has cerebral vasodilatory properties—or dobutamine paired with modest norepinephrine) restore forward flow while maintaining euvolemia.',
    commonPitfall:
      'Reaching for phenylephrine as a "clean" neuro-ICU pressor in aSAH DCI without checking bedside cardiac function first, or administering archaic "hypervolemic triple-H" boluses into a failing LV (2023 AHA/ASA aSAH guideline recommends euvolemia and explicitly recommends against prophylactic hypervolemia).',
    whenItChanges:
      'STOP and check bedside echo for dynamic LVOT obstruction (SAM of the mitral valve) BEFORE starting dobutamine or milrinone! In classic apical-ballooning Takotsubo WITH dynamic LVOT obstruction (gradient >30–40 mmHg), inotropes worsen obstruction and collapse MAP—in that specific subset, gentle preload optimization, phenylephrine, and even cautious short-acting beta-blockade (with early intra-arterial spasmolysis) are required instead.',
    teachOnRounds: {
      fellowQuestion:
        'Before starting dobutamine or milrinone for aSAH neurogenic cardiomyopathy with DCI, what single bedside echocardiographic finding completely reverses your choice of vasoactive drug?',
      attendingAnswer:
        'Dynamic left ventricular outflow tract (LVOT) obstruction with systolic anterior motion (SAM) of the mitral valve. Inotropes accelerate basal hypercontractility and worsen LVOT collapse, turning shock catastrophic—so always interrogate the LVOT with color/CW Doppler before adding an inotrope.',
    },
  },
  {
    id: 'pearl-eeg-lpds-plus',
    topicId: 'general_icu',
    relatedTopicId: 'status_epilepticus',
    domain: 'EEG & IIC',
    visualType: 'none',
    title: 'Lateralized Periodic Discharges (LPDs) at 2 Hz with “+F” Modifier',
    scenario:
      'A 69-year-old woman with a subacute left frontal convexity subdural hematoma (evacuated 48h ago) fails to regain baseline speech and intermittently stares without motor jerking. Continuous EEG reveals 1.5–2.0 Hz left frontal lateralized periodic discharges with superimposed fast activity (LPDs+F) occupying 60% of the record, without clear spatiotemporal evolution.',
    prompt: 'How do you interpret LPDs+F on the ictal–interictal continuum (IIC) and what is your next bedside step?',
    options: [
      {
        id: 'a',
        label: 'Ignore LPDs completely because they lack spatiotemporal evolution and therefore never represent ictal injury.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Immediately intubate and induce propofol burst suppression for 48 hours.',
        correct: false,
      },
      {
        id: 'c',
        label: 'Recognize high seizure-risk IIC (≥1.5 Hz + Plus modifier “+F”); perform a structured diagnostic/therapeutic IV antiseizure trial (e.g., low-dose IV lorazepam or non-sedating IV ASM load like levetiracetam/lacosamide) while assessing BOTH electrographic resolution AND clinical improvement.',
        correct: true,
      },
      {
        id: 'd',
        label: 'Stop cEEG monitoring after 4 hours since no discrete generalized seizures occurred.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Evidence-Based', 'Expert Practice'],
    physiology:
      'Per ACNS 2021 Standardized Critical Care EEG Terminology and Salzburg criteria, LPDs >1.0–2.5 Hz (especially with "+F" superimposed fast activity or "+R" rhythmicity) sit high on the ictal–interictal continuum: they strongly predict imminent electrographic seizures (>50–70% in cohort data) and can drive regional metabolic crisis (elevated cerebral glucose utilization, tissue hypoxia on PbtO2/microdialysis). A diagnostic-therapeutic trial requires BOTH disappearance of the IIC pattern AND objective clinical improvement (or emergence of previously absent normal background rhythms) to confirm nonconvulsive status epilepticus (NCSE).',
    commonPitfall:
      'Two extremes: (1) Giving a large benzodiazepine bolus that abolishes the LPDs on EEG while sedating the patient into unresponsiveness—leaving you unable to judge clinical response ("EEG improved, patient worsened"); OR (2) over-escalating to anesthetic coma/intubation for chronic structural LPDs without proving clinical benefit.',
    whenItChanges:
      'In comatose post-cardiac arrest patients with generalized periodic discharges (GPDs) on a suppressed background, TELSTAR (NEJM 2022) showed aggressive anesthetic suppression does NOT improve 3-month outcome—distinguish focal structural LPDs+F in a salvageable acute brain injury patient from post-anoxic GPDs.',
    teachOnRounds: {
      fellowQuestion:
        'During an IV lorazepam diagnostic trial for suspected NCSE on the IIC, why is seeing the LPDs disappear on the screen NOT sufficient to prove the patient was in nonconvulsive status epilepticus?',
      attendingAnswer:
        'Benzodiazepines suppress many non-ictal periodic discharges (including metabolic triphasic waves/GPDs) purely pharmacologically. Per Salzburg/ACNS criteria, confirming definite NCSE from an IIC pattern requires electrographic suppression PLUS unequivocal clinical improvement (or return of normal reactive background activity)—which is why non-sedating IV ASM loads (levetiracetam, lacosamide, valproate) are often cleaner diagnostic trials.',
    },
  },
  {
    id: 'pearl-pris',
    topicId: 'general_icu',
    relatedTopicId: 'tbi',
    domain: 'Sedation',
    visualType: 'none',
    title: 'Rising Lactate, Rhabdomyolysis, and Right Precordial ST Elevation on Day 4 of Propofol',
    scenario:
      'A 26-year-old man with severe TBI and refractory intracranial hypertension has been on propofol 85 mcg/kg/min (5.1 mg/kg/h) for 78 hours alongside norepinephrine. Over 8 hours, serum lactate rises from 1.4 to 6.8 mmol/L despite warm extremities and normal cardiac output, arterial pH falls to 7.21, CK jumps to 14,500 U/L, serum triglycerides are 680 mg/dL, and telemetry shows new coved ST elevations in V1–V2 (Brugada-like pattern).',
    prompt: 'What is the diagnosis and non-negotiable immediate action?',
    options: [
      {
        id: 'a',
        label: 'Propofol Infusion Syndrome (PRIS): STOP propofol immediately, transition to alternative sedation (e.g., midazolam + opioid/ketamine), treat hyperkalemia/acidosis aggressively, and prepare for malignant arrhythmia or VA-ECMO backup.',
        correct: true,
      },
      {
        id: 'b',
        label: 'Wean propofol down by 20% over the next 24 hours while awaiting cardiology consult for anterior STEMI.',
        correct: false,
      },
      {
        id: 'c',
        label: 'Continue propofol because stopping it might spike ICP, and start sodium bicarbonate infusion alone.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Attribute the lactate to catecholamine infusion and increase norepinephrine.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Propofol impairs mitochondrial respiratory chain electron transport (complexes I–IV) and blocks carnitine palmitoyltransferase-I–mediated free fatty acid beta-oxidation. During high-dose (>4–5 mg/kg/h or >67–83 mcg/kg/min) and prolonged (>48h) infusions—especially with concomitant catecholamines, steroids, or carbohydrate depletion—high-energy organs (myocardium, skeletal muscle) suffer acute bioenergetic failure: unexplained high-anion-gap lactic acidosis, rhabdomyolysis, hyperkalemia, lipemia, Brugada-like V1–V3 coved ST elevation (an ominous herald of refractory ventricular fibrillation/asystole), and cardiogenic shock.',
    commonPitfall:
      'Misreading Brugada-like V1–V2 ST elevations as acute coronary occlusion or attributing early lactic acidosis to sepsis/vasopressors while continuing propofol. Note that lipemia/hypertriglyceridemia is a warning flag for lipid overload, NOT a prerequisite for PRIS—fatal PRIS occurs even with normal triglycerides.',
    whenItChanges:
      'Prevention rule: cap continuous propofol infusions at ≤4 mg/kg/h (≤67 mcg/kg/min) and limit high-dose exposure beyond 48 hours whenever possible; check daily CK, lactate, triglycerides, and ECG in neuro-ICU patients on sustained propofol. If substituting ketamine in TBI, modern data show ketamine does NOT raise ICP in sedated ventilated patients and supports hemodynamics.',
    teachOnRounds: {
      fellowQuestion:
        'Why does PRIS carry a particularly high incidence in young severe TBI patients compared with older medical ICU patients?',
      attendingAnswer:
        'Young TBI patients frequently receive sustained high-dose propofol (>67–83 mcg/kg/min) for ICP control alongside high catecholamine infusions (to push CPP) and often have inadequate early carbohydrate intake—all three synergistic triggers of mitochondrial fatty-acid oxidation failure.',
    },
  },
  {
    id: 'pearl-pbto2-troubleshooting',
    topicId: 'general_icu',
    relatedTopicId: 'tbi',
    domain: 'Neuromonitoring',
    visualType: 'none',
    title: 'PbtO₂ Drops to 12 mmHg While ICP Is 14 mmHg and CPP Is 68 mmHg',
    scenario:
      'A 47-year-old man with severe TBI has a right frontal intraparenchymal ICP + PbtO₂ monitor (confirmed in viable penumbral white matter on CT). ICP is 14 mmHg and CPP is 68 mmHg, yet PbtO₂ drifts from 26 mmHg down to 12 mmHg over 30 minutes. SpO₂ is 97%, Hgb 7.8 g/dL, PaCO₂ 31 mmHg, temp 38.4°C.',
    prompt: 'What is the disciplined bedside sequence before assuming probe malfunction or jumping to tier-3 therapy?',
    options: [
      {
        id: 'a',
        label: 'Immediately give 23.4% hypertonic saline because low PbtO₂ always reflects hidden intracranial hypertension.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Run an FiO₂ 1.0 challenge first to confirm probe responsiveness, then systematically correct cerebral oxygen delivery/demand drivers: stop inadvertent hyperventilation (raise PaCO₂ from 31 → 36–38 mmHg), treat fever (38.4°C), check PaO₂/CPP challenge, and consider RBC transfusion (Hgb 7.8 g/dL).',
        correct: true,
      },
      {
        id: 'c',
        label: 'Leave PaCO₂ at 31 mmHg to keep ICP low and simply increase FiO₂ permanently to 1.0.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Pull the PbtO₂ probe immediately because PbtO₂ <15 mmHg with normal ICP is always catheter failure.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Brain tissue oxygen tension (PbtO₂; normal >20 mmHg) reflects the balance between local cerebral oxygen delivery (CBF × CaO₂) and cerebral metabolic rate (CMRO₂), plus diffusion distance across edematous capillaries. Here, FOUR reversible non-ICP culprits are simultaneously starving tissue oxygenation: (1) unintended hypocapnia (PaCO₂ 31 mmHg) causing arteriolar vasoconstriction; (2) fever (38.4°C) raising CMRO₂ by ~7–10% per °C; (3) anemia (Hgb 7.8 g/dL) cutting arterial oxygen content (CaO₂); and potentially impaired autoregulation needing higher CPP. A brief 5-minute FiO₂ 1.0 challenge verifies probe integrity (PbtO₂ should briskly rise).',
    commonPitfall:
      'Masking cerebral ischemia by cranking FiO₂ to 1.0 indefinitely—hyperoxia artificially inflates dissolved O₂ (and PbtO₂ number) without fixing low CBF, hyperventilation vasoconstriction, fever, or nonconvulsive seizures.',
    whenItChanges:
      'Remember OXY-TC (Lancet Neurol 2023): routine PbtO₂-guided protocols did not improve overall 6-month GOSE vs ICP-only care and carried 8% catheter dysfunction and 4% catheter hemorrhage—so always verify probe tip location on CT (a probe sitting inside frank hematoma or dead core reads persistently low and should NOT drive futile vasopressor/transfusion escalation).',
    teachOnRounds: {
      fellowQuestion:
        'If a 5-minute FiO₂ 1.0 challenge produces ZERO rise in a PbtO₂ reading of 9 mmHg, what two possibilities must you distinguish immediately?',
      attendingAnswer:
        'Either (1) technical catheter dysfunction / dislodgement / hematoma around the probe tip (check head CT and probe connections), OR (2) catastrophic local/global absence of cerebral perfusion or profound shunting/pulmonary gas-exchange failure (confirm PaO₂ actually rose on ABG!).',
    },
  },
  {
    id: 'pearl-hts-vs-mannitol',
    topicId: 'general_icu',
    relatedTopicId: 'ich',
    domain: 'Sodium & Osmolality',
    visualType: 'none',
    title: 'Uncal Herniation After Prior Mannitol—Check the Osmolar Gap, Not Just Serum Osmolality',
    scenario:
      'A 64-year-old man with a large right MCA malignant infarction has received three doses of mannitol 1 g/kg over 18 hours. He now develops a newly blown right pupil (6 mm, nonreactive). Labs from 20 minutes ago: Na⁺ 146 mEq/L, BUN 28 mg/dL, glucose 160 mg/dL, measured serum osmolality 328 mOsm/kg (calculated Posm = 311 mOsm/kg; osmolar gap = 17 mOsm/kg), Cr rose from 1.0 to 1.7 mg/dL, BP 102/60 mmHg.',
    prompt: 'Which osmotherapy choice is safer and more effective right now?',
    options: [
      {
        id: 'a',
        label: 'Give another 1 g/kg mannitol bolus because serum osmolality is still below 340 mOsm/kg.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Administer 23.4% hypertonic saline (30 mL over 10–15 min via central line, or 3% HTS bolus peripherally if no central access yet) rather than additional mannitol, given the elevated osmolar gap (17 mOsm/kg), rising creatinine, and borderline hypotension.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Hold all osmotherapy because serum Na⁺ is already 146 mEq/L.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Give IV furosemide 40 mg alone to shrink brain water.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Hypertonic saline has a reflection coefficient of 1.0 across an intact blood–brain barrier (vs 0.9 for mannitol), expands intravascular volume (supporting MAP/CPP in borderline hypotension), and avoids osmotic nephrosis. For mannitol safety, the **osmolar gap** (measured − calculated Posm) directly reflects unexcreted circulating mannitol—not absolute serum osmolality! An osmolar gap >15–20 mOsm/kg (some protocols use >20, or >15 with rising creatinine) signals impaired renal clearance, higher risk of acute tubular osmotic nephrosis, and potential reverse osmotic shift across a disrupted BBB.',
    commonPitfall:
      'Relying solely on the outdated rule "hold mannitol only when serum osmolality >320 mOsm/kg." A patient on hypertonic saline can safely have Posm 330 with an osmolar gap of 4 (zero mannitol accumulation), whereas a patient with Na⁺ 138 and Posm 312 can have a toxic osmolar gap of 24 from accumulated mannitol!',
    whenItChanges:
      'If the patient has severe acute decompensated heart failure / flash pulmonary edema with hypervolemia, hypertonic saline’s volume load can worsen oxygenation—mannitol (when renal clearance and osmolar gap are clean) or carefully paired loop diuresis may be preferred. Never delay life-saving herniation reversal waiting for a central line: 3% HTS (250 mL) or mannitol can run safely through a verified large-bore peripheral IV while central access is placed.',
    teachOnRounds: {
      fellowQuestion:
        'Why is the osmolar gap superior to raw measured serum osmolality for deciding whether another dose of mannitol is safe?',
      attendingAnswer:
        'Measured serum osmolality rises whenever serum sodium is elevated therapeutically (e.g., Na⁺ 155 gives Posm ~325 with zero mannitol present). The osmolar gap (measured − [2×Na + glucose/18 + BUN/2.8]) isolates the unmeasured mannitol remaining in plasma—directly warning of impaired clearance and renal/rebound toxicity.',
    },
  },
  {
    id: 'pearl-mg-crisis-airway',
    topicId: 'general_icu',
    relatedTopicId: 'neuromuscular',
    domain: 'Neuromuscular ICU',
    visualType: 'none',
    title: 'Myasthenic Crisis with SpO₂ 99% and PaCO₂ 36 mmHg—Don’t Be Fooled by the ABG',
    scenario:
      'A 49-year-old woman with AChR-positive myasthenia gravis admitted for pneumonia develops worsening nasal speech, weak cough, orthopnea when flat, and accessory sternocleidomastoid use. SpO₂ is 99% on 2 L nasal cannula and ABG shows pH 7.42, PaCO₂ 36 mmHg, PaO₂ 105 mmHg. However, bedside respiratory mechanics show FVC dropped from 2.4 L to 1.1 L (17 mL/kg) over 6 hours, NIF is −24 cmH₂O, and single-breath count is 12.',
    prompt: 'What is the correct airway management decision?',
    options: [
      {
        id: 'a',
        label: 'Defer airway intervention because SpO₂ is 99% and PaCO₂ is normal (36 mmHg).',
        correct: false,
      },
      {
        id: 'b',
        label: 'Recognize impending neuromuscular ventilatory collapse (FVC <20 mL/kg, NIF worse than −30 cmH₂O, bulbar dysfunction, rapid downward trend); prepare for early controlled intubation (or closely monitored BiPAP ONLY if bulbar function/secretion clearance were intact—here bulbar failure favors intubation) and avoid depolarizing/standard-dose neuromuscular blockers.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Start high-dose IV methylprednisolone 1 g immediately as sole rapid rescue without airway readiness.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Administer succinylcholine 1.5 mg/kg and rocuronium 1.2 mg/kg for rapid sequence intubation.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Neuromuscular respiratory failure is a pump/bellows failure, NOT a primary alveolar gas-exchange disorder. Patients compensate with tachypnea to maintain normal or even low PaCO₂ and 99% SpO₂ right until diaphragmatic fatigue causes abrupt, precipitous hypercapnic arrest. The "20/30/40 rule" (FVC <20 mL/kg, NIF/MIP worse than −30 cmH₂O, MEP <40 cmH₂O)—and especially a >30% downward trend or bulbar inability to clear secretions—identifies collapse HOURS before ABG hypercapnia appears.',
    commonPitfall:
      'Waiting for PaCO₂ >45 mmHg or desaturation before intubating, OR intubating with standard paralytics: MG patients are RESISTANT to succinylcholine (requiring higher doses with unpredictable prolonged phase II block) and EXQUISITELY SENSITIVE to non-depolarizing blockers like rocuronium (often intubatable without any paralytic, or using reduced-dose rocuronium with sugammadex ready). Also never give high-dose pulse steroids without concurrent IVIg/PLEX and airway readiness due to transient steroid-induced myasthenic worsening.',
    whenItChanges:
      'In pure myasthenic crisis WITHOUT significant bulbar weakness, aspiration, or heavy secretions, early trial of noninvasive positive-pressure ventilation (BiPAP) can avert intubation in selected patients—unlike Guillain-Barré syndrome, where prolonged trajectory and dysautonomia make BiPAP generally unsafe as a substitute for intubation.',
    teachOnRounds: {
      fellowQuestion:
        'Why can an acute trial of BiPAP succeed in selected myasthenic crisis patients while remaining generally contraindicated for impending respiratory failure in Guillain-Barré syndrome?',
      attendingAnswer:
        'Myasthenic crisis has rapidly fatigable but quickly reversible postsynaptic dysfunction once rested and treated with PLEX/IVIg (and absence of bulbar failure allows airway protection). GBS involves progressive axonal/demyelinating weakness lasting weeks alongside high risk of dysautonomia and silent aspiration, making delayed emergent intubation far more dangerous.',
    },
  },
];
