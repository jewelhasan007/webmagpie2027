import { ArrowUpRight } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-black text-white px-8 md:px-16 pt-16 pb-8 rounded-2xl">

            {/* TOP SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/2 pb-12">

                {/* LEFT - EMAIL */}
                <div className="md:col-span-2">
                    <h2 className="text-xl md:text-2xl mb-6 font-medium">
                        Subscribe to our newsletter for the latest updates and insights.
                    </h2>

                    <div className="flex items-center bg-white/10 rounded-full overflow-hidden w-full max-w-md">
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="bg-transparent px-5 py-4 w-full outline-none text-sm placeholder:text-white/50"
                        />
                        <button className="bg-[#B8F2E6] text-black w-12 h-12 flex items-center justify-center rounded-full m-1 hover:scale-110 transition">
                            <ArrowUpRight size={18} />
                        </button>
                    </div>

                    {/* SOCIAL */}
                    <div className="flex gap-2 mt-5 text-xs">
                        {["F", "X", "in", "YT", "IG", "TT"].map((item, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 bg-white/10 rounded-full hover:bg-white hover:text-black transition cursor-pointer"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* LINKS 1 */}
                <div className="space-y-2 text-sm">
                    {["Services", "Work", "About", "Culture", "Meet The Risers"].map(
                        (item, i) => (
                            <p key={i} className="hover:text-white/60 cursor-pointer">
                                {item}
                            </p>
                        )
                    )}
                </div>

                {/* LINKS 2 */}
                <div className="space-y-2 text-sm">
                    {["Testimonials", "Blog", "Webinars", "Careers"].map((item, i) => (
                        <p key={i} className="hover:text-white/60 cursor-pointer">
                            {item}
                        </p>
                    ))}

                    <div className="pt-4 space-y-2">
                        {["Sheffield", "Manchester", "London", "New York", "Contact"].map(
                            (item, i) => (
                                <p key={i} className="hover:text-white/60 cursor-pointer">
                                    {item}
                                </p>
                            )
                        )}
                    </div>
                </div>
            </div>

            {/* BIG TEXT */}
            <div className="mt-10">
                <h1 className="text-[80px] md:text-[180px] leading-none font-semibold tracking-tight text-white/90">
                Web<span className="text-white/60">Magpie</span>
                </h1>
            </div>

            {/* BOTTOM */}
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/50 mt-6 gap-3">
                <p>
                    © 2026 WebMagpie. All rights reserved · Company Number 01534 733 799 · VAT Registered XX XXXX XXX
                </p>

                <div className="flex gap-4">
                    <a href="/privacy" className="hover:text-white cursor-pointer">Privacy Policy</a>
                    <a href="/terms" className="hover:text-white cursor-pointer">Terms & conditions</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;