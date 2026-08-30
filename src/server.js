import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DataStore } from './store.js';
import { summarize } from './stats.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const DATA_FILE = process.env.DATA_FILE || join(__dirname, '..', 'data', 'dataset.json');

export function createApp(store = new DataStore(DATA_FILE)) {
  const app = express();
  app.use(express.json());
  app.use(express.static(join(__dirname, '..', 'public')));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/stats', (_req, res) => {
    res.json({ values: store.all(), stats: summarize(store.all()) });
  });

  app.post('/api/values', (req, res) => {
    const { value } = req.body ?? {};
    const num = Number(value);
    if (value === undefined || value === null || value === '' || Number.isNaN(num) || !Number.isFinite(num)) {
      return res.status(400).json({ error: 'A finite numeric "value" is required.' });
    }
    store.add(num);
    return res.status(201).json({ values: store.all(), stats: summarize(store.all()) });
  });

  app.delete('/api/values', (_req, res) => {
    store.clear();
    res.json({ values: store.all(), stats: summarize(store.all()) });
  });

  return app;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`nano-sigma listening on http://${HOST}:${PORT}`);
  });
}
