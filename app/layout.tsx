import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Freelance Web Developer`, template: `%s — ${site.name}` },
  description:
    "Freelance web developer specialising in WordPress, Webflow and full-stack React / Node builds. 450+ websites delivered since 2015.",
  openGraph: {
    title: `${site.name} — Freelance Web Developer`,
    description: "WordPress · Webflow · Full-stack. 450+ websites delivered since 2015.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#07060b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="noise">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
