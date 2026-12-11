import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

// Serve ./Certificates directly during Vite dev mode and rewrite / to /app.html
function devMiddlewarePlugin() {
  const certDir = path.resolve(__dirname, 'Certificates');
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
  };

  return {
    name: 'portfolio-dev-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url?.startsWith('/index.html')) {
          req.url = '/app.html';
        }
        next();
      });

      server.middlewares.use('/Certificates', (req, res, next) => {
        const cleanPath = decodeURIComponent((req.url || '').split('?')[0]).replace(/^\/+/, '');
        const filePath = path.resolve(certDir, cleanPath);
        if (!filePath.startsWith(certDir) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
          return next();
        }
        const ext = path.extname(filePath).toLowerCase();
        res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

// Copy built dist/app.html to root index.html so static servers & VS Code Live Preview work out of the box
function publishRootIndexPlugin() {
  return {
    name: 'publish-root-index',
    closeBundle() {
      const builtHtmlPath = path.resolve(__dirname, 'dist', 'app.html');
      const rootIndexPath = path.resolve(__dirname, 'index.html');
      if (fs.existsSync(builtHtmlPath)) {
        const html = fs
          .readFileSync(builtHtmlPath, 'utf8')
          .replace(/(src|href)="\.\/assets\//g, '$1="./dist/assets/');
        fs.writeFileSync(rootIndexPath, html, 'utf8');
        fs.unlinkSync(builtHtmlPath);
      }
    },
  };
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [react(), tailwindcss(), devMiddlewarePlugin(), publishRootIndexPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
    },
  },
}));
