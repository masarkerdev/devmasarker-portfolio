"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/lib/site";

/** দুই সারির অসীম মার্কি — স্ক্রলের গতিতে হেলে যায় (skew) */
export default function SkillsMarquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const skewTo = gsap.quickTo(".mq-row", "skewX", { duration: 0.5, ease: "power3" });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -250)),
        onLeave: () => skewTo(0),
        onLeaveBack: () => skewTo(0),
      });
    },
    { scope: root }
  );

  const items = [...site.skills, ...site.skills];

  return (
    <div ref={root} className="marquee-mask relative overflow-hidden border-y border-line py-10" aria-label="Skills">
      <div className="mq-row">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-5xl font-bold md:text-7xl">
            <span className={i % 2 ? "text-stroke" : ""}>{s}</span>
            <span className="text-3xl text-accent">✦</span>
          </span>
        ))}
      </div>
      </div>
      <div className="mq-row mt-6">
      <div className="flex w-max animate-marquee-rev gap-6">
        {items.map((s, i) => (
          <span key={i} className="chip !px-5 !py-2 !text-sm text-muted">
            {s}
          </span>
        ))}
      </div>
      </div>
    </div>
  );
}
