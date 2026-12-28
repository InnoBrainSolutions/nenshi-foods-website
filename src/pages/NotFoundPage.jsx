import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { Link } from '../router';

export default function NotFoundPage() {
  return (
    <div className="seo-page not-found-page">
      <div className="container not-found-container text-center">
        <span className="clean-section-eyebrow">ERROR 404</span>
        <h1 className="seo-page-h1 font-royal">Page Not Found</h1>
        <p className="clean-section-lead font-serif">
          The page you are looking for does not exist or may have moved. Explore our handcrafted
          signature mithai and luxury gift boxes below.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn-gold">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/mithai/" className="btn-outline-gold">
            <span>Browse Signature Mithai</span>
            <ArrowRight size={15} />
          </Link>
          <Link to="/gift-boxes/" className="btn-outline-gold">
            <span>Explore Gift Boxes</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
