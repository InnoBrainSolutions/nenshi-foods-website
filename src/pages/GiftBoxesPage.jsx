import React, { useState } from 'react';
import { Plus, Check, Eye, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { GIFT_BOXES, getCartItemPayload } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { trackWhatsAppContact } from '../utils/analytics';
import { Link } from '../router';

export default function GiftBoxesPage({ currency = 'INR', onSelectProduct, onAddToCart }) {
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (box) => {
    onAddToCart(getCartItemPayload(box));
    setAddedId(box.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="seo-page">
      <div className="container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">Luxury Gift Boxes</li>
          </ol>
        </nav>

        <header className="seo-page-hero text-center">
          <span className="clean-section-eyebrow">FESTIVE &amp; WEDDING GIFTING</span>
          <h1 className="seo-page-h1 font-royal">Luxury Indian Mithai Gift Boxes</h1>
          <p className="clean-section-lead font-serif">
            Four curated mithai and dry fruit gift boxes handcrafted in pure cow ghee and sealed fresh for
            festivals, weddings, and family celebrations. Order directly via WhatsApp with complimentary gift note options.
          </p>
        </header>

        <section aria-labelledby="giftboxes-grid-heading" className="seo-section-block">
          <h2 id="giftboxes-grid-heading" className="sr-only">All Four Luxury Gift Boxes</h2>
          <div className="giftbox-catalog-grid">
            {GIFT_BOXES.map((box, idx) => {
              const price =
                currency === 'INR'
                  ? `₹${box.priceINR.toLocaleString('en-IN')}`
                  : `$${box.priceUSD}`;

              return (
                <article key={box.id} id={box.id} className="giftbox-card">
                  <div className="giftbox-media">
                    <img
                      src={box.mobileImage || box.image}
                      srcSet={box.mobileImage ? `${box.mobileImage} ${box.mobileImageWidth}w, ${box.image} ${box.imageWidth}w` : undefined}
                      sizes="(max-width: 767px) 92vw, 480px"
                      width={box.imageWidth}
                      height={box.imageHeight}
                      alt={box.altText}
                      className="giftbox-img"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : undefined}
                    />
                    {box.badge && (
                      <div className="product-badge font-royal">
                        <span>{box.badge}</span>
                      </div>
                    )}
                    <div className="product-veg-mark">
                      <span className="veg-stamp" role="img" aria-label="100% Pure Vegetarian" />
                    </div>
                    {box.imageNote && <span className="image-note">{box.imageNote}</span>}
                  </div>

                  <div className="giftbox-body">
                    <div className="product-meta-row">
                      <span className="product-hindi font-serif">{box.titleHindi}</span>
                      <span className="product-weight">{box.weight}</span>
                    </div>

                    <h3 className="giftbox-title font-royal">{box.name}</h3>
                    <p className="giftbox-desc font-serif">{box.description}</p>

                    <div className="giftbox-specs">
                      <p className="font-serif">
                        <strong>Ingredients:</strong> {box.ingredients.join(' · ')}
                      </p>
                      <p className="font-serif">
                        <strong>Shelf Life:</strong> {box.shelfLife}
                      </p>
                    </div>

                    <div className="pdp-dietary-chips">
                      {box.dietary.map((d) => (
                        <span key={d} className="descriptor-note-badge">
                          {d}
                        </span>
                      ))}
                    </div>

                    <div className="giftbox-footer">
                      <div className="product-pricing">
                        <span className="price-label">Gift Box Price</span>
                        <span className="price-value font-royal">{price}</span>
                      </div>

                      <div className="giftbox-btn-group">
                        <button
                          type="button"
                          className="btn-outline-gold giftbox-inspect-btn"
                          onClick={() => onSelectProduct(box)}
                        >
                          <Eye size={15} />
                          <span>Details</span>
                        </button>
                        <button
                          type="button"
                          className={`btn-acquire ${addedId === box.id ? 'btn-acquired' : ''}`}
                          onClick={() => handleAdd(box)}
                          aria-label={`Add ${box.name} to bag`}
                        >
                          {addedId === box.id ? (
                            <>
                              <Check size={16} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={16} />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="seo-crosslink-banner" aria-labelledby="bulk-gifting-heading">
          <div>
            <span className="clean-section-eyebrow">WEDDING &amp; CORPORATE ORDERS</span>
            <h2 id="bulk-gifting-heading" className="seo-section-h2 font-royal">
              Planning Bulk Festive or Wedding Gift Boxes?
            </h2>
            <p className="seo-body-copy font-serif">
              Speak directly with our Kukshi kitchen team on WhatsApp ({STORE_CONFIG.formattedPhone}) for
              fresh batch scheduling, custom greeting notes, and assortment coordination.
            </p>
          </div>
          <div className="seo-banner-actions">
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                'Hello Nenshi Foods! I would like to inquire about luxury mithai gift boxes.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              onClick={() => trackWhatsAppContact('gift_boxes_inquiry')}
            >
              <MessageCircle size={16} />
              <span>Inquire on WhatsApp</span>
            </a>
            <Link to="/mithai/" className="card-detail-link">
              <span>Explore Individual Signature Mithai</span>
              <ArrowRight size={14} />
            </Link>
            <div className="seo-trust-pill">
              <ShieldCheck size={16} />
              <span>FSSAI Lic. No: {STORE_CONFIG.fssaiNumber}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
