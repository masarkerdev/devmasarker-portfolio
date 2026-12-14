// ─────────────────────────────────────────────────────────────
//  সাইটের সব লেখা (ইংরেজি + বাংলা)। এখানে বদলালেই সাইটে বদলাবে।
// ─────────────────────────────────────────────────────────────
const en = {
  nav: { about: "About", services: "Services", work: "Work", journey: "Journey", contact: "Contact", hire: "Hire me" },
  preloader: "Solving the problem",
  hero: {
    eyebrow: "AI-focused Web Developer — WordPress · Webflow · Full-stack",
    line1: "I solve problems",
    line2: "with code",
    line3: "& AI.",
    sub: "I turn real business problems into fast, smart, AI-powered websites and web apps — 450+ projects delivered since 2015.",
    cta1: "See my work",
    cta2: "Tell me your problem",
    scroll: "Scroll",
    available: "Available for new projects",
  },
  about: {
    label: "About me",
    text: "I'm Mahfuj Ahmed Sarker — a problem solver who happens to write code. I start with your problem, not the tools: what is slowing you down, what is costing you customers, what could be automated. Then I build the answer with modern AI and solid engineering — from WordPress & Webflow sites to custom React / Node apps with AI built in. 450+ websites later, the goal is still the same: solutions that actually work.",
    resume: "Download résumé",
  },
  stats: [
    { value: 450, suffix: "+", label: "Websites delivered" },
    { value: 11, suffix: "+", label: "Years of experience" },
    { value: 24, suffix: "h", label: "Reply time to your problem" },
  ],
  services: {
    label: "Services",
    title: "Problems I solve",
    items: [
      {
        title: "AI Integration & Automation",
        desc: "Chatbots, AI assistants and smart workflows that answer customers, save hours of manual work and scale with your business.",
        tags: ["AI Chatbots", "LLM APIs", "Automation"],
      },
      {
        title: "AI-powered Web Apps",
        desc: "Custom dashboards and SaaS-style tools with AI built in — built with React, Node.js, MongoDB and Supabase.",
        tags: ["React", "Node.js", "AI features"],
      },
      {
        title: "Websites that convert",
        desc: "WordPress, WooCommerce and Webflow sites designed to solve one problem: turning visitors into customers.",
        tags: ["WordPress", "WooCommerce", "Webflow"],
      },
      {
        title: "Speed, SEO & Fixes",
        desc: "Slow site, broken layout, lost rankings? I find the root cause and fix it — then keep it healthy.",
        tags: ["Performance", "SEO", "Debugging"],
      },
    ],
  },
  work: {
    label: "Selected work",
    title: "Featured projects",
    hint: "Scroll to explore",
    view: "View",
    case: "View case study",
  },
  journey: {
    label: "Journey",
    title: "How I got here",
    items: [
      { year: "2015", title: "First WordPress website", desc: "Started building sites for local businesses and fell in love with the web." },
      { year: "2018", title: "Going freelance worldwide", desc: "Began working with international clients on WordPress, Elementor and WooCommerce." },
      { year: "2021", title: "Webflow & modern CMS", desc: "Added Webflow and headless workflows for design-heavy marketing sites." },
      { year: "2024", title: "Full-stack applications", desc: "React, Node.js, MongoDB and Supabase for custom dashboards and SaaS-style tools." },
      { year: "Now", title: "AI-first problem solver", desc: "Combining 450+ projects of experience with AI to solve business problems faster and smarter." },
    ],
  },
  testimonials: { label: "Testimonials", title: "Kind words from clients" },
  contact: {
    label: "Contact",
    title: "Got a problem to solve?",
    sub: "Describe the problem, not the solution — I'll figure out the best way to fix it. I usually reply within 24 hours.",
    name: "Your name",
    email: "Email address",
    budget: "Budget",
    budgets: ["< $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"],
    message: "What problem are you trying to solve?",
    send: "Send message",
    sending: "Sending…",
    ok: "Thank you! I'll get back to you soon.",
    err: "Something went wrong — please email me directly.",
    or: "Or email me at",
  },
  footer: { big: "Let's solve it together", top: "Back to top", rights: "All rights reserved." },
  project: { back: "Back to work", live: "Visit live site", next: "Next project", tech: "Tech stack", category: "Category", year: "Overview" },
};

export type Dict = typeof en;

