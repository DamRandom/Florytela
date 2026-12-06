"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { AtelierPattern } from "@/components/ui/AtelierPattern";
import { PaletteScene } from "@/components/custom-section/PaletteScene";
import { PERSONALIZACION_PALETTES } from "@/data/palettes";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function AtelierStudio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePalette = PERSONALIZACION_PALETTES[activeIndex];
  const swatches = activePalette.swatches ?? [];
  const trades = activePalette.recommendedTrades ?? [];

  const whatsappHref = createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana, me interesa la combinación "${activePalette.name}" de la Línea Personalización. Me gustaría recibir asesoría para mi mandil.`,
  });

  return (
    <section
      id="estudio-atelier"
      className="relative overflow-hidden py-16 sm:py-24 bg-cream/40 border-b border-beige/70 scroll-mt-20"
    >
      <AtelierPattern variant="arc-bottom-left" intensity="whisper" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado editorial alineado a la izquierda */}
        <div className="flex flex-col items-start text-left mb-8 sm:mb-12">
          <FadeIn delay={0.05} direction="up" distance={14}>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-beige" />
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-burgundy">
                Estudio de Combinaciones
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} direction="up" distance={18}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-charcoal">
              Combinaciones reales{" "}
              <span className="italic text-burgundy">de taller</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.18} direction="up" distance={16}>
            <p className="mt-4 text-base sm:text-lg text-charcoal/80 leading-relaxed font-light max-w-2xl">
              Explora las paletas disponibles en nuestro atelier. Selecciona los
              marcadores de color junto al mandil para apreciar cada combinación en
              fotografía real.
            </p>
          </FadeIn>
        </div>

        {/* Estudio principal: Escenario fotográfico + Ficha editorial */}
        <div className="bg-ivory border border-beige/80 p-4 sm:p-7 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Fotografía real con marcadores de vidrio esmerilado y atmósfera persistente */}
            <div className="lg:col-span-5">
              <PaletteScene
                palettes={PERSONALIZACION_PALETTES}
                activeIndex={activeIndex}
                onChange={setActiveIndex}
              />
            </div>

            {/* Ficha editorial de la combinación activa */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePalette.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-taupe font-medium">
                      Combinación de taller
                    </span>
                    {activePalette.vibe && (
                      <>
                        <span className="h-3 w-px bg-beige" />
                        <span className="text-[10px] uppercase tracking-[0.18em] text-burgundy font-medium">
                          {activePalette.vibe}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-charcoal font-normal leading-tight tracking-tight">
                    {activePalette.name}
                  </h3>

                  {activePalette.philosophyQuote && (
                    <p className="mt-2 text-[10px] uppercase tracking-[0.2em] font-medium text-taupe">
                      {activePalette.philosophyQuote}
                    </p>
                  )}

                  {activePalette.harmonyDescription && (
                    <p className="mt-4 text-sm text-charcoal/75 font-light leading-relaxed">
                      {activePalette.harmonyDescription}
                    </p>
                  )}

                  {/* Muestras textiles */}
                  {swatches.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-beige/60">
                      <span className="block text-[10px] uppercase tracking-[0.22em] text-taupe font-medium mb-3">
                        Composición textil
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {swatches.map((swatch, idx) => (
                          <div
                            key={`${activePalette.id}-swatch-${idx}`}
                            className="flex items-center gap-3 p-3 bg-cream/60 border border-beige/70"
                          >
                            <span
                              className="w-8 h-8 shrink-0 border border-black/10"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <div className="min-w-0">
                              <span className="block text-xs font-medium text-charcoal truncate">
                                {swatch.name}
                              </span>
                              <span className="block text-[11px] text-taupe font-light truncate">
                                {swatch.role}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Oficios sugeridos */}
                  {trades.length > 0 && (
                    <div className="mt-5">
                      <span className="block text-[10px] uppercase tracking-[0.22em] text-taupe font-medium mb-2.5">
                        Ideal para
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {trades.map((trade, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] text-charcoal/80 bg-beige-light/45 border border-beige/70 px-3 py-1 font-light"
                          >
                            {trade}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Especificación textil */}
                  {activePalette.textileSpecs && (
                    <p className="mt-5 text-xs text-taupe font-light leading-relaxed border-l-2 border-beige pl-3.5">
                      {activePalette.textileSpecs}
                    </p>
                  )}

                  {/* Acciones comerciales */}
                  <div className="mt-7 pt-5 border-t border-beige/60 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-burgundy hover:bg-burgundy-deep text-ivory py-3.5 px-6 text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-300 text-center"
                    >
                      Consultar esta combinación
                    </a>

                    <Link
                      href="/catalogo"
                      className="inline-flex items-center justify-center bg-ivory hover:bg-burgundy text-charcoal hover:text-ivory py-3.5 px-6 text-xs uppercase tracking-[0.15em] font-medium border border-beige hover:border-burgundy transition-colors duration-300 text-center"
                    >
                      Ver catálogo completo
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
