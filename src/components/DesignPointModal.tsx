import React, {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  Layers,
  Monitor,
  Plus,
  Smartphone,
  X,
} from 'lucide-react';
import {MarkdownReader} from './MarkdownReader';
import {copyTextToClipboard, downloadTextFile, loadSiteTokensCss} from '../utils/designSpec';
import {disposeIframe} from '../utils/iframeLifecycle';
import {
  hydrateDesignPointEntry,
  loadDesignPointDetail,
  type DesignPointDetailPayload,
  type DesignPointLiteEntry,
} from '../utils/catalogLoader';
import {
  buildDesignPointPrompt,
  cleanUxUiTags,
  cleanUxUiText,
  cleanUxUiTitle,
  DESIGN_POINT_DIMENSION_TABS,
  getNormalizedRoleLabel,
  type NormalizedDesignPointRole,
} from '../utils/designPointPrompt';

export type DesignPointRole = NormalizedDesignPointRole | string;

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
  promptZh?: string;
  promptEn?: string;
  demoPath: string;
  analyzedAt: string;
  originType?: 'extracted' | 'standalone';
  featured?: boolean;
  featuredOrder?: number;
}

export const DESIGN_POINT_ROLES = DESIGN_POINT_DIMENSION_TABS;

export function getDesignPointRoleLabel(role: DesignPointRole, isZh: boolean): string {
  return getNormalizedRoleLabel(role, isZh);
}

interface DesignPointModalProps {
  designPoint: DesignPointLiteEntry | null;
  isZh: boolean;
  isBundled?: boolean;
  onToggleBundle?: (dp: DesignPointLiteEntry) => void;
  onClose: () => void;
  onOpenSourceSite?: (siteSlug: string) => void;
}

