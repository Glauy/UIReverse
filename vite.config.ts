import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function discoverSiteInputs(): Record<string, string> {
  const inputs: Record<string, string> = {
    main: path.resolve(__dirname, 'index.html'),
  };
  const sitesDir = path.resolve(__dirname, 'sites');
  if (fs.existsSync(sitesDir)) {
    for (const entry of fs.readdirSync(sitesDir, {withFileTypes: true})) {
      if (!entry.isDirectory()) continue;
      const htmlPath = path.join(sitesDir, entry.name, 'index.html');
      if (fs.existsSync(htmlPath)) {
        inputs[`site-${entry.name}`] = htmlPath;
      }
    }
  }
  const dpDir = path.resolve(__dirname, 'design-points');
  if (fs.existsSync(dpDir)) {
    for (const entry of fs.readdirSync(dpDir, {withFileTypes: true})) {
      if (!entry.isDirectory()) continue;
      const htmlPath = path.join(dpDir, entry.name, 'index.html');
      if (fs.existsSync(htmlPath)) {
        inputs[`dp-${entry.name}`] = htmlPath;
      }
    }
  }
  return inputs;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets-and-reports',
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

          // Copy each isolated site's analysis-report.md (and optional assets) into dist/sites/<slug>/
          const sitesDir = path.resolve(__dirname, 'sites');
          if (fs.existsSync(distDir) && fs.existsSync(sitesDir)) {
            for (const entry of fs.readdirSync(sitesDir, {withFileTypes: true})) {
              if (!entry.isDirectory()) continue;
              const siteSrcDir = path.join(sitesDir, entry.name);
              const siteDistDir = path.join(distDir, 'sites', entry.name);
              const reportSrc = path.join(siteSrcDir, 'analysis-report.md');
              if (fs.existsSync(reportSrc)) {
                fs.mkdirSync(siteDistDir, {recursive: true});
                fs.copyFileSync(reportSrc, path.join(siteDistDir, 'analysis-report.md'));
              }
              const tokensSrc = path.join(siteSrcDir, 'tokens.css');
              if (fs.existsSync(tokensSrc)) {
                fs.mkdirSync(siteDistDir, {recursive: true});
                fs.copyFileSync(tokensSrc, path.join(siteDistDir, 'tokens.css'));
              }
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: discoverSiteInputs(),
      },
    },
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
