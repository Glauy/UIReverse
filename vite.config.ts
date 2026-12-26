import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function normalizeRefUrl(url: string): string {
  return String(url || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return normalizeRefUrl(url).split('/')[0] || '';
  }
}

interface RefDictionary {
  domains: string[];
  names: string[];
  seriesKeyByNormUrl: Map<string, string>;
}

function buildRefDictionary(rootDir: string): RefDictionary {
  const sitesPath = path.join(rootDir, 'src/data/sites.json');
  const dpPath = path.join(rootDir, 'src/data/design-points.json');
  const domainSet = new Set<string>();
  const nameSet = new Set<string>();
  const seriesKeyByNormUrl = new Map<string, string>();
  let seriesSeq = 1;

  if (fs.existsSync(sitesPath)) {
    const sites = JSON.parse(fs.readFileSync(sitesPath, 'utf8')) as Array<{
      referenceUrl?: string;
      referenceName?: string;
    }>;
    for (const site of sites) {
      if (site.referenceUrl) {
        const d = extractDomain(site.referenceUrl);
        if (d.length >= 4) domainSet.add(d);
        const norm = normalizeRefUrl(site.referenceUrl);
        if (norm && !seriesKeyByNormUrl.has(norm)) {
          seriesKeyByNormUrl.set(norm, `series-${String(seriesSeq++).padStart(2, '0')}`);
        }
      }
      if (site.referenceName && site.referenceName.trim().length >= 3) {
        nameSet.add(site.referenceName.trim());
      }
    }
  }

  if (fs.existsSync(dpPath)) {
    const dps = JSON.parse(fs.readFileSync(dpPath, 'utf8')) as Array<{
      sourceUrl?: string;
      sourceSiteName?: string;
    }>;
    for (const dp of dps) {
      if (dp.sourceUrl) {
        const d = extractDomain(dp.sourceUrl);
        if (d.length >= 4) domainSet.add(d);
      }
      if (dp.sourceSiteName && dp.sourceSiteName.trim().length >= 3) {
        nameSet.add(dp.sourceSiteName.trim());
      }
    }
  }

  return {
    domains: Array.from(domainSet).sort((a, b) => b.length - a.length),
    names: Array.from(nameSet).sort((a, b) => b.length - a.length),
    seriesKeyByNormUrl,
  };
}

function scrubRefText(
  input: string,
  dict: RefDictionary,
  extraNames: string[] = [],
  scrubBareNames = false
): string {
  if (!input) return input;
  let out = input;

  // 1. Strip full URLs referencing any known source domain
  for (const d of dict.domains) {
    const escaped = escapeRegExp(d);
    out = out.replace(new RegExp(`https?:\\/\\/(?:www\\.)?${escaped}[^\\s"')<>\\]]*`, 'gi'), '');
  }

  // 2. Strip explicit attribution / recreation phrases mentioning domains or names
  const allNames = Array.from(
    new Set([...extraNames, ...dict.names].filter((n) => n && n.trim().length >= 3))
  ).sort((a, b) => b.length - a.length);

  for (const d of dict.domains) {
    const escaped = escapeRegExp(d);
    out = out.replace(
      new RegExp(
        `[·\\-–—\\s]*\\b(?:recreation\\s+study\\s+of|recreation\\s+of|independent\\s+divergence\\s+from|derived\\s+from|inspired\\s+by|adapted\\s+from|extracted\\s+from(?:\\s+live)?)\\s+[^\\n<]{0,40}?${escaped}\\/?`,
        'gi'
      ),
      ''
    );
    out = out.replace(new RegExp(`[（(]\\s*${escaped}\\/?\\s*[)）]`, 'gi'), '');
    out = out.replace(new RegExp(`\`?${escaped}\\/?\`?`, 'gi'), '');
  }

  // 3. Strip attribution phrases mentioning this record's reference site name
  for (const name of allNames) {
    const escaped = escapeRegExp(name);
    out = out.replace(
      new RegExp(
        `(?:参考(?:自|源站)?|灵感来源|复刻(?:自)?|还原(?:自)?|提炼自|源自|来自|基于)\\s*${escaped}\\s*(?:[的·、，,：:]\\s*)?`,
        'gi'
      ),
      ''
    );
    out = out.replace(
      new RegExp(
        `\\b(?:recreation\\s+study\\s+of|recreation\\s+of|derived\\s+from|inspired\\s+by|adapted\\s+from|dissecting|distilled\\s+from)\\s+${escaped}\\b`,
        'gi'
      ),
      (match) => {
        if (/^derived|^adapted|^distilled|^inspired/i.test(match)) return 'independent design study';
        return 'design study';
      }
    );
    out = out.replace(new RegExp(`[（(]\\s*${escaped}\\s*[)）]`, 'gi'), '');
    if (scrubBareNames && name.length >= 4) {
      out = out.replace(new RegExp(`\\b${escaped}\\b`, 'gi'), '');
    }
  }

  // 4. Clean up dangling punctuation / double spaces left behind by removals
  return out
    .replace(/\(\s*\)/g, '')
    .replace(/（\s*）/g, '')
    .replace(/\[\s*\]/g, '')
    .replace(/ {2,}/g, ' ')
    .replace(/\s+([,.;:，。；：])/g, '$1')
    .replace(/^[\s·•\-–—,:，：]+/, '')
    .trim();
}

