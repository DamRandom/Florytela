"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { AtelierPattern } from "@/components/ui/AtelierPattern";
import { createWhatsAppLink } from "@/lib/whatsapp";

const atelierWhatsAppHref = createWhatsAppLink({
  type: "custom",
  customNotes:
    "Hola Adriana, me gustaría recibir asesoría sobre la Línea Personalización de Florytela para diseñar mi mandil a medida.",
});

export function PersonalizacionHero() {
  const [activeView, setActiveView] = useState<"complete" | "detail">("complete");

  return (
    <section className="relative overflow-hidden bg-ivory pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 border-b border-beige/70">
      <AtelierPattern variant="concentric-right" intensity="editorial" withDots />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Columna izquierda: Introducción editorial */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <FadeIn delay={0.05} direction="up" distance={14}>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="h-px w-6 bg-beige" />
                <span className="text-xs uppercase tracking-[0.24em] font-medium text-burgundy">
                  Línea Personalización · Atelier Lima
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} direction="up" distance={18}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] tracking-tight text-charcoal">
                Confeccionado{" "}
                <span className="italic text-burgundy">a tu medida.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} direction="up" distance={16}>
              <p className="mt-5 text-base sm:text-lg text-charcoal/80 font-light leading-relaxed max-w-xl">
                Nuestra propuesta insignia de taller. Trabajas directamente con{" "}
                <strong className="font-medium text-charcoal">Adriana Martínez</strong>{" "}
                para definir combinaciones textiles reales, distribución de bolsillos según
                tus herramientas y bordado de tu marca, disponible desde una sola pieza.
              </p>
            </FadeIn>

            {/* Atributos clave en grilla editorial limpia */}
            <FadeIn delay={0.28} direction="up" distance={14} className="w-full max-w-xl">
              <div className="mt-8 pt-6 border-t border-beige/70 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-xs text-charcoal/75 font-light">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Combinaciones de taller</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Bolsillos a tu oficio</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Bordado de logotipo</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Desde 1 sola pieza</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Asesoría directa</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-px bg-burgundy/70 shrink-0" />
                  <span>Taller propio en Lima</span>
                </span>
              </div>
            </FadeIn>

            {/* Acciones principales */}
            <FadeIn delay={0.34} direction="up" distance={14} className="w-full sm:w-auto">
              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#estudio-atelier"
                  className="inline-flex items-center justify-center bg-burgundy hover:bg-burgundy-deep text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 text-center"
                >
                  Explorar combinaciones
                </a>
                <a
                  href={atelierWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-ivory hover:bg-burgundy text-charcoal hover:text-ivory border border-beige hover:border-burgundy px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 text-center"
                >
                  Conversar por WhatsApp
                </a>
              </div>
            </FadeIn>

            {/* Navegación sutil entre las tres líneas */}
            <div className="mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-taupe/80">
              <Link href="/linea/fast" className="hover:text-burgundy transition-colors py-1">
                Fast
              </Link>
              <span className="w-1 h-1 rounded-full bg-beige" />
              <span className="text-burgundy font-medium py-1">Personalización</span>
              <span className="w-1 h-1 rounded-full bg-beige" />
              <Link href="/linea/deluxe" className="hover:text-burgundy transition-colors py-1">
                Deluxe
              </Link>
            </div>
          </div>

          {/* Columna derecha: Fotografía real de taller con selector de vista */}
          <div className="lg:col-span-5">
            <div className="bg-cream/50 border border-beige/80 shadow-md overflow-hidden">
              <div className="relative aspect-4/5 w-full bg-beige-light overflow-hidden">
                <AnimatePresence mode="wait">
                  {activeView === "complete" ? (
                    <motion.div
                      key="hero-complete"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src="/images/personlize/complete.png"
                        alt="Mandil confeccionado a medida en Florytela"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="hero-detail"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src="/images/personlize/close-up.png"
                        alt="Detalle de costura y acabados del mandil personalizado"
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute inset-0 bg-linear-to-t from-charcoal/45 via-transparent to-transparent pointer-events-none" />

                {/* Selector sutil de vista en la esquina superior derecha */}
                <div className="absolute top-3.5 right-3.5 z-10 flex items-center bg-white/30 backdrop-blur-md p-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveView("complete")}
                    className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                      activeView === "complete"
                        ? "bg-ivory text-charcoal"
                        : "text-ivory hover:text-white"
                    }`}
                  >
                    Silueta
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView("detail")}
                    className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                      activeView === "detail"
                        ? "bg-ivory text-charcoal"
                        : "text-ivory hover:text-white"
                    }`}
                  >
                    Detalle
                  </button>
                </div>

                {/* Pie discreto sobre la imagen */}
                <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
                  <p className="text-xs text-ivory/90 font-light">
                    {activeView === "complete"
                      ? "Patronaje ergonómico y distribución funcional de bolsillos."
                      : "Costuras reforzadas y acabados textiles de taller."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
