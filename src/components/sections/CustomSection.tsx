"use client";

import React, { useState } from "react";
import { FadeIn } from "../animations/FadeIn";
import { PaletteDetail } from "../custom-section/PaletteDetail";
import { PaletteScene } from "../custom-section/PaletteScene";
import { COLOR_PALETTES } from "@/data/palettes";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function CustomSection() {
  const [activePaletteIndex, setActivePaletteIndex] = useState(0);
  const activePalette = COLOR_PALETTES[activePaletteIndex];

  const whatsappLink = createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana, me encanta la combinación de color "${activePalette.name}". Me gustaría recibir asesoría para personalizar mi mandil.`,
  });

  return (
    <section className="py-14 sm:py-20 bg-ivory relative overflow-hidden border-t border-beige/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introducción editorial alineada a la izquierda (lenguaje visual de Nuestra historia) */}
        <div className="flex flex-col items-start text-left mb-8 sm:mb-10">
          <FadeIn delay={0.1} direction="up" distance={16}>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-beige" />
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-burgundy">
                Línea Personalización
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="up" distance={20}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-charcoal sm:whitespace-nowrap">
              Tu mandil <span className="italic text-burgundy">a medida</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.3} direction="up" distance={20}>
            <p className="mt-4 text-base sm:text-lg text-charcoal/80 leading-relaxed font-light max-w-2xl">
              Explora nuestras combinaciones de color y personaliza tu mandil desde 1 pieza.
            </p>
          </FadeIn>
        </div>

        {/* Bloque compacto integrado */}
        <div className="bg-ivory border border-beige/80 p-4 sm:p-6 lg:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Foto con lengüetas de color integradas */}
            <div className="lg:col-span-5">
              <PaletteScene
                palettes={COLOR_PALETTES}
                activeIndex={activePaletteIndex}
                onChange={setActivePaletteIndex}
              />
            </div>

            {/* Detalle compacto y CTAs */}
            <div className="lg:col-span-7">
              <PaletteDetail
                palette={activePalette}
                whatsappLink={whatsappLink}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
