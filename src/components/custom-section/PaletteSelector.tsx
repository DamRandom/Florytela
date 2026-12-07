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
  const useBottomStripOnMobile = palettes.length > 4;

  return (
    <div
      role="tablist"
      aria-label="Paletas de colores"
      className={
        useBottomStripOnMobile
          ? "absolute bottom-3 left-3 right-3 sm:inset-auto sm:right-0 sm:top-1/2 sm:-translate-y-1/2 z-30 flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1 sm:gap-2 p-1.5 sm:p-0 rounded-sm sm:rounded-none bg-white/24 sm:bg-transparent backdrop-blur-[18px] backdrop-saturate-[125%] sm:backdrop-blur-none sm:backdrop-saturate-100"
          : "absolute right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-2"
      }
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
            className={
              useBottomStripOnMobile
                ? `group flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 flex-1 sm:flex-initial min-w-[40px] h-11 sm:w-[4.5rem] sm:h-10 px-1 sm:pl-3 sm:pr-4.5 border-0 outline-none transition-all duration-300 cursor-pointer rounded-xs sm:rounded-l-sm sm:backdrop-blur-[18px] sm:backdrop-saturate-[125%] focus-visible:ring-2 focus-visible:ring-white/80 ${
                    isSelected
                      ? "bg-white/40 sm:bg-white/36 shadow-sm sm:shadow-md"
                      : "bg-transparent hover:bg-white/25 sm:bg-white/24 sm:hover:bg-white/32 sm:shadow-sm"
                  }`
                : `group flex items-center justify-start gap-1.5 w-16 sm:w-[4.5rem] h-10 sm:h-10 pl-2.5 pr-4 sm:pl-3 sm:pr-4.5 border-0 outline-none transition-all duration-300 cursor-pointer rounded-l-sm backdrop-blur-[18px] backdrop-saturate-[125%] focus-visible:ring-2 focus-visible:ring-white/80 ${
                    isSelected
                      ? "bg-white/36 shadow-md"
                      : "bg-white/24 hover:bg-white/32 shadow-sm"
                  }`
            }
          >
            <span
              className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-xs shrink-0"
              style={{ backgroundColor: palette.primaryColor }}
            />
            <span
              className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-xs shrink-0"
              style={{ backgroundColor: palette.secondaryColor }}
            />
          </button>
        );
      })}
    </div>
  );
}
