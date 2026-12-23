import type {DesignPointEntry} from '../components/DesignPointModal';

export type NormalizedDesignPointRole =
  | 'hero'
  | 'nav'
  | 'showcase'
  | 'matrix'
  | 'interactive'
  | 'narrative';

export interface DesignPointRoleMeta {
  id: 'all' | NormalizedDesignPointRole;
  zh: string;
  en: string;
  order: number;
}

export const DESIGN_POINT_DIMENSION_TABS: DesignPointRoleMeta[] = [
  {id: 'all', zh: '全部维度', en: 'All Dimensions', order: 0},
  {id: 'hero', zh: '首屏舞台', en: 'Hero Stage', order: 1},
  {id: 'nav', zh: '导航与筛选', en: 'Nav & Discovery', order: 2},
  {id: 'showcase', zh: '陈列与卡片', en: 'Cards & Display', order: 3},
  {id: 'matrix', zh: '信息与转化', en: 'Value & Conversion', order: 4},
  {id: 'interactive', zh: '交互与流程', en: 'Interactive & Flow', order: 5},
  {id: 'narrative', zh: '叙事与页脚', en: 'Narrative & Footer', order: 6},
];

const ROLE_NORMALIZATION_MAP: Record<string, NormalizedDesignPointRole> = {
  hero: 'hero',
  discovery: 'nav',
  navigation: 'nav',
  entry: 'nav',
  showcase: 'showcase',
  gallery: 'showcase',
  bento: 'showcase',
  matrix: 'matrix',
  pricing: 'matrix',
  cta: 'matrix',
  social: 'matrix',
  roster: 'matrix',
  interactive: 'interactive',
  process: 'interactive',
  journey: 'interactive',
  narrative: 'narrative',
  testimonials: 'narrative',
  footer: 'narrative',
};

export function normalizeDesignPointRole(role: string): NormalizedDesignPointRole {
  return ROLE_NORMALIZATION_MAP[role] ?? 'showcase';
}

export function getNormalizedRoleLabel(role: string, isZh: boolean): string {
  const norm = normalizeDesignPointRole(role);
  const found = DESIGN_POINT_DIMENSION_TABS.find((t) => t.id === norm);
  return found ? (isZh ? found.zh : found.en) : norm;
}

function getRoleOrder(role: string): number {
  const norm = normalizeDesignPointRole(role);
  return DESIGN_POINT_DIMENSION_TABS.find((t) => t.id === norm)?.order ?? 99;
}

/**
 * Strip reference site names, variant prefixes, code jargon, CSS properties,
 * raw unit tokens, and HTML/framework mentions so every Design Point reads as
 * pure, business-agnostic, tech-stack-free UX/UI guidance.
 */
