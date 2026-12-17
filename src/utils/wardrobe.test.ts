import test from 'node:test';
import assert from 'node:assert/strict';
import { computeRailPositions, stepGarmentIndex, stepPendulum } from './wardrobe';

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
