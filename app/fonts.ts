import {
  Cormorant_Garamond,
  Inter,
  UnifrakturMaguntia,
} from "next/font/google";

// Logo e títulos curtos de destaque.
export const display = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-unifraktur",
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