export const DesignPointModal: React.FC<DesignPointModalProps> = ({
  designPoint,
  isZh,
  isBundled = false,
  onToggleBundle,
  onClose,
  onOpenSourceSite,
}) => {
  const [activeTab, setActiveTab] = useState<'stage' | 'prompt' | 'specs'>('stage');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [promptMode, setPromptMode] = useState<'compact' | 'extended'>('extended');
  const [promptView, setPromptView] = useState<'raw' | 'preview'>('raw');
  const [targetProduct, setTargetProduct] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'prompt' | 'token' | 'error'>('idle');
  const [detail, setDetail] = useState<DesignPointDetailPayload | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    setActiveTab('stage');
    setViewportMode('desktop');
    setPromptView('raw');
    setCopyState('idle');
    setDetail(null);

    if (!designPoint) {
      setDetailLoading(false);
      return;
    }

    let cancelled = false;
    setDetailLoading(true);
    loadDesignPointDetail(designPoint.id)
      .then((payload) => {
        if (!cancelled) {
          setDetail(payload);
          setDetailLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setDetailLoading(false);
      });

    return () => {
      cancelled = true;
      setDetail(null);
    };
  }, [designPoint?.id]);

  // Immediately tear down child iframe browsing context when switching tabs or closing modal
  useEffect(() => {
    const node = iframeRef.current;
    return () => {
      disposeIframe(node);
    };
  }, [activeTab, designPoint?.id]);

  // Lock underlying document scroll while full-viewport overlay is open
  useEffect(() => {
    if (!designPoint) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [designPoint]);

  const fullDesignPoint: DesignPointEntry | null = useMemo(
    () => (designPoint ? hydrateDesignPointEntry(designPoint, detail) : null),
    [designPoint, detail]
  );

  const promptText = useMemo(() => {
    if (!fullDesignPoint || detailLoading) return '';
    return buildDesignPointPrompt(fullDesignPoint, {
      isZh,
      mode: promptMode,
      targetProduct,
    });
  }, [fullDesignPoint, detailLoading, isZh, promptMode, targetProduct]);

  if (!designPoint || !fullDesignPoint) return null;

  const title = cleanUxUiTitle(isZh ? fullDesignPoint.titleZh : fullDesignPoint.titleEn, isZh);
  const summary = cleanUxUiText(
    isZh ? fullDesignPoint.summaryZh : fullDesignPoint.summaryEn,
    isZh
  );
  const tags = cleanUxUiTags(
    isZh ? fullDesignPoint.grammarTagsZh : fullDesignPoint.grammarTagsEn,
    isZh
  );
  const spatialSpec = cleanUxUiText(
    isZh ? fullDesignPoint.spatialSpecZh : fullDesignPoint.spatialSpecEn,
    isZh
  );
  const interactionSpec = cleanUxUiText(
    isZh ? fullDesignPoint.interactionSpecZh : fullDesignPoint.interactionSpecEn,
    isZh
  );
  const antiRegression = cleanUxUiText(
    isZh ? fullDesignPoint.antiRegressionZh : fullDesignPoint.antiRegressionEn,
    isZh
  );

  const handleCopyPrompt = async () => {
    const ok = await copyTextToClipboard(promptText);
    setCopyState(ok ? 'prompt' : 'error');
    window.setTimeout(() => setCopyState('idle'), 1800);
  };

  const handleCopyTokens = async () => {
    try {
      const css = await loadSiteTokensCss(designPoint.sourceSiteSlug);
      const ok = await copyTextToClipboard(css.trim() + '\n');
      setCopyState(ok ? 'token' : 'error');
    } catch {
      setCopyState('error');
    }
    window.setTimeout(() => setCopyState('idle'), 1800);
  };

  const modalTabs: Array<{id: 'stage' | 'prompt' | 'specs'; label: string}> = [
    {id: 'stage', label: isZh ? '区域效果' : 'Live'},
    {id: 'prompt', label: isZh ? '复用提示词' : 'Prompt'},
    {id: 'specs', label: isZh ? '拆解要点' : 'Notes'},
  ];

  const roleLabel = getDesignPointRoleLabel(designPoint.regionRole, isZh);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      initial={{opacity: 0, y: 10}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[var(--ds-canvas)] text-[var(--ds-ink)]"
    >
      {/* Modern 3-Zone Editorial Header Bar */}
      <header className="shrink-0 border-b border-[var(--ds-border)] bg-[var(--ds-header-bg)] backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-4 px-4 lg:gap-8 lg:px-8">
          {/* Zone 1: Quiet Identity (role kicker + optional standalone label + single-line title) */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="hidden sm:inline-block shrink-0 text-[11px] font-semibold tracking-[0.06em] text-[var(--ds-accent)] whitespace-nowrap">
              {roleLabel}
            </span>
            {designPoint.originType === 'standalone' && (
              <span className="hidden md:inline-block shrink-0 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ds-ink-subtle)] whitespace-nowrap">
                {isZh ? '独立通用' : 'Standalone'}
              </span>
            )}
            <span
              className="hidden sm:block h-3.5 w-px shrink-0 bg-[var(--ds-border-strong)]"
              aria-hidden="true"
            />
            <h2
              title={title}
              className="min-w-0 truncate text-[14px] font-semibold tracking-[-0.01em] text-[var(--ds-ink)] lg:text-[15px]"
            >
              {title}
            </h2>
          </div>

          {/* Zone 2: Borderless Underline Tab Rail (Desktop) */}
          <nav
            role="tablist"
            aria-label={isZh ? '设计点视图切换' : 'Design point views'}
            className="hidden md:flex h-full shrink-0 items-center gap-6"
          >
            {modalTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex h-full cursor-pointer items-center whitespace-nowrap text-[13px] transition-colors ${
                    active
                      ? 'font-semibold text-[var(--ds-ink)]'
                      : 'font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="dp-modal-tab-desktop"
                      transition={{type: 'spring', stiffness: 460, damping: 36}}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--ds-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Focused Actions (ghost bundle + single primary CTA + close) */}
          <div className="flex shrink-0 items-center justify-end gap-2 xl:flex-1">
            {onToggleBundle && (
              <button
                type="button"
                onClick={() => onToggleBundle(designPoint)}
                className={`hidden sm:inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  isBundled
                    ? 'bg-[var(--ds-surface)] text-[var(--ds-accent)]'
                    : 'text-[var(--ds-ink-muted)] hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)]'
                }`}
              >
                {isBundled ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span>{isBundled ? (isZh ? '已加入' : 'Saved') : isZh ? '组合' : 'Bundle'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] px-3.5 text-xs font-semibold text-[var(--ds-accent-ink)] transition-colors hover:bg-[var(--ds-accent-hover)] whitespace-nowrap"
            >
              {copyState === 'prompt' ? (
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

            <span
              className="mx-0.5 hidden sm:block h-4 w-px bg-[var(--ds-border)]"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={onClose}
              title={isZh ? '关闭 (Esc)' : 'Close (Esc)'}
              aria-label={isZh ? '关闭设计点预览' : 'Close design point preview'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ds-ink-muted)] transition-colors hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Secondary Tab Rail */}
        <nav
          role="tablist"
          aria-label={isZh ? '设计点视图切换' : 'Design point views'}
          className="flex h-10 items-center justify-around border-t border-[var(--ds-border)]/70 px-3 md:hidden"
        >
          {modalTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex h-full cursor-pointer items-center px-3 text-xs whitespace-nowrap transition-colors ${
                  active
                    ? 'font-semibold text-[var(--ds-ink)]'
                    : 'font-medium text-[var(--ds-ink-muted)]'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId="dp-modal-tab-mobile"
                    transition={{type: 'spring', stiffness: 460, damping: 36}}
                    className="absolute inset-x-1 bottom-[-1px] h-[2px] bg-[var(--ds-accent)]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Area */}
      {activeTab === 'stage' ? (
        <main className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden bg-[var(--ds-surface)]">
          <iframe
            ref={iframeRef}
            key={designPoint.id}
            title={title}
            src={designPoint.demoPath}
            className={`bg-white transition-all duration-300 border-0 ${
              viewportMode === 'mobile'
                ? 'mb-14 mt-4 h-[calc(100%-5.25rem)] w-[390px] max-w-[calc(100%-1.5rem)] rounded-2xl border-4 border-neutral-800 shadow-2xl'
                : 'h-full w-full'
            }`}
          />

          {/* Floating Frosted Stage Dock: Viewport Switch + Standalone Open */}
          <div className="absolute bottom-4 left-1/2 z-20 flex h-9 -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--ds-border)] bg-[var(--ds-header-bg)] px-1.5 shadow-lg backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              className={`relative hidden lg:inline-flex h-6.5 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                viewportMode === 'desktop'
                  ? 'text-[var(--ds-ink)]'
                  : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
              }`}
            >
              {viewportMode === 'desktop' && (
                <motion.span
                  layoutId="dp-stage-viewport"
                  transition={{type: 'spring', stiffness: 460, damping: 36}}
                  className="absolute inset-0 rounded-full bg-[var(--ds-surface)] shadow-xs"
                />
              )}
              <Monitor className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{isZh ? '桌面' : 'Desktop'}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              className={`relative hidden lg:inline-flex h-6.5 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                viewportMode === 'mobile'
                  ? 'text-[var(--ds-ink)]'
                  : 'text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
              }`}
            >
              {viewportMode === 'mobile' && (
                <motion.span
                  layoutId="dp-stage-viewport"
                  transition={{type: 'spring', stiffness: 460, damping: 36}}
                  className="absolute inset-0 rounded-full bg-[var(--ds-surface)] shadow-xs"
                />
              )}
              <Smartphone className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">390px</span>
            </button>

            <span
              className="mx-0.5 hidden lg:block h-3.5 w-px bg-[var(--ds-border)]"
              aria-hidden="true"
            />

            <a
              href={designPoint.demoPath}
              target="_blank"
              rel="noopener noreferrer"
              title={isZh ? '独立窗口预览' : 'Open in new tab'}
              className="inline-flex h-6.5 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-[var(--ds-ink-muted)] transition-colors hover:bg-[var(--ds-surface)] hover:text-[var(--ds-ink)] whitespace-nowrap"
            >
              <ExternalLink className="h-3 w-3" />
              <span>{isZh ? '独立预览' : 'Pop out'}</span>
            </a>
          </div>
        </main>
      ) : activeTab === 'prompt' ? (
        <main className="flex-1 min-h-0 overflow-y-auto px-5 py-8 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-[960px] space-y-6">
            {/* Value Framing + Target Product Slot */}
            <div className="flex flex-col gap-4 border-b border-[var(--ds-border)] pb-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[540px]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-accent)]">
                  {isZh ? '跨项目复用提示词 · 零代码依赖' : 'Stack-Agnostic UX/UI Prompt'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ds-ink-muted)]">
                  {isZh
                    ? '本提示词已剥离具体业务名词与代码技术词，只保留构图比例、信息层级与动态交互手感。直接粘贴给任意 AI 工具即可复用到你的项目。'
                    : 'Free of domain copy and framework syntax—captures only composition, hierarchy, and interaction feel so any AI tool can apply it to your product.'}
                </p>
              </div>

              <label className="w-full md:max-w-[300px]">
                <span className="block text-[11px] font-semibold text-[var(--ds-ink-muted)]">
                  {isZh ? '套用到你的产品/场景（选填）' : 'Target product / context (optional)'}
                </span>
                <input
                  type="text"
                  value={targetProduct}
                  onChange={(e) => setTargetProduct(e.target.value)}
                  placeholder={isZh ? '例如：宠物健康记录 App 首页' : 'e.g. Pet health tracker landing page'}
                  className="mt-1.5 w-full rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 py-2 text-xs text-[var(--ds-ink)] outline-none placeholder:text-[var(--ds-ink-subtle)] focus:border-[var(--ds-accent)]"
                />
              </label>
            </div>

            {/* Prompt Box */}
            <div className="overflow-hidden rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ds-border)] bg-[var(--ds-canvas)]/55 px-4 py-2.5 sm:px-6">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPromptMode('compact')}
                    className={`cursor-pointer border-b pb-0.5 text-xs transition-colors ${
                      promptMode === 'compact'
                        ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '精简版' : 'Compact'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptMode('extended')}
                    className={`cursor-pointer border-b pb-0.5 text-xs transition-colors ${
                      promptMode === 'extended'
                        ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {isZh ? '完整版' : 'Full Spec'}
                  </button>
                  {promptMode === 'extended' && (
                    <>
                      <span className="h-3.5 w-px bg-[var(--ds-border)]" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => setPromptView((v) => (v === 'raw' ? 'preview' : 'raw'))}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                      >
                        {promptView === 'raw' ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>{isZh ? '排版预览' : 'Preview'}</span>
                          </>
                        ) : (
                          <>
                            <FileCode2 className="h-3.5 w-3.5" />
                            <span>{isZh ? '纯文本' : 'Raw'}</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ds-ink)] hover:border-[var(--ds-ink)]"
                  >
                    {copyState === 'prompt' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                        <span>{isZh ? '已复制' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{isZh ? '一键复制' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `${designPoint.slug}.prompt.md`,
                        promptText + '\n',
                        'text/markdown'
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>.md</span>
                  </button>
                </div>
              </div>

              {promptMode === 'extended' && promptView === 'preview' ? (
                <div className="p-6">
                  <MarkdownReader markdown={promptText} />
                </div>
              ) : (
                <pre className="whitespace-pre-wrap break-words bg-[var(--ds-canvas)] p-6 text-[13px] leading-[1.85] text-[var(--ds-ink)]">
                  {promptText}
                </pre>
              )}
            </div>

            {/* Subtle Secondary Provenance Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ds-border)] pt-5 text-xs text-[var(--ds-ink-muted)]">
              <div className="flex flex-wrap items-center gap-3">
                {__SHOW_REFERENCE_SOURCES__ && designPoint.sourceUrl && (
                  <span>
                    {isZh ? '灵感来源（仅供参考）：' : 'Origin reference: '}
                    <a
                      href={designPoint.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--ds-ink)] hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                    >
                      <span>{designPoint.sourceSiteName}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </span>
                )}
                {onOpenSourceSite && designPoint.sourceSiteSlug && (
                  <>
                    {__SHOW_REFERENCE_SOURCES__ && designPoint.sourceUrl && (
                      <span aria-hidden="true">·</span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenSourceSite(designPoint.sourceSiteSlug);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--ds-accent)] hover:underline underline-offset-4"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>{isZh ? '查看所属整站示例' : 'View parent demo'}</span>
                    </button>
                  </>
                )}
                {!designPoint.sourceSiteSlug && (
                  <span className="text-[var(--ds-ink-subtle)]">
                    {isZh ? '独立通用设计模式 · 无需依赖特定参考站' : 'Standalone universal pattern · No reference site required'}
                  </span>
                )}
              </div>

              {designPoint.sourceSiteSlug && (
                <button
                  type="button"
                  onClick={handleCopyTokens}
                  className="cursor-pointer font-code text-[11px] text-[var(--ds-ink-subtle)] hover:text-[var(--ds-accent)]"
                >
                  {copyState === 'token'
                    ? isZh
                      ? '已复制参考配色变量'
                      : 'Tokens copied'
                    : copyState === 'error'
                      ? isZh
                        ? '读取变量失败'
                        : 'Token load failed'
                      : isZh
                        ? '附：复制参考配色变量'
                        : 'Optional: Copy reference tokens'}
                </button>
              )}
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1 min-h-0 overflow-y-auto px-5 py-8 lg:px-10 lg:py-12">
          <div className="mx-auto max-w-[1040px] space-y-8">
            <div className="border-b border-[var(--ds-border)] pb-6">
              <p className="text-base leading-[1.85] text-[var(--ds-ink-muted)]">{summary}</p>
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
                  {isZh ? '01 · 空间与视觉层次' : '01 · Spatial & Visual Hierarchy'}
                </h3>
                <p className="text-sm leading-[1.85] text-[var(--ds-ink)]">{spatialSpec}</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
                  {isZh ? '02 · 触发 · 反馈 · 动态手感' : '02 · Trigger, Feedback & Motion Feel'}
                </h3>
                <p className="text-sm leading-[1.85] text-[var(--ds-ink)]">{interactionSpec}</p>
              </div>
            </div>

            <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] p-6">
              <h3 className="font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-accent)]">
                {isZh ? '03 · 常见避坑红线' : '03 · Anti-Regression Guardrail'}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.85] text-[var(--ds-ink)]">{antiRegression}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ds-border)] pt-6 text-xs text-[var(--ds-ink-muted)]">
              <span className="font-code">{designPoint.id}</span>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('prompt')}
                  className="cursor-pointer font-semibold text-[var(--ds-accent)] hover:underline underline-offset-4"
                >
                  {isZh ? '切换到复用提示词 →' : 'Open Reusable Prompt →'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('stage')}
                  className="cursor-pointer font-medium text-[var(--ds-ink)] hover:underline underline-offset-4"
                >
                  {isZh ? '← 返回区域实时效果' : '← Back to Live Region'}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}
    </motion.div>
  );
};
