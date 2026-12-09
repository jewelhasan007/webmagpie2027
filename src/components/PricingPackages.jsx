import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Contact + Navbar)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   Pricing data — one entry per service category.
   Only "Web Development" mirrors the real figures
   from the reference design; the rest are sample
   placeholders — swap in real numbers/copy per
   category before shipping.
───────────────────────────────────────────── */
export const pricingCategories = [
  {
    id: 'web-development',
    label: 'Web Development',
    plans: [
      {
        name: 'Basic Package',
        description:
          'Ideal for startups needing a fast, professional, and fully responsive web presence.',
        price: '$499',
        priceNote: 'ONE-TIME',
        features: [
          '3-Page Premium Responsive Design',
          'Built with Modern React & Tailwind CSS',
          'Secure Standard Contact Form Setup',
          'Core Mobile & Load Speed Optimization',
          '30 Days Post-Launch Maintenance Support',
        ],
        cta: 'Book Basic Package Consultation',
        popular: false,
      },
      {
        name: 'Premium Package',
        description:
          'Perfect for growing brands requiring custom CMS controls, integrations, and animations.',
        price: '$1,499',
        priceNote: 'ONE-TIME',
        features: [
          'Up to 10 Pages Bespoke Web App',
          'Complete Content Management (CMS) Setup',
          'Advanced API & Database Integrations',
          'Custom Framer Motion Page Animations',
          'Strict Core Web Vitals Optimization',
          '90 Days Priority Developer SLA Support',
        ],
        cta: 'Book Premium Package Consultation',
        popular: true,
      },
      {
        name: 'Advanced Package',
        description:
          'Enterprise full-stack platform with custom databases, subscriptions, and security.',
        price: '$2,999',
        priceNote: 'ONE-TIME',
        features: [
          'Custom Full-Stack SaaS Architecture',
          'Dynamic PostgreSQL/NoSQL Integrations',
          'Stripe & PayPal Secure Billing Pipeline',
          'Live Client Analytics & Chart Dashboards',
          'Role-Based Multi-User Configurations',
          '180 Days Dedicated Developer Support',
        ],
        cta: 'Book Advanced Package Consultation',
        popular: false,
      },
    ],
  },
  {
    id: 'seo',
    label: 'Search Engine Optimisation',
    plans: [
      {
        name: 'Starter SEO',
        description: 'Foundational on-page SEO for businesses just getting found online.',
        price: '$699',
        priceNote: '/ MONTH',
        features: [
          'Technical SEO Audit & Fixes',
          'Keyword Research & Mapping',
          'On-Page Optimization (10 Pages)',
          'Monthly Ranking Report',
        ],
        cta: 'Book Starter SEO Consultation',
        popular: false,
      },
      {
        name: 'Growth SEO',
        description: 'Ongoing content and link-building for businesses ready to scale traffic.',
        price: '$1,499',
        priceNote: '/ MONTH',
        features: [
          'Everything in Starter SEO',
          '4 SEO-Optimized Blog Posts / Month',
          'Authoritative Link-Building Campaign',
          'Local SEO & Google Business Profile',
          'Bi-Weekly Strategy Calls',
        ],
        cta: 'Book Growth SEO Consultation',
        popular: true,
      },
      {
        name: 'Enterprise SEO',
        description: 'Full-funnel SEO strategy for competitive, multi-location businesses.',
        price: '$3,299',
        priceNote: '/ MONTH',
        features: [
          'Everything in Growth SEO',
          'Multi-Location / Multi-Language SEO',
          'Dedicated SEO Strategist',
          'Custom Analytics Dashboard',
          'Priority Support SLA',
        ],
        cta: 'Book Enterprise SEO Consultation',
        popular: false,
      },
    ],
  },
  {
    id: 'digital-marketing-ppc',
    label: 'Digital Marketing & PPC',
    plans: [
      {
        name: 'Launch Ads',
        description: 'A single-channel campaign to start generating qualified leads.',
        price: '$899',
        priceNote: '/ MONTH',
        features: [
          'Single-Platform Ad Management',
          'Audience Research & Targeting',
          'Landing Page Conversion Review',
          'Monthly Performance Report',
        ],
        cta: 'Book Launch Ads Consultation',
        popular: false,
      },
      {
        name: 'Growth Ads',
        description: 'Cross-channel campaigns with ongoing testing and optimization.',
        price: '$1,999',
        priceNote: '/ MONTH',
        features: [
          'Everything in Launch Ads',
          'Multi-Platform Campaign Management',
          'A/B Creative & Copy Testing',
          'Conversion Tracking & Attribution',
          'Weekly Optimization Cycles',
        ],
        cta: 'Book Growth Ads Consultation',
        popular: true,
      },
      {
        name: 'Scale Ads',
        description: 'Full-service paid media management for aggressive growth targets.',
        price: '$4,499',
        priceNote: '/ MONTH',
        features: [
          'Everything in Growth Ads',
          'Dedicated Media Buyer',
          'Advanced Audience & Retargeting Suite',
          'Custom ROAS Dashboard',
          'Priority Support SLA',
        ],
        cta: 'Book Scale Ads Consultation',
        popular: false,
      },
    ],
  },
  {
    id: 'ui-ux-branding',
    label: 'UI/UX & Branding',
    plans: [
      {
        name: 'Brand Starter',
        description: 'Core identity essentials for new and early-stage businesses.',
        price: '$1,199',
        priceNote: 'ONE-TIME',
        features: [
          'Logo & Visual Identity Design',
          'Color Palette & Typography System',
          'Basic Brand Guidelines PDF',
          '2 Rounds of Revisions',
        ],
        cta: 'Book Brand Starter Consultation',
        popular: false,
      },
      {
        name: 'Brand & Product Design',
        description: 'A complete identity plus UI/UX design system for your product.',
        price: '$2,999',
        priceNote: 'ONE-TIME',
        features: [
          'Everything in Brand Starter',
          'Full UI/UX Design System',
          'High-Fidelity Prototypes',
          'Design Handoff & Dev Documentation',
          '90 Days Design Support',
        ],
        cta: 'Book Brand & Product Consultation',
        popular: true,
      },
      {
        name: 'Enterprise Design',
        description: 'Ongoing design partnership for evolving, multi-product brands.',
        price: '$5,499',
        priceNote: 'ONE-TIME',
        features: [
          'Everything in Brand & Product Design',
          'Multi-Product Design System',
          'Dedicated Product Designer',
          'Quarterly Brand Refresh Reviews',
          '180 Days Design Support',
        ],
        cta: 'Book Enterprise Design Consultation',
        popular: false,
      },
    ],
  },
];

