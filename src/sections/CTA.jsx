import React from 'react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    panel #141414
   Same dark panel pattern as the FAQ page's bottom call-to-action.
───────────────────────────────────────────── */

const CTA = () => {
  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] px-4 md:px-6 pt-4 pb-16">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#141414] rounded-2xl p-6 md:p-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-white mb-4 max-w-xl">
              Ready to build your next digital product?
            </h2>
            <p className="text-base leading-relaxed text-white/60 max-w-lg">
              Let's collaborate to create something extraordinary. Our team is ready to turn your
              ideas into reality.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#e5e5e5] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a conversation
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;