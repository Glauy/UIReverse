import {lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowUpDown,
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  List,
  Monitor,
  Moon,
  Search,
  Smartphone,
  Star,
  Sun,
  X,
} from 'lucide-react';
import sitesLiteData from 'virtual:sites-lite';
import dpLiteData from 'virtual:dp-lite';
import {SitePreviewThumbnail} from './components/SitePreviewThumbnail';
import {Pagination} from './components/Pagination';
import {disposeIframe} from './utils/iframeLifecycle';
import type {DesignPointLiteEntry, SiteLiteEntry} from './utils/catalogLoader';
import type {NormalizedDesignPointRole} from './utils/designPointPrompt';

const SiteDetailPage = lazy(() =>
  import('./components/SiteDetailPage').then((m) => ({default: m.SiteDetailPage}))
);
const DesignPointsView = lazy(() =>
  import('./components/DesignPointsView').then((m) => ({default: m.DesignPointsView}))
);
const DesignPointModal = lazy(() =>
  import('./components/DesignPointModal').then((m) => ({default: m.DesignPointModal}))
);
const HomeView = lazy(() =>
  import('./components/HomeView').then((m) => ({default: m.HomeView}))
);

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
type PageId = 'home' | 'works' | 'design-points';
type WorksSortId = 'newest' | 'featured' | 'oldest' | 'name' | 'points';

const WORKS_PAGE_SIZE_OPTIONS = [12, 24, 48];
const WORKS_SORT_OPTIONS: WorksSortId[] = ['newest', 'featured', 'oldest', 'name', 'points'];

function readInitialPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash;
  if (h === '#works' || h === '#archive') return 'works';
  if (h === '#design-points') return 'design-points';
  return 'home';
}

const SITES: SiteLiteEntry[] = sitesLiteData;
const DESIGN_POINTS: DesignPointLiteEntry[] = dpLiteData;

