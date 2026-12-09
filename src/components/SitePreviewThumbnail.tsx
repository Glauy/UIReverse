import React, {useEffect, useRef, useState} from 'react';
import type {SiteEntry} from './SiteDetailDrawer';

interface SitePreviewThumbnailProps {
  site: SiteEntry;
  title: string;
  mode: 'hero' | 'cover';
}

const VIRTUAL_WIDTH = 1440;

export const SitePreviewThumbnail: React.FC<SitePreviewThumbnailProps> = ({
  site,
  title,
  mode,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [scale, setScale] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mode !== 'hero') {
      setIsNearViewport(false);
      setIframeLoaded(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        setIsNearViewport(visible);
        if (!visible) {
          setIframeLoaded(false);
        }
      },
      {rootMargin: '140px 0px', threshold: 0}
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, site.slug]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mode !== 'hero') return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / VIRTUAL_WIDTH);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ds-surface)]"
    >
      {/* Zero-latency poster fallback underneath */}
      {!imgFailed ? (
        <img
          src={site.coverImage}
          alt={title}
          loading="lazy"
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

      {/* Virtualized scaled 1440x900 desktop first-screen viewport */}
      {mode === 'hero' && isNearViewport && scale > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden bg-[var(--ds-canvas)] transition-opacity duration-300 ${
            iframeLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <iframe
            title={`${title} desktop first screen`}
            src={site.previewPath}
            tabIndex={-1}
            loading="lazy"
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
