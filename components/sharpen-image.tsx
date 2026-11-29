"use client";

import { motion, useReducedMotion } from "motion/react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

// Foto que entra desfocada e ganha nitidez ao aparecer no ecrã.
// Com "reduzir movimento" ativo, aparece logo nítida.
export function SharpenImage({ className, alt, ...props }: ImageProps) {
  const reduce = useReducedMotion();
  const image = <Image {...props} alt={alt} className={cn("bw", className)} />;
  if (reduce) return image;

  return (
    <motion.div
      className="size-full"
      initial={{ opacity: 0.3, scale: 1.06, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {image}
    </motion.div>
  );
}
