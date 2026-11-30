// ============================================================================
// NENSHI FOODS — UNIFIED ANALYTICS & CONVERSION TRACKING HELPER
// Supports GTM, GA4 (with duplicate-load guard), and Meta Pixel strictly via
// validated environment variables. Never injects empty/invalid scripts or PII.
// ============================================================================

import { STORE_CONFIG } from '../config/store';

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

const rawGtmId = String(env.VITE_GTM_ID || '').trim();
const rawGa4Id = String(env.VITE_GA4_ID || '').trim();
const rawMetaPixelId = String(env.VITE_META_PIXEL_ID || '').trim();

export const GTM_ID = /^GTM-[A-Z0-9]+$/i.test(rawGtmId) ? rawGtmId : '';
// Prevent double-loading GA4 if GTM is configured (agency manages GA4 inside GTM)
export const GA4_ID = !GTM_ID && /^G-[A-Z0-9]+$/i.test(rawGa4Id) ? rawGa4Id : '';
export const META_PIXEL_ID = /^\d{8,20}$/.test(rawMetaPixelId) ? rawMetaPixelId : '';

let initialized = false;
let lastTrackedPath = null;

function ensureDataLayer() {
  if (typeof window === 'undefined') return null;
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function pushGtmEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (GTM_ID) {
    const dl = ensureDataLayer();
    dl.push({ ecommerce: null });
    dl.push({ event: eventName, ...params });
  } else if (GA4_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackMetaEvent(eventName, params = {}, isCustom = false) {
  if (typeof window === 'undefined' || !META_PIXEL_ID || typeof window.fbq !== 'function') {
    return;
  }
  try {
    window.fbq(isCustom ? 'trackCustom' : 'track', eventName, params);
  } catch {
    // Silently ignore ad-blocker or third-party script errors
  }
}

/**
 * Dynamically initializes only valid, non-empty analytics integrations.
 * Safe to call multiple times (idempotent).
 */
export function initAnalytics() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || initialized) {
    return;
  }
  initialized = true;

  // 1. Google Tag Manager (takes precedence over direct GA4 to avoid double-counting)
  if (GTM_ID) {
    const dl = ensureDataLayer();
    dl.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(gtmScript);
  } else if (GA4_ID) {
    // 2. Direct GA4 (only when GTM is NOT configured)
    const dl = ensureDataLayer();
    window.gtag = function gtag() {
      dl.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, { send_page_view: false });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(gaScript);
  }

  // 3. Meta Pixel (deferred until first user interaction or post-load idle so LCP is unaffected)
  if (META_PIXEL_ID && typeof window.fbq !== 'function') {
    let loaded = false;
    const loadMetaPixel = () => {
      if (loaded || typeof window.fbq === 'function') return;
      loaded = true;
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((evt) =>
        window.removeEventListener(evt, loadMetaPixel, { passive: true })
      );

      const n = function fbqStub() {
        if (n.callMethod) {
          n.callMethod.apply(n, arguments);
        } else {
          n.queue.push(arguments);
        }
      };
      if (!window._fbq) window._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      window.fbq = n;

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);

      window.fbq('init', META_PIXEL_ID);
      window.fbq('track', 'PageView');
    };

    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((evt) =>
      window.addEventListener(evt, loadMetaPixel, { passive: true, once: true })
    );

    const scheduleFallback = () => window.setTimeout(loadMetaPixel, 3500);
    if (document.readyState === 'complete') {
      scheduleFallback();
    } else {
      window.addEventListener('load', scheduleFallback, { once: true });
    }
  }
}

function getUnitPrice(product, currency = 'INR') {
  return Number(currency === 'INR' ? product.priceINR : product.priceUSD) || 0;
}

/**
 * Route-aware page view tracking (deduplicated per pathname).
 */
export function trackPageView(pathname, title) {
  if (typeof window === 'undefined') return;
  const pagePath = pathname || window.location.pathname;
  if (lastTrackedPath === pagePath) return;
  const isInitial = lastTrackedPath === null;
  lastTrackedPath = pagePath;

  pushGtmEvent('page_view', {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: title || document.title
  });

  // Initial Meta PageView fires on pixel init; emit subsequent SPA route transitions here
  if (!isInitial) {
    trackMetaEvent('PageView');
  }
}

/**
 * Product view event — always reports the active selected variant & canonical item ID.
 */
export function trackViewItem(product, selectedSize = null, currency = 'INR') {
  if (!product) return;
  const sizeObj = Array.isArray(product.sizes)
    ? product.sizes.find((s) => s.size === selectedSize) || product.sizes[0]
    : null;
  const variant = sizeObj ? sizeObj.size : selectedSize || 'Standard';
  const itemId = sizeObj ? `${product.id}-${sizeObj.size}` : String(product.id);
  const unitPrice = sizeObj
    ? Number(currency === 'INR' ? sizeObj.priceINR : sizeObj.priceUSD) || 0
    : getUnitPrice(product, currency);

  pushGtmEvent('view_item', {
    currency,
    value: unitPrice,
    items: [
      {
        item_id: itemId,
        item_name: product.name,
        item_brand: STORE_CONFIG.name,
        item_category: product.category || 'Signature Mithai',
        item_variant: variant,
        price: unitPrice,
        quantity: 1
      }
    ]
  });

  trackMetaEvent('ViewContent', {
    content_ids: [itemId],
    contents: [{ id: itemId, quantity: 1, item_price: unitPrice }],
    content_name: sizeObj ? `${product.name} (${variant} Box)` : product.name,
    content_category: product.category || 'Signature Mithai',
    content_type: 'product',
    value: unitPrice,
    currency
  });
}

