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
  verifyPdfResponse,
} from './catalog';

test('filterAndSortProducts returns all 7 products in default order with real WebP covers', () => {
  const result = filterAndSortProducts(SITE_CONFIG.products, 'All', 'default');
  assert.equal(result.length, 7);
  assert.equal(result[0].slug, 'twirl-and-spoon');
  assert.equal(result[0].title, 'Twirl & Spoon');
  assert.equal(result[6].slug, 'sweet-spoonfuls');
  assert.equal(result[6].title, 'Sweet Spoonfuls');

  const totalRecipes = result.reduce((sum, item) => sum + item.recipesCount, 0);
  assert.equal(totalRecipes, 165);

  for (const product of result) {
    assert.equal(product.recipes.length, product.recipesCount);
    assert.ok(product.cover);
    assert.equal(product.cover.width, 1080);
    assert.equal(product.cover.height, 1350);
    assert.equal(product.cover.src, `/covers/${product.slug}.webp`);
    assert.equal(product.cover.src720, `/covers/${product.slug}-720.webp`);
    assert.equal(product.cover.src360, `/covers/${product.slug}-360.webp`);
    assert.ok(product.accentColor.startsWith('#'));
  }
});

test('filterAndSortProducts filters by mood', () => {
  const cozy = filterAndSortProducts(SITE_CONFIG.products, 'Cozy', 'default');
  assert.deepEqual(
    cozy.map((p) => p.slug),
    ['twirl-and-spoon', 'steak-for-two']
  );

  const sweet = filterAndSortProducts(SITE_CONFIG.products, 'Sweet', 'default');
  assert.equal(sweet.length, 1);
  assert.equal(sweet[0].slug, 'sweet-spoonfuls');

  const fresh = filterAndSortProducts(SITE_CONFIG.products, 'Fresh', 'default');
  assert.equal(fresh.length, 1);
  assert.equal(fresh[0].slug, 'rolled-up');
});

test('filterAndSortProducts sorts stably low-to-high and high-to-low', () => {
  const asc = filterAndSortProducts(SITE_CONFIG.products, 'All', 'price-asc');
  assert.equal(asc[0].price, 9);
  assert.equal(asc[0].title, 'Blend & Bloom');
  const twelvesAsc = asc.filter((p) => p.price === 12).map((p) => p.title);
  assert.deepEqual(twelvesAsc, [
    'Twirl & Spoon',
    'Weeknight Warmers',
    'Rolled Up',
    'Sweet Spoonfuls',
  ]);

  const desc = filterAndSortProducts(SITE_CONFIG.products, 'All', 'price-desc');
  assert.equal(desc[0].price, 14);
  assert.equal(desc[0].title, 'Strong & Simple');
  assert.equal(desc[1].title, 'Steak for Two');
});

test('findProductBySlug and getRelatedProducts resolve products accurately', () => {
  const twirl = findProductBySlug(SITE_CONFIG.products, 'twirl-and-spoon');
  assert.ok(twirl);
  assert.equal(twirl.recipes.length, 24);
  assert.equal(twirl.bookTint, '#f4ecd8');

  const missing = findProductBySlug(SITE_CONFIG.products, 'unknown-book');
  assert.equal(missing, null);

  const related = getRelatedProducts(SITE_CONFIG.products, 'twirl-and-spoon', 3);
  assert.deepEqual(
    related.map((p) => p.slug),
    ['weeknight-warmers', 'strong-and-simple', 'steak-for-two']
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

test('freeBook and freeCookbook page use Pull Up a Chair (5 recipes) with WebP cover and PDF config', () => {
  const { freeBook, pages, subscribeEnabled } = SITE_CONFIG;
  assert.equal(subscribeEnabled, false);
  assert.equal(freeBook.pdf.href, '/downloads/pull-up-a-chair.pdf');
  assert.equal(freeBook.pdf.filename, 'Pull up a chair - Warmspoon.pdf');
  assert.equal(freeBook.cover.title, 'Pull Up a Chair');
  assert.equal(freeBook.cover.slug, 'pull-up-a-chair');
  assert.equal(freeBook.cover.recipesCount, 5);
  assert.equal(freeBook.cover.cover?.src, '/covers/pull-up-a-chair.webp');
  assert.equal(freeBook.cover.cover?.src720, '/covers/pull-up-a-chair-720.webp');
  assert.equal(freeBook.cover.cover?.src360, '/covers/pull-up-a-chair-360.webp');
  assert.equal(freeBook.cover.cover?.width, 1080);
  assert.equal(freeBook.cover.cover?.height, 1350);
  assert.equal(freeBook.recipes.length, 5);
  assert.equal(pages.freeCookbook.documentTitle, 'Pull Up a Chair');
  assert.equal(pages.freeCookbook.ogImage, '/covers/pull-up-a-chair.webp');
  assert.deepEqual(pages.freeCookbook.recipes, freeBook.recipes);
});

test('bag helpers add, enforce single-copy unique add, decrement, remove, and compute totals', () => {
  const sample = {
    id: 'product:twirl-and-spoon',
    title: 'Twirl & Spoon',
    price: 12,
    kind: 'product' as const,
    slug: 'twirl-and-spoon',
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

test('peekSection points to weeknight-warmers and only weeknight-warmers has visual sample pages', () => {
  assert.equal(SITE_CONFIG.peekSection.productSlug, 'weeknight-warmers');
  const ww = findProductBySlug(SITE_CONFIG.products, 'weeknight-warmers');
  assert.ok(ww?.sample);
  assert.equal(ww.sample.recipeTitle, 'Sheet-Pan Sausage & Peppers');
  assert.equal(ww.sample.pages.length, 3);
  assert.deepEqual(
    ww.sample.pages.map((p) => p.tab),
    ['Ingredients', 'Steps 1–3', 'Steps 4–6']
  );

  for (const product of SITE_CONFIG.products) {
    if (product.slug !== 'weeknight-warmers') {
      assert.equal(product.sample, undefined);
    }
    assert.ok(product.legacySample.steps.length === 3);
  }
});

test('verifyPdfResponse rejects bad status, non-pdf content-type, and small blobs, and accepts valid PDFs', () => {
  assert.deepEqual(verifyPdfResponse(false, 404, 'application/pdf', 500_000), {
    ok: false,
    reason: 'status 404',
  });
  assert.deepEqual(verifyPdfResponse(true, 200, 'text/html; charset=utf-8', 500_000), {
    ok: false,
    reason: 'content-type text/html; charset=utf-8',
  });
  assert.deepEqual(verifyPdfResponse(true, 200, 'application/pdf', 9_999), {
    ok: false,
    reason: 'size 9999',
  });
  assert.deepEqual(verifyPdfResponse(true, 200, 'application/pdf', 2_181_285), {
    ok: true,
  });
});
