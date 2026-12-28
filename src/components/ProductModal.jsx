import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, ArrowRight } from 'lucide-react';
import { getCartItemPayload } from '../data/products';
import { trackViewItem } from '../utils/analytics';
import { Link } from '../router';

export default function ProductModal({ product, initialSize = '250g', currency, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeView, setActiveView] = useState('sweet');
  const [selectedSize, setSelectedSize] = useState(initialSize || '250g');

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeSize = product.sizes?.find((s) => s.size === selectedSize) || product.sizes?.[0];
  const unitPrice = activeSize
    ? (currency === "INR" ? activeSize.priceINR : activeSize.priceUSD)
    : (currency === "INR" ? product.priceINR : product.priceUSD);
  const totalPrice = unitPrice * quantity;
  const formattedPrice = currency === "INR" ? `₹${totalPrice.toLocaleString('en-IN')}` : `$${totalPrice}`;

  const isBox = activeView === 'box' && Boolean(product.packagingImage);
  const currentDisplayImage = isBox ? product.packagingImage : product.image;
  const currentAlt = isBox && product.boxAltText ? product.boxAltText : (product.altText || product.name);

  const handleSizeChange = (size) => {
    setSelectedSize(size);
    trackViewItem(product, size, currency);
  };

  const handleAdd = () => {
    onAddToCart(
      getCartItemPayload(product, activeSize ? activeSize.size : null, {
        usePackagingImage: isBox
      }),
      quantity
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close product detail modal">
          <X size={20} />
        </button>

        <div className="modal-inner-grid">
          <div className="modal-visual-pane">
            <div className="modal-image-wrapper">
              <img
                src={currentDisplayImage}
                alt={currentAlt}
                width={isBox ? product.packagingWidth : product.imageWidth}
                height={isBox ? product.packagingHeight : product.imageHeight}
                className="modal-image"
              />
              {product.badge && (
                <div className="modal-badge font-royal">
                  <span>{isBox ? 'Official Gift Box' : product.badge}</span>
                </div>
              )}
              {product.imageNote && <span className="image-note">{product.imageNote}</span>}
            </div>

            {product.packagingImage && (
              <div className="modal-view-switcher">
                <button
                  type="button"
                  className={`modal-switch-btn ${activeView === 'sweet' ? 'active' : ''}`}
                  onClick={() => setActiveView('sweet')}
                  data-magnetic
                >
                  Fresh Mithai
                </button>
                <button
                  type="button"
                  className={`modal-switch-btn ${activeView === 'box' ? 'active' : ''}`}
                  onClick={() => setActiveView('box')}
                  data-magnetic
                >
                  Gift Box Packaging
                </button>
              </div>
            )}

            <div className="modal-veg-row">
              <span className="veg-stamp" aria-hidden="true" />
              <span className="modal-veg-text font-serif">100% Pure Vegetarian</span>
            </div>
          </div>

          <div className="modal-content-pane">
            <div className="modal-header">
              <span className="modal-hindi font-serif">{product.titleHindi}</span>
              <h2 id="modal-product-title" className="modal-title font-royal">{product.name}</h2>
              <span className="modal-weight">{activeSize ? activeSize.weight : product.weight}</span>
            </div>

            {product.sizes && (
              <div className="modal-size-picker">
                <span className="size-picker-label font-royal">Select Box Size:</span>
                <div className="size-picker-options">
                  {product.sizes.map((s) => {
                    const sPrice = currency === "INR" ? `₹${s.priceINR}` : `$${s.priceUSD}`;
                    const isSelected = selectedSize === s.size;
                    return (
                      <button
                        key={s.size}
                        type="button"
                        className={`size-picker-chip ${isSelected ? 'active' : ''}`}
                        onClick={() => handleSizeChange(s.size)}
                        data-magnetic
                      >
                        <span className="size-chip-weight font-royal">{s.size} Box</span>
                        <span className="size-chip-price font-serif">{sPrice}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="modal-description font-serif">{product.description}</p>

            {product.tastingNotes && (
              <div className="modal-tasting-grid">
                <div className="tasting-item">
                  <span className="tasting-key">Aroma</span>
                  <span className="tasting-val font-serif">{product.tastingNotes.aroma}</span>
                </div>
                <div className="tasting-item">
                  <span className="tasting-key">Palate Texture</span>
                  <span className="tasting-val font-serif">{product.tastingNotes.texture}</span>
                </div>
                <div className="tasting-item">
                  <span className="tasting-key">Sweetness Balance</span>
                  <span className="tasting-val font-serif">{product.tastingNotes.sweetness}</span>
                </div>
                <div className="tasting-item">
                  <span className="tasting-key">Best Enjoyed With</span>
                  <span className="tasting-val font-serif">{product.tastingNotes.pairing}</span>
                </div>
              </div>
            )}

            <div className="modal-ingredients-block">
              <h3 className="block-label font-royal">KEY INGREDIENTS</h3>
              <p className="ingredients-list font-serif">
                {product.ingredients?.join(' · ') || "Goan Cashews, Cane Sugar, Pure Cow Ghee, Silver Leaf."}
              </p>
            </div>

            {product.shelfLife && (
              <div className="modal-shelflife">
                <span className="shelflife-label">Shelf Life:</span>
                <span className="shelflife-text font-serif">{product.shelfLife}</span>
              </div>
            )}

            <div className="modal-action-row">
              <div className="quantity-stepper">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-number font-royal">{quantity}</span>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className={`btn-gold modal-add-btn ${added ? 'btn-acquired' : ''}`}
                onClick={handleAdd}
              >
                {added ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · {formattedPrice}</span>
                )}
              </button>
            </div>

            {product.url && !product.url.includes('#') && (
              <div style={{ marginTop: '0.85rem' }}>
                <Link to={product.url} className="card-detail-link" onClick={onClose}>
                  <span>Open Full {product.name} Page</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
