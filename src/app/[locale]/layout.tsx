import type { ReactNode } from "react";
import "../globals.css";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { inter, montserrat } from "@/lib/fonts";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SkipLink from "@/components/ui/SkipLink";
import LanguageDialog from "@/components/locale/LanguageDialog";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Root layout for the whole app (no app/layout.tsx above this one, per the
 * localized architecture rule). Owns <html lang> and <body>, validates the locale
 * segment (invalid locales fall through to notFound() -> real 404), and
 * wires up MUI SSR styling, self-hosted fonts, and next-intl messages.
 */
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const activeLocale = locale as AppLocale;
  setRequestLocale(activeLocale);

  return (
    <html lang={activeLocale} className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <NextIntlClientProvider locale={activeLocale}>
          <ThemeRegistry>
            <SkipLink />
            <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
              <SiteHeader locale={activeLocale} />
              <main id="main-content" style={{ flex: 1 }}>
                {children}
              </main>
              <SiteFooter locale={activeLocale} />
            </div>
            <LanguageDialog locale={activeLocale} />
          </ThemeRegistry>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
