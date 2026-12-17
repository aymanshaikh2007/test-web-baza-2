import { Product } from '../data/products';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  subtitle: string;
  colourName: string;
  colourHex: string;
  category: 'shirt' | 'trouser';
  size: string;
  quantity: number;
  priceInr: number | null;
  pairGroupId?: string;
}

export interface CartSummary {
  totalItems: number;
  hasConfirmedPricing: boolean;
  hasPendingPricing: boolean;
  confirmedSubtotalInr: number;
}

export function formatProductPrice(priceInr: number | null, fallbackLabel = 'Price Pending Confirmation'): string {
  if (priceInr === null || Number.isNaN(priceInr)) {
    return fallbackLabel;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(priceInr);
}

export function buildCartItemKey(productId: string, size: string, pairGroupId?: string): string {
  return pairGroupId ? `${productId}::${size}::${pairGroupId}` : `${productId}::${size}`;
}

export function addOrIncrementCartItem(
  items: CartItem[],
  product: Product,
  size: string,
  quantity = 1,
  pairGroupId?: string
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const key = buildCartItemKey(product.id, size, pairGroupId);
  const existingIndex = items.findIndex((item) => item.key === key);

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      colourName: product.colourName,
      colourHex: product.colourHex,
      category: product.category,
      size,
      quantity: safeQty,
      priceInr: product.priceInr,
      pairGroupId,
    },
  ];
}

export function addPairToCart(
  items: CartItem[],
  shirt: Product,
  shirtSize: string,
  trouser: Product,
  trouserSize: string,
  quantity = 1,
  pairId = `pair-${shirt.slug}-${shirtSize}-${trouserSize}`
): CartItem[] {
  const withShirt = addOrIncrementCartItem(items, shirt, shirtSize, quantity, pairId);
  return addOrIncrementCartItem(withShirt, trouser, trouserSize, quantity, pairId);
}

export function updateCartItemQuantity(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function summarizeCart(items: CartItem[]): CartSummary {
  let totalItems = 0;
  let hasConfirmedPricing = false;
  let hasPendingPricing = false;
  let confirmedSubtotalInr = 0;

  for (const item of items) {
    totalItems += item.quantity;
    if (item.priceInr === null) {
      hasPendingPricing = true;
    } else {
      hasConfirmedPricing = true;
      confirmedSubtotalInr += item.priceInr * item.quantity;
    }
  }

  return {
    totalItems,
    hasConfirmedPricing,
    hasPendingPricing,
    confirmedSubtotalInr,
  };
}

export function searchCatalogue(products: Product[], query: string): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return products;

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.subtitle,
      product.colourName,
      product.category,
      product.shortDescription,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function validateEmailAddress(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
