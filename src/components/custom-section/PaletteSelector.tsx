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
      className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2"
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
            className={`group flex items-center justify-center gap-1.5 w-14 sm:w-16 h-9 sm:h-10 px-2.5 border-0 outline-none transition-all duration-300 cursor-pointer rounded-l-sm backdrop-blur-[18px] backdrop-saturate-[125%] ${
              isSelected
                ? "bg-white/36 shadow-md"
                : "bg-white/24 hover:bg-white/32 shadow-sm"
            }`}
          >
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs shrink-0"
              style={{ backgroundColor: palette.primaryColor }}
            />
            <span
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-xs shrink-0"
              style={{ backgroundColor: palette.secondaryColor }}
            />
          </button>
        );
      })}
    </div>
  );
}
