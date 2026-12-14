import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    ink   #1c1c1c    panel #141414
   Cards cycle through three neutral surfaces: dark, white, light grey.
───────────────────────────────────────────── */

const services = [
    {
        title: "Website Design & Development",
        slug: "web-development",
        text: "Custom, conversion-focused websites and high-performance web apps, designed and built around your brand.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=85",
    },
    {
        title: "E-Commerce",
        slug: "ecommerce",
        text: "Online stores built to turn visitors into loyal customers with a seamless checkout.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=85",
    },
    {
        title: "Landing Pages Design",
        slug: "landing-page",
        text: "High-converting, visually clear landing pages designed to capture leads and drive sales.",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=85",
    },
    {
        title: "Shopify",
        slug: "shopify",
        text: "Fast Shopify stores, from theme setup to fully custom builds, ready to sell from day one.",
        image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&q=85",
    },
    {
        title: "UX/UI Design",
        slug: "ui-ux-design",
        text: "User-centric interfaces that blend aesthetics with functionality and feel intuitive.",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=85",
    },
    {
        title: "SEO & Digital Marketing",
        slug: "seo-marketing",
        text: "Data-driven strategies to boost your visibility and drive organic growth.",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=85",
    },
    {
        title: "Mobile App Development",
        slug: "mobile-apps",
        text: "Native and cross-platform apps that deliver exceptional performance on every device.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=85",
        fallback: "/services/saas001.jpg",
    },
];

/* three neutral surfaces, repeated down the deck */
const surfaces = [
    { bg: "#141414", color: "#ffffff", dark: true },
    { bg: "#ffffff", color: "#1c1c1c", dark: false },
    { bg: "#e5e5e2", color: "#1c1c1c", dark: false },
];

/* small, varied tilt so the pile looks hand-stacked (top card stays straight) */
const tilt = (i) => (i === 0 ? 0 : (i % 2 ? -1 : 1) * (2 + (i % 3) * 0.5));

/* Pinned stack only on tablet/desktop and only if motion is OK.
   Everything else gets the swipeable carousel. */
const STACK_QUERY = "(min-width: 640px) and (prefers-reduced-motion: no-preference)";

const useStacked = () => {
    const [stacked, setStacked] = useState(
        () => typeof window !== "undefined" && window.matchMedia(STACK_QUERY).matches
    );

    useEffect(() => {
        const mq = window.matchMedia(STACK_QUERY);
        const onChange = () => setStacked(mq.matches);
        onChange();
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    return stacked;
};

/* Neutral placeholder so a broken image never leaves an empty hole */
const PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#2a2a2a"/><rect x="330" y="170" width="140" height="260" rx="22" fill="none" stroke="#6b6b6b" stroke-width="8"/><circle cx="400" cy="400" r="9" fill="#6b6b6b"/></svg>'
    );

/* main image → fallback image → placeholder */
const handleImgError = (e, fallback) => {
    const img = e.currentTarget;
    if (fallback && img.dataset.triedFallback !== "1") {
        img.dataset.triedFallback = "1";
        img.src = fallback;
    } else {
        img.onerror = null;
        img.src = PLACEHOLDER;
    }
};

const Card = ({ item, i, total }) => {
    const s = surfaces[i % surfaces.length];
    return (
        <>
            <img
                src={item.image}
                alt=""
                referrerPolicy="no-referrer"
                onError={(e) => handleImgError(e, item.fallback)}
                className="h-20 w-20 sm:h-20 sm:w-20 lg:h-24 lg:w-24 shrink-0 rounded-xl object-cover bg-black/10 mb-5"
            />
            <p className="text-xs opacity-60 mb-2">
                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight mb-3">
                {item.title}
            </h3>
            <p className="text-sm lg:text-base leading-relaxed opacity-75 max-w-xs line-clamp-3">
                {item.text}
            </p>
            <Link
                to={`/services/${item.slug}`}
                className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    s.dark
                        ? "bg-white text-black hover:bg-[#e5e5e5] focus-visible:outline-white"
                        : "bg-black text-white hover:bg-[#222] focus-visible:outline-black"
                }`}
            >
                Learn more
                <ArrowRight size={14} />
            </Link>
        </>
    );
};

export default function LegacyStacked() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);
    const clipRef = useRef(null);
    const stacked = useStacked();
    const total = services.length;

    /* ── Pinned scroll stack (tablet / desktop) ── */
    useEffect(() => {
        if (!stacked) return;

        const ctx = gsap.context(() => {
            const cards = cardsRef.current.filter(Boolean);

            // tilt the pile (set via GSAP so it never fights the scroll transforms)
            cards.forEach((card, i) => gsap.set(card, { rotate: tilt(i) }));

            // one timeline, one pin: each card flies up in turn, scrubbed to scroll
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: () => `+=${window.innerHeight * 0.8 * (total - 1)}`,
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            cards.forEach((card, i) => {
                if (i === total - 1) return; // last card stays
                tl.to(card, {
                    // fly up just far enough to leave the clipped deck area
                    y: () => -((clipRef.current?.offsetHeight || window.innerHeight) + 80),
                    ease: "none",
                    duration: 1,
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [stacked, total]);

    return (
        <section
            ref={sectionRef}
            className={`relative bg-[#f0f0ee] text-[#1c1c1c] overflow-hidden ${
                stacked
                    ? "h-screen flex flex-col pt-24 lg:pt-28"
                    : "py-12 md:py-16"
            }`}
        >
            {/* ── Heading ── */}
            <div
                className={
                    stacked
                        ? "shrink-0 w-full text-center px-4 pb-2"
                        : "px-4 sm:px-6 mb-8"
                }
            >
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Our services</h2>
            </div>

            {stacked ? (
                /* ── Stacked deck (pinned) ── */
                /* The clip area sits BELOW the title and hides cards as they fly up,
                   so they never cross the heading or the navbar. */
                <div
                    ref={clipRef}
                    className="relative flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center px-4 py-5"
                >
                    <div className="relative w-[min(26rem,86vw)] lg:w-[28rem] h-full max-h-[30rem]">
                    {services.map((item, i) => {
                        const s = surfaces[i % surfaces.length];
                        return (
                            <div
                                key={item.title}
                                ref={(el) => (cardsRef.current[i] = el)}
                                className="absolute inset-0 rounded-2xl p-6 lg:p-8 flex flex-col items-center justify-center text-center shadow-xl border border-black/5 will-change-transform"
                                style={{
                                    background: s.bg,
                                    color: s.color,
                                    zIndex: total - i,
                                }}
                            >
                                <Card item={item} i={i} total={total} />
                            </div>
                        );
                    })}
                    </div>
                </div>
            ) : (
                /* ── Carousel (phones, or reduced-motion users) ── */
                <div
                    role="list"
                    tabIndex={0}
                    aria-label="Our services"
                    className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                    {services.map((item, i) => {
                        const s = surfaces[i % surfaces.length];
                        return (
                            <div
                                key={item.title}
                                role="listitem"
                                className="min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] snap-center rounded-2xl p-6 flex flex-col items-center text-center shadow-lg border border-black/5"
                                style={{ background: s.bg, color: s.color }}
                            >
                                <Card item={item} i={i} total={total} />
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}