"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { ColorPalette } from "@/types";

interface PaletteDetailProps {
  palette: ColorPalette;
  whatsappLink: string;
}

export function PaletteDetail({ palette, whatsappLink }: PaletteDetailProps) {
  const swatches = palette.swatches ?? [];

  return (
    <div className="flex flex-col justify-center h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={palette.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full"
        >
          {/* Cabecera */}
          <span className="block text-[11px] uppercase tracking-[0.22em] text-taupe font-medium mb-1.5">
            Combinación seleccionada
          </span>

          <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-normal leading-tight tracking-tight">
            {palette.name}
          </h3>

          {palette.philosophyQuote && (
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-burgundy leading-snug">
              {palette.philosophyQuote}
            </p>
          )}

          {/* Descripción concisa */}
          {palette.harmonyDescription && (
            <p className="mt-4 text-sm text-charcoal/75 font-light leading-relaxed">
              {palette.harmonyDescription}
            </p>
          )}

          {/* Composición cromática compacta */}
          {swatches.length > 0 && (
            <div className="mt-5 pt-4 border-t border-beige/60 grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
              {swatches.map((swatch, idx) => (
                <div
                  key={`${palette.id}-swatch-${idx}`}
                  className="flex items-center gap-3 p-3 bg-cream/60 border border-beige/70"
                >
                  <span
                    className="w-8 h-8 shrink-0 border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-charcoal leading-snug">
                      {swatch.name}
                    </span>
                    <span className="block text-[11px] text-taupe font-light leading-snug">
                      {swatch.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Especificación breve */}
          {palette.textileSpecs && (
            <p className="mt-4 text-xs text-taupe font-light leading-relaxed border-l-2 border-beige pl-3">
              {palette.textileSpecs}
            </p>
          )}

          {/* Acciones */}
          <div className="mt-6 pt-5 border-t border-beige/60 flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center bg-burgundy hover:bg-burgundy-deep text-ivory py-3 px-5 text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 text-center"
            >
              Consultar por WhatsApp
            </a>

            <Link
              href="/catalogo"
              className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center bg-ivory hover:bg-burgundy text-charcoal hover:text-ivory py-3 px-5 text-xs uppercase tracking-[0.14em] font-medium border border-beige hover:border-burgundy transition-colors duration-300 text-center"
            >
              Ver catálogo
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}