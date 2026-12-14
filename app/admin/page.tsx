"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { getBrowserSupabase } from "@/lib/supabase";
import CrudPanel, { type Field } from "@/components/admin/CrudPanel";
import Messages from "@/components/admin/Messages";
import { cn } from "@/lib/utils";

const projectFields: Field[] = [
  { key: "title", label: "প্রজেক্টের নাম", type: "text", required: true, half: true },
  { key: "slug", label: "Slug (URL)", type: "text", half: true, hint: "খালি রাখলে নাম থেকে তৈরি হবে" },
  { key: "category", label: "ক্যাটাগরি", type: "text", half: true, hint: "যেমন: WordPress · E-commerce" },
  { key: "live_url", label: "লাইভ লিংক", type: "url", half: true },
  { key: "tech", label: "টেক স্ট্যাক", type: "tags", hint: "কমা দিয়ে আলাদা করুন" },
  { key: "summary_en", label: "সংক্ষিপ্ত বিবরণ (English)", type: "textarea", required: true, half: true },
  { key: "summary_bn", label: "সংক্ষিপ্ত বিবরণ (বাংলা)", type: "textarea", half: true },
  { key: "body_en", label: "বিস্তারিত / কেস স্টাডি (English)", type: "textarea", half: true, hint: "প্যারাগ্রাফের মাঝে একটা ফাঁকা লাইন" },
  { key: "body_bn", label: "বিস্তারিত / কেস স্টাডি (বাংলা)", type: "textarea", half: true },
  { key: "cover_url", label: "কভার ছবি", type: "image", hint: "16:10 অনুপাত ভালো" },
  { key: "gallery", label: "স্ক্রিনশট গ্যালারি", type: "images" },
  { key: "sort_order", label: "ক্রম (ছোট সংখ্যা আগে)", type: "number", half: true },
  { key: "featured", label: "হোমপেইজে প্রথম দিকে দেখান (Featured)", type: "checkbox", half: true },
];

const testimonialFields: Field[] = [
  { key: "name", label: "ক্লায়েন্টের নাম", type: "text", required: true, half: true },
  { key: "role", label: "পদবি / কোম্পানি", type: "text", half: true },
  { key: "quote_en", label: "মতামত (English)", type: "textarea", required: true, half: true },
  { key: "quote_bn", label: "মতামত (বাংলা)", type: "textarea", half: true },
  { key: "rating", label: "রেটিং (১-৫)", type: "number", half: true },
  { key: "sort_order", label: "ক্রম", type: "number", half: true },
  { key: "avatar_url", label: "ছবি", type: "image" },
];

type Tab = "projects" | "testimonials" | "messages";

export default function AdminPage() {
  const sb = getBrowserSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<Tab>("projects");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!sb) {
      setChecking(false);
      return;
    }
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  if (!sb)
    return (
      <Shell>
        <div className="mx-auto max-w-lg rounded-3xl border border-line bg-surface p-8">
          <h1 className="mb-4 font-display text-2xl font-bold">Supabase কনফিগার করা নেই</h1>
          <p className="text-muted">
            <code className="text-accent-2">.env.local</code> ফাইলে <code>NEXT_PUBLIC_SUPABASE_URL</code> ও <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> দিন, তারপর সার্ভার
            রিস্টার্ট করুন। বিস্তারিত README-তে আছে।
          </p>
        </div>
      </Shell>
    );

  if (checking) return <Shell><p className="text-center text-muted">লোড হচ্ছে…</p></Shell>;

  if (!session)
    return (
      <Shell>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setErr(null);
            const { error } = await sb.auth.signInWithPassword({ email, password });
            setBusy(false);
            if (error) setErr(error.message);
          }}
          className="mx-auto flex max-w-sm flex-col gap-4 rounded-3xl border border-line bg-surface p-8"
        >
          <h1 className="mb-2 font-display text-3xl font-bold">
            Admin<span className="text-accent">.</span>
          </h1>
          <input type="email" required placeholder="ইমেইল" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl border border-white/10 bg-bg px-4 py-3 outline-none focus:border-accent" />
          <input type="password" required placeholder="পাসওয়ার্ড" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl border border-white/10 bg-bg px-4 py-3 outline-none focus:border-accent" />
          {err && <p className="text-sm text-rose-400">{err}</p>}
          <button disabled={busy} className="btn-primary justify-center disabled:opacity-50">
            {busy ? "লগইন হচ্ছে…" : "লগইন"}
          </button>
        </form>
      </Shell>
    );

  const tabs: { id: Tab; label: string }[] = [
    { id: "projects", label: "প্রজেক্ট" },
    { id: "testimonials", label: "ক্লায়েন্টের মতামত" },
    { id: "messages", label: "মেসেজ" },
  ];

  return (
    <Shell>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 rounded-full border border-line p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn("rounded-full px-5 py-2 text-sm transition-colors", tab === t.id ? "bg-accent text-white" : "text-muted hover:text-fg")}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm text-muted">
          <span className="hidden md:inline">{session.user.email}</span>
          <button onClick={() => sb.auth.signOut()} className="rounded-full border border-line px-4 py-2 hover:border-accent hover:text-fg">
            লগআউট
          </button>
        </div>
      </div>

      {tab === "projects" && (
        <CrudPanel
          key="projects"
          sb={sb}
          table="projects"
          fields={projectFields}
          titleKey="title"
          subtitleKey="category"
          folder="projects"
          emptyRow={{ title: "", slug: "", category: "", tech: [], summary_en: "", summary_bn: "", body_en: "", body_bn: "", cover_url: "", gallery: [], live_url: "", featured: true }}
        />
      )}
      {tab === "testimonials" && (
        <CrudPanel
          key="testimonials"
          sb={sb}
          table="testimonials"
          fields={testimonialFields}
          titleKey="name"
          subtitleKey="role"
          folder="testimonials"
          emptyRow={{ name: "", role: "", quote_en: "", quote_bn: "", avatar_url: "", rating: 5 }}
        />
      )}
      {tab === "messages" && <Messages sb={sb} />}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/" className="font-display text-lg font-bold">
            masarker<span className="text-accent">.</span> <span className="text-sm font-normal text-muted">/ admin</span>
          </Link>
          <Link href="/" target="_blank" className="text-sm text-muted hover:text-accent-2">
            সাইট দেখুন ↗
          </Link>
        </div>
      </header>
      <main className="container-x py-12">{children}</main>
    </div>
  );
}
