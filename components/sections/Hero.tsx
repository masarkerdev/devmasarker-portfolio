"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useApp, useLang } from "../Providers";
import Magnetic from "../Magnetic";
import { cn } from "@/lib/utils";

const ThreeBackground = dynamic(() => import("../ThreeBackground"), { ssr: false });

export default function Hero() {
  const { t, lang } = useLang();
  const { ready, scrollTo } = useApp();
  const root = useRef<HTMLElement>(null);
  const bn = lang === "bn";

  useGSAP(
    () => {
      if (!ready) {
        gsap.set(".hero-content", { autoAlpha: 0 });
        return;
      }
      gsap.set(".hero-content", { autoAlpha: 1 });
      const splits = gsap.utils
        .toArray<HTMLElement>(".hero-line")
        .map((el) => SplitText.create(el, { type: bn ? "words" : "words,chars", mask: bn ? "words" : "chars" }));
      const targets = splits.flatMap((s) => (bn ? s.words : s.chars));

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(targets, { yPercent: 120, rotate: bn ? 0 : 8, duration: 1.4, stagger: bn ? 0.08 : 0.022 })
        .from(".hero-fade", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, "-=1")
        .from(".hero-orb", { scale: 0.4, autoAlpha: 0, duration: 2, stagger: 0.2 }, 0);

      // scroll parallax
      gsap.to(".hero-content", {
        yPercent: -25,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-scroll-dot", { y: 18, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });

      return () => splits.forEach((s) => s.revert());
    },
    { scope: root, dependencies: [ready, lang], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* gradient orbs — মোবাইলেও দেখা যায় */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-orb absolute -right-40 top-10 h-[520px] w-[520px] animate-float rounded-full bg-accent/25 blur-[120px] lg:opacity-60" />
        <div className="hero-orb absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-fuchsia-600/15 blur-[120px]" />
      </div>
      <ThreeBackground />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,#07060b)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at 30% 50%, #000 20%, transparent 70%)",
        }}
      />

      <div className="hero-content container-x relative z-10 pb-24 pt-32">
        <p className="hero-fade eyebrow mb-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {t.hero.available}
        </p>

        <h1
          key={lang}
          className={cn(
            "max-w-[14ch] font-display font-bold tracking-tight",
            bn ? "text-[clamp(2.6rem,7.5vw,7rem)] leading-[1.25]" : "text-[clamp(3rem,9.5vw,9rem)] leading-[0.95]"
          )}
        >
          <span className="hero-line block">{t.hero.line1}</span>
          <span className="hero-line block text-accent-2">{t.hero.line2}</span>
          <span className="hero-line block text-stroke">{t.hero.line3}</span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="hero-fade mb-3 text-xs uppercase tracking-[0.2em] text-accent-2">{t.hero.eyebrow}</p>
            <p className="hero-fade text-lg text-fg/70">{t.hero.sub}</p>
          </div>
          <div className="hero-fade flex flex-wrap gap-3">
            <Magnetic>
              <button onClick={() => scrollTo("#work")} className="btn-primary" data-cursor="Go">
                {t.hero.cta1}
                <span aria-hidden>↘</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => scrollTo("#contact")} className="btn-ghost">
                {t.hero.cta2}
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo("#about")}
        className="hero-fade absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted"
      >
        {t.hero.scroll}
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <span className="hero-scroll-dot h-1.5 w-1.5 rounded-full bg-accent-2" />
        </span>
      </button>
    </section>
  );
}
