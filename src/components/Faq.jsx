import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import Seo from './Seo';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   FAQ data — grouped by the same service
   categories used on the Pricing page so the
   nav submenu / anchors line up.
───────────────────────────────────────────── */
export const faqCategories = [
  {
    id: 'web-development',
    label: 'Web Development',
    faqs: [
      {
        question: 'How long does it take to build a website?',
        answer:
          'Most standard sites (3–10 pages) take 3–5 weeks from kickoff to launch, depending on scope, content readiness, and revision rounds. Larger custom web apps or e-commerce builds typically run 6–10 weeks. We\'ll give you a firm timeline once we scope your project.',
      },
      {
        question: 'What platforms or technologies do you build with?',
        answer:
          'We build custom sites with modern React and Tailwind CSS for speed, flexibility, and long-term maintainability. For content-heavy sites we can pair that with a headless CMS so your team can update pages without touching code.',
      },
      {
        question: 'Do you offer ongoing website maintenance after launch?',
        answer:
          'Yes. Every project includes a post-launch support window (30–180 days depending on package), and we offer ongoing maintenance plans after that for updates, security patches, backups, and small content changes.',
      },
      {
        question: "Can you redesign my existing website without losing my SEO rankings?",
        answer:
          'Yes — this is standard practice for us. We audit your current site structure, preserve or properly redirect existing URLs, maintain metadata and heading hierarchy, and monitor rankings closely in the weeks after launch.',
      },
      {
        question: 'Will my website be mobile-responsive?',
        answer:
          'Every site we build is fully responsive and tested across mobile, tablet, and desktop breakpoints. We also optimize for Core Web Vitals so pages load fast on real-world mobile connections, not just in a lab test.',
      },
    ],
  },
  {
    id: 'seo',
    label: 'Search Engine Optimisation',
    faqs: [
      {
        question: 'How long does it take to see SEO results?',
        answer:
          'Most clients start seeing measurable movement in rankings and organic traffic within 3–4 months, with more significant gains at the 6–12 month mark. SEO is a compounding investment — early technical and on-page fixes tend to show results fastest.',
      },
      {
        question: 'Do you guarantee first-page rankings?',
        answer:
          'No reputable SEO agency can honestly guarantee specific rankings — search algorithms change constantly and rankings depend on competition in your market. What we do guarantee is a transparent, documented strategy and monthly reporting so you can see exactly what\'s being done and why.',
      },
      {
        question: "What's included in your SEO packages?",
        answer:
          'Depending on the tier, this typically includes a technical SEO audit, keyword research and mapping, on-page optimization, content production, link-building, local SEO/Google Business Profile management, and monthly ranking and traffic reports.',
      },
      {
        question: 'Do you do local SEO for small businesses?',
        answer:
          'Yes. Local SEO — Google Business Profile optimization, local citations, review strategy, and location-based keyword targeting — is core to our Starter SEO package and especially effective for service-area businesses.',
      },
      {
        question: 'How do you measure SEO success?',
        answer:
          'We track organic traffic, keyword ranking positions, click-through rate, and — most importantly — conversions and leads generated from organic search. Rankings alone don\'t pay the bills, so we tie reporting back to business outcomes.',
      },
    ],
  },
  {
    id: 'digital-marketing-ppc',
    label: 'Digital Marketing & PPC',
    faqs: [
      {
        question: 'Which advertising platforms do you manage?',
        answer:
          'We run campaigns across Google Ads, Meta (Facebook & Instagram), and LinkedIn Ads, with platform choice depending on where your audience actually spends time and what your funnel looks like.',
      },
      {
        question: "What's a good budget to start with paid ads?",
        answer:
          "It depends on your industry and goals, but we typically recommend a minimum ad spend of $1,500–$3,000/month to gather enough data to optimize effectively, separate from our management fee. We'll help you set a realistic budget during strategy planning.",
      },
      {
        question: 'How do you optimize ad campaigns?',
        answer:
          'We run structured A/B tests on creative, copy, and audience targeting, monitor performance against cost-per-acquisition and ROAS targets, and adjust bids and budgets weekly based on what the data shows — not guesswork.',
      },
      {
        question: 'Do you handle ad creative and copywriting?',
        answer:
          'Yes, ad creative, copywriting, and landing page recommendations are included in our Growth and Scale packages. For Launch Ads we can work with creative you already have or scope design as an add-on.',
      },
    ],
  },
  {
    id: 'working-with-us',
    label: 'Working With Us',
    faqs: [
      {
        question: "What's your process for a new project?",
        answer:
          'It starts with a free discovery call to understand your goals, followed by a proposal with clear scope, pricing, and timeline. Once approved, we move into design/strategy, build/execution, review rounds, and launch — with regular check-ins throughout.',
      },
      {
        question: 'How much does a project typically cost?',
        answer:
          'Pricing varies by service and scope — check our Pricing page for package-level detail across web development, SEO, PPC, branding, analytics, and content. Every quote is scoped to your specific goals rather than a one-size-fits-all number.',
      },
      {
        question: 'Do you work with businesses outside your local area?',
        answer:
          'Yes, we work with clients remotely across time zones using video calls, shared project boards, and async updates. Most of our client relationships are run entirely remotely.',
      },
      {
        question: "What if I'm not happy with the work?",
        answer:
          'Every package includes structured revision rounds, and we don\'t consider a project finished until it meets the brief we agreed on. If something isn\'t working, tell us early — it\'s far easier to adjust course during a project than after launch.',
      },
      {
        question: 'How do I get started?',
        answer:
          'Book a free consultation through our Contact page and tell us a bit about your goals. We\'ll follow up to schedule a call, scope the right package, and get a proposal in front of you — usually within 1–2 business days.',
      },
    ],
  },
];

