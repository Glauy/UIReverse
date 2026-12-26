import React, {useEffect, useRef, useState} from 'react';
import {Monitor} from 'lucide-react';
import type {SiteLiteEntry} from '../utils/catalogLoader';
import {disposeIframe, useLiveIframeSlot} from '../utils/iframeLifecycle';

interface SitePreviewThumbnailProps {
  site: Pick<SiteLiteEntry, 'slug' | 'coverImage' | 'previewPath'>;
  title: string;
  mode: 'hero' | 'cover';
  isZh?: boolean;
}

const VIRTUAL_WIDTH = 1440;

const SitePreviewThumbnailInner: React.FC<SitePreviewThumbnailProps> = ({
  site,
  title,
  mode,
  isZh = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [scale, setScale] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const wantsLive = mode === 'hero' && hovered;
  const slotGranted = useLiveIframeSlot(`site-thumb:${site.slug}`, wantsLive, 10);

  useEffect(() => {
    setImgFailed(false);
    setIframeLoaded(false);
  }, [site.slug]);

  // Measure scale only when live preview is actually requested
  useEffect(() => {
    if (!slotGranted) {
      setIframeLoaded(false);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / VIRTUAL_WIDTH);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [slotGranted]);

  // Immediately destroy browsing context before React unmounts the iframe
  useEffect(() => {
    const node = iframeRef.current;
    return () => {
      disposeIframe(node);
    };
  }, [slotGranted, site.previewPath]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={mode === 'hero' ? () => setHovered(true) : undefined}
      onMouseLeave={mode === 'hero' ? () => setHovered(false) : undefined}
      onFocus={mode === 'hero' ? () => setHovered(true) : undefined}
      onBlur={mode === 'hero' ? () => setHovered(false) : undefined}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ds-surface)]"
    >
      {/* Zero-latency async-decoded poster underneath */}
      {!imgFailed ? (
        <img
          src={site.coverImage}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            mode === 'cover' ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[var(--ds-surface)] p-6 text-center text-xs font-medium text-[var(--ds-ink-muted)]">
          {title}
        </div>
      )}

      {/* Subtle cue in hero mode before hover triggers the live 1440px iframe */}
      {mode === 'hero' && !iframeLoaded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-[var(--ds-radius-control)] bg-neutral-950/60 px-2 py-0.5 text-[10px] font-medium text-white/90"
        >
          <Monitor className="h-2.5 w-2.5" />
          <span>{slotGranted ? (isZh ? '加载首屏…' : 'Loading…') : (isZh ? '悬停看首屏' : 'Hover live')}</span>
        </span>
      )}

      {/* On-demand virtualized 1440x900 desktop first-screen viewport (capped globally) */}
      {slotGranted && scale > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden bg-[var(--ds-canvas)] transition-opacity duration-250 ${
            iframeLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <iframe
            ref={iframeRef}
            title={`${title} desktop first screen`}
            src={site.previewPath}
            tabIndex={-1}
            scrolling="no"
            onLoad={() => setIframeLoaded(true)}
            className="h-[900px] w-[1440px] origin-top-left border-0"
            style={{transform: `scale(${scale})`}}
          />
        </div>
      )}
    </div>
  );
};

export const SitePreviewThumbnail = React.memo(SitePreviewThumbnailInner);
