"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useApp, useLang } from "./Providers";
import Magnetic from "./Magnetic";
import TransitionLink from "./TransitionLink";
import { cn } from "@/lib/utils";

const LINKS = ["about", "services", "work", "journey", "contact"] as const;

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const { scrollTo, ready } = useApp();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // enter + hide-on-scroll
  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(nav.current, { yPercent: -120, duration: 1, ease: "expo.out", delay: 0.3 });
      const showAnim = gsap.from(nav.current, { yPercent: -120, paused: true, duration: 0.4, ease: "power2.out" }).progress(1);
      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          setScrolled(self.scroll() > 40);
          if (self.scroll() < 120) showAnim.play();
          else if (self.direction === -1) showAnim.play();
          else showAnim.reverse();
        },
      });
    },
    { dependencies: [ready] }
  );

  // mobile menu timeline
  useGSAP(
    () => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { display: "flex" })
        .fromTo(menu.current, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "expo.inOut" })
        .from(".m-link", { yPercent: 120, stagger: 0.06, duration: 0.7, ease: "expo.out" }, "-=0.45")
        .from(".m-foot", { autoAlpha: 0, y: 20, duration: 0.5 }, "-=0.4");
    },
    { scope: menu }
  );
  useEffect(() => {
    if (!menuTl.current) return;
    open ? menuTl.current.timeScale(1).play() : menuTl.current.timeScale(1.6).reverse();
  }, [open]);

  // hash on load (coming from project page)
  useEffect(() => {
    if (!isHome || !ready) return;
    const hash = window.location.hash;
    if (hash.length > 1) {
      const id = window.setTimeout(() => scrollTo(hash), 700);
      return () => window.clearTimeout(id);
    }
  }, [isHome, ready, scrollTo]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollTo(`#${id}`), open ? 500 : 0);
  };

  const LinkItem = ({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) =>
    isHome ? (
      <a href={`#${id}`} className={className} onClick={(e) => (e.preventDefault(), go(id))}>
        {children}
      </a>
    ) : (
      <TransitionLink href={`/#${id}`} className={className} onClick={() => setOpen(false)}>
        {children}
      </TransitionLink>
    );

  return (
    <>
      <header
        ref={nav}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background,border-color,backdrop-filter] duration-500",
          scrolled ? "border-b border-line bg-bg/60 backdrop-blur-xl" : "border-b border-transparent"
        )}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <TransitionLink href="/" className="font-display text-xl font-bold tracking-tight" onClick={() => isHome && scrollTo(0)}>
            masarker<span className="text-accent">.</span>
          </TransitionLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((k) => (
              <LinkItem key={k} id={k} className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-fg/80 hover:text-fg">
                <span className="block transition-transform duration-500 group-hover:-translate-y-full">{t.nav[k]}</span>
                <span className="absolute inset-x-4 top-full block text-accent-2 transition-transform duration-500 group-hover:-translate-y-full">
                  {t.nav[k]}
                </span>
              </LinkItem>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="relative flex h-9 items-center rounded-full border border-line p-1 text-xs"
              aria-label="Toggle language"
            >
              <span
                className={cn(
                  "absolute top-1 h-7 w-10 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)]",
                  lang === "bn" ? "translate-x-10" : "translate-x-0"
                )}
              />
              <span className={cn("relative z-10 w-10 text-center transition-colors", lang === "en" ? "text-white" : "text-muted")}>EN</span>
              <span className={cn("relative z-10 w-10 text-center font-bn transition-colors", lang === "bn" ? "text-white" : "text-muted")}>বাং</span>
            </button>

            <div className="hidden md:block">
              <Magnetic>
                <LinkItem id="contact" className="btn-primary !py-2.5 !px-5">
                  {t.nav.hire}
                </LinkItem>
              </Magnetic>
            </div>

            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-[80] flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line lg:hidden"
              aria-label="Menu"
            >
              <span className={cn("h-px w-5 bg-fg transition-transform duration-500", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("h-px w-5 bg-fg transition-transform duration-500", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div ref={menu} className="fixed inset-0 z-[65] hidden flex-col justify-between bg-surface px-6 pb-10 pt-28 lg:hidden">
        <nav className="flex flex-col gap-2">
          {LINKS.map((k, i) => (
            <div key={k} className="overflow-hidden">
              <LinkItem id={k} className="m-link flex items-baseline gap-4 font-display text-5xl font-bold">
                <span className="text-sm font-normal text-accent">0{i + 1}</span>
                {t.nav[k]}
              </LinkItem>
            </div>
          ))}
        </nav>
        <p className="m-foot text-sm text-muted">{t.hero.available}</p>
      </div>
    </>
  );
}