/* Ruled accordion row (no card chrome — hairlines carry the structure) */
const FAQItem = ({ faq, id, isOpen, onToggle }) => (
  <div className="border-t border-black/10 last:border-b">
    <h3>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        id={`${id}-button`}
        className="w-full flex items-center justify-between gap-4 text-left py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black rounded"
      >
        <span className="text-base font-semibold">{faq.question}</span>
        <ChevronDown
          size={18}
          className={cn(
            'flex-shrink-0 text-black/50 transition-transform duration-300',
            isOpen && 'rotate-180 text-black'
          )}
        />
      </button>
    </h3>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-button`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="pb-5 max-w-2xl text-sm leading-relaxed text-[#555]">{faq.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Faq = () => {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].id);
  const [openIndex, setOpenIndex] = useState(0);

  // Deep-link support: /faq#seo, /faq#digital-marketing-ppc, etc.
  useEffect(() => {
    const hash = location.hash?.replace('#', '');
    if (hash && faqCategories.some((c) => c.id === hash)) {
      setActiveCategory(hash);
      setOpenIndex(0);
    }
  }, [location.hash]);

  const category = faqCategories.find((c) => c.id === activeCategory) ?? faqCategories[0];

  const handleCategoryClick = (id) => {
    setActiveCategory(id);
    setOpenIndex(0);
  };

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
      <Seo page="faq"></Seo>
      <div className="max-w-6xl mx-auto">
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
              Got questions?
            <span className="text-black/55"> We've got answers.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Everything you need to know about working with us on web development, SEO, and digital
            marketing — organized by service so you can find what you're looking for fast.
          </motion.p>
        </div>


        {/* ── CATEGORY TABS ── */}
        <div role="tablist" aria-label="Service category" className="flex flex-wrap gap-2 mb-8">
          {faqCategories.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selected}
                onClick={() => handleCategoryClick(cat.id)}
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

        {/* ── ACCORDION LIST ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="max-w-3xl"
          >
            {category.faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                id={`${category.id}-${i}`}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── BOTTOM CTA ── */}
        <div className="mt-12 bg-[#141414] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
              Still have questions?
            </h2>
            <p className="text-base text-white/60 max-w-md">
              Can't find what you're looking for? Our team is happy to walk you through it.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#e5e5e5] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Faq;