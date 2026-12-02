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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rogério Cardoso | Te ajudo a entrar e crescer em tecnologia",
    template: "%s | Rogério Cardoso",
  },
  description:
    "Para devs com estrada que querem se atualizar, PMs e POs que precisam entender engenharia e IA sem programar, e quem está chegando em tecnologia.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Rogério Cardoso" },
  alternates: { types: { "text/plain": "/llms.txt" } },
};

export const viewport: Viewport = { themeColor: "#fafafa" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const context = getAgentContext();
  return (
    <html lang="pt-BR" data-mode="human">
      <body className="font-sans text-ink antialiased">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Pular para o conteúdo
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: context.jsonLd.replace(/</g, "\\u003c") }} />
        <DualModeProvider>
          <Header />
          <DualModeShell context={context}>
            <div id="conteudo" className="pt-[72px]">{children}</div>
            <Footer />
          </DualModeShell>
        </DualModeProvider>
      </body>
    </html>
  );
}
