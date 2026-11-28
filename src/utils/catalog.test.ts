import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../config';
import {
  addToBag,
  addUniqueToBag,
  calculateBagSubtotal,
  countBagItems,
  filterAndSortProducts,
  findProductBySlug,
  getRelatedProducts,
  removeFromBag,
  updateBagQuantity,
  validateFreeBookSubmission,
} from './catalog';

test('filterAndSortProducts returns all 7 products in default order', () => {
  const result = filterAndSortProducts(SITE_CONFIG.products, 'All', 'default');
  assert.equal(result.length, 7);
  assert.equal(result[0].title, 'Noodle Nights');
  assert.equal(result[6].title, 'Sugar & Spoon');
  const totalRecipes = result.reduce((sum, item) => sum + item.recipesCount, 0);
  assert.equal(totalRecipes, 165);
});

test('filterAndSortProducts filters by mood', () => {
  const cozy = filterAndSortProducts(SITE_CONFIG.products, 'Cozy', 'default');
  assert.deepEqual(
    cozy.map((p) => p.slug),
    ['noodle-nights', 'fire-and-butter']
  );

  const sweet = filterAndSortProducts(SITE_CONFIG.products, 'Sweet', 'default');
  assert.equal(sweet.length, 1);
  assert.equal(sweet[0].slug, 'sugar-and-spoon');

  const fresh = filterAndSortProducts(SITE_CONFIG.products, 'Fresh', 'default');
  assert.equal(fresh.length, 1);
  assert.equal(fresh[0].slug, 'rice-rolled-bowled');
});

test('filterAndSortProducts sorts stably low-to-high and high-to-low', () => {
  const asc = filterAndSortProducts(SITE_CONFIG.products, 'All', 'price-asc');
  assert.equal(asc[0].price, 9);
  assert.equal(asc[0].title, 'Blend Hour');
  const twelvesAsc = asc.filter((p) => p.price === 12).map((p) => p.title);
  assert.deepEqual(twelvesAsc, [
    'Noodle Nights',
    'Forty-Minute Suppers',
    'Rice, Rolled & Bowled',
    'Sugar & Spoon',
  ]);

  const desc = filterAndSortProducts(SITE_CONFIG.products, 'All', 'price-desc');
  assert.equal(desc[0].price, 14);
  assert.equal(desc[0].title, 'Full & Fueled');
  assert.equal(desc[1].title, 'Fire & Butter');
});

test('findProductBySlug and getRelatedProducts resolve products accurately', () => {
  const noodles = findProductBySlug(SITE_CONFIG.products, 'noodle-nights');
  assert.ok(noodles);
  assert.equal(noodles.recipes.length, 24);
  assert.equal(noodles.bookTint, '#f4ecd8');

  const missing = findProductBySlug(SITE_CONFIG.products, 'unknown-book');
  assert.equal(missing, null);

  const related = getRelatedProducts(SITE_CONFIG.products, 'noodle-nights', 3);
  assert.deepEqual(
    related.map((p) => p.slug),
    ['forty-minute-suppers', 'full-and-fueled', 'fire-and-butter']
  );
});

test('validateFreeBookSubmission rejects empty, invalid, and honeypot inputs', () => {
  assert.equal(validateFreeBookSubmission('', '').ok, false);
  assert.equal(validateFreeBookSubmission('not-an-email', '').ok, false);
  assert.equal(validateFreeBookSubmission('chef@example.com', 'http://spam.test').ok, false);

  const ok = validateFreeBookSubmission('  chef@example.com ', '');
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.normalizedEmail, 'chef@example.com');
  }
});

test('bag helpers add, enforce single-copy unique add, decrement, remove, and compute totals', () => {
  const sample = {
    id: 'product:noodle-nights',
    title: 'Noodle Nights',
    price: 12,
    kind: 'product' as const,
    slug: 'noodle-nights',
    recipes: 24,
    plateVariant: 'noodles' as const,
  };

  const first = addUniqueToBag([], sample);
  assert.equal(first.added, true);
  assert.equal(first.items.length, 1);

  const duplicate = addUniqueToBag(first.items, sample);
  assert.equal(duplicate.added, false);
  assert.equal(duplicate.items.length, 1);

  let bag = addToBag([], sample);
  bag = addToBag(bag, sample);
  assert.equal(countBagItems(bag), 2);
  assert.equal(calculateBagSubtotal(bag), 24);

  bag = updateBagQuantity(bag, sample.id, -1);
  assert.equal(countBagItems(bag), 1);
  assert.equal(calculateBagSubtotal(bag), 12);

  bag = removeFromBag(bag, sample.id);
  assert.equal(countBagItems(bag), 0);
  assert.equal(calculateBagSubtotal(bag), 0);
});
