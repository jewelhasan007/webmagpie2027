import { useEffect } from 'react';

// WebMagpie SEO — one component, used at the top of every page.
// Usage: <Seo page="home" />  (home | pricing | portfolio | about | contact | faq)
// Sets: title, meta description, canonical, Open Graph, Twitter card.
// No extra library needed.

const SITE = 'https://www.webmagpie.com';
const OG_IMAGE = `${SITE}/images/webmagpie-og.jpg`; // 1200x630, put in public/images/

export const seoPages = {
  home: {
    path: '/',
    title: 'WebMagpie | Modern Web Development & Digital Marketing Agency',
    description:
      'WebMagpie designs and builds all types of websites and web apps — business websites, e-commerce, landing pages and custom MERN Stack applications. Clear pricing from $499.',
  },
  pricing: {
    path: '/pricing',
    title: 'Website Packages & Pricing from $499 | WebMagpie',
    description:
      'Simple website packages: Starter $499, Business $1,499, Store or Web App from $2,999. 50% deposit to start, clear scope, support after launch.',
  },
  portfolio: {
    path: '/portfolio',
    title: 'Demo Projects & Example Work | WebMagpie',
    description:
      'See example website concepts by WebMagpie across industries — business, e-commerce, landing page and MERN Stack web app demos. Start with a free homepage mockup.',
  },
  about: {
    path: '/about',
    title: 'About WebMagpie | Get Found. Get Trusted. Get Booked.',
    description:
      'WebMagpie designs and builds all types of websites and MERN Stack web applications — clear pricing, one point of contact, and support after launch.',
  },
  contact: {
    path: '/contact',
    title: 'Get a Free Homepage Mockup | Contact WebMagpie',
    description:
      'Tell WebMagpie about your project and get a free homepage mockup. All types of websites and MERN Stack web apps, packages from $499.',
  },
  faq: {
    path: '/faq',
    title: 'Website FAQs — Price, Timeline & Support | WebMagpie',
    description:
      'Answers about WebMagpie website packages: cost, delivery time, revisions, deposit terms and support after launch.',
  },
};

function setMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(attrs.tag || 'meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    if (key !== 'tag') el.setAttribute(key, value);
  });
}

export default function Seo({ page = 'home' }) {
  const data = seoPages[page] || seoPages.home;
  const url = `${SITE}${data.path}`;

  useEffect(() => {
    document.title = data.title;
    setMeta('meta[name="description"]', { name: 'description', content: data.description });
    setMeta('link[rel="canonical"]', { tag: 'link', rel: 'canonical', href: url });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: data.title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: data.description });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: OG_IMAGE });
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: data.title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: data.description });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: OG_IMAGE });
  }, [data, url]);

  return null;
}
