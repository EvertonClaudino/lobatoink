"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { sections } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";

export function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={t("openMenu")}
        className="inline-flex size-11 items-center justify-center border border-linha text-papel transition-colors hover:border-papel lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-tinta/70 transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-[min(86vw,360px)] flex-col gap-8 border-l border-linha bg-carvao px-6 py-5 transition-transform duration-300 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
          <div className="flex items-center justify-between">
            <Dialog.Title>
              <Logo className="text-lg" />
            </Dialog.Title>
            <Dialog.Close
              aria-label={t("closeMenu")}
              className="inline-flex size-11 items-center justify-center border border-linha text-papel transition-colors hover:border-papel"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label={t("main")}>
            <ul className="flex flex-col">
              {sections.map((s) => (
                <li key={s.id} className="border-b border-linha">
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center font-serif text-2xl text-papel transition-colors hover:text-cinza"
                  >
                    {t(s.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-12 items-center justify-center bg-papel px-6 font-semibold text-tinta transition-colors hover:bg-papel/85"
          >
            {t("quote")}
          </a>
          <LanguageSwitcher className="mt-auto" />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