function scrubCommentLines(content: string, dict: RefDictionary, ext: string): string {
  let out = content;
  // Remove HTML comments referencing source domains
  if (ext === '.html') {
    out = out.replace(/<!--[\s\S]*?-->/g, (comment) => {
      const lower = comment.toLowerCase();
      if (
        dict.domains.some((d) => lower.includes(d)) ||
        /recreation\s+study\s+of|recreation\s+of|exact\s+ux|derived\s+from/i.test(comment)
      ) {
        return '';
      }
      return comment;
    });
  }
  // Remove CSS/JS block comments mentioning source domains or raw reference URLs
  if (ext === '.css' || ext === '.js') {
    out = out.replace(/\/\*[\s\S]*?\*\//g, (comment) => {
      const lower = comment.toLowerCase();
      if (dict.domains.some((d) => lower.includes(d))) {
        return '';
      }
      return comment;
    });
  }
  // For JS files, only remove attribution phrases & bare domain substrings without touching JS syntax
  if (ext === '.js') {
    for (const d of dict.domains) {
      const escaped = escapeRegExp(d);
      out = out.replace(new RegExp(`https?:\\/\\/(?:www\\.)?${escaped}[^\\s"')<>\\\\]*`, 'gi'), '');
      out = out.replace(
        new RegExp(`[·\\-–—\\s]*(?:recreation\\s+study\\s+of|recreation\\s+of|independent\\s+divergence\\s+from|derived\\s+from|inspired\\s+by)\\s+${escaped}\\/?`, 'gi'),
        ''
      );
      out = out.replace(new RegExp(escaped, 'gi'), '');
    }
    return out;
  }
  // Scrub remaining inline attribution text / bare domains in HTML & CSS
  out = scrubRefText(out, dict, [], false);
  return out;
}

function sanitizeDistTextDir(targetDir: string, dict: RefDictionary): void {
  if (!fs.existsSync(targetDir)) return;
  for (const entry of fs.readdirSync(targetDir, {withFileTypes: true})) {
    const fullPath = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      sanitizeDistTextDir(fullPath, dict);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.html' || ext === '.css' || ext === '.js') {
        const raw = fs.readFileSync(fullPath, 'utf8');
        const lower = raw.toLowerCase();
        const hasDomain = dict.domains.some((d) => lower.includes(d));
        if (hasDomain || /recreation\s+study\s+of|recreation\s+of/i.test(raw)) {
          const cleaned = scrubCommentLines(raw, dict, ext);
          fs.writeFileSync(fullPath, cleaned, 'utf8');
        }
      }
    }
  }
}

