// Shared NCBI PubMed E-utilities client — works directly in the browser via
// NCBI's CORS-enabled API (Access-Control-Allow-Origin: *) as well as in Node.
// Keeps identical ranking, XML parsing, caching, and failure/empty simulation
// when deployed statically on GitHub Pages.

export { searchRecentPubmed, getLastSuccessfulSearch } from '../../server/pubmedPipeline.js';
