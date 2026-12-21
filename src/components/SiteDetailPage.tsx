import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FileCode2,
  FolderOpen,
  Layers,
  Monitor,
} from 'lucide-react';
import {MarkdownReader} from './MarkdownReader';
import {DesignSpecPanel} from './DesignSpecPanel';
import {getDesignPointRoleLabel, type DesignPointEntry} from './DesignPointModal';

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
}

interface SiteDetailPageProps {
  site: SiteEntry;
  siteIndex: number;
  categoryLabel: string;
  isZh: boolean;
  siblings?: SiteEntry[];
  designPoints?: DesignPointEntry[];
  onBack: () => void;
  onOpenPreview: (site: SiteEntry) => void;
  onSelectSite?: (site: SiteEntry) => void;
  onFilterByReference?: (referenceUrl: string) => void;
  onOpenDesignPoint?: (dp: DesignPointEntry) => void;
}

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
  const [reportMarkdown, setReportMarkdown] = useState<string>('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setReportMarkdown('');
    setReportError('');
    setImgFailed(false);
  }, [site.slug]);

  useEffect(() => {
    if (activeTab !== 'report' || reportMarkdown) return;
    let cancelled = false;
    setReportLoading(true);
    setReportError('');

    fetch(site.reportPath)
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
  }, [site.reportPath, activeTab, reportMarkdown, isZh]);

  const title = isZh ? site.productNameZh : site.productName;
  const vertical = isZh ? site.verticalZh : site.vertical;
  const summary = isZh ? site.summary : site.summaryEn;
  const moments = isZh ? site.signatureMoments : site.signatureMomentsEn;

  return (
    <article className="pb-16">
      {/* 01 · Editorial Detail Masthead */}
      <header className="border-b border-[var(--ds-border)] pb-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:bg-[var(--ds-surface)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isZh ? '返回列表' : 'Back'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 font-code text-xs text-[var(--ds-ink-subtle)]">
              <span className="font-semibold text-[var(--ds-accent)]">
                NO.{String(siteIndex + 1).padStart(2, '0')}
              </span>
              {(isZh ? site.variantLabel : site.variantLabelEn) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[var(--ds-ink)]">
                    {isZh ? site.variantLabel : site.variantLabelEn}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{site.analyzedAt}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenPreview(site)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-4 py-2 text-xs font-semibold text-[var(--ds-accent-ink)] transition-colors hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>{isZh ? '全屏舞台预览' : 'Stage Preview'}</span>
            </button>
            <a
              href={site.previewPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-ink)] whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{isZh ? '新标签打开' : 'Open Standalone'}</span>
            </a>
          </div>
        </div>

        <h1 className="mt-5 max-w-[980px] text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ds-ink)]">
          {title}
        </h1>

        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[var(--ds-ink-muted)]">
          <span>
            {isZh ? '参考源站：' : 'Reference: '}
            <a
              href={site.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--ds-ink)] underline underline-offset-4 hover:text-[var(--ds-accent)]"
            >
              {site.referenceName}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </span>
          {onFilterByReference && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onFilterByReference(site.referenceUrl)}
                className="cursor-pointer font-medium text-[var(--ds-accent)] hover:underline underline-offset-4"
              >
                {isZh ? '在首页筛选同源站' : 'Filter by this source URL'}
              </button>
            </>
          )}
        </div>

        {/* Source Variants Switcher */}
        {siblings.length > 1 && onSelectSite && (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--ds-border)] pt-4">
            <span className="mr-1 text-xs font-semibold text-[var(--ds-ink-subtle)]">
              {isZh ? `同源发散 (${siblings.length})` : `Source Variants (${siblings.length})`}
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
                  className={`cursor-pointer rounded-[var(--ds-radius-control)] px-3 py-1.5 text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'bg-[var(--ds-ink)] text-[var(--ds-canvas)]'
                      : 'border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')} · {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Unboxed Page-Level Section Tabs */}
        <div className="mt-6 flex items-center gap-6" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 pb-2 text-sm transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-[var(--ds-accent)] font-semibold text-[var(--ds-ink)]'
                : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>{isZh ? '构图拆解与可复用设计点' : 'Overview & Design Points'}</span>
            {designPoints.length > 0 && (
              <span className="font-code text-xs text-[var(--ds-accent)]">
                {String(designPoints.length).padStart(2, '0')}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'spec'}
            onClick={() => setActiveTab('spec')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 pb-2 text-sm transition-colors whitespace-nowrap ${
              activeTab === 'spec'
                ? 'border-[var(--ds-accent)] font-semibold text-[var(--ds-ink)]'
                : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
            }`}
          >
            <FileCode2 className="h-4 w-4" />
            <span>{isZh ? '设计规范 · DESIGN.md' : 'Design Spec · DESIGN.md'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'report'}
            onClick={() => setActiveTab('report')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 pb-2 text-sm transition-colors whitespace-nowrap ${
              activeTab === 'report'
                ? 'border-[var(--ds-accent)] font-semibold text-[var(--ds-ink)]'
                : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>{isZh ? '完整逆向分析报告' : 'Full Analysis Report'}</span>
          </button>
        </div>
      </header>

      {/* 02 · Full-Page Content Area (Zero Nested Scrollbars) */}
      {activeTab === 'overview' ? (
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Primary Content (8 Cols) */}
          <div className="space-y-10 lg:col-span-8">
            {/* Hero Visual Frame */}
            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
              {!imgFailed ? (
                <img
                  src={site.coverImage}
                  alt={title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[var(--ds-ink-muted)]">
                  {title}
                </div>
              )}
              <button
                type="button"
                onClick={() => onOpenPreview(site)}
                className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-white/25 bg-black/75 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-[var(--ds-accent)]"
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>{isZh ? '进入交互舞台' : 'Launch Interactive Stage'}</span>
              </button>
            </div>

            {/* Carrier Positioning & Recreation Narrative */}
            <section className="border-b border-[var(--ds-border)] pb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ds-accent)]">
                {vertical}
              </p>
              <p className="mt-3 text-base leading-[1.85] text-[var(--ds-ink-muted)]">{summary}</p>
            </section>

            {/* Linked Reusable Design Points Grid (2-Column Regional Cards) */}
            {designPoints.length > 0 && onOpenDesignPoint && (
              <section className="border-b border-[var(--ds-border)] pb-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-bold tracking-tight text-[var(--ds-ink)]">
                    {isZh ? '提炼的可复用设计点（点开直接体验区域效果）' : 'Extracted Reusable Design Points'}
                  </h2>
                  <span className="font-code text-xs text-[var(--ds-accent)]">
                    {String(designPoints.length).padStart(2, '0')}{' '}
                    {isZh ? '个区域模块' : 'Regions'}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {designPoints.map((dp, idx) => (
                    <article
                      key={dp.id}
                      className="flex flex-col justify-between gap-4 rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 transition-colors hover:border-[var(--ds-border-strong)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-code text-[11px] text-[var(--ds-accent)]">
                          <span>{getDesignPointRoleLabel(dp.regionRole, isZh)}</span>
                          <span className="text-[var(--ds-ink-subtle)]">
                            DP.{String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold leading-snug text-[var(--ds-ink)]">
                          {isZh ? dp.titleZh : dp.titleEn}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ds-ink-muted)] line-clamp-3">
                          {isZh ? dp.summaryZh : dp.summaryEn}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 font-code text-[11px] text-[var(--ds-ink-subtle)]">
                          {(isZh ? dp.grammarTagsZh : dp.grammarTagsEn).slice(0, 3).map((tag) => (
                            <span key={tag}># {tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[var(--ds-border)] pt-3">
                        <button
                          type="button"
                          onClick={() => onOpenDesignPoint(dp)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ds-ink)] hover:text-[var(--ds-accent)]"
                        >
                          <Monitor className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                          <span>{isZh ? '打开区域效果与规范 →' : 'Inspect Live Region →'}</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Preserved Signature Mechanics */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                {isZh ? '保留的标志性体验机制' : 'Preserved Signature Mechanics'}
              </h2>
              <ol className="mt-4 divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
                {moments.map((m, idx) => (
                  <li
                    key={idx}
                    className="flex gap-4 py-3.5 text-sm leading-relaxed text-[var(--ds-ink-muted)]"
                  >
                    <span className="pt-0.5 font-code text-xs font-semibold text-[var(--ds-accent)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[var(--ds-ink)]">{m}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right Sticky Engineering & Archive Ledger (4 Cols) */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                {isZh ? '归档元数据' : 'Archive Metadata'}
              </h2>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2.5">
                  <dt className="text-[var(--ds-ink-subtle)]">
                    {isZh ? '参考设计流派' : 'Reference Genre'}
                  </dt>
                  <dd className="text-right font-medium text-[var(--ds-ink)]">
                    {site.referenceGenre}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2.5">
                  <dt className="text-[var(--ds-ink-subtle)]">
                    {isZh ? '隔离目录' : 'Directory'}
                  </dt>
                  <dd className="font-code text-[var(--ds-ink)]">sites/{site.slug}/</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2.5">
                  <dt className="text-[var(--ds-ink-subtle)]">
                    {isZh ? '收录日期' : 'Analyzed'}
                  </dt>
                  <dd className="font-code text-[var(--ds-ink)]">{site.analyzedAt}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--ds-ink-subtle)]">
                    {isZh ? '关联设计点数' : 'Design Points'}
                  </dt>
                  <dd className="font-code text-[var(--ds-accent)]">
                    {String(designPoints.length).padStart(2, '0')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                {isZh ? '独立交付文件清单' : 'Isolated File Manifest'}
              </h2>
              <ul className="mt-4 space-y-2 font-code text-xs text-[var(--ds-ink-muted)]">
                {site.files.map((file) => (
                  <li key={file} className="flex items-center gap-2">
                    <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--ds-accent)]" />
                    <span className="truncate">
                      sites/{site.slug}/{file}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] p-5">
              <p className="text-xs leading-relaxed text-[var(--ds-ink-muted)]">
                {isZh
                  ? '查看完整的 8 维 UX/UI 拆解、IA 构图约束、发散载体映射与 Token 系统推导过程。'
                  : 'Read the full 8-dimension UX/UI dissection, IA locks, carrier mapping, and token derivations.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('report');
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isZh ? '阅读完整分析报告 →' : 'Read Full Analysis Report →'}</span>
              </button>
            </div>
          </aside>
        </div>
      ) : activeTab === 'spec' ? (
        <DesignSpecPanel site={site} isZh={isZh} />
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            {reportLoading && (
              <p className="text-sm text-[var(--ds-ink-muted)]">
                {isZh ? '正在读取 analysis-report.md…' : 'Loading analysis-report.md…'}
              </p>
            )}
            {reportError && <p className="text-sm text-[var(--ds-accent)]">{reportError}</p>}
            {!reportLoading && !reportError && <MarkdownReader markdown={reportMarkdown} />}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 text-xs">
              <h2 className="font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                {isZh ? '报告源文件' : 'Report Source'}
              </h2>
              <p className="mt-2 font-code text-[var(--ds-ink)]">{site.reportPath}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('overview');
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 py-2 font-semibold text-[var(--ds-ink)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{isZh ? '← 返回构图拆解与设计点' : '← Back to Overview'}</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </article>
  );
};
