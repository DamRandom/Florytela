"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles, Crown } from "lucide-react";
import type { ProductLine } from "@/types";

interface LineCardProps {
  line: ProductLine;
}

export function LineCard({ line }: LineCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isDeluxe = line.id === "deluxe";
  const isPersonalizacion = line.id === "personalizacion";
  const isFast = line.id === "fast";

  // Configuración de jerarquía visual por línea
  const tierConfig = isDeluxe
    ? {
        number: "03",
        label: "Alta Costura",
        tag: "Edición de Autor",
        hasSparkle: true,
        containerClass:
          "bg-[#FAF4F2] border-burgundy/50 hover:border-burgundy ring-2 ring-burgundy/25 hover:ring-burgundy/50 shadow-[0_4px_32px_rgba(85,11,20,0.16)] hover:shadow-[0_8px_48px_rgba(85,11,20,0.26)]",
        topLineClass:
          "h-[3px] bg-gradient-to-r from-burgundy-deep via-[#A31D2D] to-burgundy-deep",
        headerBarClass:
          "bg-gradient-to-r from-[#F5EAE7] via-[#FAF0EC] to-[#F5EAE7] border-b border-burgundy/25",
        numberClass: "text-burgundy font-bold",
        dividerClass: "bg-burgundy/40",
        badgeTextClass: "text-burgundy-deep",
        pillClass:
          "bg-burgundy text-ivory border border-burgundy-deep shadow-sm font-semibold",
        bodyClass:
          "bg-gradient-to-b from-[#FAF4F2] via-[#F6ECE8] to-[#F0E2DC]",
        subtitleClass: "text-burgundy font-bold",
        titleHoverClass: "group-hover:text-burgundy-deep",
        detailBoxClass:
          "bg-burgundy/10 border border-burgundy/30 text-burgundy-deep font-medium",
        checkCircleClass: "bg-burgundy/20 text-burgundy",
        dividerLineClass: "border-burgundy/25",
        buttonClass:
          "bg-burgundy hover:bg-burgundy-deep text-ivory border border-burgundy-deep shadow-[0_2px_14px_rgba(85,11,20,0.3)] hover:shadow-[0_4px_22px_rgba(85,11,20,0.45)]",
        arrowCircleClass:
          "bg-burgundy-deep text-ivory border border-burgundy/40 group-hover:bg-ivory group-hover:text-burgundy group-hover:border-burgundy",
      }
    : isPersonalizacion
    ? {
        number: "02",
        label: "Taller Insignia",
        tag: "A Tu Medida",
        hasSparkle: false,
        containerClass:
          "bg-[#FDFBF7] border-burgundy/35 hover:border-burgundy/70 ring-1 ring-burgundy/15 hover:ring-burgundy/30 shadow-md hover:shadow-xl",
        topLineClass: "bg-burgundy/60",
        headerBarClass: "bg-[#FBF7F3] border-b border-burgundy/20",
        numberClass: "text-burgundy",
        dividerClass: "bg-burgundy/30",
        badgeTextClass: "text-charcoal",
        pillClass:
          "bg-burgundy/10 border border-burgundy/25 text-burgundy font-medium",
        bodyClass: "bg-[#FDFBF7]",
        subtitleClass: "text-burgundy font-medium",
        titleHoverClass: "group-hover:text-burgundy",
        detailBoxClass:
          "bg-burgundy/5 border border-burgundy/20 text-burgundy",
        checkCircleClass: "bg-burgundy/10 text-burgundy",
        dividerLineClass: "border-beige/70",
        buttonClass:
          "bg-burgundy hover:bg-burgundy-deep text-ivory border border-burgundy hover:border-burgundy-deep shadow-xs hover:shadow-md",
        arrowCircleClass:
          "bg-ivory/95 text-burgundy group-hover:bg-burgundy group-hover:text-ivory",
        // placeholders to satisfy type
        topLineClass2: undefined,
      }
    : {
        // Fast (Esencial & Ágil)
        number: "01",
        label: "Esencial & Ágil",
        tag: "Accesible",
        hasSparkle: false,
        containerClass:
          "bg-ivory border-beige/75 hover:border-taupe/45 shadow-xs hover:shadow-md",
        topLineClass: "bg-beige/50",
        headerBarClass: "bg-[#FAF9F6] border-b border-beige/60",
        numberClass: "text-taupe/80",
        dividerClass: "bg-beige/60",
        badgeTextClass: "text-charcoal/80",
        pillClass:
          "bg-beige-light/40 border border-beige/70 text-taupe font-normal",
        bodyClass: "bg-ivory",
        subtitleClass: "text-taupe font-medium",
        titleHoverClass: "group-hover:text-charcoal",
        detailBoxClass:
          "bg-beige-light/35 border border-beige/60 text-taupe",
        checkCircleClass: "bg-beige-light/80 text-taupe",
        dividerLineClass: "border-beige/60",
        buttonClass:
          "border border-charcoal/25 bg-transparent text-charcoal hover:bg-charcoal hover:text-ivory hover:border-charcoal shadow-2xs hover:shadow-xs",
        arrowCircleClass:
          "bg-ivory/90 text-charcoal group-hover:bg-charcoal group-hover:text-ivory",
      };

  return (
    <div
      className={`group flex flex-col h-full border transition-all duration-500 overflow-hidden relative ${tierConfig.containerClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── DELUXE: capas de resplandor ambiental ── */}
      {isDeluxe && (
        <>
          {/* Glow superior-derecho */}
          <div className="absolute -top-12 -right-12 w-56 h-56 bg-[radial-gradient(circle,rgba(212,175,55,0.18)_0%,transparent_70%)] pointer-events-none z-0" />
          {/* Glow inferior-izquierdo */}
          <div className="absolute -bottom-16 -left-8 w-48 h-48 bg-[radial-gradient(circle,rgba(197,160,89,0.12)_0%,transparent_65%)] pointer-events-none z-0" />
        </>
      )}

      {/* Línea indicadora de nivel */}
      {isDeluxe ? (
        <div className="h-[3px] w-full relative overflow-hidden bg-linear-to-r from-[#9E7B2E]/40 via-[#F0C84A] to-[#9E7B2E]/40">
          {/* Shimmer animado sobre la línea dorada */}
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.4s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/60 to-transparent" />
        </div>
      ) : (
        <div className={`h-0.5 w-full ${tierConfig.topLineClass}`} />
      )}

      {/* Barra superior de jerarquía editorial */}
      <div
        className={`px-4 sm:px-5 py-2.5 flex items-center justify-between relative z-10 ${tierConfig.headerBarClass}`}
      >
        <div className="flex items-center gap-2.5">
          {/* Para Deluxe: número más grande + corona */}
          {isDeluxe ? (
            <>
              <Crown className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span className="font-serif text-lg leading-none font-bold text-burgundy">
                {tierConfig.number}
              </span>
            </>
          ) : (
            <span
              className={`font-serif text-lg leading-none font-medium ${tierConfig.numberClass}`}
            >
              {tierConfig.number}
            </span>
          )}
          <span className={`h-3 w-px ${tierConfig.dividerClass}`} />
          <span
            className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${tierConfig.badgeTextClass}`}
          >
            {tierConfig.label}
          </span>
        </div>

        {/* Badge / pill */}
        {isDeluxe ? (
          <div className="relative inline-flex items-center gap-1.5 text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em] px-2.5 py-0.5 bg-burgundy text-ivory border border-burgundy-deep shadow-sm font-semibold">
            <span className="absolute -inset-[1px] border border-rose-400/40 animate-pulse pointer-events-none" />
            <Sparkles className="w-2.5 h-2.5 text-rose-200 shrink-0" />
            <span>{tierConfig.tag}</span>
          </div>
        ) : (
          <div
            className={`text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em] px-2.5 py-0.5 inline-flex items-center gap-1.5 ${tierConfig.pillClass}`}
          >
            <span>{tierConfig.tag}</span>
          </div>
        )}
      </div>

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
          priority={isDeluxe || isPersonalizacion}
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

        {/* Gradiente inferior — para Deluxe más profundo */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDeluxe
              ? "bg-linear-to-t from-[#1A1410]/70 via-transparent to-transparent"
              : "bg-linear-to-t from-charcoal/50 via-transparent to-transparent opacity-85"
          }`}
        />

        {/* Overlay dorado sutil en hover para Deluxe */}
        {isDeluxe && (
          <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/8 transition-colors duration-700 pointer-events-none" />
        )}

        {/* Info flotante */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10 pointer-events-none">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-ivory font-medium drop-shadow-sm block">
              {line.subtitle}
            </span>
            <span className="text-[11px] text-ivory/85 font-light drop-shadow-xs line-clamp-1 mt-0.5">
              {isHovered ? line.detailLabel : "Pasa el cursor para ver textura"}
            </span>
          </div>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center transform translate-y-1 opacity-90 group-hover:translate-y-0 transition-all duration-300 shadow-sm ${tierConfig.arrowCircleClass}`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </Link>

      {/* Cuerpo informativo */}
      <div
        className={`p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6 relative z-10 ${tierConfig.bodyClass}`}
      >
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            {isDeluxe && (
              <Sparkles className="w-3 h-3 text-burgundy shrink-0" />
            )}
            <span
              className={`text-[10px] uppercase tracking-[0.24em] ${tierConfig.subtitleClass}`}
            >
              {line.subtitle}
            </span>
          </div>

          <Link
            href={line.href}
            className={`block transition-colors ${tierConfig.titleHoverClass}`}
          >
            <h3
              className={`font-serif font-medium ${
                isDeluxe
                  ? "text-2xl sm:text-3xl text-charcoal tracking-tight"
                  : "text-2xl sm:text-2.5xl text-charcoal"
              }`}
            >
              {line.name}
            </h3>
          </Link>

          <p className={`mt-1 font-serif text-sm italic font-normal ${isDeluxe ? "text-burgundy font-medium" : "text-taupe"}`}>
            «{line.tagline}»
          </p>

          <p className="mt-3.5 text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
            {line.description}
          </p>

          <div
            className={`mt-4 py-2 px-3 border text-[11px] flex items-center gap-2 ${tierConfig.detailBoxClass}`}
          >
            {isDeluxe ? (
              <Sparkles className="w-3.5 h-3.5 text-burgundy shrink-0" />
            ) : (
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isPersonalizacion ? "bg-burgundy" : "bg-taupe/60"
                }`}
              />
            )}
            <span className="line-clamp-1">{line.detailLabel}</span>
          </div>

          <div
            className={`mt-5 pt-4 border-t flex flex-col gap-2 ${tierConfig.dividerLineClass}`}
          >
            {line.highlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs text-charcoal/80 font-light"
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${tierConfig.checkCircleClass}`}
                >
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`pt-4 border-t ${tierConfig.dividerLineClass}`}>
          <Link
            href={line.href}
            className={`w-full text-center py-3.5 px-4 text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 inline-flex items-center justify-center gap-2 relative overflow-hidden group/btn ${tierConfig.buttonClass}`}
          >
            {/* Shimmer radiante al hover para Deluxe */}
            {isDeluxe && (
              <>
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-linear-to-r from-transparent via-[#F0C84A]/30 to-transparent pointer-events-none" />
                <Crown className="w-3 h-3 shrink-0 opacity-80" />
              </>
            )}
            <span>{line.cta}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

