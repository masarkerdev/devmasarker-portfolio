"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import RevealHeading from "../RevealHeading";

export default function Journey() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".tl-progress",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-list", start: "top 65%", end: "bottom 65%", scrub: true } }
      );
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 75%" } });
        tl.from(item.querySelector(".tl-dot"), { scale: 0, duration: 0.6, ease: "back.out(3)" })
          .from(item.querySelector(".tl-year"), { xPercent: -30, autoAlpha: 0, duration: 0.9, ease: "expo.out" }, "<")
          .from(item.querySelectorAll(".tl-body > *"), { y: 25, autoAlpha: 0, stagger: 0.08, duration: 0.8, ease: "power3.out" }, "<0.1");
        ScrollTrigger_toggleActive(item);
      });

      function ScrollTrigger_toggleActive(item: HTMLElement) {
        gsap.to(item.querySelector(".tl-dot"), {
          backgroundColor: "#8b5cf6",
          boxShadow: "0 0 0 6px rgba(139,92,246,.2)",
          scrollTrigger: { trigger: item, start: "top 65%", end: "top 65%", toggleActions: "play none none reverse" },
          duration: 0.3,
        });
      }
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="journey" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index={4}>{t.journey.label}</SectionLabel>
        <RevealHeading className="mb-20 text-[clamp(2.4rem,6vw,5.5rem)]">{t.journey.title}</RevealHeading>

        <div className="tl-list relative">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-1/2">
            <div className="tl-progress h-full w-full origin-top bg-gradient-to-b from-accent-2 to-accent" />
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {t.journey.items.map((it, i) => (
              <div key={it.year + i} className="tl-item relative grid gap-4 pl-10 md:grid-cols-2 md:gap-20 md:pl-0">
                <span className="tl-dot absolute left-0 top-3 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg md:left-1/2 md:-ml-[7px]" />
                <div className={i % 2 ? "md:order-2" : "md:text-right"}>
                  <span className="tl-year inline-block font-display text-5xl font-bold text-stroke md:text-7xl">{it.year}</span>
                </div>
                <div className={`tl-body ${i % 2 ? "md:order-1 md:text-right" : ""}`}>
                  <h3 className="mb-3 font-display text-2xl font-semibold md:text-3xl">{it.title}</h3>
                  <p className="max-w-md text-fg/60 md:inline-block">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
