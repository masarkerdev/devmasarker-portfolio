"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "../Providers";
import SectionLabel from "../SectionLabel";
import RevealHeading from "../RevealHeading";
import type { Testimonial } from "@/lib/types";
import { pick } from "@/lib/utils";

function Card({ item }: { item: Testimonial }) {
  const { lang } = useLang();
  return (
    <figure className="spotlight flex w-[min(86vw,440px)] shrink-0 flex-col justify-between rounded-[28px] border border-line bg-surface/70 p-8">
      <div>
        <div className="mb-6 flex gap-1 text-accent-2">
          {Array.from({ length: Math.max(0, Math.min(5, item.rating || 5)) }).map((_, i) => (
            <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
            </svg>
          ))}
        </div>
        <blockquote className="text-lg leading-relaxed text-fg/85">“{pick(item, "quote", lang)}”</blockquote>
      </div>
      <figcaption className="mt-8 flex items-center gap-4">
        {item.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.avatar_url} alt={item.name} className="h-12 w-12 rounded-full object-cover" />
        ) : (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 font-display font-bold text-accent-2">
            {item.name.slice(0, 1)}
          </span>
        )}
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-sm text-muted">{item.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".tm-track", { autoAlpha: 0, y: 60, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".tm-track", start: "top 85%" } });
    },
    { scope: root }
  );

  if (!items.length) return null;
  // মার্কি মসৃণ রাখতে কমপক্ষে ৬টি কার্ড
  const base = items.length < 3 ? [...items, ...items, ...items] : items;
  const loop = [...base, ...base];

  return (
    <section ref={root} id="testimonials" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index={5}>{t.testimonials.label}</SectionLabel>
        <RevealHeading className="mb-16 text-[clamp(2.4rem,6vw,5.5rem)]">{t.testimonials.title}</RevealHeading>
      </div>
      <div className="tm-track marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee-slow gap-6 hover:[animation-play-state:paused]">
          {loop.map((it, i) => (
            <Card key={`${it.id}-${i}`} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}
