import React from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { AtelierPattern } from "@/components/ui/AtelierPattern";

const CAPABILITIES = [
  {
    title: "Silueta y caída ergonómica",
    subtitle: "Diseñado para jornadas continuas",
    description:
      "Definimos la estructura adecuada para tu forma de trabajar: espalda cruzada en X que libera el cuello, pechera clásica con correas regulables o mandil medio de sala y barra.",
    points: [
      "Espalda cruzada en X sin tensión cervical",
      "Pechera clásica con hebillas metálicas regulables",
      "Largo y ancho ajustados a tu contextura",
    ],
  },
  {
    title: "Combinaciones cromáticas de taller",
    subtitle: "Telas reales seleccionadas en atelier",
    description:
      "Trabajamos con textiles nobles en stock de taller — sarga, ripstop técnico y mezclas de algodón — combinando cuerpo, paneles y bolsillos en contraste equilibrado.",
    points: [
      "Paneles verticales y bolsillos en contraste",
      "Pespuntes al tono o en contratono",
      "Textiles resistentes al lavado frecuente",
    ],
  },
  {
    title: "Bolsillos según tu oficio",
    subtitle: "Cada herramienta en su lugar exacto",
    description:
      "Configuramos los compartimentos según lo que usas en cada turno: presillas para paño de barista, ranuras para pinzas, termómetros, tijeras o libreta de comandas.",
    points: [
      "Presilla lateral para paño o microfibra",
      "Divisiones específicas para herramientas de precisión",
      "Refuerzos en todos los puntos de tracción",
    ],
  },
  {
    title: "Bordado de identidad y marca",
    subtitle: "Acabado de alta definición",
    description:
      "Integramos tu logotipo corporativo, monograma o nombre mediante bordado computarizado resistente al uso diario, disponible desde una sola unidad.",
    points: [
      "Hilos duraderos que conservan su color",
      "Ubicación en pechera, bolsillo o detalle lateral",
      "Validación previa antes de confeccionar",
    ],
  },
];

export function PersonalizacionCapabilities() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-ivory border-b border-beige/70">
      <AtelierPattern variant="arc-top-right" intensity="subtle" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start text-left max-w-2xl mb-10 sm:mb-14">
          <FadeIn delay={0.05} direction="up" distance={14}>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-beige" />
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-burgundy">
                Confección a Medida
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} direction="up" distance={18}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-charcoal">
              Qué puedes definir{" "}
              <span className="italic text-burgundy">en tu mandil</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.18} direction="up" distance={16}>
            <p className="mt-4 text-base text-charcoal/75 font-light leading-relaxed">
              Personalizar va más allá de añadir un logotipo: adaptamos ergonomía,
              materiales y compartimentos para acompañar tu ritmo de trabajo.
            </p>
          </FadeIn>
        </div>

        {/* Móvil: fila horizontal con peek / Tablet y escritorio: grilla editorial 2 columnas */}
        <div className="flex md:grid md:grid-cols-2 gap-3.5 md:gap-px overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-6 md:scroll-pl-0 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar md:border md:border-beige md:bg-beige">
          {CAPABILITIES.map((item, idx) => (
            <FadeIn
              key={item.title}
              delay={idx * 0.06}
              direction="up"
              distance={14}
              className="w-[82vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 md:shrink snap-start"
            >
              <article className="h-full bg-ivory border border-beige md:border-0 p-6 sm:p-7 md:p-9 flex flex-col justify-between">
                <div>
                  <span className="block w-6 h-px bg-burgundy/70 mb-5" />

                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium">
                    {item.title}
                  </h3>

                  <span className="block text-[10px] uppercase tracking-[0.2em] text-taupe font-medium mt-1.5 mb-4">
                    {item.subtitle}
                  </span>

                  <p className="text-sm text-charcoal/75 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-beige/60 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-xs text-charcoal/80 font-light"
                    >
                      <span className="w-3 h-px bg-burgundy/60 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