// Backward-compatible alias
export const trackViewContent = (product, currency = 'INR', selectedSize = null) =>
  trackViewItem(product, selectedSize, currency);

/**
 * Add to bag event — uses canonical cart item IDs across every component.
 */
export function trackAddToCart(item, quantity = 1, currency = 'INR') {
  if (!item) return;
  const qty = Number(quantity) || 1;
  const unitPrice = getUnitPrice(item, currency);
  const itemId = String(item.id);

  pushGtmEvent('add_to_cart', {
    currency,
    value: unitPrice * qty,
    items: [
      {
        item_id: itemId,
        item_name: item.name,
        item_brand: STORE_CONFIG.name,
        item_category: item.category || 'Signature Mithai',
        item_variant: item.variant || item.weight || 'Standard',
        price: unitPrice,
        quantity: qty
      }
    ]
  });

  trackMetaEvent('AddToCart', {
    content_ids: [itemId],
    contents: [{ id: itemId, quantity: qty, item_price: unitPrice }],
    content_name: item.name,
    content_category: item.category || 'Signature Mithai',
    content_type: 'product',
    num_items: qty,
    value: unitPrice * qty,
    currency
  });
}

/**
 * Begin checkout event — fired when clicking "Proceed to Order" in CartDrawer.
 */
export function trackBeginCheckout(cartItems = [], totalValue = 0, currency = 'INR') {
  if (!cartItems.length) return;

  const numItems = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  const value = Number(totalValue) || 0;

  pushGtmEvent('begin_checkout', {
    currency,
    value,
    items: cartItems.map((item) => ({
      item_id: String(item.id),
      item_name: item.name,
      item_brand: STORE_CONFIG.name,
      item_category: item.category || 'Signature Mithai',
      item_variant: item.variant || item.weight || 'Standard',
      price: getUnitPrice(item, currency),
      quantity: Number(item.quantity) || 1
    }))
  });

  trackMetaEvent('InitiateCheckout', {
    content_ids: cartItems.map((item) => String(item.id)),
    contents: cartItems.map((item) => ({
      id: String(item.id),
      quantity: Number(item.quantity) || 1,
      item_price: getUnitPrice(item, currency)
    })),
    content_name: `${STORE_CONFIG.name} Order Bag`,
    content_category: 'Traditional Indian Mithai',
    content_type: 'product',
    num_items: numItems,
    value,
    currency
  });
}

export const trackInitiateCheckout = trackBeginCheckout;

/**
 * WhatsApp Order Click — fired when the customer clicks "Place Order via WhatsApp".
 * IMPORTANT: Does NOT fire standard Purchase because a WhatsApp redirect is NOT a
 * confirmed/paid sale. Strips all customer PII (name, phone, street address, gift note).
 */
export function trackWhatsAppOrderClick(cartItems = [], totalValue = 0, currency = 'INR') {
  if (!cartItems.length) return;

  const numItems = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  const value = Number(totalValue) || 0;

  pushGtmEvent('whatsapp_order_click', {
    currency,
    value,
    num_items: numItems,
    order_channel: 'whatsapp',
    items: cartItems.map((item) => ({
      item_id: String(item.id),
      item_name: item.name,
      item_brand: STORE_CONFIG.name,
      item_category: item.category || 'Signature Mithai',
      item_variant: item.variant || item.weight || 'Standard',
      price: getUnitPrice(item, currency),
      quantity: Number(item.quantity) || 1
    }))
  });

  trackMetaEvent(
    'WhatsAppOrderInitiated',
    {
      content_ids: cartItems.map((item) => String(item.id)),
      contents: cartItems.map((item) => ({
        id: String(item.id),
        quantity: Number(item.quantity) || 1,
        item_price: getUnitPrice(item, currency)
      })),
      content_name: 'WhatsApp Direct Mithai Order Click',
      content_category: 'Traditional Indian Mithai',
      content_type: 'product',
      num_items: numItems,
      value,
      currency
    },
    true
  );
}

/**
 * Direct WhatsApp chat click (floating button, footer link, or product inquiry).
 */
export function trackWhatsAppContact(source = 'floating_widget') {
  pushGtmEvent('whatsapp_click', {
    click_source: source,
    contact_channel: 'whatsapp'
  });

  trackMetaEvent('Contact', {
    content_name: 'WhatsApp Direct Inquiry',
    content_category: source
  });
}

/**
 * Direct telephone (tel:) click.
 */
export function trackPhoneClick(source = 'footer_phone_link') {
  pushGtmEvent('phone_click', {
    click_source: source,
    contact_channel: 'telephone'
  });

  trackMetaEvent('Contact', {
    content_name: 'Telephone Inquiry',
    content_category: source
  });
}
