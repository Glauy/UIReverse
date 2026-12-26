import type {SiteEntry} from '../components/SiteDetailPage';
import type {DesignPointEntry} from '../components/DesignPointModal';

export interface SiteLiteEntry {
  slug: string;
  referenceName: string;
  referenceUrl: string;
  referenceGenre: string;
  analyzedAt: string;
  productName: string;
  productNameZh: string;
  vertical: string;
  verticalZh: string;
  coverImage: string;
  previewPath: string;
  reportPath: string;
  variantLabel?: string;
  variantLabelEn?: string;
  seriesKey?: string;
  featured?: boolean;
  featuredSlot?: 'hero' | 'showcase';
  featuredOrder?: number;
  designPointCount: number;
}

export interface SiteDetailPayload {
  summary: string;
  summaryEn: string;
  files: string[];
  signatureMoments: string[];
  signatureMomentsEn: string[];
  reportPath: string;
}

export interface DesignPointLiteEntry {
  id: string;
  slug: string;
  sourceSiteSlug: string;
  sourceSiteName: string;
  sourceProductNameZh: string;
  sourceUrl: string;
  regionRole: DesignPointEntry['regionRole'];
  titleZh: string;
  titleEn: string;
  grammarTagsZh: string[];
  grammarTagsEn: string[];
  demoPath: string;
  analyzedAt: string;
  originType?: 'extracted' | 'standalone';
  featured?: boolean;
  featuredOrder?: number;
}

export interface DesignPointDetailPayload {
  summaryZh: string;
  summaryEn: string;
  spatialSpecZh: string;
  spatialSpecEn: string;
  interactionSpecZh: string;
  interactionSpecEn: string;
  antiRegressionZh: string;
  antiRegressionEn: string;
  promptZh?: string;
  promptEn?: string;
}

/**
 * Tiny bounded LRU cache so heavy detail strings are never retained unboundedly in RAM.
 */
class LruCache<K, V> {
  private map = new Map<K, V>();
  constructor(private readonly maxSize: number) {}

  get(key: K): V | undefined {
    const val = this.map.get(key);
    if (val === undefined) return undefined;
    // Refresh recency
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  set(key: K, value: V): void {
    if (this.map.has(key)) {
      this.map.delete(key);
    }
    this.map.set(key, value);
    while (this.map.size > this.maxSize) {
      const oldestKey = this.map.keys().next().value;
      if (oldestKey === undefined) break;
      this.map.delete(oldestKey);
    }
  }

  delete(key: K): void {
    this.map.delete(key);
  }

  clear(): void {
    this.map.clear();
  }
}

const SITE_DETAIL_CACHE_MAX = 8;
const DP_DETAIL_CACHE_MAX = 24;

const siteDetailCache = new LruCache<string, SiteDetailPayload>(SITE_DETAIL_CACHE_MAX);
const dpDetailCache = new LruCache<string, DesignPointDetailPayload>(DP_DETAIL_CACHE_MAX);

const EMPTY_SITE_DETAIL: SiteDetailPayload = {
  summary: '',
  summaryEn: '',
  files: [],
  signatureMoments: [],
  signatureMomentsEn: [],
  reportPath: '',
};

const EMPTY_DP_DETAIL: DesignPointDetailPayload = {
  summaryZh: '',
  summaryEn: '',
  spatialSpecZh: '',
  spatialSpecEn: '',
  interactionSpecZh: '',
  interactionSpecEn: '',
  antiRegressionZh: '',
  antiRegressionEn: '',
};

export function hydrateSiteEntry(
  lite: SiteLiteEntry,
  detail?: SiteDetailPayload | null
): SiteEntry {
  const d = detail ?? EMPTY_SITE_DETAIL;
  return {
    ...lite,
    summary: d.summary,
    summaryEn: d.summaryEn,
    files: d.files,
    signatureMoments: d.signatureMoments,
    signatureMomentsEn: d.signatureMomentsEn,
    reportPath: d.reportPath || lite.reportPath,
  };
}

export function hydrateDesignPointEntry(
  lite: DesignPointLiteEntry,
  detail?: DesignPointDetailPayload | null
): DesignPointEntry {
  const d = detail ?? EMPTY_DP_DETAIL;
  return {
    ...lite,
    summaryZh: d.summaryZh,
    summaryEn: d.summaryEn,
    spatialSpecZh: d.spatialSpecZh,
    spatialSpecEn: d.spatialSpecEn,
    interactionSpecZh: d.interactionSpecZh,
    interactionSpecEn: d.interactionSpecEn,
    antiRegressionZh: d.antiRegressionZh,
    antiRegressionEn: d.antiRegressionEn,
    ...(d.promptZh !== undefined ? {promptZh: d.promptZh} : {}),
    ...(d.promptEn !== undefined ? {promptEn: d.promptEn} : {}),
  };
}

/**
 * Loads full detail fields for one site from the lazy `virtual:sites-details` chunk,
 * storing only the most recent 8 sites in the bounded LRU cache.
 */
export async function loadSiteDetail(slug: string): Promise<SiteDetailPayload> {
  const cached = siteDetailCache.get(slug);
  if (cached) return cached;

  const mod = await import('virtual:sites-details');
  const map = mod.default;
  const payload = map[slug] ?? EMPTY_SITE_DETAIL;
  siteDetailCache.set(slug, payload);
  return payload;
}

/**
 * Loads full detail fields for one design point from the lazy `virtual:dp-details` chunk,
 * storing only the most recent 24 items in the bounded LRU cache.
 */
export async function loadDesignPointDetail(id: string): Promise<DesignPointDetailPayload> {
  const cached = dpDetailCache.get(id);
  if (cached) return cached;

  const mod = await import('virtual:dp-details');
  const map = mod.default;
  const payload = map[id] ?? EMPTY_DP_DETAIL;
  dpDetailCache.set(id, payload);
  return payload;
}

/**
 * Batch loader for prompt bundling/exporting — fetches details strictly for requested IDs.
 */
export async function loadDesignPointDetailsBatch(
  ids: string[]
): Promise<Map<string, DesignPointDetailPayload>> {
  const result = new Map<string, DesignPointDetailPayload>();
  const missing: string[] = [];

  for (const id of ids) {
    const cached = dpDetailCache.get(id);
    if (cached) {
      result.set(id, cached);
    } else {
      missing.push(id);
    }
  }

  if (missing.length > 0) {
    const mod = await import('virtual:dp-details');
    const map = mod.default;
    for (const id of missing) {
      const payload = map[id] ?? EMPTY_DP_DETAIL;
      dpDetailCache.set(id, payload);
      result.set(id, payload);
    }
  }

  return result;
}

export function evictSiteDetail(slug?: string): void {
  if (slug) {
    siteDetailCache.delete(slug);
  } else {
    siteDetailCache.clear();
  }
}

export function evictDesignPointDetail(id?: string): void {
  if (id) {
    dpDetailCache.delete(id);
  } else {
    dpDetailCache.clear();
  }
}
