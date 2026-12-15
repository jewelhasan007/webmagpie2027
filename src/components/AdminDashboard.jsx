import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Rocket,
  LogOut,
  BookOpen,
  MessageSquare,
  Clock,
  Building2,
  User,
  Search,
  RefreshCw,
  Inbox,
  StickyNote,
  GraduationCap,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Resources, AdminLogin, Contact, FAQ ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Monochrome: no navy/blue/red accents, no emoji in headings, no heavy shadows.
   Data loading, auth guard, search and navigation are unchanged.
───────────────────────────────────────────── */

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

const pill =
  'inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1c1c1c] transition-colors hover:bg-[#1c1c1c] hover:text-white';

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
    <p className="mt-1 text-sm text-[#555]">Loading dashboard…</p>
  </div>
);

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [pageReady, setPageReady] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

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

  // ── Fetch messages (same endpoint as before) ──
  const fetchMessages = () => {
    setLoadingMessages(true);
    setError(null);
    fetch(`${import.meta.env.VITE_BASE_URL}/api/messages`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load messages');
        return res.json();
      })
      .then((data) => {
        setMessages(Array.isArray(data) ? data : []);
        setLoadingMessages(false);
      })
      .catch((err) => {
        setError(err.message || 'Something went wrong');
        setLoadingMessages(false);
      });
  };

  useEffect(() => {
    if (pageReady) fetchMessages();
  }, [pageReady]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  // ── Derived data ──
  const q = search.trim().toLowerCase();
  const filteredMessages = messages.filter((msg) => {
    if (!q) return true;
    return (
      msg.fullName?.toLowerCase().includes(q) ||
      msg.email?.toLowerCase().includes(q) ||
      msg.subject?.toLowerCase().includes(q) ||
      msg.company?.toLowerCase().includes(q)
    );
  });

  const uniqueCompanies = new Set(messages.filter((m) => m.company).map((m) => m.company)).size;

  const STATS = [
    { label: 'Total messages', value: messages.length },
    { label: 'Unique companies', value: uniqueCompanies },
    { label: 'Showing', value: filteredMessages.length },
    { label: 'Status', value: error ? 'Error' : 'Live' },
  ];

  const navItems = [
    { label: 'Messages', Icon: MessageSquare, to: '/admin/messages' },
    { label: 'Resources', Icon: BookOpen, to: '/admin/resources' },
    { label: 'New post', Icon: StickyNote, to: '/admin/post' },
    { label: 'All courses', Icon: GraduationCap, to: '/admin/course-archieve' },
  ];

  if (!pageReady) return <PageLoader />;

  const emptyBox =
    'rounded-2xl border border-black/10 bg-white p-8 text-center text-sm text-[#555]';

  return (
    <div className="min-h-screen bg-[#f0f0ee] px-4 pb-16 pt-28 text-[#1c1c1c] md:px-6 md:pt-32">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        {/* ── Header ── */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Dashboard</h1>

          <nav aria-label="Admin" className="flex flex-wrap items-center gap-2">
            {navItems.map(({ label, Icon, to }) => (
              <button
                key={label}
                type="button"
                onClick={() => navigate(to)}
                className={`${pill} ${focusRing}`}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className={`inline-flex items-center gap-2 rounded-full bg-[#1c1c1c] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black ${focusRing}`}
            >
              <LogOut size={15} aria-hidden="true" />
              Log out
            </button>
          </nav>
        </div>

        {/* ── Intro panel: stats + search ── */}
        <div className="rounded-2xl bg-[#141414] p-6 text-white md:p-8">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Inbox className="h-5 w-5 text-white/70" aria-hidden="true" />
              <h2 className="text-xl font-semibold md:text-2xl">Client messages</h2>
            </div>

            <button
              type="button"
              onClick={fetchMessages}
              disabled={loadingMessages}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition-colors hover:bg-[#e5e5e5] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <RefreshCw
                size={13}
                aria-hidden="true"
                className={loadingMessages ? 'animate-spin motion-reduce:animate-none' : ''}
              />
              Refresh
            </button>
          </div>
          <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/60">
            Everything submitted through your site's contact form, in one place.
          </p>

          <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 p-4">
                <dt className="mb-1 text-xs text-white/60">{s.label}</dt>
                <dd className="text-lg font-semibold leading-tight">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative">
            <label htmlFor="msg-search" className="sr-only">
              Search messages
            </label>
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
            />
            <input
              id="msg-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, subject or company"
              className="w-full rounded-full bg-white/10 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/50 focus:ring-2 focus:ring-white/60"
            />
          </div>
        </div>

        {/* ── Messages list ── */}
        <div className="space-y-3">
          {loadingMessages && (
            <div role="status" className={emptyBox}>
              Loading messages…
            </div>
          )}

          {!loadingMessages && error && (
            <div role="alert" className={emptyBox}>
              <p className="mb-1 font-semibold text-[#1c1c1c]">Couldn't load messages</p>
              <p className="mb-5 text-xs">{error}</p>
              <button
                type="button"
                onClick={fetchMessages}
                className={`inline-flex items-center rounded-full bg-[#1c1c1c] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-black ${focusRing}`}
              >
                Try again
              </button>
            </div>
          )}

          {!loadingMessages && !error && filteredMessages.length === 0 && (
            <div className={emptyBox}>
              {messages.length === 0
                ? 'No messages yet. New submissions will show up here.'
                : 'No messages match your search.'}
            </div>
          )}

          {!loadingMessages &&
            !error &&
            filteredMessages.map((msg) => (
              <article
                key={msg._id}
                className="rounded-2xl border border-black/10 bg-white p-4 md:p-5"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f0ee] text-[#1c1c1c]"
                    >
                      <User size={17} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold md:text-base">
                        {msg.fullName || 'Unknown'}
                      </h3>
                      <p className="truncate text-xs text-[#555]">{msg.email}</p>
                    </div>
                  </div>

                  {msg.subject && (
                    <span className="max-w-[45%] shrink-0 truncate rounded-full border border-black/10 bg-[#f0f0ee] px-3 py-1 text-xs font-medium text-[#1c1c1c]">
                      {msg.subject}
                    </span>
                  )}
                </div>

                {msg.company && (
                  <p className="mb-3 flex items-center gap-1.5 text-xs text-[#555]">
                    <Building2 size={13} aria-hidden="true" />
                    {msg.company}
                  </p>
                )}

                <div className="rounded-xl bg-[#f0f0ee]/70 p-4">
                  <p className="whitespace-pre-line break-words text-sm leading-relaxed text-[#1c1c1c]/80">
                    {msg.message}
                  </p>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-[#555]">
                  <Clock size={12} aria-hidden="true" />
                  {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : 'Date unavailable'}
                </p>
              </article>
            ))}
        </div>

        {/* announces search result count to screen readers */}
        <p className="sr-only" role="status" aria-live="polite">
          {!loadingMessages && !error ? `${filteredMessages.length} messages shown` : ''}
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;