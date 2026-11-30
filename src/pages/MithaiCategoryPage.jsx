import React, { useState } from 'react';
import { Plus, Check, ArrowRight, Eye, ShieldCheck } from 'lucide-react';
import { SIGNATURE_MITHAI, getCartItemPayload } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { Link } from '../router';

export default function MithaiCategoryPage({ currency = 'INR', onSelectProduct, onAddToCart }) {
  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (product, e) => {
    e.stopPropagation();
    const size = selectedSizes[product.id] || '250g';
    onAddToCart(getCartItemPayload(product, size));
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="seo-page">
      <div className="container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">Signature Mithai</li>
          </ol>
        </nav>

        <header className="seo-page-hero text-center">
          <span className="clean-section-eyebrow">NENSHI FOODS · EST. 1968</span>
          <h1 className="seo-page-h1 font-royal">Signature Traditional Indian Mithai</h1>
          <p className="clean-section-lead font-serif">
            Handcrafted daily in small batches using whole Goan cashews, slow-reduced full-cream cow milk,
            pure desi cow ghee, and 100% vegetarian silver vark. Order fresh boxes directly via WhatsApp.
          </p>
        </header>

        <section aria-labelledby="mithai-grid-heading" className="seo-section-block">
          <h2 id="mithai-grid-heading" className="sr-only">Our Four Signature Sweets</h2>
          <div className="collection-grid">
            {SIGNATURE_MITHAI.map((product) => {
              const activeSizeKey = selectedSizes[product.id] || '250g';
              const sizeObj = product.sizes.find((s) => s.size === activeSizeKey) || product.sizes[0];
              const price =
                currency === 'INR'
                  ? `₹${sizeObj.priceINR.toLocaleString('en-IN')}`
                  : `$${sizeObj.priceUSD}`;

              return (
                <article key={product.id} className="product-card seo-product-card">
                  <div className="product-image-container">
                    <Link to={product.url} className="product-card-img-link">
                      <img
                        src={product.mobileImage || product.image}
                        srcSet={product.mobileImage ? `${product.mobileImage} 560w, ${product.image} 1024w` : undefined}
                        sizes="(max-width: 767px) 92vw, 300px"
                        width={product.imageWidth}
                        height={product.imageHeight}
                        alt={product.altText}
                        className="product-image"
                        loading={product.number === '01' ? 'eager' : 'lazy'}
                        fetchPriority={product.number === '01' ? 'high' : undefined}
                      />
                    </Link>

                    {product.badge && (
                      <div className="product-badge font-royal">
                        <span>{product.badge}</span>
                      </div>
                    )}

                    <div className="product-veg-mark">
                      <span className="veg-stamp" role="img" aria-label="100% Pure Vegetarian" />
                    </div>

                    <div className="image-hover-action">
                      <button
                        type="button"
                        className="inspect-btn font-sans"
                        onClick={() => onSelectProduct(product, activeSizeKey)}
                      >
                        <Eye size={15} />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  <div className="product-details">
                    <div className="product-meta-row">
                      <span className="product-hindi font-serif">{product.titleHindi}</span>
                      <span className="product-weight">{sizeObj.weight}</span>
                    </div>

                    <h3 className="product-name font-royal">
                      <Link to={product.url} className="product-title-link">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="product-desc font-serif">{product.tagline}</p>

                    <div className="product-size-row">
                      <span className="size-row-label">Box Size:</span>
                      <div className="size-row-chips">
                        {product.sizes.map((s) => (
                          <button
                            key={s.size}
                            type="button"
                            className={`size-mini-chip ${activeSizeKey === s.size ? 'active' : ''}`}
                            onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: s.size }))}
                          >
                            <span>{s.size}</span>
                            <span className="mini-chip-price">
                              {currency === 'INR' ? `₹${s.priceINR}` : `$${s.priceUSD}`}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="product-footer-row">
                      <div className="product-pricing">
                        <span className="price-label">Price ({activeSizeKey})</span>
                        <span className="price-value font-royal">{price}</span>
                      </div>

                      <button
                        type="button"
                        className={`btn-acquire ${addedId === product.id ? 'btn-acquired' : ''}`}
                        onClick={(e) => handleAdd(product, e)}
                        aria-label={`Add ${product.name} ${activeSizeKey} box to bag`}
                      >
                        {addedId === product.id ? (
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

                    <Link to={product.url} className="card-detail-link">
                      <span>View {product.name} Ingredients &amp; Details</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="compare-heading" className="seo-comparison-section">
          <h2 id="compare-heading" className="seo-section-h2 font-royal">
            Compare Weights, Pricing &amp; Shelf Life
          </h2>
          <div className="seo-table-scroll">
            <table className="seo-comparison-table">
              <thead>
                <tr>
                  <th scope="col">Mithai</th>
                  <th scope="col">250g Box</th>
                  <th scope="col">500g Box</th>
                  <th scope="col">Key Ingredients</th>
                  <th scope="col">Shelf Life</th>
                </tr>
              </thead>
              <tbody>
                {SIGNATURE_MITHAI.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <Link to={item.url} className="table-product-link">
                        <strong>{item.name}</strong> ({item.titleHindi})
                      </Link>
                    </td>
                    <td>₹{item.priceINR}</td>
                    <td>₹{item.price500INR}</td>
                    <td>{item.ingredients.slice(0, 3).join(', ')}</td>
                    <td>{item.shelfLife}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="seo-crosslink-banner" aria-labelledby="gift-banner-heading">
          <div>
            <span className="clean-section-eyebrow">FESTIVE &amp; WEDDING GIFTING</span>
            <h2 id="gift-banner-heading" className="seo-section-h2 font-royal">
              Looking for Assorted Mithai Gift Boxes?
            </h2>
            <p className="seo-body-copy font-serif">
              Explore our four luxury gift boxes — from 750g assorted family boxes to 1,250g festive hampers —
              sealed fresh at our FSSAI-certified kitchen (Lic. No: {STORE_CONFIG.fssaiNumber}).
            </p>
          </div>
          <div className="seo-banner-actions">
            <Link to="/gift-boxes/" className="btn-gold">
              <span>Explore Luxury Gift Boxes</span>
              <ArrowRight size={16} />
            </Link>
            <div className="seo-trust-pill">
              <ShieldCheck size={16} />
              <span>100% Pure Vegetarian · Direct WhatsApp Ordering</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
