"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { num } from "@/lib/utils";
import { useLang } from "./Providers";

export default function SectionLabel({ index, children }: { index: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  useGSAP(
    () => {
      gsap.from(ref.current!.children, {
        autoAlpha: 0,
        x: -20,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%" },
      });
      gsap.from(".sl-line", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 90%" } });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className="eyebrow mb-8">
      <span className="text-accent">({num(String(index).padStart(2, "0"), lang)})</span>
      <span className="sl-line block h-px w-10 bg-white/20" />
      <span>{children}</span>
    </div>
  );
}
