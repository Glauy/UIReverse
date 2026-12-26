import type {SiteEntry} from '../components/SiteDetailPage';

export type TokenCategory = 'color' | 'font' | 'size' | 'radius' | 'shadow' | 'motion' | 'other';

export interface ParsedToken {
  name: string;
  value: string;
  category: TokenCategory;
  group: string;
  roleHint: string;
  scope: 'root' | 'dark';
}

export interface ParsedDesignTokens {
  tokens: ParsedToken[];
  colors: ParsedToken[];
  fonts: ParsedToken[];
  spacing: ParsedToken[];
  radii: ParsedToken[];
  motion: ParsedToken[];
  shadows: ParsedToken[];
  other: ParsedToken[];
  polarity: 'light' | 'dark' | 'mixed';
  primaryCanvas?: string;
  primaryInk?: string;
  primaryAccent?: string;
  headerComment: string;
}

const rawTokensModules = import.meta.glob('/sites/*/tokens.css', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const MAX_CSS_CACHE = 6;
const cssCache = new Map<string, string>();

function getCachedCss(slug: string): string | undefined {
  const value = cssCache.get(slug);
  if (value === undefined) return undefined;
  // Refresh LRU recency
  cssCache.delete(slug);
  cssCache.set(slug, value);
  return value;
}

function setCachedCss(slug: string, css: string): void {
  if (cssCache.has(slug)) {
    cssCache.delete(slug);
  }
  cssCache.set(slug, css);
  while (cssCache.size > MAX_CSS_CACHE) {
    const oldest = cssCache.keys().next().value;
    if (oldest === undefined) break;
    cssCache.delete(oldest);
  }
}

export function evictSiteTokensCache(slug?: string): void {
  if (slug) {
    cssCache.delete(slug);
  } else {
    cssCache.clear();
  }
}

export async function loadSiteTokensCss(slug: string): Promise<string> {
  if (!slug) {
    throw new Error('Missing site slug');
  }
  const cached = getCachedCss(slug);
  if (cached !== undefined) return cached;

  const key = `/sites/${slug}/tokens.css`;
  const loader = rawTokensModules[key];
  if (loader) {
    const raw = await loader();
    if (typeof raw === 'string' && raw.includes('--')) {
      setCachedCss(slug, raw);
      return raw;
    }
  }

  // Fallback for static deployments where tokens.css is copied to dist/sites/<slug>/tokens.css
  const res = await fetch(`/sites/${slug}/tokens.css`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const text = await res.text();
  if (text.trimStart().startsWith('import ') || text.includes('__vite__css')) {
    throw new Error('Received Vite JS wrapper instead of raw CSS');
  }
  setCachedCss(slug, text);
  return text;
}

function isColorValue(value: string): boolean {
  const v = value.trim().toLowerCase();
  return (
    /^#[0-9a-f]{3,8}$/.test(v) ||
    v.startsWith('rgb(') ||
    v.startsWith('rgba(') ||
    v.startsWith('hsl(') ||
    v.startsWith('hsla(') ||
    v.startsWith('oklch(') ||
    v.startsWith('oklab(') ||
    v.startsWith('color-mix(')
  );
}

function classifyToken(name: string, value: string): TokenCategory {
  const n = name.toLowerCase();
  const v = value.toLowerCase();
  if (isColorValue(v) && !n.includes('shadow') && !n.includes('glow')) {
    return 'color';
  }
  if (n.includes('font') || n.includes('family') || n.includes('type-face')) {
    return 'font';
  }
  if (n.includes('radius') || n.includes('round')) {
    return 'radius';
  }
  if (n.includes('shadow') || n.includes('elev') || n.includes('glow')) {
    return 'shadow';
  }
  if (
    n.includes('ease') ||
    n.includes('dur') ||
    n.includes('motion') ||
    n.includes('spring') ||
    n.includes('transition') ||
    v.includes('cubic-bezier(') ||
    /^\d*\.?\d+m?s$/.test(v.trim())
  ) {
    return 'motion';
  }
  if (
    n.includes('space') ||
    n.includes('pad') ||
    n.includes('gap') ||
    n.includes('container') ||
    n.includes('max') ||
    n.includes('width') ||
    n.includes('height') ||
    n.includes('grid') ||
    n.includes('rule') ||
    n.includes('line') ||
    n.includes('size') ||
    n.includes('scale') ||
    n.includes('leading') ||
    n.includes('tracking')
  ) {
    return 'size';
  }
  return 'other';
}

function inferRoleHint(name: string, category: TokenCategory, group: string, isZh: boolean): string {
  const n = name.toLowerCase();
  if (category === 'color') {
    if (/(canvas|paper|bg|background|base|void|obsidian|cream)/.test(n)) {
      if (/(dark|inverse|band|night|charcoal|ink)/.test(n)) {
        return isZh ? '深色对比带/反色画布底色' : 'Dark contrast band / inverse canvas';
      }
      if (/(elev|card|sheet|surface|raised|panel)/.test(n)) {
        return isZh ? '浮层/卡片表面背景' : 'Elevated surface / card fill';
      }
      if (/(inset|muted|soft|tint|alt)/.test(n)) {
        return isZh ? '内嵌分区或弱化背景' : 'Inset or muted surface tint';
      }
      return isZh ? '主页面画布底色' : 'Primary page canvas background';
    }
    if (/(surface|card|sheet|panel|charcoal-surface)/.test(n)) {
      return isZh ? '二级容器/模块表面色' : 'Secondary container surface';
    }
    if (/(ink|text|fg|foreground)/.test(n)) {
      if (/(inverse|light|on-dark)/.test(n)) {
        return isZh ? '深色底反白文字层级' : 'Inverse ink on dark surfaces';
      }
      if (/(muted|subtle|dim|faint|tertiary|ghost)/.test(n)) {
        return isZh ? '辅助说明与元信息文字' : 'Muted metadata & caption text';
      }
      if (/(soft|secondary|body)/.test(n)) {
        return isZh ? '正文与二级阅读文字' : 'Body & secondary copy ink';
      }
      return isZh ? '主标题与高对比核心文字' : 'Primary heading & core ink';
    }
    if (/(rule|border|line|divider|hairline|grid)/.test(n)) {
      if (/strong|active|heavy/.test(n)) {
        return isZh ? '强化结构边框与激活分割线' : 'Strong structural rule / active divider';
      }
      if (/grid|minor|major/.test(n)) {
        return isZh ? '背景制图网格参考线' : 'Drafting background grid hairline';
      }
      return isZh ? '常规 1px 结构分割线' : 'Standard 1px structural hairline';
    }
    if (/(accent|brand|primary|redline|vermilion|cta|ember|signal|cobalt|ochre|jade|gold|terra|rust|crimson|coral|lime|violet|blue|green|verified|slate)/.test(n)) {
      if (/soft|wash|tint|bg/.test(n)) {
        return isZh ? '强调色低透明度衬底' : 'Low-opacity accent wash / tint';
      }
      if (/hover|active|press|deep/.test(n)) {
        return isZh ? '交互悬停/按下强调色' : 'Interactive hover / active accent';
      }
      return isZh ? '核心视觉强调与交互信号色' : 'Core brand accent / action signal';
    }
  }
  if (category === 'font') {
    if (/display|serif|heading|title/.test(n)) {
      return isZh ? '展示标题与主视觉字体栈' : 'Display & headline font stack';
    }
    if (/mono|code|num|tabular/.test(n)) {
      return isZh ? '编号/数据/等宽标注字体栈' : 'Monospace index & tabular numeric stack';
    }
    return isZh ? '正文与界面通用字体栈' : 'Body & UI font stack';
  }
  if (category === 'radius') {
    return isZh ? '圆角几何尺度' : 'Corner radius scale';
  }
  if (category === 'motion') {
    return isZh ? '动效曲线与过渡节奏' : 'Easing curve / transition timing';
  }
  if (category === 'shadow') {
    return isZh ? '层级阴影与景深光效' : 'Elevation shadow / depth glow';
  }
  if (group) return group;
  return isZh ? '系统变量' : 'System token';
}

function hexLuminance(raw: string): number | null {
  const v = raw.trim().toLowerCase();
  let hex = '';
  if (/^#[0-9a-f]{3}$/.test(v)) {
    hex = v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
  } else if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(v)) {
    hex = v.slice(1, 7);
  } else {
    return null;
  }
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function parseTokensCss(rawCss: string, isZh = true): ParsedDesignTokens {
  const tokens: ParsedToken[] = [];
  const headerCommentMatch = rawCss.match(/\/\*([\s\S]*?)\*\//);
  const headerComment = headerCommentMatch
    ? headerCommentMatch[1].replace(/\s+/g, ' ').trim()
    : '';

  // Walk blocks preserving section comments and detecting dark scope selectors
  const blockRegex = /([^{}]+)\{([^{}]*)\}/g;
  let match: RegExpExecArray | null;
  const seenKeys = new Set<string>();

  while ((match = blockRegex.exec(rawCss)) !== null) {
    const selector = match[1].replace(/\/\*[\s\S]*?\*\//g, '').trim();
    const body = match[2];
    const isRootLike = selector.includes(':root') || selector === 'html';
    const isDarkLike = /dark|theme="dark"/i.test(selector);
    if (!isRootLike && !isDarkLike) continue;
    const scope: 'root' | 'dark' = isDarkLike ? 'dark' : 'root';

    let currentGroup = '';
    const lines = body.split('\n');
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      const commentOnly = line.match(/^\/\*([\s\S]*?)\*\/$/);
      if (commentOnly) {
        currentGroup = commentOnly[1].replace(/\s+/g, ' ').trim();
        continue;
      }

      const inlineCommentMatch = line.match(/\/\*(.*?)\*\//);
      const cleanedLine = line.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      const declMatch = cleanedLine.match(/^(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);?$/);
      if (!declMatch) continue;

      const name = declMatch[1].trim();
      const value = declMatch[2].trim();
      const dedupeKey = `${scope}:${name}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      const category = classifyToken(name, value);
      const inlineNote = inlineCommentMatch ? inlineCommentMatch[1].trim() : '';
      const roleHint = inlineNote || inferRoleHint(name, category, currentGroup, isZh);
      tokens.push({
        name,
        value,
        category,
        group: currentGroup,
        roleHint,
        scope,
      });
    }
  }

  const rootTokens = tokens.filter((t) => t.scope === 'root');
  const activeTokens = rootTokens.length > 0 ? rootTokens : tokens;

  const colors = activeTokens.filter((t) => t.category === 'color');
  const fonts = activeTokens.filter((t) => t.category === 'font');
  const radii = activeTokens.filter((t) => t.category === 'radius');
  const motion = activeTokens.filter((t) => t.category === 'motion');
  const shadows = activeTokens.filter((t) => t.category === 'shadow');
  const spacing = activeTokens.filter((t) => t.category === 'size');
  const other = activeTokens.filter((t) => t.category === 'other');

  const canvasCandidate = colors.find((c) =>
    /^--(paper|canvas|canvas-paper|bg|bg-primary|color-bg|color-canvas|surface-canvas|base|void|obsidian)$/i.test(
      c.name
    )
  ) || colors.find((c) => /(canvas|paper|bg|background|base)/i.test(c.name) && !/(dark|band|inset|soft|elev|hover)/i.test(c.name)) || colors[0];

  const inkCandidate = colors.find((c) =>
    /^--(ink|text|fg|color-ink|color-text|ink-primary|text-primary)$/i.test(c.name)
  ) || colors.find((c) => /(ink|text|fg)/i.test(c.name) && !/(muted|soft|inverse|subtle|dim)/i.test(c.name));

  const accentCandidate = colors.find((c) =>
    /(accent|brand|redline|vermilion|signal|primary-color|cta|ember|cobalt|crimson|coral|gold|rust|terra|violet)/i.test(
      c.name
    ) && !/(soft|hover|wash|tint|line|bg|glow|muted)/i.test(c.name)
  ) || colors.find((c) => /(verified|blue|red|orange|green|yellow|purple|teal|amber|slate)/i.test(c.name) && !/(soft|tint)/i.test(c.name));

  const canvasLum = canvasCandidate ? hexLuminance(canvasCandidate.value) : null;
  const hasDarkBand = colors.some((c) => /(band|dark|night|charcoal|obsidian)/i.test(c.name));
  const polarity: 'light' | 'dark' | 'mixed' =
    canvasLum !== null
      ? canvasLum < 0.25
        ? 'dark'
        : hasDarkBand
          ? 'mixed'
          : 'light'
      : 'light';

  return {
    tokens,
    colors,
    fonts,
    spacing,
    radii,
    motion,
    shadows,
    other,
    polarity,
    primaryCanvas: canvasCandidate?.value,
    primaryInk: inkCandidate?.value,
    primaryAccent: accentCandidate?.value,
    headerComment,
  };
}

function humanizeTokenName(name: string): string {
  return name
    .replace(/^--/, '')
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function formatTableRow(cells: string[]): string {
  return `| ${cells.map((c) => c.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()).join(' | ')} |`;
}

export function generateDesignMd(
  site: SiteEntry,
  parsed: ParsedDesignTokens,
  mode: 'compact' | 'extended',
  isZh = true
): string {
  const title = isZh ? `${site.productNameZh} · ${site.productName}` : site.productName;
  const summary = isZh ? site.summary : site.summaryEn;
  const moments = isZh ? site.signatureMoments : site.signatureMomentsEn;
  const polarityLabel =
    parsed.polarity === 'dark'
      ? isZh ? 'dark（深色主导画布）' : 'dark'
      : parsed.polarity === 'mixed'
        ? isZh ? 'light + dark bands（浅底主画布 + 深色对比叙事带）' : 'light (with dark contrast bands)'
        : isZh ? 'light（浅色主导画布）' : 'light';

  const lines: string[] = [
    `# ${title} — DESIGN.md`,
    `> ${parsed.headerComment || (isZh ? site.verticalZh : site.vertical)}`,
    '',
    `**Theme:** ${polarityLabel}`,
    ...(__SHOW_REFERENCE_SOURCES__ && site.referenceUrl
      ? [`**Source:** ${site.referenceName} (${site.referenceUrl})`]
      : []),
    `**Isolated Path:** \`sites/${site.slug}/tokens.css\``,
    '',
  ];

  if (mode === 'extended') {
    lines.push(
      isZh
        ? '本文件由站点真实 `tokens.css` 与结构档案自动提炼而成，可直接复制给任意设计/编码工具复现相同的视觉层次、配色克制与节奏比例。'
        : 'Generated directly from this site\'s `tokens.css` and archive metadata. Paste directly into coding/design tools to reproduce the same surface polarity, typographic hierarchy, and structural discipline.',
      '',
      `## Overview`,
      summary,
      ''
    );
  }

  // Colors table
  const colorList = mode === 'compact' ? parsed.colors.slice(0, 12) : parsed.colors;
  if (colorList.length > 0) {
    lines.push(
      `## Tokens — Colors`,
      '',
      formatTableRow([isZh ? 'Name' : 'Name', 'Value', 'Token', isZh ? 'Role' : 'Role']),
      '|------|-------|-------|------|'
    );
    for (const tok of colorList) {
      lines.push(formatTableRow([humanizeTokenName(tok.name), `\`${tok.value}\``, `\`${tok.name}\``, tok.roleHint]));
    }
    if (mode === 'compact' && parsed.colors.length > colorList.length) {
      lines.push(
        '',
        isZh
          ? `> 其余 ${parsed.colors.length - colorList.length} 个色彩变量请切换至 Extended 或 CSS Variables 查看。`
          : `> Switch to Extended or CSS Variables for ${parsed.colors.length - colorList.length} additional color tokens.`
      );
    }
    lines.push('');
  }

  // Typography
  if (parsed.fonts.length > 0) {
    lines.push(
      `## Tokens — Typography`,
      '',
      formatTableRow(['Token', 'Stack', 'Role']),
      '|-------|-------|------|'
    );
    for (const tok of parsed.fonts) {
      lines.push(formatTableRow([`\`${tok.name}\``, `\`${tok.value}\``, tok.roleHint]));
    }
    lines.push('');
  }

  // Layout, Radii, Shadows & Motion
  const layoutTokens = [...parsed.spacing, ...parsed.radii, ...parsed.shadows, ...parsed.motion];
  const shownLayout = mode === 'compact' ? layoutTokens.slice(0, 8) : layoutTokens;
  if (shownLayout.length > 0) {
    lines.push(
      `## Tokens — Layout, Radius & Motion`,
      '',
      formatTableRow(['Token', 'Value', 'Role']),
      '|-------|-------|------|'
    );
    for (const tok of shownLayout) {
      lines.push(formatTableRow([`\`${tok.name}\``, `\`${tok.value}\``, tok.roleHint]));
    }
    lines.push('');
  }

  if (mode === 'extended') {
    if (moments.length > 0) {
      lines.push(`## Signature Mechanics`, '');
      moments.forEach((m, idx) => {
        lines.push(`${idx + 1}. ${m}`);
      });
      lines.push('');
    }

    lines.push(
      `## Implementation Guardrails`,
      isZh
        ? '- 严格保持色彩角色克制：主画布 + 中性墨色阶 + 单一（或语义级）强调色，避免多余装饰渐变与重复嵌套边框。'
        : '- Keep strict color role restraint: primary canvas, neutral ink ramp, and restrained semantic accents only.',
      isZh
        ? '- 中文展示标题保持端正（`font-style: normal`），并显式引入矢量字体（如 `Noto Sans SC` / `Space Grotesk` / `Inter` / `JetBrains Mono`）。'
        : '- Load crisp vector webfonts explicitly and avoid unrequested nested card borders.',
      isZh
        ? '- 涉及 `position: sticky` 的祖先容器必须使用 `overflow-x: clip`，严禁 `overflow-x: hidden`。'
        : '- Use `overflow-x: clip` (never `overflow-x: hidden`) on ancestors of `position: sticky` elements.',
      '',
      `## CSS Starter`,
      '```css',
      ':root {',
      ...[...parsed.colors.slice(0, 8), ...parsed.fonts.slice(0, 3), ...parsed.radii.slice(0, 2)].map(
        (t) => `  ${t.name}: ${t.value};`
      ),
      '}',
      '```',
      ''
    );
  }

  return lines.join('\n').trim() + '\n';
}

export function generateTailwindV4Css(site: SiteEntry, parsed: ParsedDesignTokens): string {
  const lines: string[] = [
    `/* ${site.productNameZh} (${site.productName}) — Tailwind v4 @theme */`,
    `/* Source: sites/${site.slug}/tokens.css */`,
    '@import "tailwindcss";',
    '',
    '@theme {',
  ];

  const addSection = (label: string, items: ParsedToken[], prefix: string) => {
    if (items.length === 0) return;
    lines.push(`  /* ${label} */`);
    for (const tok of items) {
      const clean = tok.name.replace(/^--/, '');
      const twKey = clean.startsWith(`${prefix}-`) ? `--${clean}` : `--${prefix}-${clean}`;
      lines.push(`  ${twKey}: ${tok.value};`);
    }
    lines.push('');
  };

  addSection('Colors', parsed.colors, 'color');
  addSection('Typography', parsed.fonts, 'font');
  addSection('Radius', parsed.radii, 'radius');
  addSection('Shadows', parsed.shadows, 'shadow');
  addSection('Motion', parsed.motion, 'ease');

  if (parsed.spacing.length > 0) {
    lines.push('  /* Layout & Spacing */');
    for (const tok of parsed.spacing) {
      const clean = tok.name.replace(/^--/, '');
      lines.push(`  --spacing-${clean}: ${tok.value};`);
    }
    lines.push('');
  }

  if (lines[lines.length - 1] === '') lines.pop();
  lines.push('}', '');
  return lines.join('\n');
}

export function generateCssVariables(rawCss: string): string {
  return rawCss.trim() + '\n';
}

export function generateDesignTokensJson(site: SiteEntry, parsed: ParsedDesignTokens): string {
  const tokenMap = (items: ParsedToken[], type: string) => {
    const out: Record<string, {$value: string; $type: string; $description: string}> = {};
    for (const tok of items) {
      out[tok.name.replace(/^--/, '')] = {
        $value: tok.value,
        $type: type,
        $description: tok.roleHint,
      };
    }
    return out;
  };

  const payload = {
    $metadata: {
      name: `${site.productNameZh} · ${site.productName}`,
      slug: site.slug,
      ...(__SHOW_REFERENCE_SOURCES__ && site.referenceUrl
        ? {referenceUrl: site.referenceUrl}
        : {}),
      polarity: parsed.polarity,
      source: `sites/${site.slug}/tokens.css`,
    },
    color: tokenMap(parsed.colors, 'color'),
    fontFamily: tokenMap(parsed.fonts, 'fontFamily'),
    dimension: tokenMap(parsed.spacing, 'dimension'),
    radius: tokenMap(parsed.radii, 'dimension'),
    shadow: tokenMap(parsed.shadows, 'shadow'),
    motion: tokenMap(parsed.motion, 'cubicBezier'),
    ...(parsed.other.length > 0 ? {other: tokenMap(parsed.other, 'other')} : {}),
  };

  return JSON.stringify(payload, null, 2) + '\n';
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], {type: `${mimeType};charset=utf-8`});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
