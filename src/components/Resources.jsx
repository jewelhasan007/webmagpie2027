import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Rocket,
  LogOut,
  ChevronDown,
  BookOpen,
  Briefcase,
  Link2,
  Users,
  Globe,
  Mail,
  Megaphone,
  MessageSquare,
  Check,
  Copy,
} from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with FAQ, Portfolio, Contact, Footer ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Monochrome: no per-platform colors, no emoji in headings, no heavy shadows.
   Brand icons come from react-icons (newer lucide-react has no brand icons).
───────────────────────────────────────────── */

const TOPICS = [
  {
    id: 'upwork',
    Icon: Briefcase,
    title: 'Upwork / Fiverr',
    badge: 'Best for beginners',
    prompts: [
      {
        title: 'Cold Proposal — Web Redesign',
        body: "Hi [Name], I noticed your site could use a modern refresh. I specialize in conversion-focused redesigns for small businesses. I'd love to show you 2–3 quick wins — mind if I send over a short Loom?",
      },
      {
        title: 'Follow-up After No Response',
        body: "Hey [Name], just circling back on my earlier message. I know inboxes get busy! If you're still looking for web help, I'm happy to jump on a 15-min call this week.",
      },
      {
        title: 'New Client — Intro Offer',
        body: "As a new seller building my portfolio, I'm offering a discounted starter package for the first 3 clients. You get a full 5-page site for $X — and I'll work until you're 100% happy.",
      },
    ],
  },
  {
    id: 'linkedin',
    Icon: Link2,
    title: 'LinkedIn',
    badge: 'Highest value leads',
    prompts: [
      {
        title: 'Connection Request Note',
        body: 'Hi [Name], I build fast, modern websites for [industry] businesses. Loved your recent post on [topic] — would love to connect and share some ideas.',
      },
      {
        title: 'DM After Connecting',
        body: 'Thanks for connecting, [Name]! I help businesses like yours increase leads through better web presence. Would a quick audit of your current site be useful?',
      },
      {
        title: 'Value-First Outreach',
        body: 'I did a quick review of your website and spotted 3 things that could be hurting your conversions. Happy to share them — no strings attached. Want me to send them over?',
      },
    ],
  },
  {
    id: 'facebook',
    Icon: Users,
    title: 'Facebook Groups',
    badge: 'High local volume',
    prompts: [
      {
        title: 'Group Post — Offering Help',
        body: "Hey everyone! 👋 I'm a web developer offering free 15-min website audits this week for local businesses. No pitch, just honest feedback. Drop your site below or DM me!",
      },
      {
        title: 'Reply to Someone Asking for Recommendations',
        body: "Hi [Name]! I'd love to help — I've built sites for several [industry] businesses in the area. I can show you some examples and give you a quote. Want to jump on a quick call?",
      },
      {
        title: 'Comment on a Pain-Point Post',
        body: "This is such a common issue! A lot of business owners lose leads because of slow or outdated sites. I'd be happy to take a look at yours and suggest some fixes — totally free.",
      },
    ],
  },
  {
    id: 'twitter',
    Icon: FaXTwitter,
    title: 'X (Twitter)',
    badge: 'Fast discovery',
    prompts: [
      {
        title: 'Reply to a Struggling Business Owner',
        body: "Your product looks great — but your site might be losing you sales. I help founders fix that fast. DM me if you'd like a free look 👀",
      },
      {
        title: 'Cold DM',
        body: "Hey [Name]! Love what you're building. I noticed your site takes 6+ seconds to load on mobile — that's killing conversions. I can usually cut that in half. Worth a quick chat?",
      },
      {
        title: 'Thread Hook for Visibility',
        body: "I audited 50 small business websites last month. Here's what I found (and how to fix it) 🧵👇",
      },
    ],
  },
  {
    id: 'email',
    Icon: Mail,
    title: 'Cold Email',
    badge: 'High conversion',
    prompts: [
      {
        title: "Subject: Quick question about [Company]'s website",
        body: 'Hi [Name],\n\nI came across [Company] and noticed a few things on your site that might be holding back leads.\n\nI help [industry] businesses fix exactly this — mind if I send over a short video breakdown?\n\nBest,\n[Your name]',
      },
      {
        title: 'Follow-up Email #1',
        body: "Hi [Name],\n\nJust wanted to bump this up in case it got buried! I've helped 3 similar businesses in [city] grow their inbound leads by improving their site.\n\nHappy to share results if helpful.\n\n[Your name]",
      },
      {
        title: 'Break-up Email',
        body: "Hi [Name],\n\nI'll stop following up after this one — I know you're busy! If you ever need web help down the road, I'd love to work together.\n\nAll the best,\n[Your name]",
      },
    ],
  },
  {
    id: 'google',
    Icon: Globe,
    title: 'Google / Local SEO',
    badge: 'Long-term growth',
    prompts: [
      {
        title: 'Google Business Profile Response',
        body: "Thank you for your kind words, [Name]! We're so glad we could help. If you know any other businesses that need a website, we'd love to help them too 🙌",
      },
      {
        title: 'Local Directory Bio',
        body: 'We build fast, mobile-friendly websites for [city] businesses. From restaurants to law firms, we create sites that get found on Google and turn visitors into customers.',
      },
      {
        title: 'Google Ads Headline Ideas',
        body: '• Affordable Web Design in [City]\n• Get a Website That Ranks on Google\n• Custom Sites From $X — Fast Delivery',
      },
    ],
  },
  {
    id: 'referral',
    Icon: Megaphone,
    title: 'Referral & Word of Mouth',
    badge: 'Highest trust',
    prompts: [
      {
        title: 'Ask a Past Client for a Referral',
        body: "Hey [Name], it was great working together! If you know anyone else who needs a website, I'd love the intro — I'll give them 10% off as a thank-you to you both.",
      },
      {
        title: 'Partner Pitch to a Marketing Agency',
        body: "Hi [Name], I'm a web developer looking to partner with agencies for overflow work. I'm fast, reliable, and white-label friendly. Would you be open to a quick call?",
      },
      {
        title: 'Post-Project Follow-Up',
        body: "Hi [Name], hope the new site is bringing in results! I'm taking on 2 new clients this month — if you know anyone who needs a site, I'd really appreciate the referral 🙏",
      },
    ],
  },
];

