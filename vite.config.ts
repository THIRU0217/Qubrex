import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {COURSES} from './src/data/courses';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // GitHub Pages has no server-side routing. This writes a copy of index.html
      // for each course (served at /courses/<slug>) and a 404.html fallback, so
      // direct links and page refreshes load the app.
      {
        name: 'static-spa-routes',
        apply: 'build',
        writeBundle(options: {dir?: string}): void {
          const outDir = options.dir ?? path.resolve(__dirname, 'dist');
          const indexHtml = path.join(outDir, 'index.html');
          fs.mkdirSync(path.join(outDir, 'courses'), {recursive: true});
          for (const course of COURSES) {
            fs.copyFileSync(indexHtml, path.join(outDir, 'courses', `${course.slug}.html`));
          }
          fs.copyFileSync(indexHtml, path.join(outDir, '404.html'));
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
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
