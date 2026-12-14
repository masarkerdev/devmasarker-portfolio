import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI-focused Web Developer & Problem Solver`, template: `%s — ${site.name}` },
  description:
    "AI-focused web developer and problem solver. I turn business problems into fast, AI-powered websites and web apps — WordPress, Webflow and full-stack. 450+ projects since 2015.",
  openGraph: {
    title: `${site.name} — AI-focused Web Developer & Problem Solver`,
    description: "I solve problems with code & AI. WordPress · Webflow · Full-stack. 450+ projects since 2015.",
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
