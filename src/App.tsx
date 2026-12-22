import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Route, Routes, useLocation, useMatch } from 'react-router-dom';
import { AnnounceBar } from './components/AnnounceBar';
import { BagDrawer } from './components/BagDrawer';
import { Bundles } from './components/Bundles';
import { CheckoutStatusPage } from './components/CheckoutStatusPage';
import { CookbookDetailPage } from './components/CookbookDetailPage';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AboutNote } from './components/AboutNote';
import { FreeBook } from './components/FreeBook';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { PhonePreview } from './components/PhonePreview';
import { BundleDetailPage, NotFoundPage } from './components/PlaceholderPage';
import { PolicyPage } from './components/PolicyPage';
import { PreviewModal } from './components/PreviewModal';
import { ShopSection } from './components/ShopSection';
import { Toast } from './components/Toast';
import { TrustStrip } from './components/TrustStrip';
import {
  SITE_CONFIG,
  type BundleItem,
  type MoodFilter,
  type ProductItem,
} from './config';
import {
  addUniqueToBag,
  countBagItems,
  filterAndSortProducts,
  findProductBySlug,
  removeFromBag,
  updateBagQuantity,
  type BagItem,
  type SortOrder,
} from './utils/catalog';
import { useScrollReveal } from './utils/useScrollReveal';

const HomePage: React.FC<{
  activeMood: MoodFilter;
  sortOrder: SortOrder;
  onSelectMood: (mood: MoodFilter) => void;
  onSortChange: (sortOrder: SortOrder) => void;
  onAddProductToBag: (product: ProductItem) => void;
  onAddBundleToBag: (bundle: BundleItem) => void;
  onOpenPreview: (product?: ProductItem) => void;
  onShowToast: (message: string) => void;
}> = ({
  activeMood,
  sortOrder,
  onSelectMood,
  onSortChange,
  onAddProductToBag,
  onAddBundleToBag,
  onOpenPreview,
  onShowToast,
}) => {
  const visibleProducts = useMemo(
    () => filterAndSortProducts(SITE_CONFIG.products, activeMood, sortOrder),
    [activeMood, sortOrder]
  );

  return (
    <>
      <Hero />
      <TrustStrip />
      <ShopSection
        products={visibleProducts}
        activeMood={activeMood}
        sortOrder={sortOrder}
        onSelectMood={onSelectMood}
        onSortChange={onSortChange}
        onAddToBag={onAddProductToBag}
        onOpenPreview={(prod) => onOpenPreview(prod)}
      />
      <HowItWorks />
      <PhonePreview onOpenPreview={(prod) => onOpenPreview(prod)} />
      <Bundles onAddBundleToBag={onAddBundleToBag} />
      <FreeBook onShowToast={onShowToast} />
      <AboutNote />
      <FAQ />
    </>
  );
};

