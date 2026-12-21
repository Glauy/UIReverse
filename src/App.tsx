import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  List,
  Monitor,
  Moon,
  Search,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import sitesData from './data/sites.json';
import designPointsData from './data/design-points.json';
import {SiteDetailPage, type SiteEntry} from './components/SiteDetailPage';
import {SitePreviewThumbnail} from './components/SitePreviewThumbnail';
import {DesignPointsView} from './components/DesignPointsView';
import {DesignPointModal, type DesignPointEntry} from './components/DesignPointModal';

type CategoryId =
  | 'all'
  | 'ecommerce'
  | 'photo'
  | 'spatial'
  | 'saas'
  | 'service'
  | 'editorial'
  | 'hardware';
type ThemeId = 'atelier' | 'swiss' | 'botanical';
type ColorMode = 'light' | 'dark';

const SITES = sitesData as SiteEntry[];
const DESIGN_POINTS = designPointsData as DesignPointEntry[];

const THEMES: {id: ThemeId; zh: string; en: string}[] = [
  {id: 'atelier', zh: '手札', en: 'Atelier'},
  {id: 'swiss', zh: '瑞士', en: 'Swiss'},
  {id: 'botanical', zh: '森系', en: 'Botanical'},
];

const CATEGORY_MAP: Record<string, Exclude<CategoryId, 'all'>> = {
  studioloop: 'ecommerce',
  trevornoah: 'photo',
  muralofthoughts: 'service',
  dirtyhands: 'spatial',
  portrait: 'editorial',
  theneuron: 'ecommerce',
  statehouse: 'saas',
  'pizza-amici': 'spatial',
  moremud: 'ecommerce',
  generaladmission: 'spatial',
  cospace: 'spatial',
  brightpath: 'service',
  'brightpath-timbre': 'service',
  travelio: 'spatial',
  goodgarms: 'photo',
  'goodgarms-liangwu': 'ecommerce',
  super: 'saas',
  bannerbear: 'saas',
  clay: 'saas',
  synthesia: 'saas',
  zentry: 'hardware',
  notion: 'saas',
  'notion-cineboard': 'photo',
  ui8: 'ecommerce',
  'ui8-typepress': 'ecommerce',
  daylight: 'hardware',
  'daylight-qingzhou': 'hardware',
  vonder: 'hardware',
  niceunderground: 'hardware',
  myhealthprac: 'hardware',
  radiant: 'hardware',
  visaro: 'hardware',
  northeasttomato: 'ecommerce',
  ysabella: 'editorial',
  provence: 'spatial',
  longeva: 'service',
  'longeva-hengdu': 'service',
  cabino: 'spatial',
  'cabino-baiya': 'spatial',
  'cabino-moshang': 'spatial',
  leafline: 'spatial',
  'leafline-muyu': 'spatial',
  wrapped: 'ecommerce',
  freshfold: 'service',
  'cabino-qingmo': 'spatial',
  'oven-yingjie': 'photo',
  'statehouse-shixia': 'service',
  'brightpath-shiyue': 'service',
  'pluto-jiwei': 'hardware',
  'bewellfed-chongxian': 'ecommerce',
  'ugency-playwave': 'saas',
  'draftr-mozhu': 'saas',
  'mivora-senhuo': 'spatial',
  'blogger-xunwu': 'editorial',
  'crevo-jizhen': 'photo',
  'hazel-chenmo': 'editorial',
  'dermato-suyou': 'service',
  'habitline-yuxi': 'saas',
  'crevo-xuanqiong': 'hardware',
  'dermato-yingmu': 'photo',
  'crevo-qiongtong': 'hardware',
  'ecomission-chaosheng': 'saas',
  'flexora-zhengshi': 'service',
  'growth-haus-yeshi': 'service',
  'saucy-rig-juqi': 'ecommerce',
  'margaux-hart-wenyu': 'spatial',
  'oven-zhuoyi': 'hardware',
  'markfolio-yanzhi': 'saas',
  'markfolio-keygrid': 'saas',
  'oven-chuyin': 'editorial',
  'moremud-mudline': 'spatial',
  'illustrious-celestia': 'saas',
  'kite-plotline': 'saas',
  'kite-canvas': 'saas',
  'cospace-stoked': 'spatial',
  'visaro-suyi': 'editorial',
  'visaro-crateway': 'service',
  'teepin-voltframe': 'hardware',
  'teepin-xianying': 'photo',
  'teepin-portapu': 'saas',
  'cult-folia': 'editorial',
  'heron-banchi': 'ecommerce',
  'heron-gongdu': 'service',
  'lxl-nightbreeze': 'spatial',
};

