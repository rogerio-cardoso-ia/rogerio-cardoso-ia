import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/caveat/700.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { siteUrl } from "@/content/registry";
import { getAgentContext } from "@/lib/agent-context";
import { DualModeProvider } from "@/components/DualModeProvider";
import { DualModeShell } from "@/components/DualModeShell";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { Spotlight } from "@/components/Spotlight";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { langBootScript } from "@/lib/i18n";
import { trailBootScript } from "@/lib/trail-boot";
import { TrailFlag } from "@/components/trail/TrailFlag";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rogério Cardoso | A tecnologia muda toda hora. Quem tem estrada aprende mais rápido.",
    template: "%s | Rogério Cardoso",
  },
  description:
    "Revisão, reciclagem técnica e ajuda mútua para devs, coordenadores e PMs: fundamentos, arquitetura moderna e IA sem recomeçar do zero.",
  openGraph: { type: "website", locale: "pt_BR", alternateLocale: ["en_US"], siteName: "Rogério Cardoso" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "text/plain": "/llms.txt", "application/rss+xml": "/feed.xml" } },
};

export const viewport: Viewport = { themeColor: "#09090B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const context = getAgentContext();
  return (
    // data-lang and lang are set before paint from the saved choice; English by default (lib/i18n.ts).
    <html lang="en" data-lang="en" data-mode="human" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: trailBootScript }} />
      </head>
      <body className="font-sans text-ink antialiased">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          <T t={ui.skip} />
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: context.jsonLd.replace(/</g, "\\u003c") }} />
        <DualModeProvider>
          <Header />
          <DualModeShell context={context}>
            <div id="conteudo" className="pt-[72px]">{children}</div>
            <Footer />
          </DualModeShell>
          <BottomNav />
          <TrailFlag />
          <Spotlight />
        </DualModeProvider>
      </body>
    </html>
  );
}
