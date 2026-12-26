/// <reference types="vite/client" />

/**
 * Compile-time flag injected by vite.config.ts:
 * - true  during `vite dev` (local development only)
 * - false during `vite build` (physically stripped from dist/ along with raw source data)
 */
declare const __SHOW_REFERENCE_SOURCES__: boolean;

declare module 'virtual:sites-lite' {
  import type {SiteLiteEntry} from './utils/catalogLoader';
  const sitesLite: SiteLiteEntry[];
  export default sitesLite;
}

declare module 'virtual:sites-details' {
  import type {SiteDetailPayload} from './utils/catalogLoader';
  const sitesDetails: Record<string, SiteDetailPayload>;
  export default sitesDetails;
}

declare module 'virtual:dp-lite' {
  import type {DesignPointLiteEntry} from './utils/catalogLoader';
  const dpLite: DesignPointLiteEntry[];
  export default dpLite;
}

declare module 'virtual:dp-details' {
  import type {DesignPointDetailPayload} from './utils/catalogLoader';
  const dpDetails: Record<string, DesignPointDetailPayload>;
  export default dpDetails;
}
