// Official NCBI PubMed E-utilities evidence pipeline
// Retrieves recent neurocritical care publications, parses verified XML metadata
// and abstracts, and ranks by study design, clinical relevance, and recency.

const EUTILS_BASE = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const TOOL_NAME = 'NeurocriticalCareCME';
const CACHE_TTL_MS = 15 * 60 * 1000;

const cache = new Map();
let lastSuccessfulSearchIso = null;

const TOPIC_TERMS = {
  all: '("neurocritical care"[MeSH Terms] OR "intracerebral hemorrhage"[Title] OR "subarachnoid hemorrhage"[Title] OR "traumatic brain injury"[Title] OR "status epilepticus"[Title] OR "ischemic stroke"[Title] OR "cardiac arrest"[Title] OR "brain death"[Title] OR "Guillain-Barre"[Title] OR "myasthenia gravis"[Title] OR "bacterial meningitis"[Title])',
  ischemic_stroke: '("ischemic stroke"[Title] OR "thrombectomy"[Title] OR "tenecteplase"[Title] OR "basilar"[Title])',
  ich: '("intracerebral hemorrhage"[Title] OR "intracerebral haemorrhage"[Title])',
  sah: '("subarachnoid hemorrhage"[Title] OR "subarachnoid haemorrhage"[Title] OR "delayed cerebral ischemia"[Title])',
  tbi: '("traumatic brain injury"[Title] OR "intracranial pressure"[Title] OR "brain tissue oxygen"[Title])',
  status_epilepticus: '("status epilepticus"[Title] OR "refractory status epilepticus"[Title] OR "ictal-interictal"[Title])',
  cardiac_arrest: '("cardiac arrest"[Title] AND ("targeted temperature"[Title/Abstract] OR "neuroprognostication"[Title/Abstract] OR "coma"[Title/Abstract] OR "EEG"[Title/Abstract]))',
  neuromuscular: '("Guillain-Barre"[Title] OR "myasthenia gravis"[Title] OR "myasthenic crisis"[Title] OR "neuromuscular respiratory failure"[Title])',
  cns_infections: '("bacterial meningitis"[Title] OR "encephalitis"[Title] OR "ventriculitis"[Title] OR "brain abscess"[Title])',
  brain_death: '("brain death"[Title] OR "death by neurologic criteria"[Title])',
};

const TIER1_JOURNALS = new Map([
  ['n engl j med', 30],
  ['lancet', 30],
  ['jama', 29],
  ['lancet neurol', 28],
  ['jama neurol', 26],
  ['stroke', 25],
  ['intensive care med', 25],
  ['neurology', 24],
  ['ann neurol', 24],
  ['crit care med', 23],
  ['neurocrit care', 24],
  ['am j respir crit care med', 23],
  ['crit care', 21],
  ['eur j neurol', 20],
  ['j neurosurg', 20],
  ['j neurol neurosurg psychiatry', 22],
  ['resuscitation', 20],
]);

const DESIGN_WEIGHTS = [
  { type: 'Practice Guideline', match: /practice guideline|guideline|consensus/i, weight: 45 },
  { type: 'Randomized Trial', match: /randomized controlled trial|randomised controlled trial|clinical trial, phase iii/i, weight: 40 },
  { type: 'Systematic Review', match: /systematic review|meta-analysis/i, weight: 30 },
  { type: 'Observational Study', match: /observational study|multicenter study|comparative study|cohort/i, weight: 18 },
];

const CLINICAL_KEYWORDS = [
  'intracerebral', 'subarachnoid', 'thrombectomy', 'thrombolysis', 'tenecteplase',
  'status epilepticus', 'traumatic brain injury', 'intracranial pressure', 'pbto2',
  'transfusion', 'cardiac arrest', 'hypothermia', 'normothermia', 'brain death',
  'neurologic criteria', 'guillain', 'myasthenia', 'meningitis', 'ventriculitis',
  'decompressive craniectomy', 'andexanet', 'hematoma', 'vasospasm', 'delayed cerebral',
  'external ventricular drain', 'hypertonic', 'sedation', 'eeg',
];

