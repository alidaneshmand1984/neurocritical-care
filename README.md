# Neurocritical Care — Daily 10-Minute Attending Brief

A mobile-friendly continuing medical education (CME) web app built for attending neurointensivists who teach fellows and residents.

- **Live App:** https://alidaneshmand1984.github.io/neurocritical-care/
- **Privacy:** Fictional teaching vignettes only — no patient data entry (PHI). Personal bookmarks, topic familiarity, and spaced repetition progress persist locally in `localStorage`.

## Core Modules
1. **What’s New in Evidence?** — PubMed-verified trials and guidelines with structured PICO, principal limitation, prespecified primary vs. exploratory/subgroup results, guideline conflict comparisons, **What would I do differently on rounds?**, and **Teach on Rounds** fellow Q&A.
2. **Localize Before You Reveal** — Interactive side, anatomic structure, and vascular territory predictions across brainstem/perforator, thalamic/cortical, white matter, venous drainage, and cerebrovascular variant cases with CC BY 4.0 vector schematics.
3. **Bedside Pearl** — Practical general ICU & neurocritical care decisions (ICP waveforms, EVD leveling, ventilation/PaCO₂, sodium/osmolality, shock/vasopressors, EEG/IIC, sedation, neuromonitoring) with explicitly labeled **Physiologic Reasoning**, **Expert Practice**, and **Evidence-Based** tags.

## Source Integrations
- **NCBI PubMed E-utilities API (Live):** Queries `esearch.fcgi` and `efetch.fcgi` directly, parses verified XML abstracts, ranks by study design + journal impact + clinical relevance + recency, and falls back to a clearly labeled **Foundational Review** if live search is unavailable or finds no qualifying new paper.
- **OpenEvidence & UpToDate (External Links + Copyable Prompts):** Not queried automatically; provides clearly labeled links and one-click copyable, case-specific clinical questions.

## Local Development
```bash
npm install
npm run dev
```
