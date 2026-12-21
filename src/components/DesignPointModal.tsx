import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import {copyTextToClipboard, loadSiteTokensCss} from '../utils/designSpec';

export type DesignPointRole = 'hero' | 'matrix' | 'discovery' | 'showcase' | 'narrative';

export interface DesignPointEntry {
  id: string;
  slug: string;
  sourceSiteSlug: string;
  sourceSiteName: string;
  sourceProductNameZh: string;
  sourceUrl: string;
  regionRole: DesignPointRole;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  grammarTagsZh: string[];
  grammarTagsEn: string[];
  spatialSpecZh: string;
  spatialSpecEn: string;
  interactionSpecZh: string;
  interactionSpecEn: string;
  antiRegressionZh: string;
  antiRegressionEn: string;
  demoPath: string;
  analyzedAt: string;
}

export const DESIGN_POINT_ROLES: {id: 'all' | DesignPointRole; zh: string; en: string}[] = [
  {id: 'all', zh: '全部维度', en: 'All Dimensions'},
  {id: 'hero', zh: 'Hero 舞台', en: 'Hero Stage'},
  {id: 'matrix', zh: '信息矩阵', en: 'Value Matrix'},
  {id: 'discovery', zh: '筛选与导航', en: 'Discovery & Nav'},
  {id: 'showcase', zh: '陈列与卡片', en: 'Cards & Display'},
  {id: 'narrative', zh: '叙事与页脚', en: 'Narrative & Footer'},
];

export function getDesignPointRoleLabel(role: DesignPointRole, isZh: boolean): string {
  const found = DESIGN_POINT_ROLES.find((r) => r.id === role);
  return found ? (isZh ? found.zh : found.en) : role;
}

interface DesignPointModalProps {
  designPoint: DesignPointEntry | null;
  isZh: boolean;
  onClose: () => void;
  onOpenSourceSite?: (siteSlug: string) => void;
}

