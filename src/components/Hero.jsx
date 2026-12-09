import { useEffect, useState } from "react";
import { motion, AnimatePresence } from 'motion/react';


const Hero = () => {
    const [loading, setLoading] = useState(true);
    const [scrollY, setScrollY] = useState(0);
      const words = ["Build", "Design", "Grow", "Transform", "Launch"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

    // 🔥 LOADER TIMER
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1200);

        return () => clearTimeout(timer);
    }, []);

    // 🔥 SCROLL EFFECT
    useEffect(() => {
        const onScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const translateY = scrollY * 0.15;
    const opacity = Math.max(1 - scrollY / 500, 0);

    const platforms = [
        "Website Design & Development",
        "Landing Pages",
        "E-Commerce",
        "UX/UI Design",
        "Shopify",
    ];

    const bg = "./hero/hero001.png";
    // const bg =
    //     "https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47";

    return (
        // Full-bleed: no side padding / top margin, so the image runs
        // edge-to-edge and sits behind the fixed navbar.
        <section className="relative w-full min-h-screen">

            {/* 🔥 LOADER */}
            {loading && (
                <div className="fixed inset-0 z-[9999] overflow-hidden bg-black">

                    {/* CURVED PANEL */}
                    <div className="loader-panel" />

                </div>
            )}

            {/* HERO CARD */}
            <div className="relative min-h-screen overflow-hidden">

                {/* BACKGROUND (scale-110 hides the blurred, see-through edges) */}
                <div
                    className="absolute inset-0 bg-cover bg-center scale-110"
                    style={{
                        backgroundImage: `url(${bg})`,
                        filter: "blur(7px)",
                    }}
                />

                {/* OVERLAYS */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/70" />

                {/* CONTENT
                    pt-28 / lg:pt-32 reserves room for the fixed navbar
                    (64px mobile, 80px desktop) so nothing hides behind it. */}
                <div
                    className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 pt-28 lg:pt-32 pb-16 max-w-[900px] mx-auto"
                    style={{
                        transform: `translateY(${translateY}px)`,
                        opacity,
                    }}
                >
<motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  className="
    mt-6
    text-white
    text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[6rem]
    leading-[1.05]
    font-medium
    tracking-tight
  "
>
  We{" "}
  <span className="inline-grid align-bottom overflow-hidden">
    <AnimatePresence mode="wait">
      <motion.span
        key={words[index]}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.4 }}
        className="col-start-1 row-start-1 text-white"
      >
        {words[index]}
      </motion.span>
    </AnimatePresence>
  </span>
  <br />

  High Converting Websites and Marketing Systems
</motion.h1>
 {/* <p className="mt-4 max-w-md text-white text-sm md:text-base"> on every searchable platform</p> */}

                    <div className="mt-8 hidden lg:flex flex-wrap justify-center gap-6 text-sm text-white">
                        {platforms.map((item) => (
                            <span key={item} className="flex items-center gap-2">
                                <span>●</span>
                                {item}
                            </span>
                        ))}
                    </div>

                    <div className="mt-8">
                        <button className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:scale-105 transition">
                            Explore Work →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;