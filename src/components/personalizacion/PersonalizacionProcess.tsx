import React from "react";
import { FadeIn } from "@/components/animations/FadeIn";

const ATELIER_STEPS = [
  {
    title: "Conversación inicial",
    desc: "Nos cuentas por WhatsApp tu oficio, la combinación de taller que te gustó y qué herramientas necesitas llevar a mano.",
  },
  {
    title: "Asesoría con Adriana",
    desc: "Definimos juntos silueta, telas disponibles, ubicación de bolsillos y detalles de bordado antes de iniciar el corte.",
  },
  {
    title: "Confección en Lima",
    desc: "Cada pieza se traza y confecciona en nuestro taller con costuras reforzadas y revisión manual de acabados.",
  },
  {
    title: "Entrega a tu puerta",
    desc: "Coordinamos el envío a cualquier distrito de Lima Metropolitana o a provincias en todo el Perú.",
  },
];

export function PersonalizacionProcess() {
  return (
    <section className="py-16 sm:py-24 bg-cream/35 border-b border-beige/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start text-left max-w-2xl mb-10 sm:mb-14">
          <FadeIn delay={0.05} direction="up" distance={14}>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-beige" />
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-burgundy">
                Proceso en Atelier
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} direction="up" distance={18}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-charcoal">
              Cómo toma forma{" "}
              <span className="italic text-burgundy">tu mandil</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.18} direction="up" distance={16}>
            <p className="mt-4 text-base text-charcoal/75 font-light leading-relaxed">
              Un acompañamiento directo y cercano, guiado paso a paso por Adriana
              Martínez sin intermediarios.
            </p>
          </FadeIn>
        </div>

        {/* Banda editorial limpia sin numeración */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-beige divide-y sm:divide-y-0 sm:gap-px bg-beige">
          {ATELIER_STEPS.map((step, idx) => (
            <FadeIn key={step.title} delay={idx * 0.06} direction="up" distance={14}>
              <div className="h-full bg-ivory p-7 sm:p-8 flex flex-col justify-start">
                <span className="block w-7 h-px bg-burgundy/65 mb-5" />
                <h3 className="font-serif text-xl text-charcoal font-medium mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