export const DesignPointModal: React.FC<DesignPointModalProps> = ({
  designPoint,
  isZh,
  onClose,
  onOpenSourceSite,
}) => {
  const [activeTab, setActiveTab] = useState<'stage' | 'specs'>('stage');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [tokenCopyState, setTokenCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    setActiveTab('stage');
    setViewportMode('desktop');
    setTokenCopyState('idle');
  }, [designPoint?.id]);

  // Lock underlying document scroll while full-viewport overlay is open
  useEffect(() => {
    if (!designPoint) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [designPoint]);

  if (!designPoint) return null;

  const title = isZh ? designPoint.titleZh : designPoint.titleEn;
  const summary = isZh ? designPoint.summaryZh : designPoint.summaryEn;
  const tags = isZh ? designPoint.grammarTagsZh : designPoint.grammarTagsEn;
  const spatialSpec = isZh ? designPoint.spatialSpecZh : designPoint.spatialSpecEn;
  const interactionSpec = isZh ? designPoint.interactionSpecZh : designPoint.interactionSpecEn;
  const antiRegression = isZh ? designPoint.antiRegressionZh : designPoint.antiRegressionEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[var(--ds-canvas)] text-[var(--ds-ink)]"
    >
      {/* Single Fixed Header Bar — Zero Nested Scrollbars */}
      <header className="shrink-0 border-b border-[var(--ds-border)] bg-[var(--ds-header-bg)] backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 lg:px-8">
          <div className="flex min-w-0 items-center gap-3.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-2.5 py-1.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:bg-[var(--ds-surface)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isZh ? '返回' : 'Back'}</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-code text-[11px] text-[var(--ds-ink-subtle)]">
                <span className="font-semibold text-[var(--ds-accent)]">
                  {getDesignPointRoleLabel(designPoint.regionRole, isZh)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">
                  {designPoint.sourceProductNameZh} ({designPoint.sourceSiteName})
                </span>
              </div>
              <h2 className="truncate text-base font-bold tracking-tight text-[var(--ds-ink)] lg:text-lg">
                {title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Clean Segmented Switch: Live Region Stage vs Design Spec */}
            <div
              className="inline-flex rounded-[var(--ds-radius-control)] bg-[var(--ds-surface)] p-0.5 border border-[var(--ds-border)]"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'stage'}
                onClick={() => setActiveTab('stage')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'stage'
                    ? 'bg-[var(--ds-surface-raised)] text-[var(--ds-ink)] shadow-xs'
                    : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>{isZh ? '区域效果' : 'Live Region'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'specs'}
                onClick={() => setActiveTab('specs')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'specs'
                    ? 'bg-[var(--ds-surface-raised)] text-[var(--ds-ink)] shadow-xs'
                    : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isZh ? '拆解与规范' : 'Design Specs'}</span>
              </button>
            </div>

            {activeTab === 'stage' && (
              <div className="hidden sm:inline-flex rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs ${
                    viewportMode === 'desktop'
                      ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                      : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 py-1 text-xs ${
                    viewportMode === 'mobile'
                      ? 'bg-[var(--ds-surface)] font-semibold text-[var(--ds-ink)]'
                      : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>390px</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={async () => {
                try {
                  const css = await loadSiteTokensCss(designPoint.sourceSiteSlug);
                  const ok = await copyTextToClipboard(css.trim() + '\n');
                  setTokenCopyState(ok ? 'copied' : 'error');
                } catch {
                  setTokenCopyState('error');
                }
                window.setTimeout(() => setTokenCopyState('idle'), 1800);
              }}
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)] whitespace-nowrap"
            >
              {tokenCopyState === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                  <span>{isZh ? '已复制变量' : 'Copied'}</span>
                </>
              ) : tokenCopyState === 'error' ? (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                  <span>{isZh ? '读取失败' : 'Failed'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{isZh ? '复制风格变量' : 'Copy Tokens'}</span>
                </>
              )}
            </button>

            {onOpenSourceSite && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSourceSite(designPoint.sourceSiteSlug);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--ds-accent-ink)] hover:bg-[var(--ds-accent-hover)]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{isZh ? '所属模板' : 'Template'}</span>
              </button>
            )}

            <a
              href={designPoint.demoPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] px-2.5 py-1.5 text-xs font-medium text-[var(--ds-ink)] hover:border-[var(--ds-ink)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{isZh ? '独立窗口' : 'Pop Out'}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={isZh ? '关闭设计点预览' : 'Close design point preview'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] hover:bg-[var(--ds-ink)] hover:text-[var(--ds-canvas)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area — Strictly Single Layer (No Outer/Modal Nested Scrolling) */}
      {activeTab === 'stage' ? (
        <main className="flex flex-1 min-h-0 items-center justify-center overflow-hidden bg-[var(--ds-surface)]">
          <iframe
            key={designPoint.id}
            title={title}
            src={designPoint.demoPath}
            className={`h-full bg-white transition-all duration-300 border-0 ${
              viewportMode === 'mobile'
                ? 'my-4 h-[calc(100%-2rem)] w-[390px] max-w-full rounded-2xl border-4 border-neutral-800 shadow-2xl'
                : 'w-full'
            }`}
          />
        </main>
      ) : (
        <main className="flex-1 min-h-0 overflow-y-auto px-5 py-8 lg:px-10 lg:py-12">
          <div className="mx-auto max-w-[1140px] space-y-8">
            <div className="border-b border-[var(--ds-border)] pb-6">
              <p className="text-base leading-[1.8] text-[var(--ds-ink-muted)]">{summary}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-b border-[var(--ds-border-strong)] pb-0.5 font-code text-xs text-[var(--ds-ink)]"
                  >
                    # {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                  {isZh ? '01 · 空间与容器语法 (Preserve)' : '01 · Spatial & Container Grammar'}
                </h3>
                <p className="text-sm leading-[1.8] text-[var(--ds-ink)]">{spatialSpec}</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                  {isZh ? '02 · 触发 · 反馈 · 时序机制' : '02 · Trigger, Feedback & Timing'}
                </h3>
                <p className="text-sm leading-[1.8] text-[var(--ds-ink)]">{interactionSpec}</p>
              </div>
            </div>

            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] p-6">
              <h3 className="font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-accent)]">
                {isZh ? '03 · 防退化红线 (复用必须遵守)' : '03 · Anti-Regression Guardrail'}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.8] text-[var(--ds-ink)]">{antiRegression}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ds-border)] pt-6 text-xs text-[var(--ds-ink-muted)]">
              <span className="font-code">{designPoint.demoPath}</span>
              <div className="flex items-center gap-4">
                <a
                  href={designPoint.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--ds-ink)] hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                >
                  <span>
                    {isZh ? `访问原参考站：${designPoint.sourceSiteName}` : `Reference: ${designPoint.sourceSiteName}`}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('stage')}
                  className="cursor-pointer font-semibold text-[var(--ds-accent)] hover:underline underline-offset-4"
                >
                  {isZh ? '← 返回区域实时效果' : '← Back to Live Region'}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
