"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp, useLang } from "./Providers";
import Magnetic from "./Magnetic";
import { site } from "@/lib/site";
import { num } from "@/lib/utils";

export default function Footer() {
  const { t, lang } = useLang();
  const { scrollTo } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".ft-letter", {
        yPercent: 100,
        stagger: 0.04,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ft-big", start: "top 95%" },
      });
    },
    { scope: root }
  );

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="font-display text-3xl font-semibold md:text-5xl">{t.footer.big}</p>
          <Magnetic>
            <button onClick={() => scrollTo(0)} className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/15 text-xs text-muted transition-colors hover:border-accent hover:text-accent-2">
              <span className="text-xl">↑</span>
              {t.footer.top}
            </button>
          </Magnetic>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-line py-6 text-sm text-muted md:flex-row">
          <p>
            © {num(new Date().getFullYear(), lang)} {site.name}. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent-2">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="ft-big pointer-events-none select-none overflow-hidden px-3 text-center font-display font-bold leading-[0.8] tracking-tighter">
        <span className="inline-flex text-[clamp(5rem,22vw,22rem)] opacity-90">
          {"masarker".split("").map((c, i) => (
            <span key={i} className="ft-letter text-gradient inline-block">
              {c}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
