import React from 'react';
import { ShieldCheck, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { trackPhoneClick, trackWhatsAppContact } from '../utils/analytics';
import { Link } from '../router';

export default function PrivacyTermsPage() {
  return (
    <div className="seo-page legal-page">
      <div className="container legal-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">Privacy Policy &amp; Terms</li>
          </ol>
        </nav>

        <header className="seo-page-hero">
          <span className="clean-section-eyebrow">POLICIES &amp; TRUST</span>
          <h1 className="seo-page-h1 font-royal">Privacy Policy &amp; Terms of Order</h1>
          <p className="clean-section-lead font-serif">
            Transparent ordering, food safety, and data privacy practices for {STORE_CONFIG.legalName}.
          </p>
        </header>

        <div className="legal-sections">
          <section aria-labelledby="ordering-terms">
            <h2 id="ordering-terms" className="seo-section-h2 font-royal">
              1. Direct WhatsApp Ordering &amp; Payment
            </h2>
            <p className="font-serif">
              Nenshi Foods currently accepts orders directly via WhatsApp ({STORE_CONFIG.formattedPhone}).
              Submitting your shopping bag on this website opens a pre-filled WhatsApp message to our
              kitchen team — it does not process an automated online card charge.
            </p>
            <p className="font-serif">
              An order is confirmed only after our team replies on WhatsApp with dispatch availability,
              delivery charges (if applicable), and Cash on Delivery (COD) or UPI confirmation details.
            </p>
          </section>

          <section aria-labelledby="food-safety">
            <h2 id="food-safety" className="seo-section-h2 font-royal">
              2. Food Safety, Freshness &amp; Perishable Goods
            </h2>
            <p className="font-serif">
              All sweets are prepared in a 100% pure vegetarian kitchen operated by {STORE_CONFIG.legalName} under
              Government of India Food Safety license <strong>FSSAI Lic. No: {STORE_CONFIG.fssaiNumber}</strong>.
            </p>
            <p className="font-serif">
              Because traditional Indian mithai is freshly made in small batches without synthetic preservatives,
              please follow the storage and shelf-life guidance printed on each product page and box.
              {/* TODO (Business Legal Review): Specify exact order cancellation window and damaged-delivery replacement policy. */}
              For any issue with an order upon arrival, please contact us immediately on WhatsApp with your
              order reference and box photos so our team can assist promptly.
            </p>
          </section>

          <section aria-labelledby="privacy-data">
            <h2 id="privacy-data" className="seo-section-h2 font-royal">
              3. Privacy &amp; Information We Collect
            </h2>
            <p className="font-serif">
              When you fill in your name, phone number, delivery address, and optional gift note in the
              order drawer, that information is formatted locally in your browser to compose your WhatsApp
              message to Nenshi Foods. We do not send your street address, phone number, email address,
              or personal gift messages to advertising or analytics pixels.
            </p>
            <p className="font-serif">
              This website may use aggregated analytics tools (such as Google Analytics 4 / Google Tag Manager
              and Meta Pixel, when enabled by Nenshi Foods) to measure page views and product interest so we can
              improve our storefront experience.
            </p>
          </section>

          <section aria-labelledby="business-contact">
            <h2 id="business-contact" className="seo-section-h2 font-royal">
              4. Store Address &amp; Contact
            </h2>
            <div className="legal-contact-card">
              <p className="font-serif">
                <strong>{STORE_CONFIG.legalName}</strong><br />
                New Bus Stand, In Front of Sai Mandir,<br />
                Kukshi, District Dhar, Madhya Pradesh — 454331, India<br />
                FSSAI Lic. No: <strong>{STORE_CONFIG.fssaiNumber}</strong>
              </p>
              <div className="legal-contact-actions">
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  onClick={() => trackWhatsAppContact('privacy_page_whatsapp')}
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp {STORE_CONFIG.formattedPhone}</span>
                </a>
                <a
                  href={STORE_CONFIG.telHref}
                  className="btn-outline-gold"
                  onClick={() => trackPhoneClick('privacy_page_phone')}
                >
                  <Phone size={16} />
                  <span>Call {STORE_CONFIG.formattedPhone}</span>
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="legal-footer-nav">
          <Link to="/mithai/" className="card-detail-link">
            <span>Browse Signature Mithai</span>
            <ArrowRight size={14} />
          </Link>
          <Link to="/gift-boxes/" className="card-detail-link">
            <span>Explore Luxury Gift Boxes</span>
            <ArrowRight size={14} />
          </Link>
          <span className="seo-trust-pill">
            <ShieldCheck size={15} />
            <span>DPIIT Recognized Startup (#StartupIndia)</span>
          </span>
        </div>
      </div>
    </div>
  );
}