const STATS = [
  { label: 'Platforms covered', value: TOPICS.length },
  { label: 'Total prompts', value: TOPICS.reduce((s, t) => s + t.prompts.length, 0) },
  { label: 'Best for beginners', value: 'Upwork' },
  { label: 'Highest value leads', value: 'LinkedIn' },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

/* ─────────────────────────────────────────────
   Page loader (shown while the auth guard runs)
───────────────────────────────────────────── */
const PageLoader = () => (
  <div
    role="status"
    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f0f0ee]"
  >
    <div className="relative h-16 w-16">
      <div className="absolute inset-0 rounded-full border-4 border-black/10" />
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#1c1c1c] motion-reduce:animate-none" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Rocket className="h-6 w-6 text-[#1c1c1c]" aria-hidden="true" />
      </div>
    </div>
    <p className="mt-4 text-lg font-semibold tracking-tight text-[#1c1c1c]">WebMagpie</p>
    <p className="mt-1 text-sm text-[#555]">Loading resources…</p>
  </div>
);

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
const Resources = () => {
  const navigate = useNavigate();

  const [pageReady, setPageReady] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [copied, setCopied] = useState(null);
  const copyTimer = useRef(null);

  // ── Auth guard (same behaviour as before) ──
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    } else {
      setPageReady(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  if (!pageReady) return <PageLoader />;

  const pill =
    'inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1c1c1c] transition-colors hover:bg-[#1c1c1c] hover:text-white';

  return (
    <div className="min-h-screen bg-[#f0f0ee] px-4 pb-16 pt-28 text-[#1c1c1c] md:px-6 md:pt-32">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        {/* ── Header ── */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Resources</h1>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className={`${pill} ${focusRing}`}
            >
              <Rocket size={15} aria-hidden="true" />
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/messages')}
              className={`${pill} ${focusRing}`}
            >
              <MessageSquare size={15} aria-hidden="true" />
              Messages
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className={`inline-flex items-center gap-2 rounded-full bg-[#1c1c1c] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black ${focusRing}`}
            >
              <LogOut size={15} aria-hidden="true" />
              Log out
            </button>
          </div>
        </div>

        {/* ── Intro panel ── */}
        <div className="rounded-2xl bg-[#141414] p-6 text-white md:p-8">
          <div className="mb-1 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-white/70" aria-hidden="true" />
            <h2 className="text-xl font-semibold md:text-2xl">Client outreach prompts</h2>
          </div>
          <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/60">
            Copy-ready messages for web developers to find clients across every major platform.
          </p>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 p-4">
                <dt className="mb-1 text-xs text-white/60">{s.label}</dt>
                <dd className="text-lg font-semibold leading-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Accordion ── */}
        <ul className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 bg-white">
          {TOPICS.map((topic) => {
            const isOpen = openId === topic.id;
            const panelId = `panel-${topic.id}`;
            const btnId = `btn-${topic.id}`;
            return (
              <li key={topic.id}>
                <h3>
                  <button
                    type="button"
                    id={btnId}
                    onClick={() => toggle(topic.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-[#f0f0ee]/60 md:px-5 ${focusRing} focus-visible:-outline-offset-2`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isOpen ? 'bg-[#1c1c1c] text-white' : 'bg-[#f0f0ee] text-[#1c1c1c]'
                      }`}
                    >
                      <topic.Icon size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold md:text-base">
                        {topic.title}
                      </span>
                      <span className="mt-1 inline-block rounded-full border border-black/10 bg-[#f0f0ee] px-2.5 py-0.5 text-xs text-[#555]">
                        {topic.badge}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-xs text-[#555] sm:inline">
                        {topic.prompts.length} prompts
                      </span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="space-y-3 border-t border-black/10 bg-[#f0f0ee]/50 px-4 py-4 md:px-5"
                  >
                    {topic.prompts.map((prompt, idx) => {
                      const copyKey = `${topic.id}-${idx}`;
                      const isCopied = copied === copyKey;
                      return (
                        <div
                          key={copyKey}
                          className="rounded-xl border border-black/10 bg-white p-4"
                        >
                          <div className="mb-2 flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold leading-snug">{prompt.title}</p>
                            <button
                              type="button"
                              onClick={() => handleCopy(prompt.body, copyKey)}
                              aria-label={`Copy prompt: ${prompt.title}`}
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${focusRing} ${
                                isCopied
                                  ? 'border border-black bg-white text-black'
                                  : 'bg-[#1c1c1c] text-white hover:bg-black'
                              }`}
                            >
                              {isCopied ? (
                                <Check size={13} aria-hidden="true" />
                              ) : (
                                <Copy size={13} aria-hidden="true" />
                              )}
                              {isCopied ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <p className="whitespace-pre-line text-sm leading-relaxed text-[#555]">
                            {prompt.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* announces "Copied" to screen readers */}
        <p className="sr-only" role="status" aria-live="polite">
          {copied ? 'Prompt copied to clipboard' : ''}
        </p>
      </div>
    </div>
  );
};

export default Resources;