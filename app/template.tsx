"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/components/Providers";

/** প্রতিটি রুটে ঢোকার সময় page-transition overlay সরিয়ে দেয় */
export default function Template({ children }: { children: React.ReactNode }) {
  const { lenis } = useApp();

  useEffect(() => {
    const hasHash = typeof window !== "undefined" && window.location.hash.length > 1;
    if (!hasHash) {
      lenis.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
    const el = document.getElementById("page-overlay");
    if (el && Number(gsap.getProperty(el, "scaleY")) > 0) {
      gsap
        .timeline()
        .set(el, { transformOrigin: "top" })
        .to(el, { scaleY: 0, duration: 0.8, ease: "expo.inOut", delay: 0.15 });
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(id);
  }, [lenis]);

  return <>{children}</>;
}