export function cleanUxUiText(raw: string, isZh: boolean): string {
  if (!raw) return '';
  let text = raw;

  // 1. Remove leading "还原 XXX / 复刻 XXX / 发散 03 · / 同源变体：" phrasing
  if (isZh) {
    text = text
      .replace(/^[A-Za-z0-9.\-_\s]*同源第[一二三四五六\d]+变体[：:]\s*/g, '')
      .replace(/^发散\s*0?\d+\s*[·・:：\-]\s*/g, '')
      .replace(/^(?:精准)?(?:还原|复刻|承接)\s*[A-Za-z0-9._\-\s]+\s*(?:全站|首屏|标志性|最具辨识度的|极具巧思的)?/g, '')
      .replace(/（#[a-zA-Z0-9_-]+）/g, '')
      .replace(/\(#([a-zA-Z0-9_-]+)\)/g, '');
  } else {
    text = text
      .replace(/^(?:Exact\s+)?(?:Recreation|Port|Variant\s*0?\d+)\s*(?:of|:|·)\s*/gi, '')
      .replace(/\(#[a-zA-Z0-9_-]+\)/g, '');
  }

  type ReplaceRule = [RegExp, string | ((match: string) => string)];

  // 2. Replace common technical/implementation terms with natural UX/UI language
  const zhReplacements: ReplaceRule[] = [
    [/polygon\s*clip-path/gi, '几何斜角裁切'],
    [/clip-path/gi, '几何轮廓裁切'],
    [/SVG\s*stroke-dashoffset/gi, '线条逐笔描出'],
    [/stroke-dashoffset/gi, '线条逐笔描出'],
    [/animation-play-state:\s*paused/gi, '立即暂停动态'],
    [/cubic-bezier\([^)]*\)/gi, '先快后慢、轻盈阻尼的平滑节奏'],
    [/prefers-reduced-motion/gi, '减弱动态偏好'],
    [/backdrop-filter/gi, '背景磨砂虚化'],
    [/pointer-events(?:\s*:\s*\w+)?/gi, '鼠标穿透交互'],
    [/overflow(?:-x|-y)?\s*:\s*(?:hidden|clip|auto|scroll)/gi, '画框内干净裁切'],
    [/translate[XYZ]?\([^)]*\)/gi, '轻量位移反馈'],
    [/\btranslateY\b/gi, '垂直上浮'],
    [/\btranslateX\b/gi, '横向位移'],
    [/\btranslate\b/gi, '位移'],
    [/rotate\([^)]*\)/gi, '轻微倾斜'],
    [/\brotate\b/gi, '旋转'],
    [/scale\([^)]*\)/gi, '微微缩放'],
    [/\bscale\b/gi, '缩放'],
    [/border-radius/gi, '圆角'],
    [/box-shadow/gi, '柔和投影'],
    [/z-index/gi, '前后层级'],
    [/padding\/border\/background\/radius/gi, '内边距、描边、底色与圆角'],
    [/\b(?:padding|margin|border|background|radius|opacity|transform|flex|grid)\b/gi, (m: string) => {
      const map: Record<string, string> = {
        padding: '留白',
        margin: '间距',
        border: '描边',
        background: '底色',
        radius: '圆角',
        opacity: '透明度',
        transform: '位移缩放',
        flex: '弹性排布',
        grid: '网格排布',
      };
      return map[m.toLowerCase()] ?? '';
    }],
    [/\bhover\b/gi, '悬停'],
    [/\bfocus\b/gi, '聚焦'],
    [/\bsticky\b/gi, '吸附停留'],
    [/\bRange\s*滑轨/gi, '连续调节滑杆'],
    [/\bCSS\s*线性遮罩/gi, '渐变擦拭遮罩'],
    [/\bCSS\s*几何裁切/gi, '几何斜角裁切'],
    [/第三方\s*(?:Canvas|WebGL|JS)\s*/gi, '第三方重型动效'],
    [/\bCSS\s*|\bHTML\s*|\bJS\s*|\bDOM\s*|\bWebGL2?\s*|\bGLSL\s*|\bCanvas\s*|\bReact\s*|\bTailwind\s*|\biframe\s*|\bFBO\s*/gi, ''],
    [/\bSVG\b/gi, '矢量图形'],
    [/\bTab\b/gi, '切换项'],
    [/\bHUD\b/g, '轻量化状态提示'],
    [/\bHero\b/gi, '首屏'],
    [/\bSplit Hero\b/gi, '左右分栏首屏'],
    [/\bKicker\b/gi, '顶部小引题'],
    [/\bNEW\s*角标/gi, '角标标签'],
    [/\btag\s*标签/gi, '小标签'],
    [/\bimg-1\b/gi, '主图'],
    [/\bimg-2\b/gi, '细节副图'],
    [/--[a-zA-Z0-9_-]+/g, ''],
    [/#[0-9a-fA-F]{3,8}\b/g, ''],
    [/rgba?\([^)]*\)/gi, '半透明底色'],
    [/\b\d+(\.\d+)?\s*(?:px|rem|em|vw|vh|fr|ms)\b/gi, (m: string) => {
      if (/ms$/i.test(m)) return '短暂平滑的';
      if (/vh$/i.test(m)) return '整屏高度比例';
      if (/vw$/i.test(m)) return '视口宽度比例';
      return '';
    }],
    [/\b(?:repeat|minmax|calc|clamp)\([^)]*\)/gi, '自适应比例'],
    [/\btop\s*:\s*\d+%?/gi, '上方黄金分割位置'],
    [/\bleft\s*:\s*\d+%?/gi, '居中分割位置'],
    [/\b\d+(\.\d+)?\s*:\s*\d+(\.\d+)?\b/g, (m: string) => {
      if (/^\d+:\d+$/.test(m) && (m === '3:4' || m === '4:3' || m === '16:9' || m === '16:10' || m === '1:1' || m === '2:3')) {
        return m;
      }
      return '主次比例';
    }],
    [/\s*·\s*·+/g, ' · '],
    [/`([^`]*)`/g, '$1'],
    [/\(\s*\)/g, ''],
    [/（\s*）/g, ''],
    [/、\s*、+/g, '、'],
    [/，\s*，+/g, '，'],
    [/。\s*。+/g, '。'],
    [/\s{2,}/g, ' '],
  ];

  const enReplacements: ReplaceRule[] = [
    [/polygon\s*clip-path/gi, 'diagonal geometric corner fold'],
    [/clip-path/gi, 'geometric mask'],
    [/stroke-dashoffset/gi, 'line-drawing reveal'],
    [/animation-play-state:\s*paused/gi, 'instant motion pause'],
    [/cubic-bezier\([^)]*\)/gi, 'smooth damped deceleration'],
    [/prefers-reduced-motion/gi, 'reduced-motion preferences'],
    [/backdrop-filter/gi, 'frosted blur'],
    [/border-radius/gi, 'corner rounding'],
    [/box-shadow/gi, 'soft shadow'],
    [/z-index/gi, 'layer order'],
    [/\b(?:CSS|HTML|JS|DOM|WebGL2?|GLSL|Canvas|React|Tailwind|iframe|SVG|FBO)\b/gi, ''],
    [/--[a-zA-Z0-9_-]+/g, ''],
    [/#[0-9a-fA-F]{3,8}\b/g, ''],
    [/rgba?\([^)]*\)/gi, 'translucent tint'],
    [/\b\d+(\.\d+)?\s*(?:px|rem|em|vw|vh|fr|ms)\b/gi, ''],
    [/\bimg-1\b/gi, 'primary visual'],
    [/\bimg-2\b/gi, 'secondary detail visual'],
    [/`([^`]*)`/g, '$1'],
    [/\(\s*\)/g, ''],
    [/\s{2,}/g, ' '],
  ];

  const rules = isZh ? zhReplacements : enReplacements;
  for (const [pattern, replacement] of rules) {
    text =
      typeof replacement === 'string'
        ? text.replace(pattern, replacement)
        : text.replace(pattern, replacement);
  }

  let out = text
    .replace(/^[·・、，。；:：\s-]+/, '')
    .replace(/\s+([，。、；：])/g, '$1')
    .replace(/（\s+/g, '（')
    .replace(/\s+）/g, '）')
    .replace(/，\s*。/g, '。')
    .replace(/、\s*。/g, '。')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (isZh) {
    out = out
      .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
      .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
      .replace(/或第三方(?=[，。、；])/g, '或复杂动效库')
      .replace(/短暂平滑的\s*先快后慢/g, '短暂平滑、先快后慢');
  }
  return out;
}

