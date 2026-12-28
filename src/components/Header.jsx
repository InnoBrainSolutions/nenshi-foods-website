import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from '../router';

export default function Header({ cartCount, onOpenCart, currency, onToggleCurrency, currentPath = '/' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-root ${scrolled ? 'header-scrolled' : ''}`}>
      {/* Announcement Ribbon */}
      <div className="announcement-bar">
        <div className="container announcement-content">
          <span className="announcement-text">
            FRESH MITHAI DISPATCHED DAILY · CAREFULLY PACKED FOR SAFE DELIVERY
          </span>
          <div className="announcement-right">
            <button
              type="button"
              className="currency-toggle-btn"
              onClick={onToggleCurrency}
              title="Switch currency"
              aria-label={`Switch currency, currently ${currency}`}
            >
              {currency}
            </button>
            <div className="veg-badge-inline" title="100% Pure Vegetarian">
              <span className="veg-stamp" aria-hidden="true" />
              <span>100% VEG</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="main-nav" aria-label="Main Navigation">
        <div className="container nav-container">
          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Left Nav Links */}
          <div className="nav-links nav-left">
            <Link
              to="/mithai/"
              className={`nav-item ${currentPath.startsWith('/mithai/') ? 'nav-item-active' : ''}`}
            >
              Our Mithai
            </Link>
            <Link
              to="/gift-boxes/"
              className={`nav-item ${currentPath === '/gift-boxes/' ? 'nav-item-active' : ''}`}
            >
              Gift Boxes
            </Link>
            <Link
              to="/blog/"
              className={`nav-item ${currentPath.startsWith('/blog/') ? 'nav-item-active' : ''}`}
            >
              Blog
            </Link>
          </div>

          {/* Center Brand Crest — accessible name matches visible text */}
          <Link to="/" className="brand-crest" data-magnetic>
            <div className="crest-emblem">
              <span className="crest-title font-swash">Nenshi</span>
              <span className="crest-tag font-sans">FOODS</span>
            </div>
            <span className="crest-sub" aria-hidden="true">मिठास · EST. 1968</span>
          </Link>

          {/* Right Nav Links */}
          <div className="nav-links nav-right">
            <Link to="/#crafts" className="nav-item">How We Make It</Link>
            <Link to="/#purity" className="nav-item">Purity</Link>

            {/* Bag Button */}
            <button
              type="button"
              className="bag-btn"
              data-magnetic
              onClick={onOpenCart}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span className="bag-label">Bag</span>
              <span className="bag-count">
                {cartCount}
                <span className="sr-only"> items</span>
              </span>
            </button>
          </div>

          {/* Mobile Bag Button */}
          <button
            type="button"
            className="mobile-bag-btn"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.8} aria-hidden="true" />
            <span className="mobile-bag-count">{cartCount}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/mithai/" onClick={() => setMobileMenuOpen(false)}>Signature Mithai</Link>
            <Link to="/gift-boxes/" onClick={() => setMobileMenuOpen(false)}>Gift Boxes</Link>
            <Link to="/blog/" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
            <Link to="/#crafts" onClick={() => setMobileMenuOpen(false)}>How We Make It</Link>
            <Link to="/#purity" onClick={() => setMobileMenuOpen(false)}>Our Purity Promise</Link>
            <div className="mobile-drawer-footer">
              <button type="button" className="btn-outline-gold" onClick={onToggleCurrency}>
                Currency: {currency}
              </button>
              <div className="veg-badge-inline">
                <span className="veg-stamp" aria-hidden="true" />
                <span>100% Pure Vegetarian</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
