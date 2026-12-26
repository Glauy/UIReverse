import {useEffect, useRef, useState} from 'react';

/**
 * Global concurrency cap for scaled preview iframes across the hub.
 * Full-screen user-opened modals are exempt (only 1 can exist at a time).
 */
const MAX_CONCURRENT_IFRAMES = 2;

interface SlotEntry {
  key: string;
  priority: number;
  lastUsedAt: number;
  notify: (granted: boolean) => void;
}

const activeSlots = new Map<string, SlotEntry>();
const pendingEntries = new Map<string, SlotEntry>();

function isDocumentHidden(): boolean {
  return typeof document !== 'undefined' && document.hidden;
}

function rebalanceSlots(): void {
  // Release everything while browser tab is hidden
  if (isDocumentHidden()) {
    for (const [key, entry] of activeSlots.entries()) {
      activeSlots.delete(key);
      entry.notify(false);
    }
    return;
  }

  // Merge active + pending, sort by priority desc then recency desc
  const candidates: SlotEntry[] = [
    ...activeSlots.values(),
    ...pendingEntries.values(),
  ].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return b.lastUsedAt - a.lastUsedAt;
  });

  const nextActive = new Set<string>();
  for (let i = 0; i < candidates.length; i += 1) {
    const entry = candidates[i];
    if (i < MAX_CONCURRENT_IFRAMES) {
      nextActive.add(entry.key);
    }
  }

  // Revoke evicted slots FIRST so old iframes tear down before new ones mount
  for (const [key, entry] of activeSlots.entries()) {
    if (!nextActive.has(key)) {
      activeSlots.delete(key);
      pendingEntries.set(key, entry);
      entry.notify(false);
    }
  }

  // Grant newly promoted slots
  for (const key of nextActive) {
    if (!activeSlots.has(key)) {
      const entry = pendingEntries.get(key);
      if (entry) {
        pendingEntries.delete(key);
        activeSlots.set(key, entry);
        entry.notify(true);
      }
    }
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    rebalanceSlots();
  });
}

/**
 * Forces Chromium/WebKit to tear down an iframe's browsing context immediately
 * (stopping JS timers, requestAnimationFrame loops, audio & WebGL contexts)
 * instead of lingering until garbage collection.
 */
export function disposeIframe(iframe: HTMLIFrameElement | null | undefined): void {
  if (!iframe) return;
  try {
    if (iframe.contentWindow) {
      iframe.contentWindow.stop?.();
      iframe.contentWindow.location?.replace?.('about:blank');
    }
  } catch {
    // Cross-origin safety guard
  }
  try {
    iframe.src = 'about:blank';
    iframe.removeAttribute('srcdoc');
  } catch {
    // Ignore detached DOM errors
  }
}

/**
 * Requests a globally rate-limited slot to mount a live preview iframe.
 * Automatically frees the slot on unmount, tab hide, or when `wanted` becomes false.
 */
export function useLiveIframeSlot(
  key: string,
  wanted: boolean,
  priority = 0
): boolean {
  const [granted, setGranted] = useState(false);
  const notifyRef = useRef<(next: boolean) => void>(() => {});
  notifyRef.current = setGranted;

  useEffect(() => {
    if (!wanted) {
      const wasActive = activeSlots.delete(key);
      pendingEntries.delete(key);
      setGranted(false);
      if (wasActive) {
        rebalanceSlots();
      }
      return;
    }

    const entry: SlotEntry = {
      key,
      priority,
      lastUsedAt: performance.now(),
      notify: (next) => notifyRef.current(next),
    };

    if (activeSlots.has(key)) {
      activeSlots.set(key, entry);
    } else {
      pendingEntries.set(key, entry);
    }
    rebalanceSlots();

    return () => {
      const wasActive = activeSlots.delete(key);
      pendingEntries.delete(key);
      notifyRef.current(false);
      if (wasActive) {
        rebalanceSlots();
      }
    };
  }, [key, wanted, priority]);

  return wanted && granted;
}