export function App() {
  const [activeMood, setActiveMood] = useState<MoodFilter>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const location = useLocation();
  const prevRouteRef = useRef<string>(`${location.pathname}${location.hash}`);

  const cookbookMatch = useMatch('/cookbooks/:slug');
  const previewDetailsMatch = useMatch('/preview-details');
  const privacyMatch = useMatch('/privacy');
  const helpMatch = useMatch('/help');
  const freeBookMatch = useMatch('/free-cookbook');
  const policyMatch = Boolean(
    previewDetailsMatch || privacyMatch || helpMatch || freeBookMatch
  );

  const matchedProduct = cookbookMatch
    ? findProductBySlug(SITE_CONFIG.products, cookbookMatch.params.slug)
    : null;

  useScrollReveal(location.pathname);

  useEffect(() => {
    if (!cookbookMatch && !policyMatch) {
      const ogImageMeta = document.querySelector('meta[property="og:image"]');
      if (ogImageMeta) {
        ogImageMeta.setAttribute('content', '/covers/twirl-and-spoon.webp');
      }
    }
    if (!cookbookMatch && !policyMatch && location.pathname === '/') {
      document.title = SITE_CONFIG.meta.defaultTitle;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute('content', SITE_CONFIG.meta.defaultDescription);
      }
    }
  }, [cookbookMatch, policyMatch, location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    const currentRoute = `${location.pathname}${location.hash}`;
    if (prevRouteRef.current !== currentRoute) {
      prevRouteRef.current = currentRoute;
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  };

  const handleAddToBag = (item: Omit<BagItem, 'quantity'>) => {
    const result = addUniqueToBag(bagItems, item);
    if (result.added) {
      setBagItems(result.items);
      showToast(`${item.title} added to your bag.`);
    } else {
      showToast('Already in your bag.');
    }
  };

  const handleAddProductToBag = (product: ProductItem) => {
    handleAddToBag({
      id: `product:${product.slug}`,
      title: product.title,
      price: product.price,
      kind: 'product',
      slug: product.slug,
      recipes: product.recipesCount,
      plateVariant: product.plateVariant,
      coverSrc: product.coverSrc,
    });
  };

  const handleAddBundleToBag = (bundle: BundleItem) => {
    const includedProducts = bundle.productSlugs
      .map((slug) => SITE_CONFIG.products.find((p) => p.slug === slug))
      .filter((p): p is ProductItem => Boolean(p));
    const leadBook = includedProducts[0] ?? SITE_CONFIG.products[0];
    const totalRecipes = includedProducts.reduce(
      (sum, p) => sum + p.recipesCount,
      0
    );

    handleAddToBag({
      id: `bundle:${bundle.slug}`,
      title: bundle.title,
      price: bundle.price,
      kind: 'bundle',
      slug: bundle.slug,
      recipes: totalRecipes,
      plateVariant: leadBook.plateVariant,
      coverSrc: leadBook.coverSrc,
    });
  };

  const handleOpenPreview = (product?: ProductItem) => {
    setPreviewProduct(product ?? null);
    setPreviewOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCheckoutError(null);
    setBagItems((prev) => updateBagQuantity(prev, id, delta));
  };

  const handleRemoveItem = (id: string) => {
    setCheckoutError(null);
    setBagItems((prev) => removeFromBag(prev, id));
  };

  const handleCloseBag = () => {
    setCheckoutError(null);
    setBagOpen(false);
  };

  const handlePaymentSucceeded = useCallback(() => {
    setBagItems([]);
  }, []);

  const handleCheckout = async () => {
    if (isCheckingOut || bagItems.length === 0) return;

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // Send only catalog IDs; prices and quantities are strictly enforced server-side.
        body: JSON.stringify({
          items: bagItems.map((item) => ({ id: item.id })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
      };

      if (!response.ok) {
        setCheckoutError(
          data.error || 'Could not start checkout right now. Please try again.',
        );
        return;
      }

      if (typeof data.checkoutUrl !== 'string') {
        setCheckoutError('Could not start checkout right now. Please try again.');
        return;
      }

      let safeUrl: URL;
      try {
        safeUrl = new URL(data.checkoutUrl);
      } catch {
        setCheckoutError('Received an invalid checkout link. Please try again.');
        return;
      }

      if (safeUrl.protocol !== 'https:') {
        setCheckoutError('Received an invalid checkout link. Please try again.');
        return;
      }

      window.location.assign(safeUrl.toString());
    } catch {
      setCheckoutError(
        'Network error while starting checkout. Please check your connection and try again.',
      );
    } finally {
      setIsCheckingOut(false);
    }
  };

  const bagCount = useMemo(() => countBagItems(bagItems), [bagItems]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <AnnounceBar />
      <Header
        bagCount={bagCount}
        onOpenBag={() => {
          setCheckoutError(null);
          setBagOpen(true);
        }}
      />

      <main
        id="main"
        tabIndex={-1}
        className={
          matchedProduct ? 'product-page' : policyMatch ? 'policy' : undefined
        }
        style={
          matchedProduct
            ? ({ '--book-tint': matchedProduct.bookTint } as React.CSSProperties)
            : undefined
        }
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeMood={activeMood}
                sortOrder={sortOrder}
                onSelectMood={setActiveMood}
                onSortChange={setSortOrder}
                onAddProductToBag={handleAddProductToBag}
                onAddBundleToBag={handleAddBundleToBag}
                onOpenPreview={handleOpenPreview}
                onShowToast={showToast}
              />
            }
          />
          <Route
            path="/cookbooks/:slug"
            element={
              <CookbookDetailPage
                onAddToBag={handleAddProductToBag}
                onOpenPreview={(prod) => handleOpenPreview(prod)}
              />
            }
          />
          <Route
            path="/bundles/:slug"
            element={<BundleDetailPage onAddToBag={handleAddToBag} />}
          />
          <Route
            path="/free-cookbook"
            element={<PolicyPage page={SITE_CONFIG.pages.freeCookbook} />}
          />
          <Route
            path="/help"
            element={<PolicyPage page={SITE_CONFIG.pages.help} />}
          />
          <Route
            path="/privacy"
            element={<PolicyPage page={SITE_CONFIG.pages.privacy} />}
          />
          <Route
            path="/preview-details"
            element={<PolicyPage page={SITE_CONFIG.pages.previewDetails} />}
          />
          <Route
            path="/checkout/success"
            element={
              <CheckoutStatusPage
                variant="success"
                onPaymentSucceeded={handlePaymentSucceeded}
              />
            }
          />
          <Route
            path="/checkout/cancel"
            element={<CheckoutStatusPage variant="cancel" />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={handleCloseBag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        isCheckingOut={isCheckingOut}
        checkoutError={checkoutError}
      />

      <PreviewModal
        isOpen={previewOpen}
        product={previewProduct}
        bagItems={bagItems}
        onAddToBag={handleAddProductToBag}
        onClose={() => setPreviewOpen(false)}
      />

      <Toast message={toastMessage} />
    </>
  );
}

export default App;
