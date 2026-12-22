import assert from 'node:assert/strict';
import test from 'node:test';
import { DODO_CATALOG, resolveSiteUrl, validateAndBuildCart } from './dodoProducts.js';

const testCatalog = Object.freeze({
  'product:twirl-and-spoon': {
    title: 'Twirl & Spoon',
    kind: 'product',
    dodoProductId: 'pdt_twirl',
  },
  'product:weeknight-warmers': {
    title: 'Weeknight Warmers',
    kind: 'product',
    dodoProductId: 'pdt_weeknight',
  },
  'product:sweet-spoonfuls': {
    title: 'Sweet Spoonfuls',
    kind: 'product',
    dodoProductId: 'pdt_sweet',
  },
  'bundle:the-weeknight-trio': {
    title: 'The Weeknight Trio',
    kind: 'bundle',
    includes: ['product:twirl-and-spoon', 'product:weeknight-warmers'],
    dodoProductId: 'pdt_trio',
  },
  'bundle:the-whole-shelf': {
    title: 'The Whole Shelf',
    kind: 'bundle',
    includes: [
      'product:twirl-and-spoon',
      'product:weeknight-warmers',
      'product:sweet-spoonfuls',
    ],
    dodoProductId: 'pdt_whole',
  },
  'product:unconfigured': {
    title: 'Unconfigured Book',
    kind: 'product',
    dodoProductId: '',
  },
});

test('rejects empty or non-array items', () => {
  assert.equal(validateAndBuildCart([], testCatalog).status, 400);
  assert.equal(validateAndBuildCart(null, testCatalog).status, 400);
  assert.equal(validateAndBuildCart('product:twirl-and-spoon', testCatalog).status, 400);
});

test('rejects unknown product IDs', () => {
  const result = validateAndBuildCart([{ id: 'product:does-not-exist' }], testCatalog);
  assert.equal(result.ok, false);
  assert.equal(result.status, 400);
});

test('deduplicates repeated IDs, ignores client price/quantity, and locks quantity to 1', () => {
  const result = validateAndBuildCart(
    [
      { id: 'product:twirl-and-spoon', price: 0.01, quantity: 9 },
      { id: 'product:twirl-and-spoon', price: 1, quantity: 3 },
      { id: 'product:sweet-spoonfuls', price: 0, quantity: 5 },
    ],
    testCatalog,
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.productCart, [
    { product_id: 'pdt_twirl', quantity: 1 },
    { product_id: 'pdt_sweet', quantity: 1 },
  ]);
  assert.deepEqual(result.itemIds, ['product:twirl-and-spoon', 'product:sweet-spoonfuls']);
});

test('rejects bundle combined with a book already included in that bundle', () => {
  const result = validateAndBuildCart(
    [{ id: 'bundle:the-weeknight-trio' }, { id: 'product:twirl-and-spoon' }],
    testCatalog,
  );
  assert.equal(result.ok, false);
  assert.equal(result.status, 400);
  assert.match(result.error, /Twirl & Spoon/);
  assert.match(result.error, /The Weeknight Trio/);
});

test('allows bundle combined with a book NOT included in that bundle', () => {
  const result = validateAndBuildCart(
    [{ id: 'bundle:the-weeknight-trio' }, { id: 'product:sweet-spoonfuls' }],
    testCatalog,
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.productCart, [
    { product_id: 'pdt_trio', quantity: 1 },
    { product_id: 'pdt_sweet', quantity: 1 },
  ]);
});

test('rejects unconfigured Dodo product IDs with 503', () => {
  const result = validateAndBuildCart([{ id: 'product:unconfigured' }], testCatalog);
  assert.equal(result.ok, false);
  assert.equal(result.status, 503);
  assert.match(result.error, /Unconfigured Book/);
});

test('production catalog contains all 7 books and 2 bundles with valid bundle references', () => {
  const ids = Object.keys(DODO_CATALOG);
  assert.equal(ids.length, 9);
  for (const item of Object.values(DODO_CATALOG)) {
    if (item.kind === 'bundle') {
      for (const includedId of item.includes) {
        assert.ok(DODO_CATALOG[includedId], `Missing included book ${includedId}`);
      }
    }
  }
});

test('resolveSiteUrl validates origin safely', () => {
  assert.equal(resolveSiteUrl('https://warmspoon.example/some/path?x=1'), 'https://warmspoon.example');
  assert.equal(resolveSiteUrl('http://localhost:3000/'), 'http://localhost:3000');
  assert.equal(resolveSiteUrl('javascript:alert(1)'), null);
  assert.equal(resolveSiteUrl(''), null);
  assert.equal(resolveSiteUrl(undefined), null);
});
