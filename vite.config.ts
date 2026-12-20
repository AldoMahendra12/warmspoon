import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import type {IncomingMessage, ServerResponse} from 'http';
import path from 'path';
import {defineConfig} from 'vite';

function createDownloadsAndApiGuard(baseDir: string) {
  const downloadsDir = path.resolve(baseDir, 'downloads');

  return (
    req: IncomingMessage,
    res: ServerResponse,
    next: (err?: unknown) => void,
  ) => {
    const reqPath = (req.url ?? '').split('?')[0];

    if (reqPath.startsWith('/api/')) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({error: 'Not found'}));
      return;
    }

    if (reqPath.startsWith('/downloads/')) {
      let decoded: string;
      try {
        decoded = decodeURIComponent(reqPath);
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Bad Request');
        return;
      }

      const target = path.resolve(baseDir, decoded.replace(/^\/+/, ''));
      if (!target.startsWith(downloadsDir + path.sep)) {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Forbidden');
        return;
      }

      if (target.toLowerCase().endsWith('.pdf') && fs.existsSync(target)) {
        const stat = fs.statSync(target);
        if (stat.isFile()) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Content-Length', String(stat.size));
          res.setHeader('X-Content-Type-Options', 'nosniff');
          if (req.method === 'HEAD') {
            res.end();
            return;
          }
          fs.createReadStream(target).pipe(res);
          return;
        }
      }

      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Not Found');
      return;
    }

    next();
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'serve-downloads-no-spa-fallback',
        configureServer(server) {
          server.middlewares.use(
            createDownloadsAndApiGuard(path.resolve(import.meta.dirname, 'public')),
          );
        },
        configurePreviewServer(server) {
          server.middlewares.use(
            createDownloadsAndApiGuard(path.resolve(import.meta.dirname, 'dist')),
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
