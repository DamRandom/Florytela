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
  const isDeluxe = line.id === "deluxe";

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

      {/* Imagen con hover crossfade */}
      <Link
        href={line.href}
        className="relative aspect-4/5 w-full overflow-hidden bg-beige-light block select-none"
        aria-label={`Ver detalles de ${line.name}`}
      >
        {/* Foto completa (visible por defecto) */}
        <Image
          src={line.imageFull}
          alt={`${line.name} — Silueta completa`}
          fill
          priority={isDeluxe}
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 400px, 33vw"
          className="object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
        />

        {/* Close-up (visible en hover) */}
        <Image
          src={line.imageDetail}
          alt={`${line.name} — Detalle de textura`}
          fill
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 400px, 33vw"
          className="object-cover object-center absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradiente inferior sutil */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDeluxe
              ? "bg-linear-to-t from-charcoal/65 via-transparent to-transparent"
              : "bg-linear-to-t from-charcoal/45 via-transparent to-transparent"
          }`}
        />

        {/* Etiqueta superior limpia */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <span
            className={`inline-block text-[9.5px] uppercase tracking-[0.2em] px-3 py-1 font-medium ${
              isDeluxe
                ? "bg-burgundy text-ivory"
                : "bg-ivory/95 text-charcoal border border-beige/70 backdrop-blur-xs"
            }`}
          >
            {line.badge}
          </span>
        </div>

        {/* Detalle de textura en la base de la foto */}
        <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
          <span className="text-[11px] text-ivory/90 font-light drop-shadow-xs line-clamp-1">
            {isHovered ? line.detailLabel : line.subtitle}
          </span>
        </div>
      </Link>

      {/* Cuerpo informativo */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
        <div>
          <span
            className={`block text-[10px] uppercase tracking-[0.24em] font-medium mb-1.5 ${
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

          <p className="mt-3.5 text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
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
            className={`w-full text-center py-3.5 px-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 inline-flex items-center justify-center ${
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

