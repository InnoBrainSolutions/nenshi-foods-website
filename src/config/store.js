// Central Store Configuration for Nenshi Foods
// SSR-safe environment access for both Vite client and Node prerender builds.

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const STORE_CONFIG = {
  name: env.VITE_STORE_NAME || "Nenshi Foods",
  legalName: "Nenshi Foods Private Limited",
  tagline: "Traditional Indian Sweets & Luxury Mithai Gift Boxes",
  siteUrl: "https://www.nenshifoods.in",
  est: "1968",

  // WhatsApp order notification number (country code without + or spaces)
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || "919039821471",
  formattedPhone: env.VITE_FORMATTED_PHONE || "+91 90398 21471",
  telHref: "tel:+919039821471",

  // Official Store Details
  facebookUrl: env.VITE_FACEBOOK_URL || "https://www.facebook.com/share/16Hq412vUyM/?mibextid=wwXIfr",
  fssaiNumber: env.VITE_FSSAI_NUMBER || "21426990001615",
  address: env.VITE_STORE_ADDRESS || "New Bus Stand, In Front of Sai Mandir, Kukshi, MP - 454331",
  addressStructured: {
    streetAddress: "New Bus Stand, In Front of Sai Mandir",
    addressLocality: "Kukshi",
    addressRegion: "Madhya Pradesh",
    postalCode: "454331",
    addressCountry: "IN"
  },
  freeShippingThresholdINR: Number(env.VITE_FREE_SHIPPING_THRESHOLD) || 999,
  defaultCurrency: "INR"
};
