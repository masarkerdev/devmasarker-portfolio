"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import RevealHeading from "../RevealHeading";
import Magnetic from "../Magnetic";
import { site } from "@/lib/site";
import { getBrowserSupabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "ok" | "err";

export default function Contact() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const [budget, setBudget] = useState(t.contact.budgets[1]);
  const [status, setStatus] = useState<Status>("idle");

  useGSAP(
    () => {
      gsap.from(".ct-field", { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ct-form", start: "top 80%" } });
      gsap.from(".ct-side > *", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ct-side", start: "top 85%" } });
    },
    { scope: root }
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      budget,
    };
    if (!payload.name || !payload.email || !payload.message) return;
    if (String(fd.get("website") || "")) return; // honeypot (spam bot)

    const sb = getBrowserSupabase();
    if (!sb) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry — " + payload.name)}&body=${encodeURIComponent(
        `${payload.message}\n\nBudget: ${payload.budget}\n${payload.name} <${payload.email}>`
      )}`;
      return;
    }
    setStatus("sending");
    const { error } = await sb.from("messages").insert(payload);
    if (error) {
      setStatus("err");
      return;
    }
    setStatus("ok");
    form.reset();
  }

  return (
    <section ref={root} id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[140px]" />
      <div className="container-x relative">
        <SectionLabel index={6}>{t.contact.label}</SectionLabel>
        <RevealHeading className="mb-6 max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)]">{t.contact.title}</RevealHeading>
        <p className="mb-16 max-w-xl text-lg text-fg/60">{t.contact.sub}</p>

        <div className="grid gap-16 lg:grid-cols-[1fr_340px] lg:gap-24">
          <form onSubmit={onSubmit} className="ct-form flex flex-col gap-8">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-8 md:grid-cols-2">
              <label className="ct-field block">
                <span className="sr-only">{t.contact.name}</span>
                <input name="name" required maxLength={200} placeholder={t.contact.name} className="field" />
              </label>
              <label className="ct-field block">
                <span className="sr-only">{t.contact.email}</span>
                <input name="email" type="email" required maxLength={200} placeholder={t.contact.email} className="field" />
              </label>
            </div>

            <div className="ct-field">
              <p className="mb-4 text-sm text-muted">{t.contact.budget}</p>
              <div className="flex flex-wrap gap-2">
                {t.contact.budgets.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(b)}
                    className={cn(
                      "rounded-full border px-5 py-2.5 text-sm transition-all duration-300",
                      budget === b ? "border-accent bg-accent text-white" : "border-white/15 text-fg/70 hover:border-accent-2"
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <label className="ct-field block">
              <span className="sr-only">{t.contact.message}</span>
              <textarea name="message" required rows={4} maxLength={5000} placeholder={t.contact.message} className="field resize-none" />
            </label>

            <div className="ct-field flex flex-wrap items-center gap-6">
              <Magnetic>
                <button type="submit" disabled={status === "sending"} className="btn-primary !px-10 !py-5 text-base disabled:opacity-60" data-cursor="Send">
                  {status === "sending" ? t.contact.sending : t.contact.send}
                  <span aria-hidden>→</span>
                </button>
              </Magnetic>
              {status === "ok" && <p className="text-emerald-400">{t.contact.ok}</p>}
              {status === "err" && <p className="text-rose-400">{t.contact.err}</p>}
            </div>
          </form>

          <aside className="ct-side flex flex-col gap-10">
            <div>
              <p className="mb-2 text-sm text-muted">{t.contact.or}</p>
              <a href={`mailto:${site.email}`} className="group inline-block break-all font-display text-2xl font-semibold">
                {site.email}
                <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </div>
            <ul className="flex flex-col border-t border-line">
              {site.socials.map((s) => (
                <li key={s.label} className="border-b border-line">
                  <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-5 text-lg">
                    <span className="transition-transform duration-500 group-hover:translate-x-2">{s.label}</span>
                    <span className="text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent-2">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
