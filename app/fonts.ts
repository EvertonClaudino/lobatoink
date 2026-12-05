import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";

// Logótipo e títulos curtos de destaque (maiúsculas romanas).
export const display = Cinzel({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

// Subtítulos.
export const serif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

// Texto corrido e botões.
export const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
