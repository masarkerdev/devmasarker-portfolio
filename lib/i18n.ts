// ─────────────────────────────────────────────────────────────
//  সাইটের সব লেখা (ইংরেজি + বাংলা)। এখানে বদলালেই সাইটে বদলাবে।
// ─────────────────────────────────────────────────────────────
const en = {
  nav: { about: "About", services: "Services", work: "Work", journey: "Journey", contact: "Contact", hire: "Hire me" },
  preloader: "Crafting the experience",
  hero: {
    eyebrow: "Freelance Web Developer — WordPress · Webflow · Full-stack",
    line1: "I build websites",
    line2: "that perform",
    line3: "& impress.",
    sub: "Fast, conversion-focused websites for businesses worldwide — crafted with care since 2015.",
    cta1: "See my work",
    cta2: "Let's talk",
    scroll: "Scroll",
    available: "Available for new projects",
  },
  about: {
    label: "About me",
    text: "I'm Mahfuj Ahmed Sarker — a web developer who has shipped 450+ websites for businesses around the world. I blend design sense with solid engineering: pixel-perfect WordPress & Elementor builds, scalable Webflow CMS sites and custom React / Node applications that are fast, accessible and easy to manage.",
    resume: "Download résumé",
  },
  stats: [
    { value: 450, suffix: "+", label: "Websites delivered" },
    { value: 11, suffix: "+", label: "Years of experience" },
    { value: 14, suffix: "", label: "Technologies in my toolkit" },
  ],
  services: {
    label: "Services",
    title: "What I can do for you",
    items: [
      {
        title: "WordPress & WooCommerce",
        desc: "Custom themes, Elementor builds and online stores that are fast, secure and easy to update.",
        tags: ["WordPress", "Elementor", "WooCommerce"],
      },
      {
        title: "Webflow Development",
        desc: "Pixel-perfect Webflow sites with scalable CMS structure and smooth interactions.",
        tags: ["Webflow", "CMS", "Interactions"],
      },
      {
        title: "Full-stack Web Apps",
        desc: "Dashboards and custom web apps built with React, Node.js, MongoDB and Supabase.",
        tags: ["React", "Node.js", "Supabase"],
      },
      {
        title: "Speed, SEO & Care",
        desc: "Core Web Vitals tuning, technical SEO and reliable ongoing maintenance.",
        tags: ["Performance", "SEO", "Maintenance"],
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
      { year: "Now", title: "450+ websites and counting", desc: "Helping brands launch fast, beautiful and conversion-ready websites." },
    ],
  },
  testimonials: { label: "Testimonials", title: "Kind words from clients" },
  contact: {
    label: "Contact",
    title: "Have a project in mind?",
    sub: "Tell me about it — I usually reply within 24 hours.",
    name: "Your name",
    email: "Email address",
    budget: "Budget",
    budgets: ["< $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"],
    message: "Tell me about your project",
    send: "Send message",
    sending: "Sending…",
    ok: "Thank you! I'll get back to you soon.",
    err: "Something went wrong — please email me directly.",
    or: "Or email me at",
  },
  footer: { big: "Let's build something great", top: "Back to top", rights: "All rights reserved." },
  project: { back: "Back to work", live: "Visit live site", next: "Next project", tech: "Tech stack", category: "Category", year: "Overview" },
};

export type Dict = typeof en;

const bn: Dict = {
  nav: { about: "আমার কথা", services: "সার্ভিস", work: "কাজ", journey: "যাত্রা", contact: "যোগাযোগ", hire: "হায়ার করুন" },
  preloader: "অভিজ্ঞতা সাজানো হচ্ছে",
  hero: {
    eyebrow: "ফ্রিল্যান্স ওয়েব ডেভেলপার — WordPress · Webflow · Full-stack",
    line1: "আমি এমন ওয়েবসাইট বানাই",
    line2: "যা কাজ করে",
    line3: "এবং মুগ্ধ করে।",
    sub: "বিশ্বজুড়ে ব্যবসার জন্য দ্রুত, কনভার্শন-কেন্দ্রিক ওয়েবসাইট — ২০১৫ থেকে যত্ন নিয়ে বানাচ্ছি।",
    cta1: "আমার কাজ দেখুন",
    cta2: "কথা বলি",
    scroll: "স্ক্রল",
    available: "নতুন প্রজেক্টের জন্য প্রস্তুত",
  },
  about: {
    label: "আমার কথা",
    text: "আমি মাহফুজ আহমেদ সরকার — একজন ওয়েব ডেভেলপার, বিশ্বের বিভিন্ন দেশের ব্যবসার জন্য ৪৫০+ ওয়েবসাইট তৈরি করেছি। ডিজাইন-বোধ আর মজবুত ইঞ্জিনিয়ারিং মিলিয়ে কাজ করি: নিখুঁত WordPress ও Elementor বিল্ড, স্কেলেবল Webflow CMS সাইট এবং কাস্টম React / Node অ্যাপ্লিকেশন — যা দ্রুত, সহজলভ্য ও সহজে পরিচালনাযোগ্য।",
    resume: "রেজিউমে ডাউনলোড",
  },
  stats: [
    { value: 450, suffix: "+", label: "ওয়েবসাইট ডেলিভারি" },
    { value: 11, suffix: "+", label: "বছরের অভিজ্ঞতা" },
    { value: 14, suffix: "", label: "টেকনোলজিতে দক্ষতা" },
  ],
  services: {
    label: "সার্ভিস",
    title: "আমি আপনার জন্য যা করতে পারি",
    items: [
      {
        title: "WordPress ও WooCommerce",
        desc: "কাস্টম থিম, Elementor বিল্ড এবং অনলাইন স্টোর — দ্রুত, নিরাপদ ও সহজে আপডেটযোগ্য।",
        tags: ["WordPress", "Elementor", "WooCommerce"],
      },
      {
        title: "Webflow ডেভেলপমেন্ট",
        desc: "স্কেলেবল CMS কাঠামো ও স্মুথ ইন্টারঅ্যাকশনসহ নিখুঁত Webflow সাইট।",
        tags: ["Webflow", "CMS", "Interactions"],
      },
      {
        title: "Full-stack ওয়েব অ্যাপ",
        desc: "React, Node.js, MongoDB ও Supabase দিয়ে ড্যাশবোর্ড ও কাস্টম ওয়েব অ্যাপ।",
        tags: ["React", "Node.js", "Supabase"],
      },
      {
        title: "স্পিড, SEO ও রক্ষণাবেক্ষণ",
        desc: "Core Web Vitals অপটিমাইজেশন, টেকনিক্যাল SEO এবং নির্ভরযোগ্য মেইনটেন্যান্স।",
        tags: ["Performance", "SEO", "Maintenance"],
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
      { year: "এখন", title: "৪৫০+ ওয়েবসাইট, যাত্রা চলছে", desc: "ব্র্যান্ডকে দ্রুত, সুন্দর ও কনভার্শন-রেডি ওয়েবসাইট দিতে সাহায্য করছি।" },
    ],
  },
  testimonials: { label: "ক্লায়েন্টের মতামত", title: "ক্লায়েন্টরা যা বলেন" },
  contact: {
    label: "যোগাযোগ",
    title: "মাথায় কোনো প্রজেক্ট আছে?",
    sub: "বিস্তারিত জানান — সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দিই।",
    name: "আপনার নাম",
    email: "ইমেইল ঠিকানা",
    budget: "বাজেট",
    budgets: ["< $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"],
    message: "প্রজেক্ট সম্পর্কে লিখুন",
    send: "মেসেজ পাঠান",
    sending: "পাঠানো হচ্ছে…",
    ok: "ধন্যবাদ! শিগগিরই যোগাযোগ করব।",
    err: "কিছু একটা সমস্যা হয়েছে — সরাসরি ইমেইল করুন।",
    or: "অথবা ইমেইল করুন",
  },
  footer: { big: "চলুন দারুণ কিছু বানাই", top: "উপরে যান", rights: "সর্বস্বত্ব সংরক্ষিত।" },
  project: { back: "কাজে ফিরে যান", live: "লাইভ সাইট দেখুন", next: "পরের প্রজেক্ট", tech: "টেক স্ট্যাক", category: "ক্যাটাগরি", year: "সংক্ষেপ" },
};

export const dict = { en, bn };
