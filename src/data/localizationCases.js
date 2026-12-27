// Fictional fellowship-level neuroanatomy localization teaching cases.
// Rotates through brainstem & perforators, thalamic & cortical anatomy,
// white matter tracts, venous drainage, and cerebrovascular variants.

export const LOCALIZATION_CASES = [
  {
    id: 'loc-wallenberg',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Brainstem & Perforator',
    diagramId: 'lateral_medulla',
    title: 'Acute Vertigo, Hoarseness, and Crossed Pain–Temperature Loss',
    vignette:
      'A 56-year-old woman (fictional teaching case) develops abrupt vertigo, intractable hiccups, and rightward lateropulsion after cervical manipulation. Exam shows right ptosis (2 mm) and miosis (2 mm vs 4 mm left), right facial pinprick loss, left arm/leg pinprick loss with preserved vibration/proprioception bilaterally, hoarse voice with poor right palatal elevation, and right limb dysmetria. Facial strength and hearing are symmetric and intact. Tongue protrudes midline; strength is 5/5 throughout.',
    promptQuestions: {
      sideOptions: ['Right', 'Left', 'Bilateral', 'Midline'],
      structureOptions: [
        'Dorsolateral medulla (Wallenberg)',
        'Dorsolateral caudal pons (AICA)',
        'Medial medulla (Dejerine)',
        'Ventrolateral midbrain',
      ],
      territoryOptions: [
        'PICA / distal vertebral artery',
        'Anterior inferior cerebellar artery (AICA)',
        'Anterior spinal artery (ASA)',
        'Superior cerebellar artery (SCA)',
      ],
    },
    answer: {
      side: 'Right',
      structure: 'Dorsolateral medulla (Wallenberg)',
      territory: 'PICA / distal vertebral artery',
    },
    closestAlternative: 'Right lateral pontine (AICA) syndrome',
    distinguishingFinding:
      'Hoarseness and impaired right palatal elevation (nucleus ambiguus, CN IX/X) WITH completely spared ipsilateral facial motor strength (CN VII) and spared ipsilateral hearing (CN VIII cochlear nuclei). AICA/lateral pontine infarcts produce ipsilateral LMN facial palsy and sensorineural deafness while sparing nucleus ambiguus and rarely causing severe dysphagia/hoarseness.',
    keyTracts: [
      'Ipsilateral spinal trigeminal nucleus/tract → right facial pain/temp loss',
      'Ipsilateral spinothalamic tract → left body pain/temp loss',
      'Ipsilateral descending sympathetic fibers → right Horner syndrome',
      'Ipsilateral nucleus ambiguus → hoarseness, dysphagia, diminished gag',
      'Ipsilateral inferior cerebellar peduncle & vestibular nuclei → right ataxia, lateropulsion, vertigo',
    ],
    diagramAttribution:
      'Original Neurocritical Care vector cross-section (CC BY 4.0); medullary tracts verified against Gray’s Anatomy & Blumenfeld Neuroanatomy.',
    teachOnRounds: {
      fellowQuestion:
        'Why is vertebral artery dissection (rather than isolated PICA occlusion) the most common vascular etiology of lateral medullary syndrome, and why can an early DWI-MRI be falsely negative?',
      attendingAnswer:
        'Most lateral medullary infarcts result from distal V4 vertebral artery occlusion/dissection compromising penetrating medullary branches directly (not just PICA proper), so always image the cervical/intracranial vertebral arteries on CTA/MRA. Small brainstem DWI lesions can be falsely negative in the first 24–48 hours due to thin-slice volume averaging and susceptibility artifact near the skull base.',
    },
  },
  {
    id: 'loc-one-and-half',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'White Matter Tracts',
    diagramId: 'pons_one_and_half',
    title: 'Isolated Single-Eye Abduction with Contralateral Nystagmus',
    vignette:
      'A 67-year-old man (fictional teaching case) with poorly controlled hypertension awakens with horizontal diplopia. On rightward gaze, neither eye crosses midline (complete conjugate rightward gaze palsy; oculocephalic maneuver also fails to move eyes rightward). On leftward gaze, the left eye abducts fully with coarse horizontal abducting nystagmus while the right eye fails to adduct past midline. Convergence is intact. Vertical gaze is full. There is mild right LMN facial weakness (forehead + lower face) and no limb weakness.',
    promptQuestions: {
      sideOptions: ['Right', 'Left', 'Bilateral', 'Midline'],
      structureOptions: [
        'Dorsal pontine tegmentum (PPRF/CN VI nucleus + ipsilateral MLF)',
        'Midbrain pretectal area & rostral interstitial MLF',
        'Bilateral medial longitudinal fasciculi alone',
        'Cavernous sinus (CN III + CN VI)',
      ],
      territoryOptions: [
        'Paramedian pontine perforators of basilar artery',
        'Posterior cerebral artery P1 perforators',
        'Internal carotid artery meningohypophyseal trunk',
        'Posterior inferior cerebellar artery (PICA)',
      ],
    },
    answer: {
      side: 'Right',
      structure: 'Dorsal pontine tegmentum (PPRF/CN VI nucleus + ipsilateral MLF)',
      territory: 'Paramedian pontine perforators of basilar artery',
    },
    closestAlternative: 'Bilateral internuclear ophthalmoplegia (WEBINO) or isolated right CN VI nuclear palsy',
    distinguishingFinding:
      'Loss of ALL rightward conjugate eye movements (failing even vestibulo-ocular reflex, proving CN VI nucleus/PPRF involvement) PLUS loss of right eye adduction on leftward gaze (ipsilateral right MLF), leaving ONLY left eye abduction ("one-and-a-half" + right CN VII genu = eight-and-a-half syndrome). Isolated right CN VI nucleus lesion spares right adduction on left gaze; bilateral INO preserves abduction in BOTH eyes.',
    keyTracts: [
      'Right abducens nucleus (and/or PPRF) → complete conjugate ipsilateral (rightward) gaze palsy',
      'Right medial longitudinal fasciculus (MLF) → right INO (impaired right adduction on leftward gaze + left abducting nystagmus)',
      'Right CN VII genu looping dorsally around CN VI nucleus → ipsilateral LMN facial palsy (making this an "eight-and-a-half" syndrome)',
    ],
    diagramAttribution:
      'Original Neurocritical Care vector cross-section (CC BY 4.0); dorsal pontine tegmentum landmarks verified against Gray’s Anatomy & Leigh/Zee Neurology of Eye Movements.',
    teachOnRounds: {
      fellowQuestion:
        'At the bedside, how does the oculocephalic (doll’s eyes) reflex distinguish an isolated PPRF lesion from an abducens nucleus lesion in one-and-a-half syndrome?',
      attendingAnswer:
        'A pure PPRF lesion abolishes ipsilateral saccades but spares the vestibulo-ocular reflex (doll’s eyes / cold calorics still drive the eyes ipsilaterally via vestibular projections directly to the CN VI nucleus). When oculocephalic testing ALSO fails to move the eyes to that side—especially with ipsilateral LMN facial palsy—the lesion involves the abducens nucleus itself.',
    },
  },
  {
    id: 'loc-percheron',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Thalamic & Cortical',
    diagramId: 'percheron_thalamus',
    title: 'Hyperacute Coma with Vertical Gaze Palsy and Bilateral Thalamic DWI Restriction',
    vignette:
      'A 62-year-old man (fictional teaching case) with paroxysmal atrial fibrillation is found acutely unresponsive 90 minutes after last seen well. Exam shows fluctuating stupor (GCS 7), bilateral upgaze and downgaze palsy not overcome by vertical oculocephalic testing, skew deviation, anisocoria (right pupil 4.5 mm sluggish, left 3 mm reactive), and preserved symmetric withdrawal to pain in all four extremities. Initial non-contrast head CT is unremarkable; CTV shows patent straight sinus and internal cerebral veins.',
    promptQuestions: {
      sideOptions: ['Bilateral', 'Right', 'Left', 'Midline'],
      structureOptions: [
        'Bilateral paramedian thalami + rostral midbrain tegmentum',
        'Bilateral ventrolateral thalami (thalamogeniculate)',
        'Bilateral medial temporal lobes + hippocampus',
        'Ventral pons (locked-in syndrome)',
      ],
      territoryOptions: [
        'Artery of Percheron (single-trunk P1 perforator variant)',
        'Internal cerebral veins / straight sinus',
        'Anterior choroidal arteries',
        'Basilar artery paramedian pontine branches',
      ],
    },
    answer: {
      side: 'Bilateral',
      structure: 'Bilateral paramedian thalami + rostral midbrain tegmentum',
      territory: 'Artery of Percheron (single-trunk P1 perforator variant)',
    },
    closestAlternative: 'Deep cerebral venous thrombosis (internal cerebral veins / straight sinus)',
    distinguishingFinding:
      'Hyperacute stroke-like onset (minutes) PLUS vertical gaze palsy and pupillary/oculomotor signs from rostral midbrain (riMLF / CN III nucleus) extension, WITH patent deep cerebral veins on CTV. Deep venous thrombosis typically evolves subacutely over days with headache, hemorrhagic vasogenic edema extending into basal ganglia/internal capsules, and absent flow/clot in the internal cerebral veins or straight sinus.',
    keyTracts: [
      'Bilateral intralaminar & dorsomedial thalamic nuclei → acute coma/hypersomnolence and subsequent amnestic/behavioral syndrome',
      'Rostral interstitial nucleus of MLF (riMLF) & posterior commissure → vertical gaze palsy',
      'Midbrain periaqueductal / CN III nuclear complex → anisocoria, ptosis, skew deviation ("V-sign" on axial midbrain FLAIR/DWI)',
    ],
    diagramAttribution:
      'Original Neurocritical Care anatomical schematic (CC BY 4.0); paramedian thalamic perforator anatomy verified against Osborn’s Brain & Schmahmann thalamic vascular atlas.',
    teachOnRounds: {
      fellowQuestion:
        'Because early head CT is normal and the artery of Percheron is too small to resolve reliably on routine CTA, what bedside trap delays IV thrombolysis in these patients?',
      attendingAnswer:
        'Fluctuating coma without dense hemiparesis frequently gets misattributed to toxic-metabolic encephalopathy or nonconvulsive status epilepticus, causing teams to miss the IV thrombolysis window. Always test vertical gaze/oculomotor function in unexplained sudden coma, and obtain urgent MRI/DWI (or perfusion) if clinical suspicion is high.',
    },
  },
  {
    id: 'loc-vein-labbe',
    topicId: 'anatomy',
    relatedTopicId: 'ich',
    domain: 'Venous Drainage',
    diagramId: 'vein_of_labbe',
    title: 'Severe Headache, Wernicke-Like Aphasia, and Non-Arterial Temporal Hemorrhage',
    vignette:
      'A 34-year-old woman (fictional teaching case), 10 days postpartum, presents with 3 days of worsening left retroauricular headache followed by a focal-to-bilateral tonic-clonic seizure. Post-ictally she has fluent paraphasic aphasia, impaired comprehension, and right superior quadrantanopia, with 5/5 limb strength. Non-contrast CT shows a 24 mL hemorrhagic edema focus in the posterior-inferior left temporal lobe crossing the MCA–PCA watershed, with a linear hyperdensity along the left lateral tentorium/transverse sinus.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Posterior-inferior temporal lobe + Meyer’s loop (venous hemorrhagic infarct)',
        'Superior division MCA frontoparietal operculum',
        'Basal ganglia / putamen hypertensive ICH',
        'Medial occipital calcarine cortex',
      ],
      territoryOptions: [
        'Vein of Labbé (inferior anastomotic vein) / transverse sinus',
        'Inferior division of left middle cerebral artery (M2)',
        'Left posterior cerebral artery (P2/P3)',
        'Superior sagittal sinus / vein of Trolard',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Posterior-inferior temporal lobe + Meyer’s loop (venous hemorrhagic infarct)',
      territory: 'Vein of Labbé (inferior anastomotic vein) / transverse sinus',
    },
    closestAlternative: 'Left inferior-division MCA (M2) ischemic stroke with hemorrhagic transformation',
    distinguishingFinding:
      'Hemorrhagic vasogenic edema that disrespects arterial boundaries (spanning posterior-inferior temporal MCA and PCA territories), preceded by subacute progressive headache and early seizure in a prothrombotic postpartum state, with hyperdense left transverse sinus/vein of Labbé cord sign. Recognizing venous etiology mandates therapeutic anticoagulation DESPITE intraparenchymal hemorrhage.',
    keyTracts: [
      'Left posterior superior/middle temporal gyri (Wernicke area) → fluent receptive aphasia',
      'Left Meyer’s loop (inferior optic radiation in temporal lobe) → right superior homonymous quadrantanopia ("pie in the sky")',
      'Vein of Labbé bridges Sylvian vein to transverse sinus → occlusion produces focal temporal venous hypertension, hemorrhage, and rapid uncal herniation risk',
    ],
    diagramAttribution:
      'Original Neurocritical Care venous schematic (CC BY 4.0); superficial cerebral venous drainage verified against Gray’s Anatomy & Osborn’s Brain.',
    teachOnRounds: {
      fellowQuestion:
        'Why do Vein of Labbé hemorrhagic venous infarcts require closer hourly neurologic/pupillary surveillance than similarly sized frontal venous infarcts?',
      attendingAnswer:
        'Because the temporal lobe sits immediately adjacent to the tentorial incisura, modest expansion of temporal venous edema/hemorrhage causes rapid uncal herniation and midbrain compression before global ICP necessarily spikes. Anticoagulation remains first-line even with venous hemorrhage, with low threshold for surgical decompression if uncal herniation threatens.',
    },
  },
  {
    id: 'loc-fetal-pca',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Cerebrovascular Variants',
    diagramId: 'fetal_pca',
    title: 'Simultaneous MCA Cortical Deficit and Homonymous Hemianopia from One Carotid',
    vignette:
      'A 71-year-old man (fictional teaching case) presents acutely with left hemiparesis (face/arm > leg), left hemispatial neglect, rightward gaze preference, AND dense left homonymous hemianopia to blink-to-threat. DWI reveals acute restricted diffusion simultaneously involving the right MCA superior/inferior divisions AND the right medial occipital cortex/splenium. CTA shows a 90% ulcerated proximal right ICA stenosis with a robust right PComA directly continuing into the right P2 segment and an absent right P1 segment; basilar artery is normal.',
    promptQuestions: {
      sideOptions: ['Right', 'Left', 'Bilateral', 'Midline'],
      structureOptions: [
        'Right MCA territory + right PCA occipital territory from single ICA source',
        'Right anterior choroidal territory alone',
        'Bilateral watershed borderzone infarcts',
        'Top-of-the-basilar embolic shower',
      ],
      territoryOptions: [
        'Right ICA supplying MCA + persistent right fetal-type PCA',
        'Cardioembolic shower to independent ICA and basilar circulations',
        'Right vertebral artery dissection',
        'Azygos anterior cerebral artery variant',
      ],
    },
    answer: {
      side: 'Right',
      structure: 'Right MCA territory + right PCA occipital territory from single ICA source',
      territory: 'Right ICA supplying MCA + persistent right fetal-type PCA',
    },
    closestAlternative: 'Proximal cardioembolic multi-territory stroke (affecting anterior + posterior circulations independently)',
    distinguishingFinding:
      'Absent/hypoplastic ipsilateral P1 segment with direct continuation of the PComA into the PCA (complete fetal PCA, present in ~15–25% of adults) converts the occipital lobe into an ANTERIOR-circulation territory supplied by the ipsilateral ICA. Failing to recognize a fetal PCA leads to misclassifying symptomatic carotid stenosis as "multi-territory cardioembolism" and missing urgent carotid revascularization (CEA/CAS).',
    keyTracts: [
      'Right ICA → right MCA (left face/arm weakness, neglect, gaze preference)',
      'Right ICA → enlarged PComA → right fetal PCA (right calcarine cortex → dense left homonymous hemianopia)',
      'Absent right P1 prevents leptomeningeal/basilar collateral rescue during ipsilateral ICA occlusion—worsening malignant edema risk',
    ],
    diagramAttribution:
      'Original Neurocritical Care Circle of Willis schematic (CC BY 4.0); fetal PCA variant anatomy verified against Osborn’s Diagnostic Cerebral Angiography.',
    teachOnRounds: {
      fellowQuestion:
        'Beyond diagnosing symptomatic carotid disease instead of cardioembolism, how does a complete fetal PCA alter your neuro-ICU malignant edema vigilance during a right ICA/MCA occlusion?',
      attendingAnswer:
        'Because the ipsilateral PCA territory loses basilar collateral supply when P1 is absent, a proximal ICA or carotid-T occlusion infarcts BOTH the MCA and PCA territories simultaneously ("holohemispheric" swelling), dramatically accelerating space-occupying edema and early herniation risk.',
    },
  },
  {
    id: 'loc-claude',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Brainstem & Perforator',
    diagramId: 'midbrain_claude',
    title: 'Ipsilateral CN III Palsy with Contralateral Limb Ataxia (No Hemiparesis)',
    vignette:
      'A 59-year-old man (fictional teaching case) with diabetes and hypertension develops sudden binocular vertical/horizontal diplopia and clumsiness of his right hand. Exam shows left complete ptosis, left eye positioned "down and out" with a 5.5 mm poorly reactive left pupil, and marked right arm/leg dysmetria with intention tremor on finger-nose-finger and heel-shin testing. Motor strength is 5/5 symmetrically in all limbs, plantar responses are flexor, and sensation is intact.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Midbrain tegmentum: CN III fascicle + red nucleus / SCP (Claude)',
        'Ventral midbrain: CN III fascicle + cerebral peduncle (Weber)',
        'Dorsal midbrain tectum (Parinaud)',
        'Posterior communicating artery aneurysm compression (subarachnoid CN III)',
      ],
      territoryOptions: [
        'Paramedian midbrain perforators from P1 / basilar tip',
        'Superior cerebellar artery (SCA)',
        'Posterior inferior cerebellar artery (PICA)',
        'Anterior choroidal artery',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Midbrain tegmentum: CN III fascicle + red nucleus / SCP (Claude)',
      territory: 'Paramedian midbrain perforators from P1 / basilar tip',
    },
    closestAlternative: 'Left Weber syndrome (ventral midbrain) or compressive left PComA aneurysm',
    distinguishingFinding:
      'Contralateral cerebellar ataxia (involvement of superior cerebellar peduncle fibers/red nucleus AFTER their decussation) with completely preserved 5/5 strength (sparing the ventral cerebral peduncle). Weber syndrome causes contralateral hemiparesis; a subarachnoid PComA aneurysm produces isolated pupil-involving CN III palsy WITHOUT crossed brainstem long-tract or cerebellar signs.',
    keyTracts: [
      'Left intramedullary CN III fascicle → left ptosis, down-and-out gaze, mydriasis',
      'Left red nucleus / decussated superior cerebellar peduncle (dentatorubrothalamic tract) → contralateral (right) limb ataxia/dysmetria',
      'Spared cerebral peduncle (corticospinal tract) → 5/5 strength distinguishes Claude from Weber and Benedikt (where substantia nigra/peduncle involvement adds chorea/hemiparesis)',
    ],
    diagramAttribution:
      'Original Neurocritical Care midbrain cross-section (CC BY 4.0); midbrain tegmental landmarks verified against Gray’s Anatomy & Blumenfeld Neuroanatomy.',
    teachOnRounds: {
      fellowQuestion:
        'Why does a left midbrain red nucleus / superior cerebellar peduncle lesion produce CONTRALATERAL (right) limb ataxia, whereas a left lateral medullary inferior cerebellar peduncle lesion produces IPSILATERAL (left) ataxia?',
      attendingAnswer:
        'Superior cerebellar peduncle (dentatorubrothalamic) fibers decussate in the caudal midbrain (decussation of Wernekinck) BEFORE reaching the red nucleus and VL thalamus—so a rostral/mid-midbrain tegmental lesion hits already-crossed fibers bound for left motor cortex, causing right-sided ataxia. Inferior cerebellar peduncle fibers in the medulla are uncrossed, producing ipsilateral ataxia.',
    },
  },
  {
    id: 'loc-acha',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'White Matter Tracts',
    diagramId: 'anterior_choroidal',
    title: 'Dense Hemiplegia, Hemianesthesia, and Homonymous Sectoranopia with Intact Language',
    vignette:
      'A 63-year-old right-handed man (fictional teaching case) presents with sudden dense right face/arm/leg hemiplegia (1/5 throughout), marked right hemianesthesia across all modalities, and a right homonymous visual field cut sparing the horizontal meridian (quadruple sectoranopia). Despite profound right-sided motor and sensory deficits in his dominant hemisphere, speech fluency, comprehension, naming, and repetition are completely normal. No gaze preference.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Posterior limb of internal capsule + optic tract / LGN',
        'Left MCA M1 stem (cortical + striatocapsular)',
        'Left ventral lateral thalamus (thalamogeniculate)',
        'Left basis pontis (pure motor hemiparesis)',
      ],
      territoryOptions: [
        'Left anterior choroidal artery (AChA)',
        'Left lateral lenticulostriate arteries (MCA)',
        'Left recurrent artery of Heubner (ACA)',
        'Left posterior cerebral artery (P2)',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Posterior limb of internal capsule + optic tract / LGN',
      territory: 'Left anterior choroidal artery (AChA)',
    },
    closestAlternative: 'Left lenticulostriate (MCA perforator) capsular infarct or left MCA M1 stroke',
    distinguishingFinding:
      'The classic triad of contralateral hemiplegia + hemianesthesia + contralateral homonymous visual field deficit (often horizontal-meridian-sparing sectoranopia from lateral geniculate body / optic tract involvement) WITHOUT cortical aphasia or gaze deviation. Lenticulostriate infarcts spare the optic tract/LGN; an M1 occlusion producing this degree of right hemiplegia would cause global aphasia.',
    keyTracts: [
      'Posterior two-thirds of posterior limb of internal capsule → dense contralateral hemiplegia (corticospinal) + hemianesthesia (thalamocortical)',
      'Optic tract / lateral geniculate nucleus (LGN) → contralateral homonymous hemianopia or quadruple sectoranopia (horizontal strip spared by lateral posterior choroidal artery)',
      'Intact dominant perisylvian cortex → preserved language excludes large left MCA stem occlusion',
    ],
    diagramAttribution:
      'Original Neurocritical Care axial capsular schematic (CC BY 4.0); AChA vascular territory verified against Osborn’s Brain & Tatu cerebral vascular atlas.',
    teachOnRounds: {
      fellowQuestion:
        'Why do anterior choroidal artery infarcts carry a notoriously high risk of early neurological deterioration (stuttering progression over 24–72 hours) even when initial CTA shows no large-vessel occlusion?',
      attendingAnswer:
        'The AChA is a long, narrow-caliber end-artery arising directly from the supraclinoid ICA with sparse leptomeningeal collateralization. Branch atheromatous disease at its ICA ostium causes progressive ostial thrombosis ("capsular warning" progression)—prompting vigilance against permissive hypotension and careful volume/BP maintenance.',
    },
  },
  {
    id: 'loc-deep-venous',
    topicId: 'anatomy',
    relatedTopicId: 'ich',
    domain: 'Venous Drainage',
    diagramId: 'deep_venous_system',
    title: 'Subacute Encephalopathy, Bilateral Thalamic–Basal Ganglia Edema, and Straight Sinus Cord',
    vignette:
      'A 29-year-old woman (fictional teaching case) using combined oral contraceptives develops 5 days of holocranial headache and progressive somnolence, abulia, and bilateral extensor posturing. Fundoscopy shows bilateral papilledema. Non-contrast CT shows symmetric bilateral thalamic hypodensity extending into the internal capsules and caudate/lentiform nuclei, small petechial left thalamic hemorrhage, and a markedly hyperdense straight sinus and vein of Galen.',
    promptQuestions: {
      sideOptions: ['Bilateral', 'Right', 'Left', 'Midline'],
      structureOptions: [
        'Bilateral thalami + basal ganglia (deep venous congestive edema)',
        'Bilateral paramedian thalami + midbrain (Artery of Percheron)',
        'Bilateral medial temporal lobes (HSV encephalitis)',
        'Central pons (osmotic demyelination)',
      ],
      territoryOptions: [
        'Internal cerebral veins / Vein of Galen / Straight sinus',
        'Artery of Percheron (P1 variant)',
        'Superior sagittal sinus alone',
        'Top of the basilar artery',
      ],
    },
    answer: {
      side: 'Bilateral',
      structure: 'Bilateral thalami + basal ganglia (deep venous congestive edema)',
      territory: 'Internal cerebral veins / Vein of Galen / Straight sinus',
    },
    closestAlternative: 'Artery of Percheron ischemic stroke (or top-of-basilar occlusion)',
    distinguishingFinding:
      'Subacute 5-day progression with papilledema, edema extending beyond the paramedian thalamus into the basal ganglia/internal capsules, petechial venous hemorrhage, and a hyperdense straight sinus / internal cerebral veins. Deep cerebral venous thrombosis requires immediate therapeutic anticoagulation (UFH/LMWH) and neuro-ICU readiness for acute obstructive hydrocephalus or endovascular venous thrombectomy if deteriorating.',
    keyTracts: [
      'Internal cerebral veins → Vein of Galen → Straight sinus drain bilateral thalami, striate nuclei, and deep white matter',
      'Elevated deep venous pressure → bilateral vasogenic + cytotoxic edema with high risk of third-ventricular compression and acute hydrocephalus',
      'Prompt anticoagulation frequently achieves remarkable recovery because much of the early T2/FLAIR signal represents reversible vasogenic venous congestion rather than completed infarction',
    ],
    diagramAttribution:
      'Original Neurocritical Care deep venous schematic (CC BY 4.0); deep cerebral venous drainage verified against Gray’s Anatomy & Osborn’s Brain.',
    teachOnRounds: {
      fellowQuestion:
        'Why does MRI ADC mapping in deep cerebral venous thrombosis look different from an Artery of Percheron arterial stroke, and how does that inform early prognostication?',
      attendingAnswer:
        'Arterial Percheron stroke shows sharply demarcated cytotoxic restriction (low ADC) that progresses to tissue necrosis. Deep venous thrombosis produces predominantly vasogenic edema (normal or elevated ADC) with patchy restriction—meaning severe early coma and dramatic bilateral thalamic FLAIR hyperintensity can still recover substantially once venous outflow is restored with anticoagulation; avoid premature withdrawal of life-sustaining therapy.',
    },
  },
];
