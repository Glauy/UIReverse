import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Maximize2,
  Monitor,
  Plus,
} from 'lucide-react';
import {SitePreviewThumbnail} from './SitePreviewThumbnail';
import {getDesignPointRoleLabel} from './DesignPointModal';
import {copyTextToClipboard} from '../utils/designSpec';
import {disposeIframe, useLiveIframeSlot} from '../utils/iframeLifecycle';
import {
  hydrateDesignPointEntry,
  loadDesignPointDetail,
  type DesignPointLiteEntry,
  type SiteLiteEntry,
} from '../utils/catalogLoader';
import {
  buildDesignPointPrompt,
  cleanUxUiText,
  cleanUxUiTitle,
  DESIGN_POINT_DIMENSION_TABS,
  normalizeDesignPointRole,
  type NormalizedDesignPointRole,
} from '../utils/designPointPrompt';

export interface HomeCategoryItem {
  id: string;
  zh: string;
  en: string;
  count: number;
}

interface HomeViewProps {
  sites: SiteLiteEntry[];
  designPoints: DesignPointLiteEntry[];
  categories: HomeCategoryItem[];
  isZh: boolean;
  bundledIds: string[];
  getSiteCategoryLabel: (slug: string) => string;
  onNavigateWorks: (categoryId?: string) => void;
  onNavigateDesignPoints: (role?: 'all' | NormalizedDesignPointRole) => void;
  onOpenSiteDetail: (site: SiteLiteEntry) => void;
  onOpenPreview: (site: SiteLiteEntry) => void;
  onOpenDesignPoint: (dp: DesignPointLiteEntry) => void;
  onToggleBundle: (dp: DesignPointLiteEntry) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DP_VIRTUAL_WIDTH = 1200;
const DECK_AUTOPLAY_MS = 4800;

const HOME_CHAPTERS = [
  {id: 'home-chapter-hero', zh: '序幕', en: 'Intro'},
  {id: 'home-chapter-works', zh: '精选作品', en: 'Works'},
  {id: 'home-chapter-patterns', zh: '通用设计点', en: 'Patterns'},
  {id: 'home-chapter-categories', zh: '行业门类', en: 'Categories'},
  {id: 'home-chapter-manifesto', zh: '复用范式', en: 'Loop'},
] as const;

/**
 * Single lazy-mounted live preview stage for the Home featured Design Points showcase.
 * Reuses the scaled iframe viewport pattern from DesignPointsView, keeping only one
 * iframe mounted at a time for crisp visual comprehension with minimal overhead.
 */
const HomeDesignPointStage: React.FC<{
  dp: DesignPointLiteEntry;
  title: string;
  isZh: boolean;
  onOpen: () => void;
}> = ({dp, title, isZh, onOpen}) => {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [inRange, setInRange] = useState(false);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const slotGranted = useLiveIframeSlot(`home-stage:${dp.id}`, inRange, 5);

  useEffect(() => {
    setLoaded(false);
  }, [dp.id, slotGranted]);

  // Mount when near viewport and UNMOUNT cleanly when scrolled far away
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInRange(entry.isIntersecting);
      },
      {rootMargin: '220px 0px', threshold: 0}
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!slotGranted) return;
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / DP_VIRTUAL_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [slotGranted]);

  // Immediately terminate browsing context before React removes iframe
  useEffect(() => {
    const node = iframeRef.current;
    return () => {
      disposeIframe(node);
    };
  }, [slotGranted, dp.id]);

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={onOpen}
      aria-label={isZh ? `预览 ${title}` : `Preview ${title}`}
      className="gallery-frame group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left transition-colors duration-200 hover:border-[var(--ds-border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)]"
    >
      {/* Calm placeholder while iframe loads */}
      <div className="flex h-full w-full flex-col justify-between p-6 text-left">
        <span className="font-code text-[11px] text-[var(--ds-ink-subtle)]">{dp.regionRole}</span>
        <span className="max-w-[26ch] text-base font-semibold leading-snug text-[var(--ds-ink-muted)]">
          {title}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {slotGranted && scale > 0 && (
          <motion.div
            key={dp.id}
            initial={{opacity: 0}}
            animate={{opacity: loaded ? 1 : 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.28, ease: EASE_OUT}}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
          >
            <iframe
              ref={iframeRef}
              title={`${title} live preview`}
              src={dp.demoPath}
              tabIndex={-1}
              scrolling="no"
              onLoad={() => setLoaded(true)}
              className="h-[750px] w-[1200px] origin-top-left border-0"
              style={{transform: `scale(${scale})`}}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle hover-only inspect cue */}
      <span className="pointer-events-none absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-neutral-950/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
        <Maximize2 className="h-3 w-3" />
        <span>{isZh ? '放大体验' : 'Open'}</span>
      </span>
    </button>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  sites,
  designPoints,
  categories,
  isZh,
  bundledIds,
  getSiteCategoryLabel,
  onNavigateWorks,
  onNavigateDesignPoints,
  onOpenSiteDetail,
  onOpenPreview,
  onOpenDesignPoint,
  onToggleBundle,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const deckParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const byFeaturedOrder = (
    a: {featuredOrder?: number},
    b: {featuredOrder?: number}
  ) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999);

  const deckSites = useMemo(() => {
    const heroPicked = sites
      .filter((s) => s.featured && s.featuredSlot === 'hero')
      .sort(byFeaturedOrder);
    if (heroPicked.length > 0) {
      if (heroPicked.length >= 4) return heroPicked.slice(0, 4);
      const seen = new Set(heroPicked.map((s) => s.slug));
      const extraFeatured = sites
        .filter((s) => s.featured && !seen.has(s.slug))
        .sort(byFeaturedOrder);
      return [...heroPicked, ...extraFeatured].slice(0, 4);
    }
    const anyFeatured = sites.filter((s) => s.featured).sort(byFeaturedOrder);
    if (anyFeatured.length > 0) return anyFeatured.slice(0, 4);
    return sites.slice(0, 4);
  }, [sites]);

  const featuredWorks = useMemo(() => {
    const deckSet = new Set(deckSites.map((s) => s.slug));
    const curated = sites
      .filter((s) => s.featured && s.featuredSlot !== 'hero' && !deckSet.has(s.slug))
      .sort(byFeaturedOrder);
    if (curated.length > 0) return curated.slice(0, 6);
    const hasAnyFeatured = sites.some((s) => s.featured);
    if (hasAnyFeatured) return [];
    return sites.filter((s) => !deckSet.has(s.slug)).slice(0, 6);
  }, [sites, deckSites]);

  const featuredDps = useMemo(() => {
    const curated = designPoints.filter((dp) => dp.featured).sort(byFeaturedOrder);
    if (curated.length > 0) return curated.slice(0, 6);
    const picked: DesignPointLiteEntry[] = [];
    const seenRoles = new Set<NormalizedDesignPointRole>();
    const seenIds = new Set<string>();
    for (const dp of designPoints) {
      if (picked.length >= 6) break;
      const role = normalizeDesignPointRole(dp.regionRole);
      if (!seenRoles.has(role)) {
        picked.push(dp);
        seenIds.add(dp.id);
        seenRoles.add(role);
      }
    }
    for (const dp of designPoints) {
      if (picked.length >= 6) break;
      if (!seenIds.has(dp.id)) {
        picked.push(dp);
        seenIds.add(dp.id);
      }
    }
    return picked.slice(0, 6);
  }, [designPoints]);

  const prefersReducedMotion = useReducedMotion();
  const [deckIndex, setDeckIndex] = useState(0);
  const [deckHovered, setDeckHovered] = useState(false);
  const [deckDragging, setDeckDragging] = useState(false);
  const didDragRef = useRef(false);
  const frontDragX = useMotionValue(0);
  const frontDragRotate = useTransform(frontDragX, [-220, 0, 220], [-7.5, 0, 7.5]);
  const frontDragOpacity = useTransform(frontDragX, [-260, 0, 260], [0.82, 1, 0.82]);

  const [activeDpIndex, setActiveDpIndex] = useState(0);
  const [hoveredDpIndex, setHoveredDpIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bundledSet = useMemo(() => new Set(bundledIds), [bundledIds]);

  const roleCounts = useMemo(() => {
    const counts: Record<NormalizedDesignPointRole, number> = {
      hero: 0,
      nav: 0,
      showcase: 0,
      matrix: 0,
      interactive: 0,
      narrative: 0,
    };
    designPoints.forEach((dp) => {
      counts[normalizeDesignPointRole(dp.regionRole)] += 1;
    });
    return counts;
  }, [designPoints]);

  const stepDeck = useCallback(
    (delta: number) => {
      if (deckSites.length === 0) return;
      frontDragX.set(0);
      setDeckIndex((prev) => (prev + delta + deckSites.length) % deckSites.length);
    },
    [deckSites.length, frontDragX]
  );

  const deckAutoPaused = prefersReducedMotion || deckHovered || deckDragging || deckSites.length < 2;

  useEffect(() => {
    if (deckAutoPaused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      stepDeck(1);
    }, DECK_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [deckAutoPaused, deckIndex, stepDeck]);

  const [activeDpSummary, setActiveDpSummary] = useState<{id: string; zh: string; en: string} | null>(null);

  const handleCopyPrompt = async (dp: DesignPointLiteEntry) => {
    const dpDetail = await loadDesignPointDetail(dp.id);
    const fullDp = hydrateDesignPointEntry(dp, dpDetail);
    const text = buildDesignPointPrompt(fullDp, {isZh, mode: 'extended'});
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopiedId(dp.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === dp.id ? null : curr));
    }, 1800);
  };

  const activeDeckSite = deckSites[deckIndex];
  const activeDp = featuredDps[activeDpIndex] ?? featuredDps[0];

  useEffect(() => {
    if (!activeDp) return;
    let cancelled = false;
    loadDesignPointDetail(activeDp.id)
      .then((detail) => {
        if (!cancelled) {
          setActiveDpSummary({
            id: activeDp.id,
            zh: detail.summaryZh,
            en: detail.summaryEn,
          });
        }
      })
      .catch(() => {
        // Ignore transient load error
      });
    return () => {
      cancelled = true;
    };
  }, [activeDp?.id]);

  const leadWork = featuredWorks[0];
  const companionWorks = featuredWorks.slice(1, 3);
  const lowerWorks = featuredWorks.slice(3, 6);

  // Full-viewport chapter snap storytelling state
  const [activeChapter, setActiveChapter] = useState(0);
  const [snapEnabled, setSnapEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('ui-reverse-home-snap') !== 'off';
  });
  const snapLockUntilRef = useRef(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-home-snap', snapEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage quota errors
    }
  }, [snapEnabled]);

  const jumpToChapter = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(HOME_CHAPTERS.length - 1, index));
      const el = chapterRefs.current[clamped];
      if (!el) return;
      snapLockUntilRef.current = Date.now() + 680;
      setActiveChapter(clamped);
      const headerOffset = clamped === 0 ? 0 : 72;
      const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [prefersReducedMotion]
  );

  // Track currently centered chapter cleanly via scroll-position check
  useEffect(() => {
    let rafId = 0;
    const syncActive = () => {
      rafId = 0;
      const probeY = window.scrollY + window.innerHeight * 0.38;
      let nextIdx = 0;
      for (let i = 0; i < chapterRefs.current.length; i += 1) {
        const el = chapterRefs.current[i];
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probeY >= top) nextIdx = i;
      }
      setActiveChapter(nextIdx);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncActive);
    };
    syncActive();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Edge-aware wheel stepping (short chapters snap immediately; tall chapters scroll freely inside)
  useEffect(() => {
    if (!snapEnabled || prefersReducedMotion) return;

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaY) < 26 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.querySelector('[role="dialog"]')) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"], iframe')) return;

      const now = Date.now();
      if (now < snapLockUntilRef.current) {
        e.preventDefault();
        return;
      }

      const currentEl = chapterRefs.current[activeChapter];
      if (!currentEl) return;

      const rect = currentEl.getBoundingClientRect();
      const dir = e.deltaY > 0 ? 1 : -1;
      const tolerance = 36;

      // Allow natural scrolling inside chapters taller than the viewport
      if (dir > 0 && rect.bottom > window.innerHeight + tolerance) return;
      if (dir < 0 && rect.top < 72 - tolerance) return;

      const next = activeChapter + dir;
      if (next >= 0 && next < HOME_CHAPTERS.length) {
        e.preventDefault();
        jumpToChapter(next);
      }
    };

    window.addEventListener('wheel', onWheel, {passive: false});
    return () => window.removeEventListener('wheel', onWheel);
  }, [snapEnabled, prefersReducedMotion, activeChapter, jumpToChapter]);

  // Keyboard chapter jump (PageUp/PageDown + Alt+ArrowUp/Down)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'PageDown' || (e.altKey && e.key === 'ArrowDown')) {
        if (activeChapter < HOME_CHAPTERS.length - 1) {
          e.preventDefault();
          jumpToChapter(activeChapter + 1);
        }
      } else if (e.key === 'PageUp' || (e.altKey && e.key === 'ArrowUp')) {
        if (activeChapter > 0) {
          e.preventDefault();
          jumpToChapter(activeChapter - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter, jumpToChapter]);

  return (
    <div className="relative space-y-20 pb-16 lg:space-y-12">
      {/* Right-Edge Minimal Chapter Navigation Rail (Desktop xl+) */}
      <nav
        aria-label={isZh ? '首页分镜导轨' : 'Homepage chapter rail'}
        className="fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex"
      >
        <button
          type="button"
          onClick={() => jumpToChapter(activeChapter - 1)}
          disabled={activeChapter <= 0}
          aria-label={isZh ? '上一屏' : 'Previous chapter'}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)]/85 text-[var(--ds-ink-muted)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>

        <div className="flex flex-col items-center gap-2 py-1.5">
          {HOME_CHAPTERS.map((ch, idx) => {
            const active = idx === activeChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                aria-current={active ? 'location' : undefined}
                aria-label={`${String(idx + 1).padStart(2, '0')} · ${isZh ? ch.zh : ch.en}`}
                className="group relative flex h-5 w-6 cursor-pointer items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-250 ${
                    active
                      ? 'h-5 w-[3px] bg-[var(--ds-accent)]'
                      : 'h-1.5 w-1.5 bg-[var(--ds-border-strong)] group-hover:bg-[var(--ds-ink)]'
                  }`}
                />
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-[var(--ds-radius-control)] bg-[var(--ds-ink)] px-2 py-1 text-[11px] font-medium text-[var(--ds-canvas)] opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1">
                  <span className="mr-1.5 font-code opacity-65">0{idx + 1}</span>
                  {isZh ? ch.zh : ch.en}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => jumpToChapter(activeChapter + 1)}
          disabled={activeChapter >= HOME_CHAPTERS.length - 1}
          aria-label={isZh ? '下一屏' : 'Next chapter'}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)]/85 text-[var(--ds-ink-muted)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setSnapEnabled((v) => !v)}
          title={
            snapEnabled
              ? isZh
                ? '当前：智能切屏（点击切换自由滚动）'
                : 'Smart chapter snap ON (click for free scroll)'
              : isZh
                ? '当前：自由滚动（点击开启智能切屏）'
                : 'Free scroll ON (click to enable chapter snap)'
          }
          className={`mt-1 cursor-pointer rounded-[var(--ds-radius-control)] border px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap ${
            snapEnabled
              ? 'border-[var(--ds-accent)]/45 bg-[var(--ds-accent)]/10 text-[var(--ds-accent)]'
              : 'border-[var(--ds-border)] bg-[var(--ds-canvas)]/85 text-[var(--ds-ink-subtle)] hover:text-[var(--ds-ink)]'
          }`}
        >
          {snapEnabled ? (isZh ? '分镜' : 'Snap') : (isZh ? '自由' : 'Free')}
        </button>
      </nav>

      {/* 1. Asymmetric Art-Directed Curatorial Hero */}
      <section
        id={HOME_CHAPTERS[0].id}
        ref={(el) => {
          heroRef.current = el;
          chapterRefs.current[0] = el;
        }}
        className="grid scroll-mt-20 grid-cols-1 items-center gap-12 pt-6 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-12 lg:gap-12 lg:pt-4"
      >
        {/* Left: Calm Editorial Declaration (reusing longeva-hengdu + hand-drawn SVG underline + inline hairline index) */}
        <motion.div style={{y: copyParallaxY}} className="flex flex-col lg:col-span-6">
          <motion.p
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: EASE_OUT}}
            className="font-code text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ds-ink-subtle)]"
          >
            {isZh ? 'ui-reverse · 逆向设计档案' : 'ui-reverse · Design Archive'}
          </motion.p>

          <motion.h1
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.05, ease: EASE_OUT}}
            className="mt-5 text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ds-ink)]"
          >
            {isZh ? (
              <>
                <span className="block">拆解前沿界面</span>
                <span className="mt-1 block">
                  沉淀
                  <span className="relative mx-1 inline-block whitespace-nowrap">
                    <span className="relative z-10">可复用</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 18"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-[-2%] h-[0.26em] w-[104%]"
                    >
                      <motion.path
                        d="M3 13.5C44 5.5 112 3.5 177 10.5"
                        stroke="var(--ds-accent)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        initial={{pathLength: 0, opacity: 0}}
                        animate={{pathLength: 1, opacity: 0.9}}
                        transition={{duration: 0.75, delay: 0.35, ease: EASE_OUT}}
                      />
                    </svg>
                  </span>
                  设计资产
                </span>
              </>
            ) : (
              <>
                <span className="block">Dissect fine interfaces</span>
                <span className="mt-1 block">
                  into{' '}
                  <span className="relative inline-block whitespace-nowrap">
                    <span className="relative z-10">reusable</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 210 18"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-[-2%] h-[0.24em] w-[104%]"
                    >
                      <motion.path
                        d="M3 13.5C58 5 138 3.5 207 10.5"
                        stroke="var(--ds-accent)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        initial={{pathLength: 0, opacity: 0}}
                        animate={{pathLength: 1, opacity: 0.9}}
                        transition={{duration: 0.75, delay: 0.35, ease: EASE_OUT}}
                      />
                    </svg>
                  </span>{' '}
                  craft
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.14, ease: EASE_OUT}}
            className="mt-6 max-w-[38ch] text-sm leading-[1.7] text-[var(--ds-ink-muted)] sm:text-[15px]"
          >
            {isZh
              ? '物理隔离整站再创作，与剥离业务的通用 UX/UI 提示词。'
              : 'Isolated site recreations paired with business-agnostic UX/UI prompts.'}
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.22, ease: EASE_OUT}}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => onNavigateWorks('all')}
              className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-[var(--ds-radius-control)] bg-[var(--ds-ink)] px-6 text-xs font-semibold text-[var(--ds-canvas)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>{isZh ? '探索全部作品' : 'Explore Works'}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateDesignPoints('all')}
              className="group inline-flex cursor-pointer items-center gap-1 border-b border-[var(--ds-border-strong)] pb-1 text-xs font-semibold text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              <span>
                {isZh
                  ? `浏览 ${designPoints.length} 个设计点`
                  : `Browse ${designPoints.length} Design Points`}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>

          {/* Refined Inline Hairline Index Strip (reusing longeva-serif-stat-hero cadence) */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.55, delay: 0.34, ease: EASE_OUT}}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ds-ink-subtle)]"
          >
            <button
              type="button"
              onClick={() => onNavigateWorks('all')}
              className="cursor-pointer transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              <span className="font-code font-semibold text-[var(--ds-ink)] tabular-nums">
                {String(sites.length).padStart(2, '0')}
              </span>{' '}
              {isZh ? '作品' : 'works'}
            </button>
            <span className="h-3 w-px bg-[var(--ds-border-strong)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => {
                document.getElementById('home-categories')?.scrollIntoView({behavior: 'smooth'});
              }}
              className="cursor-pointer transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              <span className="font-code font-semibold text-[var(--ds-ink)] tabular-nums">
                {String(categories.length).padStart(2, '0')}
              </span>{' '}
              {isZh ? '门类' : 'disciplines'}
            </button>
            <span className="h-3 w-px bg-[var(--ds-border-strong)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateDesignPoints('all')}
              className="cursor-pointer transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              <span className="font-code font-semibold text-[var(--ds-ink)] tabular-nums">
                {String(designPoints.length).padStart(2, '0')}
              </span>{' '}
              {isZh ? '设计点' : 'patterns'}
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Interactive Draggable Folio Deck */}
        <motion.div
          style={{y: deckParallaxY}}
          initial={{opacity: 0, scale: 0.96, y: 20}}
          animate={{opacity: 1, scale: 1, y: 0}}
          transition={{duration: 0.75, delay: 0.12, ease: EASE_OUT}}
          className="relative lg:col-span-6"
        >
          <div
            className="relative mx-auto w-full max-w-[520px] pt-3 pb-6 pr-3 sm:pr-6 lg:mr-0 lg:ml-auto"
            onPointerEnter={() => setDeckHovered(true)}
            onPointerLeave={() => setDeckHovered(false)}
            onFocusCapture={() => setDeckHovered(true)}
            onBlurCapture={() => setDeckHovered(false)}
          >
            <div className="relative aspect-[4/3] w-full touch-pan-y">
              {deckSites.map((site, idx) => {
                const offset = (idx - deckIndex + deckSites.length) % deckSites.length;
                if (offset > 3) return null;
                const isFront = offset === 0;
                const title = isZh ? site.productNameZh : site.productName;

                return (
                  <motion.div
                    key={site.slug}
                    animate={{
                      scale: 1 - offset * 0.055,
                      y: offset * 14,
                      x: offset * 12,
                      rotate: offset === 0 ? 0 : offset === 1 ? 2.4 : offset === 2 ? -2.2 : 1.5,
                      opacity: offset === 0 ? 1 : offset === 1 ? 0.88 : offset === 2 ? 0.56 : 0.28,
                      zIndex: deckSites.length - offset,
                    }}
                    transition={{type: 'spring', stiffness: 260, damping: 26, mass: 0.9}}
                    style={{transformOrigin: 'center bottom'}}
                    className="absolute inset-0 select-none"
                  >
                    <motion.div
                      drag={isFront ? 'x' : false}
                      dragSnapToOrigin
                      dragElastic={0.62}
                      dragMomentum={false}
                      style={
                        isFront
                          ? {x: frontDragX, rotate: frontDragRotate, opacity: frontDragOpacity}
                          : undefined
                      }
                      onDragStart={() => {
                        didDragRef.current = false;
                        setDeckDragging(true);
                      }}
                      onDrag={(_, info) => {
                        if (Math.abs(info.offset.x) > 8) didDragRef.current = true;
                      }}
                      onDragEnd={(_, info) => {
                        setDeckDragging(false);
                        const swipedNext = info.offset.x < -55 || info.velocity.x < -280;
                        const swipedPrev = info.offset.x > 55 || info.velocity.x > 280;
                        if (swipedNext) {
                          didDragRef.current = true;
                          stepDeck(1);
                        } else if (swipedPrev) {
                          didDragRef.current = true;
                          stepDeck(-1);
                        }
                        window.setTimeout(() => {
                          didDragRef.current = false;
                        }, 120);
                      }}
                      onClick={() => {
                        if (didDragRef.current) return;
                        if (isFront) onOpenSiteDetail(site);
                        else {
                          frontDragX.set(0);
                          setDeckIndex(idx);
                        }
                      }}
                      className={`relative h-full w-full overflow-hidden rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface-raised)] select-none ${
                        isFront
                          ? 'cursor-grab shadow-[var(--ds-shadow-panel)] active:cursor-grabbing'
                          : 'cursor-pointer'
                      }`}
                    >
                      <img
                        src={site.coverImage}
                        alt={title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        referrerPolicy="no-referrer"
                        className="pointer-events-none h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/14 to-transparent"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                        <div className="min-w-0">
                          <p className="font-code text-[11px] tracking-wider text-white/75 tabular-nums">
                            {String(idx + 1).padStart(2, '0')} / {String(deckSites.length).padStart(2, '0')}
                            {__SHOW_REFERENCE_SOURCES__ && site.referenceName
                              ? ` · ${site.referenceName}`
                              : ` · ${getSiteCategoryLabel(site.slug)}`}
                          </p>
                          <p className="mt-1 truncate text-base font-semibold tracking-tight">
                            {title}
                          </p>
                        </div>
                        {isFront && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (didDragRef.current) return;
                              onOpenPreview(site);
                            }}
                            className="pointer-events-auto inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-control)] border border-white/30 bg-black/35 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-neutral-950"
                          >
                            <Monitor className="h-3 w-3" />
                            <span>{isZh ? '预览' : 'Live'}</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {activeDeckSite && (
              <div className="mt-12 flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-1.5">
                  {deckSites.map((s, i) => {
                    const active = i === deckIndex;
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => {
                          frontDragX.set(0);
                          setDeckIndex(i);
                        }}
                        aria-label={isZh ? `切换第 ${i + 1} 个精选作品` : `Show featured work ${i + 1}`}
                        className={`relative h-1.5 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                          active
                            ? 'w-10 bg-[var(--ds-border-strong)]'
                            : 'w-2 bg-[var(--ds-border-strong)] hover:bg-[var(--ds-ink-muted)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            key={`${deckIndex}-${deckAutoPaused ? 'paused' : 'run'}`}
                            initial={{scaleX: deckAutoPaused ? 1 : 0}}
                            animate={{scaleX: 1}}
                            transition={
                              deckAutoPaused
                                ? {duration: 0}
                                : {duration: DECK_AUTOPLAY_MS / 1000, ease: 'linear'}
                            }
                            style={{transformOrigin: 'left center'}}
                            className="block h-full w-full bg-[var(--ds-accent)]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden text-[11px] text-[var(--ds-ink-subtle)] sm:inline">
                    {deckAutoPaused && !prefersReducedMotion
                      ? isZh
                        ? '已暂停轮播'
                        : 'Paused'
                      : isZh
                        ? '拖拽或自动轮播'
                        : 'Drag or auto-play'}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepDeck(-1)}
                    aria-label={isZh ? '上一个' : 'Previous'}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)]/80 text-[var(--ds-ink)] backdrop-blur-sm transition-colors hover:border-[var(--ds-border-strong)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDeck(1)}
                    aria-label={isZh ? '下一个' : 'Next'}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)]/80 text-[var(--ds-ink)] backdrop-blur-sm transition-colors hover:border-[var(--ds-border-strong)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* 2. Featured Works — Asymmetric Magazine Showcase */}
      <section
        id={HOME_CHAPTERS[1].id}
        ref={(el) => {
          chapterRefs.current[1] = el;
        }}
        aria-labelledby="home-works-heading"
        className="scroll-mt-20 py-4 lg:flex lg:min-h-[calc(100svh-5.5rem)] lg:flex-col lg:justify-center lg:py-10"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--ds-border)] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--ds-accent)]">
              {isZh ? '精选馆藏' : 'Selected Recreations'}
            </p>
            <h2
              id="home-works-heading"
              className="mt-2 text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold tracking-[-0.025em] text-[var(--ds-ink)]"
            >
              {isZh ? '近期整站再创作' : 'Featured Site Archives'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateWorks('all')}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ds-ink)] transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
          >
            <span>
              {isZh ? `查看全部 ${sites.length} 个作品` : `View all ${sites.length} works`}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {leadWork && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <motion.article
              initial={{opacity: 0, y: 22}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 'some'}}
              transition={{duration: 0.6, ease: EASE_OUT}}
              className="group flex flex-col lg:col-span-7"
            >
              <button
                type="button"
                onClick={() => onOpenSiteDetail(leadWork)}
                className="gallery-frame relative block w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left group-hover:border-[var(--ds-border-strong)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={leadWork.coverImage}
                    alt={isZh ? leadWork.productNameZh : leadWork.productName}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
              </button>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--ds-ink-subtle)]">
                <span className="font-code text-[var(--ds-accent)]">01</span>
                <span aria-hidden="true">·</span>
                <span>{getSiteCategoryLabel(leadWork.slug)}</span>
                {__SHOW_REFERENCE_SOURCES__ && leadWork.referenceName && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isZh ? '参考 ' : 'Ref: '}
                      {leadWork.referenceName}
                    </span>
                  </>
                )}
              </div>

              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[var(--ds-ink)] sm:text-2xl">
                <button
                  type="button"
                  onClick={() => onOpenSiteDetail(leadWork)}
                  className="cursor-pointer text-left transition-colors group-hover:text-[var(--ds-accent)]"
                >
                  {isZh ? leadWork.productNameZh : leadWork.productName}
                </button>
              </h3>
              <p className="mt-1.5 max-w-[60ch] text-xs leading-relaxed text-[var(--ds-ink-muted)] sm:text-sm">
                {isZh ? leadWork.verticalZh : leadWork.vertical}
              </p>

              <div className="mt-4 flex items-center gap-5 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenSiteDetail(leadWork)}
                  className="cursor-pointer font-semibold text-[var(--ds-ink)] hover:text-[var(--ds-accent)]"
                >
                  {__SHOW_REFERENCE_SOURCES__
                    ? isZh
                      ? '详情与报告 →'
                      : 'Details & Report →'
                    : isZh
                      ? '查看详情 →'
                      : 'View Details →'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPreview(leadWork)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>{isZh ? '实时预览' : 'Preview'}</span>
                </button>
              </div>
            </motion.article>

            <div className="flex flex-col justify-between gap-7 lg:col-span-5">
              {companionWorks.map((site, i) => {
                const title = isZh ? site.productNameZh : site.productName;
                return (
                  <motion.article
                    key={site.slug}
                    initial={{opacity: 0, y: 18}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 'some'}}
                    transition={{duration: 0.55, delay: i * 0.08, ease: EASE_OUT}}
                    className="group flex flex-1 flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenSiteDetail(site)}
                      className="gallery-frame block w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left group-hover:border-[var(--ds-border-strong)]"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={site.coverImage}
                          alt={title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                      </div>
                    </button>

                    <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[var(--ds-ink-subtle)]">
                      <span className="truncate">
                        <span className="font-code text-[var(--ds-accent)]">0{i + 2}</span> ·{' '}
                        {getSiteCategoryLabel(site.slug)}
                        {__SHOW_REFERENCE_SOURCES__ && site.referenceName
                          ? ` · ${site.referenceName}`
                          : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenPreview(site)}
                        className="shrink-0 cursor-pointer text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                      >
                        {isZh ? '预览' : 'Live'}
                      </button>
                    </div>

                    <h3 className="mt-1 text-base font-bold tracking-tight text-[var(--ds-ink)]">
                      <button
                        type="button"
                        onClick={() => onOpenSiteDetail(site)}
                        className="cursor-pointer text-left line-clamp-1 transition-colors group-hover:text-[var(--ds-accent)]"
                      >
                        {title}
                      </button>
                    </h3>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {lowerWorks.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[var(--ds-border)] pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {lowerWorks.map((site, i) => {
              const title = isZh ? site.productNameZh : site.productName;
              return (
                <motion.article
                  key={site.slug}
                  initial={{opacity: 0, y: 18}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 'some'}}
                  transition={{duration: 0.5, delay: i * 0.06, ease: EASE_OUT}}
                  className="group flex flex-col"
                >
                  <div className="gallery-frame relative overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] transition-colors duration-200 group-hover:border-[var(--ds-border-strong)]">
                    <button
                      type="button"
                      onClick={() => onOpenSiteDetail(site)}
                      aria-label={isZh ? `查看 ${title} 详情` : `Open ${title} details`}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ds-accent)]"
                    >
                      <SitePreviewThumbnail site={site} title={title} mode="cover" />
                    </button>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/68 via-black/22 to-transparent p-3 pt-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                      <span className="text-[11px] font-medium text-white/92">
                        {isZh ? '查看详情 →' : 'Details →'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPreview(site);
                        }}
                        className="pointer-events-auto inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/25 bg-black/55 px-2.5 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-neutral-950"
                      >
                        <Monitor className="h-3 w-3" />
                        <span>{isZh ? '预览' : 'Live'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-3">
                    <h3 className="min-w-0 flex-1 text-[14px] font-semibold tracking-tight text-[var(--ds-ink)]">
                      <button
                        type="button"
                        onClick={() => onOpenSiteDetail(site)}
                        title={title}
                        className="block w-full cursor-pointer truncate text-left transition-colors group-hover:text-[var(--ds-accent)]"
                      >
                        {title}
                      </button>
                    </h3>
                    <span className="shrink-0 text-[11px] text-[var(--ds-ink-subtle)]">
                      <span className="font-code text-[var(--ds-accent)]">0{i + 4}</span>
                      {' · '}
                      {__SHOW_REFERENCE_SOURCES__ && site.referenceName
                        ? site.referenceName
                        : getSiteCategoryLabel(site.slug)}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Featured Business-Agnostic UX/UI Design Points — Borderless Interactive Master-Detail Showcase
          Reuses library patterns:
          - goodgarms-borderless-value-matrix (borderless hairline rules + hover focus dimming)
          - goodgarms-typographic-cloud (interactive index driving a live visual preview stage)
          - pluto-jiwei-staggered-works-services (01..06 numbered hairline rows) */}
      <section
        id={HOME_CHAPTERS[2].id}
        ref={(el) => {
          chapterRefs.current[2] = el;
        }}
        aria-labelledby="home-dp-heading"
        className="scroll-mt-20 py-4 lg:flex lg:min-h-[calc(100svh-5.5rem)] lg:flex-col lg:justify-center lg:py-10"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--ds-border)] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-code text-[11px] font-medium tracking-[0.12em] text-[var(--ds-accent)]">
              {isZh ? '精选设计点 · 悬停即预览' : 'Selected Patterns · Hover to Preview'}
            </p>
            <h2
              id="home-dp-heading"
              className="mt-2 text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold tracking-[-0.025em] text-[var(--ds-ink)]"
            >
              {isZh ? '通用 UX/UI 设计点' : 'Reusable UX/UI Patterns'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateDesignPoints('all')}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ds-ink)] transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
          >
            <span>
              {isZh
                ? `查看全部 ${designPoints.length} 个设计点`
                : `View all ${designPoints.length} patterns`}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {activeDp && (
          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Borderless Numbered Index Rows with Hover Focus Dimming */}
            <div
              className="order-2 divide-y divide-[var(--ds-border)] border-b border-[var(--ds-border)] lg:order-1 lg:col-span-5"
              onMouseLeave={() => setHoveredDpIndex(null)}
            >
              {featuredDps.map((dp, idx) => {
                const title = cleanUxUiTitle(isZh ? dp.titleZh : dp.titleEn, isZh);
                const isActive = idx === activeDpIndex;
                const dimmed = hoveredDpIndex !== null && hoveredDpIndex !== idx;

                return (
                  <button
                    key={dp.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredDpIndex(idx);
                      setActiveDpIndex(idx);
                    }}
                    onFocus={() => setActiveDpIndex(idx)}
                    onClick={() => {
                      if (idx === activeDpIndex) onOpenDesignPoint(dp);
                      else setActiveDpIndex(idx);
                    }}
                    className={`relative flex w-full cursor-pointer items-center justify-between gap-4 py-5 pl-4 pr-2 text-left transition-opacity duration-200 ${
                      dimmed ? 'opacity-45' : 'opacity-100'
                    }`}
                  >
                    {/* Shared-element sliding hairline indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="home-dp-active-bar"
                        transition={{type: 'spring', stiffness: 460, damping: 38}}
                        className="absolute inset-y-3 left-0 w-[2px] bg-[var(--ds-accent)]"
                      />
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-[var(--ds-ink-subtle)]">
                        <span
                          className={`font-code tabular-nums transition-colors ${
                            isActive ? 'font-semibold text-[var(--ds-accent)]' : ''
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{getDesignPointRoleLabel(dp.regionRole, isZh)}</span>
                      </div>
                      <h3
                        className={`mt-1.5 line-clamp-1 text-[15px] tracking-tight transition-colors ${
                          isActive
                            ? 'font-semibold text-[var(--ds-ink)]'
                            : 'font-medium text-[var(--ds-ink-muted)]'
                        }`}
                      >
                        {title}
                      </h3>
                    </div>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'translate-x-0.5 text-[var(--ds-accent)] opacity-100'
                          : '-translate-x-1 text-[var(--ds-ink-subtle)] opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Single Live Interactive Preview Stage (Sticky on Desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-7 lg:sticky lg:top-24">
              {(() => {
                const activeTitle = cleanUxUiTitle(
                  isZh ? activeDp.titleZh : activeDp.titleEn,
                  isZh
                );
                const activeSummary =
                  activeDpSummary && activeDpSummary.id === activeDp.id
                    ? cleanUxUiText(isZh ? activeDpSummary.zh : activeDpSummary.en, isZh)
                    : '';
                const isCopied = copiedId === activeDp.id;
                const isBundled = bundledSet.has(activeDp.id);

                return (
                  <div className="flex flex-col">
                    <HomeDesignPointStage
                      dp={activeDp}
                      title={activeTitle}
                      isZh={isZh}
                      onOpen={() => onOpenDesignPoint(activeDp)}
                    />

                    {/* Calm Caption & Focused Action Row Outside the Frame */}
                    <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[var(--ds-border)] pb-4 sm:flex-row sm:items-start">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold tracking-tight text-[var(--ds-ink)] line-clamp-1">
                          {activeTitle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ds-ink-muted)] line-clamp-1">
                          {activeSummary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => onToggleBundle(activeDp)}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-[var(--ds-radius-control)] px-2 py-1.5 font-medium transition-colors whitespace-nowrap ${
                            isBundled
                              ? 'text-[var(--ds-accent)]'
                              : 'text-[var(--ds-ink-muted)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)]'
                          }`}
                        >
                          {isBundled ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{isZh ? '已加入' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>{isZh ? '组合' : 'Bundle'}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyPrompt(activeDp)}
                          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-3.5 text-xs font-semibold text-[var(--ds-accent-ink)] transition-colors hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{isZh ? '已复制' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{isZh ? '复制提示词' : 'Copy Prompt'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Quiet 6-Dimension Direct Jump Rail */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[var(--ds-ink-subtle)]">
          {DESIGN_POINT_DIMENSION_TABS.filter(
            (tab): tab is typeof tab & {id: NormalizedDesignPointRole} => tab.id !== 'all'
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigateDesignPoints(tab.id)}
              className="group inline-flex cursor-pointer items-baseline gap-1.5 transition-colors hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              <span className="font-medium text-[var(--ds-ink-muted)] transition-colors group-hover:text-[var(--ds-accent)]">
                {isZh ? tab.zh : tab.en}
              </span>
              <span className="font-code text-[11px] tabular-nums">{roleCounts[tab.id]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Editorial Category Index Ledger */}
      <section
        id={HOME_CHAPTERS[3].id}
        ref={(el) => {
          chapterRefs.current[3] = el;
        }}
        aria-labelledby="home-cat-heading"
        className="scroll-mt-20 py-4 lg:flex lg:min-h-[calc(100svh-5.5rem)] lg:flex-col lg:justify-center lg:py-10"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--ds-border-strong)] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--ds-accent)]">
              {isZh ? '按领域索引' : 'Browse by Discipline'}
            </p>
            <h2
              id="home-cat-heading"
              className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--ds-ink)]"
            >
              {isZh ? '七大行业门类' : 'Seven Curated Disciplines'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateWorks('all')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-accent)]"
          >
            <span>{isZh ? '进入作品库筛选' : 'Open full library'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[var(--ds-border)] border-b border-[var(--ds-border)]">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigateWorks(cat.id)}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:bg-[var(--ds-surface)]/65 hover:px-3"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-code text-xs text-[var(--ds-accent)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-base font-semibold tracking-tight text-[var(--ds-ink)] transition-colors group-hover:text-[var(--ds-accent)] sm:text-lg">
                  {isZh ? cat.zh : cat.en}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <span className="font-code text-xs text-[var(--ds-ink-muted)] tabular-nums">
                  {String(cat.count).padStart(2, '0')} {isZh ? '件' : 'works'}
                </span>
                <ArrowRight className="h-4 w-4 text-[var(--ds-ink-subtle)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--ds-accent)]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. High-Contrast Inverted Manifesto — AI-Era Prompt Reuse Loop */}
      <div
        id={HOME_CHAPTERS[4].id}
        ref={(el) => {
          chapterRefs.current[4] = el;
        }}
        className="scroll-mt-20 py-6 lg:flex lg:min-h-[calc(100svh-9rem)] lg:flex-col lg:justify-center"
      >
      <motion.section
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 'some'}}
        transition={{duration: 0.6, ease: EASE_OUT}}
        className="relative overflow-hidden rounded-[var(--ds-radius-panel)] bg-[var(--ds-code-bg)] px-7 py-12 text-[var(--ds-code-ink)] sm:px-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{background: 'var(--ds-accent)'}}
        />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--ds-accent)]">
              {isZh ? 'AI 时代的新复用范式' : 'Prompt-First Reuse Loop'}
            </p>
            <h2 className="headline-balance mt-4 text-[clamp(1.65rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em]">
              {isZh
                ? '不搬运死板代码，只沉淀可跨项目复现的 UX/UI 提示词'
                : 'Skip brittle code snippets. Carry pure UX/UI intent anywhere.'}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
              {[
                {step: '01', zh: '预览动态手感', en: 'Inspect Live Feel'},
                {step: '02', zh: '一键复制或组合', en: 'Copy or Bundle'},
                {step: '03', zh: '套用至任意项目', en: 'Apply to Any Stack'},
              ].map((item) => (
                <div key={item.step}>
                  <span className="font-code text-xs text-[var(--ds-accent)]">{item.step}</span>
                  <p className="mt-1.5 text-sm font-semibold">{isZh ? item.zh : item.en}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigateDesignPoints('all')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-6 py-3.5 text-xs font-semibold text-[var(--ds-accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--ds-accent-hover)]"
            >
              <span>{isZh ? '前往设计点提示词库' : 'Open Prompt Library'}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </motion.section>
      </div>
    </div>
  );
};
