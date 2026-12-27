export const TOPICS = [
  { id: 'ischemic_stroke', label: 'Ischemic Stroke', short: 'AIS', group: 'Neurocritical Care' },
  { id: 'ich', label: 'Intracerebral Hemorrhage', short: 'ICH', group: 'Neurocritical Care' },
  { id: 'sah', label: 'Subarachnoid Hemorrhage', short: 'aSAH', group: 'Neurocritical Care' },
  { id: 'tbi', label: 'Traumatic Brain Injury', short: 'TBI', group: 'Neurocritical Care' },
  { id: 'status_epilepticus', label: 'Status Epilepticus', short: 'SE', group: 'Neurocritical Care' },
  { id: 'cardiac_arrest', label: 'Post-Cardiac Arrest Care', short: 'PCAC', group: 'Neurocritical Care' },
  { id: 'neuromuscular', label: 'Neuromuscular Respiratory Failure', short: 'NM-RF', group: 'Neurocritical Care' },
  { id: 'cns_infections', label: 'CNS Infections', short: 'CNS-ID', group: 'Neurocritical Care' },
  { id: 'brain_death', label: 'Brain Death / DNC', short: 'BD/DNC', group: 'Neurocritical Care' },
  { id: 'anatomy', label: 'Neuroanatomy & Vascular', short: 'Anatomy', group: 'Neuroanatomy' },
  { id: 'general_icu', label: 'General ICU & Neuromonitoring', short: 'ICU/Phys', group: 'Critical Care' },
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const EVIDENCE_TYPES = [
  { id: 'all', label: 'All Evidence & Cards' },
  { id: 'Weekly Live PubMed', label: 'Weekly Live PubMed' },
  { id: 'Randomized Trial', label: 'Randomized Trials' },
  { id: 'Practice Guideline', label: 'Practice Guidelines' },
  { id: 'Foundational Review', label: 'Foundational Reviews' },
  { id: 'Localization Case', label: 'Localization Cases' },
  { id: 'Bedside Pearl', label: 'Bedside Pearls' },
];

export const ANATOMY_DOMAINS = [
  'Brainstem & Perforator',
  'Thalamic & Cortical',
  'White Matter Tracts',
  'Venous Drainage',
  'Cerebrovascular Variants',
];

export const PEARL_DOMAINS = [
  'ICP Waveforms',
  'EVD Interpretation',
  'Ventilation & PaCO₂',
  'Sodium & Osmolality',
  'Shock & Vasopressors',
  'EEG & IIC',
  'Sedation',
  'Neuromonitoring',
  'Neuromuscular ICU',
];
