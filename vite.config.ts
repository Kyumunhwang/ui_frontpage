import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function serveBuiltSubApps(): Plugin {
  return {
    name: 'serve-built-sub-apps',
    configureServer(server) {
      const distAppsRoot = path.resolve(__dirname, 'dist', 'apps');
      server.middlewares.use('/apps', (req, res, next) => {
        const rawUrl = (req.url || '/').split('?')[0];
        if (rawUrl === '/' || rawUrl === '') {
          next();
          return;
        }

        let filePath = path.resolve(distAppsRoot, `.${rawUrl}`);
        if (
          filePath !== distAppsRoot &&
          !filePath.startsWith(distAppsRoot + path.sep)
        ) {
          next();
          return;
        }

        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }

        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase();
          res.setHeader(
            'Content-Type',
            MIME_TYPES[ext] || 'application/octet-stream'
          );
          fs.createReadStream(filePath).pipe(res);
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveBuiltSubApps()],
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
});