/* "ONE-TIME" → "one-time"   ·   "/ MONTH" → "/ month"  (no double slash) */
const formatNote = (note) => {
  const clean = note.replace(/^\/\s*/, '').toLowerCase();
  return clean === 'one-time' ? clean : `/ ${clean}`;
};

const PricingPackages = () => {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(pricingCategories[0].id);

  // Deep-link support: /pricing#seo, /pricing#digital-marketing-ppc, etc.
  useEffect(() => {
    const hash = location.hash?.replace('#', '');
    if (hash && pricingCategories.some((c) => c.id === hash)) {
      setActiveCategory(hash);
    }
  }, [location.hash]);

  const category = pricingCategories.find((c) => c.id === activeCategory) ?? pricingCategories[0];

  /* The one orchestrated moment: headline lines rise into place once. */
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: 0 },
          transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] min-h-screen pt-28 pb-16 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
             Results-driven {" "}
            <span className="text-black/55">agency plans.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Transparent, value-focused service levels tailored to scale your brand. Pick a service
            below to see what each plan includes.
          </motion.p>
        </div>

        {/* ── CATEGORY TABS ── */}
        <div role="tablist" aria-label="Service category" className="flex flex-wrap gap-2 mb-8">
          {pricingCategories.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-3.5 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-colors',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black',
                  selected
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#555] border-black/10 hover:border-black/40 hover:text-black'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ── PRICING CARDS ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
          >
            {category.plans.map((plan) => {
              const dark = plan.popular;
              return (
                <div
                  key={plan.name}
                  className={cn(
                    'relative rounded-2xl p-6 md:p-8 flex flex-col',
                    dark ? 'bg-[#141414] text-white' : 'bg-white border border-black/10'
                  )}
                >
                  {/* "Most Popular" badge */}
                  {dark && (
                    <span className="absolute -top-3 left-6 md:left-8 bg-white text-black text-xs font-semibold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                      Most popular
                    </span>
                  )}

                  <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                  <p
                    className={cn(
                      'text-sm leading-relaxed mb-6',
                      dark ? 'text-white/60' : 'text-[#555]'
                    )}
                  >
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                    <span className={cn('text-sm', dark ? 'text-white/50' : 'text-black/50')}>
                      {formatNote(plan.priceNote)}
                    </span>
                  </div>

                  <div className={cn('border-t mb-6', dark ? 'border-white/15' : 'border-black/10')} />

                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          'flex items-start gap-2.5 text-sm',
                          dark ? 'text-white/75' : 'text-[#555]'
                        )}
                      >
                        <Check
                          size={15}
                          className={cn('flex-shrink-0 mt-0.5', dark ? 'text-white' : 'text-[#1c1c1c]')}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    state={{ package: plan.name, category: category.label }}
                    className={cn(
                      'w-full py-3 px-4 rounded-full text-sm font-semibold text-center transition-colors',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                      dark
                        ? 'bg-white text-black hover:bg-[#e5e5e5] focus-visible:outline-white'
                        : 'border border-black/20 text-[#1c1c1c] hover:bg-black hover:text-white hover:border-black focus-visible:outline-black'
                    )}
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PricingPackages;