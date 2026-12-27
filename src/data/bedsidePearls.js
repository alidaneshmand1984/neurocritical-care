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
  {
    id: 'pearl-tcd-lindegaard',
    topicId: 'general_icu',
    relatedTopicId: 'sah',
    domain: 'Neuromonitoring',
    visualType: 'tcd_lindegaard',
    title: 'MCA Mean Flow Velocity Jumps to 165 cm/s on aSAH Day 6—Vasospasm or Hyperemia?',
    scenario:
      'Day 6 after coiled right MCA aneurysm aSAH: the patient is neurologically intact (awake, 5/5 strength, GCS 15), febrile to 38.6°C, tachycardic, on norepinephrine pushing SBP 165 mmHg. Daily bedside TCD shows right MCA mean flow velocity (MFV) jumped from 95 to 165 cm/s. However, the ipsilateral extracranial internal carotid artery (ICA) MFV is 72 cm/s (Lindegaard ratio = 165 / 72 = 2.3).',
    prompt: 'What is the accurate TCD interpretation and next bedside step?',
    options: [
      {
        id: 'a',
        label: 'MCA MFV >120 cm/s proves severe radiographic vasospasm; take the patient immediately to angiography for balloon angioplasty.',
        correct: false,
      },
      {
        id: 'b',
        label: 'A Lindegaard ratio <3.0 (here 2.3) indicates systemic HYPEREMIA (driven by fever, induced hypertension, and high cardiac output) rather than true focal MCA vasospasm; treat the fever, avoid unnecessary aggressive hemodynamic escalation/angiography, and follow serial neuro exams and TCD trends.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Stop oral nimodipine because high MCA velocities mean the vessel is already over-dilated.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Add aggressive hypervolemic crystalloid boluses to drive velocities above 200 cm/s.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'By continuity of flow (Velocity = Flow / Cross-Sectional Area), MCA velocity rises for TWO completely different reasons: (1) true focal vessel narrowing (vasospasm, area decreases) OR (2) increased total cerebral blood flow (hyperemia from fever, anemia, induced hypertension, or high CO). Dividing intracranial MCA MFV by extracranial submandibular ICA MFV (the **Lindegaard Ratio**) normalizes for global inflow: LR < 3.0 = hyperemia; LR 3.0–6.0 = mild-to-moderate vasospasm; LR > 6.0 (or MCA MFV > 200 cm/s with LR > 6) = severe vasospasm.',
    commonPitfall:
      'Reacting to raw MCA velocity (>120–160 cm/s) without measuring the ipsilateral extracranial ICA (Lindegaard ratio), or treating isolated TCD velocity elevation in an asymptomatic patient with high-risk prophylactic induced hypertension (which worsens pulmonary edema and myocardial stress without proven DCI benefit).',
    whenItChanges:
      'Remember two critical TCD blind spots: (1) TCD has poor sensitivity for distal M2/M3 and ACA/PCA vasospasm—if a patient develops a NEW focal neurologic deficit (e.g., abulia or leg weakness) with completely normal MCA TCDs, proceed immediately to CTA/CTP or DSA; (2) in proximal M1 near-occlusion or very high ICP, flow velocity can actually DROP paradoxically despite critical ischemia.',
    teachOnRounds: {
      fellowQuestion:
        'Why can a patient with severe symptomatic vasospasm suddenly show a FALL in TCD MCA velocity from 190 cm/s down to 70 cm/s—and why is assuming "the spasm resolved" dangerous?',
      attendingAnswer:
        'Once arterial lumen narrowing reaches critical near-occlusion (>80–90% stenosis) OR when severe intracranial hypertension collapses distal perfusion pressure, volumetric blood flow drops sharply (Spencer curve inflection) and velocity paradoxically falls—always correlate TCD drops with the clinical exam and pulsatility index!',
    },
  },
  {
    id: 'pearl-evd-ventriculitis',
    topicId: 'general_icu',
    relatedTopicId: 'cns_infections',
    domain: 'EVD Interpretation',
    visualType: 'none',
    title: 'EVD Day 7 Fever and 420 CSF WBCs—True Ventriculitis or Bloody Chemical Meningitis?',
    scenario:
      'Day 7 after IVH with frontal EVD: a 60-year-old man spikes a fever to 38.7°C with stable mental status. CSF drawn from the EVD shows RBC 95,000/µL, WBC 420/µL (78% PMNs), glucose 46 mg/dL (serum glucose 135 mg/dL; ratio 0.34), protein 180 mg/dL, and CSF lactate 4.8 mmol/L. Peripheral blood shows WBC 11.2 × 10³/µL and RBC 3.8 × 10⁶/µL. Gram stain is pending.',
    prompt: 'How do you interpret these bloody EVD CSF labs and act right now?',
    options: [
      {
        id: 'a',
        label: 'Dismiss the pleocytosis completely because bloody CSF always elevates WBCs; wait 48 hours for culture growth before starting antibiotics.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Calculate the Cell Index (here ~1.5—elevated above ~1.0 expected from blood contamination) AND note CSF lactate >4.0 mmol/L and CSF/serum glucose <0.4; start empiric nosocomial ventriculitis therapy immediately (vancomycin + anti-pseudomonal beta-lactam such as cefepime or meropenem) while awaiting cultures and plan EVD exchange if confirmed.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Start community-acquired meningitis regimen (ceftriaxone + dexamethasone) alone.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Pull the EVD immediately at the bedside without imaging or replacing CSF diversion.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Evidence-Based', 'Expert Practice'],
    physiology:
      'In intraventricular hemorrhage, blood itself injects WBCs into CSF and provokes aseptic chemical meningitis. The **Cell Index** = `(CSF WBC / CSF RBC) ÷ (Blood WBC / Blood RBC)` adjusts for peripheral leukocytosis and hemorrhagic dilution (here: `[420 / 95,000] ÷ [11,200 / 3,800,000]` = `0.00442 / 0.00295 = 1.50`, rising above baseline). Combined with **CSF lactate ≥ 4.0 mmol/L** (strongly discriminating bacterial ventriculitis from aseptic blood irritation even when RBCs are high) and low CSF:serum glucose ratio (<0.4), empiric nosocomial MRSA + Pseudomonas coverage is mandatory immediately.',
    commonPitfall:
      'Two frequent errors: (1) Routine daily "surveillance" CSF sampling from an asymptomatic EVD (which increases colonization/infection risk and triggers false-positive antibiotics for aseptic chemical pleocytosis—IDSA guidelines advise sampling ONLY for clinical suspicion); and (2) using ceftriaxone instead of cefepime/meropenem (missing Pseudomonas/nosocomial Gram-negatives) or giving dexamethasone (no proven benefit in nosocomial ventriculitis).',
    whenItChanges:
      'If cultures remain negative at 48–72 hours (and multiplex PCR / Gram stain negative) with improving trajectory and an alternative fever source, de-escalate and stop empiric vancomycin + cefepime promptly rather than completing an automatic 14-day course. If CSF cultures grow a virulent pathogen (e.g., S. aureus, Pseudomonas, Acinetobacter), remove/replace the colonized EVD catheter and consider intraventricular antimicrobials only for refractory or MDR cases.',
    teachOnRounds: {
      fellowQuestion:
        'Why is tracking the TREND of the Cell Index and checking CSF lactate more helpful in hemorrhagic EVD ventriculitis than applying the classic "1 WBC per 500–700 RBCs" traumatic-LP formula?',
      attendingAnswer:
        'The 1:500 rule assumes a normal peripheral WBC count and ignores ongoing intraventricular blood lysis. The Cell Index normalizes for the patient’s actual blood WBC:RBC ratio (and a >5-fold rise from baseline strongly predicts infection), while CSF lactate ≥4.0 mmol/L reflects bacterial + anaerobic neutrophil metabolism independent of simple blood admixture.',
    },
  },
  {
    id: 'pearl-triphasic-vs-ncse',
    topicId: 'general_icu',
    relatedTopicId: 'status_epilepticus',
    domain: 'EEG & IIC',
    visualType: 'none',
    title: '2 Hz Generalized Periodic Discharges with Triphasic Morphology—Metabolic or NCSE?',
    scenario:
      'A 72-year-old man with decompensated cirrhosis and AKI (NH₃ 145 µmol/L, BUN 88 mg/dL, cefepime day 4) is stuporous without motor twitching. Continuous EEG shows 1.5–2.0 Hz frontally predominant generalized periodic discharges with triphasic morphology and an anterior-to-posterior phase lag, fluctuating mildly with noxious stimulation. A resident pushes lorazepam 2 mg IV; the triphasic discharges flatten immediately on the monitor, but the patient remains comatose.',
    prompt: 'What is the most accurate interpretation of this EEG and benzodiazepine response?',
    options: [
      {
        id: 'a',
        label: 'Immediate EEG disappearance after lorazepam proves definite nonconvulsive status epilepticus; start propofol infusion.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Benzodiazepines suppress metabolic triphasic waves WITHOUT confirming NCSE; absent clinical/background improvement plus toxic-metabolic triggers (cefepime + uremia + hepatic encephalopathy) point to metabolic/cefepime neurotoxicity—STOP cefepime immediately, treat encephalopathy, and consider a non-sedating IV ASM trial only if true ictal evolution or clinical ambiguity persists.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Triphasic morphology rules out seizures with 100% certainty, so cefepime can safely be continued.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Give flumazenil 1 mg IV immediately to unmask focal seizures.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Evidence-Based', 'Expert Practice'],
    physiology:
      'Under ACNS 2021 EEG terminology, "triphasic waves" are classified as **GPDs with triphasic morphology**—and prospective studies show they carry an appreciable seizure risk (~10–25%), especially with **cefepime neurotoxicity** in renal impairment (GABA-A receptor antagonism!). Crucially, however, IV benzodiazepines abolish BOTH metabolic triphasic waves AND ictal discharges electrographically. Without unequivocal **clinical improvement** (or emergence of normal reactive background), electrographic flattening alone is a classic false-positive NCSE diagnosis.',
    commonPitfall:
      'Missing **cefepime neurotoxicity** (which produces triphasic GPDs AND true NCSE in AKI/CKD patients!) OR escalating sedating anesthetics simply because lorazepam "cleaned up the EEG trace" while making the encephalopathic patient deeper in coma.',
    whenItChanges:
      'If GPDs accelerate >2.5 Hz, show clear spatiotemporal evolution, or appear alongside subtle facial/eyelid myoclonus in cefepime neurotoxicity, switch off cefepime immediately (e.g., to meropenem/aztreonam) AND give a time-limited trial of a **non-sedating IV ASM** (levetiracetam or lacosamide) so you can evaluate genuine clinical awakening without benzodiazepine confounding.',
    teachOnRounds: {
      fellowQuestion:
        'Why is a non-sedating IV antiseizure load (e.g., levetiracetam or lacosamide) often superior to IV lorazepam as a diagnostic trial for suspected NCSE with triphasic GPDs?',
      attendingAnswer:
        'Lorazepam suppresses non-ictal metabolic triphasic waves while simultaneously sedating the patient—making clinical assessment impossible. A non-sedating IV ASM avoids clouding mental status while testing whether suppressing the discharges produces genuine clinical awakening alongside stopping offending culprits like cefepime.',
    },
  },
  {
    id: 'pearl-neurogenic-shock-sci',
    topicId: 'general_icu',
    relatedTopicId: 'tbi',
    domain: 'Shock & Vasopressors',
    visualType: 'none',
    title: 'Acute C5 ASIA A Spinal Cord Injury—MAP 54 mmHg, HR 44 bpm, Warm Extremities',
    scenario:
      'A 34-year-old man arrives 3 hours after a diving injury with a C5–C6 fracture-dislocation and complete motor/sensory loss below C5 (ASIA A). Trauma pan-scan rules out hemorrhage. BP is 76/42 mmHg (MAP 53 mmHg), HR 44 bpm (sinus bradycardia), skin is warm and flushed, and extremities are flaccid with absent reflexes. The trauma team already gave 2 L balanced crystalloid and asks whether to start phenylephrine to hit MAP ≥85 mmHg.',
    prompt: 'What is the physiology and optimal vasopressor choice right now?',
    options: [
      {
        id: 'a',
        label: 'Start pure alpha-agonist phenylephrine as first-line to raise MAP without altering heart rate.',
        correct: false,
      },
      {
        id: 'b',
        label: 'Recognize neurogenic shock from disrupted descending sympathetic outflow (above T6) with unopposed vagal tone; choose NOREPINEPHRINE (combined alpha-1 vasoconstriction + beta-1 chronotropy/inotropy) rather than phenylephrine (which worsens reflex bradycardia), avoid fluid overload, and maintain spinal perfusion targets (MAP 75–85 mmHg per institutional/AOSpine protocol).',
        correct: true,
      },
      {
        id: 'c',
        label: 'Give another 4 L crystalloid before starting any vasopressor because hypotension after trauma is always hypovolemia.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Start high-dose IV methylprednisolone (NASCIS II) immediately as the primary hemodynamic treatment.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Injuries at or above T6 interrupt descending supraspinal sympathetic tracts to the intermediolateral cell column (T1–L2) AND cardiac accelerator fibers (T1–T4), leaving parasympathetic vagal tone unopposed—producing warm vasodilatory hypotension PLUS bradycardia (**neurogenic shock**, distinct from **spinal shock**, which refers to transient flaccid areflexia below the lesion). **Norepinephrine** provides both alpha-1 arteriolar/venous tone AND beta-1 chronotropic/inotropic support, whereas pure alpha-1 **phenylephrine** triggers baroreceptor-mediated reflex vagal surge that can precipitate profound bradycardia or asystole during suctioning/turning.',
    commonPitfall:
      'Confusing "neurogenic shock" (hemodynamic failure: hypotension + bradycardia) with "spinal shock" (neurologic areflexia), choosing phenylephrine in high cervical/upper thoracic SCI (causing dangerous bradycardia), or drowning the patient in 6+ L of crystalloid (worsening cord edema and ARDS). Note: modern guidelines (2024 AO Spine) moved away from rigid mandatory 7-day MAP ≥85–90 for all patients toward individualized MAP 75–80 to 90–95 mmHg for 3–7 days while avoiding hypotension (<75 mmHg).',
    whenItChanges:
      'In **lower thoracic SCI (below T6)** where T1–T4 cardiac accelerator fibers remain completely intact and compensatory tachycardia is present, phenylephrine is far less likely to cause severe bradycardia—though norepinephrine remains widely preferred in neuro-ICUs. Watch for severe vagal bradycardia/asystole during endotracheal suctioning in cervical SCI (keep atropine/glycopyrrolate or enteral pseudoephedrine/albuterol available).',
    teachOnRounds: {
      fellowQuestion:
        'Why does endotracheal suctioning in an acute C5 spinal cord injury patient sometimes trigger abrupt severe bradycardia or 8-second sinus pauses—and how do you prevent it?',
      attendingAnswer:
        'Airway suctioning stimulates afferent vagal (CN X) reflexes with ZERO opposing sympathetic T1–T4 cardiac accelerator response, causing unopposed vagal arrest—especially if hypoxic. Pre-oxygenate thoroughly, use norepinephrine (not phenylephrine), and pre-treat recurrent vagal pauses with atropine/glycopyrrolate (or transition later to oral pseudoephedrine/theophylline if persistent).',
    },
  },
  {
    id: 'pearl-csw-vs-siadh',
    topicId: 'general_icu',
    relatedTopicId: 'sah',
    domain: 'Sodium & Osmolality',
    visualType: 'none',
    title: 'aSAH Day 5 Hyponatremia (Na⁺ 127 mEq/L)—Why Fluid Restriction Is Dangerous',
    scenario:
      'Day 5 after Hunt–Hess 3 aSAH (coiled ACom aneurysm): serum Na⁺ drops from 138 to 127 mEq/L over 24 hours. Serum osmolality is 264 mOsm/kg, urine osmolality 510 mOsm/kg, urine Na⁺ 118 mEq/L. Over the past 12 hours, urine output surged to 240 mL/h (net negative 1.4 L), CVP fell from 8 to 3 mmHg, BUN/Cr ratio rose, and the patient looks mildly more somnolent. A consultant recommends fluid restriction to 1 L/day for SIADH.',
    prompt: 'What is the safest and most physiologically sound management on neuro-ICU rounds?',
    options: [
      {
        id: 'a',
        label: 'Implement 1 L/day free-water fluid restriction immediately for SIADH.',
        correct: false,
      },
      {
        id: 'b',
        label: 'NEVER fluid-restrict an aSAH patient during the DCI window (days 3–14): regardless of whether the mechanism is cerebral salt wasting (CSW, strongly favored here by negative fluid balance + polyuria) or SIADH, restore euvolemia with isotonic/hypertonic saline (e.g., 1.5%–3% HTS) and consider fludrocortisone or hydrocortisone to curb natriuresis.',
        correct: true,
      },
      {
        id: 'c',
        label: 'Give IV furosemide 40 mg to force free-water excretion.',
        correct: false,
      },
      {
        id: 'd',
        label: 'Administer 0.9% normal saline alone at 50 mL/h because isotonic saline always raises serum Na⁺ in SIADH/CSW.',
        correct: false,
      },
    ],
    knowledgeLabels: ['Physiologic Reasoning', 'Expert Practice'],
    physiology:
      'Both CSW and SIADH present with hypotonic hyponatremia, high urine osmolality (>100–300 mOsm/kg), and high urine Na⁺ (>40 mEq/L)—the clinical differentiator is **volume status** (CSW: natriuretic-peptide–driven polyuria and hypovolemia; SIADH: euvolemia). Crucially, in aSAH during the vasospasm/DCI window, **fluid restriction precipitates hypovolemia, drops cerebral perfusion, and directly causes delayed cerebral ischemia and stroke**! Furthermore, when urine osmolality (510 mOsm/kg) exceeds 0.9% saline osmolality (308 mOsm/kg), plain normal saline can actually WORSEN hyponatremia ("desalination")—requiring **hypertonic saline (2%–3%)** plus mineralocorticoid (fludrocortisone) or oral salt tabs to maintain euvolemia and gently correct Na⁺.',
    commonPitfall:
      'Reflexively ordering "1 L fluid restriction" from general internal medicine SIADH algorithms in an aSAH patient—a classic iatrogenic trigger of catastrophic delayed cerebral ischemia. Also watch correction speed if hyponatremia has persisted >48 hours (keep Na⁺ rise ≤6–8 mEq/L per 24h).',
    whenItChanges:
      'In chronic outpatient or non-vasospasm neuro-ward SIADH (e.g., stable subacute traumatic/pituitary SIADH well outside any cerebral ischemia window) without hypovolemia, cautious fluid restriction + oral NaCl/urea is reasonable—but NEVER in acute aSAH during days 1–14.',
    teachOnRounds: {
      fellowQuestion:
        'Why can infusing 0.9% normal saline (osmolality 308 mOsm/kg) actually LOWER serum sodium in a patient with SIADH or CSW whose urine osmolality is 600 mOsm/kg?',
      attendingAnswer:
        'Called "desalination": if the kidneys excrete the infused 308 mOsm of NaCl in only 500 mL of concentrated urine (at 600 mOsm/kg), the patient retains 500 mL of electrolyte-free water from every 1 L of normal saline—driving serum Na⁺ DOWN. You must give fluids more concentrated than the patient’s urine (e.g., 2%–3% HTS) or reduce natriuresis.',
    },
  },
];
