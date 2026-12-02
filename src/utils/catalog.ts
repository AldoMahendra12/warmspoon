import type { MoodFilter, PlateVariant, ProductItem } from '../config';

export type SortOrder = 'default' | 'price-asc' | 'price-desc';

export interface BagItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  kind: 'product' | 'bundle';
  slug: string;
  recipes: number;
  plateVariant: PlateVariant;
  coverSrc?: string;
}

/**
 * Filter products by mood and sort stably.
 * "All" shows every product; "default" ("Our picks") preserves original array order.
 */
export function filterAndSortProducts(
  products: ProductItem[],
  activeMood: MoodFilter | string,
  sortOrder: SortOrder
): ProductItem[] {
  const filtered =
    activeMood === 'All'
      ? products.slice()
      : products.filter((item) => item.mood === activeMood);

  if (sortOrder === 'default') {
    return filtered;
  }

  return filtered
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const diff =
        sortOrder === 'price-asc'
          ? a.item.price - b.item.price
          : b.item.price - a.item.price;
      return diff !== 0 ? diff : a.index - b.index;
    })
    .map((entry) => entry.item);
}

/**
 * Find a product by its URL slug, or return null if unknown.
 */
export function findProductBySlug(
  products: ProductItem[],
  slug: string | undefined
): ProductItem | null {
  if (!slug) return null;
  return products.find((item) => item.slug === slug) ?? null;
}

/**
 * Return the first `count` products that are not `currentSlug`, in default order.
 */
export function getRelatedProducts(
  products: ProductItem[],
  currentSlug: string,
  count = 3
): ProductItem[] {
  return products.filter((item) => item.slug !== currentSlug).slice(0, count);
}

/**
 * Validate free-cookbook email form and hidden honeypot.
 */
export function validateFreeBookSubmission(
  email: string,
  honeypot: string
): { ok: true; normalizedEmail: string } | { ok: false; error: string } {
  if (honeypot.trim().length > 0) {
    return { ok: false, error: 'Unable to submit right now. Please try again.' };
  }

  const trimmed = email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmed || trimmed.length > 254 || !emailPattern.test(trimmed)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  return { ok: true, normalizedEmail: trimmed };
}

/**
 * Verify that a fetched cookbook PDF response is valid before triggering download.
 */
export function verifyPdfResponse(
  ok: boolean,
  status: number,
  contentType: string | null,
  blobSize: number
): { ok: true } | { ok: false; reason: string } {
  if (!ok) {
    return { ok: false, reason: `status ${status}` };
  }
  const ct = (contentType ?? '').toLowerCase();
  if (!ct.includes('application/pdf')) {
    return { ok: false, reason: `content-type ${contentType || 'missing'}` };
  }
  if (blobSize <= 10_000) {
    return { ok: false, reason: `size ${blobSize}` };
  }
  return { ok: true };
}

export function addToBag(items: BagItem[], nextItem: Omit<BagItem, 'quantity'>): BagItem[] {
  const existing = items.find((item) => item.id === nextItem.id);
  if (existing) {
    return items.map((item) =>
      item.id === nextItem.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...items, { ...nextItem, quantity: 1 }];
}

/**
 * Digital cookbooks are single-copy items; returns whether it was newly added.
 */
export function addUniqueToBag(
  items: BagItem[],
  nextItem: Omit<BagItem, 'quantity'>
): { items: BagItem[]; added: boolean } {
  if (items.some((item) => item.id === nextItem.id)) {
    return { items, added: false };
  }
  return { items: [...items, { ...nextItem, quantity: 1 }], added: true };
}

export function updateBagQuantity(items: BagItem[], id: string, delta: number): BagItem[] {
  return items
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromBag(items: BagItem[], id: string): BagItem[] {
  return items.filter((item) => item.id !== id);
}

export function countBagItems(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateBagSubtotal(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
