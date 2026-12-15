import {
  Menu,
  X,
  Rocket,
  ChevronDown,
  Phone,
  ArrowRight,
  TrendingUp,
  Palette,
  Globe,
  Layout,
  Sigma,
  Smartphone,
  ShoppingCart,
  ShoppingBag,
  Package,
} from 'lucide-react';

export const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'Services',
    path: '/services',
    megaMenu: true,
    groups: [

      {
        title: 'Web & Design',
        items: [
          {
            name: 'Website Design & Development',
            path: '/services/web-development',
            icon: Globe,
            desc: 'Custom sites built to convert',
          },
          {
            name: 'Landing Page Design',
            path: '/services/landing-page',
            icon: Layout,
            desc: 'High-converting pages for your campaigns',
          },
          {
            name: 'UI/UX Design',
            path: '/services/ui-ux-design',
            icon: Sigma,
            desc: 'Intuitive interfaces users love',
          },
            {
            name: 'Mobile Apps',
            path: '/services/mobile-apps',
            icon: Smartphone,
            desc: 'Native and cross-platform app builds',
          },
        ],
      },
            {
        title: 'Strategy & Growth',
        items: [
          {
            name: 'Digital Marketing',
            path: '/services/seo-marketing',
            icon: TrendingUp,
            desc: 'Data-driven campaigns that drive traffic',
          },
          {
            name: 'Brand Strategy',
            path: '/services/branding',
            icon: Palette,
            desc: 'Positioning and identity that stand out',
          },
        ],
      },
      {
        title: 'E-commerce & Marketplace Solutions',
        items: [
        
          {
            name: 'E-commerce',
            path: '/services/ecommerce',
            icon: ShoppingCart,
            desc: 'Online stores that sell around the clock',
          },
          {
  name: 'Shopify Store Setup',
  path: '/services/shopify-store-setup',
  icon: ShoppingBag,
  desc: 'Custom Shopify stores built to sell',
},
{
  name: 'Amazon FBA Consultation',
  path: '/services/amazon-fba-consultation',
  icon: Package,
  desc: 'Expert guidance for launching and scaling Amazon businesses',
},
        ],
      },
    ],
    cta: {
      heading: 'Need Help Choosing a Service?',
      sub: 'Talk with our expert team and get a free consultation.',
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'Why WebMagpie',
    path: '/why',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Why WebMagpie',
    description:
      'We help businesses grow online through strategic web design and digital marketing. Whether you need a new website or a full rebrand, we re here to guide the process.',
    links: [
      { name: 'About Us', path: '/about', desc: 'Meet the team behind WebMagpie' },
      { name: 'Case Studies', path: '/portfolio', desc: 'Real results from real clients' },
    ],
    cta: {
      heading: 'Ready To Take The First Step?',
      sub: 'Contact us today to schedule a free consultation.',
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'How & Who We Help',
    path: '/how',
    megaMenu: true,
    layout: 'split-two-col',
    groups: [
      {
        title: 'How We Help',
        items: [
          { name: 'Marketing', path: '/how/marketing', desc: 'Get found by the right audience' },
          {
            name: 'Website Development',
            path: '/how/build-website',
            desc: 'Launch a site built to perform',
          },
          {
            name: 'Convertion Optimization',
            path: '/how/convert-leads',
            desc: 'Turn visitors into paying customers',
          },
          {
            name: 'Support & Maintenance',
            path: '/how/website-support',
            desc: 'Keep your site fast and secure',
          },
        ],
      },
      {
        title: 'Who We Help',
        items: [
          {
            name: 'B2B Organizations',
            path: '/who/b2b',
            desc: 'Scalable solutions for growing companies',
          },
          {
            name: 'Small Business',
            path: '/who/small-business',
            desc: 'Affordable growth for local businesses',
          },
        ],
      },
    ],
    cta: {
      heading: 'Not Sure Where To Start?',
      sub: "Tell us about your goals and we'll map out the right plan for you.",
      label: 'Schedule A Call',
      path: '/contact',
    },
  },
  {
    name: 'Resources',
    path: '/portfolio',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Resources',
    description:
      'Stay informed with the latest insights, success stories, and industry news from the WebMagpie team.',
    links: [
      { name: 'Blogs', path: '/blog', desc: 'Tips, trends, and industry insights' },
      { name: 'Case Studies', path: '/portfolio', desc: "See how we've helped clients grow" },
      { name: 'News', path: '/resources/news', desc: 'Latest updates from WebMagpie' },
    ],
    cta: {
      heading: 'Want Fresh Insights?',
      sub: 'Subscribe to our newsletter and never miss an update.',
      label: 'Subscribe Now',
      path: '/contact',
    },
  },
  {
    name: 'Pricing',
    path: '/pricing',
    megaMenu: true,
    layout: 'two-col',
    heading: 'Pricing Packages',
    description:
      'Transparent, value-focused plans for every stage of growth. Jump straight to pricing for the service you need.',
    links: [
      { name: 'Web Development', path: '/pricing#web-development', desc: 'From 3-page builds to full-stack platforms' },
      { name: 'Search Engine Optimisation', path: '/pricing#seo', desc: 'Rankings, traffic, and technical SEO' },
      { name: 'Digital Marketing & PPC', path: '/pricing#digital-marketing-ppc', desc: 'Paid campaigns across every channel' },
      { name: 'UI/UX & Branding', path: '/pricing#ui-ux-branding', desc: 'Identity systems and product design' },
    ],
    cta: {
      heading: 'Need A Custom Quote?',
      sub: "Every business is different — let's scope a plan around your goals.",
      label: 'Get A Quote',
      path: '/contact',
    },
  },
 {
  name: 'FAQs',
  path: '/faq',
  megaMenu: false,
  layout: 'two-col',
  heading: 'Frequently Asked Questions',
  description:
    "Answers to the questions we hear most — organized by service so you can jump straight to what you're curious about.",
  links: [
    { name: 'Web Development', path: '/faq#web-development', desc: 'Timelines, tech stack, and maintenance' },
    { name: 'Search Engine Optimisation', path: '/faq#seo', desc: 'Results, rankings, and what\'s included' },
    { name: 'Digital Marketing & PPC', path: '/faq#digital-marketing-ppc', desc: 'Platforms, budgets, and optimization' },
    { name: 'Working With Us', path: '/faq#working-with-us', desc: 'Our process, pricing, and getting started' },
  ],
  cta: {
    heading: "Can't Find Your Answer?",
    sub: "Reach out directly and our team will get back to you fast.",
    label: 'Contact Us',
    path: '/contact',
  },
},
  { name: 'Contact', path: '/contact' },
];