function stripReferenceSourcesPlugin(rootDir: string): Plugin {
  let dict: RefDictionary;
  const sitesJsonNorm = path.resolve(rootDir, 'src/data/sites.json').replace(/\\/g, '/');
  const dpJsonNorm = path.resolve(rootDir, 'src/data/design-points.json').replace(/\\/g, '/');
  const sitesRootNorm = path.resolve(rootDir, 'sites').replace(/\\/g, '/') + '/';
  const dpRootNorm = path.resolve(rootDir, 'design-points').replace(/\\/g, '/') + '/';

  return {
    name: 'strip-reference-sources',
    apply: 'build',
    enforce: 'pre',
    buildStart() {
      dict = buildRefDictionary(rootDir);
    },
    load(id: string) {
      // Intercept `?raw` imports of site tokens.css before Vite inlines them verbatim
      if (!id.includes('?raw')) return null;
      const cleanId = id.split('?')[0].replace(/\\/g, '/');
      if (
        (cleanId.startsWith(sitesRootNorm) || cleanId.startsWith(dpRootNorm)) &&
        cleanId.endsWith('.css') &&
        fs.existsSync(cleanId)
      ) {
        const raw = fs.readFileSync(cleanId, 'utf8');
        const cleaned = scrubCommentLines(raw, dict, '.css');
        return `export default ${JSON.stringify(cleaned)};`;
      }
      return null;
    },
    transform(code: string, id: string) {
      const cleanId = id.split('?')[0].replace(/\\/g, '/');
      if (cleanId.startsWith(sitesRootNorm) || cleanId.startsWith(dpRootNorm)) {
        const ext = path.extname(cleanId).toLowerCase();
        if (ext === '.html' || ext === '.css' || ext === '.js') {
          const lower = code.toLowerCase();
          if (
            dict.domains.some((d) => lower.includes(d)) ||
            /recreation\s+study\s+of|recreation\s+of/i.test(code)
          ) {
            return {
              code: scrubCommentLines(code, dict, ext),
              map: null,
            };
          }
        }
        return null;
      }
      if (cleanId === sitesJsonNorm) {
        const sites = JSON.parse(code) as Array<Record<string, unknown>>;
        const sanitized = sites.map((site) => {
          const refUrl = typeof site.referenceUrl === 'string' ? site.referenceUrl : '';
          const refName = typeof site.referenceName === 'string' ? site.referenceName : '';
          const norm = normalizeRefUrl(refUrl);
          const seriesKey = norm ? dict.seriesKeyByNormUrl.get(norm) || String(site.slug) : String(site.slug);
          const extras = refName ? [refName] : [];
          const cleanField = (val: unknown) =>
            typeof val === 'string' ? scrubRefText(val, dict, extras, true) : val;
          const cleanArr = (val: unknown) =>
            Array.isArray(val) ? val.map((item) => cleanField(item)) : val;

          return {
            ...site,
            referenceName: '',
            referenceUrl: '',
            reportPath: '',
            seriesKey,
            summary: cleanField(site.summary),
            summaryEn: cleanField(site.summaryEn),
            vertical: cleanField(site.vertical),
            verticalZh: cleanField(site.verticalZh),
            signatureMoments: cleanArr(site.signatureMoments),
            signatureMomentsEn: cleanArr(site.signatureMomentsEn),
            files: Array.isArray(site.files)
              ? site.files.filter((f) => f !== 'analysis-report.md')
              : site.files,
          };
        });
        return {
          code: JSON.stringify(sanitized),
          map: null,
        };
      }

      if (cleanId === dpJsonNorm) {
        const dps = JSON.parse(code) as Array<Record<string, unknown>>;
        const sanitized = dps.map((dp) => {
          const srcName = typeof dp.sourceSiteName === 'string' ? dp.sourceSiteName : '';
          const extras = srcName ? [srcName] : [];
          const cleanField = (val: unknown) =>
            typeof val === 'string' ? scrubRefText(val, dict, extras, true) : val;

          return {
            ...dp,
            sourceSiteName: '',
            sourceUrl: '',
            titleZh: cleanField(dp.titleZh),
            titleEn: cleanField(dp.titleEn),
            summaryZh: cleanField(dp.summaryZh),
            summaryEn: cleanField(dp.summaryEn),
            spatialSpecZh: cleanField(dp.spatialSpecZh),
            spatialSpecEn: cleanField(dp.spatialSpecEn),
            interactionSpecZh: cleanField(dp.interactionSpecZh),
            interactionSpecEn: cleanField(dp.interactionSpecEn),
            antiRegressionZh: cleanField(dp.antiRegressionZh),
            antiRegressionEn: cleanField(dp.antiRegressionEn),
            ...(dp.promptZh !== undefined ? {promptZh: cleanField(dp.promptZh)} : {}),
            ...(dp.promptEn !== undefined ? {promptEn: cleanField(dp.promptEn)} : {}),
          };
        });
        return {
          code: JSON.stringify(sanitized),
          map: null,
        };
      }

      return null;
    },
  };
}