const LazyFallback: React.FC = () => (
  <div className="flex min-h-[240px] items-center justify-center py-16 text-xs text-[var(--ds-ink-subtle)]">
    Loading…
  </div>
);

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
  'filip-yinjian': 'photo',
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
  const [worksFeaturedOnly, setWorksFeaturedOnly] = useState(false);
  const [worksSort, setWorksSort] = useState<WorksSortId>(() => {
    if (typeof window === 'undefined') return 'newest';
    const saved = window.localStorage.getItem('ui-reverse-works-sort') as WorksSortId | null;
    return saved && WORKS_SORT_OPTIONS.includes(saved) ? saved : 'newest';
  });
  const [worksPageSize, setWorksPageSize] = useState<number>(() => {
    if (typeof window === 'undefined') return 12;
    const saved = Number(window.localStorage.getItem('ui-reverse-works-page-size'));
    return WORKS_PAGE_SIZE_OPTIONS.includes(saved) ? saved : 12;
  });
  const [worksPage, setWorksPage] = useState(1);
  const [activePage, setActivePage] = useState<PageId>(() => readInitialPageFromHash());
  const [worksDisplay, setWorksDisplay] = useState<'gallery' | 'index'>('gallery');
  const worksTopRef = useRef<HTMLElement | null>(null);
  const [dpInitialRole, setDpInitialRole] = useState<'all' | NormalizedDesignPointRole>('all');
  const [thumbMode, setThumbMode] = useState<'hero' | 'cover'>('cover');
  const [activeDetailSite, setActiveDetailSite] = useState<SiteLiteEntry | null>(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.hash.match(/^#site-(.+)$/);
    if (!match) return null;
    const slug = decodeURIComponent(match[1]);
    return SITES.find((s) => s.slug === slug) ?? null;
  });
  const [activePreview, setActivePreview] = useState<SiteLiteEntry | null>(null);
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [activeDesignPoint, setActiveDesignPoint] = useState<DesignPointLiteEntry | null>(null);
  const [bundledDesignPointIds, setBundledDesignPointIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem('ui-reverse-dp-bundle');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showGuide, setShowGuide] = useState(false);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  const savedScrollYRef = useRef<number | null>(null);
  const returnAnchorSlugRef = useRef<string | null>(null);
  const pendingRestoreRef = useRef<{scrollY: number | null; slug: string | null} | null>(null);

  const isZh = lang === 'zh';
  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync visual theme & dark class cleanly to root <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', colorMode === 'dark');
    window.localStorage.setItem('ui-reverse-theme', theme);
    window.localStorage.setItem('ui-reverse-mode', colorMode);
  }, [theme, colorMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-dp-bundle', JSON.stringify(bundledDesignPointIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [bundledDesignPointIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-works-sort', worksSort);
    } catch {
      // Ignore storage quota errors
    }
  }, [worksSort]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-works-page-size', String(worksPageSize));
    } catch {
      // Ignore storage quota errors
    }
  }, [worksPageSize]);

  const toggleBundleDesignPoint = (dp: DesignPointLiteEntry) => {
    setBundledDesignPointIds((prev) =>
      prev.includes(dp.id) ? prev.filter((id) => id !== dp.id) : [...prev, dp.id]
    );
  };

  // Tear down full-screen preview iframe immediately before unmounting
  useEffect(() => {
    const node = previewIframeRef.current;
    return () => {
      disposeIframe(node);
    };
  }, [activePreview?.slug]);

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
    const map = new Map<string, SiteLiteEntry[]>();
    SITES.forEach((s) => {
      const key = __SHOW_REFERENCE_SOURCES__
        ? normalizeRefUrl(s.referenceUrl)
        : s.seriesKey || s.slug;
      const list = map.get(key) ?? [];
      list.push(s);
      map.set(key, list);
    });
    return map;
  }, []);

  const designPointsBySite = useMemo(() => {
    const map = new Map<string, DesignPointLiteEntry[]>();
    DESIGN_POINTS.forEach((dp) => {
      if (!dp.sourceSiteSlug) return;
      const list = map.get(dp.sourceSiteSlug) ?? [];
      list.push(dp);
      map.set(dp.sourceSiteSlug, list);
    });
    return map;
  }, []);

  const featuredWorksCount = useMemo(
    () => SITES.filter((s) => Boolean(s.featured)).length,
    []
  );

  const filteredSites = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    const normalizedQ = normalizeRefUrl(rawQ);
    const matched = SITES.filter((site) => {
      const catMatch = category === 'all' || getSiteCategory(site.slug) === category;
      if (!catMatch) return false;
      if (worksFeaturedOnly && !site.featured) return false;
      if (!rawQ) return true;
      const haystack = [
        site.slug,
        ...(__SHOW_REFERENCE_SOURCES__
          ? [site.referenceName, site.referenceUrl, normalizeRefUrl(site.referenceUrl)]
          : []),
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

    const compareNewest = (a: SiteLiteEntry, b: SiteLiteEntry) => {
      const dateCmp = (b.analyzedAt || '').localeCompare(a.analyzedAt || '');
      if (dateCmp !== 0) return dateCmp;
      return (siteOrderMap.get(b.slug) ?? 0) - (siteOrderMap.get(a.slug) ?? 0);
    };

    return [...matched].sort((a, b) => {
      if (worksSort === 'newest') return compareNewest(a, b);
      if (worksSort === 'oldest') {
        return (siteOrderMap.get(a.slug) ?? 0) - (siteOrderMap.get(b.slug) ?? 0);
      }
      if (worksSort === 'featured') {
        const fa = a.featured ? 0 : 1;
        const fb = b.featured ? 0 : 1;
        if (fa !== fb) return fa - fb;
        if (fa === 0) {
          const oa = a.featuredOrder ?? 999;
          const ob = b.featuredOrder ?? 999;
          if (oa !== ob) return oa - ob;
        }
        return compareNewest(a, b);
      }
      if (worksSort === 'points') {
        const pa = designPointsBySite.get(a.slug)?.length ?? 0;
        const pb = designPointsBySite.get(b.slug)?.length ?? 0;
        if (pa !== pb) return pb - pa;
        return compareNewest(a, b);
      }
      // name
      const titleA = isZh ? a.productNameZh : a.productName;
      const titleB = isZh ? b.productNameZh : b.productName;
      return titleA.localeCompare(titleB, isZh ? 'zh-Hans-CN' : 'en');
    });
  }, [query, category, worksFeaturedOnly, worksSort, siteOrderMap, designPointsBySite, isZh]);

  const totalWorksPages = Math.max(1, Math.ceil(filteredSites.length / worksPageSize));
  const safeWorksPage = Math.min(worksPage, totalWorksPages);

  useEffect(() => {
    setWorksPage(1);
  }, [category, query, worksFeaturedOnly, worksSort, worksPageSize]);

  const paginatedSites = useMemo(() => {
    const start = (safeWorksPage - 1) * worksPageSize;
    return filteredSites.slice(start, start + worksPageSize);
  }, [filteredSites, safeWorksPage, worksPageSize]);

  const handleWorksPageChange = (nextPage: number) => {
    setWorksPage(nextPage);
    if (worksTopRef.current) {
      const top = worksTopRef.current.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({top: Math.max(0, top), behavior: 'smooth'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const hasActiveWorksFilter =
    category !== 'all' || worksFeaturedOnly || query.trim() !== '';

  const siteBySlug = useMemo(() => {
    const map = new Map<string, SiteLiteEntry>();
    SITES.forEach((s) => map.set(s.slug, s));
    return map;
  }, []);

  const openSiteDetail = (site: SiteLiteEntry) => {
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
      if (slug) {
        const targetPos = filteredSites.findIndex((s) => s.slug === slug);
        if (targetPos >= 0) {
          setWorksPage(Math.floor(targetPos / worksPageSize) + 1);
        }
      }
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
      const fallbackHash = activePage === 'home' ? '#home' : activePage === 'works' ? '#works' : '#design-points';
      window.history.replaceState(null, '', window.location.pathname + window.location.search + fallbackHash);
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

  // Sync browser native Back / Forward buttons cleanly with pages & detail anchors
  useEffect(() => {
    const onPopState = () => {
      const h = window.location.hash;
      const match = h.match(/^#site-(.+)$/);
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
      if (h === '#works' || h === '#archive') {
        setActivePage('works');
      } else if (h === '#design-points') {
        setActivePage('design-points');
      } else {
        setActivePage('home');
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

  const navigateToPage = (
    page: PageId,
    options?: {category?: CategoryId; dpRole?: 'all' | NormalizedDesignPointRole}
  ) => {
    if (activeDetailSite) {
      closeSiteDetail(false);
    }
    if (options?.category) {
      setCategory(options.category);
    }
    if (options?.dpRole) {
      setDpInitialRole(options.dpRole);
    }
    setActivePage(page);

    const targetHash =
      page === 'home' ? '#home' : page === 'works' ? '#works' : '#design-points';
    if (window.location.hash !== targetHash) {
      window.history.pushState({page}, '', targetHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const navItems: {id: PageId; zh: string; en: string}[] = [
    {id: 'home', zh: '首页', en: 'Home'},
    {id: 'works', zh: '作品库', en: 'Works'},
    {id: 'design-points', zh: '设计点库', en: 'Design Points'},
  ];

  const homeCategories = useMemo(
    () =>
      CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
        id: c.id,
        zh: c.zh,
        en: c.en,
        count: categoryCounts[c.id],
      })),
    [categoryCounts]
  );

  return (
    <MotionConfig reducedMotion="user">
    <div id="top" className="relative min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-ink)]">
      {/* Living Ambient Atmospheric Canvas (Gradual drift aura + drafting grid + analog grain) */}
      <div className="atelier-backdrop" aria-hidden="true">
        <div className="atelier-aura atelier-aura-primary" />
        <div className="atelier-aura atelier-aura-secondary" />
        <div className="atelier-aura atelier-aura-tertiary" />
        <div className="atelier-grid" />
        <div className="atelier-grain" />
      </div>

      {/* Strict 3-Zone Frosted Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--ds-border)] bg-[var(--ds-header-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-5 lg:px-10">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('home');
            }}
            className="text-lg font-bold tracking-tight text-[var(--ds-ink)] lowercase whitespace-nowrap shrink-0"
          >
            ui-reverse
          </a>

          {/* Zone 2: Clean Converged Navigation with Shared-Element Underline */}
          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[var(--ds-ink-muted)] lg:flex"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const active = !activeDetailSite && activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToPage(item.id)}
                  className={`relative cursor-pointer py-1.5 transition-colors hover:text-[var(--ds-ink)] whitespace-nowrap shrink-0 ${
                    active ? 'font-semibold text-[var(--ds-ink)]' : ''
                  }`}
                >
                  <span>{isZh ? item.zh : item.en}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[var(--ds-accent)]"
                    />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="cursor-pointer py-1.5 transition-colors hover:text-[var(--ds-ink)] whitespace-nowrap shrink-0"
            >
              {isZh ? '架构说明' : 'Architecture'}
            </button>
          </nav>

          {/* Zone 3: 3-Theme Switcher + Day/Night Toggle + Language Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* 3 Visual Directions */}
            <div
              className="hidden sm:inline-flex items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 p-0.5 backdrop-blur-sm"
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
                    className={`relative cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'font-semibold text-[var(--ds-ink)]'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="theme-pill-indicator"
                        transition={{type: 'spring', stiffness: 450, damping: 34}}
                        className="absolute inset-0 rounded-[var(--ds-radius-control)] bg-[var(--ds-surface-raised)] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{isZh ? t.zh : t.en}</span>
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
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 text-[var(--ds-ink)] backdrop-blur-sm transition-colors hover:bg-[var(--ds-surface)] hover:border-[var(--ds-border-strong)] shrink-0"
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

        {/* Mobile Compact Sub-Nav Row (Keeps total sticky height well under mobile cap) */}
        <div className="flex items-center gap-6 overflow-x-auto border-t border-[var(--ds-border)] px-5 py-2 text-xs lg:hidden">
          {navItems.map((item) => {
            const active = !activeDetailSite && activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToPage(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'font-semibold text-[var(--ds-accent)]' : 'text-[var(--ds-ink-muted)]'
                }`}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="cursor-pointer whitespace-nowrap shrink-0 text-[var(--ds-ink-muted)]"
          >
            {isZh ? '架构说明' : 'Guide'}
          </button>
        </div>

        {/* Ultra-thin Scroll Reading Progress Hairline */}
        <motion.div
          style={{scaleX: smoothProgress, transformOrigin: '0% 50%'}}
          className="pointer-events-none h-[2px] w-full bg-[var(--ds-accent)]/85"
        />
      </header>

      <main className="relative z-10 mx-auto max-w-[1380px] px-5 pb-20 pt-8 lg:px-10 lg:pt-12">
        <AnimatePresence mode="wait">
          {activeDetailSite ? (
            <motion.div
              key={`detail-${activeDetailSite.slug}`}
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            >
              <Suspense fallback={<LazyFallback />}>
                <SiteDetailPage
                  site={activeDetailSite}
                  siteIndex={siteOrderMap.get(activeDetailSite.slug) ?? 0}
                  categoryLabel={getCategoryLabel(getSiteCategory(activeDetailSite.slug), isZh)}
                  isZh={isZh}
                  siblings={
                    siblingsMap.get(
                      __SHOW_REFERENCE_SOURCES__
                        ? normalizeRefUrl(activeDetailSite.referenceUrl)
                        : activeDetailSite.seriesKey || activeDetailSite.slug
                    ) ?? []
                  }
                  designPoints={designPointsBySite.get(activeDetailSite.slug) ?? []}
                  onBack={() => closeSiteDetail(true)}
                  onOpenPreview={(site) => {
                    setViewportMode('desktop');
                    setActivePreview(site);
                  }}
                  onSelectSite={(site) => openSiteDetail(site)}
                  onFilterByReference={
                    __SHOW_REFERENCE_SOURCES__
                      ? (refUrl) => {
                          setWorksDisplay('gallery');
                          setCategory('all');
                          setQuery(normalizeRefUrl(refUrl));
                          navigateToPage('works', {category: 'all'});
                        }
                      : undefined
                  }
                  onOpenDesignPoint={(dp) => setActiveDesignPoint(dp)}
                />
              </Suspense>
            </motion.div>
          ) : activePage === 'home' ? (
            <motion.div
              key="page-home"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            >
              <Suspense fallback={<LazyFallback />}>
                <HomeView
                  sites={SITES}
                  designPoints={DESIGN_POINTS}
                  categories={homeCategories}
                  isZh={isZh}
                  bundledIds={bundledDesignPointIds}
                  getSiteCategoryLabel={(slug) => getCategoryLabel(getSiteCategory(slug), isZh)}
                  onNavigateWorks={(catId) =>
                    navigateToPage('works', {category: (catId as CategoryId) ?? 'all'})
                  }
                  onNavigateDesignPoints={(role) =>
                    navigateToPage('design-points', {dpRole: role ?? 'all'})
                  }
                  onOpenSiteDetail={(site) => openSiteDetail(site)}
                  onOpenPreview={(site) => {
                    setViewportMode('desktop');
                    setActivePreview(site);
                  }}
                  onOpenDesignPoint={(dp) => setActiveDesignPoint(dp)}
                  onToggleBundle={toggleBundleDesignPoint}
                />
              </Suspense>
            </motion.div>
          ) : activePage === 'design-points' ? (
            <motion.div
              key="page-design-points"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            >
              <Suspense fallback={<LazyFallback />}>
                <DesignPointsView
                  designPoints={DESIGN_POINTS}
                  isZh={isZh}
                  initialRole={dpInitialRole}
                  bundledIds={bundledDesignPointIds}
                  onToggleBundle={toggleBundleDesignPoint}
                  onClearBundle={() => setBundledDesignPointIds([])}
                  onSelectDesignPoint={(dp) => setActiveDesignPoint(dp)}
                />
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key="page-works"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            >
              {/* Minimal Focused Works Library Header */}
              <section className="border-b border-[var(--ds-border)] pb-5 pt-2">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <h1 className="text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-[var(--ds-ink)]">
                      {isZh ? '整站作品库' : 'Works Library'}
                    </h1>
                    <p className="mt-1.5 text-xs text-[var(--ds-ink-muted)] sm:text-sm">
                      {__SHOW_REFERENCE_SOURCES__
                        ? isZh
                          ? '点击卡片查看分析报告与交互预览，或切换高密度索引'
                          : 'Click any work for full analysis & live preview, or switch to index'
                        : isZh
                          ? '点击卡片查看设计规范与交互预览，或切换高密度索引'
                          : 'Click any work for design spec & live preview, or switch to index'}
                    </p>
                  </div>
                  <div className="shrink-0 text-left sm:text-right">
                    <span className="font-code text-xl font-semibold text-[var(--ds-ink)] tabular-nums">
                      {String(SITES.length).padStart(2, '0')}
                    </span>
                    <span className="ml-1.5 text-xs text-[var(--ds-ink-subtle)]">
                      {isZh ? '项' : 'sites'}
                    </span>
                  </div>
                </div>
              </section>

              {/* Scalable Two-Tier Discovery & View Controls */}
              <section id="archive" ref={worksTopRef} className="pt-2 scroll-mt-20">
                {/* Tier 1: Dedicated Full-Width Category Tab Rail with Shared-Element Indicator */}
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
                    className={`relative group inline-flex cursor-pointer items-center gap-2 px-3 py-3 text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)] ${
                      active
                        ? 'font-semibold text-[var(--ds-ink)]'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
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
                    {active && (
                      <motion.span
                        layoutId="works-cat-indicator"
                        transition={{type: 'spring', stiffness: 420, damping: 34}}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ds-accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tier 2: Uncrowded Search, Featured Filter, Active Count, Sort & Display Controls */}
          <div className="flex flex-col gap-3 border-b border-[var(--ds-border)] py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5 sm:gap-3">
              <label className="relative flex w-full items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 transition-colors focus-within:border-[var(--ds-border-strong)] sm:max-w-[300px]">
                <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    __SHOW_REFERENCE_SOURCES__
                      ? isZh
                        ? '搜索原站网址、参考名或产品…'
                        : 'Search source URL, reference, or product…'
                      : isZh
                        ? '搜索产品名称、行业或视觉流派…'
                        : 'Search product, vertical, or design genre…'
                  }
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

              {featuredWorksCount > 0 && (
                <button
                  type="button"
                  aria-pressed={worksFeaturedOnly}
                  onClick={() => setWorksFeaturedOnly((v) => !v)}
                  className={`inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border px-2.5 text-xs transition-colors whitespace-nowrap tabular-nums ${
                    worksFeaturedOnly
                      ? 'border-[var(--ds-accent)] bg-[var(--ds-accent)] font-semibold text-[var(--ds-accent-ink)]'
                      : 'border-[var(--ds-border)] bg-[var(--ds-surface)]/55 font-medium text-[var(--ds-ink-muted)] hover:border-[var(--ds-border-strong)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <Star className={`h-3 w-3 ${worksFeaturedOnly ? 'fill-current' : ''}`} />
                  <span>{isZh ? '精选' : 'Featured'}</span>
                  <span className="font-code text-[11px] opacity-80">{featuredWorksCount}</span>
                </button>
              )}

              <div className="flex items-center gap-2.5 text-xs text-[var(--ds-ink-muted)] tabular-nums whitespace-nowrap">
                <span>
                  {hasActiveWorksFilter
                    ? isZh
                      ? `匹配 ${filteredSites.length} / ${SITES.length} 项`
                      : `${filteredSites.length} of ${SITES.length} shown`
                    : isZh
                      ? `共 ${SITES.length} 个作品`
                      : `${SITES.length} works`}
                </span>
                {hasActiveWorksFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all');
                      setWorksFeaturedOnly(false);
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
              {/* Standard Sort Selector */}
              <label className="inline-flex h-[30px] items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs transition-colors hover:border-[var(--ds-border-strong)] focus-within:border-[var(--ds-border-strong)]">
                <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
                <span className="sr-only">{isZh ? '排序方式' : 'Sort by'}</span>
                <select
                  aria-label={isZh ? '排序方式' : 'Sort works'}
                  value={worksSort}
                  onChange={(e) => setWorksSort(e.target.value as WorksSortId)}
                  className="cursor-pointer bg-transparent pr-1 text-xs font-medium text-[var(--ds-ink)] outline-none"
                >
                  <option value="newest">{isZh ? '最新收录' : 'Newest first'}</option>
                  <option value="featured">{isZh ? '精选优先' : 'Featured first'}</option>
                  <option value="oldest">{isZh ? '最早收录' : 'Oldest first'}</option>
                  <option value="points">{isZh ? '设计点最多' : 'Most patterns'}</option>
                  <option value="name">{isZh ? '名称 A–Z' : 'Name A–Z'}</option>
                </select>
              </label>

              {worksDisplay === 'gallery' && (
                <div
                  className="inline-flex rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 p-0.5 shrink-0"
                  role="group"
                  aria-label={isZh ? '缩略图模式' : 'Thumbnail mode'}
                >
                  <button
                    type="button"
                    onClick={() => setThumbMode('hero')}
                    className={`cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                      thumbMode === 'hero'
                        ? 'bg-[var(--ds-surface-raised)] font-semibold text-[var(--ds-ink)] shadow-xs'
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
                        ? 'bg-[var(--ds-surface-raised)] font-semibold text-[var(--ds-ink)] shadow-xs'
                        : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '配图' : 'Photo'}
                  </button>
                </div>
              )}

              <div className="inline-flex rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setWorksDisplay('gallery')}
                  aria-label={isZh ? '画廊视图' : 'Gallery view'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                    worksDisplay === 'gallery'
                      ? 'bg-[var(--ds-surface-raised)] font-semibold text-[var(--ds-ink)] shadow-xs'
                      : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>{isZh ? '画廊' : 'Gallery'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWorksDisplay('index')}
                  aria-label={isZh ? '索引列表视图' : 'Index list view'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                    worksDisplay === 'index'
                      ? 'bg-[var(--ds-surface-raised)] font-semibold text-[var(--ds-ink)] shadow-xs'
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
          ) : worksDisplay === 'gallery' ? (
            /* Visual-First Gallery Grid (Standard Paginated) */
            <>
              <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedSites.map((site) => {
                  const title = isZh ? site.productNameZh : site.productName;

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
                      {/* Image Frame with Hover/Focus Overlay Actions */}
                      <div className="gallery-frame relative overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] transition-colors duration-200 group-hover:border-[var(--ds-border-strong)]">
                        <button
                          type="button"
                          onClick={() => openSiteDetail(site)}
                          aria-label={isZh ? `查看 ${title} 详情` : `Open ${title} details`}
                          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ds-accent)]"
                        >
                          <SitePreviewThumbnail site={site} title={title} mode={thumbMode} isZh={isZh} />
                        </button>

                        {/* Hover-only bottom action scrim (zero vertical footprint at rest) */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/68 via-black/22 to-transparent p-3 pt-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                          <span className="text-[11px] font-medium text-white/92">
                            {isZh ? '查看详情 →' : 'Details →'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setViewportMode('desktop');
                              setActivePreview(site);
                            }}
                            className="pointer-events-auto inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/25 bg-black/55 px-2.5 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-neutral-950"
                          >
                            <Monitor className="h-3 w-3" />
                            <span>{isZh ? '预览' : 'Live'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Single Clean Caption Line */}
                      <div className="mt-2.5 flex items-baseline justify-between gap-3">
                        <h2 className="min-w-0 flex-1 text-[14px] font-semibold tracking-tight text-[var(--ds-ink)]">
                          <button
                            type="button"
                            onClick={() => openSiteDetail(site)}
                            title={title}
                            className="block w-full cursor-pointer truncate text-left transition-colors group-hover:text-[var(--ds-accent)]"
                          >
                            {title}
                          </button>
                        </h2>
                        {__SHOW_REFERENCE_SOURCES__ && site.referenceName ? (
                          <button
                            type="button"
                            onClick={() => {
                              setCategory('all');
                              setWorksFeaturedOnly(false);
                              setQuery(normalizeRefUrl(site.referenceUrl));
                            }}
                            title={site.referenceUrl}
                            className="max-w-[116px] shrink-0 cursor-pointer truncate text-[11px] text-[var(--ds-ink-subtle)] hover:text-[var(--ds-accent)]"
                          >
                            {site.referenceName}
                          </button>
                        ) : (
                          <span className="max-w-[116px] shrink-0 truncate text-[11px] text-[var(--ds-ink-subtle)]">
                            {getCategoryLabel(getSiteCategory(site.slug), isZh)}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              <Pagination
                currentPage={safeWorksPage}
                totalItems={filteredSites.length}
                pageSize={worksPageSize}
                pageSizeOptions={WORKS_PAGE_SIZE_OPTIONS}
                isZh={isZh}
                onPageChange={handleWorksPageChange}
                onPageSizeChange={setWorksPageSize}
                className="mt-14"
              />
            </>
          ) : (
            /* High-Density Editorial Index Ledger (Standard Paginated) */
            <>
              <div className="mt-8 overflow-x-auto border-t border-[var(--ds-border-strong)]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--ds-border)] text-xs font-semibold text-[var(--ds-ink-subtle)]">
                      <th className="py-3 pr-4 font-code">#</th>
                      <th className="py-3 pr-6">{isZh ? '再创作站点' : 'Recreated Product'}</th>
                      {__SHOW_REFERENCE_SOURCES__ && (
                        <th className="py-3 pr-6">{isZh ? '参考源站' : 'Reference'}</th>
                      )}
                      <th className="hidden py-3 pr-6 md:table-cell">{isZh ? '设计谱系' : 'Category'}</th>
                      <th className="hidden py-3 pr-6 lg:table-cell">{isZh ? '收录日期' : 'Date'}</th>
                      <th className="py-3 text-right">{isZh ? '操作' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ds-border)]">
                    {paginatedSites.map((site) => {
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
                          {__SHOW_REFERENCE_SOURCES__ && (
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
                          )}
                          <td className="hidden py-3.5 pr-6 text-xs text-[var(--ds-ink-subtle)] md:table-cell">
                            {cat}
                          </td>
                          <td className="hidden py-3.5 pr-6 font-code text-xs text-[var(--ds-ink-subtle)] tabular-nums lg:table-cell">
                            {site.analyzedAt}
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

              <Pagination
                currentPage={safeWorksPage}
                totalItems={filteredSites.length}
                pageSize={worksPageSize}
                pageSizeOptions={WORKS_PAGE_SIZE_OPTIONS}
                isZh={isZh}
                onPageChange={handleWorksPageChange}
                onPageSizeChange={setWorksPageSize}
                className="mt-10"
              />
            </>
          )}
        </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Minimal Editorial Footer */}
      <footer className="relative z-10 border-t border-[var(--ds-border)]">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[var(--ds-ink-subtle)] sm:flex-row sm:items-center lg:px-10">
          <div className="flex items-center gap-3">
            <span className="font-bold lowercase text-[var(--ds-ink)]">ui-reverse</span>
            <span aria-hidden="true">·</span>
            <span>
              {isZh
                ? '逆向设计档案与通用 UX/UI 提示词库'
                : 'Reverse design archive & prompt-first UX/UI library'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="cursor-pointer transition-colors hover:text-[var(--ds-ink)]"
            >
              {isZh ? '首页' : 'Home'}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('works')}
              className="cursor-pointer transition-colors hover:text-[var(--ds-ink)]"
            >
              {isZh ? `作品库 (${SITES.length})` : `Works (${SITES.length})`}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('design-points')}
              className="cursor-pointer transition-colors hover:text-[var(--ds-ink)]"
            >
              {isZh ? `设计点库 (${DESIGN_POINTS.length})` : `Design Points (${DESIGN_POINTS.length})`}
            </button>
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="cursor-pointer transition-colors hover:text-[var(--ds-ink)]"
            >
              {isZh ? '架构说明' : 'Architecture'}
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Design Point Region Modal (Lazy Chunk) */}
      {activeDesignPoint && (
        <Suspense fallback={null}>
          <DesignPointModal
            designPoint={activeDesignPoint}
            isZh={isZh}
            isBundled={bundledDesignPointIds.includes(activeDesignPoint.id)}
            onToggleBundle={toggleBundleDesignPoint}
            onClose={() => setActiveDesignPoint(null)}
            onOpenSourceSite={(slug) => {
              const target = siteBySlug.get(slug);
              if (target) openSiteDetail(target);
            }}
          />
        </Suspense>
      )}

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
                  {__SHOW_REFERENCE_SOURCES__
                    ? isZh
                      ? '首页基于 src/styles/themes/ 下 3 套视觉方向与日夜间模式自由切换；卡片实时渲染 1440×900 视口虚拟化首屏，支持通过原站网址筛选同源发散。'
                      : 'The hub swaps seamlessly across 3 visual themes in src/styles/themes/ and light/dark modes, with virtualized 1440×900 first-screen cards and source-URL filtering.'
                    : isZh
                      ? '首页基于 src/styles/themes/ 下 3 套视觉方向与日夜间模式自由切换；卡片实时渲染 1440×900 视口虚拟化首屏，并按设计流派与系列变体组织。'
                      : 'The hub swaps seamlessly across 3 visual themes in src/styles/themes/ and light/dark modes, with virtualized 1440×900 first-screen cards organized by discipline and series.'}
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
              ref={previewIframeRef}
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
    </MotionConfig>
  );
}
