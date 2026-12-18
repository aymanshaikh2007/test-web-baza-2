import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WardrobeSelectionState,
  computeRailPositions,
  resolveActiveProduct,
  selectProductById,
  shouldTriggerHoverSelect,
  stepGarmentIndex,
  stepPendulum,
  stepSelectedProduct,
  toggleSelectedViewSide,
} from './wardrobe';
import { ALL_PRODUCTS } from '../data/products';

test('computeRailPositions parts neighbors cleanly around active garment', () => {
  const res = computeRailPositions({
    containerWidth: 680,
    garmentCount: 7,
    frontWidth: 160,
    sideWidth: 68,
    activeIndex: 3,
  });

  assert.equal(res.items.length, 7);
  assert.equal(res.items[3].isFront, true);
  assert.equal(res.items[3].zIndex, 40);
  // Neighbor clearance around active item must exceed passive pitch
  const leftGap = res.items[3].centerX - res.items[2].centerX;
  const rightGap = res.items[4].centerX - res.items[3].centerX;
  assert.ok(leftGap > res.pitch);
  assert.ok(rightGap > res.pitch);
});

test('stepGarmentIndex wraps cleanly in both directions', () => {
  assert.equal(stepGarmentIndex(0, -1, 7), 6);
  assert.equal(stepGarmentIndex(6, 1, 7), 0);
  assert.equal(stepGarmentIndex(2, 1, 7), 3);
});

test('stepPendulum swings back toward zero and clamps max angle', () => {
  const afterImpulse = stepPendulum({ angle: 0, velocity: 120 }, 0.016);
  assert.ok(afterImpulse.angle > 0 && afterImpulse.angle <= 7);

  const settled = stepPendulum({ angle: 0.005, velocity: 0.01 }, 0.016);
  assert.equal(settled.angle, 0);
  assert.equal(settled.velocity, 0);
});

test('Scenario A & C: horizontal step synchronizes activeProductId, index, and resets BACK to FRONT', () => {
  let state: WardrobeSelectionState = {
    activeProductId: ALL_PRODUCTS[0].id,
    viewSide: 'front',
  };

  // Switch to BACK on product 0
  state = toggleSelectedViewSide(state, 'back');
  assert.equal(state.viewSide, 'back');
  assert.equal(state.activeProductId, ALL_PRODUCTS[0].id);

  // Slide horizontally to product 1 — must update productId AND reset viewSide to front
  const stepped = stepSelectedProduct(ALL_PRODUCTS, state, 1);
  assert.equal(stepped.nextIndex, 1);
  assert.equal(stepped.state.activeProductId, ALL_PRODUCTS[1].id);
  assert.equal(stepped.state.viewSide, 'front');

  const resolved = resolveActiveProduct(ALL_PRODUCTS, stepped.state.activeProductId);
  assert.equal(resolved.product.id, ALL_PRODUCTS[1].id);
  assert.equal(resolved.index, 1);

  const rail = computeRailPositions({
    containerWidth: 1200,
    garmentCount: ALL_PRODUCTS.length,
    frontWidth: 302,
    sideWidth: 126,
    activeIndex: resolved.index,
  });
  assert.equal(rail.items[resolved.index].isFront, true);
  assert.equal(rail.items.filter((i) => i.isFront).length, 1);
});

test('Scenario B & D: clicking FRONT/BACK preserves active product and direct productId selection resets to front', () => {
  let state: WardrobeSelectionState = {
    activeProductId: ALL_PRODUCTS[2].id,
    viewSide: 'front',
  };

  state = toggleSelectedViewSide(state, 'back');
  assert.equal(state.activeProductId, ALL_PRODUCTS[2].id);
  assert.equal(state.viewSide, 'back');

  const greyTrouser = ALL_PRODUCTS.find((p) => p.slug === 'the-grey-trouser');
  assert.ok(greyTrouser);

  state = selectProductById(ALL_PRODUCTS, state, greyTrouser.id);
  assert.equal(state.activeProductId, greyTrouser.id);
  assert.equal(state.viewSide, 'front');

  const resolved = resolveActiveProduct(ALL_PRODUCTS, state.activeProductId);
  assert.equal(resolved.product.slug, 'the-grey-trouser');
});

