import { useEffect, useState } from "react";

const Navbar = () => {
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;

        const onScroll = () => {
            const y = window.scrollY;

            setScrolled(y > 40);

            if (y > lastY && y > 120) setHidden(true);
            else setHidden(false);

            lastY = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const menuItems = [
        "Services",
        "International",
        "About",
        "Work",
        "Careers",
        "Blog",
        "Webinar",
    ];

    return (
        <header
            className={`fixed top-0 left-0 p-4 w-full z-50 transition-transform duration-500
            ${hidden ? "-translate-y-full" : "translate-y-0"}`}
        >
            {/* container */}
            <div className="max-w-[1600px] mx-auto px-2 sm:px-2 lg:px-2 pt-1">
                <nav
                    className={`
                    flex items-center justify-between
                    px-4 sm:px-6 
                    rounded-full transition-all duration-500
                    ${scrolled
                            ? "bg-white/60 backdrop-blur-sm shadow-sm text-black"
                            : "bg-transparent text-white"}
                `}
                >
                    {/* Logo */}
                    <div className="flex items-center">
                        <img
                            src="/public/logo-logo.png"
                            alt="Logo"
                            className="h-22 sm:h-10 md:h-22 w-auto object-contain"
                        />
                    </div>

                    {/* Desktop / Tablet Menu */}
                    <ul className="hidden md:flex items-center gap-5 lg:gap-8 text-sm">
                        {menuItems.map((item) => (
                            <li key={item} className="relative group cursor-pointer">
                                <span
                                    className={`
                                    transition-colors duration-300
                                    ${scrolled
                                            ? "text-black/70 group-hover:text-black"
                                            : "text-white/80 group-hover:text-white"}
                                `}
                                >
                                    {item}
                                </span>

                                {/* underline animation */}
                                <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        ))}
                    </ul>

                    {/* CTA (only large screen) */}
                    <button
                        className={`
                        hidden lg:block px-5 py-2 rounded-full text-sm font-medium transition
                        ${scrolled
                                ? "bg-black text-white"
                                : "bg-white text-black"}
                    `}
                    >
                        Get in Touch <span className="text-black">↗</span>
                    </button>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden text-2xl"
                    >
                        {open ? "✕" : "☰"}
                    </button>
                </nav>

                {/* Mobile Menu */}
                <div
                    className={`
                    md:hidden overflow-hidden transition-all duration-500
                    ${open ? "max-h-[400px] opacity-100 mt-3" : "max-h-0 opacity-0"}
                `}
                >
                    <div className="p-5 rounded-2xl bg-white text-black shadow-lg">
                        <ul className="flex flex-col gap-5 text-sm">
                            {menuItems.map((item) => (
                                <li
                                    key={item}
                                    className="cursor-pointer hover:opacity-60 transition"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-medium">
                            Get in Touch
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;