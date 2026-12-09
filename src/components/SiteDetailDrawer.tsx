import React, {useEffect, useState} from 'react';
import {ArrowUpRight, BookOpen, ExternalLink, FolderOpen, Layers, Monitor, X} from 'lucide-react';
import {MarkdownReader} from './MarkdownReader';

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

interface SiteDetailDrawerProps {
  site: SiteEntry | null;
  siteIndex: number;
  categoryLabel: string;
  isZh: boolean;
  siblings?: SiteEntry[];
  onClose: () => void;
  onOpenPreview: (site: SiteEntry) => void;
  onSelectSite?: (site: SiteEntry) => void;
  onFilterByReference?: (referenceUrl: string) => void;
}

export const SiteDetailDrawer: React.FC<SiteDetailDrawerProps> = ({
  site,
  siteIndex,
  categoryLabel,
  isZh,
  siblings = [],
  onClose,
  onOpenPreview,
  onSelectSite,
  onFilterByReference,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'report'>('overview');
  const [reportMarkdown, setReportMarkdown] = useState<string>('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setReportMarkdown('');
    setReportError('');
    setImgFailed(false);
  }, [site?.slug]);

  useEffect(() => {
    if (!site || activeTab !== 'report' || reportMarkdown) return;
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
  }, [site, activeTab, reportMarkdown, isZh]);

  if (!site) return null;

  const title = isZh ? site.productNameZh : site.productName;
  const vertical = isZh ? site.verticalZh : site.vertical;
  const summary = isZh ? site.summary : site.summaryEn;
  const moments = isZh ? site.signatureMoments : site.signatureMomentsEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[840px] flex-col bg-[var(--ds-canvas)] text-[var(--ds-ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="border-b border-[var(--ds-border)] px-6 py-5 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-code text-xs text-[var(--ds-ink-subtle)]">
                <span className="font-semibold text-[var(--ds-accent)]">NO.{String(siteIndex + 1).padStart(2, '0')}</span>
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
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ds-ink)]">
                {title}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--ds-ink-muted)]">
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
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={isZh ? '关闭详情' : 'Close details'}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] text-[var(--ds-ink)] transition-colors hover:bg-[var(--ds-ink)] hover:text-[var(--ds-canvas)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {siblings.length > 1 && onSelectSite && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--ds-border)] pt-3">
              <span className="mr-1 text-[11px] font-semibold text-[var(--ds-ink-subtle)]">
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
                    className={`cursor-pointer rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs font-medium transition-colors ${
                      isCurrent
                        ? 'bg-[var(--ds-ink)] text-[var(--ds-canvas)]'
                        : 'bg-[var(--ds-surface)] text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')} · {label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Primary Actions & Segmented Drawer Tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-[var(--ds-radius-control)] bg-[var(--ds-surface)] p-1" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-[var(--ds-surface-raised)] text-[var(--ds-ink)] shadow-xs'
                    : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{isZh ? '拆解与元数据' : 'Overview & Metadata'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'report'}
                onClick={() => setActiveTab('report')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'report'
                    ? 'bg-[var(--ds-surface-raised)] text-[var(--ds-ink)] shadow-xs'
                    : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isZh ? '分析报告' : 'Analysis Report'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenPreview(site)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-4 py-2 text-xs font-semibold text-[var(--ds-accent-ink)] transition-colors hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>{isZh ? '舞台预览' : 'Stage Preview'}</span>
              </button>
              <a
                href={site.previewPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-ink)] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{isZh ? '新标签打开' : 'Standalone'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Scrollable Content Pane */}
        <div className="flex-1 overflow-y-auto px-6 py-7 lg:px-8">
          {activeTab === 'overview' ? (
            <div className="space-y-8">
              {/* Visual Cover */}
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[var(--ds-radius-frame)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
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
              </div>

              {/* Positioning & Recreation Narrative */}
              <div className="border-b border-[var(--ds-border)] pb-6">
                <p className="text-xs font-semibold tracking-wide text-[var(--ds-accent)]">{vertical}</p>
                <p className="mt-3 text-[15px] leading-[1.75] text-[var(--ds-ink-muted)]">{summary}</p>
              </div>

              {/* Signature Mechanics */}
              <div className="border-b border-[var(--ds-border)] pb-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                  {isZh ? '保留的标志性体验机制' : 'Preserved Signature Mechanics'}
                </h3>
                <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ds-ink-muted)]">
                  {moments.map((m, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="pt-0.5 font-code text-xs font-semibold text-[var(--ds-accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Structured Metadata & File Ledger */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                    {isZh ? '归档元数据' : 'Archive Metadata'}
                  </h3>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2">
                      <dt className="text-[var(--ds-ink-subtle)]">{isZh ? '参考设计流派' : 'Reference Genre'}</dt>
                      <dd className="text-right font-medium text-[var(--ds-ink)]">{site.referenceGenre}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2">
                      <dt className="text-[var(--ds-ink-subtle)]">{isZh ? '隔离目录' : 'Directory'}</dt>
                      <dd className="font-code text-[var(--ds-ink)]">sites/{site.slug}/</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[var(--ds-border)] pb-2">
                      <dt className="text-[var(--ds-ink-subtle)]">{isZh ? '收录日期' : 'Analyzed'}</dt>
                      <dd className="font-code text-[var(--ds-ink)]">{site.analyzedAt}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                    {isZh ? '独立交付文件清单' : 'Isolated File Manifest'}
                  </h3>
                  <ul className="mt-3 space-y-1.5 font-code text-xs text-[var(--ds-ink-muted)]">
                    {site.files.map((file) => (
                      <li key={file} className="flex items-center gap-2">
                        <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--ds-accent)]" />
                        <span>
                          sites/{site.slug}/{file}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {reportLoading && (
                <p className="text-sm text-[var(--ds-ink-muted)]">
                  {isZh ? '正在读取 analysis-report.md…' : 'Loading analysis-report.md…'}
                </p>
              )}
              {reportError && <p className="text-sm text-[var(--ds-accent)]">{reportError}</p>}
              {!reportLoading && !reportError && <MarkdownReader markdown={reportMarkdown} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
