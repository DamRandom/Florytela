"use client";

import React, { useState } from "react";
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
        {/* Encabezado compacto en una sola línea */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-px w-6 bg-beige" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium text-burgundy">
              Línea Personalización
            </span>
            <span className="h-px w-6 bg-beige" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-tight tracking-tight text-charcoal sm:whitespace-nowrap">
            Tu mandil a medida
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-charcoal/70 font-light max-w-xl mx-auto">
            Explora nuestras combinaciones de color y personaliza tu mandil desde 1 pieza.
          </p>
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
