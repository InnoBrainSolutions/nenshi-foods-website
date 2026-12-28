// ============================================================================
// NENSHI FOODS — SINGLE SOURCE OF TRUTH PRODUCT REGISTRY
// Used by Homepage Showcase, Unboxing Ritual, Collection Grid, Product Pages,
// Gift Boxes Category Page, Cart IDs, Structured Data (JSON-LD), and Analytics.
// ============================================================================

function buildSrcSet(name) {
  return [
    `/images/${name}-384.webp 384w`,
    `/images/${name}-560.webp 560w`,
    `/images/${name}-768.webp 768w`,
    `/images/${name}.webp 1024w`
  ].join(", ");
}

export const SIGNATURE_MITHAI = [
  {
    id: "nenshi-kaju-katli",
    slug: "kaju-katli",
    url: "/mithai/kaju-katli/",
    number: "01",
    total: "04",
    name: "Kaju Katli",
    titleHindi: "काजू कतली",
    category: "Signature Mithai",
    categorySlug: "mithai",
    inStock: true,
    priceINR: 300,
    priceUSD: 5,
    price500INR: 550,
    price500USD: 9,
    weight: "250g / 500g Box",
    sizes: [
      { size: "250g", weight: "250g · 12 Pieces", priceINR: 300, priceUSD: 5 },
      { size: "500g", weight: "500g · 24 Pieces", priceINR: 550, priceUSD: 9 }
    ],
    tagline: "Whole Goan cashews, slow-ground and topped with silver vark.",
    sub: "Whole Cashews & Pure Silver Leaf",
    showcaseSub: "Pure Cashews · 100% Vegetarian Silver Leaf",
    description:
      "Our signature Kaju Katli. Made with whole Goan cashews, slow-ground without water and cooked in pure cow ghee with cane sugar. Topped with real 100% vegetarian silver vark and Kashmiri saffron.",
    packagingTag: "Signature Box",
    packagingDescription:
      "Presented in our warm ivory gift box with gold borders, an airtight inner tray, and silver-vark Kaju Katli pieces.",
    packagingSpecs: {
      cashewContent: "65% whole cashew nuts",
      varkPurity: "100% vegetarian silver leaf",
      textureScore: "Soft melt-in-mouth"
    },
    image: "/images/kaju_katli_luxury.webp",
    mobileImage: "/images/kaju_katli_luxury-560.webp",
    imageSrcSet: buildSrcSet("kaju_katli_luxury"),
    shareImage: "/images/share/kaju-katli.jpg",
    metaDescription: "Kaju Katli made with 65% whole Goan cashews, pure cow ghee, saffron and vegetarian silver vark.",
    imageWidth: 1024,
    imageHeight: 1024,
    altText: "Handcrafted Nenshi Foods Kaju Katli diamond pieces topped with vegetarian silver vark and saffron",
    packagingImage: "/images/nenshi-box-kaju-katli.webp",
    packagingMobileImage: "/images/nenshi-box-kaju-katli-640.webp",
    packagingWidth: 1024,
    packagingHeight: 682,
    boxAltText: "Nenshi Foods Kaju Katli warm ivory and gold-bordered sealed gift box",
    accent: "#C59A45",
    badge: "Bestseller",
    tastingHighlights: ["Whole Goan Cashews", "Pure Silver Leaf", "Kashmiri Saffron", "Soft Melt-in-Mouth"],
    tastingNotes: {
      aroma: "Toasted cashew with gentle floral saffron",
      texture: "Smooth, soft, and melts on the tongue",
      sweetness: "Lightly sweet, cashew-forward",
      pairing: "Masala chai or filter coffee"
    },
    ingredients: ["Goan Cashews (65%)", "Cane Sugar", "Pure Cow Ghee", "Edible Silver Leaf (Vark)", "Kashmiri Saffron"],
    dietary: ["100% Vegetarian", "Gluten-Free", "No Preservatives", "No Artificial Flavors"],
    shelfLife: "21 days sealed · 35 days refrigerated"
  },
  {
    id: "nenshi-milk-cake",
    slug: "milk-cake",
    url: "/mithai/milk-cake/",
    number: "02",
    total: "04",
    name: "Milk Cake",
    titleHindi: "मिल्क केक",
    category: "Signature Mithai",
    categorySlug: "mithai",
    inStock: true,
    priceINR: 150,
    priceUSD: 3,
    price500INR: 300,
    price500USD: 5,
    weight: "250g / 500g Box",
    sizes: [
      { size: "250g", weight: "250g · Caramelized Cuts", priceINR: 150, priceUSD: 3 },
      { size: "500g", weight: "500g · Caramelized Cuts", priceINR: 300, priceUSD: 5 }
    ],
    tagline: "Milk simmered for hours into rich, golden mawa.",
    sub: "Slow-Cooked Caramelized Milk",
    showcaseSub: "Slow-Cooked Whole Milk · Green Cardamom",
    description:
      "Full-cream cow milk simmered for hours in heavy brass pans on a slow flame until it turns into soft, golden caramelized mawa with a moist danedaar grain. Flavoured with green cardamom and pistachio slivers.",
    packagingTag: "Artisan Box",
    packagingDescription:
      "Slow-cooked caramelised Milk Cake in a gold-embossed box with sealed lining to preserve moisture and cardamom aroma.",
    packagingSpecs: {
      milkReduction: "Slow-reduced pure cow milk",
      flavorProfile: "Caramelized milk, browned butter, cardamom",
      textureScore: "Moist and soft grain (danedaar)"
    },
    image: "/images/milk_cake_luxury.webp",
    mobileImage: "/images/milk_cake_luxury-560.webp",
    imageSrcSet: buildSrcSet("milk_cake_luxury"),
    shareImage: "/images/share/milk-cake.jpg",
    metaDescription: "Milk Cake made by slow-cooking full-cream cow milk in brass pans, with cardamom and pistachios.",
    imageWidth: 1024,
    imageHeight: 1024,
    altText: "Traditional Nenshi Foods caramelized Milk Cake cuts garnished with pistachio slivers",
    packagingImage: "/images/nenshi-box-milk-cake.webp",
    packagingMobileImage: "/images/nenshi-box-milk-cake-640.webp",
    packagingWidth: 1024,
    packagingHeight: 682,
    boxAltText: "Nenshi Foods Milk Cake gold-embossed sealed packaging box",
    accent: "#9E742A",
    badge: "Traditional Recipe",
    tastingHighlights: ["Pure Cow Milk", "Rich Caramelized Mawa", "Green Cardamom", "Soft Grainy Crumb"],
    tastingNotes: {
      aroma: "Caramelized milk and crushed cardamom",
      texture: "Soft, succulent, and grainy (danedaar) crumb",
      sweetness: "Rich caramelized milk sweetness",
      pairing: "Warm Assam black tea or masala chai"
    },
    ingredients: ["Full-Cream Cow Milk", "Raw Cane Sugar", "Green Cardamom", "Pistachio Slivers"],
    dietary: ["100% Vegetarian", "Gluten-Free", "No Artificial Essence"],
    shelfLife: "18 days sealed · 30 days refrigerated"
  },
  {
    id: "nenshi-mawa-peda",
    slug: "mawa-peda",
    url: "/mithai/mawa-peda/",
    number: "03",
    total: "04",
    name: "Mawa Peda",
    titleHindi: "मावा पेड़ा",
    category: "Signature Mithai",
    categorySlug: "mithai",
    inStock: true,
    priceINR: 150,
    priceUSD: 3,
    price500INR: 300,
    price500USD: 5,
    weight: "250g / 500g Box",
    sizes: [
      { size: "250g", weight: "250g · Classic Medallions", priceINR: 150, priceUSD: 3 },
      { size: "500g", weight: "500g · Classic Medallions", priceINR: 300, priceUSD: 5 }
    ],
    tagline: "Slow-roasted cow milk khoya with fragrant green cardamom.",
    sub: "Roasted Khoya & Green Cardamom",
    showcaseSub: "Slow-Roasted Khoya · Cardamom Sugar Dust",
    description:
      "Cow milk khoya roasted slowly over gentle heat until golden-brown, infused with crushed green cardamom and topped with pistachios. Sealed fresh in our signature packaging box.",
    packagingTag: "Artisan Box",
    packagingDescription:
      "Cow milk khoya roasted over gentle heat until golden-brown, presented in our gold-filigree Nenshi Mawa Peda gift box.",
    packagingSpecs: {
      base: "Slow-roasted milk khoya",
      flavorProfile: "Toasted milk and crushed cardamom",
      textureScore: "Velvety, dense fudge"
    },
    image: "/images/mathura_peda_luxury.webp",
    mobileImage: "/images/mathura_peda_luxury-560.webp",
    imageSrcSet: buildSrcSet("mathura_peda_luxury"),
    shareImage: "/images/share/mawa-peda.jpg",
    metaDescription: "Mawa Peda made from slow-roasted cow-milk khoya with green cardamom and pistachios.",
    imageWidth: 1024,
    imageHeight: 1024,
    altText: "Hand-shaped Nenshi Foods Mawa Peda made from slow-roasted cow milk khoya and green cardamom",
    packagingImage: "/images/mawa_peda.webp",
    packagingMobileImage: "/images/mawa_peda-640.webp",
    packagingWidth: 1536,
    packagingHeight: 1024,
    boxAltText: "Nenshi Foods Mawa Peda gold-filigree sealed gift box",
    accent: "#B45309",
    badge: "Classic Recipe",
    tastingHighlights: ["Slow-Roasted Khoya", "Traditional Seal", "Crushed Cardamom", "Soft Velvety Texture"],
    tastingNotes: {
      aroma: "Roasted milk and fragrant cardamom",
      texture: "Dense, smooth fudge",
      sweetness: "Gentle traditional sweetness",
      pairing: "Hot milk or morning tea"
    },
    ingredients: ["Cow Milk Khoya", "Cane Sugar", "Green Cardamom", "Pistachios"],
    dietary: ["100% Vegetarian", "Gluten-Free", "No Preservatives"],
    shelfLife: "20 days sealed"
  },
  {
    id: "nenshi-besan-laddoo",
    slug: "besan-laddoo",
    url: "/mithai/besan-laddoo/",
    number: "04",
    total: "04",
    name: "Besan Laddoo",
    titleHindi: "बेसन लड्डू",
    category: "Signature Mithai",
    categorySlug: "mithai",
    inStock: true,
    priceINR: 150,
    priceUSD: 3,
    price500INR: 300,
    price500USD: 5,
    weight: "250g / 500g Box",
    sizes: [
      { size: "250g", weight: "250g · Golden Spheres", priceINR: 150, priceUSD: 3 },
      { size: "500g", weight: "500g · Golden Spheres", priceINR: 300, priceUSD: 5 }
    ],
    tagline: "Gram flour slow-roasted in pure desi cow ghee.",
    sub: "Pure Cow Ghee & Toasted Almonds",
    showcaseSub: "Pure Cow Ghee · Crunchy Melon Seeds & Almonds",
    description:
      "Coarse gram flour (besan) slow-roasted patiently in pure desi cow ghee until nutty and fragrant, hand-rolled with crunchy melon seeds and toasted almonds. Sealed in our signature golden-filigree box.",
    packagingTag: "Festive Box",
    packagingDescription:
      "Gram flour slow-roasted patiently in pure desi ghee, hand-rolled with crunchy melon seeds and presented in our royal Nenshi Besan Laddoo gift box.",
    packagingSpecs: {
      gheeGrade: "Pure cow ghee",
      nuts: "Crunchy almonds & melon seeds",
      textureScore: "Warm, grainy melt-in-mouth"
    },
    image: "/images/besan_laddu_luxury.webp",
    mobileImage: "/images/besan_laddu_luxury-560.webp",
    imageSrcSet: buildSrcSet("besan_laddu_luxury"),
    shareImage: "/images/share/besan-laddoo.jpg",
    metaDescription: "Besan Laddoo made with gram flour slow-roasted in pure cow ghee, with melon seeds and almonds.",
    imageWidth: 1024,
    imageHeight: 1024,
    altText: "Golden Nenshi Foods Besan Laddoo spheres made with pure cow ghee, melon seeds, and toasted almonds",
    packagingImage: "/images/besan_laddoo.webp",
    packagingMobileImage: "/images/besan_laddoo-640.webp",
    packagingWidth: 1536,
    packagingHeight: 1024,
    boxAltText: "Nenshi Foods Besan Laddoo royal golden-filigree gift box",
    accent: "#D97706",
    badge: "Festive Favorite",
    tastingHighlights: ["Pure Cow Ghee", "Coarse Gram Flour", "Toasted Almonds", "Melt-in-Mouth"],
    tastingNotes: {
      aroma: "Nutty roasted besan and pure cow ghee",
      texture: "Warm, grainy melt-in-mouth",
      sweetness: "Comforting, homemade sweetness",
      pairing: "Evening chai"
    },
    ingredients: ["Gram Flour (Besan)", "Pure Cow Ghee", "Raw Cane Sugar", "Melon Seeds", "Almonds"],
    dietary: ["100% Vegetarian", "No Preservatives"],
    shelfLife: "30 days sealed"
  }
];

