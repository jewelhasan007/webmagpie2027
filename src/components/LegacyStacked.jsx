// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const cards = [
//     {
//         title: "Pioneers",
//         text: "We’re dedicated to creating the industry narrative that others follow 3 years from now.",
//         image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
//         bg: "#000000",
//         color: "#ffffff",
//     },
//     {
//         title: "Disruptors",
//         text: "We challenge conventions and push boundaries across digital PR and social search.",
//         image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
//         bg: "#B8FFE9",
//         color: "#000000",
//     },
//     {
//         title: "Leaders",
//         text: "Award-winning work shaping the future of multi-channel search experiences.",
//         image: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
//         bg: "#ffffff",
//         color: "#000000",
//     },
// ];

// export default function LegacyStacked() {
//     const sectionRef = useRef(null);
//     const cardsRef = useRef([]);

//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             cardsRef.current.forEach((card, i) => {
//                 if (i === cards.length - 1) return;

//                 gsap.to(card, {
//                     y: -window.innerHeight * 0.9,
//                     ease: "none",
//                     scrollTrigger: {
//                         trigger: sectionRef.current,
//                         start: () => `top+=${i * window.innerHeight} top`,
//                         end: () => `top+=${(i + 1) * window.innerHeight} top`,
//                         scrub: 1,
//                     },
//                 });
//             });

//             ScrollTrigger.create({
//                 trigger: sectionRef.current,
//                 start: "top top",
//                 end: `+=${window.innerHeight * cards.length}`,
//                 pin: true,
//                 anticipatePin: 1,
//             });
//         }, sectionRef);

//         return () => ctx.revert();
//     }, []);

//     return (
//         <section
//             ref={sectionRef}
//             className="relative h-screen bg-[#f5f4f2] flex items-center justify-center"
//         >
//             <div className="absolute top-16  text-center ">
//                 <p className="font-semibold text-black ">
//                     Legacy in the making
//                 </p>
//             </div>
//             <div className="relative w-[420px] h-[460px]">
//                 {cards.map((card, i) => (
//                     <div
//                         key={i}
//                         ref={(el) => (cardsRef.current[i] = el)}
//                         className="absolute inset-0 rounded-2xl p-10 flex flex-col items-center text-center shadow-xl"
//                         style={{
//                             background: card.bg,
//                             color: card.color,
//                             zIndex: cards.length - i,
//                             transform: `rotate(${i * -3}deg)`,
//                         }}
//                     >
//                         <img
//                             src={card.image}
//                             alt=""
//                             className="w-28 h-28 object-cover rounded-xl mb-8"
//                         />

//                         <h2 className="text-5xl font-semibold mb-6">
//                             {card.title}
//                         </h2>

//                         <p className="text-base leading-relaxed opacity-80">
//                             {card.text}
//                         </p>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cards = [
    {
        title: "Web Design",
        text: "We’re dedicated to creating the industry narrative that others follow 3 years from now.",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        bg: "#000000",
        color: "#ffffff",
    },
    {
        title: "E-Commerce",
        text: "We challenge conventions and push boundaries across digital PR and social search.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        bg: "#B8FFE9",
        color: "#000000",
    },
    {
        title: "Shopify",
        text: "Award-winning work shaping the future of multi-channel search experiences.",
        image: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
        bg: "#ffffff",
        color: "#000000",
    },
];

export default function LegacyStacked() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);
    const containerRef = useRef(null);

    useEffect(() => {
        const isMobile = window.innerWidth < 640;
        if (isMobile) return;

        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (i === cards.length - 1) return;

                gsap.to(card, {
                    y: -window.innerHeight * 0.9,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: () => `top+=${i * window.innerHeight} top`,
                        end: () => `top+=${(i + 1) * window.innerHeight} top`,
                        scrub: 1,
                    },
                });
            });

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: `+=${window.innerHeight * cards.length}`,
                pin: true,
                anticipatePin: 1,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // ✅ MOUSE DRAG (desktop only)
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        let isDown = false;
        let startX;
        let scrollLeft;

        const start = (e) => {
            isDown = true;
            startX = e.pageX - el.offsetLeft;
            scrollLeft = el.scrollLeft;
        };

        const move = (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - el.offsetLeft;
            const walk = (x - startX) * 1.5;
            el.scrollLeft = scrollLeft - walk;
        };

        const end = () => {
            isDown = false;
        };

        el.addEventListener("mousedown", start);
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseup", end);
        el.addEventListener("mouseleave", end);

        return () => {
            el.removeEventListener("mousedown", start);
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseup", end);
            el.removeEventListener("mouseleave", end);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#f5f4f2] py-16 sm:h-screen sm:flex sm:items-center sm:justify-center overflow-hidden"
        >
            {/* Title */}
            <div className="absolute top-6 sm:top-16 w-full text-center z-10">
                <p className="font-semibold text-black">
                    Legacy in the making
                </p>
            </div>

            {/* DESKTOP / TABLET (UNCHANGED GSAP STACK) */}
            <div className="hidden sm:block relative w-[420px] h-[460px]">
                {cards.map((card, i) => (
                    <div
                        key={i}
                        ref={(el) => (cardsRef.current[i] = el)}
                        className="absolute inset-0 rounded-2xl p-10 flex flex-col items-center text-center shadow-xl"
                        style={{
                            background: card.bg,
                            color: card.color,
                            zIndex: cards.length - i,
                            transform: `rotate(${i * -3}deg)`,
                        }}
                    >
                        <img
                            src={card.image}
                            className="w-28 h-28 object-cover rounded-xl mb-8"
                        />
                        <h2 className="text-5xl font-semibold mb-6">
                            {card.title}
                        </h2>
                        <p className="text-base leading-relaxed opacity-80">
                            {card.text}
                        </p>
                    </div>
                ))}
            </div>

            {/* MOBILE (UNCHANGED) */}
            <div className="sm:hidden mt-16 px-4">
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6">
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            className="min-w-[85%] snap-center rounded-2xl p-6 flex flex-col items-center text-center shadow-lg"
                            style={{
                                background: card.bg,
                                color: card.color,
                            }}
                        >
                            <img
                                src={card.image}
                                className="w-24 h-24 object-cover rounded-xl mb-6"
                            />
                            <h2 className="text-3xl font-semibold mb-4">
                                {card.title}
                            </h2>
                            <p className="text-sm opacity-80">
                                {card.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* DESKTOP DRAG AREA (invisible layer for mouse control) */}
            <div
                ref={containerRef}
                className="hidden sm:block absolute inset-0 cursor-grab active:cursor-grabbing"
            />
        </section>
    );
}