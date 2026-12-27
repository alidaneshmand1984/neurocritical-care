#!/usr/bin/env node
// Weekly Automated PubMed Evidence Sync Script
// Queries NCBI PubMed E-utilities across core neurocritical care topics,
// deduplicates against curated PMIDs, ranks by design + journal + relevance + recency,
// and writes strictly verified abstract-grounded cards to public/data/weekly-evidence.json.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchRecentPubmed } from '../server/pubmedPipeline.js';
import { articleToDynamicEvidenceCard } from '../src/utils/weeklyEvidenceEngine.js';
import { EVIDENCE_ITEMS } from '../src/data/evidenceItems.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'public', 'data', 'weekly-evidence.json');

const TOPICS_TO_SCAN = [
  'all',
  'ischemic_stroke',
  'ich',
  'sah',
  'tbi',
  'status_epilepticus',
  'cardiac_arrest',
  'neuromuscular',
  'cns_infections',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const curatedPmids = new Set(EVIDENCE_ITEMS.map((e) => String(e.pmid)));
  const byPmid = new Map();
  const scannedTopics = [];

  for (const topic of TOPICS_TO_SCAN) {
    try {
      const res = await searchRecentPubmed({ topic, retmax: 8 });
      scannedTopics.push({ topic, count: res.articles.length });
      for (const art of res.articles) {
        if (!art.pmid || curatedPmids.has(String(art.pmid))) continue;
        if (!art.hasAbstract) continue;
        // Filter out pediatric-only papers so attending adult neuro-ICU feed stays focused
        if (/\bpediatric\b|\bpaediatric\b|\bchildren\b|\bneonatal\b|\binfant\b/i.test(art.title)) {
          continue;
        }
        const existing = byPmid.get(art.pmid);
        if (!existing || art.ranking.total > existing.ranking.total) {
          byPmid.set(art.pmid, art);
        }
      }
    } catch (err) {
      console.warn(`Warning: topic "${topic}" scan failed: ${err.message}`);
    }
    await sleep(950); // Respect NCBI E-utilities polite rate limit (<3 req/sec)
  }

  const nowIso = new Date().toISOString();
  const rankedArticles = [...byPmid.values()]
    .sort((a, b) => b.ranking.total - a.ranking.total)
    .slice(0, 16);

  const weeklyCards = rankedArticles.map((art) => articleToDynamicEvidenceCard(art, nowIso));

  const payload = {
    schemaVersion: 1,
    cadence: 'weekly',
    generatedAt: nowIso,
    nextScheduledSync: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    source: 'NCBI PubMed E-utilities API (esearch + efetch XML)',
    scannedTopics,
    count: weeklyCards.length,
    cards: weeklyCards,
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Synced ${weeklyCards.length} verified weekly PubMed evidence cards -> ${OUT_FILE}`);
  for (const c of weeklyCards.slice(0, 6)) {
    console.log(`  - [Rank ${c.rankScore}] (${c.topicId} | ${c.studyDesign}) PMID ${c.pmid}: ${c.bedsideQuestion.slice(0, 82)}`);
  }
}

main().catch((err) => {
  console.error('Weekly evidence sync failed:', err);
  process.exit(1);
});
