import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { searchRecentPubmed, getLastSuccessfulSearch } from './server/pubmedPipeline.js';

function pubmedApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      if (!req.url || !req.url.startsWith('/api/pubmed')) {
        return next();
      }
      const parsed = new URL(req.url, 'http://localhost');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');

      if (parsed.pathname === '/api/pubmed/recent') {
        const topic = parsed.searchParams.get('topic') || 'all';
        const customQuery = parsed.searchParams.get('q') || '';
        const retmax = parsed.searchParams.get('retmax') || '12';
        const simulateFailure = parsed.searchParams.get('simulate_failure') === '1';
        const simulateEmpty = parsed.searchParams.get('simulate_empty') === '1';

        try {
          const data = await searchRecentPubmed({
            topic,
            customQuery,
            retmax,
            simulateFailure,
            simulateEmpty,
          });
          res.statusCode = 200;
          res.end(JSON.stringify(data));
        } catch (err) {
          res.statusCode = err.statusCode || 503;
          res.end(
            JSON.stringify({
              status: 'error',
              code: err.code || 'PUBMED_UNAVAILABLE',
              error: err.message || 'Unable to reach PubMed E-utilities API.',
              source: 'NCBI PubMed E-utilities API',
              lastSuccessfulSearch: err.lastSuccessfulSearch || getLastSuccessfulSearch(),
            })
          );
        }
        return;
      }

      res.statusCode = 404;
      res.end(JSON.stringify({ status: 'error', error: 'Endpoint not found' }));
    });
  };

  return {
    name: 'pubmed-eutils-middleware',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), pubmedApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});
