"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductLine } from "@/types";

interface LineCardProps {
  line: ProductLine;
}

export function LineCard({ line }: LineCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const isDeluxe = line.id === "deluxe";
  const showingDetail = showDetail || isHovered;

  return (
    <article
      className={`group flex flex-col h-full border transition-all duration-500 overflow-hidden relative ${
        isDeluxe
          ? "bg-[#FAF6F4] border-burgundy/40 hover:border-burgundy shadow-md hover:shadow-xl"
          : "bg-ivory border-beige/80 hover:border-taupe/60 shadow-xs hover:shadow-md"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Acento superior sutil */}
      <div
        className={`w-full ${
          isDeluxe ? "h-[2px] bg-burgundy" : "h-px bg-beige/60"
        }`}
      />

      {/* Imagen con crossfade táctil + hover */}
      <div className="relative aspect-4/5 w-full overflow-hidden bg-beige-light select-none">
        <Link
          href={line.href}
          className="block relative w-full h-full"
          aria-label={`Ver detalles de ${line.name}`}
        >
          {/* Foto completa */}
          <Image
            src={line.imageFull}
            alt={`${line.name} — Silueta completa`}
            fill
            priority={isDeluxe}
            sizes="(max-width: 768px) 86vw, (max-width: 1024px) 33vw, 33vw"
            className={`object-cover object-center transition-all duration-700 ease-out ${
              showingDetail ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
          />

          {/* Close-up de textura */}
          <Image
            src={line.imageDetail}
            alt={`${line.name} — Detalle de textura`}
            fill
            sizes="(max-width: 768px) 86vw, (max-width: 1024px) 33vw, 33vw"
            className={`object-cover object-center absolute inset-0 transition-all duration-700 ease-out ${
              showingDetail ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
          />

          {/* Gradiente inferior sutil */}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isDeluxe
                ? "bg-linear-to-t from-charcoal/65 via-transparent to-transparent"
                : "bg-linear-to-t from-charcoal/45 via-transparent to-transparent"
            }`}
          />
        </Link>

        {/* Etiqueta superior limpia */}
        <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
          <span
            className={`inline-block text-[11px] uppercase tracking-[0.18em] px-3 py-1 font-medium ${
              isDeluxe
                ? "bg-burgundy text-ivory"
                : "bg-ivory/95 text-charcoal border border-beige/70 backdrop-blur-xs"
            }`}
          >
            {line.badge}
          </span>
        </div>

        {/* Pie fotográfico + botón táctil discreto para alternar silueta/textura en pantallas táctiles */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-end justify-between gap-2">
          <span className="text-xs text-ivory/95 font-light drop-shadow-xs line-clamp-1 pointer-events-none">
            {showingDetail ? line.detailLabel : line.subtitle}
          </span>

          <button
            type="button"
            onClick={() => setShowDetail((prev) => !prev)}
            aria-pressed={showDetail}
            aria-label={
              showDetail
                ? `Ver silueta completa de ${line.name}`
                : `Ver detalle de textura de ${line.name}`
            }
            className="lg:hidden shrink-0 min-h-[36px] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium bg-charcoal/70 hover:bg-charcoal/85 text-ivory backdrop-blur-sm transition-colors cursor-pointer"
          >
            {showDetail ? "Silueta" : "Textura"}
          </button>
        </div>
      </div>

      {/* Cuerpo informativo */}
      <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1 justify-between gap-5 sm:gap-6">
        <div>
          <span
            className={`block text-[11px] uppercase tracking-[0.22em] font-medium mb-1.5 ${
              isDeluxe ? "text-burgundy" : "text-taupe"
            }`}
          >
            {line.subtitle}
          </span>

          <Link
            href={line.href}
            className="block transition-colors group-hover:text-burgundy"
          >
            <h3 className="font-serif text-2xl sm:text-[1.75rem] text-charcoal font-medium tracking-tight">
              {line.name}
            </h3>
          </Link>

          <p
            className={`mt-1.5 font-serif text-sm italic ${
              isDeluxe ? "text-burgundy" : "text-taupe"
            }`}
          >
            «{line.tagline}»
          </p>

          <p className="mt-3 text-sm text-charcoal/75 leading-relaxed font-light">
            {line.description}
          </p>

          {/* Características */}
          <ul
            className={`mt-5 pt-4 border-t flex flex-col gap-2.5 ${
              isDeluxe ? "border-burgundy/20" : "border-beige/60"
            }`}
          >
            {line.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2.5 text-xs text-charcoal/80 font-light"
              >
                <span
                  className={`w-3 h-px shrink-0 ${
                    isDeluxe ? "bg-burgundy" : "bg-taupe/70"
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Botón CTA — Solo Deluxe en color vino, el resto en blanco */}
        <div
          className={`pt-4 border-t ${
            isDeluxe ? "border-burgundy/20" : "border-beige/60"
          }`}
        >
          <Link
            href={line.href}
            className={`w-full min-h-[46px] text-center py-3.5 px-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 inline-flex items-center justify-center ${
              isDeluxe
                ? "bg-burgundy hover:bg-burgundy-deep text-ivory border border-burgundy"
                : "bg-ivory hover:bg-burgundy text-charcoal hover:text-ivory border border-beige hover:border-burgundy"
            }`}
          >
            <span>{line.cta}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

