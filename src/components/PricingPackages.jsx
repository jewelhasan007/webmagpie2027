import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';
import Seo from './Seo';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Contact + Navbar)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   Pricing data — narrowed offer.
   One category only: business websites, landing
   pages (add-on), and MERN / Next.js web apps.
   SEO setup is included in every package;
   there are no standalone SEO, ads, branding,
   or mobile-app packages.
───────────────────────────────────────────── */
export const pricingCategories = [
  {
    id: 'websites',
    label: 'Websites',
    plans: [
      {
        name: 'Starter Website',
        description:
          'For a small business that needs its first professional website, fast.',
        price: '$499',
        priceNote: 'one-time',
        features: [
          'Up to 5 pages (Home, About, Services, Gallery/Reviews, Contact)',
          'Mobile-friendly design',
          'Contact form + click-to-call and booking buttons',
          'Google Map, social links, and opening hours',
          'Basic on-page SEO setup (titles, descriptions, Google indexing)',
          'Delivery in 10–14 days after content is received',
          '2 rounds of revisions included',
          '14 days of bug-fix support after launch',
        ],
        cta: 'Start with a free mockup',
        popular: false,
      },
      {
        name: 'Business Website',
        description:
          'For a growing business that wants more pages, a blog, and room to grow.',
        price: '$1,499',
        priceNote: 'one-time',
        features: [
          'Everything in Starter, up to 10 pages',
          'Easy-to-edit CMS (Next.js) for text and photo updates',
          'Blog setup',
          'Booking and contact forms connected to your email',
          'Advanced on-page SEO setup + speed optimization',
          'Delivery in 3–4 weeks after content is ready',
          '3 rounds of revisions included',
          '30 days of support after launch',
        ],
        cta: 'Start with a free mockup',
        popular: true,
      },
      {
        name: 'Store or Web App',
        description:
          'For online stores (Shopify or custom) and custom MERN / Next.js web apps — dashboards, booking systems, client portals.',
        price: '$2,999',
        priceNote: 'from · one-time',
        features: [
          'Everything in Business, plus store or app features agreed in writing first',
          'Payment gateway setup (Stripe / PayPal / Shopify Payments)',
          'Login and dashboard features if your project needs them',
          'Security and backup setup',
          'One point of contact from design to launch',
          'Delivery quoted per project, usually 4–8 weeks',
          '3 rounds of revisions included',
          '60 days of support after launch',
        ],
        cta: 'Discuss your project',
        popular: false,
      },
    ],
  },
];

const addOns = [
  { name: 'Landing page', note: 'One page, built to get calls and bookings', price: 'from $349' },
  { name: 'Extra page', note: 'Added to any package', price: '$99 / page' },
  { name: 'Logo + brand colors', note: 'Simple identity to match your website', price: 'from $299' },
  { name: 'Monthly care plan', note: 'Updates, backups, small text/photo changes', price: 'from $99 / month' },
];

const paymentRules = [
  '50% deposit to start, 50% before launch. Store or Web App: 40% to start, 30% at first version, 30% at launch.',
  'Delivery time starts once text, photos, and logo are received.',
  'A revision means text, photo, color, or small layout changes inside the agreed pages. New pages or new features are quoted before work begins — no surprise bills.',
  'Domain, hosting, and paid apps/plugins are paid by you directly to the provider.',
  'Not sure which package fits? Contact WebMagpie for a recommendation based on your goals and budget.',
];

const PricingPackages = () => {
  const category = pricingCategories[0];

  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] min-h-screen pt-28 pb-16 px-4 md:px-6">
      <Seo page="pricing"></Seo>
      <div className="max-w-6xl mx-auto">
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold mt-2 mb-5 leading-tight"
          >
            Website packages built to help your business{' '}
            <span className="text-black/55">get found, trusted, and booked.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg leading-relaxed"
          >
            WebMagpie designs and builds fast, modern websites for small businesses —
            with clear pricing, one point of contact, and support after launch.
            Choose a package, or start with a free homepage mockup.
          </motion.p>
        </div>

        {/* ── PRICING CARDS ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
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
                    {plan.priceNote}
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

        {/* ── ADD-ONS ── */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-2">Add-ons</h2>
          <p className="text-sm text-[#555] mb-6">
            Basic SEO setup is already included in every package above.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOns.map((addOn) => (
              <div key={addOn.name} className="bg-white border border-black/10 rounded-2xl p-5">
                <h3 className="text-base font-semibold mb-1">{addOn.name}</h3>
                <p className="text-sm text-[#555] leading-relaxed mb-4">{addOn.note}</p>
                <p className="text-lg font-bold tracking-tight">{addOn.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── PAYMENT & RULES ── */}
        <div className="mt-12 bg-white border border-black/10 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-4">How payment works</h2>
          <ul className="flex flex-col gap-3">
            {paymentRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2.5 text-sm text-[#555]">
                <Check size={15} className="flex-shrink-0 mt-0.5 text-[#1c1c1c]" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PricingPackages;