// TODO (Content Team): Supply real photos of these four boxes. Until then they use Nenshi's own
// product photos, chosen to match each box's contents. Remove imageNote once a real photo is in.
const GIFT_BOX_IMAGE_NOTE = "Representative image";

// Actively sold luxury gift boxes — grounded in verified existing product catalog.
// TODO (Content Team): Confirm exact per-compartment piece counts and corporate/wedding MOQ for each gift box.
export const GIFT_BOXES = [
  {
    id: "the-heritage-box",
    slug: "the-heritage-box",
    url: "/gift-boxes/#the-heritage-box",
    name: "The Heritage Gift Box",
    titleHindi: "मिठाई उपहार डिब्बा",
    category: "Gift Boxes",
    categorySlug: "gift-boxes",
    inStock: true,
    priceINR: 3850,
    priceUSD: 58,
    weight: "1,000g · Assorted 9-Compartment Box",
    description:
      "A classic assortment of Kaju Katli, Milk Cake, Mawa Peda, and roasted almonds in a luxury gift box.",
    tagline: "For every special occasion",
    image: "/images/nenshi-box-milk-cake.webp",
    mobileImage: "/images/nenshi-box-milk-cake-640.webp",
    mobileImageWidth: 640,
    imageWidth: 1024,
    imageHeight: 682,
    imageNote: GIFT_BOX_IMAGE_NOTE,
    altText: "Nenshi Foods ivory and gold Milk Cake box, a representative image for The Heritage Gift Box",
    accent: "#9E742A",
    badge: "Popular Gift",
    tastingNotes: {
      aroma: "Cardamom, roasted nuts, and warm ghee",
      texture: "Contrasting textures from soft fudge to crisp nuts",
      sweetness: "Balanced variety of flavours",
      pairing: "First-flush Darjeeling or masala chai"
    },
    ingredients: ["Cashews", "Almonds", "Pistachios", "Cow Ghee", "Milk Khoya", "Saffron", "Cardamom"],
    dietary: ["100% Vegetarian", "Gluten-Free"],
    shelfLife: "25 days sealed"
  },
  {
    id: "the-festive-hamper",
    slug: "the-festive-hamper",
    url: "/gift-boxes/#the-festive-hamper",
    name: "The Festive Hamper",
    titleHindi: "उत्सव उपहार",
    category: "Gift Boxes",
    categorySlug: "gift-boxes",
    inStock: true,
    priceINR: 4600,
    priceUSD: 68,
    weight: "1,250g · Mithai & Dry Fruits",
    description:
      "Our grand celebration box. Filled with Kaju Katli, saffron sweets, roasted cashews, and pistachios.",
    tagline: "Made to share with family and friends",
    image: "/images/nenshi-box-kaju-katli.webp",
    mobileImage: "/images/nenshi-box-kaju-katli-640.webp",
    mobileImageWidth: 640,
    imageWidth: 1024,
    imageHeight: 682,
    imageNote: GIFT_BOX_IMAGE_NOTE,
    altText: "Nenshi Foods ivory and gold Kaju Katli box, a representative image for The Festive Hamper",
    accent: "#1A7A4A",
    badge: "Festive Collection",
    tastingNotes: {
      aroma: "Warm ghee, roasted cashews, and floral saffron",
      texture: "Delicate katli softness balanced with crunchy roasted dry fruits",
      sweetness: "Pleasing balance of sweet and savory nuts",
      pairing: "Masala Chai"
    },
    ingredients: ["Goan Cashews", "Pistachios", "Afghani Raisins", "Saffron Katli", "Silver Leaf"],
    dietary: ["100% Vegetarian", "Gluten-Free"],
    shelfLife: "30 days"
  },
  {
    id: "the-classic-treasury",
    slug: "the-classic-treasury",
    url: "/gift-boxes/#the-classic-treasury",
    name: "The Classic Mithai Box",
    titleHindi: "मिठाई का डिब्बा",
    category: "Gift Boxes",
    categorySlug: "gift-boxes",
    inStock: true,
    priceINR: 2950,
    priceUSD: 44,
    weight: "750g · 6 Rows of Sweets",
    description:
      "Six varieties of our best-loved sweets: Kaju Katli, pista barfi, Mysore pak, and dry fruit bites.",
    tagline: "Six sweets in one box",
    image: "/images/kaju_katli_luxury.webp",
    mobileImage: "/images/kaju_katli_luxury-560.webp",
    mobileImageWidth: 560,
    imageWidth: 1024,
    imageHeight: 1024,
    imageNote: GIFT_BOX_IMAGE_NOTE,
    altText: "Nenshi Foods Kaju Katli topped with silver vark, a representative image for The Classic Mithai Box",
    accent: "#0D9488",
    badge: "Family Favorite",
    tastingNotes: {
      aroma: "Almond, pistachio, and caramelized jaggery",
      texture: "Soft, crumbly, and chewy variety",
      sweetness: "Medium sweetness with rich nutty flavour",
      pairing: "Warm saffron milk or tea"
    },
    ingredients: ["Cashews", "Almonds", "Pistachios", "Cow Ghee", "Cardamom"],
    dietary: ["100% Vegetarian", "Gluten-Free"],
    shelfLife: "20 days"
  },
  {
    id: "the-celebration-suite",
    slug: "the-celebration-suite",
    url: "/gift-boxes/#the-celebration-suite",
    name: "The Celebration Box",
    titleHindi: "उत्सव उपहार बॉक्स",
    category: "Gift Boxes",
    categorySlug: "gift-boxes",
    inStock: true,
    priceINR: 5200,
    priceUSD: 78,
    weight: "1,200g · Two-Tier Gift Box",
    description:
      "A two-tier gift box with individually placed sweets, a greeting card, and our finest handcrafted mithai.",
    tagline: "Perfect for weddings and big celebrations",
    image: "/images/blog-slow-made-mithai.webp",
    mobileImage: "/images/blog-slow-made-mithai-800.webp",
    mobileImageWidth: 800,
    imageWidth: 1680,
    imageHeight: 944,
    imageNote: GIFT_BOX_IMAGE_NOTE,
    altText: "Plate of assorted Nenshi Foods mithai, a representative image for The Celebration Box",
    accent: "#1E3A8A",
    badge: "Wedding Favorite",
    tastingNotes: {
      aroma: "Damask rose, roasted nuts, and cardamom",
      texture: "Soft confections with rich, delicate centres",
      sweetness: "Refined, balanced sweetness",
      pairing: "Sparkling water or tea"
    },
    ingredients: ["Almonds", "Walnuts", "Rose Gulkand", "Cashews", "Pistachios"],
    dietary: ["100% Vegetarian", "Gluten-Free"],
    shelfLife: "21 days"
  }
];

