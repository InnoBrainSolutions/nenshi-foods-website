import React, { useState } from 'react';
import { UNBOXING_COMPARTMENTS, getCartItemPayload } from '../data/products';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from '../router';

export default function UnboxingSection({ currency = "INR", onQuickAdd }) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedSize, setSelectedSize] = useState('250g');
  const current = UNBOXING_COMPARTMENTS[activeTab];
  const [boxTilt, setBoxTilt] = useState({ x: 0, y: 0 });

  const activePriceINR = selectedSize === '500g' ? (current.price500INR || 300) : (current.priceINR || 150);
  const activePriceUSD = selectedSize === '500g' ? (current.price500USD || 5) : (current.priceUSD || 3);
  const formatted250Price = currency === "INR" ? `₹${current.priceINR}` : `$${current.priceUSD}`;
  const formatted500Price = currency === "INR" ? `₹${current.price500INR || 300}` : `$${current.price500USD || 5}`;
  const formattedActivePrice = currency === "INR" ? `₹${activePriceINR}` : `$${activePriceUSD}`;

  const handleBoxMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setBoxTilt({ x, y });
  };

  const handleBoxMouseLeave = () => {
    setBoxTilt({ x: 0, y: 0 });
  };

  return (
    <section id="unboxing" className="unboxing-section">
      <div className="container">
        <div className="clean-section-header text-center reveal-on-scroll">
          <span className="clean-section-eyebrow">PACKAGING</span>
          <h2 className="clean-section-title font-royal">Freshly made. Carefully packed.</h2>
          <p className="clean-section-lead font-serif">
            Every box is packed so your sweets reach you just as fresh and fragrant as they left our kitchen.
          </p>
        </div>

        <div className="unboxing-clean-wrapper reveal-on-scroll">
          <div className="clean-compartment-tabs" role="tablist" aria-label="Sealed mithai packaging boxes" data-cursor="drag">
            {UNBOXING_COMPARTMENTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                data-magnetic
                aria-selected={activeTab === idx}
                className={`clean-tab-link ${activeTab === idx ? 'clean-tab-active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                <span className="tab-idx">{item.number}</span>
                <span className="tab-label font-royal">{item.name}</span>
              </button>
            ))}
          </div>

          <div className="clean-showcase-card">
            <div className="clean-showcase-grid" key={current.id}>
              <div className="clean-showcase-text">
                <span className="clean-showcase-tag font-serif">{current.sub}</span>
                <h3 className="clean-showcase-title font-royal">
                  <Link to={current.url} className="product-title-link">{current.name}</Link>
                </h3>
                <p className="clean-showcase-desc font-serif">{current.desc}</p>

                <div className="unboxing-size-picker">
                  <span className="unboxing-size-label font-royal">Select Weight:</span>
                  <div className="unboxing-size-btns">
                    <button
                      type="button"
                      className={`unboxing-size-btn ${selectedSize === '250g' ? 'active' : ''}`}
                      onClick={() => setSelectedSize('250g')}
                    >
                      <span>250g Box</span>
                      <span className="unboxing-size-price">{formatted250Price}</span>
                    </button>
                    <button
                      type="button"
                      className={`unboxing-size-btn ${selectedSize === '500g' ? 'active' : ''}`}
                      onClick={() => setSelectedSize('500g')}
                    >
                      <span>500g Box</span>
                      <span className="unboxing-size-price">{formatted500Price}</span>
                    </button>
                  </div>
                </div>

                <div className="clean-showcase-action" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn-clean-primary"
                    data-magnetic
                    onClick={() => onQuickAdd(getCartItemPayload(current, selectedSize))}
                  >
                    <Plus size={15} aria-hidden="true" />
                    <span>Add to Bag · {formattedActivePrice}</span>
                  </button>
                  <Link to="/gift-boxes/" className="card-detail-link" style={{ marginTop: 0 }}>
                    <span>View Assorted Gift Boxes</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className="clean-showcase-media"
                onMouseMove={handleBoxMouseMove}
                onMouseLeave={handleBoxMouseLeave}
              >
                <div
                  className="clean-media-frame"
                  style={{
                    transform: `perspective(900px) rotateY(${boxTilt.x * 6}deg) rotateX(${-boxTilt.y * 6}deg)`,
                    transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <img
                    src={current.mobileImage || current.image}
                    srcSet={current.mobileImage ? `${current.mobileImage} 640w, ${current.image} ${current.imageWidth}w` : undefined}
                    sizes="(max-width: 767px) 92vw, 520px"
                    width={current.imageWidth}
                    height={current.imageHeight}
                    alt={current.altText}
                    className="clean-showcase-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="box-specular-sheen"
                    aria-hidden="true"
                    style={{
                      opacity: Math.abs(boxTilt.x) + Math.abs(boxTilt.y) > 0.05 ? 0.35 : 0,
                      transform: `translate(${boxTilt.x * 30}%, ${boxTilt.y * 30}%)`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
