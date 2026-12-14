"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Magnetic from "./Magnetic";
import TransitionLink from "./TransitionLink";
import ProjectCover from "./ProjectCover";
import { useApp, useLang } from "./Providers";
import type { Project } from "@/lib/types";
import { cn, pick } from "@/lib/utils";

export default function ProjectView({ project, next, index }: { project: Project; next: Project; index: number }) {
  const { t, lang } = useLang();
  const { ready } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const bn = lang === "bn";
  const body = pick(project, "body", lang)
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  useGSAP(
    () => {
      if (!ready) return;
      const title = root.current!.querySelector(".pv-title");
      const split = SplitText.create(title, { type: "words,chars", mask: "chars" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.35 });
      tl.from(split.chars, { yPercent: 120, stagger: 0.025, duration: 1.3 })
        .from(".pv-fade", { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1 }, "-=1")
        .fromTo(".pv-cover", { clipPath: "inset(20% 10% 20% 10% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "expo.inOut" }, "-=0.9");

      gsap.fromTo(".pv-cover-inner", { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1, ease: "none", scrollTrigger: { trigger: ".pv-cover", start: "top bottom", end: "bottom top", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".pv-reveal").forEach((el) =>
        gsap.from(el, { y: 50, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );
      gsap.utils.toArray<HTMLElement>(".pv-shot").forEach((el) =>
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0% round 24px)" },
          { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%" } }
        )
      );
      return () => split.revert();
    },
    { scope: root, dependencies: [ready, lang], revertOnUpdate: true }
  );

  return (
    <div ref={root}>
      <Navbar />
      <main className="pt-36">
        <div className="container-x">
          <TransitionLink href="/#work" className="pv-fade mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-accent-2">
            ← {t.project.back}
          </TransitionLink>
          <p className="pv-fade mb-4 text-xs uppercase tracking-[0.25em] text-accent-2">{project.category}</p>
          <h1 className="pv-title max-w-5xl font-display text-[clamp(2.8rem,9vw,8.5rem)] font-bold leading-[0.95] tracking-tight">{project.title}</h1>

          <div className="mt-12 grid gap-8 border-y border-line py-8 md:grid-cols-3">
            <div className="pv-fade">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">{t.project.category}</p>
              <p>{project.category}</p>
            </div>
            <div className="pv-fade">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">{t.project.tech}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((x) => (
                  <span key={x} className="chip">
                    {x}
                  </span>
                ))}
              </div>
            </div>
            <div className="pv-fade md:text-right">
              {project.live_url && project.live_url !== "#" && (
                <Magnetic>
                  <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-primary" data-cursor="Open">
                    {t.project.live} ↗
                  </a>
                </Magnetic>
              )}
            </div>
          </div>
        </div>

        <div className="container-x mt-16">
          <div className="pv-cover relative aspect-[16/9] overflow-hidden rounded-[28px] border border-line">
            <div className="pv-cover-inner absolute inset-0">
              <ProjectCover project={project} index={index} />
            </div>
          </div>
        </div>

        <div className="container-x grid gap-12 py-28 lg:grid-cols-[300px_1fr]">
          <p className="pv-reveal eyebrow self-start">{t.project.year}</p>
          <div className="flex flex-col gap-8">
            <p className={cn("pv-reveal font-display text-fg", bn ? "text-2xl leading-[1.6] md:text-3xl" : "text-2xl leading-snug md:text-4xl")}>
              {pick(project, "summary", lang)}
            </p>
            {body.map((para, i) => (
              <p key={i} className="pv-reveal max-w-3xl text-lg leading-relaxed text-fg/65">
                {para}
              </p>
            ))}
          </div>
        </div>

        {project.gallery?.length > 0 && (
          <div className="container-x grid gap-6 pb-28 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <div key={src + i} className={cn("pv-shot overflow-hidden rounded-3xl border border-line", i % 3 === 0 && "md:col-span-2")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${project.title} screenshot ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        )}

        {next && next.slug !== project.slug && (
          <TransitionLink href={`/projects/${next.slug}`} data-cursor={t.work.view} className="group block border-t border-line">
            <div className="container-x flex flex-col gap-4 py-24 md:py-32">
              <span className="eyebrow">{t.project.next} →</span>
              <span className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-none tracking-tight transition-colors duration-500 group-hover:text-accent-2">
                {next.title}
              </span>
            </div>
          </TransitionLink>
        )}
      </main>
      <Footer />
    </div>
  );
}
