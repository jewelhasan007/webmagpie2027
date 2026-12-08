import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ArrowRight,
  TrendingUp,
  Palette,
  Globe,
  Layout,

  Smartphone,
  ShoppingCart,
  Shapes,
} from 'lucide-react';
import { cn } from '../lib/utils';

/* ─────────────────────────────────────────────
   Menu data (unchanged structure, typos fixed)
───────────────────────────────────────────── */
export const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'Services',
    path: '/services',
    megaMenu: true,
    groups: [
      {
        title: 'Strategy & Growth',
        items: [
          {
            name: 'Digital Marketing',
            path: '/services/seo-marketing',
            icon: TrendingUp,
            desc: 'Data-driven campaigns that drive traffic',
          },
          {
            name: 'Brand Strategy',
            path: '/services/branding',
            icon: Palette,
            desc: 'Positioning and identity that stand out',
          },
        ],
      },
      {
        title: 'Web & Design',
        items: [
          {
            name: 'Website Design',
            path: '/services/web-development',
            icon: Globe,
            desc: 'Custom sites built to convert',
          },
          {
            name: 'Landing Page Design',
            path: '/services/landing-page',
            icon: Layout,
            desc: 'High-converting pages for your campaigns',
          },
          {
            name: 'UI/UX Design',
            path: '/services/ui-ux-design',
            icon: Shapes,
            desc: 'Intuitive interfaces users love',
          },
        ],
      },
      {
        title: 'Support & Scaling',
        items: [
          {
            name: 'Mobile Apps',
            path: '/services/mobile-apps',
            icon: Smartphone,
            desc: 'Native and cross-platform app builds',
          },
          {
            name: 'E-commerce',
            path: '/services/ecommerce',
            icon: ShoppingCart,
            desc: 'Online stores that sell around the clock',
          },
        ],
      },
    ],
    cta: {
      heading: 'Need Help Choosing a Service?',
      sub: 'Talk with our expert team and get a free consultation.',
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'Why WebMagpie',
    path: '/why',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Why WebMagpie',
    description:
      "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
    links: [
      { name: 'About Us', path: '/about', desc: 'Meet the team behind WebMagpie' },
      { name: 'Case Studies', path: '/portfolio', desc: 'Real results from real clients' },
    ],
    cta: {
      heading: 'Ready To Take The First Step?',
      sub: 'Contact us today to schedule a free consultation.',
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'How & Who We Help',
    path: '/how',
    megaMenu: true,
    layout: 'split-two-col',
    groups: [
      {
        title: 'How We Help',
        items: [
          { name: 'Marketing', path: '/how/marketing', desc: 'Get found by the right audience' },
          {
            name: 'Website Development',
            path: '/how/build-website',
            desc: 'Launch a site built to perform',
          },
          {
            name: 'Conversion Optimization',
            path: '/how/convert-leads',
            desc: 'Turn visitors into paying customers',
          },
          {
            name: 'Support & Maintenance',
            path: '/how/website-support',
            desc: 'Keep your site fast and secure',
          },
        ],
      },
      {
        title: 'Who We Help',
        items: [
          {
            name: 'B2B Organizations',
            path: '/who/b2b',
            desc: 'Scalable solutions for growing companies',
          },
          {
            name: 'Small Business',
            path: '/who/small-business',
            desc: 'Affordable growth for local businesses',
          },
        ],
      },
    ],
    cta: {
      heading: 'Not Sure Where To Start?',
      sub: "Tell us about your goals and we'll map out the right plan for you.",
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'Resources',
    path: '/portfolio',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Resources',
    description:
      'Stay informed with the latest insights, success stories, and industry news from the WebMagpie team.',
    links: [
      { name: 'Blogs', path: '/blog', desc: 'Tips, trends, and industry insights' },
      { name: 'Case Studies', path: '/portfolio', desc: "See how we've helped clients grow" },
      { name: 'News', path: '/resources/news', desc: 'Latest updates from WebMagpie' },
    ],
    cta: {
      heading: 'Want Fresh Insights?',
      sub: 'Subscribe to our newsletter and never miss an update.',
      label: 'Subscribe Now',
      path: '/contact',
    },
  },
  {
    name: 'Pricing',
    path: '/pricing',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Pricing Packages',
    description:
      'Transparent, value-focused plans for every stage of growth. Jump straight to pricing for the service you need.',
    links: [
      { name: 'Web Development', path: '/pricing#web-development', desc: 'From 3-page builds to full-stack platforms' },
      { name: 'Search Engine Optimisation', path: '/pricing#seo', desc: 'Rankings, traffic, and technical SEO' },
      { name: 'Digital Marketing & PPC', path: '/pricing#digital-marketing-ppc', desc: 'Paid campaigns across every channel' },
      { name: 'UI/UX & Branding', path: '/pricing#ui-ux-branding', desc: 'Identity systems and product design' },
    ],
    cta: {
      heading: 'Need A Custom Quote?',
      sub: "Every business is different — let's scope a plan around your goals.",
      label: 'Get A Quote',
      path: '/contact',
    },
  },
  {
    name: 'FAQs',
    path: '/faq',
    megaMenu: false,
    layout: 'two-col',
    heading: 'Frequently Asked Questions',
    description:
      "Answers to the questions we hear most — organized by service so you can jump straight to what you're curious about.",
    links: [
      { name: 'Web Development', path: '/faq#web-development', desc: 'Timelines, tech stack, and maintenance' },
      { name: 'Search Engine Optimisation', path: '/faq#seo', desc: "Results, rankings, and what's included" },
      { name: 'Digital Marketing & PPC', path: '/faq#digital-marketing-ppc', desc: 'Platforms, budgets, and optimization' },
      { name: 'Working With Us', path: '/faq#working-with-us', desc: 'Our process, pricing, and getting started' },
    ],
    cta: {
      heading: "Can't Find Your Answer?",
      sub: 'Reach out directly and our team will get back to you fast.',
      label: 'Contact Us',
      path: '/contact',
    },
  },
  { name: 'Contact', path: '/contact' },
];

const brandTitles = [
  'E-Commerce Product Research',
  'Web Development',
  'Digital Marketing',
  'UI/UX Experience',
  'SEO Optimization',
  'Brand Strategy',
];

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const getChildPaths = (link) => [
  link.path,
  ...(link.links?.map((i) => i.path) ?? []),
  ...(link.groups?.flatMap((g) => g.items.map((i) => i.path)) ?? []),
];

/* ─────────────────────────────────────────────
   Shared desktop pieces
───────────────────────────────────────────── */
const panelShell =
  'overflow-hidden rounded-3xl border border-black/5 bg-white shadow-2xl shadow-[#162660]/20';

// Full-width dark CTA bar (Services, How & Who)
const CtaBar = ({ cta, showSub }) => (
  <div className="relative flex items-center justify-between gap-6 overflow-hidden bg-[#1e2d50] px-8 py-5">
    <div className="pointer-events-none absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#22C55E]/10 blur-3xl" />
    <div className="relative z-10">
      <p className="text-base font-extrabold leading-snug text-white">{cta.heading}</p>
      {showSub && <p className="mt-1 text-xs text-white/50">{cta.sub}</p>}
    </div>
    <Link
      to={cta.path}
      className="relative z-10 whitespace-nowrap rounded-full bg-[#22C55E] px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#16A34A]"
    >
      {cta.label}
    </Link>
  </div>
);

// Dashed underline arrow link used in the text-style menus
const ArrowLink = ({ item, isActive, dark = false }) => (
  <div>
    <Link
      to={item.path}
      className={cn(
        'inline-flex w-fit items-center gap-1.5 border-b-2 border-dashed pb-1 text-sm font-semibold transition-all duration-200 hover:gap-2.5',
        isActive(item.path)
          ? 'border-[#22C55E] text-[#22C55E]'
          : dark
            ? 'border-white/30 text-white/70 hover:border-[#22C55E] hover:text-[#22C55E]'
            : 'border-gray-300 text-gray-800 hover:border-[#22C55E] hover:text-[#22C55E]'
      )}
    >
      {item.name}
      <ArrowRight size={13} />
    </Link>
    {item.desc && (
      <p className={cn('mt-1 text-xs leading-relaxed', dark ? 'text-white/35' : 'text-gray-500')}>
        {item.desc}
      </p>
    )}
  </div>
);

/* ─────────────────────────────────────────────
   Desktop mega menus
───────────────────────────────────────────── */

// Services — 3 icon columns + CTA bar
const ServicesMegaMenu = ({ link, isActive }) => (
  <div className={cn(panelShell, 'w-[780px] max-w-[calc(100vw-2rem)]')}>
    <div className="grid grid-cols-3 gap-10 p-8">
      {link.groups.map((group) => (
        <div key={group.title}>
          <h4 className="mb-4 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-[#1e2d50]">
            {group.title}
          </h4>
          <div className="flex flex-col gap-4">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group/item flex items-start gap-3 rounded-xl transition-transform duration-200 hover:translate-x-1"
                >
                  {Icon && (
                    <span
                      className={cn(
                        'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-colors duration-200',
                        active
                          ? 'bg-[#22C55E]/15 text-[#22C55E]'
                          : 'bg-gray-100 text-gray-500 group-hover/item:bg-[#22C55E]/15 group-hover/item:text-[#22C55E]'
                      )}
                    >
                      <Icon size={16} />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span
                      className={cn(
                        'flex items-center gap-1 text-sm font-semibold leading-tight transition-colors',
                        active ? 'text-[#22C55E]' : 'text-gray-800 group-hover/item:text-[#22C55E]'
                      )}
                    >
                      {item.name}
                      <ArrowRight
                        size={12}
                        className="-translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                      />
                    </span>
                    {item.desc && (
                      <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                        {item.desc}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
    <CtaBar cta={link.cta} />
  </div>
);

// How & Who We Help — 2 columns split + CTA bar
const HowWhoMegaMenu = ({ link, isActive }) => (
  <div className={cn(panelShell, 'w-[600px] max-w-[calc(100vw-2rem)]')}>
    <div className="grid grid-cols-2 gap-10 p-8">
      {link.groups.map((group, i) => (
        <div key={group.title} className={cn(i === 0 && 'border-r border-gray-100 pr-8')}>
          <h4 className="mb-4 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-[#1e2d50]">
            {group.title}
          </h4>
          <div className="flex flex-col gap-4">
            {group.items.map((item) => (
              <ArrowLink key={item.name} item={item} isActive={isActive} />
            ))}
          </div>
        </div>
      ))}
    </div>
    <CtaBar cta={link.cta} showSub />
  </div>
);

// Why / Resources / Pricing — text + links on the left, CTA card on the right
const TwoColMegaMenu = ({ link, isActive }) => (
  <div className={cn(panelShell, 'w-[640px] max-w-[calc(100vw-2rem)]')}>
    <div className="grid grid-cols-[1.2fr_1fr]">
      <div className="bg-white p-8">
        <h3 className="mb-3 text-base font-bold text-gray-900">{link.heading}</h3>
        <p className="mb-6 text-sm leading-relaxed text-gray-500">{link.description}</p>
        <div className="flex flex-col gap-4">
          {link.links.map((item) => (
            <ArrowLink key={item.name} item={item} isActive={isActive} />
          ))}
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#1e2d50] p-8 text-center">
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-[#22C55E]/10 blur-2xl" />
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-xl" />
        <h3 className="relative z-10 mb-3 text-lg font-extrabold leading-snug text-white">
          {link.cta.heading}
        </h3>
        <p className="relative z-10 mb-6 text-sm leading-relaxed text-white/60">{link.cta.sub}</p>
        <Link
          to={link.cta.path}
          className="relative z-10 rounded-full bg-[#22C55E] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#16A34A]"
        >
          {link.cta.label}
        </Link>
      </div>
    </div>
  </div>
);

const MegaPanel = ({ link, isActive }) => {
  if (link.layout === 'two-col') return <TwoColMegaMenu link={link} isActive={isActive} />;
  if (link.layout === 'split-two-col') return <HowWhoMegaMenu link={link} isActive={isActive} />;
  return <ServicesMegaMenu link={link} isActive={isActive} />;
};

/* ─────────────────────────────────────────────
   Mobile accordion (one open at a time)
───────────────────────────────────────────── */
const MobileCta = ({ cta, onClose }) => (
  <div className="mt-3 rounded-2xl border border-white/10 bg-[#1e2d50] p-4 text-center">
    <p className="mb-1 text-sm font-bold leading-snug text-white">{cta.heading}</p>
    <p className="mb-3 text-xs text-white/50">{cta.sub}</p>
    <Link
      to={cta.path}
      onClick={onClose}
      className="inline-flex w-full items-center justify-center rounded-full bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#16A34A]"
    >
      {cta.label}
    </Link>
  </div>
);

const MobileAccordion = ({ link, isActive, open, onToggle, onClose }) => {
  const groupActive = getChildPaths(link).some(isActive);

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          'flex w-full items-center justify-between rounded-xl px-4 py-3 transition-all',
          open || groupActive
            ? 'bg-[#22C55E]/10 font-bold text-[#22C55E]'
            : 'text-white/80 hover:text-[#22C55E]'
        )}
      >
        <span>{link.name}</span>
        <ChevronDown
          size={16}
          className={cn('transition-transform duration-300', open && 'rotate-180')}
        />
      </button>

      <div
        aria-hidden={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out',
          open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
            <div className="px-4 pb-3">
              {link.groups ? (
                link.groups.map((group) => (
                  <div key={group.title}>
                    <p className="mb-2 mt-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
                      {group.title}
                    </p>
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.path);
                      return (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={onClose}
                          className={cn(
                            'flex items-start gap-2.5 border-l-2 py-2 pl-3 text-sm transition-all duration-200',
                            active
                              ? 'border-[#22C55E] font-bold text-[#22C55E]'
                              : 'border-white/10 text-white/60 hover:border-[#22C55E] hover:text-[#22C55E]'
                          )}
                        >
                          {Icon && (
                            <span
                              className={cn(
                                'mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md',
                                active ? 'bg-[#22C55E]/20 text-[#22C55E]' : 'bg-white/10 text-white/50'
                              )}
                            >
                              <Icon size={12} />
                            </span>
                          )}
                          <span className="flex flex-col">
                            <span>{item.name}</span>
                            {item.desc && (
                              <span className="mt-0.5 text-xs font-normal text-white/35">
                                {item.desc}
                              </span>
                            )}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ))
              ) : (
                <>
                  <p className="mb-4 mt-2 text-xs leading-relaxed text-white/50">
                    {link.description}
                  </p>
                  <div className="flex flex-col gap-3">
                    {link.links.map((item) => (
                      <ArrowLink key={item.name} item={item} isActive={isActive} dark />
                    ))}
                  </div>
                </>
              )}

              <MobileCta cta={link.cta} onClose={onClose} />
            </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Main Navbar
───────────────────────────────────────────── */
const Navbar3 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMobile, setOpenMobile] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const closeMobile = () => {
    setIsOpen(false);
    setOpenMobile(null);
  };

  // Scroll: glass style after 40px, hide on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 120);
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    closeMobile();
  }, [location.pathname]);

  // Escape key + resize to desktop
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeMobile();
    const onResize = () => window.innerWidth >= 1024 && closeMobile();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Lock page scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isHidden = hidden && !isOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-out sm:px-5 sm:pt-4',
        isHidden ? '-translate-y-[130%]' : 'translate-y-0'
      )}
    >
      <div className="mx-auto max-w-7xl">
        {/* nav is `relative` so mega panels center on the whole pill, not on one item */}
        <nav
          aria-label="Main"
          className={cn(
            'relative flex items-center justify-between gap-4 rounded-full border px-4 py-2 transition-all duration-500 sm:px-6',
            scrolled || isOpen
              ? 'border-white/10 bg-[#162660]/85 shadow-2xl shadow-black/20 backdrop-blur-xl'
              : 'border-transparent bg-[#162660]'
          )}
        >
          {/* ── LOGO ── */}
          <Link to="/" className="group flex flex-shrink-0 items-center gap-2.5 whitespace-nowrap">
            <img
              src="/logo/logo.png"
              alt="WebMagpie Logo"
              className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-180 lg:h-10 lg:w-10"
            />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-wide text-white lg:text-xl">
                Web<span className="text-[#22C55E]">Magpie</span>
              </span>

              <div className="relative mt-1 hidden h-[14px] overflow-hidden xl:block">
                <div
                  className="tagline-track flex flex-col"
                  style={{ animation: 'tagline-scroll 14s linear infinite' }}
                >
                  {[...brandTitles, ...brandTitles].map((title, index) => (
                    <span
                      key={index}
                      className="h-[14px] text-[10px] uppercase leading-[14px] tracking-[3px] text-[#22C55E]"
                    >
                      {title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>

          {/* ── DESKTOP MENU ── */}
          <ul className="hidden flex-nowrap items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => {
              const active = getChildPaths(link).some(isActive);
              const textClass = active
                ? 'font-bold text-[#22C55E]'
                : 'font-medium text-white/85 hover:text-[#22C55E]';

              return (
                <li key={link.name} className="group flex-shrink-0">
                  {link.megaMenu ? (
                    <>
                      <button
                        type="button"
                        aria-haspopup="true"
                        className={cn(
                          'flex items-center gap-1 whitespace-nowrap py-2 text-sm transition-colors duration-300',
                          textClass
                        )}
                      >
                        {link.name}
                        <ChevronDown
                          size={14}
                          className="transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180"
                        />
                      </button>

                      {/* hover bridge (pt-4) keeps the menu open while moving the cursor down */}
                      <div
                        className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-4 opacity-0
                        transition-all duration-300
                        group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100
                        group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <MegaPanel link={link} isActive={isActive} />
                      </div>
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className={cn(
                        'group/link relative block whitespace-nowrap py-2 text-sm transition-colors duration-300',
                        textClass
                      )}
                    >
                      {link.name}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/link:w-full" />
                    </Link>
                  )}
                </li>
              );
            })}

            <li className="flex-shrink-0">
              <Link
                to="/contact"
                className="group/cta inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#16A34A]"
              >
                Get Started
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            </li>
          </ul>

          {/* ── MOBILE TOGGLE ── */}
          <button
            type="button"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-white lg:hidden"
            onClick={() => (isOpen ? closeMobile() : setIsOpen(true))}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>

        {/* ── MOBILE MENU ── */}
        <div
          id="mobile-menu"
          aria-hidden={!isOpen}
          className={cn(
            'grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out lg:hidden',
            isOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-3 flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto rounded-3xl border border-white/10 bg-[#162660]/95 p-3 backdrop-blur-xl">
              {navLinks.map((link) =>
                link.megaMenu ? (
                  <MobileAccordion
                    key={link.name}
                    link={link}
                    isActive={isActive}
                    open={openMobile === link.name}
                    onToggle={() => setOpenMobile(openMobile === link.name ? null : link.name)}
                    onClose={closeMobile}
                  />
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={closeMobile}
                    className={cn(
                      'rounded-xl px-4 py-3 transition-all',
                      isActive(link.path)
                        ? 'bg-[#22C55E]/10 font-bold text-[#22C55E]'
                        : 'text-white/80 hover:text-[#22C55E]'
                    )}
                  >
                    {link.name}
                  </Link>
                )
              )}

              <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-3">
                <a
                  href="tel:+8801XXXXXXXXX"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#22C55E] py-3 font-bold text-white"
                >
                  <Phone size={16} />
                  Call Now
                </a>
                <Link
                  to="/contact"
                  onClick={closeMobile}
                  className="rounded-full bg-white py-3 text-center font-bold text-[#162660]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* tagline loop (pure CSS, replaces the motion animation) */}
      <style>{`
        @keyframes tagline-scroll {
          from { transform: translateY(0); }
          to   { transform: translateY(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tagline-track { animation: none !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar3;