import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About)
   page   #f0f0ee    ink   #1c1c1c    body #555
   Light cards here so the page alternates with the dark
   "core values" panel above it on the About page.
───────────────────────────────────────────── */

const Testimonials = () => {
  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] px-4 md:px-6 pt-4 pb-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight mb-8">What our partners say</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <li
              key={testimonial.id}
              className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 flex flex-col"
            >
              <Quote size={20} className="text-black/25 mb-4" aria-hidden="true" />

              <blockquote className="text-base leading-relaxed text-[#1c1c1c] mb-6 flex-1">
                “{testimonial.content}”
              </blockquote>

              <div className="flex items-center gap-3 pt-6 border-t border-black/10">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-black/50">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;