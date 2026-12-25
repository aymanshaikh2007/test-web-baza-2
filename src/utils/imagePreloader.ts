import { Product } from '../data/products';
import { GarmentViewSide, stepGarmentIndex } from './wardrobe';

export type ImageLoadStatus = 'idle' | 'loading' | 'ready' | 'error';
export type ImageFetchPriority = 'high' | 'auto' | 'low';

export interface ImageLoadEntry {
  url: string;
  status: ImageLoadStatus;
  width: number;
  height: number;
  errorCount: number;
}

export interface WardrobePreloadPlan {
  criticalVisible: string[];
  immediatePair: string[];
  background: string[];
}

export interface QueuedImageTask {
  url: string;
  priority: ImageFetchPriority;
}

const PRIORITY_RANK: Record<ImageFetchPriority, number> = {
  high: 0,
  auto: 1,
  low: 2,
};

const CRITICAL_CONCURRENCY = 6;
const BACKGROUND_CONCURRENCY = 3;

const entryCache = new Map<string, ImageLoadEntry>();
const inFlightPromises = new Map<string, Promise<ImageLoadEntry>>();
const retainedImages = new Map<string, HTMLImageElement>();
const listeners = new Set<() => void>();

const pendingQueue: QueuedImageTask[] = [];
const queuedUrlSet = new Set<string>();
let activeWorkers = 0;

function addUnique(target: string[], seen: Set<string>, url: string | undefined): void {
  if (!url || seen.has(url)) return;
  seen.add(url);
  target.push(url);
}

/**
 * Returns every unique wardrobe image URL declared across the given products.
 */
export function collectAllWardrobeUrls(products: readonly Product[]): string[] {
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const product of products) {
    addUnique(urls, seen, product.wardrobeImages?.front);
    addUnique(urls, seen, product.wardrobeImages?.back);
    addUnique(urls, seen, product.wardrobeImages?.side);
  }
  return urls;
}

/**
 * Builds a strictly deduplicated 3-tier preload plan centered on the active garment:
 * - criticalVisible: active garment's current face + all other resting garments' side views
 * - immediatePair: active garment's opposite face & side + immediate neighbor front/back views
 * - background: remaining front/back views radiating outward from the active index
 */
export function buildWardrobePreloadPlan(
  products: readonly Product[],
  activeProductId: string,
  activeViewSide: GarmentViewSide = 'front'
): WardrobePreloadPlan {
  const criticalVisible: string[] = [];
  const immediatePair: string[] = [];
  const background: string[] = [];

  if (products.length === 0) {
    return { criticalVisible, immediatePair, background };
  }

  const seen = new Set<string>();
  const foundIdx = products.findIndex((p) => p.id === activeProductId);
  const activeIdx = foundIdx >= 0 ? foundIdx : 0;
  const activeProduct = products[activeIdx];
  const oppositeSide: GarmentViewSide = activeViewSide === 'front' ? 'back' : 'front';

  // Tier 0: active garment's currently viewed face FIRST, then resting side views
  addUnique(criticalVisible, seen, activeProduct.wardrobeImages?.[activeViewSide]);
  for (let i = 0; i < products.length; i++) {
    if (i === activeIdx) continue;
    addUnique(criticalVisible, seen, products[i].wardrobeImages?.side);
  }

  // Tier 1: active garment's opposite face + side, then immediate left/right neighbors' front/back
  addUnique(immediatePair, seen, activeProduct.wardrobeImages?.[oppositeSide]);
  addUnique(immediatePair, seen, activeProduct.wardrobeImages?.side);

  const neighborIndices = [
    stepGarmentIndex(activeIdx, 1, products.length),
    stepGarmentIndex(activeIdx, -1, products.length),
  ];
  for (const nIdx of neighborIndices) {
    if (nIdx === activeIdx) continue;
    const neighbor = products[nIdx];
    addUnique(immediatePair, seen, neighbor.wardrobeImages?.front);
    addUnique(immediatePair, seen, neighbor.wardrobeImages?.back);
  }

  // Tier 2: remaining garments radiating outward from activeIdx
  const maxStep = Math.ceil(products.length / 2);
  for (let step = 2; step <= maxStep; step++) {
    for (const delta of [step, -step]) {
      const idx = stepGarmentIndex(activeIdx, delta, products.length);
      if (idx === activeIdx) continue;
      const product = products[idx];
      addUnique(background, seen, product.wardrobeImages?.front);
      addUnique(background, seen, product.wardrobeImages?.back);
      addUnique(background, seen, product.wardrobeImages?.side);
    }
  }

  // Safety sweep for any remaining URL (e.g., if step math skipped an edge index)
  for (const product of products) {
    addUnique(background, seen, product.wardrobeImages?.front);
    addUnique(background, seen, product.wardrobeImages?.back);
    addUnique(background, seen, product.wardrobeImages?.side);
  }

  return { criticalVisible, immediatePair, background };
}

