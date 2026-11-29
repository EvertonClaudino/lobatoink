"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("language")}
      className={cn("flex items-center", className)}
    >
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-grafite">
              /
            </span>
          )}
          <Link
            href={pathname}
            locale={locale}
            lang={locale === "pt" ? "pt-PT" : "en"}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-9 items-center justify-center text-sm uppercase transition-colors",
              locale === current
                ? "font-semibold text-papel"
                : "text-grafite hover:text-papel",
            )}
          >
            {locale}
          </Link>
        </span>
      ))}
    </nav>
  );
}
