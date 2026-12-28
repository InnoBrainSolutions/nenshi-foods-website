// ============================================================================
// NENSHI FOODS — BLOG ARTICLES
// Copy supplied by the client. To publish a new article, add an entry to
// BLOG_POSTS: routing, SEO tags, sitemap and the /blog/ listing follow from it.
//
// Rich text is a string, or an array mixing strings with:
//   { bold: 'text' }   { to: '/path/', label: 'text' }   { whatsapp: true }
// ============================================================================

import { STORE_CONFIG } from '../config/store';
import { SIGNATURE_MITHAI } from './products';

// Prices always come from the product registry so articles never go out of date.
function buildPriceRows(ingredientsBySlug) {
  return SIGNATURE_MITHAI.map((product) => [
    [{ to: product.url, label: product.name }],
    ingredientsBySlug[product.slug],
    `₹${product.priceINR}`,
    `₹${product.price500INR}`
  ]);
}

const PRICE_COLUMNS = ['Sweet', 'Key ingredients', '250g', '500g'];
const PRICE_NOTE = 'Website prices at the time of writing; prices may change.';
const ALLERGEN_CALLOUT = {
  type: 'callout',
  text: [
    { bold: 'Allergen information:' },
    ' Our sweets contain milk products and/or tree nuts (cashew, almond, pistachio). Please check the label before buying.'
  ]
};

