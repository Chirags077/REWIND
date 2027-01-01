import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// Builds the double-clickable, fully offline single-file app.
// Used by `npm run build:offline`:
//   1. vite build --config vite.singlefile.config.ts  → dist-singlefile/
//   2. node scripts/make-offline.mjs                  → index.html (all JS/CSS inlined)
//
// Unlike vite.config.ts this skips the PWA plugin (service workers cannot run
// from file://) and inlines every dynamic import + asset into one JS bundle.
export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        // No PWA plugin here (service workers cannot run from file://), so
        // satisfy the `virtual:pwa-register` import with a no-op stub.
        'virtual:pwa-register': path.resolve(
          import.meta.dirname,
          'scripts/pwa-register-stub.js',
        ),
      },
    },
    build: {
      outDir: 'dist-singlefile',
      emptyOutDir: true,
      cssCodeSplit: false,
      modulePreload: false,
      // Inline every asset (svg/png/etc.) as a data URI so the final HTML
      // has zero external file references.
      assetsInlineLimit: 100000000,
      rollupOptions: {
        input: path.resolve(import.meta.dirname, 'dev.html'),
        output: {
          // Merge lazy/dynamic chunks so scripts/make-offline.mjs can inline
          // a single <script> tag.
          codeSplitting: false,
        },
      },
    },
  };
});
