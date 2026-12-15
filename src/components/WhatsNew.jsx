import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with OurServices, Navbar, Contact, Pricing, About, FAQ)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Each article is tied to one of the services from OurServices
   (same names, slugs and images) so the section reads as part of it.
   Desktop = 3-column grid, mobile = native snap carousel.
───────────────────────────────────────────── */

const newsData = [
  {
    title: 'Shopify store checklist: 12 things to fix before you launch',
    service: 'Shopify',
    slug: 'shopify',
    author: 'WebMagpie Team',
    time: '5 min read',
    image: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&q=85',
  },
  {
    title: 'How good UX/UI design lifts conversion rates on a landing page',
    service: 'UX/UI Design',
    slug: 'ui-ux-design',
    author: 'WebMagpie Team',
    time: '4 min read',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&q=85',
  },
  {
    title: 'SEO in 2026: what still moves the needle for small businesses',
    service: 'SEO & Digital Marketing',
    slug: 'seo-marketing',
    author: 'WebMagpie Team',
    time: '6 min read',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=85',
  },
];

/* Neutral placeholder so a broken image never leaves an empty hole */
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e4e4e1"/><rect x="250" y="190" width="300" height="220" rx="18" fill="none" stroke="#b5b5b0" stroke-width="8"/><circle cx="330" cy="260" r="20" fill="#b5b5b0"/></svg>'
  );

const handleImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = PLACEHOLDER;
};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

const NewsCard = ({ item, className = '' }) => (
  <article
    className={`group flex flex-col rounded-2xl border border-black/10 bg-white p-2 ${className}`}
  >
    <Link
      to="/resources/news"
      aria-label={item.title}
      className={`block overflow-hidden rounded-xl ${focusRing}`}
    >
      <img
        src={item.image}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={handleImgError}
        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-64"
      />
    </Link>

    <div className="flex flex-1 flex-col px-3 pb-4 pt-4">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#555]">
        <Link
          to={`/services/${item.slug}`}
          className={`rounded-full bg-[#1c1c1c] px-3 py-1 font-medium text-white transition-colors hover:bg-black ${focusRing}`}
        >
          {item.service}
        </Link>
        <span>{item.author}</span>
        <span aria-hidden="true">·</span>
        <span>{item.time}</span>
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-snug text-[#1c1c1c]">
        <Link to="/resources/news" className={`rounded hover:underline ${focusRing}`}>
          {item.title}
        </Link>
      </h3>
    </div>
  </article>
);

const WhatsNew = () => {
  return (
    <section
      aria-labelledby="whats-new-heading"
      className="bg-[#f0f0ee] px-4 py-16 text-[#1c1c1c] md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* HEADER */}
        <div className="flex flex-col gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="whats-new-heading"
            className="text-4xl font-bold tracking-tight md:text-5xl"
          >
            What's new
          </h2>

          <Link
            to="/resources/news"
            className={`inline-flex w-fit items-center gap-2 rounded-full bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black ${focusRing}`}
          >
            All articles
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* DESKTOP GRID */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {newsData.map((item) => (
            <NewsCard key={item.title} item={item} />
          ))}
        </div>

        {/* MOBILE: native snap carousel (swipe or scroll) */}
        <div
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:hidden"
          role="region"
          aria-label="Latest articles"
          tabIndex={0}
        >
          {newsData.map((item) => (
            <NewsCard
              key={item.title}
              item={item}
              className="w-[82vw] max-w-sm shrink-0 snap-center"
            />
          ))}
        </div>
        <p className="mt-1 text-center text-xs text-[#555] md:hidden">Swipe to read more</p>
      </div>
    </section>
  );
};

export default WhatsNew;