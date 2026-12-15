import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowLeft, Calendar, User, Tag, ExternalLink, Check, ArrowUpRight } from 'lucide-react';
import CTA from '../sections/CTA';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Portfolio, OurServices, FAQ, About ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Monochrome: no blue/navy accents, no glow blobs, no heavy shadows.
   Note: this is plain JavaScript (no TypeScript generics) for a .jsx file.
───────────────────────────────────────────── */

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

const overview = [
  {
    title: 'The challenge',
    text: 'The client needed a way to consolidate complex data streams into a single, intuitive interface that could be used by both technical and non-technical team members.',
  },
  {
    title: 'The solution',
    text: 'We developed a custom React-based dashboard with a modular architecture, allowing for real-time updates and personalized views for different user roles.',
  },
  {
    title: 'The result',
    text: 'A 40% increase in operational efficiency and a significant reduction in data reporting errors across the entire organization.',
  },
];

const PortfolioDetails = () => {
  const { id } = useParams();
  const reduce = useReducedMotion();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: 'easeOut' },
        };

  const liveUrl = project.liveUrl || project.link || project.url;

  const meta = [
    { Icon: User, label: 'Client', value: project.client },
    { Icon: Calendar, label: 'Year', value: project.year },
    { Icon: Tag, label: 'Category', value: project.category },
  ];

  return (
    <div className="bg-[#f0f0ee] text-[#1c1c1c]">
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-28 md:px-6 md:pb-20 md:pt-32">
        {/* BACK LINK */}
        <Link
          to="/portfolio"
          className={`group mb-8 inline-flex items-center gap-2 rounded text-sm font-medium text-[#555] transition-colors hover:text-black md:mb-10 ${focusRing}`}
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
          />
          Back to portfolio
        </Link>

        {/* HERO: text + image */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div {...rise()}>
            <span className="inline-block rounded-full bg-[#1c1c1c] px-3 py-1 text-xs font-medium text-white">
              {project.category}
            </span>

            <h1 className="mb-6 mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              {project.title}
            </h1>

            <p className="mb-8 text-base leading-relaxed text-[#555] md:text-lg">
              {project.description} We delivered a comprehensive solution that exceeded client
              expectations and set new industry standards for performance and design.
            </p>

            {/* META: ruled list */}
            <dl className="mb-8 border-t border-black/10">
              {meta.map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-black/10 py-3.5"
                >
                  <dt className="flex items-center gap-2 text-sm text-[#555]">
                    <Icon size={15} aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="text-right text-sm font-semibold">{value}</dd>
                </div>
              ))}

              <div className="flex items-center justify-between gap-4 border-b border-black/10 py-3.5">
                <dt className="flex items-center gap-2 text-sm text-[#555]">
                  <ExternalLink size={15} aria-hidden="true" />
                  Live link
                </dt>
                <dd className="text-right text-sm font-semibold">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 rounded hover:underline ${focusRing}`}
                    >
                      View project
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-normal text-[#555]">Not public</span>
                  )}
                </dd>
              </div>
            </dl>

            {/* KEY FEATURES */}
            {project.features?.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold">Key features</h2>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[#1c1c1c]/85">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1c1c1c] text-white"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-relaxed md:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          <motion.div {...rise(0.1)} className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white p-2">
              <img
                src={project.image}
                alt={project.title}
                className="h-auto w-full rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        {/* PROJECT OVERVIEW */}
        <section aria-labelledby="overview-heading" className="mt-16 md:mt-24">
          <h2
            id="overview-heading"
            className="mb-8 text-3xl font-bold tracking-tight md:text-4xl"
          >
            Project overview
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {overview.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-white p-6 md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#1c1c1c] text-sm font-medium text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#555] md:text-base">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <CTA />
    </div>
  );
};

export default PortfolioDetails;