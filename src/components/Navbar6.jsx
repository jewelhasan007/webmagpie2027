import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ArrowRight,
  Palette,
  Globe,
  Layout,
  Smartphone,
  Sigma,
  TrendingUp,
  ShoppingCart,
  ShoppingBag,
  Package,
} from 'lucide-react';
import { cn } from '../lib/utils';

/* ─────────────────────────────────────────────
   COLOR PALETTE (taken from Navbar4)
   top bar     rgba(240,240,238,.75)   text #1c1c1c   CTA #000 / #fff
   scrolled    rgba(20,20,20,.72)      text #fff      CTA #fff / #000
   dropdown    #fff                    text #1c1c1c   hover #f1f1ef
   mobile      rgba(15,15,15,.97)      text #fff
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   Router-free helpers (no react-router needed)
   - Link: plain anchor, so it works outside <Router>
   - usePathname: reads window.location and stays in sync
───────────────────────────────────────────── */
const Link = ({ to, children, ...props }) => (
  <a href={to} {...props}>
    {children}
  </a>
);

const usePathname = () => {
  const [pathname, setPathname] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return pathname;
};

/* ─────────────────────────────────────────────
   Menu data (same structure as your original Navbar)
───────────────────────────────────────────── */
// export const navLinks = [
//   { name: 'Home', path: '/' },
//   {
//     name: 'Services',
//     path: '/services',
//     megaMenu: true,
//     groups: [
//       {
//         title: 'Strategy & Growth',
//         items: [
//           { name: 'Digital Marketing', path: '/services/seo-marketing', icon: TrendingUp, desc: 'Data-driven campaigns that drive traffic' },
//           { name: 'Brand Strategy', path: '/services/branding', icon: Palette, desc: 'Positioning and identity that stand out' },
//         ],
//       },
//       {
//         title: 'Web & Design',
//         items: [
//           { name: 'Website Design', path: '/services/web-development', icon: Globe, desc: 'Custom sites built to convert' },
//           { name: 'Landing Page Design', path: '/services/landing-page', icon: Layout, desc: 'High-converting pages for your campaigns' },
//           { name: 'UI/UX Design', path: '/services/ui-ux-design', icon: Globe, desc: 'Intuitive interfaces users love' },
//         ],
//       },
//       {
//         title: 'Support & Scaling',
//         items: [
//           { name: 'Mobile Apps', path: '/services/mobile-apps', icon: Smartphone, desc: 'Native and cross-platform app builds' },
//           { name: 'E-commerce', path: '/services/ecommerce', icon: ShoppingCart, desc: 'Online stores that sell around the clock' },
//         ],
//       },
//     ],
//     cta: {
//       heading: 'Need Help Choosing a Service?',
//       sub: 'Talk with our expert team and get a free consultation.',
//       label: 'Schedule A Call',
//       path: '/contact',
//     },
//   },
//   {
//     name: 'Why WebMagpie',
//     path: '/why',
//     megaMenu: true,
//     layout: 'two-col',
//     heading: 'Why WebMagpie',
//     description:
//       "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
//     links: [
//       { name: 'About Us', path: '/about', desc: 'Meet the team behind WebMagpie' },
//       { name: 'Case Studies', path: '/portfolio', desc: 'Real results from real clients' },
//     ],
//     cta: {
//       heading: 'Ready To Take The First Step?',
//       sub: 'Contact us today to schedule a free consultation.',
//       label: 'Schedule A Call',
//       path: '/contact',
//     },
//   },
//   {
//     name: 'How & Who We Help',
//     path: '/how',
//     megaMenu: true,
//     layout: 'split-two-col',
//     groups: [
//       {
//         title: 'How We Help',
//         items: [
//           { name: 'Marketing', path: '/how/marketing', desc: 'Get found by the right audience' },
//           { name: 'Website Development', path: '/how/build-website', desc: 'Launch a site built to perform' },
//           { name: 'Convertion Optimization', path: '/how/convert-leads', desc: 'Turn visitors into paying customers' },
//           { name: 'Support & Maintenance', path: '/how/website-support', desc: 'Keep your site fast and secure' },
//         ],
//       },
//       {
//         title: 'Who We Help',
//         items: [
//           { name: 'B2B Organizations', path: '/who/b2b', desc: 'Scalable solutions for growing companies' },
//           { name: 'Small Business', path: '/who/small-business', desc: 'Affordable growth for local businesses' },
//         ],
//       },
//     ],
//     cta: {
//       heading: 'Not Sure Where To Start?',
//       sub: "Tell us about your goals and we'll map out the right plan for you.",
//       label: 'Schedule A Call',
//       path: '/contact',
//     },
//   },
//   {
//     name: 'Resources',
//     path: '/portfolio',
//     megaMenu: true,
//     layout: 'two-col',
//     heading: 'Resources',
//     description:
//       'Stay informed with the latest insights, success stories, and industry news from the WebMagpie team.',
//     links: [
//       { name: 'Blogs', path: '/blog', desc: 'Tips, trends, and industry insights' },
//       { name: 'Case Studies', path: '/portfolio', desc: "See how we've helped clients grow" },
//       { name: 'News', path: '/resources/news', desc: 'Latest updates from WebMagpie' },
//     ],
//     cta: {
//       heading: 'Want Fresh Insights?',
//       sub: 'Subscribe to our newsletter and never miss an update.',
//       label: 'Subscribe Now',
//       path: '/contact',
//     },
//   },
//   {
//     name: 'Pricing',
//     path: '/pricing',
//     megaMenu: true,
//     layout: 'two-col',
//     heading: 'Pricing Packages',
//     description:
//       'Transparent, value-focused plans for every stage of growth. Jump straight to pricing for the service you need.',
//     links: [
//       { name: 'Web Development', path: '/pricing#web-development', desc: 'From 3-page builds to full-stack platforms' },
//       { name: 'Search Engine Optimisation', path: '/pricing#seo', desc: 'Rankings, traffic, and technical SEO' },
//       { name: 'Digital Marketing & PPC', path: '/pricing#digital-marketing-ppc', desc: 'Paid campaigns across every channel' },
//       { name: 'UI/UX & Branding', path: '/pricing#ui-ux-branding', desc: 'Identity systems and product design' },
//     ],
//     cta: {
//       heading: 'Need A Custom Quote?',
//       sub: "Every business is different — let's scope a plan around your goals.",
//       label: 'Get A Quote',
//       path: '/contact',
//     },
//   },
//   {
//     name: 'FAQs',
//     path: '/faq',
//     megaMenu: false,
//     layout: 'two-col',
//     heading: 'Frequently Asked Questions',
//     description:
//       "Answers to the questions we hear most — organized by service so you can jump straight to what you're curious about.",
//     links: [
//       { name: 'Web Development', path: '/faq#web-development', desc: 'Timelines, tech stack, and maintenance' },
//       { name: 'Search Engine Optimisation', path: '/faq#seo', desc: "Results, rankings, and what's included" },
//       { name: 'Digital Marketing & PPC', path: '/faq#digital-marketing-ppc', desc: 'Platforms, budgets, and optimization' },
//       { name: 'Working With Us', path: '/faq#working-with-us', desc: 'Our process, pricing, and getting started' },
//     ],
//     cta: {
//       heading: "Can't Find Your Answer?",
//       sub: 'Reach out directly and our team will get back to you fast.',
//       label: 'Contact Us',
//       path: '/contact',
//     },
//   },
//   { name: 'Contact', path: '/contact' },
// ];

