// Dynamic Weekly Evidence Engine
// Converts live NCBI PubMed E-utilities XML records into strictly abstract-grounded
// EvidenceCard objects without fabricating any statistics or clinical claims.

export const WEEKLY_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function inferTopicFromArticle(article) {
  const text = `${article.title || ''} ${article.abstractText || ''}`.toLowerCase();
  if (/subarachnoid|aneurysmal|vasospasm|delayed cerebral ischemia/.test(text)) return 'sah';
  if (/intracerebral h[ae]morrhage|intraparenchymal h[ae]morrhage|hematoma expansion/.test(text)) return 'ich';
  if (/traumatic brain injury|intracranial pressure|pbto2|brain tissue oxygen|craniectomy/.test(text)) return 'tbi';
  if (/status epilepticus|seizure|electroencephalograph|ictal-interictal/.test(text)) return 'status_epilepticus';
  if (/cardiac arrest|post-resuscitation|targeted temperature|rosc|hypothermia/.test(text)) return 'cardiac_arrest';
  if (/brain death|death by neurologic criteria|apnea test/.test(text)) return 'brain_death';
  if (/guillain|myasthenia|neuromuscular respiratory|myasthenic/.test(text)) return 'neuromuscular';
  if (/meningitis|encephalitis|ventriculitis|brain abscess/.test(text)) return 'cns_infections';
  if (/ischemic stroke|thrombectomy|thrombolysis|tenecteplase|alteplase|basilar|large-vessel|medium-vessel/.test(text)) return 'ischemic_stroke';
  return 'general_icu';
}

function findSection(sections, regex) {
  if (!Array.isArray(sections)) return '';
  const hits = sections.filter((s) => regex.test(s.label || ''));
  return hits.map((s) => s.text).join(' ').trim();
}

function truncateClean(text, maxLen = 360) {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastPeriod = cut.lastIndexOf('.');
  if (lastPeriod > maxLen * 0.55) return cut.slice(0, lastPeriod + 1);
  return `${cut.replace(/\s+\S*$/, '')}…`;
}

function extractVerifiedMetrics(resultsText, article) {
  const metrics = [
    { label: 'Study Design', value: article.studyDesign || 'Clinical Study' },
    { label: 'Journal & Date', value: `${article.journal} (${article.pubDate})` },
  ];

  if (!resultsText) return metrics;

  // Extract only literal sample-size / CI / p-value / ratio phrases present verbatim in the abstract
  const nMatch = resultsText.match(/\b(?:total of\s+)?(\d[\d,]{1,6})\s+(?:patients|participants|adults|individuals|trials|studies)\b/i);
  if (nMatch) {
    metrics.push({ label: 'Reported Sample (Abstract)', value: nMatch[0] });
  }

  const statMatch = resultsText.match(
    /(?:(?:adjusted\s+)?(?:odds ratio|risk ratio|relative risk|hazard ratio|rate ratio|mean difference|risk difference|aOR|aRR|aHR|OR|RR|HR)[^.;]{0,75}?(?:CI|CrI)[^.;)]{0,45}\)?)/i
  );
  if (statMatch) {
    metrics.push({ label: 'Reported Effect Estimate', value: truncateClean(statMatch[0], 95) });
  }

  return metrics.slice(0, 4);
}

