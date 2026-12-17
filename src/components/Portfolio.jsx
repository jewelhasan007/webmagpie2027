import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import Seo from './Seo';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with OurServices, FeaturedWork, Navbar, Footer ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Monochrome: flat overlays, white pill chips, no gradients, glow blobs
   or blue/navy accents.
───────────────────────────────────────────── */

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

/* embedded = true when used as a section inside another page (no navbar offset) */
const Portfolio = ({ embedded = false }) => {
  const reduce = useReducedMotion();

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.5, delay, ease: 'easeOut' },
        };

  return (
    <section
      aria-labelledby="portfolio-heading"
      className={`bg-[#f0f0ee] px-3 text-[#1c1c1c] sm:px-4 md:px-6 lg:px-8 2xl:px-10 ${
        embedded ? 'py-12 sm:py-14 md:py-20' : 'pb-16 pt-28 md:pb-20 md:pt-32'
      }`}
    >
      <Seo page="portfolio"></Seo>
      <div className="mx-auto w-full max-w-[1800px]">
        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <motion.h2
            id="portfolio-heading"
            {...rise()}
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Check out our work
          </motion.h2>

          <motion.div {...rise(0.05)}>
            <Link
              to="/portfolio"
              className={`inline-flex w-fit items-center gap-2 rounded-full bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black ${focusRing}`}
            >
              View all projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {PROJECTS.map((project, index) => (
            <motion.div key={project.id} {...rise(Math.min(index, 5) * 0.06)}>
              <Link
                to={`/portfolio/${project.id}`}
                className={`group relative block aspect-square overflow-hidden rounded-2xl bg-[#141414] ${focusRing}`}
              >
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />

                {/* flat dark overlay: light at rest, stronger on hover / focus */}
                <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/70 group-focus-visible:bg-black/70 motion-reduce:transition-none" />

                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                  <span className="mb-3 w-fit rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
                    {project.category}
                  </span>

                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold leading-tight text-white md:text-2xl">
                        {project.title}
                      </h3>

                      {/* description reveals on hover / focus (always visible on touch) */}
                      <p className="mt-2 max-h-24 overflow-hidden text-sm leading-relaxed text-white/80 transition-all duration-500 motion-reduce:transition-none [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:max-h-24 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:max-h-24 [@media(hover:hover)]:group-focus-visible:opacity-100">
                        {project.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>

                <span className="sr-only">{project.title}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;