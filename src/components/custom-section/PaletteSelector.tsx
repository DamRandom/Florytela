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
      className="absolute right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-2"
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
            className={`group flex items-center justify-start gap-1 border-y border-l transition-all duration-300 cursor-pointer rounded-l-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-1 focus-visible:ring-offset-charcoal/40 ${
              isSelected
                ? "w-14 sm:w-16 pl-2.5 pr-2 py-2 bg-white/56 border-white/75 backdrop-blur-lg backdrop-saturate-150 ring-1 ring-inset ring-white/40 shadow-[0_6px_22px_rgba(18,10,12,0.24)]"
                : "w-11 sm:w-12 hover:w-13 pl-2 pr-1.5 py-1.5 bg-white/38 hover:bg-white/50 border-white/40 hover:border-white/60 backdrop-blur-md backdrop-saturate-150 shadow-[0_4px_16px_rgba(18,10,12,0.18)]"
            }`}
          >
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs border border-white/45 shadow-2xs shrink-0"
              style={{ backgroundColor: palette.primaryColor }}
            />
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs border border-white/45 shadow-2xs shrink-0"
              style={{ backgroundColor: palette.secondaryColor }}
            />
          </button>
        );
      })}
    </div>
  );
}