/**
 * Builds the immediate priority URL list when a user selects/hovers a product or flips FRONT/BACK.
 */
export function buildSelectionPriorityTasks(
  products: readonly Product[],
  activeProductId: string,
  activeViewSide: GarmentViewSide
): QueuedImageTask[] {
  if (products.length === 0) return [];
  const foundIdx = products.findIndex((p) => p.id === activeProductId);
  const activeIdx = foundIdx >= 0 ? foundIdx : 0;
  const activeProduct = products[activeIdx];
  const oppositeSide: GarmentViewSide = activeViewSide === 'front' ? 'back' : 'front';

  const seen = new Set<string>();
  const tasks: QueuedImageTask[] = [];
  const push = (url: string | undefined, priority: ImageFetchPriority) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    tasks.push({ url, priority });
  };

  push(activeProduct.wardrobeImages?.[activeViewSide], 'high');
  push(activeProduct.wardrobeImages?.[oppositeSide], 'high');
  push(activeProduct.wardrobeImages?.side, 'auto');

  const leftIdx = stepGarmentIndex(activeIdx, -1, products.length);
  const rightIdx = stepGarmentIndex(activeIdx, 1, products.length);
  for (const idx of [rightIdx, leftIdx]) {
    if (idx === activeIdx) continue;
    push(products[idx].wardrobeImages?.front, 'auto');
    push(products[idx].wardrobeImages?.back, 'auto');
  }

  return tasks;
}

/**
 * Returns true once every URL has reached a terminal state ('ready' or 'error').
 */
export function areUrlsSettled(
  urls: readonly string[],
  states: Readonly<Record<string, ImageLoadEntry>>
): boolean {
  if (urls.length === 0) return true;
  return urls.every((url) => {
    const status = states[url]?.status;
    return status === 'ready' || status === 'error';
  });
}

/**
 * Pure helper to merge/promote tasks into a queue with deduplication and priority ordering.
 */
export function mergePriorityQueue(
  queue: readonly QueuedImageTask[],
  incoming: readonly QueuedImageTask[],
  completedOrInFlight: ReadonlySet<string>
): QueuedImageTask[] {
  const byUrl = new Map<string, QueuedImageTask>();
  for (const task of queue) {
    if (!completedOrInFlight.has(task.url)) {
      byUrl.set(task.url, { ...task });
    }
  }
  for (const task of incoming) {
    if (completedOrInFlight.has(task.url)) continue;
    const existing = byUrl.get(task.url);
    if (!existing || PRIORITY_RANK[task.priority] < PRIORITY_RANK[existing.priority]) {
      byUrl.set(task.url, { ...task });
    }
  }

  const high: QueuedImageTask[] = [];
  const auto: QueuedImageTask[] = [];
  const low: QueuedImageTask[] = [];

  // Put newly promoted incoming tasks ahead of older tasks of the same priority
  const incomingOrder = new Set(incoming.map((t) => t.url));
  const ordered: QueuedImageTask[] = [];
  for (const task of incoming) {
    const resolved = byUrl.get(task.url);
    if (resolved) {
      ordered.push(resolved);
      byUrl.delete(task.url);
    }
  }
  for (const remaining of byUrl.values()) {
    if (!incomingOrder.has(remaining.url)) {
      ordered.push(remaining);
    }
  }

  for (const task of ordered) {
    if (task.priority === 'high') high.push(task);
    else if (task.priority === 'auto') auto.push(task);
    else low.push(task);
  }

  return [...high, ...auto, ...low];
}

