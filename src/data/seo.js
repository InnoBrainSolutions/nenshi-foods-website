// ============================================================================
// NENSHI FOODS — PER-ROUTE SEO METADATA & VALIDATED SCHEMA.ORG JSON-LD ENGINE
// Canonical Host: https://www.nenshifoods.in
// ============================================================================

import { STORE_CONFIG } from '../config/store';
import { SIGNATURE_MITHAI, GIFT_BOXES, getSignatureProductBySlug } from './products';
import { BLOG_POSTS, getBlogPostBySlug } from './blog';

export const SITE_URL = STORE_CONFIG.siteUrl; // https://www.nenshifoods.in

export const INDEXABLE_ROUTES = [
  "/",
  "/mithai/",
  "/mithai/kaju-katli/",
  "/mithai/milk-cake/",
  "/mithai/mawa-peda/",
  "/mithai/besan-laddoo/",
  "/gift-boxes/",
  "/blog/",
  ...BLOG_POSTS.map((post) => post.url),
  "/privacy-terms/"
];

function absoluteUrl(path = "/") {
  if (!path) return `${SITE_URL}/`;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function lowestPrice(products) {
  return `₹${Math.min(...products.map((p) => p.priceINR)).toLocaleString("en-IN")}`;
}

const INDEX_ROBOTS = "index, follow, max-image-preview:large";

// 1200x630 JPEGs: WhatsApp and some other apps do not reliably preview WebP.
const SHARE_IMAGES = {
  brand: { src: "/images/share/kaju-katli.jpg", alt: "Nenshi Foods Kaju Katli gift box in ivory and gold" },
  assorted: { src: "/images/share/assorted-mithai.jpg", alt: "Plate of assorted Nenshi Foods mithai" },
  giftBox: { src: "/images/share/milk-cake.jpg", alt: "Nenshi Foods Milk Cake gift box in ivory and gold" }
};

function buildOrganizationNode() {
  return {
    "@type": "FoodEstablishment",
    "@id": `${SITE_URL}/#organization`,
    name: STORE_CONFIG.name,
    alternateName: "Nenshi",
    legalName: STORE_CONFIG.legalName,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/nenshi-logo-512.png"),
      width: 512,
      height: 512
    },
    image: absoluteUrl(SHARE_IMAGES.brand.src),
    description:
      "Traditional Indian sweets (mithai) handcrafted with pure cow ghee, whole nuts, and real milk since 1968 in Kukshi, Madhya Pradesh.",
    telephone: "+91-90398-21471",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+91-90398-21471"
    },
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash on Delivery, UPI",
    servesCuisine: "Indian Sweets & Mithai",
    foundingDate: STORE_CONFIG.est,
    identifier: `FSSAI: ${STORE_CONFIG.fssaiNumber}`,
    sameAs: [STORE_CONFIG.facebookUrl],
    address: {
      "@type": "PostalAddress",
      ...STORE_CONFIG.addressStructured
    }
  };
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: STORE_CONFIG.name,
    // Google falls back to these, in order, if it does not use the preferred name.
    alternateName: ["Nenshi", "nenshifoods.in"],
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`
    }
  };
}

function buildBreadcrumbList(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path)
    }))
  };
}

function buildProductSchema(product, { includeUrl = true } = {}) {
  const productUrl = absoluteUrl(product.url);
  const images = [absoluteUrl(product.image)];
  if (product.packagingImage) {
    images.push(absoluteUrl(product.packagingImage));
  }

  let offers;
  if (Array.isArray(product.sizes) && product.sizes.length > 0) {
    offers = product.sizes.map((s) => ({
      "@type": "Offer",
      name: `${product.name} (${s.size} Box)`,
      sku: `${product.id}-${s.size}`,
      itemCondition: "https://schema.org/NewCondition",
      price: String(s.priceINR),
      priceCurrency: "INR",
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: productUrl,
      seller: {
        "@id": `${SITE_URL}/#organization`
      }
    }));
  } else {
    offers = {
      "@type": "Offer",
      name: product.name,
      sku: product.id,
      itemCondition: "https://schema.org/NewCondition",
      price: String(product.priceINR),
      priceCurrency: "INR",
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: productUrl,
      seller: {
        "@id": `${SITE_URL}/#organization`
      }
    };
  }

  const node = {
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.description,
    image: images,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: STORE_CONFIG.name
    },
    offers
  };

  if (includeUrl) {
    node.url = productUrl;
  }

  return node;
}

export function getRouteSEO(pathname) {
  const { shareImage, ...seo } = resolveRouteSEO(pathname);
  return { ...seo, ogImage: absoluteUrl(shareImage.src), ogImageAlt: shareImage.alt };
}

