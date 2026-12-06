import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/caveat/700.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { siteUrl } from "@/content/registry";
import { brand } from "@/content/brand";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { Spotlight } from "@/components/Spotlight";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { trailBootScript } from "@/lib/trail-boot";
import { TrailFlag } from "@/components/trail/TrailFlag";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { type: "website", locale: "en_US", siteName: brand.name },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export const viewport: Viewport = { themeColor: "#09090B" };

const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: brand.name, url: siteUrl, description: brand.description, inLanguage: "en" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // English only (lib/i18n.ts). data-lang stays for the CSS that hides Portuguese copies of bilingual articles.
    <html lang="en" data-lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: trailBootScript }} />
      </head>
      <body className="font-sans text-ink antialiased">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          <T t={ui.skip} />
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd.replace(/</g, "\\u003c") }} />
        <Header />
        <div id="conteudo" className="pt-[72px]">{children}</div>
        <Footer />
        <BottomNav />
        <TrailFlag />
        <Spotlight />
      </body>
    </html>
  );
}
