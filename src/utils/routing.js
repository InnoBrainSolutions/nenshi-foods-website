import { getSignatureProductBySlug } from '../data/products';
import { getBlogPostBySlug } from '../data/blog';

export function normalizePath(rawPath = '/') {
  const pathOnly = String(rawPath || '/').split('?')[0].split('#')[0];
  if (!pathOnly || pathOnly === '/' || pathOnly === '/index.html') return '/';
  if (pathOnly === '/404' || pathOnly === '/404.html') return '/404';
  return `/${pathOnly.replace(/^\/+|\/+$/g, '')}/`;
}

export function matchRoute(rawPath = '/') {
  const path = normalizePath(rawPath);
  if (path === '/') return { type: 'home', path: '/' };
  if (path === '/mithai/') return { type: 'mithai-category', path: '/mithai/' };
  if (path === '/gift-boxes/') return { type: 'gift-boxes', path: '/gift-boxes/' };
  if (path === '/privacy-terms/') return { type: 'privacy-terms', path: '/privacy-terms/' };
  if (path === '/blog/') return { type: 'blog-index', path: '/blog/' };

  if (path.startsWith('/mithai/')) {
    const slug = path.replace(/^\/mithai\/|\/$/g, '');
    const product = getSignatureProductBySlug(slug);
    if (product) {
      return { type: 'product-detail', path: product.url, product };
    }
  }

  if (path.startsWith('/blog/')) {
    const post = getBlogPostBySlug(path.replace(/^\/blog\/|\/$/g, ''));
    if (post) {
      return { type: 'blog-post', path: post.url, post };
    }
  }

  return { type: 'not-found', path: '/404' };
}

export function navigateTo(href) {
  if (typeof window === 'undefined' || !href) return;

  const [pathPart, hashPart] = href.split('#');
  const targetPath = pathPart ? normalizePath(pathPart) : normalizePath(window.location.pathname);
  const currentPath = normalizePath(window.location.pathname);

  if (targetPath !== currentPath) {
    const nextUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;
    window.history.pushState({}, '', nextUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  if (hashPart) {
    window.setTimeout(() => {
      const targetEl = document.getElementById(hashPart);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, targetPath !== currentPath ? 120 : 10);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
