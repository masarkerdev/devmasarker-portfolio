import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-[clamp(6rem,20vw,14rem)] font-bold leading-none text-gradient">404</p>
      <p className="text-muted">This page wandered off.</p>
      <Link href="/" className="btn-primary">
        Back home
      </Link>
    </main>
  );
}
