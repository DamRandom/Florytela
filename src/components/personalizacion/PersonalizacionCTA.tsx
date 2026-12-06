import React from "react";
import Link from "next/link";
import { AtelierPattern } from "@/components/ui/AtelierPattern";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function PersonalizacionCTA() {
  const whatsappHref = createWhatsAppLink({
    type: "custom",
    customNotes:
      "Hola Adriana, estuve viendo la Línea Personalización y me gustaría conversar sobre un mandil a medida.",
  });

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-burgundy text-ivory">
      <AtelierPattern variant="minimal-ring" tone="burgundy" intensity="subtle" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-px w-6 bg-beige/40" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-beige font-medium">
            Atelier Florytela · Lima, Perú
          </span>
          <span className="h-px w-6 bg-beige/40" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight text-ivory sm:whitespace-nowrap">
          ¿Tienes una idea <span className="italic text-beige">en mente?</span>
        </h2>

        <p className="mt-4 text-sm sm:text-base text-ivory/80 font-light leading-relaxed max-w-xl mx-auto">
          Conversemos directamente por WhatsApp. Te asesoramos sobre siluetas,
          combinaciones disponibles en taller y distribución de bolsillos para tu oficio.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md mx-auto">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-ivory text-burgundy hover:bg-cream px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 text-center"
          >
            Conversar por WhatsApp
          </a>

          <Link
            href="/catalogo"
            className="inline-flex items-center justify-center border border-ivory/30 hover:border-ivory/70 text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 text-center"
          >
            Ver catálogo
          </Link>
        </div>

        <div className="mt-10 pt-6 border-t border-ivory/15 flex items-center justify-center gap-5 text-[10px] uppercase tracking-[0.22em] text-ivory/65">
          <Link href="/linea/fast" className="hover:text-ivory transition-colors">
            Explorar Línea Fast
          </Link>
          <span className="w-1 h-1 rounded-full bg-ivory/30" />
          <Link href="/linea/deluxe" className="hover:text-ivory transition-colors">
            Explorar Línea Deluxe
          </Link>
        </div>
      </div>
    </section>
  );
}
