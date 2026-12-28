import React, { useRef, useState, useEffect } from 'react';
import { SCROLL_SHOWCASE_SWEETS, getCartItemPayload } from '../data/products';
import { ArrowRight, Plus, Award, ChevronDown } from 'lucide-react';
import { Link } from '../router';

export default function ScrollSweetShowcase({ currency = "INR", onQuickAdd }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState('sweet');
  const [selectedSize, setSelectedSize] = useState('250g');
  const isTransitioningRef = useRef(false);
  const wheelDrivenRef = useRef(false);
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sParam = params.get('sweet');
    const vParam = params.get('view');
    if (sParam === null && vParam !== 'box') return;

    const raf = window.requestAnimationFrame(() => {
      if (sParam !== null && !Number.isNaN(parseInt(sParam, 10))) {
        const idx = Math.max(0, Math.min(SCROLL_SHOWCASE_SWEETS.length - 1, parseInt(sParam, 10)));
        setActiveIndex(idx);
        activeIndexRef.current = idx;
        setScrollProgress(idx / (SCROLL_SHOWCASE_SWEETS.length - 1));
      }
      if (vParam === 'box') {
        setViewMode('box');
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const handleStageMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({ x: normX, y: normY });
  };

  const handleStageMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleWheel = (event) => {
      if (!window.matchMedia('(pointer: fine)').matches) return;

      const isAtTop = window.scrollY <= 15;
      const direction = event.deltaY > 0 ? 1 : -1;
      const currentIndex = activeIndexRef.current;
      const numSweets = SCROLL_SHOWCASE_SWEETS.length;

      if (direction > 0) {
        if (isAtTop) {
          if (currentIndex < numSweets - 1) {
            event.preventDefault();
            if (window.scrollY > 0) {
              window.scrollTo({ top: 0 });
            }

            if (isTransitioningRef.current || Math.abs(event.deltaY) < 4) return;

            isTransitioningRef.current = true;
            wheelDrivenRef.current = true;
            const nextIndex = currentIndex + 1;
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setScrollProgress(nextIndex / (numSweets - 1));

            window.setTimeout(() => {
              isTransitioningRef.current = false;
              wheelDrivenRef.current = false;
            }, 520);
            return;
          }

          if (isTransitioningRef.current) {
            event.preventDefault();
            return;
          }
          return;
        }
      }

      if (direction < 0) {
        if (isAtTop && currentIndex > 0) {
          event.preventDefault();
          if (window.scrollY > 0) {
            window.scrollTo({ top: 0 });
          }

          if (isTransitioningRef.current || Math.abs(event.deltaY) < 4) return;

          isTransitioningRef.current = true;
          wheelDrivenRef.current = true;
          const nextIndex = currentIndex - 1;
          activeIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);
          setScrollProgress(nextIndex / (numSweets - 1));

          window.setTimeout(() => {
            isTransitioningRef.current = false;
            wheelDrivenRef.current = false;
          }, 520);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  const handleSelectSweet = (index) => {
    if (index < 0 || index >= SCROLL_SHOWCASE_SWEETS.length) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
    setScrollProgress(index / (SCROLL_SHOWCASE_SWEETS.length - 1));
    if (typeof window !== 'undefined' && window.scrollY > 0 && window.scrollY < 200) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (window.scrollY > 15) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      const currentIndex = activeIndexRef.current;
      const numSweets = SCROLL_SHOWCASE_SWEETS.length;

      if (['ArrowDown', 'ArrowRight'].includes(event.key)) {
        if (currentIndex < numSweets - 1) {
          event.preventDefault();
          handleSelectSweet(currentIndex + 1);
        }
      } else if (['ArrowUp', 'ArrowLeft'].includes(event.key)) {
        if (currentIndex > 0) {
          event.preventDefault();
          handleSelectSweet(currentIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const touchStartRef = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const diffX = touchStartRef.current.x - e.changedTouches[0].clientX;
    const diffY = touchStartRef.current.y - e.changedTouches[0].clientY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      const currentIndex = activeIndexRef.current;
      const numSweets = SCROLL_SHOWCASE_SWEETS.length;
      if (diffX > 0 && currentIndex < numSweets - 1) {
        handleSelectSweet(currentIndex + 1);
      } else if (diffX < 0 && currentIndex > 0) {
        handleSelectSweet(currentIndex - 1);
      }
    }
  };

  const currentSweet = SCROLL_SHOWCASE_SWEETS[activeIndex];
  const segment = 1 / SCROLL_SHOWCASE_SWEETS.length;
  const localProgress = (scrollProgress % segment) / segment;
  const orbitAngle = scrollProgress * Math.PI * 2;

  return (
    <section ref={trackRef} className="desserto-track" id="sweet-showcase">
      <div
        className="desserto-sticky-stage"
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Architectural Background Line Arches */}
        <div
          className="desserto-arch-canvas"
          aria-hidden="true"
          style={{
            transform: `translate3d(${-mouseOffset.x * 12}px, ${-mouseOffset.y * 8}px, 0) rotate(${scrollProgress * 2.5 - 1.25}deg)`,
            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <svg className="desserto-arch-svg" viewBox="0 0 1200 900" fill="none" preserveAspectRatio="xMidYMid slice">
            <path d="M 280,900 L 280,480 C 280,240 920,240 920,480 L 920,900" stroke="#C59A45" strokeWidth="1.2" strokeOpacity="0.35" />
            <path d="M 360,900 L 360,500 C 360,300 840,300 840,500 L 840,900" stroke="#C59A45" strokeWidth="1" strokeOpacity="0.48" />
            <path d="M 440,900 L 440,520 C 440,360 760,360 760,520 L 760,900" stroke="#C59A45" strokeWidth="0.8" strokeOpacity="0.25" />
            <circle cx="600" cy="460" r="320" stroke="#C59A45" strokeWidth="0.8" strokeDasharray="4 6" strokeOpacity="0.24" />
            <circle cx="600" cy="460" r="220" stroke="#C59A45" strokeWidth="1" strokeOpacity="0.30" />
          </svg>
        </div>

        {/* Master Halwai Artisan Badge (optimized 96x96 WebP avatar) */}
        <div
          className="desserto-chef-badge"
          data-magnetic
          style={{
            transform: `translate3d(${mouseOffset.x * 6}px, ${mouseOffset.y * 5}px, 0)`,
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <div className="chef-avatar-frame">
            <img
              src="/images/master_halwai-96.webp"
              alt="Ramkishan Nenshi · Master Halwai"
              className="chef-avatar-img"
              width="44"
              height="44"
              loading="lazy"
              decoding="async"
            />
            <div className="chef-badge-sparkle" aria-hidden="true">
              <Award size={10} color="#9E742A" />
            </div>
          </div>
          <div className="chef-info">
            <span className="chef-name">Ramkishan Nenshi</span>
            <span className="chef-role">Master Halwai · Est. 1968</span>
          </div>
        </div>

        {/* Progress Step Counter */}
        <div className="desserto-step-counter">
          <span className="step-current">{currentSweet.number}</span>
          <span className="step-sep">/</span>
          <span className="step-total">{currentSweet.total}</span>
          <span className="step-title">{currentSweet.name}</span>
        </div>

        {/* Dynamic Floating Sweets Orbiting Around The Arch (no aria-hidden on focusable controls) */}
        <div className="desserto-floating-orbit" role="group" aria-label="Quick select signature sweets">
          {SCROLL_SHOWCASE_SWEETS.map((sweet, idx) => {
            const baseStations = [
              { baseX: -36, baseY: -22, size: 84, rot: -10 },
              { baseX: -42, baseY: 16, size: 76, rot: 15 },
              { baseX: 36, baseY: -20, size: 82, rot: 12 },
              { baseX: 40, baseY: 18, size: 80, rot: -14 }
            ];
            const station = baseStations[idx];
            const isActive = idx === activeIndex;

            const offsetX = Math.cos(orbitAngle + idx * (Math.PI / 2)) * 3 + mouseOffset.x * 1.5;
            const offsetY = Math.sin(orbitAngle + idx * (Math.PI / 2)) * 4 + mouseOffset.y * 1.5;

            return (
              <button
                key={sweet.id}
                type="button"
                data-magnetic
                className={`orbit-sweet-item ${isActive ? 'orbit-sweet-active' : ''}`}
                style={{
                  transform: `translate(${station.baseX + offsetX}vw, ${station.baseY + offsetY}vh) rotate(${station.rot + (scrollProgress * 25)}deg)`,
                  width: `${station.size}px`,
                  height: `${station.size}px`
                }}
                onClick={() => handleSelectSweet(idx)}
                aria-label={`Select ${sweet.name}`}
                aria-pressed={isActive}
              >
                <img
                  src={sweet.mobileImage || sweet.image}
                  srcSet={sweet.imageSrcSet}
                  sizes="84px"
                  alt=""
                  width="84"
                  height="84"
                  loading="lazy"
                  decoding="async"
                  className="orbit-sweet-img"
                />
              </button>
            );
          })}
        </div>

        {/* Centerpiece Hero Content & Main Active Sweet */}
        <div className="desserto-center-container">
          <div className="desserto-headline-wrap">
            <div className="desserto-crest-crown" aria-hidden="true">
              <span className="crown-line" />
              <div className="desserto-arch-moon">
                <div className="moon-crescent-icon" />
              </div>
              <span className="crown-line" />
            </div>
            <h1 className="desserto-h1">
              <span className="desserto-eyebrow">Nenshi Foods · Traditional Indian Mithai · Est. 1968</span>{' '}
              <span className="desserto-headline">
                Made slow, <em>made right.</em>
              </span>
            </h1>
            <p className="desserto-subhead">
              Real milk. Pure cow ghee. Handcrafted Indian sweets.
            </p>
          </div>

          <div className="desserto-sweet-stage">
            <div className="desserto-toggles-row">
              {currentSweet.boxImage && (
                <div className="desserto-view-capsule">
                  <button
                    type="button"
                    className={`desserto-view-btn ${viewMode === 'sweet' ? 'view-btn-active' : ''}`}
                    onClick={() => setViewMode('sweet')}
                    data-magnetic
                  >
                    Fresh Mithai
                  </button>
                  <button
                    type="button"
                    className={`desserto-view-btn ${viewMode === 'box' ? 'view-btn-active' : ''}`}
                    onClick={() => setViewMode('box')}
                    data-magnetic
                  >
                    Gift Box
                  </button>
                </div>
              )}

              <div className="desserto-size-capsule">
                <button
                  type="button"
                  className={`desserto-view-btn ${selectedSize === '250g' ? 'view-btn-active' : ''}`}
                  onClick={() => setSelectedSize('250g')}
                  data-magnetic
                >
                  250g ({currency === "INR" ? `₹${currentSweet.priceINR}` : `$${currentSweet.priceUSD}`})
                </button>
                <button
                  type="button"
                  className={`desserto-view-btn ${selectedSize === '500g' ? 'view-btn-active' : ''}`}
                  onClick={() => setSelectedSize('500g')}
                  data-magnetic
                >
                  500g ({currency === "INR" ? `₹${currentSweet.price500INR || 300}` : `$${currentSweet.price500USD || 5}`})
                </button>
              </div>
            </div>

            {/* 3D Layered Platters Viewport — LCP prioritized on initial sweet only */}
            <div
              className={`desserto-sweet-visual ${viewMode === 'box' && currentSweet.boxImage ? 'visual-is-box' : ''}`}
              style={{
                transform: `perspective(1000px) rotateY(${mouseOffset.x * 5.5}deg) rotateX(${-mouseOffset.y * 5.5}deg) scale(${1 + Math.sin(localProgress * Math.PI) * 0.04}) rotate(${Math.sin(scrollProgress * Math.PI * 2) * 2}deg)`,
                transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <div className="sweet-halo-glow" />
              <div className="desserto-platters-viewport">
                {SCROLL_SHOWCASE_SWEETS.map((sweet, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  const isBox = viewMode === 'box' && sweet.boxImage;
                  const imgSrc = isBox ? (sweet.boxMobileImage || sweet.boxImage) : (sweet.mobileImage || sweet.image);
                  const imgSrcSet = isBox
                    ? `${sweet.boxMobileImage} 640w, ${sweet.boxImage} ${sweet.packagingWidth}w`
                    : sweet.imageSrcSet;
                  const isInitialLcp = idx === 0 && !isBox;

                  return (
                    <div
                      key={sweet.id}
                      className={`desserto-platter-layer ${
                        isActive
                          ? 'platter-active'
                          : isPast
                          ? 'platter-past'
                          : 'platter-future'
                      }`}
                      aria-hidden={!isActive}
                    >
                      <img
                        src={imgSrc}
                        srcSet={imgSrcSet}
                        sizes="(max-width: 767px) 190px, 320px"
                        width={isBox ? sweet.packagingWidth : sweet.imageWidth}
                        height={isBox ? sweet.packagingHeight : sweet.imageHeight}
                        alt={isBox ? sweet.boxAltText : sweet.altText}
                        className={`desserto-hero-img ${isBox ? 'desserto-box-img' : ''}`}
                        loading={isInitialLcp || isActive ? 'eager' : 'lazy'}
                        fetchPriority={isInitialLcp ? 'high' : undefined}
                        decoding={isInitialLcp ? 'sync' : 'async'}
                      />
                    </div>
                  );
                })}
              </div>
              <div
                className="sweet-shadow-soft"
                style={{
                  transform: `translate3d(${-mouseOffset.x * 12}px, ${-mouseOffset.y * 8}px, 0)`,
                  transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              />
            </div>

            <div className="desserto-descriptor-stage">
              {SCROLL_SHOWCASE_SWEETS.map((sweet, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <div
                    key={sweet.id}
                    className={`desserto-descriptor-panel ${
                      isActive
                        ? 'descriptor-active'
                        : isPast
                        ? 'descriptor-past'
                        : 'descriptor-future'
                    }`}
                    aria-hidden={!isActive}
                  >
                    <div className="descriptor-header">
                      <span className="descriptor-hindi">{sweet.hindi}</span>
                      <span className="descriptor-price">
                        ₹{selectedSize === '500g' ? (sweet.price500INR || 300) : sweet.priceINR} / ${selectedSize === '500g' ? (sweet.price500USD || 5) : sweet.priceUSD} · {selectedSize}
                      </span>
                    </div>
                    <p className="descriptor-desc">{sweet.desc}</p>
                    <div className="descriptor-notes">
                      {sweet.tastingNotes.map((note, i) => (
                        <span key={i} className="descriptor-note-badge">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="desserto-actions">
            <button
              type="button"
              className="btn-desserto-primary"
              data-magnetic
              onClick={() =>
                onQuickAdd(
                  getCartItemPayload(currentSweet, selectedSize, {
                    usePackagingImage: viewMode === 'box'
                  })
                )
              }
            >
              <Plus size={14} aria-hidden="true" />
              <span>
                Order {currentSweet.name} ({selectedSize}) · {currency === "INR" ? `₹${selectedSize === '500g' ? (currentSweet.price500INR || 300) : currentSweet.priceINR}` : `$${selectedSize === '500g' ? (currentSweet.price500USD || 5) : currentSweet.priceUSD}`}
              </span>
            </button>

            <Link to={currentSweet.url} className="btn-desserto-secondary" data-magnetic>
              <span>Explore {currentSweet.name}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="desserto-bottom-tabs" role="tablist" aria-label="Signature sweets showcase" data-cursor="drag">
            {SCROLL_SHOWCASE_SWEETS.map((sweet, idx) => (
              <button
                key={sweet.id}
                type="button"
                role="tab"
                data-magnetic
                aria-selected={activeIndex === idx}
                className={`desserto-tab-btn ${activeIndex === idx ? 'desserto-tab-active' : ''}`}
                onClick={() => handleSelectSweet(idx)}
              >
                <span className="tab-num">{sweet.number}</span>
                <span className="tab-name">{sweet.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="desserto-scroll-hint" aria-hidden="true">
          <span>
            {activeIndex < SCROLL_SHOWCASE_SWEETS.length - 1
              ? `Scroll to cycle sweets (${currentSweet.number} / 04)`
              : 'Scroll down to explore our craft'}
          </span>
          <ChevronDown size={14} className="scroll-hint-arrow" />
        </div>
      </div>
    </section>
  );
}