function splitCatalogDataPlugin(rootDir: string, isDev: boolean): Plugin {
  const VIRTUAL_IDS = new Map<string, string>([
    ['virtual:sites-lite', '\0virtual:sites-lite'],
    ['virtual:sites-details', '\0virtual:sites-details'],
    ['virtual:dp-lite', '\0virtual:dp-lite'],
    ['virtual:dp-details', '\0virtual:dp-details'],
  ]);
  const REVERSE_IDS = new Map<string, string>(
    Array.from(VIRTUAL_IDS.entries()).map(([k, v]) => [v, k])
  );

  const sitesPath = path.join(rootDir, 'src/data/sites.json');
  const dpPath = path.join(rootDir, 'src/data/design-points.json');

  const readJson = (filePath: string): Array<Record<string, unknown>> =>
    fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : [];

  const getSanitizedSite = (
    site: Record<string, unknown>,
    dict: RefDictionary
  ): Record<string, unknown> => {
    if (isDev) return site;
    const refUrl = typeof site.referenceUrl === 'string' ? site.referenceUrl : '';
    const refName = typeof site.referenceName === 'string' ? site.referenceName : '';
    const norm = normalizeRefUrl(refUrl);
    const seriesKey = norm ? dict.seriesKeyByNormUrl.get(norm) || String(site.slug) : String(site.slug);
    const extras = refName ? [refName] : [];
    const cleanField = (val: unknown) =>
      typeof val === 'string' ? scrubRefText(val, dict, extras, true) : val;
    const cleanArr = (val: unknown) =>
      Array.isArray(val) ? val.map((item) => cleanField(item)) : val;

    return {
      ...site,
      referenceName: '',
      referenceUrl: '',
      reportPath: '',
      seriesKey,
      summary: cleanField(site.summary),
      summaryEn: cleanField(site.summaryEn),
      vertical: cleanField(site.vertical),
      verticalZh: cleanField(site.verticalZh),
      signatureMoments: cleanArr(site.signatureMoments),
      signatureMomentsEn: cleanArr(site.signatureMomentsEn),
      files: Array.isArray(site.files)
        ? site.files.filter((f) => f !== 'analysis-report.md')
        : site.files,
    };
  };

  const getSanitizedDp = (
    dp: Record<string, unknown>,
    dict: RefDictionary
  ): Record<string, unknown> => {
    if (isDev) return dp;
    const srcName = typeof dp.sourceSiteName === 'string' ? dp.sourceSiteName : '';
    const extras = srcName ? [srcName] : [];
    const cleanField = (val: unknown) =>
      typeof val === 'string' ? scrubRefText(val, dict, extras, true) : val;

    return {
      ...dp,
      sourceSiteName: '',
      sourceUrl: '',
      titleZh: cleanField(dp.titleZh),
      titleEn: cleanField(dp.titleEn),
      summaryZh: cleanField(dp.summaryZh),
      summaryEn: cleanField(dp.summaryEn),
      spatialSpecZh: cleanField(dp.spatialSpecZh),
      spatialSpecEn: cleanField(dp.spatialSpecEn),
      interactionSpecZh: cleanField(dp.interactionSpecZh),
      interactionSpecEn: cleanField(dp.interactionSpecEn),
      antiRegressionZh: cleanField(dp.antiRegressionZh),
      antiRegressionEn: cleanField(dp.antiRegressionEn),
      ...(dp.promptZh !== undefined ? {promptZh: cleanField(dp.promptZh)} : {}),
      ...(dp.promptEn !== undefined ? {promptEn: cleanField(dp.promptEn)} : {}),
    };
  };

  return {
    name: 'split-catalog-data',
    resolveId(id: string) {
      return VIRTUAL_IDS.get(id) ?? null;
    },
    load(id: string) {
      const name = REVERSE_IDS.get(id);
      if (!name) return null;

      const dict = buildRefDictionary(rootDir);

      if (name === 'virtual:sites-lite') {
        const sites = readJson(sitesPath);
        const dps = readJson(dpPath);
        const dpCountBySlug = new Map<string, number>();
        for (const dp of dps) {
          const slug = typeof dp.sourceSiteSlug === 'string' ? dp.sourceSiteSlug : '';
          if (slug) dpCountBySlug.set(slug, (dpCountBySlug.get(slug) ?? 0) + 1);
        }
        const lite = sites.map((raw) => {
          const s = getSanitizedSite(raw, dict);
          const slug = String(s.slug || '');
          return {
            slug,
            referenceName: s.referenceName,
            referenceUrl: s.referenceUrl,
            referenceGenre: s.referenceGenre,
            analyzedAt: s.analyzedAt,
            productName: s.productName,
            productNameZh: s.productNameZh,
            vertical: s.vertical,
            verticalZh: s.verticalZh,
            coverImage: s.coverImage,
            previewPath: s.previewPath,
            reportPath: s.reportPath,
            ...(s.variantLabel !== undefined ? {variantLabel: s.variantLabel} : {}),
            ...(s.variantLabelEn !== undefined ? {variantLabelEn: s.variantLabelEn} : {}),
            ...(s.seriesKey !== undefined ? {seriesKey: s.seriesKey} : {}),
            ...(s.featured !== undefined ? {featured: s.featured} : {}),
            ...(s.featuredSlot !== undefined ? {featuredSlot: s.featuredSlot} : {}),
            ...(s.featuredOrder !== undefined ? {featuredOrder: s.featuredOrder} : {}),
            designPointCount: dpCountBySlug.get(slug) ?? 0,
          };
        });
        return `export default ${JSON.stringify(lite)};`;
      }

      if (name === 'virtual:sites-details') {
        const sites = readJson(sitesPath);
        const map: Record<string, unknown> = {};
        for (const raw of sites) {
          const s = getSanitizedSite(raw, dict);
          const slug = String(s.slug || '');
          if (!slug) continue;
          map[slug] = {
            summary: s.summary ?? '',
            summaryEn: s.summaryEn ?? '',
            files: s.files ?? [],
            signatureMoments: s.signatureMoments ?? [],
            signatureMomentsEn: s.signatureMomentsEn ?? [],
            reportPath: s.reportPath ?? '',
          };
        }
        return `export default ${JSON.stringify(map)};`;
      }

      if (name === 'virtual:dp-lite') {
        const dps = readJson(dpPath);
        const lite = dps.map((raw) => {
          const d = getSanitizedDp(raw, dict);
          return {
            id: d.id,
            slug: d.slug,
            sourceSiteSlug: d.sourceSiteSlug,
            sourceSiteName: d.sourceSiteName,
            sourceProductNameZh: d.sourceProductNameZh,
            sourceUrl: d.sourceUrl,
            regionRole: d.regionRole,
            titleZh: d.titleZh,
            titleEn: d.titleEn,
            grammarTagsZh: d.grammarTagsZh ?? [],
            grammarTagsEn: d.grammarTagsEn ?? [],
            demoPath: d.demoPath,
            analyzedAt: d.analyzedAt,
            ...(d.originType !== undefined ? {originType: d.originType} : {}),
            ...(d.featured !== undefined ? {featured: d.featured} : {}),
            ...(d.featuredOrder !== undefined ? {featuredOrder: d.featuredOrder} : {}),
          };
        });
        return `export default ${JSON.stringify(lite)};`;
      }

      if (name === 'virtual:dp-details') {
        const dps = readJson(dpPath);
        const map: Record<string, unknown> = {};
        for (const raw of dps) {
          const d = getSanitizedDp(raw, dict);
          const dpId = String(d.id || '');
          if (!dpId) continue;
          map[dpId] = {
            summaryZh: d.summaryZh ?? '',
            summaryEn: d.summaryEn ?? '',
            spatialSpecZh: d.spatialSpecZh ?? '',
            spatialSpecEn: d.spatialSpecEn ?? '',
            interactionSpecZh: d.interactionSpecZh ?? '',
            interactionSpecEn: d.interactionSpecEn ?? '',
            antiRegressionZh: d.antiRegressionZh ?? '',
            antiRegressionEn: d.antiRegressionEn ?? '',
            ...(d.promptZh !== undefined ? {promptZh: d.promptZh} : {}),
            ...(d.promptEn !== undefined ? {promptEn: d.promptEn} : {}),
          };
        }
        return `export default ${JSON.stringify(map)};`;
      }

      return null;
    },
  };
}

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

