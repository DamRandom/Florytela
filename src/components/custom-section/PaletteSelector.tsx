"use client";

import React from "react";
import type { ColorPalette } from "@/types";

interface PaletteSelectorProps {
  palettes: ColorPalette[];
  activeIndex: number;
  onChange: (index: number) => void;
}

export function PaletteSelector({
  palettes,
  activeIndex,
  onChange,
}: PaletteSelectorProps) {
  return (
    <div
      role="tablist"
      aria-label="Paletas de colores"
      className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1 p-1.5 sm:p-2 rounded-2xl bg-[#F8F5F0]/72 backdrop-blur-[20px] backdrop-saturate-150 border border-white/55 shadow-[0_10px_30px_rgba(24,14,16,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]"
    >
      {palettes.map((palette, index) => {
        const isSelected = activeIndex === index;
        return (
          <button
            key={palette.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-label={`Seleccionar paleta ${palette.name}`}
            title={palette.name}
            onClick={() => onChange(index)}
            className={`group relative flex items-center justify-center rounded-xl p-1.5 sm:p-2 transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/70 ${
              isSelected
                ? "bg-white/65 ring-1 ring-burgundy/40 shadow-[0_2px_8px_rgba(85,11,20,0.1)] opacity-100"
                : "bg-transparent opacity-80 hover:opacity-100 hover:bg-white/40"
            }`}
          >
            {/* Indicador dual de color de la paleta */}
            <span className="flex w-7 h-4 sm:w-8 sm:h-4.5 rounded-full overflow-hidden shadow-[inset_0_0_0_1px_rgba(33,28,29,0.14)]">
              <span
                className="w-1/2 h-full"
                style={{ backgroundColor: palette.primaryColor }}
              />
              <span
                className="w-1/2 h-full"
                style={{ backgroundColor: palette.secondaryColor }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