const CATEGORIES: {id: CategoryId; zh: string; en: string}[] = [
  {id: 'all', zh: '全部', en: 'All'},
  {id: 'ecommerce', zh: '电商与零售', en: 'E-Commerce'},
  {id: 'photo', zh: '摄影与影像', en: 'Photo & Film'},
  {id: 'spatial', zh: '空间与文旅', en: 'Space & Travel'},
  {id: 'saas', zh: 'SaaS 与 AI', en: 'SaaS & AI'},
  {id: 'service', zh: '教育与服务', en: 'Services & Edu'},
  {id: 'editorial', zh: '品牌与出版', en: 'Brand & Zine'},
  {id: 'hardware', zh: '硬件与科学', en: 'Hardware & Sci'},
];

function getSiteCategory(slug: string): Exclude<CategoryId, 'all'> {
  return CATEGORY_MAP[slug] ?? 'editorial';
}

function getCategoryLabel(cat: Exclude<CategoryId, 'all'>, isZh: boolean): string {
  const found = CATEGORIES.find((c) => c.id === cat);
  return found ? (isZh ? found.zh : found.en) : '';
}

function normalizeRefUrl(url: string): string {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');
}

export default function App() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'atelier';
    const saved = window.localStorage.getItem('ui-reverse-theme') as ThemeId | null;
    return saved && ['atelier', 'swiss', 'botanical'].includes(saved) ? saved : 'atelier';
  });
  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('ui-reverse-mode') as ColorMode | null;
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId>('all');
  const [viewMode, setViewMode] = useState<'gallery' | 'index' | 'design-points'>('gallery');
  const [thumbMode, setThumbMode] = useState<'hero' | 'cover'>('hero');
  const [activeDetailSite, setActiveDetailSite] = useState<SiteEntry | null>(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.hash.match(/^#site-(.+)$/);
    if (!match) return null;
    const slug = decodeURIComponent(match[1]);
    return SITES.find((s) => s.slug === slug) ?? null;
  });
  const [activePreview, setActivePreview] = useState<SiteEntry | null>(null);
  const [activeDesignPoint, setActiveDesignPoint] = useState<DesignPointEntry | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showGuide, setShowGuide] = useState(false);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  const savedScrollYRef = useRef<number | null>(null);
  const returnAnchorSlugRef = useRef<string | null>(null);
  const pendingRestoreRef = useRef<{scrollY: number | null; slug: string | null} | null>(null);

  const isZh = lang === 'zh';

  // Sync visual theme & dark class cleanly to root <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', colorMode === 'dark');
    window.localStorage.setItem('ui-reverse-theme', theme);
    window.localStorage.setItem('ui-reverse-mode', colorMode);
  }, [theme, colorMode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: SITES.length,
      ecommerce: 0,
      photo: 0,
      spatial: 0,
      saas: 0,
      service: 0,
      editorial: 0,
      hardware: 0,
    };
    SITES.forEach((site) => {
      counts[getSiteCategory(site.slug)] += 1;
    });
    return counts;
  }, []);

  const siteOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    SITES.forEach((s, i) => map.set(s.slug, i));
    return map;
  }, []);

  const siblingsMap = useMemo(() => {
    const map = new Map<string, SiteEntry[]>();
    SITES.forEach((s) => {
      const key = normalizeRefUrl(s.referenceUrl);
      const list = map.get(key) ?? [];
      list.push(s);
      map.set(key, list);
    });
    return map;
  }, []);

  const filteredSites = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    const normalizedQ = normalizeRefUrl(rawQ);
    return SITES.filter((site) => {
      const catMatch = category === 'all' || getSiteCategory(site.slug) === category;
      if (!catMatch) return false;
      if (!rawQ) return true;
      const haystack = [
        site.slug,
        site.referenceName,
        site.referenceUrl,
        normalizeRefUrl(site.referenceUrl),
        site.referenceGenre,
        site.productName,
        site.productNameZh,
        site.vertical,
        site.verticalZh,
        site.variantLabel ?? '',
        site.variantLabelEn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(rawQ) || (normalizedQ.length > 0 && haystack.includes(normalizedQ));
    });
  }, [query, category]);

  const designPointsBySite = useMemo(() => {
    const map = new Map<string, DesignPointEntry[]>();
    DESIGN_POINTS.forEach((dp) => {
      const list = map.get(dp.sourceSiteSlug) ?? [];
      list.push(dp);
      map.set(dp.sourceSiteSlug, list);
    });
    return map;
  }, []);

  const siteBySlug = useMemo(() => {
    const map = new Map<string, SiteEntry>();
    SITES.forEach((s) => map.set(s.slug, s));
    return map;
  }, []);

  const openSiteDetail = (site: SiteEntry) => {
    if (!activeDetailSite) {
      savedScrollYRef.current = window.scrollY;
    }
    returnAnchorSlugRef.current = site.slug;
    setActiveDesignPoint(null);
    setHighlightedSlug(null);
    setActiveDetailSite(site);

    const targetHash = `#site-${encodeURIComponent(site.slug)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({detailSlug: site.slug}, '', targetHash);
    }
  };

  const closeSiteDetail = (restoreScroll = true, fromPopState = false) => {
    const slug = activeDetailSite?.slug ?? returnAnchorSlugRef.current;
    if (restoreScroll) {
      pendingRestoreRef.current = {
        scrollY: savedScrollYRef.current,
        slug,
      };
    } else {
      pendingRestoreRef.current = null;
    }
    savedScrollYRef.current = null;
    setActiveDetailSite(null);

    if (!fromPopState && window.location.hash.startsWith('#site-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  // Restore scroll position & card anchor highlight before paint once list re-mounts
  useLayoutEffect(() => {
    if (activeDetailSite !== null) {
      window.scrollTo({top: 0, behavior: 'instant'});
      return;
    }
    if (!pendingRestoreRef.current) return;
    const {scrollY, slug} = pendingRestoreRef.current;
    pendingRestoreRef.current = null;

    const anchorEl = slug ? document.getElementById(`site-item-${slug}`) : null;
    if (scrollY !== null) {
      window.scrollTo({top: scrollY, behavior: 'instant'});
      if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        const offScreen = rect.bottom < 64 || rect.top > window.innerHeight;
        if (offScreen) {
          anchorEl.scrollIntoView({block: 'center', behavior: 'instant'});
        }
      }
    } else if (anchorEl) {
      anchorEl.scrollIntoView({block: 'center', behavior: 'instant'});
    }

    if (!slug || !anchorEl) return;
    setHighlightedSlug(slug);
    const timer = window.setTimeout(() => setHighlightedSlug(null), 1600);
    return () => window.clearTimeout(timer);
  }, [activeDetailSite]);

  // Sync browser native Back / Forward buttons cleanly with detail page & anchor restoration
  useEffect(() => {
    const onPopState = () => {
      const match = window.location.hash.match(/^#site-(.+)$/);
      if (match) {
        const slug = decodeURIComponent(match[1]);
        const found = siteBySlug.get(slug);
        if (found) {
          if (!activeDetailSite) {
            savedScrollYRef.current = window.scrollY;
          }
          returnAnchorSlugRef.current = found.slug;
          setActiveDetailSite(found);
          return;
        }
      }
      if (activeDetailSite) {
        closeSiteDetail(true, true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [activeDetailSite, siteBySlug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePreview) {
          setActivePreview(null);
        } else if (activeDesignPoint) {
          setActiveDesignPoint(null);
        } else if (showGuide) {
          setShowGuide(false);
        } else if (activeDetailSite) {
          closeSiteDetail(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePreview, activeDesignPoint, showGuide, activeDetailSite]);

  const jumpToArchive = (mode: 'gallery' | 'index' | 'design-points') => {
    closeSiteDetail(false);
    setViewMode(mode);
    const targetId = mode === 'design-points' ? 'design-points' : 'archive';
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({behavior: 'smooth'});
    }, 0);
  };

  return (
    <div id="top" className="min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-ink)]">
      {/* Strict 3-Zone Top Bar with Visual Theme & Dark Mode Switchers */}
      <header className="sticky top-0 z-30 border-b border-[var(--ds-border)] bg-[var(--ds-header-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-5 lg:px-10">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              closeSiteDetail(false);
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="text-lg font-bold tracking-tight text-[var(--ds-ink)] lowercase whitespace-nowrap shrink-0"
          >
            ui-reverse
          </a>

          {/* Zone 2: Clean Single-line Navigation */}
          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[var(--ds-ink-muted)] lg:flex"
            aria-label="Primary"
          >
            <button
              type="button"
              onClick={() => jumpToArchive('gallery')}
              className={`cursor-pointer hover:text-[var(--ds-ink)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                !activeDetailSite && viewMode === 'gallery' ? 'text-[var(--ds-ink)] underline' : ''
              }`}
            >
              {isZh ? '作品画廊' : 'Gallery'}
            </button>
            <button
              type="button"
              onClick={() => jumpToArchive('index')}
              className={`cursor-pointer hover:text-[var(--ds-ink)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                !activeDetailSite && viewMode === 'index' ? 'text-[var(--ds-ink)] underline' : ''
              }`}
            >
              {isZh ? '索引目录' : 'Index Ledger'}
            </button>
            <button
              type="button"
              onClick={() => jumpToArchive('design-points')}
              className={`cursor-pointer hover:text-[var(--ds-ink)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                !activeDetailSite && viewMode === 'design-points' ? 'text-[var(--ds-ink)] underline' : ''
              }`}
            >
              {isZh ? '设计点' : 'Design Points'}
            </button>
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="cursor-pointer hover:text-[var(--ds-ink)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {isZh ? '目录架构' : 'Architecture'}
            </button>
          </nav>

          {/* Zone 3: 3-Theme Switcher + Day/Night Toggle + Language Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* 3 Visual Directions */}
            <div
              className="hidden sm:inline-flex items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] p-0.5"
              role="group"
              aria-label={isZh ? '切换视觉风格' : 'Visual Theme'}
            >
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? t.zh : t.en}
                  </button>
                );
              })}
            </div>

            {/* Mobile compact theme cycle */}
            <select
              aria-label={isZh ? '视觉风格' : 'Theme'}
              value={theme}
              onChange={(e) => setTheme(e.target.value as ThemeId)}
              className="sm:hidden rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2 py-1.5 text-xs font-medium text-[var(--ds-ink)]"
            >
              {THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {isZh ? t.zh : t.en}
                </option>
              ))}
            </select>

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
              aria-label={
                colorMode === 'light'
                  ? isZh
                    ? '切换夜间模式'
                    : 'Switch to dark mode'
                  : isZh
                    ? '切换日间模式'
                    : 'Switch to light mode'
              }
              title={colorMode === 'light' ? (isZh ? '夜间模式' : 'Dark Mode') : isZh ? '日间模式' : 'Light Mode'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] text-[var(--ds-ink)] transition-colors hover:bg-[var(--ds-surface)] hover:border-[var(--ds-border-strong)] shrink-0"
            >
              {colorMode === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            {/* Language Switch */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
              className="cursor-pointer rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--ds-ink)] transition-colors hover:bg-[var(--ds-ink)] hover:text-[var(--ds-canvas)] whitespace-nowrap shrink-0"
            >
              {isZh ? 'EN' : '中文'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-5 pb-24 pt-10 lg:px-10 lg:pt-14">
        {activeDetailSite ? (
          <SiteDetailPage
            site={activeDetailSite}
            siteIndex={siteOrderMap.get(activeDetailSite.slug) ?? 0}
            categoryLabel={getCategoryLabel(getSiteCategory(activeDetailSite.slug), isZh)}
            isZh={isZh}
            siblings={siblingsMap.get(normalizeRefUrl(activeDetailSite.referenceUrl)) ?? []}
            designPoints={designPointsBySite.get(activeDetailSite.slug) ?? []}
            onBack={() => closeSiteDetail(true)}
            onOpenPreview={(site) => {
              setViewportMode('desktop');
              setActivePreview(site);
            }}
            onSelectSite={(site) => openSiteDetail(site)}
            onFilterByReference={(refUrl) => {
              setViewMode('gallery');
              setCategory('all');
              setQuery(normalizeRefUrl(refUrl));
              closeSiteDetail(false);
              setTimeout(() => {
                document.getElementById('archive')?.scrollIntoView({behavior: 'smooth'});
              }, 0);
            }}
            onOpenDesignPoint={(dp) => setActiveDesignPoint(dp)}
          />
        ) : (
          <>
        {/* Clean Editorial Masthead */}
        <section className="border-b border-[var(--ds-border)] pb-9">
          <p className="text-xs font-semibold tracking-wider text-[var(--ds-accent)]">
            {isZh ? '逆向设计档案与再创作工坊' : 'Curated Reverse Design Archive'}
          </p>

          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="headline-balance max-w-[740px] text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              {isZh ? (
                <>
                  高端站点逆向与{' '}
                  <span className="font-editorial font-normal text-[var(--ds-accent)]">灵魂</span>{' '}
                  作品索引
                </>
              ) : (
                <>
                  Curated UI{' '}
                  <span className="font-editorial font-normal text-[var(--ds-accent)]">Reverse</span>{' '}
                  Atelier
                </>
              )}
            </h1>

            <div className="flex flex-wrap items-baseline gap-6 text-xs text-[var(--ds-ink-muted)]">
              <span>
                <strong className="font-code text-lg font-semibold text-[var(--ds-ink)]">
                  {String(SITES.length).padStart(2, '0')}
                </strong>{' '}
                {isZh ? '个独立归档站点' : 'Isolated Sites'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="font-code text-lg font-semibold text-[var(--ds-ink)]">
                  {String(CATEGORIES.length - 1).padStart(2, '0')}
                </strong>{' '}
                {isZh ? '个行业门类' : 'Categories'}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => jumpToArchive('design-points')}
                className="cursor-pointer hover:text-[var(--ds-accent)]"
              >
                <strong className="font-code text-lg font-semibold text-[var(--ds-ink)]">
                  {String(DESIGN_POINTS.length).padStart(2, '0')}
                </strong>{' '}
                {isZh ? '个可复用设计点' : 'Design Points'}
              </button>
            </div>
          </div>
        </section>

        {/* Conditional Design Points Dimension View vs Existing Sites Gallery/Index */}
        {viewMode === 'design-points' ? (
          <DesignPointsView
            designPoints={DESIGN_POINTS}
            isZh={isZh}
            onSelectDesignPoint={(dp) => setActiveDesignPoint(dp)}
            onOpenSourceSite={(slug) => {
              const target = siteBySlug.get(slug);
              if (target) openSiteDetail(target);
            }}
          />
        ) : (
        /* Scalable Two-Tier Discovery & View Controls */
        <section id="archive" className="pt-6">
          {/* Tier 1: Dedicated Full-Width Category Tab Rail */}
          <div className="border-b border-[var(--ds-border)]">
            <div
              className="-mb-px flex items-center gap-1 overflow-x-auto sm:gap-2"
              role="tablist"
              aria-label={isZh ? '按行业分类筛选' : 'Filter by category'}
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`group inline-flex cursor-pointer items-center gap-2 border-b-2 px-3 py-2.5 text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)] ${
                      active
                        ? 'border-[var(--ds-accent)] bg-[var(--ds-surface)]/70 font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:bg-[var(--ds-surface)]/45 hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    <span>{isZh ? cat.zh : cat.en}</span>
                    <span
                      className={`font-code text-[11px] transition-colors ${
                        active
                          ? 'text-[var(--ds-accent)]'
                          : 'text-[var(--ds-ink-subtle)] group-hover:text-[var(--ds-ink-muted)]'
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tier 2: Uncrowded Search, Active Count & Display Controls */}
          <div className="flex flex-col gap-3 border-b border-[var(--ds-border)] py-3.5 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
              <label className="relative flex w-full items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 transition-colors focus-within:border-[var(--ds-border-strong)] sm:max-w-[360px]">
                <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? '搜索原站网址、参考名或产品…' : 'Search source URL, reference, or product…'}
                  className="w-full min-w-0 bg-transparent text-xs text-[var(--ds-ink)] outline-none placeholder:text-[var(--ds-ink-subtle)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={isZh ? '清除搜索词' : 'Clear search'}
                    className="ml-2 flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--ds-ink-muted)] hover:bg-[var(--ds-canvas)] hover:text-[var(--ds-ink)]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </label>

              <div className="flex items-center gap-2.5 text-xs text-[var(--ds-ink-muted)] tabular-nums whitespace-nowrap">
                <span>
                  {category !== 'all' || query.trim() !== ''
                    ? isZh
                      ? `匹配 ${filteredSites.length} / ${SITES.length} 项`
                      : `${filteredSites.length} of ${SITES.length} shown`
                    : isZh
                      ? `共 ${SITES.length} 个作品`
                      : `${SITES.length} works`}
                </span>
                {(category !== 'all' || query.trim() !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all');
                      setQuery('');
                    }}
                    className="cursor-pointer font-medium text-[var(--ds-accent)] hover:underline underline-offset-4"
                  >
                    {isZh ? '重置筛选' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              {viewMode === 'gallery' && (
                <div
                  className="inline-flex rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-0.5 shrink-0"
                  role="group"
                  aria-label={isZh ? '缩略图模式' : 'Thumbnail mode'}
                >
                  <button
                    type="button"
                    onClick={() => setThumbMode('hero')}
                    className={`cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                      thumbMode === 'hero'
                        ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '首屏' : 'First Screen'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setThumbMode('cover')}
                    className={`cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                      thumbMode === 'cover'
                        ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '配图' : 'Photo'}
                  </button>
                </div>
              )}

              <div className="inline-flex rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('gallery')}
                  aria-label={isZh ? '画廊视图' : 'Gallery view'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                    viewMode === 'gallery'
                      ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                      : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>{isZh ? '画廊' : 'Gallery'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-label={isZh ? '索引列表视图' : 'Index list view'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                    viewMode === 'index'
                      ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                      : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span>{isZh ? '索引' : 'Index'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {filteredSites.length === 0 ? (
            <div className="mt-10 rounded-[var(--ds-radius-panel)] border border-dashed border-[var(--ds-border-strong)] py-20 text-center text-sm text-[var(--ds-ink-muted)]">
              {isZh ? '当前筛选条件下暂无匹配的站点档案。' : 'No matching site records found.'}
            </div>
          ) : viewMode === 'gallery' ? (
            /* Clean Progressive-Disclosure 3-Column Gallery Grid */
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSites.map((site) => {
                const idx = siteOrderMap.get(site.slug) ?? 0;
                const title = isZh ? site.productNameZh : site.productName;
                const vertical = isZh ? site.verticalZh : site.vertical;

                return (
                  <article
                    key={site.slug}
                    id={`site-item-${site.slug}`}
                    className={`group flex scroll-mt-24 flex-col rounded-[var(--ds-radius-frame)] transition-shadow duration-500 ${
                      highlightedSlug === site.slug
                        ? 'ring-2 ring-[var(--ds-accent)] ring-offset-8 ring-offset-[var(--ds-canvas)]'
                        : ''
                    }`}
                  >
                    {/* First-Screen Desktop Viewport / Poster Frame */}
                    <button
                      type="button"
                      onClick={() => openSiteDetail(site)}
                      className="block w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left transition-colors duration-200 group-hover:border-[var(--ds-border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)]"
                    >
                      <SitePreviewThumbnail site={site} title={title} mode={thumbMode} />
                    </button>

                    {/* Minimal Unboxed Metadata Line */}
                    <div className="mt-3.5 flex items-center gap-2 text-xs text-[var(--ds-ink-subtle)] tabular-nums">
                      <span className="font-code font-medium text-[var(--ds-accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCategory('all');
                          setQuery(normalizeRefUrl(site.referenceUrl));
                        }}
                        title={site.referenceUrl}
                        className="cursor-pointer truncate hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                      >
                        {isZh ? '参考 ' : 'Ref: '}
                        {site.referenceName}
                      </button>
                      {(isZh ? site.variantLabel : site.variantLabelEn) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate text-[var(--ds-ink-muted)]">
                            {isZh ? site.variantLabel : site.variantLabelEn}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Title & Single-Line Vertical Descriptor */}
                    <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--ds-ink)]">
                      <button
                        type="button"
                        onClick={() => openSiteDetail(site)}
                        className="cursor-pointer text-left transition-colors group-hover:text-[var(--ds-accent)] line-clamp-1"
                      >
                        {title}
                      </button>
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ds-ink-muted)] line-clamp-1">
                      {vertical}
                    </p>

                    {/* Subtle Footer Action Row */}
                    <div className="mt-3.5 flex items-center justify-between border-t border-[var(--ds-border)] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => openSiteDetail(site)}
                        className="cursor-pointer font-medium text-[var(--ds-ink)] hover:text-[var(--ds-accent)]"
                      >
                        {isZh ? '详情与分析报告 →' : 'Details & Report →'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setViewportMode('desktop');
                          setActivePreview(site);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        <span>{isZh ? '预览' : 'Preview'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* High-Density Editorial Index Ledger */
            <div className="mt-8 overflow-x-auto border-t border-[var(--ds-border-strong)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--ds-border)] text-xs font-semibold text-[var(--ds-ink-subtle)]">
                    <th className="py-3 pr-4 font-code">#</th>
                    <th className="py-3 pr-6">{isZh ? '再创作站点' : 'Recreated Product'}</th>
                    <th className="py-3 pr-6">{isZh ? '参考源站' : 'Reference'}</th>
                    <th className="hidden py-3 pr-6 md:table-cell">{isZh ? '设计谱系' : 'Category'}</th>
                    <th className="py-3 text-right">{isZh ? '操作' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ds-border)]">
                  {filteredSites.map((site) => {
                    const idx = siteOrderMap.get(site.slug) ?? 0;
                    const title = isZh ? site.productNameZh : site.productName;
                    const cat = getCategoryLabel(getSiteCategory(site.slug), isZh);

                    return (
                      <tr
                        key={site.slug}
                        id={`site-item-${site.slug}`}
                        className={`scroll-mt-24 transition-colors hover:bg-[var(--ds-surface)] ${
                          highlightedSlug === site.slug ? 'bg-[var(--ds-surface)]' : ''
                        }`}
                      >
                        <td className="py-3.5 pr-4 font-code text-xs text-[var(--ds-accent)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 pr-6 font-semibold text-[var(--ds-ink)]">
                          <button
                            type="button"
                            onClick={() => openSiteDetail(site)}
                            className="cursor-pointer text-left hover:text-[var(--ds-accent)]"
                          >
                            {title}
                          </button>
                        </td>
                        <td className="py-3.5 pr-6 text-xs text-[var(--ds-ink-muted)]">
                          <a
                            href={site.referenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                          >
                            <span>{site.referenceName}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </td>
                        <td className="hidden py-3.5 pr-6 text-xs text-[var(--ds-ink-subtle)] md:table-cell">
                          {cat}
                        </td>
                        <td className="py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-4 text-xs">
                            <button
                              type="button"
                              onClick={() => openSiteDetail(site)}
                              className="cursor-pointer font-medium text-[var(--ds-ink)] hover:text-[var(--ds-accent)]"
                            >
                              {isZh ? '详情' : 'Details'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setViewportMode('desktop');
                                setActivePreview(site);
                              }}
                              className="cursor-pointer text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                            >
                              {isZh ? '预览' : 'Preview'}
                            </button>
                            <a
                              href={site.previewPath}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--ds-ink-subtle)] hover:text-[var(--ds-accent)]"
                              aria-label={isZh ? '新标签打开' : 'Open standalone'}
                            >
                              <ExternalLink className="inline h-3.5 w-3.5" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
        )}
          </>
        )}
      </main>

      {/* Interactive Design Point Region Modal */}
      <DesignPointModal
        designPoint={activeDesignPoint}
        isZh={isZh}
        onClose={() => setActiveDesignPoint(null)}
        onOpenSourceSite={(slug) => {
          const target = siteBySlug.get(slug);
          if (target) openSiteDetail(target);
        }}
      />

      {/* Directory Architecture Modal */}
      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? '多站目录组织说明' : 'Directory Architecture Guide'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-[780px] rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] p-6 text-[var(--ds-ink)] shadow-2xl lg:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--ds-border)] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-accent)]">
                  {isZh ? '多站点可扩展架构' : 'Hybrid Hub + Isolated Outputs'}
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight">
                  {isZh
                    ? '总览首页采用标准三主题令牌系统；子站目录 100% 物理隔离'
                    : 'Tokenized Multi-Theme Hub; 100% Isolated Per-Site Outputs'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={isZh ? '关闭说明' : 'Close guide'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] hover:bg-[var(--ds-ink)] hover:text-[var(--ds-canvas)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-2 md:items-center">
              <div className="space-y-3 text-sm leading-relaxed text-[var(--ds-ink-muted)]">
                <p>
                  {isZh
                    ? '首页基于 src/styles/themes/ 下 3 套视觉方向与日夜间模式自由切换；卡片实时渲染 1440×900 视口虚拟化首屏，支持通过原站网址筛选同源发散。'
                    : 'The hub swaps seamlessly across 3 visual themes in src/styles/themes/ and light/dark modes, with virtualized 1440×900 first-screen cards and source-URL filtering.'}
                </p>
                <p>
                  {isZh
                    ? '所有工程规范与加站步骤均沉淀在 /docs/ 目录下；各分析站保持独立平级 sites/<slug>/ 目录，互不干扰。'
                    : 'All conventions and SOPs live inside /docs/, while each analyzed site stays physically isolated under sites/<slug>/.'}
                </p>
              </div>
              <pre className="overflow-x-auto rounded-[var(--ds-radius-control)] bg-[var(--ds-code-bg)] p-4 font-code text-xs leading-relaxed text-[var(--ds-code-ink)]">
{`├── docs/                  # 架构与操作文档
├── src/styles/
│   ├── tokens.css         # 基准排版/圆角尺度
│   └── themes/            # 3套独立视觉 + 夜间令牌
├── src/data/sites.json    # 索引数据清单
└── sites/<slug>/          # 独立站点五件套`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Embedded Live Stage Preview Modal */}
      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Live Stage Preview"
          className="fixed inset-0 z-50 flex flex-col bg-black/88 p-3 backdrop-blur-sm lg:p-6"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 font-code text-xs text-white/65">
                sites/{activePreview.slug}/
              </span>
              <span className="truncate text-sm font-semibold">
                {isZh ? activePreview.productNameZh : activePreview.productName}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3 py-1.5 text-xs ${
                  viewportMode === 'desktop'
                    ? 'bg-white font-semibold text-neutral-950'
                    : 'border border-white/25 text-white/80 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3 py-1.5 text-xs ${
                  viewportMode === 'mobile'
                    ? 'bg-white font-semibold text-neutral-950'
                    : 'border border-white/25 text-white/80 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile (390px)</span>
              </button>
              <a
                href={activePreview.previewPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[var(--ds-radius-control)] border border-white/25 px-3 py-1.5 text-xs text-white/85 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{isZh ? '独立窗口' : 'Pop Out'}</span>
              </a>
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                aria-label="Close preview"
                className="ml-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-white/25 text-white hover:border-[var(--ds-accent)] hover:bg-[var(--ds-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-hidden">
            <iframe
              title={activePreview.productName}
              src={activePreview.previewPath}
              className={`h-full bg-white shadow-2xl transition-all duration-300 ${
                viewportMode === 'mobile'
                  ? 'w-[390px] max-w-full rounded-2xl border-4 border-neutral-800'
                  : 'w-full rounded-lg'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
