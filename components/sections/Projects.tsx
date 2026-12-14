"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import RevealHeading from "../RevealHeading";
import TransitionLink from "../TransitionLink";
import ProjectCover from "../ProjectCover";
import type { Project } from "@/lib/types";
import { num, pick } from "@/lib/utils";

export default function Projects({ projects }: { projects: Project[] }) {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ডেস্কটপ: পিন করে horizontal scroll
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".pj-pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.to(".pj-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pj-pin", start: "top top", end: () => `+=${distance()}`, scrub: true } });

        gsap.utils.toArray<HTMLElement>(".pj-card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".pj-media-inner"),
            { xPercent: -12 },
            { xPercent: 12, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }
          );
          gsap.from(card.querySelectorAll(".pj-meta > *"), {
            y: 30,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 75%" },
          });
        });
      });

      // মোবাইল/ট্যাবলেট: উপর থেকে নিচে কার্ড
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".pj-card").forEach((card) => {
          gsap.from(card, { y: 60, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%" } });
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [projects.length, lang], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="work" className="relative">
      <div className="pj-pin relative overflow-hidden lg:h-screen">
        <div ref={track} className="flex flex-col gap-10 px-5 py-28 md:px-10 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-12 lg:py-0">
          {/* intro panel */}
          <div className="flex shrink-0 flex-col justify-center lg:w-[38vw] lg:pr-10">
            <SectionLabel index={3}>{t.work.label}</SectionLabel>
            <RevealHeading className="text-[clamp(2.6rem,6vw,6rem)]">{t.work.title}</RevealHeading>
            <p className="mt-8 hidden items-center gap-3 text-sm text-muted lg:flex">
              {t.work.hint}
              <span className="inline-block animate-pulse text-accent">→→→</span>
            </p>
          </div>

          {projects.map((p, i) => (
            <TransitionLink
              key={p.id}
              href={`/projects/${p.slug}`}
              data-cursor={t.work.view}
              className="pj-card group relative block shrink-0 lg:w-[min(62vw,980px)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-line bg-surface">
                <div className="pj-media-inner absolute inset-y-0 -left-[14%] -right-[14%]">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05]">
                    <ProjectCover project={p} index={i} />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-6 top-6 font-display text-sm text-white/80">
                  {num(String(i + 1).padStart(2, "0"), lang)} / {num(String(projects.length).padStart(2, "0"), lang)}
                </span>
              </div>
              <div className="pj-meta mt-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent-2">{p.category}</p>
                  <h3 className="font-display text-3xl font-semibold transition-colors group-hover:text-accent-2 md:text-4xl">{p.title}</h3>
                  <p className="mt-2 max-w-xl text-fg/60">{pick(p, "summary", lang)}</p>
                </div>
                <div className="flex flex-wrap gap-2 md:max-w-[40%] md:justify-end">
                  {p.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TransitionLink>
          ))}
          <div className="hidden w-[10vw] shrink-0 lg:block" />
        </div>

        <div className="absolute bottom-10 left-10 right-10 hidden h-px bg-white/10 lg:block">
          <div className="pj-progress h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </section>
  );
}