const bn: Dict = {
  nav: { about: "আমার কথা", services: "সার্ভিস", work: "কাজ", journey: "যাত্রা", contact: "যোগাযোগ", hire: "হায়ার করুন" },
  preloader: "সমস্যার সমাধান হচ্ছে",
  hero: {
    eyebrow: "AI-কেন্দ্রিক ওয়েব ডেভেলপার — WordPress · Webflow · Full-stack",
    line1: "আমি সমস্যার সমাধান করি",
    line2: "কোড দিয়ে",
    line3: "আর AI দিয়ে।",
    sub: "ব্যবসার আসল সমস্যাকে দ্রুত, স্মার্ট, AI-চালিত ওয়েবসাইট ও ওয়েব অ্যাপে রূপ দিই — ২০১৫ থেকে ৪৫০+ প্রজেক্ট ডেলিভারি।",
    cta1: "আমার কাজ দেখুন",
    cta2: "আপনার সমস্যা বলুন",
    scroll: "স্ক্রল",
    available: "নতুন প্রজেক্টের জন্য প্রস্তুত",
  },
  about: {
    label: "আমার কথা",
    text: "আমি মাহফুজ আহমেদ সরকার — একজন প্রবলেম সলভার, যে কোড লিখে সমাধান দেয়। আমি টুল দিয়ে শুরু করি না, শুরু করি আপনার সমস্যা দিয়ে: কোথায় সময় নষ্ট হচ্ছে, কোথায় কাস্টমার হারাচ্ছেন, কোন কাজ অটোমেট করা যায়। তারপর আধুনিক AI আর মজবুত ইঞ্জিনিয়ারিং দিয়ে সমাধান বানাই — WordPress ও Webflow সাইট থেকে শুরু করে AI-যুক্ত কাস্টম React / Node অ্যাপ। ৪৫০+ ওয়েবসাইটের পরেও লক্ষ্য একই: এমন সমাধান, যা সত্যিই কাজ করে।",
    resume: "রেজিউমে ডাউনলোড",
  },
  stats: [
    { value: 450, suffix: "+", label: "ওয়েবসাইট ডেলিভারি" },
    { value: 11, suffix: "+", label: "বছরের অভিজ্ঞতা" },
    { value: 24, suffix: "ঘ", label: "ঘণ্টার মধ্যে সমস্যার উত্তর" },
  ],
  services: {
    label: "সার্ভিস",
    title: "যেসব সমস্যার সমাধান করি",
    items: [
      {
        title: "AI ইন্টিগ্রেশন ও অটোমেশন",
        desc: "চ্যাটবট, AI অ্যাসিস্ট্যান্ট আর স্মার্ট ওয়ার্কফ্লো — যা কাস্টমারের উত্তর দেয়, ঘণ্টার পর ঘণ্টা হাতের কাজ বাঁচায় এবং ব্যবসার সাথে বড় হয়।",
        tags: ["AI Chatbots", "LLM APIs", "Automation"],
      },
      {
        title: "AI-চালিত ওয়েব অ্যাপ",
        desc: "AI-যুক্ত কাস্টম ড্যাশবোর্ড ও SaaS-ধাঁচের টুল — React, Node.js, MongoDB ও Supabase দিয়ে তৈরি।",
        tags: ["React", "Node.js", "AI features"],
      },
      {
        title: "যে ওয়েবসাইট কাস্টমার আনে",
        desc: "WordPress, WooCommerce ও Webflow সাইট — একটাই লক্ষ্য নিয়ে: ভিজিটরকে কাস্টমারে পরিণত করা।",
        tags: ["WordPress", "WooCommerce", "Webflow"],
      },
      {
        title: "স্পিড, SEO ও সমস্যা সমাধান",
        desc: "সাইট ধীর, লেআউট ভাঙা, র‍্যাংকিং কমে গেছে? মূল কারণ খুঁজে ঠিক করি — তারপর সুস্থ রাখি।",
        tags: ["Performance", "SEO", "Debugging"],
      },
    ],
  },
  work: {
    label: "বাছাই করা কাজ",
    title: "ফিচার্ড প্রজেক্ট",
    hint: "স্ক্রল করে দেখুন",
    view: "দেখুন",
    case: "কেস স্টাডি দেখুন",
  },
  journey: {
    label: "যাত্রা",
    title: "যেভাবে এখানে এলাম",
    items: [
      { year: "২০১৫", title: "প্রথম WordPress ওয়েবসাইট", desc: "স্থানীয় ব্যবসার জন্য সাইট বানানো শুরু — আর ওয়েবের প্রেমে পড়া।" },
      { year: "২০১৮", title: "বিশ্বজুড়ে ফ্রিল্যান্সিং", desc: "WordPress, Elementor ও WooCommerce নিয়ে আন্তর্জাতিক ক্লায়েন্টদের সাথে কাজ শুরু।" },
      { year: "২০২১", title: "Webflow ও আধুনিক CMS", desc: "ডিজাইন-নির্ভর মার্কেটিং সাইটের জন্য Webflow ও headless ওয়ার্কফ্লো যোগ।" },
      { year: "২০২৪", title: "Full-stack অ্যাপ্লিকেশন", desc: "কাস্টম ড্যাশবোর্ড ও টুলের জন্য React, Node.js, MongoDB ও Supabase।" },
      { year: "এখন", title: "AI-ফার্স্ট প্রবলেম সলভার", desc: "৪৫০+ প্রজেক্টের অভিজ্ঞতা আর AI মিলিয়ে ব্যবসার সমস্যা আরও দ্রুত ও স্মার্টভাবে সমাধান করছি।" },
    ],
  },
  testimonials: { label: "ক্লায়েন্টের মতামত", title: "ক্লায়েন্টরা যা বলেন" },
  contact: {
    label: "যোগাযোগ",
    title: "কোনো সমস্যার সমাধান দরকার?",
    sub: "সমাধান নয়, সমস্যাটা বলুন — সবচেয়ে ভালো উপায় আমি খুঁজে বের করব। সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দিই।",
    name: "আপনার নাম",
    email: "ইমেইল ঠিকানা",
    budget: "বাজেট",
    budgets: ["< $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"],
    message: "কোন সমস্যার সমাধান চান?",
    send: "মেসেজ পাঠান",
    sending: "পাঠানো হচ্ছে…",
    ok: "ধন্যবাদ! শিগগিরই যোগাযোগ করব।",
    err: "কিছু একটা সমস্যা হয়েছে — সরাসরি ইমেইল করুন।",
    or: "অথবা ইমেইল করুন",
  },
  footer: { big: "চলুন একসাথে সমাধান করি", top: "উপরে যান", rights: "সর্বস্বত্ব সংরক্ষিত।" },
  project: { back: "কাজে ফিরে যান", live: "লাইভ সাইট দেখুন", next: "পরের প্রজেক্ট", tech: "টেক স্ট্যাক", category: "ক্যাটাগরি", year: "সংক্ষেপ" },
};

export const dict = { en, bn };
