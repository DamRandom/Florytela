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
            className={`group flex items-center justify-start gap-1 border-y border-l transition-all duration-300 cursor-pointer rounded-l-sm ${
              isSelected
                ? "w-14 sm:w-16 pl-2.5 pr-2 py-2 bg-ivory border-ivory shadow-lg"
                : "w-11 sm:w-12 hover:w-13 pl-2 pr-1.5 py-1.5 bg-ivory/80 hover:bg-ivory/95 border-white/50 backdrop-blur-xs shadow-sm"
            }`}
          >
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs border border-black/15 shrink-0"
              style={{ backgroundColor: palette.primaryColor }}
            />
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs border border-black/15 shrink-0"
              style={{ backgroundColor: palette.secondaryColor }}
            />
          </button>
        );
      })}
    </div>
  );
}