function resolveRouteSEO(pathname) {
  const normalized = pathname === "/404" || pathname === "/404.html"
    ? "/404"
    : pathname === "/"
      ? "/"
      : `/${pathname.replace(/^\/+|\/+$/g, "")}/`;

  // 1. Homepage
  if (normalized === "/") {
    return {
      route: "/",
      title: "Nenshi Foods · Traditional Indian Sweets & Mithai Gift Boxes",
      description:
        "Traditional Indian sweets handmade in Kukshi, MP since 1968 with pure cow ghee, real milk and whole nuts. Order Kaju Katli, Milk Cake, Peda and Laddoo.",
      canonical: absoluteUrl("/"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      shareImage: SHARE_IMAGES.brand,
      preloadImage: {
        href: SIGNATURE_MITHAI[0].mobileImage,
        srcSet: SIGNATURE_MITHAI[0].imageSrcSet,
        sizes: "(max-width: 767px) 190px, 320px"
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          buildOrganizationNode(),
          buildWebSiteNode(),
          {
            "@type": "ItemList",
            "@id": `${SITE_URL}/#mithai-collection`,
            name: "Signature Mithai Collection",
            numberOfItems: SIGNATURE_MITHAI.length,
            itemListElement: SIGNATURE_MITHAI.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: item.name,
              url: absoluteUrl(item.url)
            }))
          }
        ]
      }
    };
  }

  // 2. Signature Mithai Category Page
  if (normalized === "/mithai/") {
    return {
      route: "/mithai/",
      title: "Kaju Katli, Milk Cake, Peda & Laddoo | Nenshi Foods",
      description:
        `Shop Kaju Katli, Milk Cake, Mawa Peda and Besan Laddoo, made fresh in small batches with pure cow ghee and real milk. 250g and 500g boxes from ${lowestPrice(SIGNATURE_MITHAI)}.`,
      canonical: absoluteUrl("/mithai/"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      shareImage: SHARE_IMAGES.assorted,
      preloadImage: {
        href: SIGNATURE_MITHAI[0].mobileImage,
        srcSet: SIGNATURE_MITHAI[0].imageSrcSet,
        sizes: "(max-width: 767px) 92vw, 300px"
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          buildOrganizationNode(),
          {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/mithai/#webpage`,
            url: absoluteUrl("/mithai/"),
            name: "Signature Traditional Indian Mithai",
            description:
              "Traditional Indian sweets handcrafted daily in pure cow ghee and slow-reduced cow milk.",
            isPartOf: buildWebSiteNode()
          },
          {
            "@type": "ItemList",
            "@id": `${SITE_URL}/mithai/#itemlist`,
            name: "Signature Mithai",
            numberOfItems: SIGNATURE_MITHAI.length,
            itemListElement: SIGNATURE_MITHAI.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: absoluteUrl(item.url),
              item: buildProductSchema(item)
            }))
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Signature Mithai", path: "/mithai/" }
          ])
        ]
      }
    };
  }

  // 3. Individual Signature Mithai Product Pages
  if (normalized.startsWith("/mithai/")) {
    const slug = normalized.replace(/^\/mithai\/|\/$/g, "");
    const product = getSignatureProductBySlug(slug);
    if (product) {
      return {
        route: product.url,
        title: `${product.name} (${product.titleHindi}) · 250g & 500g Box | Nenshi Foods`,
        description: `${product.metaDescription} 250g ₹${product.priceINR}, 500g ₹${product.price500INR}. Order on WhatsApp.`,
        canonical: absoluteUrl(product.url),
        robots: INDEX_ROBOTS,
        ogType: "product",
        shareImage: { src: product.shareImage, alt: product.boxAltText },
        sitemapImages: [product.image, product.packagingImage].map(absoluteUrl),
        preloadImage: {
          href: product.mobileImage,
          srcSet: product.imageSrcSet,
          sizes: "(max-width: 767px) 92vw, 540px"
        },
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            buildOrganizationNode(),
            buildProductSchema(product),
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Signature Mithai", path: "/mithai/" },
              { name: product.name, path: product.url }
            ])
          ]
        }
      };
    }
  }

  // 4. Luxury Mithai Gift Boxes Category Page
  if (normalized === "/gift-boxes/") {
    return {
      route: "/gift-boxes/",
      title: "Mithai Gift Boxes & Festive Hampers | Nenshi Foods",
      description:
        `Mithai gift boxes and festive hampers for weddings, festivals and family celebrations, made fresh by Nenshi Foods. Boxes from ${lowestPrice(GIFT_BOXES)}.`,
      canonical: absoluteUrl("/gift-boxes/"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      shareImage: SHARE_IMAGES.giftBox,
      preloadImage: {
        href: GIFT_BOXES[0].mobileImage,
        srcSet: `${GIFT_BOXES[0].mobileImage} ${GIFT_BOXES[0].mobileImageWidth}w, ${GIFT_BOXES[0].image} ${GIFT_BOXES[0].imageWidth}w`,
        sizes: "(max-width: 767px) 92vw, 480px"
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          buildOrganizationNode(),
          {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/gift-boxes/#webpage`,
            url: absoluteUrl("/gift-boxes/"),
            name: "Luxury Indian Mithai Gift Boxes",
            description:
              "Assorted traditional Indian sweets and dry fruit luxury gift boxes by Nenshi Foods.",
            isPartOf: buildWebSiteNode()
          },
          {
            "@type": "ItemList",
            "@id": `${SITE_URL}/gift-boxes/#itemlist`,
            name: "Mithai Gift Boxes",
            numberOfItems: GIFT_BOXES.length,
            itemListElement: GIFT_BOXES.map((box, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: absoluteUrl(box.url),
              item: buildProductSchema(box)
            }))
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Gift Boxes", path: "/gift-boxes/" }
          ])
        ]
      }
    };
  }

  // 5. Privacy Policy & Terms Page
  if (normalized === "/privacy-terms/") {
    return {
      route: "/privacy-terms/",
      title: "Privacy Policy & Terms of Order | Nenshi Foods",
      description:
        "Privacy policy, WhatsApp direct ordering terms, food safety (FSSAI Lic. No. 21426990001615), and perishable dispatch guidelines for Nenshi Foods.",
      canonical: absoluteUrl("/privacy-terms/"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      shareImage: SHARE_IMAGES.brand,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          buildOrganizationNode(),
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/privacy-terms/#webpage`,
            url: absoluteUrl("/privacy-terms/"),
            name: "Privacy Policy & Terms of Order",
            isPartOf: buildWebSiteNode()
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Privacy & Terms", path: "/privacy-terms/" }
          ])
        ]
      }
    };
  }

  // 6. Blog Listing Page
  if (normalized === "/blog/") {
    return {
      route: "/blog/",
      title: "Blog · Traditional Indian Mithai Guides | Nenshi Foods",
      description:
        "Read the Nenshi Foods blog for guides to traditional Indian sweets, real ingredients, slow-made craft and how to choose the right mithai box.",
      canonical: absoluteUrl("/blog/"),
      robots: INDEX_ROBOTS,
      ogType: "website",
      shareImage: SHARE_IMAGES.assorted,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          buildOrganizationNode(),
          {
            "@type": "Blog",
            "@id": `${SITE_URL}/blog/#blog`,
            url: absoluteUrl("/blog/"),
            name: "The Nenshi Foods Blog",
            publisher: { "@id": `${SITE_URL}/#organization` },
            blogPost: BLOG_POSTS.map((post) => ({
              "@type": "BlogPosting",
              "@id": `${absoluteUrl(post.url)}#article`,
              headline: post.title,
              url: absoluteUrl(post.url),
              datePublished: post.datePublished
            }))
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" }
          ])
        ]
      }
    };
  }

  // 7. Blog Articles
  if (normalized.startsWith("/blog/")) {
    const post = getBlogPostBySlug(normalized.replace(/^\/blog\/|\/$/g, ""));
    if (post) {
      const images = post.image
        ? [post.image.src]
        : SIGNATURE_MITHAI.map((product) => product.image);
      return {
        route: post.url,
        title: `${post.seoTitle || post.title} | Nenshi Foods`,
        description: post.metaDescription,
        canonical: absoluteUrl(post.url),
        robots: INDEX_ROBOTS,
        ogType: "article",
        shareImage: {
          src: post.shareImage,
          alt: post.image ? post.image.alt : "Kaju Katli, Milk Cake, Mawa Peda and Besan Laddoo by Nenshi Foods"
        },
        article: { publishedTime: post.datePublished, modifiedTime: post.dateModified },
        lastModified: post.dateModified,
        sitemapImages: images.map(absoluteUrl),
        preloadImage: post.image
          ? {
              href: post.image.mobileSrc,
              srcSet: `${post.image.mobileSrc} 800w, ${post.image.src} ${post.image.width}w`,
              sizes: "(max-width: 860px) 92vw, 780px"
            }
          : undefined,
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            buildOrganizationNode(),
            {
              "@type": "BlogPosting",
              "@id": `${absoluteUrl(post.url)}#article`,
              headline: post.title,
              description: post.metaDescription,
              image: images.map(absoluteUrl),
              datePublished: post.datePublished,
              dateModified: post.dateModified,
              url: absoluteUrl(post.url),
              mainEntityOfPage: absoluteUrl(post.url),
              inLanguage: "en-IN",
              author: { "@id": `${SITE_URL}/#organization` },
              publisher: { "@id": `${SITE_URL}/#organization` }
            },
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog/" },
              { name: post.title, path: post.url }
            ])
          ]
        }
      };
    }
  }

  // 8. Genuine 404 Not Found Page
  return {
    route: "/404",
    isNotFound: true,
    title: "Page Not Found (404) | Nenshi Foods",
    description: "The requested page could not be found on Nenshi Foods. Explore our signature Indian mithai and luxury gift boxes.",
    canonical: null,
    robots: "noindex, follow",
    ogType: "website",
    shareImage: SHARE_IMAGES.brand,
    jsonLd: null
  };
}
