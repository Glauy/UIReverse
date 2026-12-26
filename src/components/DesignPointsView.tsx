import React, {useEffect, useMemo, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpDown, Check, Copy, Download, Eye, Plus, Search, Sparkles, Star, X} from 'lucide-react';
import {
  DESIGN_POINT_ROLES,
  getDesignPointRoleLabel,
} from './DesignPointModal';
import {Pagination} from './Pagination';
import {copyTextToClipboard, downloadTextFile} from '../utils/designSpec';
import {disposeIframe, useLiveIframeSlot} from '../utils/iframeLifecycle';
import {
  hydrateDesignPointEntry,
  loadDesignPointDetail,
  loadDesignPointDetailsBatch,
  type DesignPointLiteEntry,
} from '../utils/catalogLoader';
import {
  buildCombinedPrompt,
  buildDesignPointPrompt,
  cleanUxUiTags,
  cleanUxUiTitle,
  normalizeDesignPointRole,
  type NormalizedDesignPointRole,
} from '../utils/designPointPrompt';

interface DesignPointsViewProps {
  designPoints: DesignPointLiteEntry[];
  isZh: boolean;
  initialRole?: 'all' | NormalizedDesignPointRole;
  bundledIds: string[];
  onToggleBundle: (dp: DesignPointLiteEntry) => void;
  onClearBundle: () => void;
  onSelectDesignPoint: (dp: DesignPointLiteEntry) => void;
}

type DpSortId = 'newest' | 'featured' | 'oldest' | 'name';

const VIRTUAL_WIDTH = 1200;
const DP_PAGE_SIZE_OPTIONS = [12, 24, 48];
const DP_SORT_OPTIONS: DpSortId[] = ['newest', 'featured', 'oldest', 'name'];

const DesignPointThumbnailInner: React.FC<{
  dp: DesignPointLiteEntry;
  title: string;
  isZh: boolean;
}> = ({dp, title, isZh}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const slotGranted = useLiveIframeSlot(`dp-thumb:${dp.id}`, hovered, 10);

  useEffect(() => {
    if (!slotGranted) {
      setLoaded(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / VIRTUAL_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [slotGranted]);

  // Force browsing context teardown immediately before DOM removal
  useEffect(() => {
    const node = iframeRef.current;
    return () => {
      disposeIframe(node);
    };
  }, [slotGranted, dp.demoPath]);

  const roleLabel = getDesignPointRoleLabel(dp.regionRole, isZh);
  const tags = cleanUxUiTags(isZh ? dp.grammarTagsZh : dp.grammarTagsEn, isZh).slice(0, 2);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ds-surface)]"
    >
      {/* Zero-iframe architectural blueprint poster at rest */}
      <div
        className="flex h-full w-full flex-col justify-between p-5 text-left"
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in srgb, var(--ds-border-strong) 45%, transparent) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-code text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-accent)] whitespace-nowrap">
              {roleLabel}
            </span>
            {dp.originType === 'standalone' && (
              <span className="rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)]/70 px-1.5 py-0.5 text-[9px] font-medium text-[var(--ds-ink-subtle)] whitespace-nowrap">
                {isZh ? '独立' : 'Original'}
              </span>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[var(--ds-ink-subtle)]">
            <Eye className="h-3 w-3" />
            <span>{slotGranted ? (isZh ? '加载中…' : 'Loading…') : (isZh ? '悬停预览' : 'Hover live')}</span>
          </span>
        </div>

        <span className="line-clamp-2 max-w-[24ch] text-[15px] font-semibold leading-snug tracking-tight text-[var(--ds-ink)]">
          {title}
        </span>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-[var(--ds-ink-muted)]">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)]/80 px-1.5 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* On-demand hover live region preview (max 2 globally across the hub) */}
      {slotGranted && scale > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden bg-[var(--ds-canvas)] transition-opacity duration-250 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <iframe
            ref={iframeRef}
            title={`${title} region preview`}
            src={dp.demoPath}
            tabIndex={-1}
            scrolling="no"
            onLoad={() => setLoaded(true)}
            className="h-[750px] w-[1200px] origin-top-left border-0"
            style={{transform: `scale(${scale})`}}
          />
        </div>
      )}
    </div>
  );
};

const DesignPointThumbnail = React.memo(DesignPointThumbnailInner);

