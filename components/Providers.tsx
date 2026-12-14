"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { dict, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import Preloader from "./Preloader";
import Cursor from "./Cursor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

type LangCtxT = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangCtx = createContext<LangCtxT>({ lang: "en", setLang: () => {}, t: dict.en });
export const useLang = () => useContext(LangCtx);

type AppCtxT = { ready: boolean; lenis: MutableRefObject<Lenis | null>; scrollTo: (target: string | number) => void };
const AppCtx = createContext<AppCtxT>({ ready: false, lenis: { current: null }, scrollTo: () => {} });
export const useApp = () => useContext(AppCtx);

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isAdmin = pathname.startsWith("/admin");

  // ── language ──
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "bn") setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  // ── preloader / ready ──
  const [ready, setReady] = useState(isAdmin);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  // ── Lenis smooth scroll ──
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    if (isAdmin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.current = l;
    if (!readyRef.current) l.stop();
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, [isAdmin]);

  useEffect(() => {
    if (ready) lenis.current?.start();
    else lenis.current?.stop();
  }, [ready]);

  const scrollTo = useCallback((target: string | number) => {
    if (lenis.current) {
      lenis.current.scrollTo(target as string, { offset: 0, duration: 1.6 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const langValue = useMemo(() => ({ lang, setLang, t: dict[lang] }), [lang, setLang]);
  const appValue = useMemo(() => ({ ready, lenis, scrollTo }), [ready, scrollTo]);

  return (
    <LangCtx.Provider value={langValue}>
      <AppCtx.Provider value={appValue}>
        {!isAdmin && <Preloader onDone={() => setReady(true)} />}
        {!isAdmin && <Cursor />}
        <div
          id="page-overlay"
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[95] bg-accent"
          style={{ transform: "scaleY(0)", transformOrigin: "bottom" }}
        >
          <div className="flex h-full items-center justify-center font-display text-4xl font-bold text-white">
            masarker<span className="text-bg">.</span>
          </div>
        </div>
        {children}
      </AppCtx.Provider>
    </LangCtx.Provider>
  );
}
