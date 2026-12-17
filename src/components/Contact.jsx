import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MapPin, Send, Loader2, Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks } from "../components/Navbar6";
import Seo from "./Seo";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
   page      #f0f0ee   ink  #1c1c1c   panel #141414   body #555
   Scale: text-sm / text-base for UI, text-4xl–5xl for the headline.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

/* Pull every service item name from the groups structure */
const serviceOptions = [
  ...(navLinks
    .find((link) => link.name === "Services")
    ?.groups?.flatMap((group) => group.items.map((item) => item.name)) || []),
  "Other",
];

const emptyForm = {
  fullName: "",
  email: "",
  subject: serviceOptions[0] || "Web Development",
  company: "",
  message: "",
};

/* Shared field styles (underline inputs on the dark panel) */
const label = "text-sm text-white/50";
const field =
  "w-full bg-transparent border-0 border-b border-white/20 pb-2 text-base text-white " +
  "placeholder:text-white/25 focus:outline-none focus:border-white transition-colors rounded-none";

const contactRows = [
  {
    label: "Email",
    values: [
      { text: "info@webmagpie.com", href: "mailto:info@webmagpie.com" },
      { text: "hello@webmagpie.com", href: "mailto:hello@webmagpie.com" },
      { text: "support@webmagpie.com", href: "mailto:support@webmagpie.com" },
    ],
  },
  {
    label: "Phone",
    values: [{ text: "+880 01534 733 799", href: "tel:+8801534733799" }],
    note: "Mon – Fri, 9am – 6pm EST",
  },
  {
    label: "Studio",
    values: [{ text: "123 Innovation Drive, Suite 400" }, { text: "San Francisco, CA 94103" }],
  },
];

/* tiny class joiner (no extra dependency) */
function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const reduce = useReducedMotion();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData(emptyForm);
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Failed to connect to the server. Please try again.");
    }
  };

  /* The one orchestrated moment: headline lines rise into place once. */
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { y: "110%" },
          animate: { y: 0 },
          transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <div className="pt-28 pb-16 px-4 md:px-6 bg-[#f0f0ee] min-h-screen text-[#1c1c1c]">
     <Seo page="contact"></Seo>
      <div className="max-w-6xl mx-auto">
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
            Tell us what you {" "}
            <span className="text-black/55">Need</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Have a question or a project in mind? We'd love to hear from you.
            Fill out the form below and we'll get back to you as soon as possible.
          </motion.p>
        </div>

        {/* ── Page Heading ──
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-[#162660]  mt-2 mb-5 leading-tight"
          >
            Tell us what you {" "}
            <span className="text-[#22C55E]">Need</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#475569] max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Have a question or a project in mind? We'd love to hear from you.
            Fill out the form below and we'll get back to you as soon as possible.
          </motion.p>
        </div> */}

        {/* ── Headline ── */}
        {/* <header className="mb-10">
          <h1 className="font-bold tracking-tight leading-[1.1] text-4xl md:text-5xl">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...rise(0)}>
                Tell us what
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...rise(1)}>
                you need.
              </motion.span>
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#555]">
            Have a question or a project in mind? Fill out the form and we'll get back to you as
            soon as possible.
          </p>
        </header> */}

        {/* ── Details + Form ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">

          {/* LEFT — contact details as a ruled list */}
          <aside className="lg:col-span-5 flex flex-col">
            <dl>
              {contactRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[5rem_1fr] gap-4 border-t border-black/10 py-5"
                >
                  <dt className="text-sm text-black/50">{row.label}</dt>
                  <dd className="flex flex-col gap-1">
                    {row.values.map((v) =>
                      v.href ? (
                        <a
                          key={v.text}
                          href={v.href}
                          className="text-base w-fit underline decoration-black/15 underline-offset-4 hover:decoration-black transition-colors"
                        >
                          {v.text}
                        </a>
                      ) : (
                        <span key={v.text} className="text-base">
                          {v.text}
                        </span>
                      )
                    )}
                    {row.note && <span className="text-sm text-black/50 mt-1">{row.note}</span>}
                  </dd>
                </div>
              ))}
              <div className="border-t border-black/10" />
            </dl>

            {/* <Link
              to="/admin/messages"
              className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rounded"
            >
              View all messages
              <ArrowUpRight size={15} />
            </Link> */}
          </aside>

          {/* RIGHT — the form */}
          <div className="lg:col-span-7">
            {status === "success" ? (
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#141414] rounded-2xl p-6 md:p-8 min-h-[420px] flex flex-col items-start justify-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                  <Check size={24} strokeWidth={2.5} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-white">Message sent.</h2>
                <p className="text-white/60 text-base max-w-sm leading-relaxed">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-2 px-5 py-2.5 rounded-full border border-white/25 text-sm text-white font-semibold hover:bg-white hover:text-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#141414] rounded-2xl p-6 md:p-8 space-y-6"
              >
                {/* Service chips */}
                <fieldset>
                  <legend className={cn(label, "mb-3")}>What do you need help with?</legend>
                  <div role="radiogroup" className="flex flex-wrap gap-2">
                    {serviceOptions.map((name) => {
                      const selected = formData.subject === name;
                      return (
                        <button
                          key={name}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setFormData((p) => ({ ...p, subject: name }))}
                          className={cn(
                            "px-3.5 py-2 rounded-full text-sm font-medium border transition-colors",
                            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                            selected
                              ? "bg-white text-black border-white"
                              : "border-white/20 text-white/70 hover:border-white/60 hover:text-white"
                          )}
                        >
                          {name}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fullName" className={label}>
                      Full name
                    </label>
                    <input
                      id="fullName"
                      required
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={field}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className={label}>
                      Email address
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={field}
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className={label}>
                    Company <span className="text-white/30">(optional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Acme Inc."
                    value={formData.company}
                    onChange={handleChange}
                    className={field}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className={label}>
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    required
                    name="message"
                    rows={4}
                    placeholder="What are you building, and what does success look like?"
                    value={formData.message}
                    onChange={handleChange}
                    className={cn(field, "resize-none")}
                  />
                </div>

                {/* Error */}
                {status === "error" && (
                  <p role="alert" className="text-rose-400 text-sm font-semibold">
                    {errorMessage}
                  </p>
                )}

                {/* Submit */}
                <button
                  disabled={status === "loading"}
                  type="submit"
                  className="group w-full flex items-center justify-between rounded-full bg-white text-black pl-6 pr-1.5 py-1.5 text-base font-semibold transition-colors hover:bg-[#e5e5e5] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>{status === "loading" ? "Sending…" : "Send message"}</span>
                  <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-disabled:translate-x-0">
                    {status === "loading" ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <Send size={16} />
                    )}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── Map (greyscale to stay in palette) ── */}
        <div className="relative h-[320px] rounded-2xl overflow-hidden bg-[#e5e5e3]">
          <iframe
            title="WebMagpie studio location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019297806766!2d-122.406417!3d37.785089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580898a683039%3A0x400ca147475c44b!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1647351234567!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            className="grayscale contrast-[1.05]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute left-4 bottom-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-lg">
            <MapPin size={14} />
            123 Innovation Drive, San Francisco
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;