export const navLinks = [
  { name: 'Home', path: '/' },

  {
    name: 'Services',
    path: '/services',
    megaMenu: true,
    groups: [
      // 1. Web & Design
      {
        title: 'Web & Design',
        items: [
          {
            name: 'Website Design & Development',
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
            icon: Sigma,
            desc: 'Intuitive interfaces users love',
          },
          {
            name: 'Mobile Apps',
            path: '/services/mobile-apps',
            icon: Smartphone,
            desc: 'Native and cross-platform app builds',
          },
        ],
      },

      // 2. Strategy & Growth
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

      // 3. E-commerce & Marketplace Solutions
      {
        title: 'E-commerce & Marketplace Solutions',
        items: [
          {
            name: 'E-commerce',
            path: '/services/ecommerce',
            icon: ShoppingCart,
            desc: 'Online stores that sell around the clock',
          },
          {
            name: 'Shopify Store Setup',
            path: '/services/shopify-store-setup',
            icon: ShoppingBag,
            desc: 'Custom Shopify stores built to sell',
          },
          {
            name: 'Amazon FBA Consultation',
            path: '/services/amazon-fba-consultation',
            icon: Package,
            desc: 'Expert guidance for launching and scaling Amazon businesses',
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

  // Why WebMagpie
  {
    name: 'Why WebMagpie',
    path: '/why',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Why WebMagpie',
    description:
      "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
    links: [
      {
        name: 'About Us',
        path: '/about',
        desc: 'Meet the team behind WebMagpie',
      },
      {
        name: 'Case Studies',
        path: '/portfolio',
        desc: 'Real results from real clients',
      },
    ],
    cta: {
      heading: 'Ready To Take The First Step?',
      sub: 'Contact us today to schedule a free consultation.',
      label: 'Schedule A Call',
      path: '/contact',
    },
  },

  // How & Who We Help
  {
    name: 'How & Who We Help',
    path: '/how',
    megaMenu: true,
    layout: 'split-two-col',
     description:
      "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
    groups: [
      {
        title: 'How We Help',
        description:
          "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
        items: [
          {
            name: 'Marketing',
            path: '/how/marketing',
            desc: 'Get found by the right audience',
          },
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
        description:
          "We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we're here to guide the process.",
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

  // Resources
  {
    name: 'Resources',
    path: '/portfolio',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Resources',
    description:
      'Stay informed with the latest insights, success stories, and industry news from the WebMagpie team.',
    links: [
      {
        name: 'Blogs',
        path: '/blog',
        desc: 'Tips, trends, and industry insights',
      },
      {
        name: 'Case Studies',
        path: '/portfolio',
        desc: "See how we've helped clients grow",
      },
      {
        name: 'News',
        path: '/resources/news',
        desc: 'Latest updates from WebMagpie',
      },
    ],
    cta: {
      heading: 'Want Fresh Insights?',
      sub: 'Subscribe to our newsletter and never miss an update.',
      label: 'Subscribe Now',
      path: '/contact',
    },
  },

  // Pricing
  {
    name: 'Pricing',
    path: '/pricing',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Pricing Packages',
    description:
      'Transparent, value-focused plans for every stage of growth. Jump straight to pricing for the service you need.',
    links: [
      {
        name: 'Web Development',
        path: '/pricing#web-development',
        desc: 'From 3-page builds to full-stack platforms',
      },
      {
        name: 'Search Engine Optimisation',
        path: '/pricing#seo',
        desc: 'Rankings, traffic, and technical SEO',
      },
      {
        name: 'Digital Marketing & PPC',
        path: '/pricing#digital-marketing-ppc',
        desc: 'Paid campaigns across every channel',
      },
      {
        name: 'UI/UX & Branding',
        path: '/pricing#ui-ux-branding',
        desc: 'Identity systems and product design',
      },
    ],
    cta: {
      heading: 'Need A Custom Quote?',
      sub: "Every business is different — let's scope a plan around your goals.",
      label: 'Get A Quote',
      path: '/contact',
    },
  },

  // FAQs
  {
    name: 'FAQs',
    path: '/faq',
    megaMenu: false,
    layout: 'two-col',
    heading: 'Frequently Asked Questions',
    description:
      "Answers to the questions we hear most — organized by service so you can jump straight to what you're curious about.",
    links: [
      {
        name: 'Web Development',
        path: '/faq#web-development',
        desc: 'Timelines, tech stack, and maintenance',
      },
      {
        name: 'Search Engine Optimisation',
        path: '/faq#seo',
        desc: "Results, rankings, and what's included",
      },
      {
        name: 'Digital Marketing & PPC',
        path: '/faq#digital-marketing-ppc',
        desc: 'Platforms, budgets, and optimization',
      },
      {
        name: 'Working With Us',
        path: '/faq#working-with-us',
        desc: 'Our process, pricing, and getting started',
      },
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
   Desktop Mega Menu — Services (3 groups + CTA bar)
───────────────────────────────────────────── */
const ServicesMegaMenu = ({ link, isActive }) => (
  <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden w-[1120px] max-w-[calc(100vw-48px)] text-left">
    <div className="p-8 xl:p-10">
      <div className="grid grid-cols-3 gap-8 xl:gap-12">
        {link.groups.map((group, i) => (
          <div key={i}>
            <h4 className="text-[#1c1c1c] font-semibold text-xs uppercase tracking-widest mb-4 whitespace-nowrap">
              {group.title}
            </h4>
            <div className="flex flex-col gap-3">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name}>
                    <Link
                      to={item.path}
                      className={cn(
                        'flex items-center gap-2.5 group/item transition-all duration-200 hover:translate-x-1',
                        isActive(item.path) ? 'text-black' : 'text-[#1c1c1c] hover:text-black'
                      )}
                    >
                      {Icon && (
                        <span
                          className={cn(
                            'flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200',
                            isActive(item.path)
                              ? 'bg-black text-white'
                              : 'bg-[#f1f1ef] text-gray-500 group-hover/item:bg-black group-hover/item:text-white'
                          )}
                        >
                          <Icon size={15} />
                        </span>
                      )}
                      <span className="text-sm font-semibold leading-tight">{item.name}</span>
                      <ArrowRight
                        size={12}
                        className="opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 ml-auto flex-shrink-0"
                      />
                    </Link>
                    {item.desc && (
                      <p className="text-xs text-gray-500 mt-1 ml-10 leading-relaxed">{item.desc}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="relative bg-[#141414] flex items-center justify-between px-8 py-5 overflow-hidden">
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <p className="relative z-10 text-white font-extrabold text-base">{link.cta.heading}</p>
      <Link
        to={link.cta.path}
        className="relative z-10 px-6 py-2.5 bg-white hover:bg-[#e5e5e5] text-black rounded-lg text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap ml-6"
      >
        {link.cta.label}
      </Link>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Desktop Mega Menu — How & Who We Help (split 2-col + CTA bar)
───────────────────────────────────────────── */
const HowWhoMegaMenu = ({ link, isActive }) => (
  <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden w-[720px] max-w-[calc(100vw-48px)] text-left">
    <div className="p-8">
      <div className="grid grid-cols-2 gap-10">
        {link.groups.map((group, i) => (
          <div key={i} className={cn(i === 0 && 'border-r border-gray-100 pr-8')}>
            <h4 className="text-[#1c1c1c] font-semibold text-xs uppercase tracking-widest mb-4 whitespace-nowrap">
              {group.title}
            </h4>
            <div className="flex flex-col gap-4">
              {group.items.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.path}
                    className={cn(
                      'inline-flex items-center gap-1.5 text-sm font-semibold border-b-2 border-dashed pb-1 w-fit transition-all duration-200 hover:gap-2.5',
                      isActive(item.path)
                        ? 'text-black border-black'
                        : 'text-[#1c1c1c] border-gray-300 hover:text-black hover:border-black'
                    )}
                  >
                    {item.name}
                    <ArrowRight size={13} />
                  </Link>
                  {item.desc && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="relative bg-[#141414] flex items-center justify-between px-8 py-5 overflow-hidden">
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="relative z-10">
        <p className="text-white font-extrabold text-base leading-snug">{link.cta.heading}</p>
        <p className="text-white/50 text-xs mt-1">{link.cta.sub}</p>
      </div>
      <Link
        to={link.cta.path}
        className="relative z-10 px-6 py-2.5 bg-white hover:bg-[#e5e5e5] text-black rounded-lg text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap ml-6"
      >
        {link.cta.label}
      </Link>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Desktop Mega Menu — Two-col (text + links | dark CTA card)
───────────────────────────────────────────── */
const TwoColMegaMenu = ({ link, isActive }) => (
  <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden w-[760px] max-w-[calc(100vw-48px)] text-left">
    <div className="grid grid-cols-2">
      <div className="p-8 bg-white">
        <h3 className="text-[#1c1c1c] font-bold text-base mb-3">{link.heading}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">{link.description}</p>

        <div className="flex flex-col gap-4">
          {link.links.map((item) => (
            <div key={item.name}>
              <Link
                to={item.path}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-semibold border-b-2 border-dashed pb-1 w-fit transition-all duration-200 hover:gap-2.5',
                  isActive(item.path)
                    ? 'text-black border-black'
                    : 'text-[#1c1c1c] border-gray-400 hover:text-black hover:border-black'
                )}
              >
                {item.name}
                <ArrowRight size={14} />
              </Link>
              {item.desc && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="relative bg-[#141414] flex flex-col items-center justify-center text-center p-8 overflow-hidden">
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/5 blur-xl pointer-events-none" />
        <h3 className="relative z-10 text-white font-extrabold text-lg leading-snug mb-3">{link.cta.heading}</h3>
        <p className="relative z-10 text-white/60 text-sm leading-relaxed mb-6">{link.cta.sub}</p>
        <Link
          to={link.cta.path}
          className="relative z-10 px-6 py-3 bg-white hover:bg-[#e5e5e5] text-black rounded-lg text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg"
        >
          {link.cta.label}
        </Link>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Mobile accordion
───────────────────────────────────────────── */
const MobileCta = ({ cta, onClose }) => (
  <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
    <p className="text-white font-bold text-sm leading-snug mb-1">{cta.heading}</p>
    <p className="text-white/50 text-xs mb-3">{cta.sub}</p>
    <Link
      to={cta.path}
      onClick={onClose}
      className="inline-flex items-center justify-center w-full bg-white hover:bg-[#e5e5e5] text-black px-5 py-2.5 rounded-lg text-sm font-bold transition-all"
    >
      {cta.label}
    </Link>
  </div>
);

const MobileAccordion = ({ link, isActive, onClose }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cn(
          'w-full flex items-center justify-between py-3 px-4 rounded-xl transition-all',
          open ? 'text-white font-bold bg-white/10' : 'text-white/75 hover:text-white'
        )}
      >
        <span>{link.name}</span>
        <ChevronDown size={16} className={cn('transition-transform duration-300', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-2">
              {link.groups ? (
                <>
                  {link.groups.map((group, i) => (
                    <div key={i} className="px-4 pb-1">
                      <p className="text-white/40 text-[10px] uppercase tracking-[2px] font-semibold mt-3 mb-2">
                        {group.title}
                      </p>
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={onClose}
                            className={cn(
                              'flex items-start gap-2.5 py-2 pl-2 text-sm border-l-2 transition-all duration-200 hover:pl-3',
                              isActive(item.path)
                                ? 'text-white font-bold border-white'
                                : 'text-white/60 hover:text-white border-white/10 hover:border-white'
                            )}
                          >
                            {Icon && (
                              <span
                                className={cn(
                                  'flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-md transition-colors duration-200 mt-0.5',
                                  isActive(item.path) ? 'bg-white/20 text-white' : 'bg-white/10 text-white/50'
                                )}
                              >
                                <Icon size={12} />
                              </span>
                            )}
                            <span className="flex flex-col">
                              <span>{item.name}</span>
                              {item.desc && (
                                <span className="text-white/35 text-xs font-normal mt-0.5">{item.desc}</span>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                  <div className="mx-4 mt-3">
                    <MobileCta cta={link.cta} onClose={onClose} />
                  </div>
                </>
              ) : (
                <div className="px-4 pb-2">
                  <p className="text-white/50 text-xs leading-relaxed mb-4">{link.description}</p>
                  <div className="flex flex-col gap-3 mb-4">
                    {link.links.map((item) => (
                      <div key={item.name}>
                        <Link
                          to={item.path}
                          onClick={onClose}
                          className={cn(
                            'inline-flex items-center gap-1.5 text-sm font-semibold border-b border-dashed pb-1 w-fit transition-all duration-200',
                            isActive(item.path)
                              ? 'text-white border-white'
                              : 'text-white/70 border-white/30 hover:text-white hover:border-white'
                          )}
                        >
                          {item.name}
                          <ArrowRight size={13} />
                        </Link>
                        {item.desc && <p className="text-white/35 text-xs mt-1 leading-relaxed">{item.desc}</p>}
                      </div>
                    ))}
                  </div>
                  <MobileCta cta={link.cta} onClose={onClose} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Navbar5 (no react-router dependency)
   - top:     light floating pill (24px gap from top)
   - scrolled: dark bar, flush to top (no gap)
   - rendered in a portal so it is ALWAYS fixed
───────────────────────────────────────────── */
const Navbar6 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Works for window scroll AND inner scroll containers (capture)
  useEffect(() => {
    const check = (e) => {
      const t = e && e.target && e.target !== document ? e.target : null;
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
        t && typeof t.scrollTop === 'number' ? t.scrollTop : 0
      );
      setScrolled(y > 40);
    };
    check();
    document.addEventListener('scroll', check, { passive: true, capture: true });
    return () => document.removeEventListener('scroll', check, { capture: true });
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (path) => pathname === path;

  // colour tokens per state
  const linkIdle = scrolled ? 'text-white/90 hover:text-white/60' : 'text-[#1c1c1c] hover:text-black/55';
  const linkActive = scrolled ? 'text-white font-bold' : 'text-black font-bold';

  const isMegaActive = (link) =>
    (link.links
      ? link.links.some((i) => isActive(i.path))
      : link.groups?.flatMap((g) => g.items).some((i) => isActive(i.path))) || isActive(link.path);

  // keep wide panels inside the viewport
  const panelAlign = (index) =>
    index === 1 ? 'left-1/2 -translate-x-1/2' : index === 0 ? 'left-0' : index >= 4 ? 'right-0' : 'left-1/2 -translate-x-1/2';

  return createPortal(
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-[9999] transition-all duration-300',
        'p-0'
      )}
    >
      <div
        className={cn(
          'relative mx-auto flex items-center justify-between flex-nowrap gap-4 transition-all duration-300 backdrop-blur-xl',
          scrolled
            ? 'max-w-none h-[68px] px-4 lg:px-[50px] rounded-b-3xl bg-[rgba(20,20,20,0.72)] shadow-[0_6px_24px_rgba(0,0,0,0.25)] border-b border-white/10'
            : 'max-w-none h-16 lg:h-20 px-4 lg:px-[50px] rounded-b-3xl bg-[rgba(240,240,238,0.75)] shadow-[0_8px_30px_rgba(0,0,0,0.12)]'
        )}
      >
        {/* ── LOGO ── */}
        <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap group flex-shrink-0">
          <div className="relative w-9 h-9 lg:w-10 lg:h-10 flex items-center justify-center flex-shrink-0">
            <img
              src="/logo-logo.png"
              alt="WebMagpie Logo"
              className="w-full h-full object-contain transition-transform duration-500 group-hover:rotate-180"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span
              className={cn(
                'text-lg lg:text-xl font-extrabold tracking-wide transition-colors duration-300',
                scrolled ? 'text-white' : 'text-[#1c1c1c]'
              )}
            >
              Web
              <span className={cn('transition-colors duration-300', scrolled ? 'text-[#22C55E]' : 'text-black/55')}>
                Magpie
              </span>
              {/* <span className={cn('transition-colors duration-300', scrolled ? 'text-white/60' : 'text-black/55')}>
                Magpie
              </span> */}
            </span>

            <div className="relative h-[14px] overflow-hidden mt-1 hidden xl:block">
              <motion.div
                animate={{ y: ['0%', '-50%'] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="flex flex-col"
              >
                {[...brandTitles, ...brandTitles].map((title, index) => (
                  <span
                    key={index}
                    className={cn(
                      'text-[10px] uppercase tracking-[3px] h-[14px] leading-[14px] transition-colors duration-300',
                      scrolled ? 'text-white/55' : 'text-black/50'
                    )}
                  >
                    {title}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </Link>

        {/* ── DESKTOP MENU ── */}
        <div className="hidden lg:flex h-full items-center gap-4 xl:gap-7 flex-nowrap">
          {navLinks.map((link, index) => (
            <div
              key={link.name}
              className={cn('group flex-shrink-0 h-full flex items-center', index !== 1 && 'relative')}
            >
              {link.megaMenu ? (
                <>
                  <button
                    type="button"
                    aria-haspopup="true"
                    className={cn(
                      'flex items-center gap-1 cursor-pointer text-sm whitespace-nowrap transition-all duration-300',
                      isMegaActive(link) ? linkActive : cn('font-medium', linkIdle)
                    )}
                  >
                    {link.name}
                    <ChevronDown
                      size={15}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  </button>

                  <div
                    className={cn(
                      'absolute top-full pt-6 opacity-0 invisible transition-all duration-300',
                      'group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible',
                      panelAlign(index)
                    )}
                  >
                    {link.layout === 'two-col' ? (
                      <TwoColMegaMenu link={link} isActive={isActive} />
                    ) : link.layout === 'split-two-col' ? (
                      <HowWhoMegaMenu link={link} isActive={isActive} />
                    ) : (
                      <ServicesMegaMenu link={link} isActive={isActive} />
                    )}
                  </div>
                </>
              ) : (
                <Link
                  to={link.path}
                  className={cn(
                    'text-sm whitespace-nowrap transition-all duration-300',
                    isActive(link.path) ? linkActive : cn('font-medium', linkIdle)
                  )}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}

          <Link
            to="/contact"
            className={cn(
              'px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-lg hover:scale-105 flex-shrink-0',
              scrolled
                ? 'bg-white text-black hover:bg-[#e5e5e5]'
                : 'bg-black text-white hover:bg-[#222]'
            )}
          >
            Get Started
          </Link>
        </div>

        {/* ── MOBILE HAMBURGER ── */}
        <button
          className={cn(
            'lg:hidden flex-shrink-0 transition-colors',
            scrolled ? 'text-white' : 'text-[#1c1c1c]'
          )}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
              'lg:hidden bg-[rgba(15,15,15,0.97)] border border-white/10 p-4 rounded-2xl flex flex-col gap-1',
              'max-h-[calc(100vh-96px)] overflow-y-auto',
              'mx-3 mt-2 mb-3'
            )}
          >
            {navLinks.map((link) =>
              link.megaMenu ? (
                <MobileAccordion
                  key={link.name}
                  link={link}
                  isActive={isActive}
                  onClose={() => setIsOpen(false)}
                />
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'py-3 px-4 rounded-xl transition-all',
                    isActive(link.path)
                      ? 'text-white font-bold bg-white/10'
                      : 'text-white/75 hover:text-white'
                  )}
                >
                  {link.name}
                </Link>
              )
            )}

            <div className="flex flex-col gap-3 mt-3 pt-3 border-t border-white/10">
              <a
                href="tel:+8801XXXXXXXXX"
                className="flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl font-bold"
              >
                <Phone size={16} />
                Call Now
              </a>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-white/10 border border-white/20 text-white py-3 rounded-xl text-center font-bold"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>,
    document.body
  );
};

export default Navbar6;