function getOrCreateEntry(url: string): ImageLoadEntry {
  let entry = entryCache.get(url);
  if (!entry) {
    entry = { url, status: 'idle', width: 0, height: 0, errorCount: 0 };
    entryCache.set(url, entry);
  }
  return entry;
}

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeImageCache(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getImageEntrySnapshot(url: string): ImageLoadEntry {
  return entryCache.get(url) ?? { url, status: 'idle', width: 0, height: 0, errorCount: 0 };
}

export function getImageSnapshotMap(urls: readonly string[]): Record<string, ImageLoadEntry> {
  const snapshot: Record<string, ImageLoadEntry> = {};
  for (const url of urls) {
    snapshot[url] = getImageEntrySnapshot(url);
  }
  return snapshot;
}

function loadAndDecodeImage(
  url: string,
  priority: ImageFetchPriority
): Promise<ImageLoadEntry> {
  const cached = entryCache.get(url);
  if (cached && cached.status === 'ready') {
    return Promise.resolve(cached);
  }

  const inFlight = inFlightPromises.get(url);
  if (inFlight) {
    return inFlight;
  }

  if (typeof Image === 'undefined') {
    return Promise.resolve(getOrCreateEntry(url));
  }

  const entry: ImageLoadEntry = {
    url,
    status: 'loading',
    width: cached?.width ?? 0,
    height: cached?.height ?? 0,
    errorCount: cached?.errorCount ?? 0,
  };
  entryCache.set(url, entry);
  emitChange();

  const promise = new Promise<ImageLoadEntry>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: ImageFetchPriority }).fetchPriority =
        priority;
    }

    let settled = false;

    const finishReady = () => {
      if (settled) return;
      settled = true;
      const readyEntry: ImageLoadEntry = {
        url,
        status: 'ready',
        width: img.naturalWidth,
        height: img.naturalHeight,
        errorCount: entry.errorCount,
      };
      entryCache.set(url, readyEntry);
      retainedImages.set(url, img);
      inFlightPromises.delete(url);
      emitChange();
      resolve(readyEntry);
    };

    const finishError = () => {
      if (settled) return;
      settled = true;
      img.onload = null;
      img.onerror = null;
      const failedEntry: ImageLoadEntry = {
        url,
        status: 'error',
        width: entry.width,
        height: entry.height,
        errorCount: entry.errorCount + 1,
      };
      entryCache.set(url, failedEntry);
      inFlightPromises.delete(url);
      emitChange();
      resolve(failedEntry);
    };

    const decodeAfterLoad = () => {
      img.onload = null;
      img.onerror = null;
      if (typeof img.decode === 'function') {
        img.decode().then(finishReady, () => {
          // Some browsers reject decode() even when the bitmap is fully downloaded.
          if (img.complete && img.naturalWidth > 0) {
            finishReady();
          } else {
            finishError();
          }
        });
      } else if (img.complete && img.naturalWidth > 0) {
        finishReady();
      } else {
        finishError();
      }
    };

    img.onload = decodeAfterLoad;
    img.onerror = finishError;
    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      decodeAfterLoad();
    }
  });

  inFlightPromises.set(url, promise);
  return promise;
}

function getDesiredConcurrency(): number {
  const next = pendingQueue[0];
  if (next && next.priority === 'high') {
    return CRITICAL_CONCURRENCY;
  }
  return BACKGROUND_CONCURRENCY;
}

function pumpQueue(): void {
  while (pendingQueue.length > 0 && activeWorkers < getDesiredConcurrency()) {
    const task = pendingQueue.shift();
    if (!task) break;
    queuedUrlSet.delete(task.url);

    const existing = entryCache.get(task.url);
    if (existing?.status === 'ready' || inFlightPromises.has(task.url)) {
      continue;
    }

    activeWorkers += 1;
    loadAndDecodeImage(task.url, task.priority).finally(() => {
      activeWorkers = Math.max(0, activeWorkers - 1);
      pumpQueue();
    });
  }
}

export function enqueueImageTasks(
  tasks: readonly QueuedImageTask[],
  options?: { retryErrors?: boolean }
): void {
  if (typeof Image === 'undefined' || tasks.length === 0) return;

  const skip = new Set<string>();
  for (const [url, entry] of entryCache.entries()) {
    if (entry.status === 'ready') {
      skip.add(url);
    } else if (entry.status === 'error' && !options?.retryErrors) {
      skip.add(url);
    }
  }
  for (const url of inFlightPromises.keys()) {
    skip.add(url);
  }

  const merged = mergePriorityQueue(pendingQueue, tasks, skip);
  pendingQueue.length = 0;
  queuedUrlSet.clear();
  for (const task of merged) {
    pendingQueue.push(task);
    queuedUrlSet.add(task.url);
  }

  pumpQueue();
}

export function startWardrobePreload(
  products: readonly Product[],
  activeProductId: string,
  activeViewSide: GarmentViewSide = 'front'
): WardrobePreloadPlan {
  const plan = buildWardrobePreloadPlan(products, activeProductId, activeViewSide);
  const allTasks: QueuedImageTask[] = [
    ...plan.criticalVisible.map((url) => ({ url, priority: 'high' as const })),
    ...plan.immediatePair.map((url) => ({ url, priority: 'auto' as const })),
    ...plan.background.map((url) => ({ url, priority: 'low' as const })),
  ];
  enqueueImageTasks(allTasks);
  return plan;
}

export function prioritizeWardrobeSelection(
  products: readonly Product[],
  activeProductId: string,
  activeViewSide: GarmentViewSide
): void {
  const tasks = buildSelectionPriorityTasks(products, activeProductId, activeViewSide);
  enqueueImageTasks(tasks, { retryErrors: false });
}