export const DesignPointsView: React.FC<DesignPointsViewProps> = ({
  designPoints,
  isZh,
  initialRole = 'all',
  bundledIds,
  onToggleBundle,
  onClearBundle,
  onSelectDesignPoint,
}) => {
  const [roleFilter, setRoleFilter] = useState<'all' | NormalizedDesignPointRole>(initialRole);
  useEffect(() => {
    setRoleFilter(initialRole);
  }, [initialRole]);
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<DpSortId>(() => {
    if (typeof window === 'undefined') return 'newest';
    const saved = window.localStorage.getItem('ui-reverse-dp-sort') as DpSortId | null;
    return saved && DP_SORT_OPTIONS.includes(saved) ? saved : 'newest';
  });
  const [pageSize, setPageSize] = useState<number>(() => {
    if (typeof window === 'undefined') return 12;
    const saved = Number(window.localStorage.getItem('ui-reverse-dp-page-size'));
    return DP_PAGE_SIZE_OPTIONS.includes(saved) ? saved : 12;
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState('');
  const listTopRef = useRef<HTMLDivElement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bundleModalOpen, setBundleModalOpen] = useState(false);
  const [bundleMode, setBundleMode] = useState<'compact' | 'extended'>('extended');
  const [bundleTarget, setBundleTarget] = useState('');
  const [bundleCopied, setBundleCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-dp-sort', sortBy);
    } catch {
      // Ignore storage quota errors
    }
  }, [sortBy]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-reverse-dp-page-size', String(pageSize));
    } catch {
      // Ignore storage quota errors
    }
  }, [pageSize]);

  const bundledSet = useMemo(() => new Set(bundledIds), [bundledIds]);
  const bundledPoints = useMemo(
    () => designPoints.filter((dp) => bundledSet.has(dp.id)),
    [designPoints, bundledSet]
  );

  const roleCounts = useMemo(() => {
    const counts: Record<'all' | NormalizedDesignPointRole, number> = {
      all: designPoints.length,
      hero: 0,
      nav: 0,
      showcase: 0,
      matrix: 0,
      interactive: 0,
      narrative: 0,
    };
    designPoints.forEach((dp) => {
      const norm = normalizeDesignPointRole(dp.regionRole);
      counts[norm] += 1;
    });
    return counts;
  }, [designPoints]);

  const sources = useMemo(() => {
    if (!__SHOW_REFERENCE_SOURCES__) return [];
    const map = new Map<string, {slug: string; label: string}>();
    designPoints.forEach((dp) => {
      if (!dp.sourceSiteName || !dp.sourceSiteSlug) return;
      if (!map.has(dp.sourceSiteSlug)) {
        map.set(dp.sourceSiteSlug, {
          slug: dp.sourceSiteSlug,
          label: `${dp.sourceSiteName}`,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [designPoints]);

  const dpOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    designPoints.forEach((dp, i) => map.set(dp.id, i));
    return map;
  }, [designPoints]);

  const featuredCount = useMemo(
    () => designPoints.filter((dp) => Boolean(dp.featured)).length,
    [designPoints]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = designPoints.filter((dp) => {
      const normRole = normalizeDesignPointRole(dp.regionRole);
      if (roleFilter !== 'all' && normRole !== roleFilter) return false;
      if (featuredOnly && !dp.featured) return false;
      if (__SHOW_REFERENCE_SOURCES__ && sourceFilter !== 'all' && dp.sourceSiteSlug !== sourceFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        cleanUxUiTitle(dp.titleZh, true),
        cleanUxUiTitle(dp.titleEn, false),
        ...(__SHOW_REFERENCE_SOURCES__ ? [dp.sourceSiteName] : []),
        ...cleanUxUiTags(dp.grammarTagsZh, true),
        ...cleanUxUiTags(dp.grammarTagsEn, false),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    const compareNewest = (a: DesignPointLiteEntry, b: DesignPointLiteEntry) => {
      const dateCmp = (b.analyzedAt || '').localeCompare(a.analyzedAt || '');
      if (dateCmp !== 0) return dateCmp;
      return (dpOrderMap.get(b.id) ?? 0) - (dpOrderMap.get(a.id) ?? 0);
    };

    return [...matched].sort((a, b) => {
      if (sortBy === 'newest') return compareNewest(a, b);
      if (sortBy === 'oldest') {
        return (dpOrderMap.get(a.id) ?? 0) - (dpOrderMap.get(b.id) ?? 0);
      }
      if (sortBy === 'featured') {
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
      const titleA = cleanUxUiTitle(isZh ? a.titleZh : a.titleEn, isZh);
      const titleB = cleanUxUiTitle(isZh ? b.titleZh : b.titleEn, isZh);
      return titleA.localeCompare(titleB, isZh ? 'zh-Hans-CN' : 'en');
    });
  }, [designPoints, roleFilter, featuredOnly, sourceFilter, query, sortBy, dpOrderMap, isZh]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  // Reset pagination when filters, sort, or page size change
  useEffect(() => {
    setCurrentPage(1);
  }, [roleFilter, featuredOnly, sourceFilter, query, sortBy, pageSize]);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    if (listTopRef.current) {
      const top = listTopRef.current.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({top: Math.max(0, top), behavior: 'smooth'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const hasActiveFilter =
    roleFilter !== 'all' ||
    featuredOnly ||
    (__SHOW_REFERENCE_SOURCES__ && sourceFilter !== 'all') ||
    query.trim() !== '';

  const [combinedPrompt, setCombinedPrompt] = useState('');
  const [bundleLoading, setBundleLoading] = useState(false);

  // Lazy-load detail payloads strictly for bundled items when modal opens or options change
  useEffect(() => {
    if (!bundleModalOpen || bundledPoints.length === 0) {
      setCombinedPrompt('');
      setBundleLoading(false);
      return;
    }
    let cancelled = false;
    setBundleLoading(true);
    loadDesignPointDetailsBatch(bundledPoints.map((p) => p.id))
      .then((detailMap) => {
        if (cancelled) return;
        const hydrated = bundledPoints.map((p) =>
          hydrateDesignPointEntry(p, detailMap.get(p.id))
        );
        setCombinedPrompt(
          buildCombinedPrompt(hydrated, {
            isZh,
            mode: bundleMode,
            targetProduct: bundleTarget,
          })
        );
        setBundleLoading(false);
      })
      .catch(() => {
        if (!cancelled) setBundleLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [bundleModalOpen, bundledPoints, isZh, bundleMode, bundleTarget]);

  const handleCopySinglePrompt = async (dp: DesignPointLiteEntry) => {
    const detail = await loadDesignPointDetail(dp.id);
    const fullDp = hydrateDesignPointEntry(dp, detail);
    const text = buildDesignPointPrompt(fullDp, {
      isZh,
      mode: 'extended',
    });
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopiedId(dp.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === dp.id ? null : curr));
    }, 1800);
  };

  const handleCopyBundle = async () => {
    if (bundledPoints.length === 0) return;
    let text = combinedPrompt;
    if (!text) {
      const detailMap = await loadDesignPointDetailsBatch(bundledPoints.map((p) => p.id));
      const hydrated = bundledPoints.map((p) =>
        hydrateDesignPointEntry(p, detailMap.get(p.id))
      );
      text = buildCombinedPrompt(hydrated, {
        isZh,
        mode: bundleMode,
        targetProduct: bundleTarget,
      });
    }
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setBundleCopied(true);
    window.setTimeout(() => setBundleCopied(false), 1800);
  };

  return (
    <section id="design-points" className="pb-20">
      {/* Minimal Focused Page Header */}
      <div className="border-b border-[var(--ds-border)] pb-5 pt-2">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-[var(--ds-ink)]">
              {isZh ? '通用 UX/UI 设计点' : 'UX/UI Design Points'}
            </h1>
            <p className="mt-1.5 text-xs text-[var(--ds-ink-muted)] sm:text-sm">
              {isZh
                ? '无关业务与技术栈 · 预览手感，点击查看完整提示词并一键复用'
                : 'Business- & stack-agnostic · Inspect feel, click for full reusable prompts'}
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <span className="font-code text-xl font-semibold text-[var(--ds-ink)] tabular-nums">
              {String(designPoints.length).padStart(2, '0')}
            </span>
            <span className="ml-1.5 text-xs text-[var(--ds-ink-subtle)]">
              {isZh ? '项' : 'patterns'}
            </span>
          </div>
        </div>
      </div>

      {/* Tier 1: Unified 6-Dimension Tab Rail with Shared-Element Indicator */}
      <div ref={listTopRef} className="border-b border-[var(--ds-border)] pt-2 scroll-mt-20">
        <div
          className="-mb-px flex items-center gap-1 overflow-x-auto sm:gap-2"
          role="tablist"
          aria-label={isZh ? '按 UX/UI 区域维度筛选' : 'Filter by UX/UI dimension'}
        >
          {DESIGN_POINT_ROLES.map((role) => {
            const active = roleFilter === role.id;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRoleFilter(role.id)}
                className={`relative group inline-flex cursor-pointer items-center gap-2 px-3 py-3 text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)] ${
                  active
                    ? 'font-semibold text-[var(--ds-ink)]'
                    : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                }`}
              >
                <span>{isZh ? role.zh : role.en}</span>
                <span
                  className={`font-code text-[11px] transition-colors ${
                    active
                      ? 'text-[var(--ds-accent)]'
                      : 'text-[var(--ds-ink-subtle)] group-hover:text-[var(--ds-ink-muted)]'
                  }`}
                >
                  {roleCounts[role.id]}
                </span>
                {active && (
                  <motion.span
                    layoutId="dp-role-indicator"
                    transition={{type: 'spring', stiffness: 420, damping: 34}}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ds-accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier 2: Uncrowded Search, Featured Filter, Sort & Optional Source Filter */}
      <div className="flex flex-col gap-3 border-b border-[var(--ds-border)] py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5 sm:gap-3">
          <label className="relative flex w-full items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 transition-colors focus-within:border-[var(--ds-border-strong)] sm:max-w-[300px]">
            <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? '搜索交互手感、布局特征或关键词…' : 'Search layout, motion feel, or trait…'}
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

          {featuredCount > 0 && (
            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => setFeaturedOnly((v) => !v)}
              className={`inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border px-2.5 text-xs transition-colors whitespace-nowrap tabular-nums ${
                featuredOnly
                  ? 'border-[var(--ds-accent)] bg-[var(--ds-accent)] font-semibold text-[var(--ds-accent-ink)]'
                  : 'border-[var(--ds-border)] bg-[var(--ds-surface)]/55 font-medium text-[var(--ds-ink-muted)] hover:border-[var(--ds-border-strong)] hover:text-[var(--ds-ink)]'
              }`}
            >
              <Star className={`h-3 w-3 ${featuredOnly ? 'fill-current' : ''}`} />
              <span>{isZh ? '精选' : 'Featured'}</span>
              <span className="font-code text-[11px] opacity-80">{featuredCount}</span>
            </button>
          )}

          <div className="flex items-center gap-2.5 text-xs text-[var(--ds-ink-muted)] tabular-nums whitespace-nowrap">
            <span>
              {hasActiveFilter
                ? isZh
                  ? `匹配 ${filtered.length} / ${designPoints.length} 项`
                  : `${filtered.length} of ${designPoints.length} shown`
                : isZh
                  ? `共 ${designPoints.length} 项设计点`
                  : `${designPoints.length} patterns`}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setRoleFilter('all');
                  setFeaturedOnly(false);
                  setSourceFilter('all');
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
          <label className="inline-flex h-[30px] items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs transition-colors hover:border-[var(--ds-border-strong)] focus-within:border-[var(--ds-border-strong)]">
            <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
            <span className="sr-only">{isZh ? '排序方式' : 'Sort by'}</span>
            <select
              aria-label={isZh ? '排序方式' : 'Sort design points'}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as DpSortId)}
              className="cursor-pointer bg-transparent pr-1 text-xs font-medium text-[var(--ds-ink)] outline-none"
            >
              <option value="newest">{isZh ? '最新收录' : 'Newest first'}</option>
              <option value="featured">{isZh ? '精选优先' : 'Featured first'}</option>
              <option value="oldest">{isZh ? '最早收录' : 'Oldest first'}</option>
              <option value="name">{isZh ? '名称 A–Z' : 'Name A–Z'}</option>
            </select>
          </label>

          {__SHOW_REFERENCE_SOURCES__ && sources.length > 0 && (
            <select
              aria-label={isZh ? '按灵感来源筛选' : 'Filter by origin reference'}
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="h-[30px] w-full cursor-pointer rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)]/55 px-2.5 text-xs text-[var(--ds-ink)] outline-none transition-colors hover:border-[var(--ds-border-strong)] sm:w-auto sm:max-w-[200px]"
            >
              <option value="all">{isZh ? '全部灵感来源' : 'All Origin References'}</option>
              {sources.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Visual-First Grid (Progressive Disclosure — details & prompt live inside modal) */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[var(--ds-radius-panel)] border border-dashed border-[var(--ds-border-strong)] py-20 text-center text-sm text-[var(--ds-ink-muted)]">
          {isZh ? '当前筛选条件下暂无匹配的 UX/UI 设计点。' : 'No design points match the current filters.'}
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedItems.map((dp) => {
              const title = cleanUxUiTitle(isZh ? dp.titleZh : dp.titleEn, isZh);
              const isCopied = copiedId === dp.id;
              const isBundled = bundledSet.has(dp.id);

              return (
                <article key={dp.id} className="group flex flex-col">
                  {/* Visual Anchor with Hover/Focus Overlay Actions */}
                  <div className="gallery-frame relative overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] transition-colors duration-200 group-hover:border-[var(--ds-border-strong)]">
                    <button
                      type="button"
                      onClick={() => onSelectDesignPoint(dp)}
                      aria-label={isZh ? `预览 ${title}` : `Preview ${title}`}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ds-accent)]"
                    >
                      <DesignPointThumbnail dp={dp} title={title} isZh={isZh} />
                    </button>

                    {/* Persistent subtle saved indicator only when bundled */}
                    {isBundled && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--ds-accent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ds-accent-ink)] shadow-sm transition-opacity duration-200 group-hover:opacity-0"
                      >
                        <Check className="h-2.5 w-2.5" />
                        <span>{isZh ? '已选' : 'Saved'}</span>
                      </span>
                    )}

                    {/* Hover-only bottom action scrim */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/72 via-black/26 to-transparent p-3 pt-10 transition-opacity duration-200 ${
                        isCopied
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBundle(dp);
                        }}
                        className={`pointer-events-auto inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11px] font-medium backdrop-blur-md transition-colors ${
                          isBundled
                            ? 'border-[var(--ds-accent)] bg-[var(--ds-accent)] text-[var(--ds-accent-ink)]'
                            : 'border-white/25 bg-black/50 text-white hover:bg-white hover:text-neutral-950'
                        }`}
                      >
                        {isBundled ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>{isZh ? '已加入' : 'Added'}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            <span>{isZh ? '组合' : 'Bundle'}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySinglePrompt(dp);
                        }}
                        className="pointer-events-auto inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 text-[11px] font-semibold text-neutral-950 transition-colors hover:bg-[var(--ds-accent)] hover:text-white"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>{isZh ? '已复制' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{isZh ? '复制提示词' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Single Clean Caption Line */}
                  <div className="mt-2.5 flex items-baseline justify-between gap-3">
                    <h2 className="min-w-0 flex-1 text-[14px] font-semibold tracking-tight text-[var(--ds-ink)]">
                      <button
                        type="button"
                        onClick={() => onSelectDesignPoint(dp)}
                        title={title}
                        className="block w-full cursor-pointer truncate text-left transition-colors group-hover:text-[var(--ds-accent)]"
                      >
                        {title}
                      </button>
                    </h2>
                    <span className="shrink-0 text-[11px] text-[var(--ds-ink-subtle)]">
                      {getDesignPointRoleLabel(dp.regionRole, isZh)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <Pagination
            currentPage={safePage}
            totalItems={filtered.length}
            pageSize={pageSize}
            pageSizeOptions={DP_PAGE_SIZE_OPTIONS}
            isZh={isZh}
            onPageChange={handlePageChange}
            onPageSizeChange={setPageSize}
            className="mt-14"
          />
        </>
      )}

      {/* Floating Prompt Composer Bar (Visible only when 1+ design points bundled) */}
      {bundledPoints.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-[680px] -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-ink)] px-4 py-3 text-[var(--ds-canvas)] shadow-2xl">
          <div className="flex min-w-0 items-center gap-2.5 text-xs">
            <Sparkles className="h-4 w-4 shrink-0 text-[var(--ds-accent)]" />
            <span className="font-semibold tabular-nums whitespace-nowrap">
              {isZh
                ? `已组合 ${bundledPoints.length} 个设计点`
                : `${bundledPoints.length} Pattern${bundledPoints.length > 1 ? 's' : ''} Bundled`}
            </span>
            <span className="hidden truncate opacity-65 sm:inline">
              {bundledPoints
                .slice(0, 3)
                .map((p) => getDesignPointRoleLabel(p.regionRole, isZh))
                .join(' → ')}
              {bundledPoints.length > 3 ? ' …' : ''}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setBundleModalOpen(true)}
              className="cursor-pointer rounded-[var(--ds-radius-control)] border border-white/25 px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              {isZh ? '查看组合' : 'Review'}
            </button>
            <button
              type="button"
              onClick={handleCopyBundle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--ds-accent-ink)] hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
            >
              {bundleCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{isZh ? '已复制' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{isZh ? '复制组合提示词' : 'Copy Combined'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClearBundle}
              aria-label={isZh ? '清空组合' : 'Clear bundle'}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Combined Prompt Review Modal */}
      {bundleModalOpen && bundledPoints.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? '组合 UX/UI 提示词' : 'Combined UX/UI Prompt'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setBundleModalOpen(false)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] text-[var(--ds-ink)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--ds-border)] px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ds-accent)]">
                  {isZh ? '整页 UX/UI 提示词组合器' : 'Combined UX/UI Blueprint'}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight">
                  {isZh
                    ? `已按阅读动线串联 ${bundledPoints.length} 个设计点`
                    : `${bundledPoints.length} Patterns Ordered Top-to-Bottom`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBundleModalOpen(false)}
                aria-label={isZh ? '关闭弹窗' : 'Close dialog'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] hover:bg-[var(--ds-ink)] hover:text-[var(--ds-canvas)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto px-6 py-5">
              {/* Removable Item List */}
              <div className="flex flex-wrap gap-2">
                {bundledPoints.map((dp) => (
                  <span
                    key={dp.id}
                    className="inline-flex items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2.5 py-1 text-xs"
                  >
                    <span className="font-code text-[10px] text-[var(--ds-accent)]">
                      {getDesignPointRoleLabel(dp.regionRole, isZh)}
                    </span>
                    <span className="max-w-[200px] truncate">
                      {cleanUxUiTitle(isZh ? dp.titleZh : dp.titleEn, isZh)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBundle(dp)}
                      aria-label={isZh ? '移除此设计点' : 'Remove pattern'}
                      className="cursor-pointer text-[var(--ds-ink-subtle)] hover:text-[var(--ds-accent)]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Target Product Input + Mode Switch */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <label className="flex-1">
                  <span className="block text-[11px] font-semibold text-[var(--ds-ink-muted)]">
                    {isZh ? '套用到你的产品/项目（选填）' : 'Target product / project (optional)'}
                  </span>
                  <input
                    type="text"
                    value={bundleTarget}
                    onChange={(e) => setBundleTarget(e.target.value)}
                    placeholder={isZh ? '例如：独立设计师作品集 / 在线课程平台' : 'e.g. SaaS onboarding flow / Portfolio site'}
                    className="mt-1.5 w-full rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 py-2 text-xs text-[var(--ds-ink)] outline-none placeholder:text-[var(--ds-ink-subtle)] focus:border-[var(--ds-accent)]"
                  />
                </label>

                <div className="flex items-center gap-4 pb-1">
                  <button
                    type="button"
                    onClick={() => setBundleMode('compact')}
                    className={`cursor-pointer border-b pb-0.5 text-xs ${
                      bundleMode === 'compact'
                        ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '精简版' : 'Compact'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBundleMode('extended')}
                    className={`cursor-pointer border-b pb-0.5 text-xs ${
                      bundleMode === 'extended'
                        ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '完整版' : 'Full Spec'}
                  </button>
                </div>
              </div>

              <pre className="max-h-[42vh] overflow-y-auto whitespace-pre-wrap break-words rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 text-[12px] leading-[1.8] text-[var(--ds-ink)]">
                {bundleLoading ? (isZh ? '正在按需生成组合提示词…' : 'Generating combined prompt…') : combinedPrompt}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ds-border)] px-6 py-3.5">
              <button
                type="button"
                onClick={() => {
                  onClearBundle();
                  setBundleModalOpen(false);
                }}
                className="cursor-pointer text-xs text-[var(--ds-ink-muted)] hover:text-[var(--ds-accent)]"
              >
                {isZh ? '清空已选' : 'Clear all'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile('ux-ui-blueprint.prompt.md', combinedPrompt + '\n', 'text/markdown')
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] hover:border-[var(--ds-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>.md</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyBundle}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--ds-accent-ink)] hover:bg-[var(--ds-accent-hover)]"
                >
                  {bundleCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{isZh ? '已复制组合提示词' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{isZh ? '复制组合提示词' : 'Copy Combined Prompt'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
