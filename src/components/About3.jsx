import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeDollarSign,
  ClipboardList,
  Rocket,
  ShieldCheck,
  UserRound,
  Wrench,
} from 'lucide-react';

import { motion} from 'motion/react';
import Seo from './Seo';
// WebMagpie — About page
// Job of this page: who WebMagpie is, who it helps, why trust it, how it works.
// Demo/project work lives on the Projects page — not repeated here.
// If your projects route is different, change this one line:
const PROJECTS_PATH = '/portfolio';

const trustCards = [
  {
    icon: BadgeDollarSign,
    title: 'Clear pricing',
    text: 'Simple, upfront costs with no surprises.',
  },
  {
    icon: UserRound,
    title: 'One point of contact',
    text: 'You always know who to talk to.',
  },
  {
    icon: ShieldCheck,
    title: 'Support after launch',
    text: "We're here to help you keep growing.",
  },
];

const processSteps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Free homepage mockup',
    text: 'See your homepage concept before you commit to anything.',
  },
  {
    icon: Wrench,
    step: '02',
    title: 'Design & build',
    text: 'WebMagpie designs and builds your site — fast, mobile-friendly, and easy to update.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Launch & support',
    text: 'Your site goes live, with support after launch so you are never left alone.',
  },
];

export default function About3() {
  return (
    <main className="bg-[#f0f0ee] text-[#1c1c1c]">
        <Seo page="about"></Seo>
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        {/* <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#0b1f3a]">
          <span className="h-0.5 w-8 bg-[#f5c518]" aria-hidden="true" />
          ABOUT WEBMAGPIE
        </p> */}
       {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
             Get found. Get trusted. <span className="text-black/55">Get booked.</span>

            {/* Websites that help small businesses get 
            <span className="text-black/55"> found, trusted, and booked.</span> */}
             {/* Get found. Get trusted. <span className="text-[#b8910a]">Get booked.</span> */}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
             <p className="text-base mb-4">
            WebMagpie designs and builds fast, modern websites for small
            businesses — with clear pricing, one point of contact, and support
            after launch.
          </p>
          <p className="text-base mb-4">
            As a modern website and digital marketing agency, WebMagpie combines clean design, fast MERN Stack development, and SEO foundations — so your website doesn't just look good, it gets found on Google, builds trust, and turns visitors into enquiries, bookings, and sales.
          </p>
          {/* <p className="text-base">
            WebMagpie was founded by Jewel Hasan, a MERN Stack web developer.
          </p> */}
          </motion.p>
        </div>


        {/* <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-[#0b1f3a] sm:text-5xl lg:text-6xl">
          Websites that help small businesses get found, trusted, and booked.
        </h1> */}

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {trustCards.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f5c518]/25 text-[#0b1f3a]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-[#0b1f3a]">{title}</h2>
              <p className="mt-2 leading-relaxed text-[#555]">{text}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-20 text-3xl font-bold text-[#0b1f3a] sm:text-4xl">
          How working with WebMagpie works
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {processSteps.map(({ icon: Icon, step, title, text }) => (
            <article
              key={step}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0b1f3a] text-[#f5c518]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold tracking-widest text-black/30">
                  {step}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#0b1f3a]">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#555]">{text}</p>
            </article>
          ))}
        </div>

        <section className="mt-20 rounded-3xl bg-[#0b1f3a] p-8 text-white sm:p-12">
          <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
            Start with a free homepage mockup.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/75">
            Want to see example work first? Browse the demo projects, then
            claim your free mockup.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5c518] px-7 py-3.5 font-semibold text-black transition hover:bg-[#ffd83d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get my free mockup
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to={PROJECTS_PATH}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white ring-1 ring-white/40 transition hover:ring-[#f5c518] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See demo projects
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