export function cleanUxUiTitle(raw: string, isZh: boolean): string {
  return cleanUxUiText(raw, isZh)
    .replace(/\s*[（(][^）)]*(?:可点击|还原|复刻)[^）)]*[）)]\s*$/g, '')
    .replace(/^×\s*/, '')
    .trim();
}

export function cleanUxUiTags(tags: string[], isZh: boolean): string[] {
  return tags
    .map((t) => cleanUxUiText(t, isZh))
    .map((t) => t.replace(/[0-9.]+\s*×\s*/g, '').trim())
    .filter((t) => t.length >= 2);
}

export interface PromptBuildOptions {
  isZh: boolean;
  mode: 'compact' | 'extended';
  targetProduct?: string;
}

export function buildDesignPointPrompt(
  dp: DesignPointEntry,
  {isZh, mode, targetProduct}: PromptBuildOptions
): string {
  const custom = isZh ? dp.promptZh : dp.promptEn;
  const targetClean = (targetProduct ?? '').trim();

  if (custom && custom.trim()) {
    const slotLabel = isZh ? '[替换为你的产品或页面模块]' : '[replace with your product or section]';
    const finalTarget = targetClean || slotLabel;
    return custom.replace(/\{\{target\}\}/g, finalTarget).trim();
  }

  const roleLabel = getNormalizedRoleLabel(dp.regionRole, isZh);
  const title = cleanUxUiTitle(isZh ? dp.titleZh : dp.titleEn, isZh);
  const summary = cleanUxUiText(isZh ? dp.summaryZh : dp.summaryEn, isZh);
  const spatial = cleanUxUiText(isZh ? dp.spatialSpecZh : dp.spatialSpecEn, isZh);
  const interaction = cleanUxUiText(isZh ? dp.interactionSpecZh : dp.interactionSpecEn, isZh);
  const guardrail = cleanUxUiText(isZh ? dp.antiRegressionZh : dp.antiRegressionEn, isZh);
  const tags = cleanUxUiTags(isZh ? dp.grammarTagsZh : dp.grammarTagsEn, isZh).slice(0, 4);

  if (isZh) {
    const subject = targetClean
      ? `请为「${targetClean}」设计一个采用「${title}」体验模式的「${roleLabel}」区域。`
      : `请为我的产品/页面（[替换为你的产品类型与目标]）设计一个采用「${title}」体验模式的「${roleLabel}」区域。`;

    if (mode === 'compact') {
      return [
        subject,
        `核心体验：${summary}`,
        spatial ? `布局与层次：${spatial}` : '',
        interaction ? `交互与动效手感：${interaction}` : '',
        guardrail ? `避免退化：${guardrail}` : '',
        '实现要求：沿用我当前项目的技术栈、品牌配色、字体与真实业务文案，只复用上述 UX/UI 构图、层级与交互节奏，不要照搬示例行业名词。',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `# UX/UI 设计点复用指令：${title}`,
      `> 区域角色：${roleLabel} · 核心特征：${tags.join(' / ') || '通用交互体验'}`,
      '',
      '## 1. 应用目标',
      subject,
      summary,
      '',
      '## 2. 空间构图与视觉克制',
      spatial || '保持清晰的主次比例与单一视觉焦点，避免多余外框、装饰角标与无意义的层级堆叠。',
      '',
      '## 3. 交互触发、反馈与动态手感',
      interaction || '所有交互都应给予即时、柔和且符合直觉的状态反馈；若存在连续动态效果，需支持悬停暂停或减弱动态降级。',
      '',
      '## 4. 移动端与体验边界',
      '- 在窄屏设备上自然切换为舒适的单列或双列排布，确保文字清晰、点击区域充足、不出现横向溢出。',
      '- 若页面包含连续动画或视差效果，请在用户开启减弱动态偏好时平滑降级为清晰静态展示。',
      '',
      '## 5. 必须避免的常见错误',
      guardrail || '严禁退化成千篇一律的等大圆角卡片网格，也不要通过堆砌标签和阴影制造虚假精致感。',
      '',
      '## 6. 复用约束（无关业务与技术栈）',
      '- 本指令只定义 UX/UI 结构、节奏与交互手感，不绑定任何特定框架或组件库。',
      '- 请完全替换为我当前产品的真实文案、视觉素材与配色体系，不要带入任何示例行业术语。',
    ].join('\n');
  }

  // English Prompt
  const subjectEn = targetClean
    ? `Design the "${roleLabel}" section for "${targetClean}" using the "${title}" UX/UI pattern.`
    : `Design the "${roleLabel}" section for my product ([replace with your product and goal]) using the "${title}" UX/UI pattern.`;

  if (mode === 'compact') {
    return [
      subjectEn,
      `Core feel: ${summary}`,
      spatial ? `Layout & hierarchy: ${spatial}` : '',
      interaction ? `Interaction & motion: ${interaction}` : '',
      guardrail ? `Avoid: ${guardrail}` : '',
      'Constraint: Use my current project’s own stack, brand palette, typography, and real domain copy—reproduce only the UX/UI rhythm, hierarchy, and interaction feel.',
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `# UX/UI Design Pattern Prompt: ${title}`,
    `> Region Role: ${roleLabel} · Qualities: ${tags.join(' / ') || 'Reusable UX/UI pattern'}`,
    '',
    '## 1. Objective',
    subjectEn,
    summary,
    '',
    '## 2. Composition & Visual Restraint',
    spatial || 'Preserve a single clear focal point, varied module proportions, and restrained container chrome.',
    '',
    '## 3. Interaction, Feedback & Motion Feel',
    interaction || 'Provide immediate, smooth, well-damped feedback on hover, click, or drag; pause ambient loops on hover.',
    '',
    '## 4. Responsive & Accessibility Baseline',
    '- Adapt gracefully to narrow mobile screens with generous tap targets and zero horizontal overflow.',
    '- Respect reduced-motion preferences by offering a crisp static presentation.',
    '',
    '## 5. Guardrails (What Not to Do)',
    guardrail || 'Do not collapse this layout into uniform boxed card grids or decorate media with unnecessary floating badges.',
    '',
    '## 6. Reuse Rules (Business- & Stack-Agnostic)',
    '- This prompt specifies pure UX/UI behavior and visual craft—implement it natively in my project’s existing stack.',
    '- Replace all placeholders with my own domain copy, media, and brand palette.',
  ].join('\n');
}

export function buildCombinedPrompt(
  points: DesignPointEntry[],
  {isZh, mode, targetProduct}: PromptBuildOptions
): string {
  const ordered = [...points].sort((a, b) => getRoleOrder(a.regionRole) - getRoleOrder(b.regionRole));
  const targetClean = (targetProduct ?? '').trim();

  if (isZh) {
    const header = [
      `# 页面 UX/UI 组合设计指令（共 ${ordered.length} 个设计点）`,
      targetClean
        ? `请为「${targetClean}」规划并实现完整页面体验，按从上到下的阅读动线融合以下 ${ordered.length} 个独立 UX/UI 设计点：`
        : `请为我的产品（[替换为你的产品类型与目标]）规划并实现完整页面体验，按从上到下的阅读动线融合以下 ${ordered.length} 个独立 UX/UI 设计点：`,
      '',
    ];

    const body = ordered.map((dp, idx) => {
      const role = getNormalizedRoleLabel(dp.regionRole, true);
      const title = cleanUxUiTitle(dp.titleZh, true);
      const summary = cleanUxUiText(dp.summaryZh, true);
      const spatial = cleanUxUiText(dp.spatialSpecZh, true);
      const interaction = cleanUxUiText(dp.interactionSpecZh, true);
      const guardrail = cleanUxUiText(dp.antiRegressionZh, true);

      if (mode === 'compact') {
        return `${idx + 1}. 【${role}】${title}：${summary}${guardrail ? `（避免：${guardrail}）` : ''}`;
      }
      return [
        `## ${String(idx + 1).padStart(2, '0')} · ${role}：${title}`,
        `- 核心体验：${summary}`,
        spatial ? `- 构图与层次：${spatial}` : '',
        interaction ? `- 交互与动态手感：${interaction}` : '',
        guardrail ? `- 避坑红线：${guardrail}` : '',
        '',
      ]
        .filter(Boolean)
        .join('\n');
    });

    const footer = [
      '',
      '## 全局统一约束',
      '- 所有模块必须共享同一套品牌色彩、字体气质与间距节奏，过渡自然连贯，避免拼贴感。',
      '- 仅复用上述 UX/UI 结构、节奏与交互手感，完全使用我当前项目的技术栈与真实业务内容。',
      '- 桌面端与窄屏移动端均需完整适配，保持文字易读、主次分明且支持减弱动态偏好。',
    ];

    return [...header, ...body, ...footer].join('\n').trim();
  }

  const headerEn = [
    `# Combined UX/UI Blueprint Prompt (${ordered.length} Design Points)`,
    targetClean
      ? `Design a cohesive page experience for "${targetClean}", flowing top-to-bottom across these ${ordered.length} reusable UX/UI patterns:`
      : `Design a cohesive page experience for my product ([replace with your product and goal]), flowing top-to-bottom across these ${ordered.length} reusable UX/UI patterns:`,
    '',
  ];

  const bodyEn = ordered.map((dp, idx) => {
    const role = getNormalizedRoleLabel(dp.regionRole, false);
    const title = cleanUxUiTitle(dp.titleEn, false);
    const summary = cleanUxUiText(dp.summaryEn, false);
    const spatial = cleanUxUiText(dp.spatialSpecEn, false);
    const interaction = cleanUxUiText(dp.interactionSpecEn, false);
    const guardrail = cleanUxUiText(dp.antiRegressionEn, false);

    if (mode === 'compact') {
      return `${idx + 1}. [${role}] ${title}: ${summary}${guardrail ? ` (Avoid: ${guardrail})` : ''}`;
    }
    return [
      `## ${String(idx + 1).padStart(2, '0')} · ${role}: ${title}`,
      `- Core feel: ${summary}`,
      spatial ? `- Layout: ${spatial}` : '',
      interaction ? `- Interaction: ${interaction}` : '',
      guardrail ? `- Guardrail: ${guardrail}` : '',
      '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const footerEn = [
    '',
    '## Global Cohesion Rules',
    '- Unify all regions under one coherent brand palette, typographic voice, and spacing rhythm so the page feels designed as a whole.',
    '- Reuse only the UX/UI mechanics above; implement natively in my current stack with my own domain content.',
    '- Ensure crisp desktop and mobile responsiveness with reduced-motion fallback.',
  ];

  return [...headerEn, ...bodyEn, ...footerEn].join('\n').trim();
}