// Combined canonical catalog
export const CONFECTIONS = [...SIGNATURE_MITHAI, ...GIFT_BOXES];

// Derived views for Homepage Showcase & Unboxing Ritual — 100% consistent IDs & pricing
export const SCROLL_SHOWCASE_SWEETS = SIGNATURE_MITHAI.map((item) => ({
  ...item,
  hindi: item.titleHindi,
  sub: item.showcaseSub,
  boxImage: item.packagingImage,
  boxMobileImage: item.packagingMobileImage,
  desc: item.description,
  tastingNotes: item.tastingHighlights
}));

export const UNBOXING_COMPARTMENTS = SIGNATURE_MITHAI.map((item) => ({
  id: item.id,
  slug: item.slug,
  url: item.url,
  number: item.number,
  name: item.name,
  sub: item.sub,
  tag: item.packagingTag,
  category: item.category,
  priceINR: item.priceINR,
  priceUSD: item.priceUSD,
  price500INR: item.price500INR,
  price500USD: item.price500USD,
  weight: item.weight,
  sizes: item.sizes,
  image: item.packagingImage,
  mobileImage: item.packagingMobileImage,
  imageWidth: item.packagingWidth,
  imageHeight: item.packagingHeight,
  altText: item.boxAltText,
  desc: item.packagingDescription,
  specs: item.packagingSpecs,
  color: item.accent
}));

