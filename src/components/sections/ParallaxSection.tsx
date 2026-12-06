"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function ParallaxSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scroll hooks
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth spring interpolation to eliminate frame stuttering
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 45,
    mass: 0.15,
    restDelta: 0.0001,
  });

  // Background image parallax translation
  const yBg = useTransform(smoothProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden bg-burgundy-deep text-ivory my-12 sm:my-20"
      style={{ contain: "paint" }}
    >
      {/* Background Parallax */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 top-[-20%] bottom-[-20%] w-full h-[140%] pointer-events-none transform-gpu will-change-transform"
      >
        <Image
          src="/images/parallax-background.png"
          alt="Confección y textura textil Florytela"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay principal */}
        <div className="absolute inset-0 bg-burgundy-deep/80" />

        {/* Gradiente para mejorar legibilidad */}
        <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-transparent to-burgundy-deep/85" />
      </motion.div>

      {/* Foreground */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center flex flex-col items-center">
        {/* Eyebrow limpio sin iconos ni emojis */}
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-6 bg-beige/50" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-medium text-beige">
            Confección de Autor · Lima, Perú
          </span>
          <span className="h-px w-6 bg-beige/50" />
        </div>

        {/* Titular principal corto y proporcionado */}
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-tight text-ivory tracking-tight">
          Diseño y oficio
        </h2>

        {/* Declaración editorial (subtítulo refinado en cursiva) */}
        <p className="mt-4 font-serif italic text-lg sm:text-xl md:text-2xl text-beige/95 font-normal leading-snug max-w-2xl">
          Donde la precisión del diseño se encuentra con la calidez de lo artesanal.
        </p>

        {/* Descripción breve */}
        <p className="mt-4 text-xs sm:text-sm md:text-base text-ivory/75 font-light leading-relaxed max-w-xl">
          Cada mandil Florytela es una pieza concebida con textiles
          seleccionados para acompañar tu oficio diario con elegancia, confort y
          durabilidad impecable.
        </p>

        {/* Características destacadas en banda estructurada */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-ivory/15 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ivory/15 w-full max-w-3xl">
          {/* Desde 1 Pieza */}
          <div className="py-4 sm:py-0 sm:px-6 flex flex-col items-center text-center">
            <h4 className="font-serif text-lg sm:text-xl text-ivory font-medium">
              Desde 1 Pieza
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm text-ivory/70 font-light leading-relaxed">
              Personalización total sin mínimos
            </p>
          </div>

          {/* Ripstop & Algodón */}
          <div className="py-4 sm:py-0 sm:px-6 flex flex-col items-center text-center">
            <h4 className="font-serif text-lg sm:text-xl text-ivory font-medium">
              Ripstop & Algodón
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm text-ivory/70 font-light leading-relaxed">
              Materiales nobles de alto rendimiento
            </p>
          </div>

          {/* Envíos */}
          <div className="py-4 sm:py-0 sm:px-6 flex flex-col items-center text-center">
            <h4 className="font-serif text-lg sm:text-xl text-ivory font-medium">
              Envíos a todo el Perú
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm text-ivory/70 font-light leading-relaxed">
              Lima Metropolitana y provincias
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