function decodeXmlEntities(str = '') {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function stripTags(xml = '') {
  return decodeXmlEntities(xml.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

function extractFirst(xml, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = xml.match(re);
  return m ? m[1] : '';
}

function extractAll(xml, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(xml)) !== null) {
    out.push(m[0]);
  }
  return out;
}

function parsePubmedXml(xmlText) {
  const articleBlocks = extractAll(xmlText, 'PubmedArticle');
  const parsed = [];

  for (const block of articleBlocks) {
    const medline = extractFirst(block, 'MedlineCitation');
    const pubmedData = extractFirst(block, 'PubmedData');
    const articleXml = extractFirst(medline, 'Article');

    const pmid = stripTags(extractFirst(medline, 'PMID'));
    if (!pmid) continue;

    const title = stripTags(extractFirst(articleXml, 'ArticleTitle'));
    const journalXml = extractFirst(articleXml, 'Journal');
    const journal =
      stripTags(extractFirst(journalXml, 'ISOAbbreviation')) ||
      stripTags(extractFirst(journalXml, 'Title')) ||
      'PubMed Indexed Journal';

    const pubDateXml = extractFirst(journalXml, 'PubDate');
    const year = stripTags(extractFirst(pubDateXml, 'Year')) || stripTags(extractFirst(pubDateXml, 'MedlineDate')).slice(0, 4);
    const month = stripTags(extractFirst(pubDateXml, 'Month'));
    const day = stripTags(extractFirst(pubDateXml, 'Day'));
    const pubDate = [year, month, day].filter(Boolean).join(' ') || 'Date unavailable';

    // Direct ArticleIdList inside PubmedData ONLY (avoids ReferenceList DOIs)
    const pubmedDataNoRefs = pubmedData.replace(/<ReferenceList[\s\S]*?<\/ReferenceList>/gi, '');
    const idListXml = extractFirst(pubmedDataNoRefs, 'ArticleIdList');
    const doiMatch = idListXml.match(/<ArticleId\s+IdType="doi"[^>]*>([\s\S]*?)<\/ArticleId>/i);
    const doi = doiMatch ? stripTags(doiMatch[1]) : '';

    // Publication types
    const pubTypeList = extractFirst(articleXml, 'PublicationTypeList');
    const pubTypes = extractAll(pubTypeList, 'PublicationType').map((t) => stripTags(t));

    // Authors (first 3)
    const authorListXml = extractFirst(articleXml, 'AuthorList');
    const authorBlocks = extractAll(authorListXml, 'Author').slice(0, 3);
    const authors = authorBlocks
      .map((ab) => {
        const last = stripTags(extractFirst(ab, 'LastName')) || stripTags(extractFirst(ab, 'CollectiveName'));
        const ini = stripTags(extractFirst(ab, 'Initials'));
        return [last, ini].filter(Boolean).join(' ');
      })
      .filter(Boolean);

    // Structured or unstructured abstract
    const abstractXml = extractFirst(articleXml, 'Abstract');
    const abstractMatches = [...abstractXml.matchAll(/<AbstractText([^>]*)>([\s\S]*?)<\/AbstractText>/gi)];
    const abstractSections = abstractMatches.map((m) => {
      const attrs = m[1] || '';
      const labelMatch = attrs.match(/Label="([^"]+)"/i);
      return {
        label: labelMatch ? decodeXmlEntities(labelMatch[1]) : '',
        text: stripTags(m[2]),
      };
    });
    const abstractText = abstractSections
      .map((s) => (s.label ? `${s.label}: ${s.text}` : s.text))
      .join('\n');

    // Classify design & compute transparent ranking score
    const combinedTypeStr = `${pubTypes.join(' ')} ${title}`;
    let studyDesign = 'Observational / Clinical Study';
    let designScore = 14;
    for (const d of DESIGN_WEIGHTS) {
      if (d.match.test(combinedTypeStr)) {
        studyDesign = d.type;
        designScore = d.weight;
        break;
      }
    }

    const journalKey = journal.toLowerCase().replace(/\./g, '').trim();
    const journalScore = TIER1_JOURNALS.get(journalKey) ?? 10;

    const lowerText = `${title} ${abstractText}`.toLowerCase();
    const keywordHits = CLINICAL_KEYWORDS.filter((kw) => lowerText.includes(kw)).length;
    const relevanceScore = Math.min(20, keywordHits * 4);

    // Parse approximate timestamp for recency
    const parsedTime = Date.parse(`${month || 'Jan'} ${day || '1'}, ${year || '2020'}`);
    const ageDays = Number.isFinite(parsedTime)
      ? Math.max(0, (Date.now() - parsedTime) / (1000 * 60 * 60 * 24))
      : 365;
    let recencyScore = 8;
    if (ageDays <= 90) recencyScore = 25;
    else if (ageDays <= 180) recencyScore = 20;
    else if (ageDays <= 365) recencyScore = 15;
    else if (ageDays <= 730) recencyScore = 11;

    const hasAbstract = abstractText.length > 80;
    const rankScore = designScore + journalScore + relevanceScore + recencyScore + (hasAbstract ? 5 : -10);

    parsed.push({
      pmid,
      doi: doi || null,
      pubmedUrl: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
      doiUrl: doi ? `https://doi.org/${doi}` : null,
      title,
      journal,
      pubDate,
      authors,
      pubTypes,
      studyDesign,
      hasAbstract,
      summaryBasis: hasAbstract ? 'PubMed Abstract (live E-utilities XML)' : 'PubMed Citation Metadata Only (no abstract indexed)',
      abstractSections,
      abstractText,
      ranking: {
        total: rankScore,
        designScore,
        journalScore,
        relevanceScore,
        recencyScore,
      },
    });
  }

  return parsed.sort((a, b) => b.ranking.total - a.ranking.total);
}

