import type { Lang } from "./types";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export function toBnDigits(v: string | number) {
  return String(v).replace(/[0-9]/g, (d) => bnDigits[Number(d)]);
}
export function num(v: string | number, lang: Lang) {
  return lang === "bn" ? toBnDigits(v) : String(v);
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function pick<T extends Record<string, unknown>>(obj: T, base: string, lang: Lang): string {
  const v = obj[`${base}_${lang}`] as string | undefined;
  return v && v.trim() ? v : ((obj[`${base}_en`] as string) ?? "");
}

export function isDesktopFine() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
