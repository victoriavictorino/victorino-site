import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://victorino.adv.br"),
  title: {
    default: "Victoria Victorino — Advocacia | Recuperação de Crédito · São Paulo",
    template: "%s | Victoria Victorino — Advocacia",
  },
  description:
    "Advocacia dedicada à recuperação de crédito para empresas e credores: cobrança extrajudicial estruturada, execução judicial e investigação patrimonial. São Paulo/SP. OAB/SP 500.495.",
  openGraph: {
    title: "Victoria Victorino — Advocacia",
    description:
      "Recuperação de crédito para empresas e credores. Cobrança extrajudicial, execução judicial e investigação patrimonial. São Paulo/SP.",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Victoria Victorino — Advocacia",
  description:
    "Advocacia em recuperação de crédito: cobrança extrajudicial, execução judicial e investigação patrimonial para empresas e credores.",
  areaServed: "São Paulo, SP, Brasil",
  url: "https://victorino.adv.br",
  email: "contato@victorino.adv.br",
  founder: {
    "@type": "Person",
    name: "Victoria Di Crisci Victorino",
    jobTitle: "Advogada — OAB/SP 500.495",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${body.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
