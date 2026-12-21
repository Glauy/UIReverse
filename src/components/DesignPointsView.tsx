import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowUpRight, Layers, Monitor, Search} from 'lucide-react';
import {
  DESIGN_POINT_ROLES,
  getDesignPointRoleLabel,
  type DesignPointEntry,
  type DesignPointRole,
} from './DesignPointModal';

interface DesignPointsViewProps {
  designPoints: DesignPointEntry[];
  isZh: boolean;
  onSelectDesignPoint: (dp: DesignPointEntry) => void;
  onOpenSourceSite: (siteSlug: string) => void;
}

const VIRTUAL_WIDTH = 1200;

const DesignPointThumbnail: React.FC<{dp: DesignPointEntry; title: string}> = ({dp, title}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [near, setNear] = useState(false);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) setLoaded(false);
      },
      {rootMargin: '120px 0px', threshold: 0}
    );
    io.observe(el);
    return () => io.disconnect();
  }, [dp.id]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / VIRTUAL_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ds-surface)]"
    >
      <div className="flex h-full w-full flex-col justify-between p-5 text-left text-xs text-[var(--ds-ink-subtle)]">
        <span className="font-code">{dp.sourceSiteName}</span>
        <span className="line-clamp-2 text-sm font-semibold text-[var(--ds-ink-muted)]">{title}</span>
      </div>
      {near && scale > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden bg-[var(--ds-canvas)] transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <iframe
            title={`${title} region preview`}
            src={dp.demoPath}
            tabIndex={-1}
            loading="lazy"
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

export const DesignPointsView: React.FC<DesignPointsViewProps> = ({
  designPoints,
  isZh,
  onSelectDesignPoint,
  onOpenSourceSite,
}) => {
  const [roleFilter, setRoleFilter] = useState<'all' | DesignPointRole>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const roleCounts = useMemo(() => {
    const counts: Record<'all' | DesignPointRole, number> = {
      all: designPoints.length,
      hero: 0,
      matrix: 0,
      discovery: 0,
      showcase: 0,
      narrative: 0,
    };
    designPoints.forEach((dp) => {
      counts[dp.regionRole] = (counts[dp.regionRole] ?? 0) + 1;
    });
    return counts;
  }, [designPoints]);

  const sources = useMemo(() => {
    const map = new Map<string, {slug: string; label: string}>();
    designPoints.forEach((dp) => {
      if (!map.has(dp.sourceSiteSlug)) {
        map.set(dp.sourceSiteSlug, {
          slug: dp.sourceSiteSlug,
          label: `${dp.sourceProductNameZh} · ${dp.sourceSiteName}`,
        });
      }
    });
    return Array.from(map.values());
  }, [designPoints]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return designPoints.filter((dp) => {
      if (roleFilter !== 'all' && dp.regionRole !== roleFilter) return false;
      if (sourceFilter !== 'all' && dp.sourceSiteSlug !== sourceFilter) return false;
      if (!q) return true;
      const hay = [
        dp.titleZh,
        dp.titleEn,
        dp.summaryZh,
        dp.summaryEn,
        dp.sourceSiteName,
        dp.sourceProductNameZh,
        dp.sourceSiteSlug,
        ...dp.grammarTagsZh,
        ...dp.grammarTagsEn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [designPoints, roleFilter, sourceFilter, query]);

  return (
    <section id="design-points" className="pt-6">
      {/* Tier 1: Dedicated Full-Width Dimension Tab Rail */}
      <div className="border-b border-[var(--ds-border)]">
        <div
          className="-mb-px flex items-center gap-1 overflow-x-auto sm:gap-2"
          role="tablist"
          aria-label={isZh ? '按区域设计维度筛选' : 'Filter by design region dimension'}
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
                className={`group inline-flex cursor-pointer items-center gap-2 border-b-2 px-3 py-2.5 text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)] ${
                  active
                    ? 'border-[var(--ds-accent)] bg-[var(--ds-surface)]/70 font-semibold text-[var(--ds-ink)]'
                    : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:bg-[var(--ds-surface)]/45 hover:text-[var(--ds-ink)]'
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
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier 2: Uncrowded Search, Source Template & Reset Row */}
      <div className="flex flex-col gap-3 border-b border-[var(--ds-border)] py-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          <label className="relative flex w-full items-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 transition-colors focus-within:border-[var(--ds-border-strong)] sm:max-w-[340px]">
            <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--ds-ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? '搜索设计点、语法或来源站…' : 'Search design point or source…'}
              className="w-full min-w-0 bg-transparent text-xs text-[var(--ds-ink)] outline-none placeholder:text-[var(--ds-ink-subtle)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="ml-2 cursor-pointer text-[11px] text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
              >
                {isZh ? '清除' : 'Clear'}
              </button>
            )}
          </label>

          <span className="text-xs text-[var(--ds-ink-muted)] tabular-nums whitespace-nowrap">
            {isZh ? `显示 ${filtered.length} / ${designPoints.length} 项` : `${filtered.length} of ${designPoints.length} shown`}
          </span>
        </div>

        <select
          aria-label={isZh ? '按来源模板筛选' : 'Filter by source template'}
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="w-full rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 text-xs text-[var(--ds-ink)] sm:w-auto sm:max-w-[280px]"
        >
          <option value="all">{isZh ? '全部来源模板' : 'All Source Templates'}</option>
          {sources.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Dimension Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[var(--ds-radius-panel)] border border-dashed border-[var(--ds-border-strong)] py-20 text-center text-sm text-[var(--ds-ink-muted)]">
          {isZh ? '当前筛选条件下暂无可复用设计点。' : 'No design points match the current filters.'}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dp, idx) => {
            const title = isZh ? dp.titleZh : dp.titleEn;
            const summary = isZh ? dp.summaryZh : dp.summaryEn;
            const tags = (isZh ? dp.grammarTagsZh : dp.grammarTagsEn).slice(0, 3);

            return (
              <article key={dp.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectDesignPoint(dp)}
                  className="block w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left transition-colors duration-200 group-hover:border-[var(--ds-border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--ds-accent)]"
                >
                  <DesignPointThumbnail dp={dp} title={title} />
                </button>

                <div className="mt-3.5 flex items-center gap-2 text-xs text-[var(--ds-ink-subtle)] tabular-nums">
                  <span className="font-code font-medium text-[var(--ds-accent)]">
                    DP.{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{getDesignPointRoleLabel(dp.regionRole, isZh)}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onOpenSourceSite(dp.sourceSiteSlug)}
                    className="cursor-pointer truncate hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                  >
                    {dp.sourceSiteName}
                  </button>
                </div>

                <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--ds-ink)]">
                  <button
                    type="button"
                    onClick={() => onSelectDesignPoint(dp)}
                    className="cursor-pointer text-left transition-colors group-hover:text-[var(--ds-accent)] line-clamp-1"
                  >
                    {title}
                  </button>
                </h2>

                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ds-ink-muted)] line-clamp-2">
                  {summary}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-code text-[11px] text-[var(--ds-ink-subtle)]">
                  {tags.map((tag) => (
                    <span key={tag}># {tag}</span>
                  ))}
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-[var(--ds-border)] pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectDesignPoint(dp)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ds-ink)] hover:text-[var(--ds-accent)]"
                  >
                    <Monitor className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                    <span>{isZh ? '查看区域效果与语法 →' : 'Inspect Live Region →'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSourceSite(dp.sourceSiteSlug)}
                    title={isZh ? '查看所属整站模板' : 'Open parent template'}
                    className="inline-flex cursor-pointer items-center gap-1 text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{dp.sourceProductNameZh.split(' ')[0]}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
