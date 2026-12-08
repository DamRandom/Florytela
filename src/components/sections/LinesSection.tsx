"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCT_LINES } from "@/data/navigation";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { FadeIn } from "../animations/FadeIn";
import { LineCard } from "./lines/LineCard";

export function LinesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getStepWidth = () => {
    const container = scrollRef.current;
    if (!container || !container.children[0]) return 320;
    const cardWidth = (container.children[0] as HTMLElement).offsetWidth;
    const gap = 20;
    return cardWidth + gap;
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const step = getStepWidth();
    const index = Math.round(scrollRef.current.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(index, 0), PRODUCT_LINES.length - 1));
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const step = getStepWidth();
    scrollRef.current.scrollTo({ left: index * step, behavior: "smooth" });
    setActiveIndex(index);
  };

  const nextSlide = () => scrollToIndex((activeIndex + 1) % PRODUCT_LINES.length);
  const prevSlide = () => scrollToIndex((activeIndex - 1 + PRODUCT_LINES.length) % PRODUCT_LINES.length);

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-ivory border-t border-beige/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <FadeIn direction="up" distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-14 pb-5 sm:pb-8 border-b border-beige/60">
            <div className="w-full max-w-none flex-1">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-px w-6 bg-beige" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-medium text-taupe whitespace-nowrap">
                  Tres propuestas · Tres estilos
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.625rem] xl:text-5xl font-normal leading-[1.12] text-charcoal tracking-tight lg:whitespace-nowrap">
                Elige el estilo que mejor acompaña{" "}
                <span className="italic text-burgundy">tu oficio.</span>
              </h2>
            </div>

            {/* Controles táctiles — solo en teléfonos (< 768px) */}
            <div className="flex items-center justify-between gap-4 w-full md:hidden">
              <span className="text-xs text-taupe font-light">
                Desliza para ver los 3 estilos
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-11 h-11 border border-beige hover:border-burgundy hover:text-burgundy flex items-center justify-center text-charcoal transition-colors bg-ivory cursor-pointer active:scale-95"
                  aria-label="Ver estilo anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-11 h-11 border border-beige hover:border-burgundy hover:text-burgundy flex items-center justify-center text-charcoal transition-colors bg-ivory cursor-pointer active:scale-95"
                  aria-label="Ver siguiente estilo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Carrusel en teléfono (< 768px) / Grilla 3 columnas desde tablet 768px (md:grid) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-3 gap-5 lg:gap-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-4 md:pb-0 px-4 sm:px-6 md:px-0 -mx-4 sm:-mx-6 md:mx-0 no-scrollbar"
        >
          {PRODUCT_LINES.map((line) => (
            <div
              key={line.id}
              className="w-[86vw] max-w-[360px] md:w-auto md:max-w-none shrink-0 md:shrink snap-center flex flex-col h-full"
            >
              <LineCard line={line} />
            </div>
          ))}
        </div>

        {/* Indicadores tipo puntada de costura en teléfono (< 768px) */}
        <div className="flex justify-center items-center mt-2 md:hidden">
          <div className="inline-flex items-center justify-center">
            {PRODUCT_LINES.map((line, idx) => (
              <button
                key={line.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className="py-3 px-[3px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy/40"
                aria-label={`Ir a ${line.name}`}
                aria-current={activeIndex === idx ? "true" : undefined}
              >
                <span
                  className={`block h-[3px] transition-[width,background-color] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    activeIndex === idx ? "w-6 bg-burgundy" : "w-2.5 bg-beige"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <FadeIn delay={0.2} direction="up" distance={12} className="mt-10 sm:mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 py-4 px-5 sm:px-6 bg-beige-light/30 border border-beige/70 text-xs text-taupe font-light max-w-2xl mx-auto">
            <span>¿Dudas sobre cuál línea elegir?</span>
            <a
              href={createWhatsAppLink({ type: "general" })}
              target="_blank"
              rel="noopener noreferrer"
              className="text-burgundy font-medium uppercase tracking-wider no-underline sm:underline hover:text-burgundy-deep transition-colors min-h-[40px] sm:min-h-0 inline-flex items-center justify-center text-center whitespace-nowrap"
            >
              <span className="sm:hidden">Conversa con nosotros</span>
              <span className="hidden sm:inline">Conversa con nosotros por WhatsApp</span>
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
