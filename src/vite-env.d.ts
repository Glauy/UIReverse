/// <reference types="vite/client" />

/**
 * Compile-time flag injected by vite.config.ts:
 * - true  during `vite dev` (local development only)
 * - false during `vite build` (physically stripped from dist/ along with raw source data)
 */
declare const __SHOW_REFERENCE_SOURCES__: boolean;
