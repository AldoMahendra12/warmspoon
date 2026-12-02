import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Route, Routes, useLocation, useMatch } from 'react-router-dom';
import { AnnounceBar } from './components/AnnounceBar';
import { BagDrawer } from './components/BagDrawer';
import { Bundles } from './components/Bundles';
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
    setBagItems((prev) => updateBagQuantity(prev, id, delta));
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => removeFromBag(prev, id));
  };

  const handleCheckoutPreview = () => {
    setBagOpen(false);
    showToast('Checkout preview — your PDFs stay in your bag.');
  };

  const bagCount = useMemo(() => countBagItems(bagItems), [bagItems]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <AnnounceBar />
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutPreview={handleCheckoutPreview}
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
