import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { notFound } from "next/navigation";
import { QuoteButton } from "@/components/layout/quote-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InkCursor } from "@/components/ink-cursor";
import { MotionProvider } from "@/components/motion-provider";
import { routing } from "@/i18n/routing";
import { display, sans, serif } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("Nav");

  return (
    <html
      lang={locale === "pt" ? "pt-PT" : "en"}
      className={`${sans.variable} ${serif.variable} ${display.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <MotionProvider>
            <a
              href="#conteudo"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-papel focus:px-4 focus:py-2 focus:text-tinta"
            >
              {t("skip")}
            </a>
            <SiteHeader />
            <main id="conteudo">{children}</main>
            <SiteFooter />
            <QuoteButton />
            <InkCursor />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
