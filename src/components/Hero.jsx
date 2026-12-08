// import { useEffect, useState } from "react";
// import Navbar from "./Navbar";

// const Hero = () => {
//     const [scrollY, setScrollY] = useState(0);

//     useEffect(() => {
//         const onScroll = () => setScrollY(window.scrollY);
//         window.addEventListener("scroll", onScroll, { passive: true });
//         return () => window.removeEventListener("scroll", onScroll);
//     }, []);

//     // scroll effects
//     const scale = 1 + scrollY * 0.0003;
//     const translateY = scrollY * 0.15;
//     const opacity = Math.max(1 - scrollY / 500, 0);

//     const platforms = [
//         "Google",
//         "ChatGPT",
//         "Gemini",
//         "TikTok",
//         "YouTube",
//         "Reddit",
//         "Amazon",
//     ];

//     const bg =
//         "https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47";
//     return (
//         <section className="relative h-screen w-full mt-1 px-2 sm:px-6 md:px-1 lg:px-10">

//             {/* HERO CARD */}
//             <div className="relative min-h-screen overflow-hidden rounded-[1rem] md:rounded-[1.5rem]">

//                 {/* BACKGROUND */}
//                 <div
//                     className="absolute inset-0 bg-cover bg-center will-change-transform transition-transform duration-300"
//                     style={{
//                         backgroundImage: `url(${bg})`,
//                         // transform: `scale(${scale})`,
//                         filter: "blur(7px)",
//                     }}
//                 />

//                 {/* OVERLAYS */}
//                 <div className="absolute inset-0" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/70" />

//                 {/* NAVBAR */}
//                 <Navbar />

//                 {/* CONTENT */}
//                 <div
//                     className="relative z-10 flex min-h-[92vh] flex-col items-center justify-center text-center 
//                     px-4 sm:px-6 md:px-10 max-w-[900px] mx-auto"
//                     style={{
//                         transform: `translateY(${translateY}px)`,
//                         opacity,
//                     }}
//                 >
//                     {/* LABEL */}
//                     <p className="text-[10px] sm:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase text-white">
//                         #1 Most recommended <br /> content marketing agency
//                     </p>

//                     {/* HEADING */}
//                     <h1 className="
//     mt-6 md:mt-6 lg:mt-6
//     text-white
//     text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[6rem]
//     leading-[1.1] md:leading-[1.05]
//     font-medium tracking-tight
// ">
//                         We Create <br />

//                         <span className="inline-flex items-center gap-4 whitespace-nowrap">
//                             Category
//                             <img
//                                 src="https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47"
//                                 className="w-20 md:w-28 rounded-md object-cover"
//                                 alt=""
//                             />
//                             Leaders
//                         </span>
//                     </h1>

//                     {/* SUBTEXT */}
//                     <p className="mt-4 md:mt-5 max-w-md text-white text-sm md:text-base">
//                         on every searchable platform
//                     </p>

//                     {/* PLATFORMS */}
//                     <div className="mt-8 md:mt-10 hidden lg:flex flex-wrap justify-center gap-4 md:gap-6 text-xs md:text-sm text-white">
//                         {platforms.map((item) => (
//                             <span
//                                 key={item}
//                                 className="flex items-center gap-2 hover:text-white transition"
//                             >
//                                 <span className="text-white">●</span>
//                                 {item}
//                             </span>
//                         ))}
//                     </div>

//                     {/* CTA */}
//                     <div className="mt-8 md:mt-10">
//                         <button className="px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-white text-black text-sm font-medium hover:scale-105 transition">
//                             Explore Work →
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Hero;


import { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Hero = () => {
    const [loading, setLoading] = useState(true);
    const [scrollY, setScrollY] = useState(0);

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
        "Google",
        "ChatGPT",
        "Gemini",
        "TikTok",
        "YouTube",
        "Reddit",
        "Amazon",
    ];

    const bg =
        "https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47";

    return (
        <section className="relative h-screen w-full mt-1 px-2 sm:px-6 md:px-1 lg:px-10">

            {/* 🔥 LOADER */}
            {loading && (
                <div className="fixed inset-0 z-[9999] overflow-hidden bg-black">

                    {/* CURVED PANEL */}
                    <div className="loader-panel" />

                </div>
            )}

            {/* HERO CARD */}
            <div className="relative min-h-screen overflow-hidden rounded-[1rem] md:rounded-[1.5rem]">

                {/* BACKGROUND */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${bg})`,
                        filter: "blur(7px)",
                    }}
                />

                {/* OVERLAYS */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/70" />

                {/* NAVBAR */}
                <Navbar />

                {/* CONTENT */}
                <div
                    className="relative z-10 flex min-h-[92vh] flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 max-w-[900px] mx-auto"
                    style={{
                        transform: `translateY(${translateY}px)`,
                        opacity,
                    }}
                >
                    <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white">
                        #1 Most recommended <br /> content marketing agency
                    </p>

                    <h1 className="
                        mt-6
                        text-white
                        text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[6rem]
                        leading-[1.1]
                        font-medium
                        tracking-tight
                    ">
                        We Create <br />
High Converting Websites and Marketing Systems
                        {/* <span className="inline-flex items-center gap-4 whitespace-nowrap">
                            High Converting                    
                            <img
                                src={bg}
                                className="w-20 md:w-28 rounded-md object-cover"
                                alt=""
                            /> 
                            Websites and Marketing Systems
                        </span> */}
                    </h1>

                    <p className="mt-4 max-w-md text-white text-sm md:text-base">
                        on every searchable platform
                    </p>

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