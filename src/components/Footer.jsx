import React, { useState } from 'react';
import { Link as RouterLink, useInRouterContext } from 'react-router-dom';
import { Loader2, ArrowUpRight } from 'lucide-react';
import {
  FaXTwitter,
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa6';
import { cn } from '../lib/utils';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    panel #141414    white buttons on dark
   Layout: dark rounded panel + oversized wordmark.
───────────────────────────────────────────── */

const socials = [
  { name: 'X (Twitter)', Icon: FaXTwitter, href: 'https://x.com/webmagpie' },
  { name: 'LinkedIn', Icon: FaLinkedinIn, href: 'https://linkedin.com/company/webmagpie' },
  { name: 'Facebook', Icon: FaFacebookF, href: 'https://facebook.com/webmagpie' },
  { name: 'Instagram', Icon: FaInstagram, href: 'https://instagram.com/web_magpie' },
  { name: 'YouTube', Icon: FaYoutube, href: 'https://youtube.com/webmagpie' },
  { name: 'GitHub', Icon: FaGithub, href: 'https://github.com/webmagpie' },
];

const companyLinks = [
  { name: 'About Us', to: '/about' },
  { name: 'Our Projects', to: '/portfolio' },
  { name: 'Latest News', to: '/resources/news' },
  { name: 'Contact', to: '/contact' },
  { name: 'Careers', to: '/about' },
];

const payments = [
  {
    name: 'Visa',
    svg: (
      <svg viewBox="0 0 48 24" className="h-5 w-auto" aria-hidden="true">
        <text x="2" y="18" fontSize="16" fontWeight="900" fontFamily="Arial, sans-serif" fill="#1A1F71">
          VISA
        </text>
      </svg>
    ),
  },
  {
    name: 'Mastercard',
    svg: (
      <svg viewBox="0 0 38 24" className="h-5 w-auto" aria-hidden="true">
        <circle cx="13" cy="12" r="10" fill="#EB001B" opacity="0.9" />
        <circle cx="25" cy="12" r="10" fill="#F79E1B" opacity="0.9" />
        <path d="M19 5.5a10 10 0 0 1 0 13 10 10 0 0 1 0-13z" fill="#FF5F00" opacity="0.9" />
      </svg>
    ),
  },
  {
    name: 'PayPal',
    svg: (
      <svg viewBox="0 0 48 24" className="h-5 w-auto" aria-hidden="true">
        <path
          d="M16.5 5.5c2.8 0 4.5 1.2 4.5 3.7 0 3.1-2.2 5-5.6 5h-1.6l-.7 4.3H10l2.1-13h4.4zM14.7 12c1.8 0 2.8-.8 2.8-2.3 0-1.1-.7-1.7-2.1-1.7h-1.1L13.7 12h1z"
          fill="#003087"
        />
        <path
          d="M25.5 7.5c2.7 0 4.2 1.2 4.2 3.5 0 3.4-2.1 5.5-5.4 5.5h-1.2l-.5 3H19.8l2-12h3.7zM23.9 14c1.6 0 2.6-.9 2.6-2.5 0-1-.6-1.6-1.9-1.6h-.8l-.7 4.1h.8z"
          fill="#009CDE"
        />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    svg: (
      <svg viewBox="0 0 60 24" className="h-5 w-auto" aria-hidden="true">
        <text x="2" y="17" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif" fill="#635BFF">
          stripe
        </text>
      </svg>
    ),
  },
  {
    name: 'bKash',
    svg: (
      <svg viewBox="0 0 68 25" className="h-4 w-auto" fill="none" aria-hidden="true">
        <rect width="68" height="25" rx="4" fill="#e2136e" />
        <circle cx="12" cy="12.5" r="7" fill="#c0005e" />
        <text x="23" y="17" fontFamily="Arial" fontWeight="800" fontSize="12" fill="#fff">
          bKash
        </text>
      </svg>
    ),
  },
  {
    name: 'Nagad',
    svg: (
      <svg viewBox="0 0 60 24" className="h-5 w-auto" aria-hidden="true">
        <text x="2" y="17" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif" fill="#F58220">
          Nagad
        </text>
      </svg>
    ),
  },
  {
    name: 'Wise',
    svg: (
      <svg viewBox="0 0 60 24" className="h-5 w-auto" aria-hidden="true">
        <text x="2" y="17" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif" fill="#163300">
          Wise
        </text>
      </svg>
    ),
  },
  {
    name: 'AMEX',
    svg: (
      <svg viewBox="0 0 70 25" className="h-4 w-auto" fill="none" aria-hidden="true">
        <rect width="70" height="25" rx="4" fill="#2557d6" />
        <text x="5" y="17" fontFamily="Arial" fontWeight="800" fontSize="11" fill="#fff" letterSpacing="1.5">
          AMEX
        </text>
        <path d="M52 5 L68 5 L68 20 Q60 25 52 20 Z" fill="#1a44b8" />
        <text x="53" y="16" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#fff">
          ®
        </text>
      </svg>
    ),
  },
];

// Same 7 services and slugs as OurServices / LegacyStacked
const serviceLinks = [
  { name: 'Website Design & Development', path: '/services/web-development' },
  { name: 'E-Commerce', path: '/services/ecommerce' },
  { name: 'Landing Pages Design', path: '/services/landing-page' },
  { name: 'Shopify', path: '/services/shopify' },
  { name: 'UX/UI Design', path: '/services/ui-ux-design' },
  { name: 'SEO & Digital Marketing', path: '/services/seo-marketing' },
  { name: 'Mobile App Development', path: '/services/mobile-apps' },
];

// Works inside or outside a <Router>: falls back to a plain <a> if there is no router
const Link = ({ to, children, ...props }) => {
  const inRouter = useInRouterContext();
  return inRouter ? (
    <RouterLink to={to} {...props}>
      {children}
    </RouterLink>
  ) : (
    <a href={to} {...props}>
      {children}
    </a>
  );
};

const linkClass =
  'text-sm text-white/70 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded';

const Footer = ({ onNewSubscriber }) => {
  const services = serviceLinks;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setMessage('');
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setMessage('Subscribed successfully!');
        setEmail('');
        if (onNewSubscriber) onNewSubscriber();
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to subscribe');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Failed to connect to server');
    }
  };

  return (
    <footer className="bg-[#141414] text-white rounded-t-3xl">
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 md:pt-16 pb-5 md:pb-6">

        {/* ── TOP: newsletter + menus ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">

          {/* Newsletter + brand + socials */}
          <div className="sm:col-span-2">
            <h2 className="text-xl md:text-2xl font-medium leading-snug mb-5 max-w-md">
              Subscribe to get the latest digital trends and agency updates.
            </h2>

            <form onSubmit={handleSubscribe} className="w-full max-w-md">
              <div className="flex items-center bg-white/10 rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-white/60">
                <label htmlFor="footer-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="footer-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  autoComplete="email"
                  className="bg-transparent px-5 py-3.5 w-full outline-none text-sm text-white placeholder:text-white/50"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  aria-label="Subscribe"
                  className="bg-white text-black w-11 h-11 shrink-0 flex items-center justify-center rounded-full m-1 hover:bg-[#e5e5e5] transition-colors disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {status === 'loading' ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <ArrowUpRight size={18} />
                  )}
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={cn(
                  'mt-2 min-h-[1.25rem] text-xs font-semibold',
                  status === 'success' ? 'text-white' : 'text-rose-400'
                )}
              >
                {message}
              </p>
            </form>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Empowering brands through innovative digital solutions. We build high-performance
              products that drive growth and engagement.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map(({ name, Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="text-sm text-white/50 mb-4">Services</h3>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="text-sm text-white/50 mb-4">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.to} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ── PAYMENTS ── */}
        {/* <div className="py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/10">
          <p className="text-sm text-white/50">Secure payments via</p>
          <ul className="flex flex-wrap items-center gap-2">
            {payments.map((p) => (
              <li
                key={p.name}
                title={p.name}
                className="flex items-center justify-center rounded-lg bg-white px-3 py-2 min-w-[56px]"
              >
                <span className="sr-only">{p.name}</span>
                {p.svg}
              </li>
            ))}
          </ul>
        </div> */}

        {/* ── BIG WORDMARK ── */}
        <Link to="/" aria-label="WebMagpie home" className="block mt-8 md:mt-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded">
          <span className="block text-[12.8vw] whitespace-nowrap leading-[0.95] font-semibold tracking-tight text-white/90">
            Web<span className="text-white/50">Magpie</span>
          </span>
        </Link>

        {/* ── BOTTOM BAR ── */}
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} WebMagpie Digital Agency. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>

            {/* Hidden admin link — almost invisible, only you know it's there */}
            <Link
              to="/admin/login"
              aria-label="Admin"
              className="text-white/10 hover:text-white/40 transition-opacity text-xs"
            >
              ·
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;