import React, { useState, useEffect } from 'react';
import { Plus, Minus, Check, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { SIGNATURE_MITHAI, getCartItemPayload } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { trackViewItem } from '../utils/analytics';
import { Link } from '../router';

export default function ProductDetailPage({
  product,
  currency = 'INR',
  onAddToCart,
  onOpenCart
}) {
  const [selectedSize, setSelectedSize] = useState('250g');
  const [activeView, setActiveView] = useState('sweet');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    trackViewItem(product, selectedSize, currency);
  }, [product, selectedSize, currency]);

  const activeSizeObj = product.sizes.find((s) => s.size === selectedSize) || product.sizes[0];
  const unitPrice = currency === 'INR' ? activeSizeObj.priceINR : activeSizeObj.priceUSD;
  const totalPrice = unitPrice * quantity;
  const formattedTotal =
    currency === 'INR' ? `₹${totalPrice.toLocaleString('en-IN')}` : `$${totalPrice}`;

  const isBox = activeView === 'box' && Boolean(product.packagingImage);
  const displaySrc = isBox ? product.packagingImage : product.image;
  const displayMobileSrc = isBox ? product.packagingMobileImage : product.mobileImage;
  const displayAlt = isBox ? product.boxAltText : product.altText;
  const displayWidth = isBox ? product.packagingWidth : product.imageWidth;
  const displayHeight = isBox ? product.packagingHeight : product.imageHeight;

  const handleAddToBag = () => {
    const payload = getCartItemPayload(product, selectedSize, { usePackagingImage: isBox });
    onAddToCart(payload, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleOrderViaWhatsApp = () => {
    const payload = getCartItemPayload(product, selectedSize, { usePackagingImage: isBox });
    onAddToCart(payload, quantity);
    if (onOpenCart) onOpenCart();
  };

  const relatedSweets = SIGNATURE_MITHAI.filter((item) => item.id !== product.id);

  return (
    <div className="seo-page product-detail-page">
      <div className="container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><Link to="/mithai/">Signature Mithai</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <article className="pdp-grid">
          <div className="pdp-gallery-col">
            <div className="pdp-image-frame">
              <img
                src={displayMobileSrc || displaySrc}
                srcSet={
                  isBox
                    ? `${displayMobileSrc} 640w, ${displaySrc} ${displayWidth}w`
                    : product.imageSrcSet
                }
                sizes="(max-width: 767px) 92vw, 540px"
                width={displayWidth}
                height={displayHeight}
                alt={displayAlt}
                className="pdp-main-img"
                loading="eager"
                fetchPriority="high"
              />
              {product.badge && (
                <div className="product-badge font-royal">
                  <span>{isBox ? 'Official Gift Box' : product.badge}</span>
                </div>
              )}
            </div>

            {product.packagingImage && (
              <div className="pdp-view-switcher" role="group" aria-label="Product photo view">
                <button
                  type="button"
                  className={`pdp-view-btn ${!isBox ? 'active' : ''}`}
                  onClick={() => setActiveView('sweet')}
                >
                  Fresh Mithai
                </button>
                <button
                  type="button"
                  className={`pdp-view-btn ${isBox ? 'active' : ''}`}
                  onClick={() => setActiveView('box')}
                >
                  Sealed Gift Box
                </button>
              </div>
            )}

            <div className="pdp-packaging-note">
              <h2 className="pdp-mini-heading font-royal">Packaging &amp; Freshness</h2>
              <p className="font-serif">{product.packagingDescription}</p>
            </div>
          </div>

          <div className="pdp-info-col">
            <div className="pdp-eyebrow-row">
              <span className="pdp-hindi font-serif">{product.titleHindi}</span>
              <span className="veg-badge-inline">
                <span className="veg-stamp" aria-hidden="true" />
                <span>100% Pure Vegetarian</span>
              </span>
            </div>

            <h1 className="pdp-title font-royal">{product.name}</h1>
            <p className="pdp-subtitle font-serif">{product.tagline}</p>

            <div className="pdp-price-bar">
              <span className="pdp-price-amount font-royal">{formattedTotal}</span>
              <span className="pdp-price-meta">
                {activeSizeObj.weight} · {quantity > 1 ? `${quantity} boxes` : 'Fresh small-batch box'}
              </span>
            </div>

            <p className="pdp-description font-serif">{product.description}</p>

            <div className="pdp-variant-block">
              <span className="pdp-block-label font-royal">Select Box Size</span>
              <div className="pdp-size-grid">
                {product.sizes.map((s) => {
                  const sPrice = currency === 'INR' ? `₹${s.priceINR}` : `$${s.priceUSD}`;
                  const active = selectedSize === s.size;
                  return (
                    <button
                      key={s.size}
                      type="button"
                      className={`pdp-size-btn ${active ? 'active' : ''}`}
                      onClick={() => setSelectedSize(s.size)}
                      aria-pressed={active}
                    >
                      <span className="pdp-size-name font-royal">{s.size} Box</span>
                      <span className="pdp-size-sub">{s.weight}</span>
                      <span className="pdp-size-price font-royal">{sPrice}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pdp-actions-row">
              <div className="quantity-stepper pdp-stepper">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-number font-royal">{quantity}</span>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className={`btn-gold pdp-primary-cta ${added ? 'btn-acquired' : ''}`}
                onClick={handleAddToBag}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <Plus size={16} />
                    <span>Add to Bag · {formattedTotal}</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              className="btn-outline-gold pdp-whatsapp-cta"
              onClick={handleOrderViaWhatsApp}
            >
              <MessageCircle size={16} />
              <span>Add &amp; Confirm Order on WhatsApp</span>
            </button>

            <div className="pdp-order-note">
              <ShieldCheck size={16} />
              <span>
                Direct kitchen order via WhatsApp ({STORE_CONFIG.formattedPhone}). Cash on Delivery / UPI
                confirmed on WhatsApp. FSSAI Lic. No: {STORE_CONFIG.fssaiNumber}.
              </span>
            </div>

            <section className="pdp-spec-section" aria-labelledby="tasting-heading">
              <h2 id="tasting-heading" className="pdp-section-h2 font-royal">Tasting Notes</h2>
              <dl className="pdp-tasting-grid">
                <div className="tasting-item">
                  <dt className="tasting-key">Aroma</dt>
                  <dd className="tasting-val font-serif">{product.tastingNotes.aroma}</dd>
                </div>
                <div className="tasting-item">
                  <dt className="tasting-key">Palate Texture</dt>
                  <dd className="tasting-val font-serif">{product.tastingNotes.texture}</dd>
                </div>
                <div className="tasting-item">
                  <dt className="tasting-key">Sweetness Balance</dt>
                  <dd className="tasting-val font-serif">{product.tastingNotes.sweetness}</dd>
                </div>
                <div className="tasting-item">
                  <dt className="tasting-key">Best Enjoyed With</dt>
                  <dd className="tasting-val font-serif">{product.tastingNotes.pairing}</dd>
                </div>
              </dl>
            </section>

            <section className="pdp-spec-section" aria-labelledby="ingredients-heading">
              <h2 id="ingredients-heading" className="pdp-section-h2 font-royal">
                Ingredients, Dietary &amp; Shelf Life
              </h2>
              <p className="pdp-ingredients-text font-serif">
                <strong>Ingredients:</strong> {product.ingredients.join(' · ')}
              </p>
              <p className="pdp-shelflife-text font-serif">
                <strong>Shelf Life:</strong> {product.shelfLife}
              </p>
              <div className="pdp-dietary-chips">
                {product.dietary.map((badge) => (
                  <span key={badge} className="descriptor-note-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </article>

        <p className="blog-read-more">
          How we make it:{' '}
          <Link to="/blog/why-slow-made-mithai-tastes-better/">Why Slow-Made Mithai Tastes Better</Link>
        </p>

        <section className="seo-related-section" aria-labelledby="related-heading">
          <div className="seo-related-header">
            <h2 id="related-heading" className="seo-section-h2 font-royal">
              More Signature Mithai from Nenshi Foods
            </h2>
            <Link to="/mithai/" className="card-detail-link">
              <span>View All Signature Mithai</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="seo-related-grid">
            {relatedSweets.map((item) => (
              <article key={item.id} className="seo-related-card">
                <Link to={item.url} className="seo-related-img-wrap">
                  <img
                    src={item.mobileImage || item.image}
                    srcSet={item.imageSrcSet}
                    sizes="(max-width: 767px) 92vw, 380px"
                    width={item.imageWidth}
                    height={item.imageHeight}
                    alt={item.altText}
                    loading="lazy"
                  />
                </Link>
                <div className="seo-related-body">
                  <span className="product-hindi font-serif">{item.titleHindi}</span>
                  <h3 className="seo-related-title font-royal">
                    <Link to={item.url} className="product-title-link">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="seo-related-price">
                    From {currency === 'INR' ? `₹${item.priceINR}` : `$${item.priceUSD}`} (250g)
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
