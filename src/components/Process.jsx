import {
  Search,
  Lightbulb,
  PenTool,
  Code,
  Rocket,
  BarChart3,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
} from 'lucide-react';
import { motion } from 'motion/react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Navbar, Contact, Pricing, About, FAQ)
   page   #f0f0ee    ink   #1c1c1c    panel #141414    body #555
   Scale: text-sm / text-base for UI, text-3xl–4xl for section titles.
   Spacing: standard Tailwind steps (4 / 6 / 8 / 12).
───────────────────────────────────────────── */

const steps = [
  {
    sl: 1,
    title: 'Discovery',
    description:
      'We dive deep into your business goals, target audience, and market landscape.',
    icon: Search,
  },
  {
    sl: 2,
    title: 'Strategy',
    description:
      'Developing a comprehensive roadmap tailored to your objectives.',
    icon: Lightbulb,
  },
  {
    sl: 3,
    title: 'Design',
    description:
      'Creating intuitive and visually stunning interfaces.',
    icon: PenTool,
  },
  {
    sl: 4,
    title: 'Development',
    description:
      'Building scalable and robust digital solutions.',
    icon: Code,
  },
  {
    sl: 5,
    title: 'Launch',
    description:
      'Deploying your product with precision and performance.',
    icon: Rocket,
  },
  {
    sl: 6,
    title: 'Growth',
    description:
      'Continuous optimization and business scaling.',
    icon: BarChart3,
  },
];

/* ─────────────────────────────────────────────
   Snake layout, so every arrow points at the NEXT number.

   lg (3 cols)         md (2 cols)        mobile (1 col)
   1 → 2 → 3           1 → 2              1
             ↓                 ↓           ↓
   6 ← 5 ← 4           4 ← 3              2 ...
                       ↓
                       5 → 6

   DOM order stays 1…6 (good for screen readers); only the
   grid placement changes. Classes are written out in full so
   Tailwind can see them.
───────────────────────────────────────────── */
const placement = {
  1: 'md:col-start-1 md:row-start-1 lg:col-start-1 lg:row-start-1',
  2: 'md:col-start-2 md:row-start-1 lg:col-start-2 lg:row-start-1',
  3: 'md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1',
  4: 'md:col-start-1 md:row-start-2 lg:col-start-3 lg:row-start-2',
  5: 'md:col-start-1 md:row-start-3 lg:col-start-2 lg:row-start-2',
  6: 'md:col-start-2 md:row-start-3 lg:col-start-1 lg:row-start-2',
};

/* Arrow direction leaving each step (step 6 has none) */
const mdDir = { 1: 'right', 2: 'down', 3: 'left', 4: 'down', 5: 'right' };
const lgDir = { 1: 'right', 2: 'right', 3: 'down', 4: 'left', 5: 'left' };

const chip =
  'absolute z-10 w-8 h-8 rounded-full bg-white border border-black/10 items-center justify-center text-black shadow-sm pointer-events-none';

const dirClass = {
  right: '-right-7 top-1/2 -translate-y-1/2',
  left: '-left-7 top-1/2 -translate-y-1/2',
  down: '-bottom-7 left-1/2 -translate-x-1/2',
};

const dirIcon = {
  right: <ArrowRight size={16} />,
  left: <ArrowLeft size={16} />,
  down: <ArrowDown size={16} />,
};

const StepArrows = ({ sl }) => (
  <>
    {/* 1 column (mobile): always down */}
    <span aria-hidden="true" className={`${chip} flex md:hidden ${dirClass.down}`}>
      {dirIcon.down}
    </span>

    {/* 2 columns (md) */}
    <span aria-hidden="true" className={`${chip} hidden md:flex lg:hidden ${dirClass[mdDir[sl]]}`}>
      {dirIcon[mdDir[sl]]}
    </span>

    {/* 3 columns (lg) */}
    <span aria-hidden="true" className={`${chip} hidden lg:flex ${dirClass[lgDir[sl]]}`}>
      {dirIcon[lgDir[sl]]}
    </span>
  </>
);

/* Same top spacing as FAQPage: pt-28 clears the fixed navbar. */
const Process = () => {
  return (
    <section className="bg-[#f0f0ee] text-[#1c1c1c] min-h-screen pt-28 pb-16 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* ── Page Heading ── */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold  mt-2 mb-5 leading-tight"
          >
              How we bring your
            <span className="text-black/55"> vision to life..</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=" max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Six steps, in order, from the first conversation to ongoing growth.
          </motion.p>
        </div>

        {/* STEPS — the order is the content, so the steps are numbered */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.sl}
                className={`relative bg-white border border-black/10 rounded-2xl p-6 md:p-8 ${placement[step.sl]}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#141414] text-white flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-medium text-black/40" aria-label={`Step ${step.sl}`}>
                    {String(step.sl).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#555]">{step.description}</p>

                {step.sl < steps.length && <StepArrows sl={step.sl} />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Process;