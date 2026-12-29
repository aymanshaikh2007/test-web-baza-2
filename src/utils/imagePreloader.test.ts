import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PRODUCTS } from '../data/products';
import {
  areUrlsSettled,
  buildSelectionPriorityTasks,
  buildWardrobePreloadPlan,
  collectAllWardrobeUrls,
  mergePriorityQueue,
} from './imagePreloader';

test('buildWardrobePreloadPlan prioritizes active front + resting sides first with zero duplicates', () => {
  const plan = buildWardrobePreloadPlan(ALL_PRODUCTS, ALL_PRODUCTS[0].id, 'front');
  const allExpected = collectAllWardrobeUrls(ALL_PRODUCTS);

  assert.equal(allExpected.length, ALL_PRODUCTS.length * 3);
  // Active front + remaining resting side images = ALL_PRODUCTS.length critical visible images
  assert.equal(plan.criticalVisible.length, ALL_PRODUCTS.length);
  assert.equal(plan.criticalVisible[0], ALL_PRODUCTS[0].wardrobeImages?.front);

  for (let i = 1; i < ALL_PRODUCTS.length; i++) {
    assert.ok(
      plan.criticalVisible.includes(ALL_PRODUCTS[i].wardrobeImages?.side ?? ''),
      `Expected resting side for ${ALL_PRODUCTS[i].id} in criticalVisible`
    );
  }

  // Opposite face (back) of active garment should lead immediatePair
  assert.equal(plan.immediatePair[0], ALL_PRODUCTS[0].wardrobeImages?.back);

  const combined = [...plan.criticalVisible, ...plan.immediatePair, ...plan.background];
  assert.equal(combined.length, allExpected.length);
  assert.equal(new Set(combined).size, allExpected.length);
});

test('buildWardrobePreloadPlan supports back view side and neighbor wrap-around', () => {
  const lastProduct = ALL_PRODUCTS[ALL_PRODUCTS.length - 1];
  const plan = buildWardrobePreloadPlan(ALL_PRODUCTS, lastProduct.id, 'back');

  assert.equal(plan.criticalVisible[0], lastProduct.wardrobeImages?.back);
  assert.equal(plan.immediatePair[0], lastProduct.wardrobeImages?.front);
  // Wrap-around right neighbor (index 0) front should be warmed in immediatePair
  assert.ok(plan.immediatePair.includes(ALL_PRODUCTS[0].wardrobeImages?.front ?? ''));
});

test('buildSelectionPriorityTasks promotes active product front/back ahead of neighbors', () => {
  const target = ALL_PRODUCTS[2];
  const tasks = buildSelectionPriorityTasks(ALL_PRODUCTS, target.id, 'front');

  assert.equal(tasks[0].url, target.wardrobeImages?.front);
  assert.equal(tasks[0].priority, 'high');
  assert.equal(tasks[1].url, target.wardrobeImages?.back);
  assert.equal(tasks[1].priority, 'high');
  assert.ok(tasks.some((t) => t.url === ALL_PRODUCTS[3].wardrobeImages?.front));
  assert.ok(tasks.some((t) => t.url === ALL_PRODUCTS[1].wardrobeImages?.front));
});

test('mergePriorityQueue deduplicates, skips ready/in-flight URLs, and promotes urgent tasks', () => {
  const initialQueue = [
    { url: '/a.png', priority: 'low' as const },
    { url: '/b.png', priority: 'auto' as const },
    { url: '/c.png', priority: 'low' as const },
  ];
  const incoming = [
    { url: '/c.png', priority: 'high' as const },
    { url: '/b.png', priority: 'high' as const },
  ];
  const skip = new Set(['/b.png']);

  const merged = mergePriorityQueue(initialQueue, incoming, skip);
  assert.deepEqual(merged, [
    { url: '/c.png', priority: 'high' },
    { url: '/a.png', priority: 'low' },
  ]);
});

test('areUrlsSettled returns true only when every URL is ready or error', () => {
  const urls = ['/1.png', '/2.png'];
  assert.equal(
    areUrlsSettled(urls, {
      '/1.png': { url: '/1.png', status: 'ready', width: 100, height: 200, errorCount: 0 },
      '/2.png': { url: '/2.png', status: 'loading', width: 0, height: 0, errorCount: 0 },
    }),
    false
  );
  assert.equal(
    areUrlsSettled(urls, {
      '/1.png': { url: '/1.png', status: 'ready', width: 100, height: 200, errorCount: 0 },
      '/2.png': { url: '/2.png', status: 'error', width: 0, height: 0, errorCount: 1 },
    }),
    true
  );
});
