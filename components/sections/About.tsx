"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import Magnetic from "../Magnetic";
import { site } from "@/lib/site";
import { cn, num } from "@/lib/utils";

export default function About() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const [imgOk, setImgOk] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgOk(false);
  }, []);

  useGSAP(
    () => {
      // শব্দ ধরে ধরে আলো জ্বলে ওঠা (scrub)
      const split = SplitText.create(root.current!.querySelector(".about-text"), { type: "words" });
      gsap.from(split.words, {
        opacity: 0.12,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: split.elements[0], start: "top 80%", end: "bottom 50%", scrub: true },
      });

      // ছবির clip-path reveal
      gsap.fromTo(
        ".about-photo",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".about-photo", start: "top 80%" } }
      );
      gsap.fromTo(
        ".about-photo-inner",
        { scale: 1.35 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true } }
      );

      // counters
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = num(Math.round(obj.v), lang)),
        });
      });
      gsap.from(".stat", { y: 40, autoAlpha: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } });

      return () => split.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="about" className="relative py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_380px] lg:gap-24">
        <div>
          <SectionLabel index={1}>{t.about.label}</SectionLabel>
          <p
            key={lang}
            className={cn("about-text font-display font-medium text-fg", lang === "bn" ? "text-[clamp(1.4rem,2.8vw,2.4rem)] leading-[1.6]" : "text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.25]")}
          >
            {t.about.text}
          </p>
          <div className="mt-12">
            <Magnetic>
              <a href={site.resume} target="_blank" rel="noreferrer" className="btn-ghost">
                {t.about.resume} <span aria-hidden>↓</span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="about-photo relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-surface">
          <div className="about-photo-inner absolute inset-0">
            {imgOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img ref={imgRef} src={site.photo} alt={site.name} className="h-full w-full object-cover" onError={() => setImgOk(false)} />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#8b5cf6,#2e1065_60%,#07060b)]">
                <span className="font-display text-8xl font-bold text-white/90">MS</span>
              </div>
            )}
          </div>
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm backdrop-blur-md">
            <p className="font-medium">{site.name}</p>
            <p className="text-xs text-muted">{site.location}</p>
          </div>
        </div>
      </div>

      <div className="stats container-x mt-24 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
        {t.stats.map((s) => (
          <div key={s.label} className="stat bg-bg p-8 md:p-10">
            <div className="font-display text-6xl font-bold md:text-7xl">
              <span className="stat-num" data-value={s.value}>
                {num(0, lang)}
              </span>
              <span className="text-accent">{s.suffix}</span>
            </div>
            <p className="mt-3 text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
