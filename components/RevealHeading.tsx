"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useLang } from "./Providers";
import { cn } from "@/lib/utils";

/**
 * স্ক্রল করলে লেখা অক্ষর ধরে ধরে (ইংরেজি) বা শব্দ ধরে (বাংলা) উঠে আসে।
 * বাংলায় যুক্তাক্ষর ভাঙা এড়াতে words ব্যবহার করা হয়।
 */
export default function RevealHeading({
  children,
  as: Tag = "h2",
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { lang } = useLang();

  useGSAP(
    () => {
      const bn = lang === "bn";
      const split = SplitText.create(ref.current, { type: bn ? "words" : "words,chars", mask: bn ? "words" : "chars" });
      gsap.from(bn ? split.words : split.chars, {
        yPercent: 115,
        rotate: bn ? 0 : 6,
        duration: 1.1,
        stagger: bn ? 0.06 : 0.018,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
      return () => split.revert();
    },
    { dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <Tag
      key={lang /* ভাষা বদলালে নতুন করে mount — SplitText-এর DOM-এর সাথে React-এর সংঘাত এড়ায় */}
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={cn("font-display font-bold tracking-tight", lang === "bn" ? "leading-[1.3]" : "leading-[1.02]", className)}
    >
      {children}
    </Tag>
  );
}