export function getSignatureProductBySlug(slug) {
  return SIGNATURE_MITHAI.find((item) => item.slug === slug) || null;
}

export function getCartItemPayload(product, selectedSize = null, { usePackagingImage = false } = {}) {
  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
  const resolvedSize = hasSizes ? (selectedSize || product.sizes[0].size) : null;
  const sizeObj = hasSizes ? product.sizes.find((s) => s.size === resolvedSize) || product.sizes[0] : null;

  const id = resolvedSize ? `${product.id}-${resolvedSize}` : product.id;
  const name = resolvedSize ? `${product.name} (${resolvedSize} Box)` : product.name;
  const weight = sizeObj ? sizeObj.weight : product.weight || "Artisanal Box";
  const priceINR = sizeObj ? sizeObj.priceINR : product.priceINR;
  const priceUSD = sizeObj ? sizeObj.priceUSD : product.priceUSD;
  const image = usePackagingImage && product.packagingImage ? product.packagingImage : product.image;

  return {
    id,
    productId: product.id,
    name,
    category: product.category || "Traditional Indian Mithai",
    variant: resolvedSize || "Standard",
    weight,
    priceINR,
    priceUSD,
    image,
    url: product.url
  };
}

export const FIVE_CRAFTS = [
  {
    number: "01",
    title: "Stone-Ground Nuts",
    hindi: "मेवे की पिसाई",
    origin: "Goan Cashews & Almonds",
    description: "We grind our cashews and almonds slowly without adding water to keep their natural oils and flavour.",
    highlight: "65% pure nut solids in every piece"
  },
  {
    number: "02",
    title: "Slow-Cooked Milk",
    hindi: "धीमी आंच पर कढ़ा दूध",
    origin: "Pure Whole Cow Milk",
    description: "Our milk sweets are cooked for hours in heavy brass pans on a slow flame — no shortcuts.",
    highlight: "Hours of patient reduction"
  },
  {
    number: "03",
    title: "Pure Silver Vark",
    hindi: "चांदी वर्क",
    origin: "Certified Vegetarian Leaf",
    description: "100% vegetarian silver leaf, lab tested and certified safe.",
    highlight: "99.9% pure · 100% vegetarian"
  },
  {
    number: "04",
    title: "Traditional Ghee",
    hindi: "देसी घी",
    origin: "Pure Cow Ghee",
    description: "Pure ghee made from cow milk, giving every sweet a warm aroma and clean finish.",
    highlight: "Made with pure cow ghee"
  },
  {
    number: "05",
    title: "Made Fresh Daily",
    hindi: "रोज़ाना ताज़ा",
    origin: "Crafted in Small Batches",
    description: "Our halwais cook fresh sweets every morning in small batches — so you always get them at their best.",
    highlight: "Daily small-batch preparation"
  }
];
