import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const port = Number(process.env.PORT) || 3000;
const distDir = path.resolve(import.meta.dirname, 'dist');
const downloadsDir = path.resolve(distDir, 'downloads');
const indexFile = path.join(distDir, 'index.html');

app.disable('x-powered-by');

// Health check endpoint for verifying the server is running
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Serve PDF downloads directly with strict path checks and never fall back to index.html
app.use('/downloads', (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(req.path);
  } catch {
    res.status(400).type('text/plain').send('Bad Request');
    return;
  }

  const relativePath = decodedPath.replace(/^\/+/, '');
  const targetPath = path.resolve(downloadsDir, relativePath);

  if (!targetPath.startsWith(downloadsDir + path.sep)) {
    res.status(403).type('text/plain').send('Forbidden');
    return;
  }

  if (
    targetPath.toLowerCase().endsWith('.pdf') &&
    fs.existsSync(targetPath) &&
    fs.statSync(targetPath).isFile()
  ) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(targetPath, (err) => {
      if (err && !res.headersSent) {
        res.status(500).type('text/plain').send('Internal Server Error');
      }
    });
    return;
  }

  res.status(404).type('text/plain').send('Not Found');
});

// Return JSON 404 for any unmatched /api/* route instead of serving index.html
app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Serve static production build assets
app.use(
  express.static(distDir, {
    dotfiles: 'ignore',
    index: 'index.html',
  }),
);

// SPA fallback for all non-API routes (React Router)
app.get('*', (_req, res) => {
  if (!fs.existsSync(indexFile)) {
    res
      .status(500)
      .type('text/plain')
      .send('Build output not found. Run "npm run build" first.');
    return;
  }

  res.sendFile(indexFile, (err) => {
    if (err && !res.headersSent) {
      res.status(500).type('text/plain').send('Internal Server Error');
    }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Warmspoon server listening on http://0.0.0.0:${port}`);
});
