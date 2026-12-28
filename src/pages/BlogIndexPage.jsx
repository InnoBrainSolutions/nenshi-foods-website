import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { SIGNATURE_MITHAI } from '../data/products';
import { Link } from '../router';

function CardMedia({ post }) {
  if (post.image) {
    return (
      <img
        src={post.image.mobileSrc}
        alt=""
        width="800"
        height="450"
        className="blog-card-img"
        decoding="async"
      />
    );
  }

  return (
    <div className="blog-card-photo-grid">
      {SIGNATURE_MITHAI.map((product) => (
        <img
          key={product.id}
          src={product.mobileImage}
          srcSet={product.imageSrcSet}
          sizes="(max-width: 819px) 46vw, 255px"
          alt=""
          width="560"
          height="560"
          decoding="async"
        />
      ))}
    </div>
  );
}

export default function BlogIndexPage() {
  return (
    <div className="seo-page">
      <div className="container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">Blog</li>
          </ol>
        </nav>

        <header className="seo-page-hero text-center">
          <span className="clean-section-eyebrow">CRAFT &amp; HERITAGE BLOG</span>
          <h1 className="seo-page-h1 font-royal">The Nenshi Foods Blog</h1>
          <p className="clean-section-lead font-serif">
            Guides to traditional sweets, real ingredients and how to choose well.
          </p>
        </header>

        <div className="blog-card-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="blog-card">
              <div className="blog-card-media">
                <CardMedia post={post} />
              </div>
              <div className="blog-card-body">
                <h2 className="blog-card-title font-royal">
                  <Link to={post.url} className="product-title-link blog-card-link">{post.title}</Link>
                </h2>
                <p className="blog-card-excerpt">{post.metaDescription}</p>
                <span className="card-detail-link" aria-hidden="true">
                  <span>Read article</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