export async function searchRecentPubmed({ topic = 'all', customQuery = '', retmax = 12, simulateFailure = false, simulateEmpty = false } = {}) {
  if (simulateFailure) {
    const err = new Error('PubMed E-utilities API unreachable (simulated network outage for failure-state verification).');
    err.statusCode = 503;
    err.code = 'PUBMED_UNAVAILABLE';
    throw err;
  }

  if (simulateEmpty) {
    const nowIso = new Date().toISOString();
    lastSuccessfulSearchIso = nowIso;
    return {
      status: 'ok',
      source: 'NCBI PubMed E-utilities API (live)',
      topic,
      query: customQuery || TOPIC_TERMS[topic] || TOPIC_TERMS.all,
      lastSuccessfulSearch: nowIso,
      noImportantNewPaper: true,
      count: 0,
      articles: [],
    };
  }

  const cleanTopic = TOPIC_TERMS[topic] ? topic : 'all';
  const cacheKey = `${cleanTopic}::${customQuery.trim().toLowerCase()}::${retmax}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return { ...cached.payload, cached: true };
  }

  const baseTopicQuery = customQuery.trim()
    ? `(${customQuery.trim()}) AND ("neurocritical care"[All Fields] OR "stroke"[Title/Abstract] OR "brain injury"[Title/Abstract] OR "hemorrhage"[Title/Abstract] OR "status epilepticus"[Title/Abstract] OR "cardiac arrest"[Title/Abstract] OR "ICU"[Title/Abstract])`
    : TOPIC_TERMS[cleanTopic];

  const journalFilter =
    '("N Engl J Med"[TA] OR "Lancet"[TA] OR "JAMA"[TA] OR "Lancet Neurol"[TA] OR "JAMA Neurol"[TA] OR "Stroke"[TA] OR "Intensive Care Med"[TA] OR "Neurology"[TA] OR "Ann Neurol"[TA] OR "Crit Care Med"[TA] OR "Neurocrit Care"[TA] OR "Crit Care"[TA] OR "Eur J Neurol"[TA] OR "Resuscitation"[TA])';
  const designFilter =
    '("Randomized Controlled Trial"[PT] OR "Practice Guideline"[PT] OR "Guideline"[PT] OR "Systematic Review"[PT] OR "Meta-Analysis"[PT] OR "Multicenter Study"[PT] OR "Observational Study"[PT])';
  const noiseExclusion =
    'NOT ("protocol"[Title] OR "correction"[Title] OR "erratum"[Title] OR "comment"[PT] OR "letter"[PT] OR "mice"[Title] OR "rats"[Title])';

  const currentYear = new Date().getFullYear();
  const dateRange = `${currentYear - 2}:${currentYear}[DP]`;
  const term = `${baseTopicQuery} AND ${journalFilter} AND ${designFilter} AND ${dateRange} ${noiseExclusion}`;

  const searchParams = new URLSearchParams({
    db: 'pubmed',
    term,
    retmax: String(Math.min(20, Math.max(4, Number(retmax) || 12))),
    retmode: 'json',
    sort: 'pub+date',
    tool: TOOL_NAME,
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const searchRes = await fetch(`${EUTILS_BASE}/esearch.fcgi?${searchParams.toString()}`, {
      signal: controller.signal,
    });
    if (!searchRes.ok) {
      throw new Error(`PubMed esearch returned HTTP ${searchRes.status}`);
    }
    const searchJson = await searchRes.json();
    const idList = searchJson?.esearchresult?.idlist || [];

    const nowIso = new Date().toISOString();
    lastSuccessfulSearchIso = nowIso;

    if (idList.length === 0) {
      const payload = {
        status: 'ok',
        source: 'NCBI PubMed E-utilities API (live)',
        topic: cleanTopic,
        query: term,
        lastSuccessfulSearch: nowIso,
        noImportantNewPaper: true,
        count: 0,
        articles: [],
      };
      cache.set(cacheKey, { ts: Date.now(), payload });
      return payload;
    }

    // Respect NCBI E-utilities rate limit (<3 req/sec without API key)
    await new Promise((r) => setTimeout(r, 360));

    const fetchParams = new URLSearchParams({
      db: 'pubmed',
      id: idList.join(','),
      retmode: 'xml',
      tool: TOOL_NAME,
    });

    const fetchRes = await fetch(`${EUTILS_BASE}/efetch.fcgi?${fetchParams.toString()}`, {
      signal: controller.signal,
    });
    if (!fetchRes.ok) {
      throw new Error(`PubMed efetch returned HTTP ${fetchRes.status}`);
    }
    const xmlText = await fetchRes.text();
    const articles = parsePubmedXml(xmlText);

    const payload = {
      status: 'ok',
      source: 'NCBI PubMed E-utilities API (live)',
      topic: cleanTopic,
      query: term,
      lastSuccessfulSearch: nowIso,
      noImportantNewPaper: articles.filter((a) => a.hasAbstract && a.ranking.total >= 65).length === 0,
      count: articles.length,
      articles,
    };
    cache.set(cacheKey, { ts: Date.now(), payload });
    return payload;
  } catch (err) {
    const wrapped = new Error(err.name === 'AbortError' ? 'PubMed E-utilities request timed out after 12s.' : err.message);
    wrapped.statusCode = 503;
    wrapped.code = 'PUBMED_UNAVAILABLE';
    wrapped.lastSuccessfulSearch = lastSuccessfulSearchIso;
    throw wrapped;
  } finally {
    clearTimeout(timeout);
  }
}

export function getLastSuccessfulSearch() {
  return lastSuccessfulSearchIso;
}
