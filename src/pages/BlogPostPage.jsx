import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { SIGNATURE_MITHAI } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { trackWhatsAppContact } from '../utils/analytics';
import { Link } from '../router';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function RichText({ text }) {
  if (typeof text === 'string') return text;

  return text.map((part, idx) => {
    if (typeof part === 'string') return <React.Fragment key={idx}>{part}</React.Fragment>;
    if (part.bold) return <strong key={idx}>{part.bold}</strong>;
    if (part.whatsapp) {
      return (
        <a
          key={idx}
          href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppContact('blog_post')}
        >
          WhatsApp: {STORE_CONFIG.formattedPhone}
        </a>
      );
    }
    return <Link key={idx} to={part.to}>{part.label}</Link>;
  });
}

function ProductPhotos() {
  return (
    <div className="blog-product-photos">
      {SIGNATURE_MITHAI.map((product) => (
        <Link key={product.id} to={product.url} className="blog-product-photo">
          <img
            src={product.mobileImage}
            srcSet={product.imageSrcSet}
            sizes="(max-width: 639px) 44vw, 190px"
            alt={product.altText}
            width="560"
            height="560"
            decoding="async"
          />
          <span>{product.name}</span>
        </Link>
      ))}
    </div>
  );
}

function BlogTable({ caption, columns, rows, note }) {
  return (
    <>
      <div className="seo-table-scroll" role="region" aria-label={caption} tabIndex={0}>
        <table className="seo-comparison-table blog-table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, rowIdx) => (
              <tr key={rowIdx}>
                {cells.map((cell, cellIdx) =>
                  cellIdx === 0 ? (
                    <th key={cellIdx} scope="row"><RichText text={cell} /></th>
                  ) : (
                    <td key={cellIdx}><RichText text={cell} /></td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="blog-table-note">{note}</p>}
    </>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="seo-section-h2 font-royal">{block.text}</h2>;
    case 'paragraph':
      return <p><RichText text={block.text} /></p>;
    case 'callout':
      return (
        <div className="blog-callout">
          {block.title && <strong className="blog-callout-title">{block.title}</strong>}
          <p><RichText text={block.text} /></p>
        </div>
      );
    case 'ordered-list':
      return (
        <ol className="blog-list">
          {block.items.map((item, idx) => (
            <li key={idx}><RichText text={item} /></li>
          ))}
        </ol>
      );
    case 'faq':
      return (
        <div className="blog-faq">
          {block.items.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p><RichText text={item.answer} /></p>
            </div>
          ))}
        </div>
      );
    case 'table':
      return <BlogTable {...block} />;
    case 'product-photos':
      return <ProductPhotos />;
    default:
      return null;
  }
}

export default function BlogPostPage({ post }) {
  const otherPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug);

  return (
    <div className="seo-page">
      <article className="container blog-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><Link to="/blog/">Blog</Link></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>

        <header className="blog-post-header">
          <span className="clean-section-eyebrow">CRAFT &amp; HERITAGE BLOG</span>
          <h1 className="seo-page-h1 font-royal">{post.title}</h1>
          {post.subtitle && <p className="blog-post-subtitle">{post.subtitle}</p>}
          {post.byline && <p className="blog-post-byline">{post.byline}</p>}
          <p className="blog-post-byline">
            Published <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          </p>
        </header>

        {post.image && (
          <img
            src={post.image.src}
            srcSet={`${post.image.mobileSrc} 800w, ${post.image.src} ${post.image.width}w`}
            sizes="(max-width: 860px) 92vw, 780px"
            width={post.image.width}
            height={post.image.height}
            alt={post.image.alt}
            className="blog-post-image"
            fetchPriority="high"
          />
        )}

        <div className="blog-body">
          {post.blocks.map((block, idx) => (
            <Block key={idx} block={block} />
          ))}
        </div>

        <div className="legal-footer-nav">
          <Link to="/mithai/" className="card-detail-link">
            <span>Browse Signature Mithai</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          {otherPosts.map((item) => (
            <Link key={item.slug} to={item.url} className="card-detail-link">
              <span>Read next: {item.title}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </article>
    </div>
  );
}