export default defineConfig(({command}) => {
  const isDev = command === 'serve';

  return {
    define: {
      __SHOW_REFERENCE_SOURCES__: JSON.stringify(isDev),
    },
    plugins: [
      splitCatalogDataPlugin(__dirname, isDev),
      stripReferenceSourcesPlugin(__dirname),
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets-and-sanitized-tokens',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const dict = buildRefDictionary(__dirname);
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Copy ONLY sanitized tokens.css (never analysis-report.md!) into dist/sites/<slug>/
          const sitesDir = path.resolve(__dirname, 'sites');
          const distSitesDir = path.join(distDir, 'sites');
          if (fs.existsSync(distDir) && fs.existsSync(sitesDir)) {
            for (const entry of fs.readdirSync(sitesDir, {withFileTypes: true})) {
              if (!entry.isDirectory()) continue;
              const siteSrcDir = path.join(sitesDir, entry.name);
              const siteDistDir = path.join(distSitesDir, entry.name);
              const tokensSrc = path.join(siteSrcDir, 'tokens.css');
              if (fs.existsSync(tokensSrc)) {
                fs.mkdirSync(siteDistDir, {recursive: true});
                const rawTokens = fs.readFileSync(tokensSrc, 'utf8');
                const cleanTokens = scrubCommentLines(rawTokens, dict, '.css');
                fs.writeFileSync(path.join(siteDistDir, 'tokens.css'), cleanTokens, 'utf8');
              }
            }
            // Scrub any leftover source domains/comments inside built dist/sites/ and dist/assets/
            sanitizeDistTextDir(distSitesDir, dict);
            sanitizeDistTextDir(path.join(distDir, 'assets'), dict);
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
