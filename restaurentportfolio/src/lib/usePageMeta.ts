import { useEffect } from 'react';

/**
 * Sets document title and meta description for the current page.
 * Called at the top of each page component.
 */
export function usePageMeta(meta: {
  title: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
}) {
  useEffect(() => {
    document.title = meta.title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (meta.description) {
      setMeta('description', meta.description);
      setMeta('og:description', meta.description, true);
    }

    setMeta('og:title', meta.title, true);

    if (meta.ogImage) {
      setMeta('og:image', meta.ogImage, true);
      setMeta('twitter:image', meta.ogImage);
    }

    setMeta('og:type', 'website', true);
    setMeta('twitter:card', 'summary_large_image');

    if (meta.canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', meta.canonical);
    }
  }, [meta.title, meta.description, meta.ogImage, meta.canonical]);
}
