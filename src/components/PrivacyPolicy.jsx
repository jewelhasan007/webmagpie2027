import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, ArrowUp, Mail } from "lucide-react";

/**
 * Privacy Policy page for a web dev / SEO / digital marketing agency.
 * Swap the placeholders in AGENCY below for your real details,
 * and edit SECTIONS to taste.
 *
 * DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
 *   page   #f0f0ee    ink   #1c1c1c    body #555    hairline black/10
 *   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
 */

const AGENCY = {
  name: "Web Magpie Agency",
  site: "webmagpie.com",
  email: "privacy@webmagpie.com",
  address: "Dhaka, Bangladesh",
  effective: "September 1, 2026",
  updated: "September 1, 2026",
};

/* Shared inline styles for the policy body */
const link =
  "underline decoration-black/25 underline-offset-4 hover:decoration-black transition-colors";
const strong = "font-semibold text-[#1c1c1c]";
const list = "mt-3 space-y-2 list-disc pl-5 marker:text-black/40";

const SECTIONS = [
  {
    id: "overview",
    label: "Overview",
    body: (
      <>
        <p>
          {AGENCY.name} ("we," "us," "our") designs and builds websites, runs
          SEO programs, and manages digital marketing campaigns for clients.
          This policy explains what information we collect through{" "}
          {AGENCY.site} and our client-facing tools, why we collect it, and
          the choices you have.
        </p>
        <p>
          It applies to visitors of our marketing site, prospects who submit
          an inquiry, and clients we work with under a signed agreement.
          Where our work involves a client's own website visitors or ad
          audiences, that data is governed by the client's own privacy
          policy — see{" "}
          <a href="#client-data" className={link}>
            Client &amp; Campaign Data
          </a>{" "}
          below for how the two relate.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    label: "What we collect",
    body: (
      <>
        <p>We collect three broad categories of information:</p>
        <ul className="mt-3 space-y-3">
          <li>
            <span className={strong}>Information you give us</span> — name, email, phone,
            company, and project details submitted through contact forms, proposal requests, or onboarding
            paperwork.
          </li>
          <li>
            <span className={strong}>Information collected automatically</span> — IP
            address, browser and device type, pages viewed, referring URL, and approximate location, gathered
            via cookies and similar technologies.
          </li>
          <li>
            <span className={strong}>Information from third parties</span> — data passed
            to us by ad platforms, your CRM, or analytics accounts you grant us access to as part of a project.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "use",
    label: "How we use it",
    body: (
      <>
        <p>We use the information above to:</p>
        <ul className={list}>
          <li>Respond to inquiries and prepare proposals</li>
          <li>Deliver contracted work — builds, SEO audits, campaign management</li>
          <li>Send project updates, invoices, and service announcements</li>
          <li>Improve our own site, offers, and case studies</li>
          <li>Meet legal, tax, and accounting obligations</li>
        </ul>
        <p className="mt-4">
          We don't use client project data to build audiences for other clients, and we never sell personal
          data.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    label: "Cookies & tracking",
    body: (
      <>
        <p>
          Our own site uses a small set of cookies: essential ones that keep the site working, and analytics
          cookies (Google Analytics, Search Console) that tell us which pages and content are useful. You'll
          see a banner on first visit where you can accept or decline non-essential cookies; you can change
          that choice any time from the cookie icon in the footer.
        </p>
        <p className="mt-4">
          When we run advertising for a client, we may place platform pixels (Meta, Google Ads, LinkedIn) on
          <em> their</em> site, governed by their policy, not this one.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    label: "Sharing & disclosure",
    body: (
      <>
        <p>We share information only where it's needed to run our business or deliver a project:</p>
        <ul className={list}>
          <li>Hosting, email, and scheduling tools we rely on to operate (e.g. Vercel, Google Workspace)</li>
          <li>Payment processors, for invoicing</li>
          <li>Subcontractors bound by confidentiality, for overflow project work</li>
          <li>Authorities, where required by law or to protect our rights</li>
        </ul>
        <p className="mt-4">We do not sell personal data, to anyone, ever.</p>
      </>
    ),
  },
  {
    id: "client-data",
    label: "Client & campaign data",
    body: (
      <>
        <p>
          Much of our work means logging into a client's Analytics, Search Console, or ad accounts. Any data
          we see there — a client's own visitors, leads, or customers — belongs to the client and is handled
          under our signed services agreement and data processing terms, not under this policy.
        </p>
        <p className="mt-4">
          If you're a visitor to one of our clients' websites and have a privacy question, please contact that
          business directly; we act as a processor on their behalf, not the controller of that data.
        </p>
      </>
    ),
  },
  {
    id: "security",
    label: "Security & retention",
    body: (
      <>
        <p>
          We use SSL/TLS in transit, restrict internal access to client accounts on a need-to-know basis, and
          require two-factor authentication on our own systems. No system is completely secure, and we'll
          notify affected parties without undue delay if a breach puts personal data at risk.
        </p>
        <p className="mt-4">
          We keep inquiry data for up to 24 months if no project follows, and client project data for the
          length of the engagement plus 7 years to satisfy tax and contract record-keeping requirements.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    label: "Your rights",
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul className={list}>
          <li>Access the personal data we hold about you</li>
          <li>Correct or delete it</li>
          <li>Object to or restrict certain processing</li>
          <li>Receive your data in a portable format</li>
          <li>Opt out of marketing email at any time, via the unsubscribe link</li>
        </ul>
        <p className="mt-4">
          To exercise any of these, email{" "}
          <a href={`mailto:${AGENCY.email}`} className={link}>
            {AGENCY.email}
          </a>{" "}
          — we respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "children",
    label: "Children's privacy",
    body: (
      <p>
        Our services are directed at businesses, not children. We don't knowingly collect personal data from
        anyone under 16. If you believe a minor has provided us data, contact us and we'll remove it.
      </p>
    ),
  },
  {
    id: "changes",
    label: "Changes to this policy",
    body: (
      <p>
        We'll update this page as our tools or practices change, and update the date below. Material changes
        that affect how we handle existing client data will be communicated directly, not just posted here.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    body: (
      <>
        <p>Questions about this policy or your data:</p>
        <div className="mt-4 flex flex-col gap-1 text-sm text-[#1c1c1c]">
          <span>{AGENCY.name}</span>
          <span>{AGENCY.address}</span>
          <a href={`mailto:${AGENCY.email}`} className={`${link} w-fit`}>
            {AGENCY.email}
          </a>
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [navOpen, setNavOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const sectionRefs = useRef({});
  const reduce = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    SECTIONS.forEach((s) => {
      const el = sectionRefs.current[s.id];
      if (el) observer.observe(el);
    });

    const onScroll = () => setShowTop(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const behavior = reduce ? "auto" : "smooth";

  const jumpTo = (id) => {
    setNavOpen(false);
    sectionRefs.current[id]?.scrollIntoView({ behavior, block: "start" });
  };

  /* The one orchestrated moment: the headline rises into place once. */
  const rise = reduce
    ? {}
    : {
        initial: { y: "110%" },
        animate: { y: 0 },
        transition: { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <div className="min-h-screen bg-[#f0f0ee] text-[#1c1c1c] pt-28 pb-16 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── HEADER ── */}
        <header className="mb-10">
          <h1 className="font-bold tracking-tight leading-[1.1] text-4xl md:text-5xl">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...rise}>
                Privacy <span className="text-black/55">Policy</span>
              </motion.span>
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#555]">
            How {AGENCY.name} collects, uses, and protects information across our site and our
            client work.
          </p>
          <p className="mt-3 text-sm text-black/50">
            Effective {AGENCY.effective} · Last updated {AGENCY.updated}
          </p>
        </header>

        {/* ── MOBILE: collapsible section list ── */}
        <div className="md:hidden mb-8 rounded-2xl bg-white border border-black/10">
          <button
            onClick={() => setNavOpen((v) => !v)}
            aria-expanded={navOpen}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black rounded-2xl"
          >
            On this page
            <ChevronDown
              size={16}
              className={`text-black/50 transition-transform duration-300 ${navOpen ? "rotate-180" : ""}`}
            />
          </button>
          {navOpen && (
            <ul className="px-2 pb-2">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => jumpTo(s.id)}
                    className={`w-full text-left rounded-lg px-2 py-2 text-sm transition-colors ${
                      s.id === activeId ? "bg-[#f1f1ef] font-medium text-black" : "text-[#555]"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 md:gap-12">

          {/* ── DESKTOP: sticky section list ── */}
          <aside className="hidden md:block">
            <nav aria-label="Sections" className="sticky top-28">
              <p className="text-sm font-semibold mb-3">On this page</p>
              <ul className="border-l border-black/10">
                {SECTIONS.map((s) => {
                  const isActive = s.id === activeId;
                  return (
                    <li key={s.id}>
                      <button
                        onClick={() => jumpTo(s.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`-ml-px w-full text-left border-l-2 py-1.5 pl-4 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                          isActive
                            ? "border-black font-medium text-black"
                            : "border-transparent text-black/50 hover:text-black"
                        }`}
                      >
                        {s.label}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <a
                href={`mailto:${AGENCY.email}`}
                className="mt-6 inline-flex items-center gap-2 text-sm text-[#555] hover:text-black transition-colors"
              >
                <Mail size={14} />
                {AGENCY.email}
              </a>
            </nav>
          </aside>

          {/* ── CONTENT ── */}
          <main className="min-w-0">
            {SECTIONS.map((s) => (
              <section
                key={s.id}
                id={s.id}
                ref={(el) => (sectionRefs.current[s.id] = el)}
                className="max-w-2xl scroll-mt-28 border-t border-black/10 py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="text-xl font-semibold tracking-tight">{s.label}</h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#555]">{s.body}</div>
              </section>
            ))}
          </main>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-lg transition-opacity duration-200 hover:bg-[#222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUp size={16} />
      </button>
    </div>
  );
}