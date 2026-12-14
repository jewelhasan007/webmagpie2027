import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Asterisk, ArrowUpRight, ArrowRight } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Layout idea: an "expanding strip" — one card is open, the rest are
   slim vertical slices. Desktop = horizontal row, mobile = vertical stack.
───────────────────────────────────────────── */

const services = [
  {
    name: 'Website Design & Development',
    slug: 'web-development',
    desc: 'Custom, conversion-focused websites and high-performance web apps, designed and built around your brand.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85',
  },
  {
    name: 'E-Commerce',
    slug: 'ecommerce',
    desc: 'Online stores built to turn visitors into loyal customers with a seamless checkout.',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85',
  },
  {
    name: 'Landing Pages Design',
    slug: 'landing-page',
    desc: 'High-converting, visually clear landing pages designed to capture leads and drive sales.',
    img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=85',
  },
  {
    name: 'Shopify',
    slug: 'shopify',
    desc: 'Fast Shopify stores, from theme setup to fully custom builds, ready to sell from day one.',
    img: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&q=85',
  },
  {
    name: 'UX/UI Design',
    slug: 'ui-ux-design',
    desc: 'User-centric interfaces that blend aesthetics with functionality and feel intuitive.',
    img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&q=85',
  },
  {
    name: 'SEO & Digital Marketing',
    slug: 'seo-marketing',
    desc: 'Data-driven strategies to boost your visibility and drive organic growth.',
    img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=85',
  },
  {
    name: 'Mobile App Development',
    slug: 'mobile-apps',
    desc: 'Native and cross-platform apps that deliver exceptional performance on every device.',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=85',
    fallback: '/services/saas001.jpg',
  },
];

/* Neutral placeholder so a broken image never leaves an empty hole */
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#2a2a2a"/><rect x="330" y="170" width="140" height="260" rx="22" fill="none" stroke="#6b6b6b" stroke-width="8"/><circle cx="400" cy="400" r="9" fill="#6b6b6b"/></svg>'
  );

/* main image → fallback image → placeholder */
const handleImgError = (e, fallback) => {
  const img = e.currentTarget;
  if (fallback && img.dataset.triedFallback !== '1') {
    img.dataset.triedFallback = '1';
    img.src = fallback;
  } else {
    img.onerror = null;
    img.src = PLACEHOLDER;
  }
};

const OurServices = () => {
  const [active, setActive] = useState(0);
  const total = services.length;

  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] px-3 sm:px-4 md:px-6 lg:px-10 py-8 md:py-12">
      <div className="w-full max-w-[1800px] mx-auto bg-white border border-black/10 rounded-2xl p-4 sm:p-6 lg:p-8 xl:p-10">

        {/* ── Header ── */}
        <header className="mb-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]">
              Our services
            </h2>
            {/* <p className="mt-2 flex items-center gap-2 sm:gap-3 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05] text-black/35">
              <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 shrink-0 text-black/60" aria-hidden="true" />
              &amp; digital growth.
            </p> */}
          </div>
          {/* <p className="max-w-xs text-sm leading-relaxed text-[#555]">
            Explore what we build, from websites and stores to apps and search growth, all
            under one roof.
          </p> */}
        </header>

        {/* ── Expanding strip ── */}
        <div className="flex flex-col gap-2 lg:flex-row lg:gap-3 lg:h-[clamp(26rem,62vh,40rem)]">
          {services.map((item, i) => {
            const isActive = i === active;
            return (
              <div
                key={item.name}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={item.name}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className={`group relative overflow-hidden rounded-2xl bg-[#141414] cursor-pointer
                  transition-all duration-500 ease-out motion-reduce:transition-none
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black
                  ${
                    isActive
                      ? 'h-64 sm:h-80 lg:h-auto lg:flex-[5_1_0%] xl:flex-[6_1_0%]'
                      : 'h-14 sm:h-16 lg:h-auto lg:flex-[1_1_0%]'
                  }`}
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImgError(e, item.fallback)}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 motion-reduce:transition-none ${
                    isActive ? 'scale-100 brightness-100' : 'scale-105 brightness-[0.6]'
                  }`}
                />

                {/* Shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />

                {/* Collapsed label (vertical on desktop) */}
                <div
                  className={`absolute inset-0 flex items-center justify-between px-4 text-white transition-opacity duration-300
                    lg:flex-col lg:items-center lg:justify-end lg:px-0 lg:pb-5
                    ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-200'}`}
                >
                  <span className="text-base lg:text-sm xl:text-base font-medium whitespace-nowrap lg:mb-6 lg:[writing-mode:vertical-rl] lg:rotate-180">
                    {item.name}
                  </span>
                  <Asterisk size={20} aria-hidden="true" />
                </div>

                {/* Expanded content */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 xl:p-6 text-white transition-opacity duration-300
                    ${isActive ? 'opacity-100 delay-200' : 'opacity-0 pointer-events-none'}`}
                >
                  <p className="text-xs text-white/60 mb-2">
                    {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </p>
                  <h3 className="text-xl sm:text-2xl xl:text-3xl font-semibold tracking-tight leading-tight">
                    {item.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{item.desc}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    tabIndex={isActive ? 0 : -1}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#e5e5e5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Learn more
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer row ── */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-black/50">
          <span>Hover or tap to explore</span>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1c1c1c] hover:gap-2.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rounded"
          >
            View all services
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurServices;