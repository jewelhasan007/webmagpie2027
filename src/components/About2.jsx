import { Link } from 'react-router-dom';
import { ArrowRight, BadgeDollarSign, ShieldCheck, UserRound } from 'lucide-react';

// WebMagpie — About page
// Honest agency copy: no founded year, no project/client/team counts,
// no testimonials. Demo work is labelled as demo work.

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

const demoWork = [
  {
    name: 'Skin Craft — Demo',
    label: 'Aesthetic clinic homepage concept',
    url: 'https://skincareskincraft.netlify.app/',
    // Replace with your own screenshot in public/images/ when ready:
    image: '/images/demo-skin-craft.jpg',
  },
  {
    name: 'Auré Aesthetics — Demo',
    label: 'Aesthetic clinic homepage concept',
    url: 'https://skinsculpt-aesthetic-studio.vercel.app/',
    image: '/images/demo-aure-aesthetics.jpg',
  },
];

export default function About2() {
  return (
    <main className="bg-[#f0f0ee] text-[#1c1c1c]">
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#0b1f3a]">
          <span className="h-0.5 w-8 bg-[#f5c518]" aria-hidden="true" />
          ABOUT WEBMAGPIE
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-[#0b1f3a] sm:text-5xl lg:text-6xl">
          Websites that help small businesses get found, trusted, and booked.
        </h1>

        <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-[#555]">
          <p>
            WebMagpie designs and builds fast, modern websites for small
            businesses — with clear pricing, one point of contact, and support
            after launch.
          </p>
          <p>
            Our focus is clinics and local service businesses that need more
            than a social page: a real website where customers can see
            services, prices, and reviews, and book in one tap.
          </p>
          <p className="text-base">
            WebMagpie was founded by Jewel Hasan, a MERN Stack web developer.
          </p>
        </div>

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

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-[#0b1f3a] sm:text-4xl">
            Demo work
          </h2>
          <p className="rounded-full bg-[#f5c518]/25 px-4 py-2 text-sm font-medium text-[#0b1f3a]">
            Example concepts — not client results
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {demoWork.map((demo) => (
            <a
              key={demo.name}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
            >
              <img
                src={demo.image}
                alt={`${demo.name} — ${demo.label}`}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <span className="flex items-center justify-between gap-4 p-6">
                <span>
                  <span className="block text-lg font-bold text-[#0b1f3a]">
                    {demo.name}
                  </span>
                  <span className="mt-1 block text-sm text-[#555]">
                    {demo.label}
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-[#0b1f3a] transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>

        <section className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0b1f3a] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
            Start with a free homepage mockup.
          </h2>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f5c518] px-7 py-3.5 font-semibold text-black transition hover:bg-[#ffd83d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get my free mockup
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </section>
      </section>
    </main>
  );
}
