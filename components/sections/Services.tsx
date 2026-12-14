"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import RevealHeading from "../RevealHeading";
import { num } from "@/lib/utils";

const icons = [
  // WordPress-ish
  <path key="a" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8 10c0-1.2.3-2.3.7-3.3l3.9 10.6A8 8 0 0 1 4 12Zm8 8c-.8 0-1.6-.1-2.3-.3l2.4-7 2.5 6.8A8 8 0 0 1 12 20Zm1.1-11.8 2.9 8.6.8-2.7c.3-1.1.6-1.9.6-2.6 0-1-.4-1.7-.7-2.2-.4-.7-.8-1.2-.8-1.8 0-.7.5-1.3 1.2-1.3h.1A8 8 0 0 0 4.6 7.9h.5l2.1-.1c.3 0 .3.4 0 .5l-.8.1 2.8 8.4 1.7-5-1.2-3.4-.8-.1c-.3 0-.3-.5 0-.5l2.1.1h.5Zm5.6-.2c.4.8.6 1.7.6 2.7 0 1.1-.2 2.1-.7 3.3l-2.5 7.2a8 8 0 0 0 2.6-13.2Z" />,
  <path key="b" d="M4 6h6l4 6-4 6H4l4-6-4-6Zm10 0h6l-4 6 4 6h-6l-4-6 4-6Z" />,
  <path key="c" d="M8 7 3 12l5 5m8-10 5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  <path key="d" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
];

export default function Services() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".svc-card", {
        y: 80,
        autoAlpha: 0,
        rotateX: -15,
        transformOrigin: "top",
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".svc-grid", start: "top 80%" },
      });

      // spotlight + tilt (desktop)
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card");
      const handlers = cards.map((card) => {
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          gsap.to(card, { rotateY: (x / r.width - 0.5) * 8, rotateX: -(y / r.height - 0.5) * 8, duration: 0.6, ease: "power3.out", transformPerspective: 900 });
        };
        const leave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        return () => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        };
      });
      return () => handlers.forEach((h) => h());
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index={2}>{t.services.label}</SectionLabel>
        <RevealHeading className="mb-16 max-w-3xl text-[clamp(2.4rem,6vw,5.5rem)]">{t.services.title}</RevealHeading>

        <div className="svc-grid grid gap-5 md:grid-cols-2" style={{ perspective: 1200 }}>
          {t.services.items.map((s, i) => (
            <article
              key={s.title}
              className="svc-card spotlight group relative overflow-hidden rounded-[28px] border border-line bg-surface/60 p-8 md:p-10"
            >
              <div className="mb-16 flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-bg text-accent-2 transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                    {icons[i % icons.length]}
                  </svg>
                </span>
                <span className="font-display text-sm text-muted">{num(String(i + 1).padStart(2, "0"), lang)}</span>
              </div>
              <h3 className="mb-4 font-display text-2xl font-semibold md:text-3xl">{s.title}</h3>
              <p className="mb-8 max-w-md text-fg/60">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/20" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
