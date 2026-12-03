import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

function picsStaticPlugin(): Plugin {
  let resolvedConfig: ResolvedConfig;
  const sourcePicsDir = path.resolve(__dirname, 'pics');

  return {
    name: 'serve-and-copy-pics',
    configResolved(config) {
      resolvedConfig = config;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url?.split('?')[0] ?? '';
        const picsMarker = '/pics/';
        const markerIndex = rawUrl.indexOf(picsMarker);
        if (markerIndex === -1) {
          next();
          return;
        }

        const relativeName = decodeURIComponent(rawUrl.slice(markerIndex + picsMarker.length));
        if (!relativeName || relativeName.includes('..') || relativeName.includes('/') || relativeName.includes('\\')) {
          next();
          return;
        }

        const filePath = path.join(sourcePicsDir, relativeName);
        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
          res.statusCode = 404;
          res.end('Reference image not found');
          return;
        }

        const ext = path.extname(filePath).toLowerCase();
        res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
        fs.createReadStream(filePath).pipe(res);
      });
    },
    writeBundle(outputOptions) {
      if (!fs.existsSync(sourcePicsDir)) {
        return;
      }
      const outDir = outputOptions.dir
        ? path.resolve(outputOptions.dir)
        : path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const targetPicsDir = path.join(outDir, 'pics');
      fs.mkdirSync(targetPicsDir, { recursive: true });
      for (const entry of fs.readdirSync(sourcePicsDir, { withFileTypes: true })) {
        if (entry.isFile()) {
          fs.copyFileSync(
            path.join(sourcePicsDir, entry.name),
            path.join(targetPicsDir, entry.name),
          );
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), picsStaticPlugin()],
  server: {
    port: 3033,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
