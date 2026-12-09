import { useEffect, useRef } from "react";
import gsap from "gsap";
const services = [
  {
    text: "WEB DESIGN",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
  },
  {
    text: "E-COMMERCE",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85",
  },
  {
    text: "SHOPIFY",
    image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&q=85",
  },
  {
    text: "UX/UI DESIGN",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&q=85",
  },
];

// const services = [
//     {
//         text: "WEB DESIGN",
//         image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
//     },
//     {
//         text: "E-COMMERCE",
//         image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
//     },
//     {
//         text: "SHOPFY",
//         image: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
//     },
//     {
//         text: "UX/UI",
//         image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
//     },
// ];

export default function ServicesMarquee() {
    const trackRef = useRef(null);

    useEffect(() => {
        const track = trackRef.current;
        const totalWidth = track.scrollWidth / 2;

        const tween = gsap.to(track, {
            x: -totalWidth,
            duration: 25,
            ease: "none",
            repeat: -1,
        });

        // Pause on hover (Rise at Seven behavior)
        // track.addEventListener("mouseenter", () => tween.pause());
        // track.addEventListener("mouseleave", () => tween.resume());

        return () => tween.kill();
    }, []);

    return (
        <section className="py-6 overflow-hidden">
            <div className="relative w-full">
                <div
                    ref={trackRef}
                    className="flex w-max"
                >
                    {[...services, ...services].map((item, i) => (
                        <MarqueeItem key={i} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function MarqueeItem({ text, image }) {
    return (
        <div className="flex items-center gap-4 px-4">
            <h2 className="text-[9vw] leading-none font-semibold uppercase text-black whitespace-nowrap">
                {text}
            </h2>

            <div className="w-[170px] h-[180px] rounded-xl overflow-hidden border border-white/20">
                <img
                    src={image}
                    alt={text}
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
}