import React, {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FolderOpen,
  Monitor,
} from 'lucide-react';
import {MarkdownReader} from './MarkdownReader';
import {DesignSpecPanel} from './DesignSpecPanel';
import {getDesignPointRoleLabel, type DesignPointEntry} from './DesignPointModal';
import {copyTextToClipboard} from '../utils/designSpec';
import {buildDesignPointPrompt, cleanUxUiTitle} from '../utils/designPointPrompt';
import {
  hydrateDesignPointEntry,
  hydrateSiteEntry,
  loadDesignPointDetail,
  loadSiteDetail,
  type DesignPointLiteEntry,
  type SiteDetailPayload,
  type SiteLiteEntry,
} from '../utils/catalogLoader';

export interface SiteEntry {
  slug: string;
  referenceName: string;
  referenceUrl: string;
  referenceGenre: string;
  analyzedAt: string;
  productName: string;
  productNameZh: string;
  vertical: string;
  verticalZh: string;
  summary: string;
  summaryEn: string;
  coverImage: string;
  previewPath: string;
  reportPath: string;
  files: string[];
  signatureMoments: string[];
  signatureMomentsEn: string[];
  variantLabel?: string;
  variantLabelEn?: string;
  seriesKey?: string;
  featured?: boolean;
  featuredSlot?: 'hero' | 'showcase';
  featuredOrder?: number;
}

