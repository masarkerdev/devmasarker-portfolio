"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.body.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { autoAlpha: 0 });
    let shown = false;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, textarea, select, label");
      if (!el) return;
      const text = el.dataset.cursor || "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, {
        scale: text ? 3.2 : 1.8,
        backgroundColor: text ? "rgba(139,92,246,0.95)" : "rgba(139,92,246,0.12)",
        borderColor: text ? "rgba(139,92,246,0)" : "rgba(167,139,250,0.8)",
        duration: 0.35,
      });
      gsap.to(label.current, { autoAlpha: text ? 1 : 0, duration: 0.2 });
      gsap.to(dot.current, { scale: 0, duration: 0.2 });
    };
    const out = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("a, button, [data-cursor], input, textarea, select, label");
      if (!el) return;
      const to = e.relatedTarget as HTMLElement | null;
      if (to && el.contains(to)) return;
      gsap.to(ring.current, { scale: 1, backgroundColor: "rgba(139,92,246,0)", borderColor: "rgba(167,139,250,0.5)", duration: 0.35 });
      gsap.to(label.current, { autoAlpha: 0, duration: 0.2 });
      gsap.to(dot.current, { scale: 1, duration: 0.2 });
    };
    const down = () => gsap.to(ring.current, { scale: "*=0.8", duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: "/=0.8", duration: 0.15 });
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[99] -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-accent-2/50"
      >
        <span ref={label} className="invisible text-[5px] font-semibold uppercase tracking-wider text-white opacity-0" />
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[99] -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent-2" />
    </>
  );
}