test('Scenario E: rapid repeated stepping across entire wardrobe stays synchronized without drift', () => {
  let state: WardrobeSelectionState = {
    activeProductId: ALL_PRODUCTS[0].id,
    viewSide: 'front',
  };

  for (let i = 0; i < ALL_PRODUCTS.length; i++) {
    state = toggleSelectedViewSide(state, 'back');
    state = stepSelectedProduct(ALL_PRODUCTS, state, 1).state;
    const expected = ALL_PRODUCTS[(i + 1) % ALL_PRODUCTS.length];
    const resolved = resolveActiveProduct(ALL_PRODUCTS, state.activeProductId);
    assert.equal(resolved.product.id, expected.id);
    assert.equal(state.viewSide, 'front');
  }

  // After a full wrap-around cycle, active product is back at product 0
  assert.equal(state.activeProductId, ALL_PRODUCTS[0].id);

  // Reverse rapid stepping also stays aligned
  for (let j = 0; j < 3; j++) {
    state = stepSelectedProduct(ALL_PRODUCTS, state, -1).state;
  }
  const expectedReverse = ALL_PRODUCTS[ALL_PRODUCTS.length - 3];
  assert.equal(resolveActiveProduct(ALL_PRODUCTS, state.activeProductId).product.id, expectedReverse.id);
});

test('shouldTriggerHoverSelect allows desktop hover sweeps while blocking touch, drag, and stationary-cursor animation shifts', () => {
  // Desktop hover on idle rail succeeds
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'mouse',
      isDragging: false,
      nowMs: 1000,
      suppressUntilMs: 0,
      pointerX: 200,
      pointerY: 300,
      anchor: null,
    }),
    true
  );

  // Touch pointer never triggers hover selection
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'touch',
      isDragging: false,
      nowMs: 1000,
      suppressUntilMs: 0,
      pointerX: 200,
      pointerY: 300,
      anchor: null,
    }),
    false
  );

  // Active rail drag never triggers hover selection
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'mouse',
      isDragging: true,
      nowMs: 1000,
      suppressUntilMs: 0,
      pointerX: 400,
      pointerY: 300,
      anchor: { x: 200, y: 300 },
    }),
    false
  );

  // Stationary cursor during 540ms slide animation is suppressed
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'mouse',
      isDragging: false,
      nowMs: 1200,
      suppressUntilMs: 1540,
      pointerX: 204,
      pointerY: 302,
      anchor: { x: 200, y: 300 },
    }),
    false
  );

  // Deliberate cursor sweep (>= 12px) to another garment succeeds even during transition
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'mouse',
      isDragging: false,
      nowMs: 1200,
      suppressUntilMs: 1540,
      pointerX: 250,
      pointerY: 300,
      anchor: { x: 200, y: 300 },
    }),
    true
  );

  // After transition settles, even stationary pointerenter succeeds
  assert.equal(
    shouldTriggerHoverSelect({
      pointerType: 'mouse',
      isDragging: false,
      nowMs: 1600,
      suppressUntilMs: 1540,
      pointerX: 200,
      pointerY: 300,
      anchor: { x: 200, y: 300 },
    }),
    true
  );
});

test('Hover restore 6-step sequence: A FRONT -> B FRONT -> B BACK -> C FRONT -> slide -> repeat', () => {
  const [prodA, prodB, prodC, prodD] = ALL_PRODUCTS;
  let state: WardrobeSelectionState = {
    activeProductId: prodD.id,
    viewSide: 'back',
  };

  for (let round = 0; round < 3; round++) {
    // 1. Hover over Product A -> FRONT appears
    state = selectProductById(ALL_PRODUCTS, state, prodA.id);
    assert.equal(state.activeProductId, prodA.id);
    assert.equal(state.viewSide, 'front');

    // 2. Hover over Product B -> Product B FRONT appears
    state = selectProductById(ALL_PRODUCTS, state, prodB.id);
    assert.equal(state.activeProductId, prodB.id);
    assert.equal(state.viewSide, 'front');

    // 3. Switch Product B to BACK -> BACK appears
    state = toggleSelectedViewSide(state, 'back');
    assert.equal(state.activeProductId, prodB.id);
    assert.equal(state.viewSide, 'back');

    // 4. Hover over Product C -> Product C FRONT appears (no stale BACK)
    state = selectProductById(ALL_PRODUCTS, state, prodC.id);
    assert.equal(state.activeProductId, prodC.id);
    assert.equal(state.viewSide, 'front');

    // 5. Slide horizontally to next product -> Product D becomes active on FRONT
    const stepped = stepSelectedProduct(ALL_PRODUCTS, state, 1);
    state = stepped.state;
    assert.equal(state.activeProductId, prodD.id);
    assert.equal(state.viewSide, 'front');

    // Toggle BACK before next cycle to stress stale BACK clearing
    state = toggleSelectedViewSide(state, 'back');
    assert.equal(state.viewSide, 'back');
  }
});
