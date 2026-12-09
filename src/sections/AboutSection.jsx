import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About)
   page   #f0f0ee    ink   #1c1c1c    body #555
   Scale: text-sm / text-base for UI, text-3xl–4xl for section titles.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

const stats = [
  { label: 'Projects completed', value: '100+' },
  { label: 'Happy clients', value: '50+' },
  { label: 'Years of experience', value: '6+' },
  { label: 'Team experts', value: '25+' },
];

const AboutSection = () => {
  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] px-4 md:px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

        {/* ── IMAGES ── */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop"
            alt="WebMagpie tech team working"
            className="w-full aspect-[4/3] object-cover rounded-2xl"
            referrerPolicy="no-referrer"
          />

          {/* Secondary image, tucked into the corner */}
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
            alt="Team collaboration"
            className="absolute bottom-4 right-4 w-1/3 aspect-[4/3] object-cover rounded-xl border-4 border-[#f0f0ee]"
            referrerPolicy="no-referrer"
          />

          {/* Trust badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md">
            <CheckCircle2 size={16} />
            <span className="text-sm font-medium">Trusted partner</span>
          </div>
        </div>

        {/* ── COPY + STATS ── */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-4">
            Empowering digital growth since 2020
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-[#555] mb-8">
            WebMagpie is a full-service agency dedicated to helping businesses navigate the complex
            digital landscape. We combine creative vision with technical precision to deliver
            results that matter.
          </p>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t border-black/10 pt-4 flex flex-col-reverse">
                <dt className="text-sm text-black/50 mt-1">{stat.label}</dt>
                <dd className="text-3xl font-bold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            to="/about-stats"
            className="inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Learn more about us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;