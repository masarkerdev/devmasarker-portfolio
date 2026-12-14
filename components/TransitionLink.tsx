"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** অন্য পেইজে যাওয়ার আগে বেগুনি overlay দিয়ে স্ক্রিন ঢেকে দেয় */
export default function TransitionLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const targetPath = href.split("#")[0] || "/";
        if (targetPath === pathname) return;
        e.preventDefault();
        router.prefetch(href);
        gsap
          .timeline()
          .set("#page-overlay", { transformOrigin: "bottom" })
          .to("#page-overlay", { scaleY: 1, duration: 0.7, ease: "expo.inOut" })
          .add(() => router.push(href));
      }}
    >
      {children}
    </Link>
  );
}