export function articleToDynamicEvidenceCard(article, discoveredIso) {
  const topicId = inferTopicFromArticle(article);
  const sections = Array.isArray(article.abstractSections) ? article.abstractSections : [];
  const bg = findSection(sections, /background|importance|aim|objective|purpose|introduction/i);
  const methods = findSection(sections, /methods|design|participants|interventions|search|data/i);
  const results = findSection(sections, /results|findings|outcomes|recommendations/i);
  const conclusions = findSection(sections, /conclusions|interpretation|relevance|summary/i);

  const fallbackAbstract = article.abstractText || '';
  const cleanTitle = (article.title || 'Untitled PubMed Record').replace(/\.$/, '');
  const firstAuthor = article.authors?.[0] ? `${article.authors[0]} et al.` : 'PubMed Indexed Study';

  const quickSummary = conclusions || results || fallbackAbstract;
  const resultsBody = results || fallbackAbstract;

  return {
    id: `weekly-pmid-${article.pmid}`,
    category: 'new_evidence',
    isDynamicWeekly: true,
    discoveredAt: discoveredIso || new Date().toISOString(),
    rankScore: article.ranking?.total ?? 70,
    studyDesign: article.studyDesign || 'Clinical Study',
    topicId,
    shortName: `${article.journal} Weekly Pick`,
    citation: `${firstAuthor} ${article.journal}. ${article.pubDate}.`,
    publicationDate: article.pubDate,
    pmid: article.pmid,
    doi: article.doi || null,
    pubmedUrl: article.pubmedUrl || `https://pubmed.ncbi.nlm.nih.gov/${article.pmid}/`,
    doiUrl: article.doiUrl || (article.doi ? `https://doi.org/${article.doi}` : null),
    summaryBasis: 'Live PubMed XML abstract (auto-structured weekly — verify full text before protocol changes)',
    bedsideQuestion: cleanTitle,
    quickTake5Min: truncateClean(
      quickSummary || 'Open the verified PubMed record to review the full abstract and methodology.',
      340
    ),
    pico: {
      population: truncateClean(
        methods || bg || 'See verified PubMed abstract for exact enrollment criteria and setting.',
        340
      ),
      intervention: truncateClean(
        bg
          ? `Clinical focus: ${bg}`
          : `Evaluated in this ${article.studyDesign.toLowerCase()} (${article.journal}, ${article.pubDate}).`,
        260
      ),
      comparator:
        'See verified PubMed record / full text for comparator protocol and co-interventions.',
      primaryOutcome: truncateClean(
        resultsBody || 'Detailed outcome metrics are not indexed in the accessible abstract.',
        360
      ),
      principalLimitation:
        'Auto-ingested from the verified PubMed XML abstract during the weekly scan; verify full-text bias assessment, protocol adherence, and subgroup comparability before altering ICU standards.',
    },
    primaryResult: {
      headline: truncateClean(
        conclusions || `Verified ${article.studyDesign} findings from ${article.journal} (${article.pubDate})`,
        180
      ),
      metrics: extractVerifiedMetrics(resultsBody, article),
      note: truncateClean(
        resultsBody || 'No structured results section was indexed in PubMed XML; use the verified PMID/DOI links above.',
        420
      ),
    },
    secondaryExploratory: conclusions
      ? [
          `Authors’ abstract conclusion: ${truncateClean(conclusions, 320)}`,
          `PubMed relevance rank score: ${article.ranking?.total ?? '—'} (Design +${article.ranking?.designScore ?? 0}, Journal +${article.ranking?.journalScore ?? 0}, Relevance +${article.ranking?.relevanceScore ?? 0}, Recency +${article.ranking?.recencyScore ?? 0}).`,
        ]
      : [
          `PubMed relevance rank score: ${article.ranking?.total ?? '—'} (Design +${article.ranking?.designScore ?? 0}, Journal +${article.ranking?.journalScore ?? 0}, Relevance +${article.ranking?.relevanceScore ?? 0}, Recency +${article.ranking?.recencyScore ?? 0}).`,
        ],
    roundsAction: {
      changesPractice: false,
      summary: conclusions
        ? `Weekly abstract alert (verify full text before changing practice): ${truncateClean(conclusions, 280)}`
        : 'Newly indexed in the weekly PubMed scan — open the verified PMID/DOI full text before modifying bedside management.',
    },
    externalQuestion: `Critically appraise "${cleanTitle}" (${article.journal}, ${article.pubDate}, PMID ${article.pmid}) for an attending neurointensivist: what are the key limitations, population generalizability, and bedside ICU implications?`,
    teachOnRounds: {
      fellowQuestion: `A fellow brings up "${cleanTitle}" (${article.journal}, ${article.pubDate}) on morning rounds. Before changing management based on the abstract alone, what methodological checks should you walk through together?`,
      attendingAnswer: `Verify (1) whether the primary endpoint is patient-centered vs. surrogate, (2) baseline severity and co-interventions vs. your ICU population, (3) absolute risk difference and 95% confidence interval width (not just relative risk or P-value), and (4) adverse events or protocol deviations in the full text (PMID ${article.pmid}).`,
    },
  };
}

export function isWeeklyCheckDue(lastCheckedIso) {
  if (!lastCheckedIso) return true;
  const ts = Date.parse(lastCheckedIso);
  if (!Number.isFinite(ts)) return true;
  return Date.now() - ts >= WEEKLY_INTERVAL_MS;
}

export function getNextWeeklyCheckIso(lastCheckedIso) {
  const base = Date.parse(lastCheckedIso || '') || Date.now();
  return new Date(base + WEEKLY_INTERVAL_MS).toISOString();
}
