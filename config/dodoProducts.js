/**
 * Server-side mapping from Warmspoon catalog IDs to Dodo Payments product IDs.
 *
 * HOW TO CONFIGURE:
 * 1. Create each paid cookbook and bundle as a one-time digital product in your
 *    Dodo Payments dashboard (start in Test Mode).
 * 2. Paste each generated product ID (format: "pdt_...") into `dodoProductId` below.
 * 3. NEVER put prices or paid PDF files in this file or in `public/`/`dist/`.
 *    Prices are enforced strictly by Dodo Payments on their servers.
 * 4. Do NOT add the free book (`pull-up-a-chair`) here.
 */
export const DODO_CATALOG = Object.freeze({
  'product:twirl-and-spoon': Object.freeze({
    title: 'Twirl & Spoon',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:weeknight-warmers': Object.freeze({
    title: 'Weeknight Warmers',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:strong-and-simple': Object.freeze({
    title: 'Strong & Simple',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:steak-for-two': Object.freeze({
    title: 'Steak for Two',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:rolled-up': Object.freeze({
    title: 'Rolled Up',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:blend-and-bloom': Object.freeze({
    title: 'Blend & Bloom',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'product:sweet-spoonfuls': Object.freeze({
    title: 'Sweet Spoonfuls',
    kind: 'product',
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'bundle:the-weeknight-trio': Object.freeze({
    title: 'The Weeknight Trio',
    kind: 'bundle',
    includes: Object.freeze([
      'product:twirl-and-spoon',
      'product:weeknight-warmers',
      'product:strong-and-simple',
    ]),
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
  'bundle:the-whole-shelf': Object.freeze({
    title: 'The Whole Shelf',
    kind: 'bundle',
    includes: Object.freeze([
      'product:twirl-and-spoon',
      'product:weeknight-warmers',
      'product:strong-and-simple',
      'product:steak-for-two',
      'product:rolled-up',
      'product:blend-and-bloom',
      'product:sweet-spoonfuls',
    ]),
    // TODO: Paste your Dodo Payments product ID (e.g. 'pdt_xxxxxxxxxxxxx')
    dodoProductId: '',
  }),
});

/**
 * Validates checkout items sent by the client and builds a safe Dodo product cart.
 *
 * Rules:
 * - Client prices and quantities are completely ignored.
 * - Unknown IDs are rejected (400).
 * - Duplicate IDs are collapsed into one entry.
 * - Quantity is always locked to 1 (digital PDFs).
 * - A bundle combined with any book already included in that bundle is rejected (400).
 * - Missing/unconfigured Dodo product IDs return a 503 error.
 *
 * @param {unknown} rawItems
 * @param {Record<string, { title: string; kind: 'product' | 'bundle'; includes?: readonly string[]; dodoProductId: string }>} [catalog]
 */
export function validateAndBuildCart(rawItems, catalog = DODO_CATALOG) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return {
      ok: false,
      status: 400,
      error: 'Your bag is empty. Add a cookbook or bundle before checking out.',
    };
  }

  // Deduplicate IDs while preserving original order
  const uniqueIds = [];
  const seen = new Set();

  for (const entry of rawItems) {
    const rawId =
      typeof entry === 'string'
        ? entry
        : entry && typeof entry === 'object' && typeof entry.id === 'string'
          ? entry.id
          : null;

    const id = rawId ? rawId.trim() : '';
    if (!id || !Object.prototype.hasOwnProperty.call(catalog, id)) {
      return {
        ok: false,
        status: 400,
        error: 'One or more items in your bag could not be recognized. Please refresh and try again.',
      };
    }

    if (!seen.has(id)) {
      seen.add(id);
      uniqueIds.push(id);
    }
  }

  // Reject any combination of a bundle + a book already included in that bundle
  for (const id of uniqueIds) {
    const item = catalog[id];
    if (item.kind !== 'bundle' || !Array.isArray(item.includes)) continue;

    for (const includedId of item.includes) {
      if (seen.has(includedId)) {
        const bookTitle = catalog[includedId]?.title ?? includedId;
        return {
          ok: false,
          status: 400,
          error: `"${bookTitle}" is already included in "${item.title}". Remove the duplicate book before checking out.`,
        };
      }
    }
  }

  // Ensure every selected item has a configured Dodo product ID
  const unconfiguredTitles = [];
  for (const id of uniqueIds) {
    const item = catalog[id];
    if (typeof item.dodoProductId !== 'string' || item.dodoProductId.trim().length === 0) {
      unconfiguredTitles.push(item.title);
    }
  }

  if (unconfiguredTitles.length > 0) {
    return {
      ok: false,
      status: 503,
      error: `Checkout is not configured for: ${unconfiguredTitles.join(', ')}. Please try again later.`,
    };
  }

  const productCart = uniqueIds.map((id) => ({
    product_id: catalog[id].dodoProductId.trim(),
    quantity: 1,
  }));

  return {
    ok: true,
    status: 200,
    itemIds: uniqueIds,
    productCart,
  };
}

/**
 * Validates and normalizes SITE_URL (prevents open redirects via untrusted Host headers).
 * @param {string | undefined} rawSiteUrl
 */
export function resolveSiteUrl(rawSiteUrl) {
  if (typeof rawSiteUrl !== 'string' || rawSiteUrl.trim().length === 0) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(rawSiteUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  return parsed.origin;
}
