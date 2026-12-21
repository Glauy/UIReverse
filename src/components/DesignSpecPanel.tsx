import React, {useEffect, useMemo, useState} from 'react';
import {Check, Copy, Download, Eye, FileCode2, Layers, Palette} from 'lucide-react';
import type {SiteEntry} from './SiteDetailPage';
import {MarkdownReader} from './MarkdownReader';
import {
  copyTextToClipboard,
  downloadTextFile,
  generateCssVariables,
  generateDesignMd,
  generateDesignTokensJson,
  generateTailwindV4Css,
  loadSiteTokensCss,
  parseTokensCss,
  type ParsedToken,
} from '../utils/designSpec';

type SpecFormat = 'design-md' | 'tailwind-v4' | 'css-vars' | 'tokens-json';

interface DesignSpecPanelProps {
  site: SiteEntry;
  isZh: boolean;
}

export const DesignSpecPanel: React.FC<DesignSpecPanelProps> = ({site, isZh}) => {
  const [rawCss, setRawCss] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [format, setFormat] = useState<SpecFormat>('design-md');
  const [mdMode, setMdMode] = useState<'compact' | 'extended'>('extended');
  const [mdView, setMdView] = useState<'source' | 'preview'>('source');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setCopiedKey(null);

    loadSiteTokensCss(site.slug)
      .then((css) => {
        if (!cancelled) {
          setRawCss(css);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            isZh
              ? `未能读取 sites/${site.slug}/tokens.css。`
              : `Unable to load sites/${site.slug}/tokens.css.`
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [site.slug, isZh]);

  const parsed = useMemo(() => (rawCss ? parseTokensCss(rawCss, isZh) : null), [rawCss, isZh]);

  const output = useMemo(() => {
    if (!parsed) return {code: '', filename: 'DESIGN.md', mime: 'text/markdown', ext: '.md'};
    switch (format) {
      case 'tailwind-v4':
        return {
          code: generateTailwindV4Css(site, parsed),
          filename: `${site.slug}.theme.css`,
          mime: 'text/css',
          ext: '.css',
        };
      case 'css-vars':
        return {
          code: generateCssVariables(rawCss),
          filename: `${site.slug}.tokens.css`,
          mime: 'text/css',
          ext: '.css',
        };
      case 'tokens-json':
        return {
          code: generateDesignTokensJson(site, parsed),
          filename: `${site.slug}.tokens.json`,
          mime: 'application/json',
          ext: '.json',
        };
      case 'design-md':
      default:
        return {
          code: generateDesignMd(site, parsed, mdMode, isZh),
          filename: `${site.slug}.DESIGN.md`,
          mime: 'text/markdown',
          ext: '.md',
        };
    }
  }, [format, mdMode, parsed, rawCss, site, isZh]);

  const handleCopy = async (text: string, key: string) => {
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  if (loading) {
    return (
      <div className="mt-8 rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-8 text-sm text-[var(--ds-ink-muted)]">
        {isZh ? '正在解析站点设计变量…' : 'Parsing site design tokens…'}
      </div>
    );
  }

  if (error || !parsed) {
    return (
      <div className="mt-8 rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-8 text-sm text-[var(--ds-accent)]">
        {error || (isZh ? '未找到可用设计变量。' : 'No design tokens found.')}
      </div>
    );
  }

  const formatTabs: {id: SpecFormat; label: string}[] = [
    {id: 'design-md', label: 'DESIGN.md'},
    {id: 'tailwind-v4', label: 'Tailwind v4'},
    {id: 'css-vars', label: 'CSS Variables'},
    {id: 'tokens-json', label: 'Design Tokens'},
  ];

  const renderSwatchCard = (tok: ParsedToken) => {
    const copyId = `tok:${tok.name}`;
    const isCopied = copiedKey === copyId;
    return (
      <button
        key={tok.name}
        type="button"
        onClick={() => handleCopy(tok.value, copyId)}
        title={isZh ? `点击复制 ${tok.value}` : `Click to copy ${tok.value}`}
        className="group flex cursor-pointer items-center gap-2.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-2 text-left transition-colors hover:border-[var(--ds-border-strong)]"
      >
        <span
          aria-hidden="true"
          className="h-7 w-7 shrink-0 rounded-[4px] border border-[var(--ds-border-strong)]/40"
          style={{backgroundColor: tok.value}}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-code text-[11px] font-medium text-[var(--ds-ink)]">
            {tok.name}
          </p>
          <p className="truncate font-code text-[10px] text-[var(--ds-ink-subtle)]">
            {isCopied ? (isZh ? '已复制色值' : 'Copied') : tok.value}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Sticky Visual Token Digest */}
      <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
        <div className="rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--ds-border)] pb-3">
            <h2 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ds-ink-subtle)]">
              <Palette className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
              <span>{isZh ? '风格速览' : 'Token Digest'}</span>
            </h2>
            <span className="font-code text-[11px] text-[var(--ds-ink-muted)]">
              {parsed.polarity.toUpperCase()} · {parsed.tokens.length} vars
            </span>
          </div>

          {/* Core Palette Strip */}
          {parsed.colors.length > 0 && (
            <div className="mt-4">
              <p className="text-[11px] font-semibold text-[var(--ds-ink-muted)]">
                {isZh ? `色彩变量 (${parsed.colors.length}，点击复制)` : `Palette (${parsed.colors.length}, click to copy)`}
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {parsed.colors.slice(0, 12).map(renderSwatchCard)}
              </div>
            </div>
          )}

          {/* Font Stacks */}
          {parsed.fonts.length > 0 && (
            <div className="mt-5 border-t border-[var(--ds-border)] pt-4">
              <p className="text-[11px] font-semibold text-[var(--ds-ink-muted)]">
                {isZh ? '字体栈' : 'Typography'}
              </p>
              <dl className="mt-2.5 space-y-2.5">
                {parsed.fonts.map((tok) => (
                  <div
                    key={tok.name}
                    className="rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-3 py-2"
                  >
                    <dt className="flex items-center justify-between gap-2 font-code text-[11px] font-medium text-[var(--ds-accent)]">
                      <span>{tok.name}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(tok.value, `font:${tok.name}`)}
                        className="cursor-pointer text-[10px] text-[var(--ds-ink-subtle)] hover:text-[var(--ds-ink)]"
                      >
                        {copiedKey === `font:${tok.name}`
                          ? isZh ? '已复制' : 'Copied'
                          : isZh ? '复制' : 'Copy'}
                      </button>
                    </dt>
                    <dd className="mt-1 break-words font-code text-[10px] leading-relaxed text-[var(--ds-ink-muted)]">
                      {tok.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Radius, Layout & Motion */}
          {(parsed.radii.length > 0 || parsed.motion.length > 0 || parsed.spacing.length > 0) && (
            <div className="mt-5 border-t border-[var(--ds-border)] pt-4">
              <p className="text-[11px] font-semibold text-[var(--ds-ink-muted)]">
                {isZh ? '节奏 · 圆角 · 动效' : 'Rhythm, Radius & Motion'}
              </p>
              <dl className="mt-2.5 space-y-1.5 text-[11px]">
                {[...parsed.radii, ...parsed.motion, ...parsed.spacing.slice(0, 6)].map((tok) => (
                  <div
                    key={tok.name}
                    className="flex items-baseline justify-between gap-3 border-b border-[var(--ds-border)]/70 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-code text-[var(--ds-ink-subtle)]">{tok.name}</dt>
                    <dd className="truncate font-code text-[var(--ds-ink)]">{tok.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </aside>

      {/* Right Refero-Style Multi-Format Spec Exporter */}
      <section className="min-w-0 lg:col-span-8">
        <div className="overflow-hidden rounded-[var(--ds-radius-panel)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
          {/* Format Tabs Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ds-border)] px-4 pt-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-5" role="tablist">
              {formatTabs.map((tab) => {
                const active = format === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFormat(tab.id)}
                    className={`cursor-pointer border-b-2 pb-2.5 font-code text-xs transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[var(--ds-accent)] font-semibold text-[var(--ds-ink)]'
                        : 'border-transparent font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-Toolbar: Mode Switch + Copy / Download */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ds-border)] bg-[var(--ds-canvas)]/55 px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              {format === 'design-md' ? (
                <>
                  <div className="inline-flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setMdMode('compact')}
                      className={`cursor-pointer border-b pb-0.5 text-xs transition-colors ${
                        mdMode === 'compact'
                          ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                          : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                      }`}
                    >
                      Compact
                    </button>
                    <button
                      type="button"
                      onClick={() => setMdMode('extended')}
                      className={`cursor-pointer border-b pb-0.5 text-xs transition-colors ${
                        mdMode === 'extended'
                          ? 'border-[var(--ds-ink)] font-semibold text-[var(--ds-ink)]'
                          : 'border-transparent text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]'
                      }`}
                    >
                      Extended
                    </button>
                  </div>

                  <span className="h-3.5 w-px bg-[var(--ds-border)]" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => setMdView((v) => (v === 'source' ? 'preview' : 'source'))}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--ds-ink-muted)] hover:text-[var(--ds-ink)]"
                  >
                    {mdView === 'source' ? (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>{isZh ? '排版预览' : 'Preview'}</span>
                      </>
                    ) : (
                      <>
                        <FileCode2 className="h-3.5 w-3.5" />
                        <span>{isZh ? 'Markdown 源码' : 'Raw MD'}</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-code text-[11px] text-[var(--ds-ink-subtle)]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{output.filename}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(output.code, 'main')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-ink)]"
              >
                {copiedKey === 'main' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--ds-accent)]" />
                    <span>{isZh ? '已复制' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{isZh ? '复制' : 'Copy'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => downloadTextFile(output.filename, output.code, output.mime)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-control)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{output.ext}</span>
              </button>
            </div>
          </div>

          {/* Code / Markdown Surface */}
          {format === 'design-md' && mdView === 'preview' ? (
            <div className="p-5 sm:p-7">
              <MarkdownReader markdown={output.code} />
            </div>
          ) : (
            <pre className="overflow-x-auto bg-[var(--ds-canvas)] p-5 font-code text-[12px] leading-[1.7] text-[var(--ds-ink)] sm:p-6">
              <code>{output.code}</code>
            </pre>
          )}
        </div>

        <p className="mt-3 font-code text-[11px] text-[var(--ds-ink-subtle)]">
          {isZh
            ? `实时读取自 sites/${site.slug}/tokens.css · 可直接复制到 Tailwind v4 或 DESIGN.md 工作流复用。`
            : `Live-parsed from sites/${site.slug}/tokens.css · Ready for DESIGN.md and Tailwind v4 reuse.`}
        </p>
      </section>
    </div>
  );
};
