"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useLang } from "./Providers";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("preloaded") === "1";
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      doneRef.current();
      return;
    }
    window.scrollTo(0, 0);
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".pl-word", { yPercent: 100, duration: 0.8, stagger: 0.06, ease: "expo.out" })
        .to(
          counter,
          {
            v: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (numRef.current) numRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
              if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
            },
          },
          0.2
        )
        .to(".pl-word, .pl-num", { yPercent: -110, duration: 0.6, stagger: 0.04, ease: "power3.in" })
        .add(() => doneRef.current())
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=0.1")
        .add(() => {
          try {
            sessionStorage.setItem("preloaded", "1");
          } catch {}
          setShow(false);
        });
    }, root);
    return () => ctx.revert();
  }, []);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 md:p-10"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted">
        <span className="overflow-hidden">
          <span className="pl-word inline-block">masarker.</span>
        </span>
        <span className="overflow-hidden">
          <span className="pl-word inline-block">{t.preloader}</span>
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-none">
          {["Design.", "Code.", "Motion."].map((w) => (
            <div key={w} className="overflow-hidden">
              <span className="pl-word inline-block">{w}</span>
            </div>
          ))}
        </div>
        <div className="overflow-hidden font-display text-[clamp(3rem,12vw,10rem)] font-bold leading-none text-accent">
          <span ref={numRef} className="pl-num inline-block tabular-nums">
            000
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/5">
        <div ref={barRef} className="h-full w-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}
