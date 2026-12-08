import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./Navbar4.css";

const MENU = [
  {
    label: "Services",
    children: [
      { label: "Web Development", href: "/services/web" },
      { label: "Mobile Apps", href: "/services/mobile" },
      { label: "UI / UX Design", href: "/services/design" },
      { label: "Digital Marketing", href: "/services/marketing" },
    ],
  },
  {
    label: "Why MagPie",
    children: [
      { label: "Case Studies", href: "/portfolio" },
      { label: "Blogs", href: "/blogs" },
      { label: "News", href: "/news" },
    ],
  },
  {
    label: "How & Who We Help",
    children: [
      { label: "B2B", href: "/who/b2b" },
      { label: "Small Businesses", href: "/who/small-businesses" },

    ],
  },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/price" },
  { label: "FAQs", href: "/faq" },

];

const Caret = () => (
  <svg className="nav4__caret" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Navbar4({ logo = "/logo-logo.png" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);      // desktop: open submenu index
  const [mobile, setMobile] = useState(false); // mobile drawer
  const [mobileSub, setMobileSub] = useState(null);

  // Detects scroll on window OR on any inner scroll container (capture = true)
  useEffect(() => {
    const check = (e) => {
      const t = e && e.target && e.target !== document ? e.target : null;
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
        t && typeof t.scrollTop === "number" ? t.scrollTop : 0
      );
      setScrolled(y > 40);
    };
    check();
    document.addEventListener("scroll", check, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", check, { capture: true });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // lock body scroll when the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return createPortal(
    <header className={`nav4 ${scrolled ? "nav4--scrolled" : "nav4--top"}`}>
      <div className="nav4__inner">
        <a href="/" className="nav4__logo" aria-label="Home">
          <img src={logo} alt="Logo" />
        </a>

        {/* Desktop links */}
        <ul className="nav4__links">
          {MENU.map((item, i) => (
            <li
              key={item.label}
              className={`nav4__item ${open === i ? "is-open" : ""}`}
              onMouseEnter={() => item.children && setOpen(i)}
              onMouseLeave={() => setOpen(null)}
            >
              {item.children ? (
                <>
                  <button
                    className="nav4__link"
                    aria-haspopup="true"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    {item.label}
                    <Caret />
                  </button>
                  <ul className="nav4__sub">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href}>{c.label}</a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a className="nav4__link" href={item.href}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <a href="/contact" className="nav4__cta">
          Get in Touch <span aria-hidden="true">↗</span>
        </a>

        {/* Mobile toggle */}
        <button
          className={`nav4__burger ${mobile ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav4__drawer ${mobile ? "is-open" : ""}`}>
        <ul>
          {MENU.map((item, i) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    className="nav4__dlink"
                    onClick={() => setMobileSub(mobileSub === i ? null : i)}
                    aria-expanded={mobileSub === i}
                  >
                    {item.label}
                    <Caret />
                  </button>
                  <ul className={`nav4__dsub ${mobileSub === i ? "is-open" : ""}`}>
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href} onClick={() => setMobile(false)}>
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a className="nav4__dlink" href={item.href} onClick={() => setMobile(false)}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
          <li>
            <a href="/contact" className="nav4__cta nav4__cta--drawer" onClick={() => setMobile(false)}>
              Get in Touch ↗
            </a>
          </li>
        </ul>
      </div>
    </header>,
    document.body
  );
}