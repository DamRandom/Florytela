import React from "react";
import { PILLARS } from "@/lib/constants";
import { SectionHeading } from "../ui/SectionHeading";
import { FadeIn } from "../animations/FadeIn";

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-beige-light/40 border-y border-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mb-8 sm:mb-14">
          <SectionHeading
            eyebrow="Por qué Florytela"
            title="Lo que hace diferente a cada mandil"
            subtitle="Cuatro razones reales para elegir Florytela, más allá del diseño."
            align="left"
            className="mb-0"
          />
        </div>

        {/* Lista editorial vertical en móvil (< lg) / Grilla 4 tarjetas en escritorio (lg+) */}
        <div className="bg-ivory border border-beige/80 divide-y divide-beige/70 lg:bg-transparent lg:border-0 lg:divide-y-0 lg:grid lg:grid-cols-4 lg:gap-8">
          {PILLARS.map((pillar, idx) => (
            <FadeIn
              key={pillar.number}
              delay={idx * 0.06}
              direction="up"
              distance={14}
              className="h-full"
            >
              <article className="group h-full p-5 sm:p-6 lg:p-7 lg:bg-ivory lg:border lg:border-beige/80 lg:hover:border-burgundy/60 transition-all duration-300 lg:shadow-xs flex flex-col justify-between">
                <div>
                  {/* Acento editorial */}
                  <div className="flex items-center gap-2 mb-3.5 lg:mb-4">
                    <span className="w-5 h-px bg-burgundy group-hover:w-8 transition-all duration-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-burgundy" />
                  </div>

                  {/* Título */}
                  <h3 className="font-serif text-xl text-charcoal font-medium leading-snug group-hover:text-burgundy transition-colors duration-300">
                    {pillar.title}
                  </h3>

                  {/* Descripción */}
                  <p className="mt-2.5 text-sm text-charcoal/75 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                {/* Línea inferior — solo en tarjetas desktop */}
                <div className="hidden lg:block mt-5 pt-3 border-t border-beige/60">
                  <span className="block w-6 h-px bg-beige group-hover:w-full group-hover:bg-burgundy/40 transition-all duration-700" />
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}