import {
  Code2,
  ShoppingBag,
  TrendingUp,
  Palette,
  Zap,
  Smartphone,
  Image,
  ShoppingCart,
  PanelsTopLeft,
  Cloud,
  Building2,
  Terminal,
  BriefcaseBusiness,
} from 'lucide-react';

import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-3xl–4xl for section titles.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

const iconMap = {
  Code2,
  ShoppingBag,
  TrendingUp,
  Palette,
  Zap,
  Smartphone,
  Image,
  ShoppingCart,
  PanelsTopLeft,
  Cloud,
  Building2,
  Terminal,
  BriefcaseBusiness,
};

const ServiceSection = () => {
  return (
    <section
      id="services"
      className="bg-[#f0f0ee] text-[#1c1c1c] px-4 md:px-6 py-12"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <header className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1]">
            Solutions tailored for your growth
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#555]">
            We offer a comprehensive suite of digital services to help your business thrive in the
            modern landscape.
          </p>
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];

            // Prevent rendering if an invalid icon name is used
            if (!Icon) return null;

            return (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group relative block h-60 rounded-2xl overflow-hidden bg-[#141414] transition-shadow duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                {/* Service Image */}
                {service.image && (
                  <img
                    src={service.image}
                    alt=""
                    className={`
                      absolute inset-0 w-full h-full
                      transition-all duration-500 ease-out
                      group-hover:scale-105 group-hover:brightness-50
                      group-focus-visible:brightness-50
                      motion-reduce:transition-none motion-reduce:group-hover:scale-100
                      ${service.icon === 'ShoppingBag' ? 'object-contain' : 'object-cover'}
                    `}
                  />
                )}

                {/* Bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-4 md:p-5">

                  {/* Icon */}
                  <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center mb-3 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black group-focus-visible:bg-white group-focus-visible:text-black">
                    <Icon size={16} />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold text-white tracking-tight leading-snug">
                    {service.title}
                  </h3>

                  {/* Description (reveals on hover / keyboard focus, md and up) */}
                  <p className="hidden md:block text-white/75 text-sm leading-relaxed max-h-0 opacity-0 overflow-hidden line-clamp-3 mt-0 transition-all duration-300 ease-out group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-2 group-focus-visible:max-h-24 group-focus-visible:opacity-100 group-focus-visible:mt-2">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServiceSection;