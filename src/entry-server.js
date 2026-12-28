import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { getRouteSEO, INDEXABLE_ROUTES } from './data/seo.js';

export function render(pathname) {
  const html = renderToString(React.createElement(App, { initialPath: pathname }));
  const seo = getRouteSEO(pathname);
  return { html, seo };
}

export { INDEXABLE_ROUTES };
