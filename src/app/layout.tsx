import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/lib/site-data";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — обслуживание жилых комплексов`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Комплексное техническое обслуживание многоквартирных домов и жилых комплексов: инженерные системы, территория, диспетчеризация 24/7.",
  openGraph: {
    title: `${siteConfig.name} — обслуживание жилых комплексов`,
    description:
      "Профессиональная эксплуатация жилых комплексов с прозрачной отчётностью и круглосуточной поддержкой.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${unbounded.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