interface SiteDetailPageProps {
  site: SiteLiteEntry;
  siteIndex: number;
  categoryLabel: string;
  isZh: boolean;
  siblings?: SiteLiteEntry[];
  designPoints?: DesignPointLiteEntry[];
  onBack: () => void;
  onOpenPreview: (site: SiteLiteEntry) => void;
  onSelectSite?: (site: SiteLiteEntry) => void;
  onFilterByReference?: (referenceUrl: string) => void;
  onOpenDesignPoint?: (dp: DesignPointLiteEntry) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SiteDetailPage: React.FC<SiteDetailPageProps> = ({
  site,
  siteIndex,
  categoryLabel,
  isZh,
  siblings = [],
  designPoints = [],
  onBack,
  onOpenPreview,
  onSelectSite,
  onFilterByReference,
  onOpenDesignPoint,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'spec' | 'report'>('overview');
  const [detail, setDetail] = useState<SiteDetailPayload | null>(null);
  const [detailLoading, setDetailLoading] = useState(true);
  const [reportMarkdown, setReportMarkdown] = useState<string>('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedDpId, setCopiedDpId] = useState<string | null>(null);
  const [showAllMoments, setShowAllMoments] = useState(false);

  // Lazy-load heavy site detail fields strictly for the active slug
  useEffect(() => {
    let cancelled = false;
    setActiveTab('overview');
    setDetail(null);
    setDetailLoading(true);
    setReportMarkdown('');
    setReportError('');
    setImgFailed(false);
    setShowAllMoments(false);

    loadSiteDetail(site.slug)
      .then((payload) => {
        if (!cancelled) {
          setDetail(payload);
          setDetailLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDetailLoading(false);
        }
      });

    return () => {
      cancelled = true;
      setReportMarkdown('');
      setDetail(null);
    };
  }, [site.slug]);

  const fullSite: SiteEntry = hydrateSiteEntry(site, detail);

  useEffect(() => {
    if (!__SHOW_REFERENCE_SOURCES__ || activeTab !== 'report' || reportMarkdown || !fullSite.reportPath) {
      return;
    }
    let cancelled = false;
    setReportLoading(true);
    setReportError('');

    fetch(fullSite.reportPath)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setReportMarkdown(text);
          setReportLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReportError(
            isZh
              ? '未能读取该站点的 analysis-report.md 文件。'
              : 'Unable to load analysis-report.md for this site.'
          );
          setReportLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fullSite.reportPath, activeTab, reportMarkdown, isZh]);

  const title = isZh ? fullSite.productNameZh : fullSite.productName;
  const vertical = isZh ? fullSite.verticalZh : fullSite.vertical;
  const summary = isZh ? fullSite.summary : fullSite.summaryEn;
  const moments = isZh ? fullSite.signatureMoments : fullSite.signatureMomentsEn;
  const visibleMoments = showAllMoments ? moments : moments.slice(0, 3);

  const tabs: Array<{id: 'overview' | 'spec' | 'report'; label: string; count?: number}> = [
    {
      id: 'overview',
      label: isZh ? '作品概览' : 'Overview',
      count: designPoints.length > 0 ? designPoints.length : undefined,
    },
    {
      id: 'spec',
      label: isZh ? '设计规范' : 'DESIGN.md',
    },
    ...(__SHOW_REFERENCE_SOURCES__
      ? [
          {
            id: 'report' as const,
            label: isZh ? '分析报告' : 'Report',
          },
        ]
      : []),
  ];

  return (
    <article className="pb-20">
      {/* Compact Utility Bar (single quiet line) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex min-w-0 items-center gap-3 text-xs text-[var(--ds-ink-subtle)]">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-medium text-[var(--ds-ink-muted)] transition-colors hover:text-[var(--ds-ink)] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>{isZh ? '返回作品库' : 'Works'}</span>
          </button>
          <span className="h-3 w-px shrink-0 bg-[var(--ds-border-strong)]" aria-hidden="true" />
          <span className="font-code font-semibold text-[var(--ds-accent)] tabular-nums shrink-0">
            NO.{String(siteIndex + 1).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline truncate">{categoryLabel}</span>
          <span className="hidden md:inline font-code tabular-nums shrink-0">
            · {site.analyzedAt}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.previewPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-8 items-center gap-1 rounded-[var(--ds-radius-control)] px-2.5 text-xs font-medium text-[var(--ds-ink-muted)] transition-colors hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)] whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{isZh ? '新窗口' : 'Pop out'}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenPreview(site)}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-3.5 text-xs font-semibold text-[var(--ds-accent-ink)] transition-colors hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>{isZh ? '全屏交互预览' : 'Live Preview'}</span>
          </button>
        </div>
      </div>

      {/* Focused Editorial Masthead */}
      <header className="mt-6 border-b border-[var(--ds-border)]">
        <h1 className="headline-balance max-w-[920px] text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ds-ink)]">
          {title}
        </h1>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--ds-ink-muted)]">
          <span>{vertical}</span>

          {__SHOW_REFERENCE_SOURCES__ && site.referenceUrl && (
            <>
              <span className="h-3 w-px bg-[var(--ds-border)]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-[var(--ds-ink-subtle)]">
                <span>{isZh ? '参考源站' : 'Ref'}</span>
                <a
                  href={site.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-[var(--ds-ink-muted)] underline underline-offset-4 transition-colors hover:text-[var(--ds-accent)]"
                >
                  <span>{site.referenceName}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                {onFilterByReference && (
                  <button
                    type="button"
                    onClick={() => onFilterByReference(site.referenceUrl)}
                    className="ml-1 cursor-pointer text-[var(--ds-ink-subtle)] transition-colors hover:text-[var(--ds-accent)]"
                  >
                    {isZh ? '筛选同源' : 'Filter'}
                  </button>
                )}
              </span>
            </>
          )}
        </div>

        {/* Bottom Tab Rail + Quiet Series Variant Switcher */}
        <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="-mb-px flex items-center gap-6" role="tablist">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 pb-3 text-[13px] transition-colors whitespace-nowrap ${
                    active
                      ? 'font-semibold text-[var(--ds-ink)]'
                      : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`font-code text-[11px] tabular-nums ${
                        active ? 'text-[var(--ds-accent)]' : 'text-[var(--ds-ink-subtle)]'
                      }`}
                    >
                      {String(tab.count).padStart(2, '0')}
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="detail-page-tab"
                      transition={{type: 'spring', stiffness: 460, damping: 36}}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ds-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {siblings.length > 1 && onSelectSite && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pb-3 text-xs">
              <span className="text-[var(--ds-ink-subtle)] whitespace-nowrap">
                {__SHOW_REFERENCE_SOURCES__
                  ? isZh
                    ? '同源发散'
                    : 'Variants'
                  : isZh
                    ? '系列变体'
                    : 'Series'}
              </span>
              {siblings.map((sibling, i) => {
                const isCurrent = sibling.slug === site.slug;
                const label =
                  (isZh ? sibling.variantLabel : sibling.variantLabelEn) ||
                  (isZh ? sibling.productNameZh : sibling.productName);
                return (
                  <button
                    key={sibling.slug}
                    type="button"
                    onClick={() => onSelectSite(sibling)}
                    className={`cursor-pointer border-b pb-0.5 text-xs transition-colors whitespace-nowrap ${
                      isCurrent
                        ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-accent)]'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')} · {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      {activeTab === 'overview' ? (
        <motion.div
          key={`overview-${site.slug}`}
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.32, ease: EASE_OUT}}
          className="mt-8 space-y-14"
        >
          {/* 1. Unobstructed Full-Width Hero Preview Frame */}
          <button
            type="button"
            onClick={() => onOpenPreview(site)}
            aria-label={isZh ? `全屏预览 ${title}` : `Launch interactive preview of ${title}`}
            className="gallery-frame group relative block w-full cursor-pointer overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-left transition-colors duration-200 hover:border-[var(--ds-border-strong)]"
          >
            <div className="aspect-[16/9] max-h-[600px] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={fullSite.coverImage}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.018]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[var(--ds-ink-muted)]">
                  {title}
                </div>
              )}
            </div>

            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-neutral-950/65 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-all duration-200 group-hover:bg-[var(--ds-accent)] group-hover:border-transparent">
              <Monitor className="h-3.5 w-3.5" />
              <span>{isZh ? '进入交互舞台' : 'Interactive Stage'}</span>
            </span>
          </button>

          {/* 2. Calm Editorial Summary + Clean Hairline Facts (Zero Boxed Cards) */}
          <section className="grid grid-cols-1 gap-8 border-b border-[var(--ds-border)] pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="max-w-[64ch] text-[15px] leading-[1.85] text-[var(--ds-ink-muted)] sm:text-base">
                {detailLoading && !summary ? (isZh ? '正在读取档案摘要…' : 'Loading summary…') : summary}
              </p>
            </div>

            <dl className="divide-y divide-[var(--ds-border)] border-t border-[var(--ds-border)] text-xs lg:col-span-4 lg:border-t-0 lg:pt-0">
              <div className="flex items-baseline justify-between gap-6 py-2.5 lg:pt-0">
                <dt className="shrink-0 text-[var(--ds-ink-subtle)] whitespace-nowrap">
                  {isZh ? '视觉流派' : 'Genre'}
                </dt>
                <dd className="text-right font-medium text-[var(--ds-ink)]">
                  {site.referenceGenre}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="shrink-0 text-[var(--ds-ink-subtle)] whitespace-nowrap">
                  {isZh ? '所属门类' : 'Category'}
                </dt>
                <dd className="text-right font-medium text-[var(--ds-ink)]">{categoryLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="shrink-0 text-[var(--ds-ink-subtle)] whitespace-nowrap">
                  {isZh ? '收录日期' : 'Date'}
                </dt>
                <dd className="font-code text-[var(--ds-ink)] tabular-nums">{site.analyzedAt}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="shrink-0 text-[var(--ds-ink-subtle)] whitespace-nowrap">
                  {isZh ? '提炼设计点' : 'Patterns'}
                </dt>
                <dd className="font-code font-semibold text-[var(--ds-accent)] tabular-nums">
                  {String(designPoints.length).padStart(2, '0')}
                </dd>
              </div>
            </dl>
          </section>

          {/* 3. Open Hairline Design Points (Progressive Disclosure — click for live demo & full prompt) */}
          {designPoints.length > 0 && onOpenDesignPoint && (
            <section className="border-b border-[var(--ds-border)] pb-12">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-bold tracking-[-0.02em] text-[var(--ds-ink)] sm:text-xl">
                  {isZh ? '可复用设计点' : 'Reusable Design Points'}
                </h2>
                <span className="font-code text-xs text-[var(--ds-ink-subtle)] tabular-nums">
                  {String(designPoints.length).padStart(2, '0')} {isZh ? '项' : 'items'}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
                {designPoints.map((dp, idx) => {
                  const dpTitle = cleanUxUiTitle(isZh ? dp.titleZh : dp.titleEn, isZh);
                  const isCopied = copiedDpId === dp.id;

                  return (
                    <article
                      key={dp.id}
                      className="group flex flex-col justify-between gap-3 border-t border-[var(--ds-border)] py-5"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-[11px] text-[var(--ds-ink-subtle)]">
                          <span className="font-code text-[var(--ds-accent)] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getDesignPointRoleLabel(dp.regionRole, isZh)}</span>
                        </div>
                        <h3 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-tight text-[var(--ds-ink)]">
                          <button
                            type="button"
                            onClick={() => onOpenDesignPoint(dp)}
                            className="cursor-pointer text-left transition-colors group-hover:text-[var(--ds-accent)]"
                          >
                            {dpTitle}
                          </button>
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-4 text-xs">
                        <button
                          type="button"
                          onClick={async () => {
                            const dpDetail = await loadDesignPointDetail(dp.id);
                            const fullDp = hydrateDesignPointEntry(dp, dpDetail);
                            const prompt = buildDesignPointPrompt(fullDp, {isZh, mode: 'extended'});
                            const ok = await copyTextToClipboard(prompt);
                            if (!ok) return;
                            setCopiedDpId(dp.id);
                            window.setTimeout(() => {
                              setCopiedDpId((curr) => (curr === dp.id ? null : curr));
                            }, 1800);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ds-ink-muted)] transition-colors hover:text-[var(--ds-accent)]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                              <span className="text-[var(--ds-accent)]">
                                {isZh ? '已复制提示词' : 'Copied'}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{isZh ? '复制提示词' : 'Copy Prompt'}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenDesignPoint(dp)}
                          className="cursor-pointer font-medium text-[var(--ds-ink-subtle)] transition-colors hover:text-[var(--ds-ink)]"
                        >
                          {isZh ? '预览手感 →' : 'Preview →'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. Signature Mechanics (Clean Numbered Ledger with Progressive Expand) */}
          {moments.length > 0 && (
            <section className="max-w-[820px]">
              <h2 className="text-lg font-bold tracking-[-0.02em] text-[var(--ds-ink)] sm:text-xl">
                {isZh ? '核心体验机制' : 'Signature Mechanics'}
              </h2>
              <ol className="mt-5 divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
                {visibleMoments.map((m, idx) => (
                  <li
                    key={idx}
                    className="flex gap-4 py-4 text-sm leading-[1.75] text-[var(--ds-ink-muted)]"
                  >
                    <span className="pt-0.5 font-code text-xs font-semibold text-[var(--ds-accent)] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[var(--ds-ink)]">{m}</span>
                  </li>
                ))}
              </ol>

              {moments.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllMoments((prev) => !prev)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--ds-ink-muted)] transition-colors hover:text-[var(--ds-accent)]"
                >
                  <span>
                    {showAllMoments
                      ? isZh
                        ? '收起部分机制'
                        : 'Show fewer'
                      : isZh
                        ? `展开全部 ${moments.length} 项机制`
                        : `Show all ${moments.length} mechanics`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showAllMoments ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </section>
          )}

          {/* 5. Progressive Disclosure: Collapsed Technical File Manifest */}
          <details className="group border-t border-[var(--ds-border)] pt-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xs font-medium text-[var(--ds-ink-subtle)] transition-colors hover:text-[var(--ds-ink)] [&::-webkit-details-marker]:hidden">
              <span>
                {isZh
                  ? `工程交付清单（sites/${fullSite.slug}/ · ${fullSite.files.length} 个文件）`
                  : `Technical Manifest (sites/${fullSite.slug}/ · ${fullSite.files.length} files)`}
              </span>
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180" />
            </summary>

            <ul className="mt-4 grid grid-cols-1 gap-2 font-code text-xs text-[var(--ds-ink-muted)] sm:grid-cols-2 lg:grid-cols-3">
              {fullSite.files.map((file) => (
                <li key={file} className="flex items-center gap-2 py-1">
                  <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--ds-accent)]" />
                  <span className="truncate">
                    sites/{fullSite.slug}/{file}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        </motion.div>
      ) : activeTab === 'spec' || !__SHOW_REFERENCE_SOURCES__ ? (
        <DesignSpecPanel site={fullSite} isZh={isZh} />
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-9">
            {reportLoading && (
              <p className="text-sm text-[var(--ds-ink-muted)]">
                {isZh ? '正在读取 analysis-report.md…' : 'Loading analysis-report.md…'}
              </p>
            )}
            {reportError && <p className="text-sm text-[var(--ds-accent)]">{reportError}</p>}
            {!reportLoading && !reportError && <MarkdownReader markdown={reportMarkdown} />}
          </div>

          <aside className="space-y-3 border-t border-[var(--ds-border)] pt-4 text-xs lg:sticky lg:top-24 lg:col-span-3 lg:border-t-0 lg:pt-0">
            <p className="font-semibold text-[var(--ds-ink-subtle)]">
              {isZh ? '报告源文件' : 'Report File'}
            </p>
            <p className="font-code text-[var(--ds-ink-muted)] break-all">{site.reportPath}</p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('overview');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="mt-2 inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--ds-accent)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '← 返回作品概览' : '← Back to Overview'}</span>
            </button>
          </aside>
        </div>
      )}
    </article>
  );
};
