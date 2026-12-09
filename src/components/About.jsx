import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import AboutSection from '../sections/AboutSection';
import Testimonials from '../sections/Testimonials';
import { Users, Target, Shield, Award } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

const values = [
  {
    title: 'Innovation',
    description: 'We constantly push the boundaries of what is possible in the digital space.',
    icon: Target,
  },
  {
    title: 'Integrity',
    description: 'We believe in transparent communication and building long-term trust with our partners.',
    icon: Shield,
  },
  {
    title: 'Excellence',
    description: 'Our commitment to quality ensures that every project we deliver is world-class.',
    icon: Award,
  },
  {
    title: 'Collaboration',
    description: 'We work closely with our clients to ensure their vision is perfectly realized.',
    icon: Users,
  },
];

const About = () => {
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
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
             Building the digital
            <span className="text-black/55"> future together.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Founded in 2020, WebMagpie started with a simple mission: to help businesses
          leverage technology to achieve their full potential. Today, we are a global team of
          designers, developers, and strategists.
          </motion.p>
        </div>


<AboutSection />

      {/* ── CORE VALUES ── */}
      <section className="px-4 md:px-6 py-12">
        <div className="max-w-6xl mx-auto bg-[#141414] rounded-2xl p-6 md:p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-white">Our core values</h2>
            <p className="mt-2 max-w-lg text-base text-white/60">
              The principles that guide everything we do at Nexus Digital.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <li key={value.title} className="group border-t border-white/15 pt-6">
                <div className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center mb-4 transition-colors group-hover:bg-white group-hover:text-black">
                  <value.icon size={18} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
<Testimonials></Testimonials>
    </motion.div>
  );
};

export default About;