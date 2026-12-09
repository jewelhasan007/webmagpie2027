import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function SnakeText() {
    const textRef = useRef(null);

    useEffect(() => {
        const split = new SplitType(textRef.current, {
            types: "chars",
        });

        const chars = split.chars;

        // INITIAL STATE (only once)
        gsap.set(chars, {
            x: 300,
            y: (i) => Math.sin(i * 0.25) * 40,
            opacity: 0,
            filter: "blur(6px)",
            rotation: (i) => Math.sin(i * 0.2) * 10,
            scale: 0.9,
        });

        // ANIMATION
        gsap.to(chars, {
            x: 0,
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            filter: "blur(0px)",

            ease: "power4.out",
            duration: 1.2,

            stagger: {
                each: 0.03,
                from: "start",
            },

            scrollTrigger: {
                trigger: textRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
            },
        });

        return () => {
            split.revert();
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return (
        <section className="snake-section md:py-28">
            <h1 ref={textRef} className="text-black hidden md:block  snake-text">
                Ready to WebMagpie?
            </h1>
        </section>
    );
}