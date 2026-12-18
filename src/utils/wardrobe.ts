export interface RailLayoutInput {
  containerWidth: number;
  garmentCount: number;
  frontWidth: number;
  sideWidth: number;
  activeIndex: number;
}

export interface RailItemPosition {
  centerX: number;
  zIndex: number;
  isFront: boolean;
}

export interface PendulumState {
  angle: number;
  velocity: number;
}

export const PENDULUM_K = 38;
export const PENDULUM_DAMPING = 2.1;
export const PENDULUM_MAX_ANGLE = 7;

/**
 * Computes horizontal center X positions along a clothing rail.
 * Inactive garments hang compactly side-on; when one garment is active (hovered or selected),
 * adjacent garments slide apart smoothly to make room for its full front silhouette.
 */
export function computeRailPositions({
  containerWidth,
  garmentCount,
  frontWidth,
  sideWidth,
  activeIndex,
}: RailLayoutInput): {
  pitch: number;
  railLeft: number;
  railWidth: number;
  items: RailItemPosition[];
} {
  if (garmentCount <= 0) {
    return { pitch: 0, railLeft: 0, railWidth: 0, items: [] };
  }

  const edge = Math.max(20, containerWidth * 0.06);
  const availableRoom = Math.max(80, containerWidth - edge * 2 - frontWidth);
  const pitch =
    garmentCount > 1
      ? Math.max(24, Math.min(sideWidth * 0.96, availableRoom / (garmentCount - 1)))
      : 0;

  const span = (garmentCount - 1) * pitch;
  const startX = containerWidth / 2 - span / 2;

  const pad = Math.max(frontWidth * 0.52, sideWidth) + 18;
  const railLeft = Math.max(8, startX - pad);
  const railWidth = Math.min(containerWidth - 16, span + pad * 2);

  const items: RailItemPosition[] = [];
  for (let i = 0; i < garmentCount; i++) {
    let cx = startX + i * pitch;
    if (activeIndex >= 0 && i !== activeIndex) {
      const clearance = frontWidth * 0.5 + sideWidth * 0.45 - sideWidth * 0.1;
      const shift = Math.max(0, clearance - pitch);
      cx += Math.sign(i - activeIndex) * shift;
    }
    const zIndex =
      i === activeIndex
        ? 40
        : activeIndex < 0
        ? i + 1
        : 30 - Math.abs(i - activeIndex);

    items.push({
      centerX: cx,
      zIndex,
      isFront: i === activeIndex,
    });
  }

  return { pitch, railLeft, railWidth, items };
}

export function stepGarmentIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export type GarmentViewSide = 'front' | 'back';

export interface WardrobeSelectionState {
  activeProductId: string;
  viewSide: GarmentViewSide;
}

export interface IdentifiedProduct {
  id: string;
}

export function resolveActiveProduct<T extends IdentifiedProduct>(
  products: readonly T[],
  activeProductId: string
): { product: T; index: number } {
  const idx = products.findIndex((p) => p.id === activeProductId);
  const safeIndex = idx >= 0 ? idx : 0;
  return {
    product: products[safeIndex],
    index: safeIndex,
  };
}

export function selectProductById<T extends IdentifiedProduct>(
  products: readonly T[],
  current: WardrobeSelectionState,
  productId: string
): WardrobeSelectionState {
  const exists = products.some((p) => p.id === productId);
  if (!exists || current.activeProductId === productId) {
    return current;
  }
  return {
    activeProductId: productId,
    viewSide: 'front',
  };
}

export function stepSelectedProduct<T extends IdentifiedProduct>(
  products: readonly T[],
  current: WardrobeSelectionState,
  delta: number
): {
  state: WardrobeSelectionState;
  nextProduct: T | undefined;
  nextIndex: number;
  previousIndex: number;
} {
  if (products.length === 0) {
    return {
      state: current,
      nextProduct: undefined,
      nextIndex: 0,
      previousIndex: 0,
    };
  }
  const { index: previousIndex } = resolveActiveProduct(products, current.activeProductId);
  const nextIndex = stepGarmentIndex(previousIndex, delta, products.length);
  const nextProduct = products[nextIndex];
  return {
    state: {
      activeProductId: nextProduct.id,
      viewSide: 'front',
    },
    nextProduct,
    nextIndex,
    previousIndex,
  };
}

export function toggleSelectedViewSide(
  current: WardrobeSelectionState,
  side: GarmentViewSide
): WardrobeSelectionState {
  if (current.viewSide === side) return current;
  return {
    ...current,
    viewSide: side,
  };
}

export interface HoverGuardInput {
  pointerType: string;
  isDragging: boolean;
  nowMs: number;
  suppressUntilMs: number;
  pointerX: number;
  pointerY: number;
  anchor: { x: number; y: number } | null;
  moveThresholdPx?: number;
}

export function shouldTriggerHoverSelect({
  pointerType,
  isDragging,
  nowMs,
  suppressUntilMs,
  pointerX,
  pointerY,
  anchor,
  moveThresholdPx = 12,
}: HoverGuardInput): boolean {
  if (pointerType !== 'mouse' || isDragging) {
    return false;
  }
  if (nowMs < suppressUntilMs && anchor) {
    const movedDist = Math.hypot(pointerX - anchor.x, pointerY - anchor.y);
    if (movedDist < moveThresholdPx) {
      return false;
    }
  }
  return true;
}

export function stepPendulum(state: PendulumState, dtSeconds: number): PendulumState {
  const dt = Math.min(0.033, Math.max(0.001, dtSeconds));
  const acc = -PENDULUM_K * state.angle - PENDULUM_DAMPING * state.velocity;
  const nextVel = state.velocity + acc * dt;
  const nextAngle = Math.max(
    -PENDULUM_MAX_ANGLE,
    Math.min(PENDULUM_MAX_ANGLE, state.angle + nextVel * dt)
  );

  if (Math.abs(nextAngle) < 0.01 && Math.abs(nextVel) < 0.02) {
    return { angle: 0, velocity: 0 };
  }

  return { angle: nextAngle, velocity: nextVel };
}
