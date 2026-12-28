import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ScrollSweetShowcase from './components/ScrollSweetShowcase';
import UnboxingSection from './components/UnboxingSection';
import Collection from './components/Collection';
import Craftsmanship from './components/Craftsmanship';
import PurityPromise from './components/PurityPromise';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import MouseEffects from './components/MouseEffects';
import MithaiCategoryPage from './pages/MithaiCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import GiftBoxesPage from './pages/GiftBoxesPage';
import PrivacyTermsPage from './pages/PrivacyTermsPage';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';
import NotFoundPage from './pages/NotFoundPage';
import { useScrollReveal } from './hooks/useScrollReveal';
import { matchRoute, normalizePath } from './utils/routing';
import { getRouteSEO } from './data/seo';
import { initAnalytics, trackPageView, trackViewItem, trackAddToCart } from './utils/analytics';
import './App.css';

function syncDocumentHead(seo) {
  if (typeof document === 'undefined' || !seo) return;
  document.title = seo.title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[name="robots"]', 'content', seo.robots);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', seo.canonical || window.location.href);
  setMeta('meta[property="og:type"]', 'content', seo.ogType || 'website');
  setMeta('meta[property="og:image"]', 'content', seo.ogImage);
  setMeta('meta[property="og:image:alt"]', 'content', seo.ogImageAlt);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
  setMeta('meta[name="twitter:image"]', 'content', seo.ogImage);
  setMeta('meta[name="twitter:image:alt"]', 'content', seo.ogImageAlt);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    if (seo.canonical) {
      canonicalEl.setAttribute('href', seo.canonical);
    } else {
      canonicalEl.remove();
    }
  } else if (seo.canonical) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', seo.canonical);
    document.head.appendChild(link);
  }

  const ldEl = document.querySelector('script[type="application/ld+json"]');
  if (ldEl) {
    if (seo.jsonLd) {
      ldEl.textContent = JSON.stringify(seo.jsonLd);
    } else {
      ldEl.remove();
    }
  } else if (seo.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(seo.jsonLd);
    document.head.appendChild(script);
  }
}

export default function App({ initialPath = null }) {
  const [pathname, setPathname] = useState(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  useScrollReveal(pathname);

  const [currency, setCurrency] = useState('INR');
  // Start with an empty cart so initial page load does not skew checkout funnel metrics
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedProductSize, setSelectedProductSize] = useState('250g');

  const route = matchRoute(pathname);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = getRouteSEO(route.path);
    syncDocumentHead(seo);
    trackPageView(route.path, seo.title);
  }, [route.path]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const timer = setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth' });
    }, 150);

    return () => clearTimeout(timer);
  }, [route.path]);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const handleSelectProduct = useCallback(
    (product, initialSize = '250g') => {
      if (product) {
        const sizeToUse = Array.isArray(product.sizes) ? initialSize : null;
        setSelectedProductSize(sizeToUse || '250g');
        trackViewItem(product, sizeToUse, currency);
      }
      setSelectedProduct(product);
    },
    [currency]
  );

  const handleAddToCart = useCallback(
    (item, qty = 1) => {
      trackAddToCart(item, qty, currency);

      setCartItems((prev) => {
        const existing = prev.find((existingItem) => existingItem.id === item.id);
        if (existing) {
          return prev.map((existingItem) =>
            existingItem.id === item.id
              ? { ...existingItem, quantity: existingItem.quantity + qty }
              : existingItem
          );
        }
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            category: item.category || 'Signature Mithai',
            variant: item.variant || item.weight || 'Standard',
            weight: item.weight || 'Artisanal Box',
            priceINR: item.priceINR,
            priceUSD: item.priceUSD,
            quantity: qty,
            image: item.image,
            customDetails: item.customDetails || null
          }
        ];
      });
    },
    [currency]
  );

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <MouseEffects />

      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currency={currency}
        onToggleCurrency={toggleCurrency}
        currentPath={route.path}
      />

      <main id="main-content">
        {route.type === 'home' && (
          <>
            <ScrollSweetShowcase
              currency={currency}
              onQuickAdd={handleAddToCart}
            />

            <UnboxingSection
              currency={currency}
              onQuickAdd={handleAddToCart}
            />

            <Collection
              currency={currency}
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
            />

            <Craftsmanship />

            <PurityPromise />
          </>
        )}

        {route.type === 'mithai-category' && (
          <MithaiCategoryPage
            currency={currency}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.type === 'product-detail' && (
          <ProductDetailPage
            key={route.product.id}
            product={route.product}
            currency={currency}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {route.type === 'gift-boxes' && (
          <GiftBoxesPage
            currency={currency}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.type === 'privacy-terms' && <PrivacyTermsPage />}

        {route.type === 'blog-index' && <BlogIndexPage />}

        {route.type === 'blog-post' && <BlogPostPage post={route.post} />}

        {route.type === 'not-found' && <NotFoundPage />}
      </main>

      <Footer />

      <ProductModal
        key={selectedProduct ? `${selectedProduct.id}-${selectedProductSize}` : 'modal-closed'}
        product={selectedProduct}
        initialSize={selectedProductSize}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        key={isCartOpen ? 'cart-open' : 'cart-closed'}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <WhatsAppButton />
    </div>
  );
}
