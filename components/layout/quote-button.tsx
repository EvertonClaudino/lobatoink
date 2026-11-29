"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Botão fixo "Pedir orçamento". Aparece depois de passar o hero
// (que já tem o seu próprio botão).
export function QuoteButton() {
  const t = useTranslations("Nav");
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 0.6);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contacto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center bg-folha px-5 text-sm font-semibold text-tinta shadow-[0_4px_16px_rgb(0_0_0/0.4)] transition-colors hover:bg-folha/85 sm:right-6 sm:bottom-6"
        >
          {t("quote")}
        </motion.a>
      )}
    </AnimatePresence>
  );
}
