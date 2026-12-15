import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with OurServices, WhatsNew, Navbar, Footer ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555

   Desktop : project list (scrolls when it gets long) + big preview.
   Mobile  : stacked cards.
   Every project has several images (page screenshots). They auto-rotate
   every SLIDE_MS, pause on hover/focus, and can be picked with the dots.
   Auto-rotation is off when the visitor prefers reduced motion.
───────────────────────────────────────────── */

const SLIDE_MS = 3500;

const works = [
  {
    name: 'SkinCare Brand',
    category: 'E-commerce',
    year: '2023–2025',
    images: [
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=85',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1400&q=85',
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1400&q=85',
    ],
  },
  {
    name: 'BookStore',
    category: 'E-commerce',
    year: '2023–2024',
    images: [
      'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=85',
    ],
  },
  {
    name: 'Portfolio Website',
    category: 'Personal branding',
    year: '2023–2025',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1400&q=85',
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85',
    ],
  },
  {
    name: 'SaaS Product',
    category: 'Landing page',
    year: '2023–2025',
    images: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85',
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1400&q=85',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
    ],
  },
  {
    name: 'Fashion Brand',
    category: 'Shopify store',
    year: '2023–2024',
    images: [
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1400&q=85',
      'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
    ],
  },
  {
    name: 'Mobile App',
    category: 'UX/UI redesign',
    year: '2023–2025',
    images: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1400&q=85',
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1400&q=85',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1400&q=85',
    ],
  },
];

/* Neutral placeholder so a broken image never leaves an empty hole */
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="1200" height="900" fill="#2a2a2a"/><rect x="400" y="290" width="400" height="320" rx="24" fill="none" stroke="#6b6b6b" stroke-width="10"/><circle cx="500" cy="390" r="26" fill="#6b6b6b"/></svg>'
  );

const handleImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = PLACEHOLDER;
};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

