import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import ServiceSection from '../sections/ServiceSection';
import Process from './Process';
import CTA from '../sections/CTA';


/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    ink   #1c1c1c    body #555
   Scale: text-base for body, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

const Services = () => {
  const reduce = useReducedMotion();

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#f0f0ee] text-[#1c1c1c] pt-28"
    >
      {/* ── HEADER ── */}
      <header className="max-w-6xl mx-auto px-4 md:px-6 mb-12">
        <h1 className="font-bold tracking-tight leading-[1.1] text-4xl md:text-5xl">
          <span className="block overflow-hidden pb-1">
            <motion.span className="block" {...rise(0)}>
              Comprehensive digital
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span className="block" {...rise(1)}>
              solutions.
            </motion.span>
          </span>
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#555]">
          From initial concept to final launch and beyond, we provide the expertise and tools
          needed to build successful digital products.
        </p>
      </header>

    <ServiceSection></ServiceSection>
    <Process></Process>
    <CTA></CTA>
    </motion.div>
  );
};

export default Services;