export const BLOG_POSTS = [
  {
    slug: 'why-slow-made-mithai-tastes-better',
    url: '/blog/why-slow-made-mithai-tastes-better/',
    title: 'Why Slow-Made Mithai Tastes Better',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    shareImage: '/images/share/assorted-mithai.jpg',
    subtitle: 'A Nenshi Foods guide to traditional sweets, real ingredients and how to choose well',
    metaDescription:
      'A Nenshi Foods guide to slow-made mithai: how we grind nuts, reduce milk and roast besan in desi ghee, plus seven things to check before you buy.',
    image: {
      src: '/images/blog-slow-made-mithai.webp',
      mobileSrc: '/images/blog-slow-made-mithai-800.webp',
      width: 1680,
      height: 944,
      alt: 'Plate of Milk Cake, Kaju Katli and Mawa Peda beside saffron, cardamom and a brass pan of simmering milk'
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'Mithai marks a birthday, a wedding, a festival or a visit from family. Yet most of us buy it without knowing how it was made. At Nenshi Foods, our answer is simple and a little old-fashioned: we make our sweets slowly, in small batches, with ingredients you can name.'
      },
      {
        type: 'callout',
        title: 'Quick answer',
        text: 'Slow-made mithai is made in small batches, with real ingredients and patient cooking. At Nenshi Foods in Kukshi, Madhya Pradesh, we make sweets fresh every day in a dedicated vegetarian kitchen, with no artificial colours or flavours. We have been making sweets since 1968.'
      },
      { type: 'heading', text: 'What “slow-made” actually means' },
      {
        type: 'paragraph',
        text: 'Slow-made means something only when you can see the method. For us, nuts are ground without water, milk is reduced over a low flame for hours, and sweets are finished with care by our halwais. Each step shapes the texture, aroma and taste, so the process matters as much as the recipe.'
      },
      { type: 'heading', text: 'Nuts, ground patiently' },
      {
        type: 'paragraph',
        text: [
          'Our ',
          { to: '/mithai/kaju-katli/', label: 'Kaju Katli' },
          ' is made with whole Goan cashews (65%), cane sugar, pure cow ghee, Kashmiri saffron and edible silver vark. We grind the cashews slowly and without water, which keeps their natural oils and flavour and helps give the katli its soft, melt-in-the-mouth texture. Our silver vark is 100% vegetarian, lab tested and certified safe.'
        ]
      },
      { type: 'heading', text: 'Milk, cooked for hours' },
      {
        type: 'paragraph',
        text: 'Our milk sweets are cooked for hours over a low flame in heavy brass pans. Slow cooking gently browns the milk solids and gives a deeper, caramel-like flavour.'
      },
      {
        type: 'paragraph',
        text: [
          { to: '/mithai/milk-cake/', label: 'Milk Cake' },
          ' is made by reducing full-cream cow milk with raw cane sugar into golden mawa, finished with green cardamom and pistachios. For ',
          { to: '/mithai/mawa-peda/', label: 'Mawa Peda' },
          ', we gently roast cow-milk khoya with cane sugar and cardamom, hand-stamp each peda and finish it with pistachios.'
        ]
      },
      { type: 'heading', text: 'Ghee, the heart of the laddoo' },
      {
        type: 'paragraph',
        text: [
          'Our ',
          { to: '/mithai/besan-laddoo/', label: 'Besan Laddoo' },
          ' begins with gram flour slow-roasted in pure cow desi ghee until fragrant and nutty. It is sweetened with raw cane sugar and hand-rolled with melon seeds and toasted almonds.'
        ]
      },
      { type: 'heading', text: 'Since 1968' },
      {
        type: 'paragraph',
        text: 'Nenshi Foods has been making traditional sweets for nearly six decades. At the heart of our story is master halwai Ramkishan Nenshi, and the belief that good mithai should not be rushed. Nenshi Foods is also a DPIIT recognised startup under Startup India.'
      },
      { type: 'heading', text: 'Seven things to check before you buy mithai' },
      {
        type: 'ordered-list',
        items: [
          [{ bold: 'Read the ingredients.' }, ' Look for real milk, whole nuts and desi ghee where the recipe calls for them.'],
          [{ bold: 'Ask about the kitchen.' }, ' A dedicated vegetarian kitchen matters to many families.'],
          [{ bold: 'Check freshness.' }, ' Ask when the sweets were made.'],
          [{ bold: 'Check colours and flavours.' }, ' We use no synthetic dyes or chemical essences.'],
          [{ bold: 'Check the silver vark.' }, ' It should be vegetarian and certified.'],
          [{ bold: 'Find the FSSAI licence number.' }, ` Ours is ${STORE_CONFIG.fssaiNumber}.`],
          [{ bold: 'Check the packaging.' }, ' An airtight inner tray helps keep sweets fresh. Our packaging is recyclable.']
        ]
      },
      { type: 'heading', text: 'Our signature mithai at a glance' },
      {
        type: 'table',
        caption: 'Signature mithai ingredients and prices',
        columns: PRICE_COLUMNS,
        rows: buildPriceRows({
          'kaju-katli': 'Goan cashews (65%), cane sugar, pure cow ghee, Kashmiri saffron, silver vark',
          'milk-cake': 'Full-cream cow milk, raw cane sugar, green cardamom, pistachios',
          'mawa-peda': 'Cow-milk khoya, cane sugar, green cardamom, pistachios',
          'besan-laddoo': 'Gram flour, pure cow ghee, raw cane sugar, melon seeds, almonds'
        }),
        note: PRICE_NOTE
      },
      ALLERGEN_CALLOUT,
      { type: 'heading', text: 'Frequently asked questions' },
      {
        type: 'faq',
        items: [
          {
            question: 'Is Nenshi Foods vegetarian?',
            answer: 'Yes. All our sweets are made in a dedicated vegetarian kitchen, and our silver vark is vegetarian.'
          },
          {
            question: 'Do you use artificial colours or flavours?',
            answer: 'No. We use no synthetic dyes or chemical essences.'
          },
          {
            question: 'Do you offer gift boxes?',
            answer: [
              'Yes. You can choose ',
              { to: '/gift-boxes/', label: 'gift boxes' },
              ' for festivals, weddings and family occasions on our website.'
            ]
          },
          {
            question: 'Where are you located?',
            answer: 'New Bus Stand, in front of Sai Mandir, Kukshi, District Dhar, Madhya Pradesh 454331.'
          },
          {
            question: 'How can I order?',
            answer: ['Order at ', { to: '/', label: 'nenshifoods.in' }, ' or message us on ', { whatsapp: true }, '.']
          }
        ]
      },
      { type: 'heading', text: 'Taste the difference slow makes' },
      {
        type: 'paragraph',
        text: [
          { bold: 'Made slow, made right.' },
          ' Whether you are choosing a box for a festival, a sweet for a family visit or a gift for someone who notices details, start with the ingredients and the kitchen. Then taste.'
        ]
      }
    ]
  },
  {
    slug: 'sweet-showcase-four-slow-crafted-classics',
    url: '/blog/sweet-showcase-four-slow-crafted-classics/',
    title: 'Inside Our Sweet Showcase: Four Slow-Crafted Classics',
    seoTitle: 'Our Sweet Showcase: 4 Slow-Crafted Classics',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    shareImage: '/images/share/four-sweets.jpg',
    byline: 'By Nenshi Foods Editorial Team · Craft & Gifting · 3 minute read',
    metaDescription:
      'Meet the four classics in the Nenshi Foods Sweet Showcase: Kaju Katli, Milk Cake, Mawa Peda and Besan Laddoo, with ingredients, prices and storage tips.',
    // The client supplied no photo for this article, so it shows the four product photos.
    image: null,
    blocks: [
      {
        type: 'paragraph',
        text: 'Festive tables and gifting trends change every year, yet the mithai boxes people reach for first rarely do. Good mithai is about patience, pure desi ghee and honest ingredients that speak for themselves.'
      },
      {
        type: 'paragraph',
        text: 'Our Sweet Showcase brings together four timeless Indian favourites: Kaju Katli, Milk Cake, Mawa Peda and Besan Laddoo. We make them in small batches with traditional techniques, for rich aroma, balanced sweetness and distinct texture.'
      },
      { type: 'product-photos' },
      { type: 'heading', text: 'The four pillars of our Sweet Showcase' },
      {
        type: 'table',
        caption: 'Texture, craft and best use of each signature sweet',
        columns: ['Sweet', 'Texture and flavour', 'Craft detail', 'Ideal for'],
        rows: [
          [
            [{ to: '/mithai/kaju-katli/', label: 'Kaju Katli' }],
            'Silky, melt-in-the-mouth, clean cashew sweetness',
            'Slow-ground whole cashews, topped with lab-tested silver vark',
            'Festivals, weddings and corporate gifting'
          ],
          [
            [{ to: '/mithai/milk-cake/', label: 'Milk Cake' }],
            'Grainy, caramelised, soft and rich',
            'Milk slowly simmered to a natural golden depth',
            'Family gatherings and dessert'
          ],
          [
            [{ to: '/mithai/mawa-peda/', label: 'Mawa Peda' }],
            'Soft yet firm, with cardamom aroma',
            'Gently roasted mawa, shaped by hand',
            'Pooja trays and thank-you boxes'
          ],
          [
            [{ to: '/mithai/besan-laddoo/', label: 'Besan Laddoo' }],
            'Nutty, crumbly, toasted richness',
            'Gram flour roasted slowly in pure desi ghee',
            'Everyday treats and tea time'
          ]
        ]
      },
      { type: 'heading', text: 'Why traditional craft matters' },
      {
        type: 'paragraph',
        text: 'Shortcuts can affect taste and texture. Grinding nuts too fast can release their oils and turn them pasty, and rushed milk has less time to develop the caramel notes that make a good Milk Cake.'
      },
      {
        type: 'paragraph',
        text: 'Our kitchen takes the slower route: real ingredients, slow reduction in brass pans and pure desi ghee. Where tradition calls for it, we finish with vegetarian, lab-tested silver vark.'
      },
      { type: 'heading', text: 'Ingredients and prices' },
      {
        type: 'table',
        caption: 'Signature mithai ingredients and prices',
        columns: PRICE_COLUMNS,
        rows: buildPriceRows({
          'kaju-katli': 'Goan cashews, cane sugar, pure cow ghee, Kashmiri saffron, silver vark',
          'milk-cake': 'Full-cream cow milk, raw cane sugar, green cardamom, pistachios',
          'mawa-peda': 'Cow-milk khoya, cane sugar, green cardamom, pistachios',
          'besan-laddoo': 'Gram flour, pure cow ghee, raw cane sugar, melon seeds, almonds'
        }),
        note: PRICE_NOTE
      },
      ALLERGEN_CALLOUT,
      { type: 'heading', text: 'How to choose the right box' },
      {
        type: 'paragraph',
        text: [{ bold: '250g box:' }, ' For personal tasting, small thank-you gifts or trying a new favourite.']
      },
      {
        type: 'paragraph',
        text: [
          { bold: '500g box:' },
          ' For sharing at home or visiting relatives. For assorted sweets, see our ',
          { to: '/gift-boxes/', label: 'Gift Boxes' },
          '.'
        ]
      },
      {
        type: 'paragraph',
        text: [
          { bold: 'Wedding and bulk orders:' },
          ' Message us for weddings, celebrations and corporate gifting.'
        ]
      },
      { type: 'heading', text: 'Frequently asked questions' },
      {
        type: 'faq',
        items: [
          {
            question: 'How should I store desi ghee mithai at home?',
            answer:
              'Keep it in an airtight container, in a cool, dry place away from sunlight. Refrigerate Milk Cake and Mawa Peda in warm weather and bring them to room temperature before serving. Follow the storage date on the pack.'
          },
          {
            question: 'Which sweets are good for out-of-town gifting?',
            answer:
              'Kaju Katli and Besan Laddoo hold their shape well, so they are good choices for longer journeys.'
          }
        ]
      },
      {
        type: 'callout',
        text: [
          { bold: 'Explore the fresh batch:' },
          ' Visit our ',
          { to: '/#sweet-showcase', label: 'Sweet Showcase' },
          ' or message us on ',
          { whatsapp: true },
          '.'
        ]
      }
    ]
  }
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}
