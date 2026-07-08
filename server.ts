import express from 'express';
import next from 'next';
import formidable from 'formidable';
import fs from 'fs/promises';
import { parseCsvText } from './lib/csv';
import { extractLeads } from './lib/ai';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const port = Number(process.env.PORT || 3000);

app.prepare().then(() => {
  const server = express();

  server.post('/api/import', async (req, res) => {
    const form = formidable({
      maxFileSize: 5 * 1024 * 1024,
      allowEmptyFiles: false,
      multiples: false,
    });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error('Upload error:', err);
        return res.status(500).json({ error: 'Failed to parse uploaded CSV file.' });
      }

      const file = files.file as formidable.File | formidable.File[] | undefined;
      if (!file) {
        return res.status(400).json({ error: 'No file uploaded.' });
      }

      const uploaded = Array.isArray(file) ? file[0] : file;

      try {
        const csvText = await fs.readFile(uploaded.filepath, 'utf-8');
        const records = parseCsvText(csvText);
        const parsed = await extractLeads(records);
        return res.json(parsed);
      } catch (error) {
        console.error('Import error:', error);
        return res.status(500).json({ error: error instanceof Error ? error.message : 'Unable to process CSV.' });
      }
    });
  });

  server.all('*', (req, res) => handle(req, res));

  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`> Server listening on http://localhost:${port}`);
  });
});
