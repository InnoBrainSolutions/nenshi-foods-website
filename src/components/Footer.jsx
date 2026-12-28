import React, { useState } from 'react';
import { Send, Check, Phone, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { trackWhatsAppContact, trackPhoneClick } from '../utils/analytics';
import { Link } from '../router';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // TODO (Backend / Agency): Wire to a real newsletter API endpoint before firing generate_lead / Meta Lead.
      // Per analytics audit, do NOT fire Lead events until a backend confirms subscription storage.
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer-root">
      <div className="footer-hallmark-banner">
        <div className="hallmark-divider-line" />
        <div className="hallmark-emblem">
          <svg viewBox="0 0 100 100" className="footer-star-svg" aria-hidden="true">
            <defs>
              <linearGradient id="footerGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFC07A" />
                <stop offset="50%" stopColor="#C59A45" />
                <stop offset="100%" stopColor="#704313" />
              </linearGradient>
            </defs>
            <g transform="translate(50, 50)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <polygon
                  key={i}
                  points="0,0 8,-18 0,-42 -8,-18"
                  transform={`rotate(${angle})`}
                  fill="url(#footerGold)"
                  opacity="0.85"
                />
              ))}
              <circle r="8" fill="#FBF8F2" stroke="url(#footerGold)" strokeWidth="1.5" />
              <text x="0" y="3" textAnchor="middle" fill="#704313" fontSize="6" fontFamily="serif" fontWeight="bold">N</text>
            </g>
          </svg>
          <span className="footer-brand-title font-swash">Nenshi Foods</span>
          <span className="footer-brand-tag font-serif">Traditional Indian Sweets · Since 1968</span>
        </div>
        <div className="hallmark-divider-line" />
      </div>

      <div className="container footer-content-grid">
        {/* Col 1: Brand & Heritage */}
        <div className="footer-col brand-col">
          <div className="footer-hindi-mark font-serif">नेंशी मिठास</div>
          <p className="footer-bio font-serif">
            Since 1968, Nenshi Foods has been making traditional Indian sweets with real milk, pure desi ghee, whole nuts, and time-tested recipes. Freshly made in small batches every day.
          </p>
          <div className="footer-veg-inline">
            <span className="veg-stamp" aria-hidden="true" />
            <span>100% Pure Vegetarian</span>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <a
              href={STORE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#DFC07A',
                fontSize: '0.85rem',
                textDecoration: 'none',
                padding: '0.55rem 0.9rem',
                minHeight: '44px',
                borderRadius: '20px',
                border: '1px solid rgba(223, 192, 122, 0.35)',
                background: 'rgba(255, 255, 255, 0.03)',
                transition: 'all 0.2s ease'
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Follow on Facebook</span>
            </a>
          </div>
        </div>

        {/* Col 2: Store & Kitchen */}
        <div className="footer-col">
          <h2 className="footer-heading font-royal">Visit &amp; Contact</h2>
          <div className="atelier-list font-serif">
            <div className="footer-address-block">
              <strong className="footer-location-title">Sweet Shop &amp; Kitchen</strong>
              <address className="footer-location-address">
                New Bus Stand, In Front of Sai Mandir,<br />
                Kukshi, District Dhar,<br />
                Madhya Pradesh — 454331
              </address>
              <div style={{ marginTop: '0.6rem', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppContact('footer_whatsapp_link')}
                  style={{ color: '#DFC07A', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', minHeight: '36px' }}
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp: <strong>{STORE_CONFIG.formattedPhone}</strong></span>
                </a>
                <a
                  href={STORE_CONFIG.telHref}
                  onClick={() => trackPhoneClick('footer_phone_link')}
                  style={{ color: '#EBDDC3', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', minHeight: '36px' }}
                >
                  <Phone size={13} aria-hidden="true" />
                  <span>Call: <strong>{STORE_CONFIG.formattedPhone}</strong></span>
                </a>
              </div>
            </div>
            <div className="footer-fssai-box">
              <span className="fssai-tag">Govt. Food Safety License</span>
              <span className="fssai-number">
                FSSAI Lic. No: <strong>{STORE_CONFIG.fssaiNumber}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Col 3: Sweets Links — real crawlable product & category routes */}
        <div className="footer-col">
          <h2 className="footer-heading font-royal">Our Sweets</h2>
          <ul className="footer-links-list">
            <li><Link to="/mithai/">All Signature Mithai</Link></li>
            <li><Link to="/mithai/kaju-katli/">Kaju Katli</Link></li>
            <li><Link to="/mithai/milk-cake/">Milk Cake</Link></li>
            <li><Link to="/mithai/mawa-peda/">Mawa Peda</Link></li>
            <li><Link to="/mithai/besan-laddoo/">Besan Laddoo</Link></li>
            <li><Link to="/gift-boxes/">Luxury Gift Boxes</Link></li>
            <li><Link to="/#crafts">How We Make It</Link></li>
            <li><Link to="/#purity">Our Purity Promise</Link></li>
          </ul>
        </div>

        {/* Col 4: Seasonal Updates */}
        <div className="footer-col gazette-col">
          <h2 className="footer-heading font-royal">Stay in Touch</h2>
          <p className="gazette-desc font-serif">
            Get updates on new sweets, festive collections, and seasonal specials.
          </p>
          <form className="gazette-form" onSubmit={handleSubscribe}>
            <div className="gazette-input-wrap">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for festive updates
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                className="gazette-input font-serif"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="gazette-btn" aria-label="Subscribe to festive updates">
                {subscribed ? <Check size={16} /> : <Send size={16} />}
              </button>
            </div>
            {subscribed && (
              <span className="gazette-confirmed font-serif">
                Thank you! For immediate festive box alerts, message us on WhatsApp ({STORE_CONFIG.formattedPhone}).
              </span>
            )}
          </form>
        </div>
      </div>

      {/* Prominent DPIIT Startup India Recognition Showcase */}
      <div className="container">
        <div className="footer-recognition-banner">
          <div className="recognition-copy">
            <span className="recognition-eyebrow">✦ GOVERNMENT OF INDIA RECOGNITION ✦</span>
            <h2 className="recognition-title font-royal">DPIIT Recognized Startup</h2>
            <p className="recognition-desc font-serif">
              Officially recognized by the Department for Promotion of Industry and Internal Trade (DPIIT) under the <strong>#StartupIndia</strong> initiative for preserving traditional Indian confectionery craftsmanship.
            </p>
          </div>
          <div className="recognition-plaque">
            <img
              src="/images/dpiit-startup-india.webp"
              alt="DPIIT #startupindia — Government of India Recognized Startup"
              width="662"
              height="230"
              className="recognition-logo-large"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container bottom-content">
          <span className="copy-text">
            © 2026 {STORE_CONFIG.legalName}. All rights reserved.
          </span>
          <div className="bottom-links">
            <Link to="/#purity">FSSAI Lic. No: {STORE_CONFIG.fssaiNumber}</Link>
            <span aria-hidden="true">·</span>
            <a href={STORE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook Page</a>
            <span aria-hidden="true">·</span>
            <Link to="/gift-boxes/">Gift Boxes</Link>
            <span aria-hidden="true">·</span>
            <Link to="/blog/">Blog</Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacy-terms/">Privacy &amp; Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
