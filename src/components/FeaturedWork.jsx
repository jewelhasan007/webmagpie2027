import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
    {
        title: "SkinCare Brand - E-Commerce",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
        color: "bg-green-400",
    },
    {
        title: "BookStore - E-Commerce",
        year: "2023–2024",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        color: "bg-blue-400",
    },
    {
        title: "Portfolio Website - Personal Branding",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-pink-300",
    },
    {
        title: "Landing Page for SaaS Product",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
        color: "bg-orange-300",
    },
    {
        title: "Shopify Store for Fashion Brand",
        year: "2023–2024",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        color: "bg-purple-300",
    },
    {
        title: "UX/UI Redesign for Mobile App",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-yellow-300",
    },
];

export default function FeaturedWork() {
    const containerRef = useRef(null);
    const itemRefs = useRef([]);
    const imageRefs = useRef([]);
    const [activeIndex, setActiveIndex] = useState(0);

    // TEXT SCROLL
    useEffect(() => {
        const scroller = containerRef.current;

        const triggers = itemRefs.current.map((el, i) =>
            ScrollTrigger.create({
                trigger: el,
                scroller: scroller,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveIndex(i),
                onEnterBack: () => setActiveIndex(i),
            })
        );

        return () => triggers.forEach((t) => t.kill());
    }, []);

    // IMAGE ANIMATION
    useEffect(() => {
        imageRefs.current.forEach((img, i) => {
            if (!img) return;

            const offset = i - activeIndex;

            gsap.to(img, {
                opacity: offset === 0 ? 1 : 0.6,
                scale: offset === 0 ? 1 : 0.92,
                y: offset * 40 - activeIndex * 120,
                duration: 0.5,
                ease: "power3.out",
            });
        });
    }, [activeIndex]);

    return (
        <section className="bg-[#f8f8f8] p-4 md:p-6">
            <div
                ref={containerRef}
                className="max-w-[1800px] mx-auto h-[85vh] overflow-y-auto no-scrollbar rounded-xl bg-black text-white"
            >
                <div className="flex flex-col md:flex-row">

                    {/* LEFT TEXT (desktop only) */}
                    <div className="hidden md:block w-1/2 px-10">
                        <div className="sticky top-0 z-10 bg-black pt-40 pb-6">
                            <p className="text-[12px] tracking-[0.25em] uppercase text-white/40">
                                Featured Work
                            </p>
                        </div>

                        <div className="flex flex-col py-[300px]">
                            {works.map((work, i) => (
                                <div
                                    key={i}
                                    ref={(el) => (itemRefs.current[i] = el)}
                                >
                                    <h2
                                        className={`text-[5.5rem] leading-[0.78] font-light tracking-tight transition-colors duration-300 ${activeIndex === i
                                            ? "text-white"
                                            : "text-white/20"
                                            }`}
                                    >
                                        {work.title}
                                        <span className="text-sm ml-3 text-white/40">
                                            [{work.year}]
                                        </span>
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="w-full md:w-1/2 sticky top-0 h-screen flex items-center justify-center overflow-hidden">

                        <div className="flex flex-col items-center justify-center w-full">

                            {works.map((work, i) => (
                                <div
                                    key={i}
                                    ref={(el) => (imageRefs.current[i] = el)}
                                    className="group relative w-[95%] h-[300px] md:h-[520px] rounded-2xl overflow-hidden"
                                >
                                    <img
                                        src={work.image}
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />

                                    {/* hover effect ONLY desktop */}
                                    <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
                                        <div
                                            className={`
                                                absolute left-1/2 top-full -translate-x-1/2
                                                w-0 h-0 rounded-full opacity-0
                                                ${work.color}
                                                transition-all duration-700 ease-out
                                                group-hover:w-[1600px]
                                                group-hover:h-[1600px]
                                                group-hover:top-1/2
                                                group-hover:-translate-y-1/2
                                                group-hover:opacity-100
                                            `}
                                        />
                                    </div>

                                    <div className="hidden md:block absolute inset-0 opacity-0 ${work.color} transition-all duration-700 group-hover:opacity-100" />

                                    {/* desktop hover text */}
                                    <div className="hidden md:block absolute top-8 left-8 z-10">
                                        <div className="opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                            <h3 className="text-4xl font-semibold text-white">
                                                {work.title}
                                            </h3>
                                            <p className="text-base text-white/80 mt-2">
                                                {work.year}
                                            </p>
                                        </div>
                                    </div>

                                    {/* mobile title only */}
                                    <div className="md:hidden absolute bottom-4 left-4 z-10">
                                        <h3 className=" font-medium text-white">
                                            {work.title}
                                        </h3>
                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}