/* ─────────────────────────────────────────────
   Slides: stacked images that cross-fade on a timer
   running = false resets to the first image (after the fade-out)
   paused  = hold on the current image (e.g. while the pointer is on the panel)
   onCycleEnd = called after the last image instead of looping, so the parent
                can move on to the next project
───────────────────────────────────────────── */
function Slides({ work, running = true, paused = false, onCycleEnd, lazy = false }) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false); // hover / focus pause
  const [reduce, setReduce] = useState(false);
  const count = work.images.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    const onChange = (e) => setReduce(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // back to the first image once this project has faded out
  useEffect(() => {
    if (running) return undefined;
    const t = setTimeout(() => setIndex(0), 700);
    return () => clearTimeout(t);
  }, [running]);

  useEffect(() => {
    if (!running || paused || hold || reduce || count < 2) return undefined;
    const t = setTimeout(() => {
      if (index + 1 >= count && onCycleEnd) onCycleEnd();
      else setIndex((index + 1) % count);
    }, SLIDE_MS);
    return () => clearTimeout(t);
  }, [running, paused, hold, reduce, count, index, onCycleEnd]);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#2a2a2a]"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      {work.images.map((src, i) => (
        <img
          key={src + i}
          src={src}
          alt={i === index ? `${work.name}, ${work.category}, image ${i + 1} of ${count}` : ''}
          aria-hidden={i === index ? undefined : 'true'}
          loading={lazy ? 'lazy' : undefined}
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 motion-reduce:transition-none ${
            i === index ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ))}

      <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-black sm:text-sm sm:px-4 sm:py-1.5">
        {work.category}
      </span>

      {count > 1 && (
        <div className="absolute bottom-3 right-3 flex items-center rounded-full bg-black/50 px-1 backdrop-blur-sm">
          {work.images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${count} for ${work.name}`}
              aria-current={i === index ? 'true' : undefined}
              className={`group flex h-6 w-5 items-center justify-center rounded-full ${focusRing}`}
            >
              <span
                className={`block h-1.5 rounded-full bg-white transition-all duration-300 motion-reduce:transition-none ${
                  i === index ? 'w-4 opacity-100' : 'w-1.5 opacity-50 group-hover:opacity-80'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FeaturedWork() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false); // pointer / focus is on the desktop panel
  const listRef = useRef(null);
  const rowRefs = useRef([]);

  // after a project's images have all been shown, move to the next project
  const nextProject = useCallback(() => setActive((a) => (a + 1) % works.length), []);

  // keep the active row visible in the scrolling list (only while auto-playing)
  useEffect(() => {
    if (paused) return;
    const ul = listRef.current;
    const row = rowRefs.current[active];
    if (!ul || !row) return;
    const top = row.offsetTop - ul.offsetTop;
    if (top < ul.scrollTop || top + row.offsetHeight > ul.scrollTop + ul.clientHeight) {
      ul.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' });
    }
  }, [active, paused]);

  return (
    <section
      aria-labelledby="featured-work-heading"
      className="bg-[#f0f0ee] px-3 py-12 text-[#1c1c1c] sm:px-4 sm:py-14 md:px-6 md:py-20 lg:px-8 2xl:px-10"
    >
      <div className="mx-auto w-full max-w-[1800px]">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:justify-between md:mb-8">
          <h2
            id="featured-work-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Featured work
          </h2>

          <Link
            to="/portfolio"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            View all work
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* ── DESKTOP: scrollable list + preview (same fixed height) ── */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="hidden rounded-2xl bg-[#141414] p-8 text-white lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-12 xl:p-10 2xl:p-12">
          <div className="h-[clamp(26rem,64vh,46rem)] min-h-0">
            <ul
              ref={listRef}
              tabIndex={0}
              aria-label="Projects"
              className="h-full overflow-y-auto overscroll-contain border-t border-white/10 py-1 pl-3 pr-3 [scrollbar-color:rgba(255,255,255,0.25)_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {works.map((work, i) => {
                const isActive = active === i;
                return (
                  <li
                    key={work.name}
                    ref={(el) => (rowRefs.current[i] = el)}
                    className="border-b border-white/10"
                  >
                    <Link
                      to="/portfolio"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex items-center gap-4 rounded py-5 transition-colors motion-reduce:transition-none ${focusRing} ${
                        isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`relative h-14 w-14 shrink-0 2xl:h-16 2xl:w-16 overflow-hidden rounded-xl bg-[#2a2a2a] ring-2 transition-all duration-300 motion-reduce:transition-none ${
                          isActive
                            ? 'opacity-100 ring-white'
                            : 'opacity-70 ring-transparent group-hover:opacity-100'
                        }`}
                      >
                        <img
                          src={work.images[0]}
                          alt=""
                          referrerPolicy="no-referrer"
                          onError={handleImgError}
                          className="h-full w-full object-cover"
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-2xl font-semibold tracking-tight xl:text-3xl 2xl:text-4xl">
                          {work.name}
                        </span>
                        <span className="mt-1 block text-sm text-white/50">
                          {work.category} · {work.year}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={22}
                        aria-hidden="true"
                        className={`shrink-0 transition-all duration-300 motion-reduce:transition-none ${
                          isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Preview: every project's slides stacked, only the active one shows */}
          <div className="relative h-[clamp(26rem,64vh,46rem)] overflow-hidden rounded-xl bg-[#2a2a2a]">
            {works.map((work, i) => (
              <div
                key={work.name}
                aria-hidden={i === active ? undefined : 'true'}
                className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                  i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <Slides
                  work={work}
                  running={i === active}
                  paused={paused}
                  onCycleEnd={nextProject}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── MOBILE / TABLET: stacked cards, each with its own slides ── */}
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:hidden">
          {works.map((work) => (
            <li key={work.name} className="rounded-2xl bg-[#141414] p-2 text-white">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Slides work={work} lazy />
              </div>

              <Link
                to="/portfolio"
                className={`flex items-center justify-between gap-3 rounded px-3 pb-3 pt-4 ${focusRing}`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-lg font-semibold">{work.name}</span>
                  <span className="mt-0.5 block text-sm text-white/50">{work.year}</span>
                </span>
                <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-white/70" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}