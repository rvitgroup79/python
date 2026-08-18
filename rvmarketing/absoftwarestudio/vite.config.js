import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function portfolioManifest() {
  const VIRTUAL_ID = 'virtual:portfolio-manifest';
  const RESOLVED_ID = '\0' + VIRTUAL_ID;
  const dir = path.resolve(__dirname, 'public/portfolio');
  const IMG_RE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

  const list = () => {
    try {
      return fs.readdirSync(dir).filter((f) => IMG_RE.test(f));
    } catch {
      return [];
    }
  };

  return {
    name: 'portfolio-manifest',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id === RESOLVED_ID) {
        return `export default ${JSON.stringify(list())};`;
      }
    },
    handleHotUpdate({ file, server: s }) {
      const nf = file.replace(/\\/g, '/');
      const nd = dir.replace(/\\/g, '/');
      if (!nf.startsWith(nd) || !IMG_RE.test(file)) return;
      const mod = s.moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) s.moduleGraph.invalidateModule(mod);
      s.ws.send({ type: 'full-reload' });
      return [];
    },
    configureServer(server) {
      const reload = (file) => {
        const nf = file.replace(/\\/g, '/');
        const nd = dir.replace(/\\/g, '/');
        if (!nf.startsWith(nd) || !IMG_RE.test(file)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.add(dir);
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);
      server.watcher.on('change', reload);
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioManifest()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          router: ['react-router-dom'],
          icons: ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
