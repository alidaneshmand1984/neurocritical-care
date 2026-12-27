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
  {
    id: 'loc-medial-medullary',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Brainstem & Perforator',
    diagramId: 'medial_medulla',
    title: 'Tongue Deviation Opposite to Hemiparesis with Contralateral Proprioception Loss',
    vignette:
      'A 66-year-old man (fictional teaching case) with poorly controlled diabetes develops abrupt left arm and leg weakness (2/5, face completely spared) and profound loss of vibration and joint-position sense in his left foot and hand. Pinprick and temperature sensation are completely intact on both face and body. On tongue protrusion, the tongue deviates briskly to the RIGHT. There is no Horner syndrome, no vertigo, no hoarseness, and no limb ataxia.',
    promptQuestions: {
      sideOptions: ['Right', 'Left', 'Bilateral', 'Midline'],
      structureOptions: [
        'Ventromedial medulla (pyramid + medial lemniscus + CN XII rootlets)',
        'Dorsolateral medulla (Wallenberg)',
        'Right internal capsule posterior limb',
        'Ventral pons (Millard-Gubler)',
      ],
      territoryOptions: [
        'Anterior spinal artery (ASA) / paramedian vertebral branches',
        'Posterior inferior cerebellar artery (PICA)',
        'Anterior inferior cerebellar artery (AICA)',
        'Middle cerebral artery lenticulostriates',
      ],
    },
    answer: {
      side: 'Right',
      structure: 'Ventromedial medulla (pyramid + medial lemniscus + CN XII rootlets)',
      territory: 'Anterior spinal artery (ASA) / paramedian vertebral branches',
    },
    closestAlternative: 'Right lateral medullary (Wallenberg) syndrome or right hemispheric capsular lacune',
    distinguishingFinding:
      'Ipsilateral lower motor neuron CN XII palsy (tongue deviates TOWARD the lesion, opposite the hemiparesis!) PLUS contralateral dorsal-column (vibration/proprioception) loss WITH completely preserved facial sensation and pain/temperature. A capsular lacune causes contralateral (UMN) tongue deviation on the SAME side as the hemiparesis and typically includes contralateral lower facial droop.',
    keyTracts: [
      'Right medullary pyramid (corticospinal tract above decussation) → contralateral (left) face-sparing hemiparesis',
      'Right medial lemniscus (already crossed at internal arcuate fibers) → contralateral (left) vibration & proprioception loss',
      'Right intramedullary hypoglossal (CN XII) nerve rootlets → ipsilateral (right) LMN tongue weakness (deviates right)',
    ],
    diagramAttribution:
      'Original Neurocritical Care vector cross-section (CC BY 4.0); medial medullary tracts verified against Gray’s Anatomy & Blumenfeld Neuroanatomy.',
    teachOnRounds: {
      fellowQuestion:
        'Why does bilateral medial medullary infarction create the classic "heart-shaped" DWI sign on axial MRI, and what lethal airway complication must the neuro-ICU anticipate?',
      attendingAnswer:
        'Paired paramedian infarcts involving both pyramids, medial lemnisci, and medial tegmentum trace the exact silhouette of a heart on axial DWI. Bilateral hypoglossal and corticobulbar involvement produces severe flaccid quadriplegia, complete anarthria, and catastrophic upper-airway/secretion failure requiring early elective intubation.',
    },
  },
  {
    id: 'loc-aica-pons',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Brainstem & Perforator',
    diagramId: 'lateral_pons_aica',
    title: 'Sudden Unilateral Deafness, Complete Facial Palsy, and Crossed Pain–Temp Loss',
    vignette:
      'A 61-year-old woman (fictional teaching case) with hypertension and vertebral-basilar atherosclerosis presents with abrupt severe vertigo, vomiting, and sudden complete loss of hearing in her left ear. Exam shows complete left facial weakness (unable to wrinkle left forehead or close left eye), absent left corneal reflex, left facial pinprick loss, right arm/leg pinprick loss, left Horner syndrome, and left limb dysmetria. Voice and palatal elevation are completely normal.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Dorsolateral caudal pons + inner ear labyrinth (AICA syndrome)',
        'Dorsolateral medulla (Wallenberg / PICA)',
        'Cerebellopontine angle vestibular schwannoma',
        'Left peripheral Bell palsy + labyrinthitis',
      ],
      territoryOptions: [
        'Left anterior inferior cerebellar artery (AICA)',
        'Left posterior inferior cerebellar artery (PICA)',
        'Left superior cerebellar artery (SCA)',
        'Left anterior spinal artery',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Dorsolateral caudal pons + inner ear labyrinth (AICA syndrome)',
      territory: 'Left anterior inferior cerebellar artery (AICA)',
    },
    closestAlternative: 'Left lateral medullary (Wallenberg / PICA) syndrome',
    distinguishingFinding:
      'Ipsilateral LMN facial palsy (CN VII nucleus/fascicle) AND acute ipsilateral sensorineural deafness/tinnitus (labyrinthine/internal auditory artery branch of AICA + cochlear nuclei), WITH spared voice/swallowing (nucleus ambiguus sits lower in medulla). Remember: sudden deafness + vertigo + positive head-impulse test can STILL be a central AICA stroke ("HINTS plus" hearing check)!',
    keyTracts: [
      'Left internal auditory (labyrinthine) artery & cochlear nuclei → sudden ipsilateral sensorineural deafness & vertigo',
      'Left facial nucleus / exiting CN VII fascicle → complete ipsilateral LMN facial paralysis (forehead + lower face)',
      'Left spinal trigeminal tract + spinothalamic tract + MCP → crossed pain/temp loss + ipsilateral ataxia & Horner',
    ],
    diagramAttribution:
      'Original Neurocritical Care vector cross-section (CC BY 4.0); caudal pontine AICA territory verified against Gray’s Anatomy & Osborn’s Brain.',
    teachOnRounds: {
      fellowQuestion:
        'Why can the bedside Head Impulse Test (part of HINTS) falsely look "peripheral" (abnormal catch-up saccade) in an AICA stroke—and how does HINTS-Plus prevent missing it?',
      attendingAnswer:
        'Because AICA gives off the internal auditory (labyrinthine) artery supplying the peripheral vestibular labyrinth AND cochlea, an AICA stroke simultaneously infarcts the peripheral vestibular end-organ (producing a "peripheral" catch-up saccade on HIT). Checking for NEW unilateral hearing loss ("HINTS-Plus") flags AICA ischemia immediately.',
    },
  },
  {
    id: 'loc-alexia-splenium',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Thalamic & Cortical',
    diagramId: 'pca_splenium',
    title: 'Inability to Read Own Handwriting with Right Hemianopia and Normal Speech',
    vignette:
      'A 68-year-old right-handed man (fictional teaching case) develops sudden difficulty reading his morning monitor alarms. Exam shows a dense right homonymous hemianopia with macular sparing. Spontaneous speech, auditory comprehension, naming of palpated objects, and repetition are completely fluent and intact. Remarkably, he writes a grammatically perfect sentence on paper—yet 10 seconds later cannot read back a single word he just wrote. Motor strength and sensation are 5/5 and intact.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Left visual cortex (calcarine) + splenium of corpus callosum',
        'Left angular gyrus (inferior parietal lobule)',
        'Left Broca area (inferior frontal gyrus)',
        'Bilateral occipital poles (Anton syndrome)',
      ],
      territoryOptions: [
        'Left posterior cerebral artery (PCA)',
        'Left middle cerebral artery inferior division (M2)',
        'Left anterior cerebral artery (pericallosal)',
        'Left anterior choroidal artery',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Left visual cortex (calcarine) + splenium of corpus callosum',
      territory: 'Left posterior cerebral artery (PCA)',
    },
    closestAlternative: 'Left angular gyrus MCA infarct (alexia WITH agraphia / Gerstmann syndrome)',
    distinguishingFinding:
      'Preserved spontaneous writing AND writing to dictation (proving the left angular gyrus language/orthographic network is completely intact!) paired with dense right homonymous hemianopia—a classic disconnection syndrome. Visual input reaches only the intact RIGHT occipital cortex but cannot cross the infarcted splenium to reach the intact LEFT angular gyrus.',
    keyTracts: [
      'Left primary visual cortex (calcarine) → right homonymous hemianopia (blinding left hemisphere directly)',
      'Splenium of corpus callosum (supplied by posterior pericallosal branch of PCA) → severs right-to-left visual transfer to left angular gyrus',
      'Spared left angular gyrus (MCA territory) → writing, speech, and tactile/letter-by-letter comprehension remain intact',
    ],
    diagramAttribution:
      'Original Neurocritical Care axial disconnection schematic (CC BY 4.0); callosal-visual pathways verified against Blumenfeld Neuroanatomy.',
    teachOnRounds: {
      fellowQuestion:
        'Why is alexia without agraphia frequently missed during a standard NIHSS exam in the emergency department or ICU?',
      attendingAnswer:
        'The standard NIHSS language card tests picture naming, repetition, and reading aloud ONLY briefly—if a patient compensates via letter-by-letter guessing or if an examiner focuses only on speech fluency and motor power (NIHSS 2–3), a disabling dominant PCA + splenial infarct can be undervalued for thrombolysis.',
    },
  },
  {
    id: 'loc-heubner',
    topicId: 'anatomy',
    relatedTopicId: 'sah',
    domain: 'Thalamic & Cortical',
    diagramId: 'heubner_caudate',
    title: 'Post-ACom Clipping Abulia and Face–Arm Weakness Sparing the Leg',
    vignette:
      'A 53-year-old right-handed woman (fictional teaching case) awakens after surgical clipping of a ruptured anterior communicating artery (ACom) aneurysm with new marked abulia (slow delayed whisper-like answers, intact repetition, poor initiation) and right lower facial droop with 3/5 right proximal arm weakness, while right leg strength is 5/5. Sensation and visual fields are intact.',
    promptQuestions: {
      sideOptions: ['Left', 'Right', 'Bilateral', 'Midline'],
      structureOptions: [
        'Head of caudate + anterior limb / genu of internal capsule',
        'Left medial frontal paracentral lobule (distal A2/A3)',
        'Left MCA superior division operculum',
        'Left posterior limb of internal capsule',
      ],
      territoryOptions: [
        'Left recurrent artery of Heubner (medial striate, A1/A2 junction)',
        'Left callosomarginal artery (distal ACA)',
        'Left lateral lenticulostriate arteries (MCA)',
        'Left anterior choroidal artery',
      ],
    },
    answer: {
      side: 'Left',
      structure: 'Head of caudate + anterior limb / genu of internal capsule',
      territory: 'Left recurrent artery of Heubner (medial striate, A1/A2 junction)',
    },
    closestAlternative: 'Distal left ACA (A2/A3) stroke or left MCA cortical stroke',
    distinguishingFinding:
      'Paradoxical ACA-territory stroke causing contralateral FACE and ARM weakness WITH SPARED LEG (reverse of classic distal ACA leg weakness!) plus caudate-frontal abulia/transcortical motor aphasia—occurring right after ACom aneurysm clipping/coiling because the recurrent artery of Heubner arises near the A1–A2/ACom junction and courses back laterally to supply the caudate head and anterior limb/genu of the internal capsule.',
    keyTracts: [
      'Head of left caudate & frontostriatal loops → abulia, apathy, transcortical motor aphasia (preserved repetition)',
      'Anterior limb & genu of internal capsule (corticobulbar + anterior corticospinal fibers) → contralateral face and proximal arm weakness sparing the leg',
      'Vulnerability at A1–A2/ACom junction → classic iatrogenic/vasospasm pitfall after ACom aneurysm clipping or coiling',
    ],
    diagramAttribution:
      'Original Neurocritical Care axial striatocapsular schematic (CC BY 4.0); Heubner perforator territory verified against Osborn’s Brain & Rhoton Cranial Anatomy.',
    teachOnRounds: {
      fellowQuestion:
        'Why does an ACom-region perforator (Recurrent Artery of Heubner) produce face-and-arm weakness instead of the leg weakness everyone memorizes for the ACA?',
      attendingAnswer:
        'Distal cortical ACA branches supply the medial paracentral lobule (leg), whereas the Recurrent Artery of Heubner is a deep basal perforator from the A1–A2 junction supplying the caudate head, anterior putamen, and anterior limb/genu of the internal capsule (where corticobulbar face and rostral upper-extremity fibers travel).',
    },
  },
  {
    id: 'loc-sss-thrombosis',
    topicId: 'anatomy',
    relatedTopicId: 'ich',
    domain: 'Venous Drainage',
    diagramId: 'sss_parasagittal',
    title: 'Alternating Leg Weakness, Focal Motor Seizures, and Bilateral Parasagittal Hemorrhages',
    vignette:
      'A 41-year-old man (fictional teaching case) with ulcerative colitis flare presents after two focal motor seizures starting in his right foot that generalized, followed by progressive severe headache and papilledema. Exam reveals bilateral lower-extremity weakness (left leg 2/5, right leg 3/5) with brisk reflexes and extensor plantars; arms are 4+/5. CT with contrast reveals a triangular filling defect in the posterior midline sinus and bilateral high-convexity parasagittal subcortical hemorrhagic edema.',
    promptQuestions: {
      sideOptions: ['Bilateral', 'Left', 'Right', 'Midline'],
      structureOptions: [
        'Bilateral high-convexity parasagittal frontoparietal cortex (venous infarcts)',
        'Thoracic spinal cord anterior horn / ASA',
        'Left ACA pericallosal artery alone',
        'Bilateral cerebellar hemispheres',
      ],
      territoryOptions: [
        'Superior sagittal sinus (SSS) & cortical bridging veins',
        'Bilateral posterior cerebral arteries',
        'Vein of Labbé / transverse sinus',
        'Internal cerebral veins / straight sinus',
      ],
    },
    answer: {
      side: 'Bilateral',
      structure: 'Bilateral high-convexity parasagittal frontoparietal cortex (venous infarcts)',
      territory: 'Superior sagittal sinus (SSS) & cortical bridging veins',
    },
    closestAlternative: 'Acute thoracic spinal cord myelopathy or bilateral ACA arterial watershed stroke',
    distinguishingFinding:
      'Bilateral/alternating lower-extremity weakness ("cerebral paraparesis" from bilateral paracentral lobule venous congestion) WITH cortical focal motor seizures, papilledema, and the classic "empty delta" sign in the superior sagittal sinus—completely excluding a spinal cord lesion and mandating immediate anticoagulation despite parasagittal hemorrhage.',
    keyTracts: [
      'Superior sagittal sinus + cortical bridging veins → bilateral parasagittal venous hypertension and subcortical flame hemorrhages',
      'Bilateral paracentral lobules (leg motor homunculus) → asymmetric/alternating paraparesis mimicking myelopathy',
      'Impaired arachnoid granulation CSF resorption → severe intracranial hypertension and papilledema',
    ],
    diagramAttribution:
      'Original Neurocritical Care coronal venous schematic (CC BY 4.0); superior sagittal sinus & parasagittal drainage verified against Gray’s Anatomy & Osborn’s Brain.',
    teachOnRounds: {
      fellowQuestion:
        'Why do cortical venous hemorrhages from superior sagittal sinus thrombosis sit high in the parasagittal subcortical white matter ("cashew-nut" or juxtacortical sign) rather than the deep basal ganglia?',
      attendingAnswer:
        'Superior cortical bridging veins drain the high-convexity frontoparietal cortex into the superior sagittal sinus; thrombosis backs pressure into subcortical U-fiber venules right beneath the parasagittal cortex, causing juxtacortical flame hemorrhages and frequent focal seizures—never withhold anticoagulation for these venous hemorrhages.',
    },
  },
  {
    id: 'loc-azygos-aca',
    topicId: 'anatomy',
    relatedTopicId: 'ischemic_stroke',
    domain: 'Cerebrovascular Variants',
    diagramId: 'azygos_aca',
    title: 'Akinetic Mutism and Bilateral Leg Paralysis from a Single Distal ACA Occlusion',
    vignette:
      'A 57-year-old man (fictional teaching case) develops abrupt severe apathy/akinetic mutism (eyes open, tracks examiner, virtually zero spontaneous speech or movement), urinary incontinence, bilateral grasp reflexes, and dense bilateral lower-extremity paralysis (1/5 bilaterally) with preserved face and arm strength (5/5). Axial DWI shows symmetric acute infarction of BOTH medial frontal lobes and anterior cingulate gyri. CTA reveals a single unpaired midline A2 trunk arising from the ACom complex and bifurcating distally.',
    promptQuestions: {
      sideOptions: ['Bilateral', 'Left', 'Right', 'Midline'],
      structureOptions: [
        'Bilateral medial frontal lobes, cingulate gyri & paracentral lobules',
        'Bilateral paramedian thalami (Percheron)',
        'Bilateral MCA borderzone watershed',
        'Anterior spinal cord (T4 level)',
      ],
      territoryOptions: [
        'Azygos anterior cerebral artery (unpaired single A2 variant)',
        'Superior sagittal sinus thrombosis',
        'Artery of Percheron (P1 variant)',
        'Persistent primitive trigeminal artery',
      ],
    },
    answer: {
      side: 'Bilateral',
      structure: 'Bilateral medial frontal lobes, cingulate gyri & paracentral lobules',
      territory: 'Azygos anterior cerebral artery (unpaired single A2 variant)',
    },
    closestAlternative: 'Superior sagittal sinus thrombosis or cardioembolic simultaneous bilateral ACA strokes',
    distinguishingFinding:
      'Hyperacute symmetric arterial infarction confined strictly to BOTH medial frontal / anterior cingulate / paracentral ACA territories from ONE clot occluding an unpaired azygos A2 artery (rare congenital variant, ~0.3–2% of population, strongly associated with distal pericallosal/ACom aneurysms). Patent superior sagittal sinus and pure arterial ADC restriction separate it from SSS thrombosis.',
    keyTracts: [
      'Bilateral anterior cingulate & supplementary motor cortex → profound akinetic mutism (awake without motor/verbal drive)',
      'Bilateral paracentral lobules → acute cerebral paraplegia + urinary incontinence + bilateral frontal release (grasp) signs',
      'Single unpaired A2 stem (azygos ACA) → zero ACom collateral rescue for either medial hemisphere once occluded distally',
    ],
    diagramAttribution:
      'Original Neurocritical Care Circle of Willis variant schematic (CC BY 4.0); azygos ACA anatomy verified against Osborn’s Diagnostic Cerebral Angiography.',
    teachOnRounds: {
      fellowQuestion:
        'If you see an azygos ACA on CTA in an aSAH patient, what specific aneurysm location and surgical clipping hazard should immediately come to mind?',
      attendingAnswer:
        'Azygos ACA carries a markedly elevated incidence of saccular aneurysms at its distal pericallosal–callosomarginal bifurcation (due to doubled hemodynamic shear stress). Clipping or vasospasm compromising that single A2 trunk infarcts BOTH medial frontal lobes simultaneously, causing permanent akinetic mutism and paraplegia.',
    },
  },
];
