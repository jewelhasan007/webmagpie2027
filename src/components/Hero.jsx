import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';

/* WebMagpie hero — checked against Jewel's original Hero.jsx.
   Kept: rotating word headline, full-screen hero, service list, pill CTA.
   Fixed: relative image path, copied Rise at Seven image URL, 1.2s black
   loader, scroll setState re-renders, blur(7px) hiding the background,
   /portfolio CTA (404), "Marketing Systems" headline with no subheadline.
   Background: animated WebP poster now; set VIDEO_SRC when the MP4 is ready. */

const VIDEO_SRC = '/videos/webmagpie-hero.mp4'; // local file: public/videos/webmagpie-hero.mp4

/* YOUTUBE option: paste your UNLISTED YouTube link here (any format works:
   https://youtu.be/VIDEO_ID  or  https://www.youtube.com/watch?v=VIDEO_ID).
   Important: set the video to "Unlisted" on YouTube, NOT "Private" —
   private videos cannot play on a website. Unlisted = hidden from search,
   but anyone with the link / your website can watch it.
   When YOUTUBE_URL is filled, it is used instead of the local MP4.
   Leave it '' to use the local MP4. */
const YOUTUBE_URL = 'https://www.youtube.com/shorts/d-b1ZX3sW-g';

const getYouTubeId = (url) => {
  const match = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/,
  );
  return match ? match[1] : '';
};
const YOUTUBE_ID = getYouTubeId(YOUTUBE_URL);
const youtubeEmbedSrc = YOUTUBE_ID
  ? `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_ID}&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3`
  : '';

/* IMAGE_SRC options — change only the selected line:
   1) newWebp      = new navy/yellow WebMagpie poster (recommended, small file)
   2) existingHero = your existing hero image, file at public/hero/hero001.png
   The selected image is also used as the video poster. */
const IMAGE_OPTIONS = {
  newWebp: '/images/webmagpie-hero-poster.webp',
  existingHero: '/hero/hero001.png',
};
const IMAGE_SRC = IMAGE_OPTIONS.newWebp;
// const IMAGE_SRC = IMAGE_OPTIONS.existingHero; // use this line for your old image

/* Alternating background slides, in order:
   existing image (6s) -> video (10s) -> repeat, with a soft crossfade.
   The new WebP is the video poster/fallback, so it is not a separate slide
   (the video is made from that same poster). */
const BACKGROUND_SLIDES = [
  { type: 'image', src: IMAGE_OPTIONS.existingHero, seconds: 6 },
  ...(YOUTUBE_ID
    ? [{ type: 'youtube', src: youtubeEmbedSrc, seconds: 6 }]
    : VIDEO_SRC
      ? [{ type: 'video', src: VIDEO_SRC, seconds: 10 }]
      : []),
];

const words = ['Build', 'Design', 'Grow', 'Transform', 'Launch'];

const services = [
  'Business Websites',
  'Landing Pages',
  'E-Commerce & Shopify',
  'SEO & Digital Marketing',
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 500], [0, 75]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  // Alternate: image 6s -> video 6s -> image 6s ...
  useEffect(() => {
    const interval = setInterval(() => {
      setShowVideo((prev) => !prev);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0b1226]">
      <style>{`
        @keyframes heroDrift {
          0% { transform: scale(1.08) translateX(0); }
          50% { transform: scale(1.16) translateX(-1.5%); }
          100% { transform: scale(1.08) translateX(0); }
        }
        .hero-drift { animation: heroDrift 24s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-drift { animation: none; }
        }
      `}</style>

      {/* BACKGROUND: image and video alternate every 6 seconds */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={IMAGE_OPTIONS.existingHero}
          alt=""
          className="hero-drift absolute inset-0 h-full w-full object-cover"
          style={{ opacity: showVideo ? 0 : 1, transition: 'opacity 1s ease', zIndex: showVideo ? 0 : 1, filter: 'blur(3px) brightness(0.85)', transform: 'scale(1.1)' }}
          onError={(e) => { e.currentTarget.src = IMAGE_OPTIONS.newWebp; }}
        />
        {YOUTUBE_ID ? (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 1s ease', zIndex: showVideo ? 1 : 0, filter: 'blur(3px) brightness(0.85)', transform: 'scale(1.1)' }}
          >
            <iframe
              src={youtubeEmbedSrc}
              title="WebMagpie hero video"
              className="absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={-1}
            />
          </div>
        ) : (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 1s ease', zIndex: showVideo ? 1 : 0, filter: 'blur(3px) brightness(0.85)', transform: 'scale(1.1)' }}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={IMAGE_SRC}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/70" style={{ zIndex: 2 }} />
        {/* slide dots: left dot = image, right dot = video */}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2" style={{ zIndex: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: showVideo ? 'rgba(255,255,255,.4)' : '#f5c518' }} />
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: showVideo ? '#f5c518' : 'rgba(255,255,255,.4)' }} />
        </div>
      </div>

      {/* CONTENT */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-28 pb-16 text-center sm:px-6 md:px-10 lg:pt-32 [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 max-w-[900px] text-[2.2rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3rem] md:text-[3.8rem] lg:text-[6rem]"
        >
          We{' '}
          <span className="inline-grid overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="col-start-1 row-start-1 text-[#f5c518]"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </span>
          <br />
          Websites That Get Found, Trusted &amp; Booked
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base text-white/85 md:text-lg"
        >
          WebMagpie designs and builds fast, modern websites for small
          businesses — with clear pricing, one point of contact, and support
          after launch.
        </motion.p>

        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white">
          {services.map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="text-[#f5c518]">●</span>
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#f5c518] px-6 py-3 text-sm font-semibold whitespace-nowrap text-black transition-colors hover:bg-[#ffd83d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get a free homepage mockup →
          </Link>
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold whitespace-nowrap text-black transition-colors hover:bg-[#e5e5e5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View packages
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
