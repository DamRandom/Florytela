"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Scissors,
  Layers,
  Ruler,
  CheckCircle2,
  Check,
  MessageCircle,
  Coffee,
  Utensils,
  Eye,
  ShieldCheck,
  Palette,
  Users,
  ChevronRight,
} from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

/* ─── WHATSAPP HELPERS ─── */

const defaultWhatsAppUrl = createWhatsAppLink({
  type: "custom",
  customNotes:
    "Hola Adriana 👋 Quiero personalizar mi mandil en el taller Florytela. Quisiera recibir tu asesoría sobre modelos, colores y bolsillos para mi oficio.",
});

function getPaletteWhatsAppUrl(paletteName: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana 👋 Me encantó la combinación "${paletteName}" de la Línea Personalización. Quisiera cotizar un mandil con esta combinación y asesoría para mi oficio.`,
  });
}

function getTradeWhatsAppUrl(tradeName: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana 👋 Trabajo como ${tradeName} y quisiera confeccionar un mandil con bolsillos y distribución personalizada para mis herramientas de trabajo.`,
  });
}

/* ─── DATA: PALETAS DE TALLER (6 COMBINACIONES REALES) ─── */

interface BespokePalette {
  id: string;
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  image: string;
  swatches: { name: string; hex: string; role: string }[];
  recommendedTrades: string[];
  description: string;
  vibe: string;
}

const BESPOKE_PALETTES: BespokePalette[] = [
  {
    id: "burgundy-cream",
    name: "Burgundy & Cream",
    tagline: "Carácter Insignia · Calidez · Distinción Contemporánea",
    primaryColor: "#47171B",
    secondaryColor: "#CBB194",
    image: "/images/custom/Burgundy Cream.png",
    swatches: [
      { name: "Borgoña Florytela", hex: "#47171B", role: "Cuerpo principal y tirantes" },
      { name: "Crema Natural", hex: "#CBB194", role: "Paneles de contraste y bolsillos" },
    ],
    recommendedTrades: ["Baristas de especialidad", "Sommeliers", "Cafés de autor"],
    description:
      "El tono borgoña insignia de Florytela aporta profundidad y carácter gastronómico, mientras que el crema suaviza la pieza con luz y equilibrio. El contraste vertical estiliza la postura durante el servicio.",
    vibe: "Cálido, refinado y de autor",
  },
  {
    id: "olive-cream",
    name: "Oliva & Crema",
    tagline: "Carácter Botánico · Frescura Orgánica · Equilibrio Natural",
    primaryColor: "#4A4A27",
    secondaryColor: "#CBB194",
    image: "/images/custom/OliveCream.png",
    swatches: [
      { name: "Verde Oliva", hex: "#4A4A27", role: "Base dominante del mandil" },
      { name: "Crema Tostado", hex: "#CBB194", role: "Bolsillos frontales y presillas" },
    ],
    recommendedTrades: ["Cafeterías botánicas", "Panaderías artesanales", "Floristas"],
    description:
      "Inspirado en la botánica y los ingredientes de origen. El verde oliva transmite serenidad y respeto por los insumos, complementado con crema para un acabado orgánico y pulcro.",
    vibe: "Natural, artesanal y fresco",
  },
  {
    id: "chocolate-cream",
    name: "Chocolate & Crema",
    tagline: "Cacao Tostado · Tradición Pastelera · Dulzura Visual",
    primaryColor: "#4A2418",
    secondaryColor: "#CBB194",
    image: "/images/custom/Chocklate Cream.png",
    swatches: [
      { name: "Chocolate Intenso", hex: "#4A2418", role: "Cuerpo y pechera" },
      { name: "Crema Lino", hex: "#CBB194", role: "Compartimentos de herramientas" },
    ],
    recommendedTrades: ["Pasteleros & Reposteros", "Chocolatier", "Bartenders clásicos"],
    description:
      "Evoca los aromas a cacao puro y masa horneada. Un contraste cálido de alto impacto que disimula el desgaste diario sin perder ni un ápice de elegancia.",
    vibe: "Gourmet, noble y acogedor",
  },
  {
    id: "chocolate-black",
    name: "Chocolate & Negro",
    tagline: "Fuerza Sobria · Contraste Firme · Actitud Brasserie",
    primaryColor: "#4A2418",
    secondaryColor: "#1A1A1A",
    image: "/images/custom/ChocklateBlack.png",
    swatches: [
      { name: "Chocolate Espresso", hex: "#4A2418", role: "Paneles laterales y base" },
      { name: "Negro Carbón", hex: "#1A1A1A", role: "Pechera central y bolsillos" },
    ],
    recommendedTrades: ["Parrillas gourmet & Asadores", "Tostadurías", "Brasseries"],
    description:
      "Una combinación de peso y presencia. El carbón y el chocolate oscuro forman una sinergia pensada para soportar jornadas intensas junto a fuego, brasas y molienda de café.",
    vibe: "Sobrio, contundente y técnico",
  },
  {
    id: "navy-grey",
    name: "Azul Marino & Gris",
    tagline: "Precisión Urbana · Estética Industrial · Limpieza Absoluta",
    primaryColor: "#172D4D",
    secondaryColor: "#D8D8D5",
    image: "/images/custom/Navy Grey.png",
    swatches: [
      { name: "Azul Marino Técnico", hex: "#172D4D", role: "Base resistente a manchas" },
      { name: "Gris Perla", hex: "#D8D8D5", role: "Bolsillos frontales y acentos" },
    ],
    recommendedTrades: ["Barberos & Estilistas", "Mixología de autor", "Brigadas modernas"],
    description:
      "Líneas limpias inspiradas en la sastrería británica y el diseño industrial. El contraste entre el azul marino profundo y el gris perla proyecta modernidad, rigor y nitidez.",
    vibe: "Moderno, urbano y estructurado",
  },
  {
    id: "terracotta-beige",
    name: "Terracota & Beige",
    tagline: "Tierra Viva · Calidez Mediterránea · Espíritu de Taller",
    primaryColor: "#A85338",
    secondaryColor: "#D4BA9E",
    image: "/images/custom/Terracotta Beige.png",
    swatches: [
      { name: "Terracota Arcilla", hex: "#A85338", role: "Cuerpo y pechera" },
      { name: "Beige Arena", hex: "#D4BA9E", role: "Paneles y ribetes de costura" },
    ],
    recommendedTrades: ["Ceramistas & Escultores", "Cocina de autor", "Bistrós rústicos"],
    description:
      "Pigmentos terrosos que celebran el trabajo manual con materiales vivos. Aporta una vibra artística y luminosa que conecta inmediatamente con el comensal o visitante.",
    vibe: "Orgánico, expresivo y artesano",
  },
];

/* ─── DATA: LAS 4 LIBERTADES DE PERSONALIZACIÓN ─── */

const CUSTOM_FREEDOMS = [
  {
    number: "01",
    title: "Silueta y Caída Ergonómica",
    subtitle: "Diseñado para jornadas de 8 a 12 horas continuas",
    description:
      "Olvídate de la fatiga en el cuello. Diseñamos la silueta adecuada para tu forma de moverte: espalda cruzada en X con reparto de peso en hombros, pechera tradicional con correas ajustables o mandil medio bistrot.",
    features: [
      "Espalda cruzada en X (sin tensión cervical)",
      "Pechera clásica con hebillas regulables",
      "Mandil medio / Bistrot para sala y barra",
      "Largo y ancho adaptado a tu contextura",
    ],
    icon: Ruler,
  },
  {
    number: "02",
    title: "Combinación Cromática Libre",
    subtitle: "Paneles, bolsillos y contrastes en los tonos de tu marca",
    description:
      "A diferencia de un mandil genérico monocolor, aquí tú defines la paleta. Puedes combinar dos tonos en bloques verticales, destacar los bolsillos en contraste o solicitar un color exacto que represente la identidad de tu negocio.",
    features: [
      "Diseños bicolor en bloques verticales o diagonales",
      "Bolsillos y presillas en contraste textil",
      "Costuras y pespuntes al tono o contratono",
      "Telas sarga, ripstop técnico o lino pesado",
    ],
    icon: Palette,
  },
  {
    number: "03",
    title: "Bolsillos a la Medida de tu Oficio",
    subtitle: "Cada herramienta en su lugar exacto de alcance",
    description:
      "Un barista no usa las mismas herramientas que un chef o un barbero. Confeccionamos compartimentos específicos probados en jornadas reales para que nunca pierdas un segundo buscando tu equipo.",
    features: [
      "Presilla de cuero o textil para paño microfibra",
      "Ranuras milimétricas para pinzas, termómetros y plumas",
      "Bolsillo seguro para libreta de comandas o celular",
      "Costuras con remate bartack en puntos de tensión",
    ],
    icon: Layers,
  },
  {
    number: "04",
    title: "Bordado de Identidad & Marca",
    subtitle: "Bordado computarizado milimétrico e indeleble",
    description:
      "Integramos tu logotipo corporativo, tu monograma o tu nombre con hilos de alta densidad. El bordado no se decolora con el lavado frecuente ni se desprende con la fricción del trabajo diario.",
    features: [
      "Hilos resistentes a altas temperaturas y lavado continuo",
      "Ubicación en pechera, bolsillo o cinta trasera",
      "Ajuste milimétrico de proporciones con mockup previo",
      "Confección disponible desde 1 sola pieza",
    ],
    icon: Scissors,
  },
];

/* ─── DATA: CONFIGURACIONES POR OFICIO ─── */

const TRADES_STUDY = [
  {
    trade: "Baristas & Coffee Shops",
    icon: Coffee,
    details:
      "Presilla lateral para paño de vaporizador, bolsillo angosto para termómetro/cuchara de cata y división superior para temporizador.",
    quote: "«En la barra cada segundo cuenta. Tener el paño y el termómetro en el lugar exacto sin que pesen al cuello cambió mi ritmo de trabajo.»",
  },
  {
    trade: "Chefs, Cocina & Pastelería",
    icon: Utensils,
    details:
      "Pechera reforzada, bolsillos térmicos para pinzas de emplatado, libreta de recetas y tirantes cruzados que liberan la espalda en jornadas intensas.",
    quote: "«La resistencia a las manchas y la caída del mandil reflejan la seriedad de nuestra cocina frente a los clientes en la barra abierta.»",
  },
  {
    trade: "Barberos & Barber Shops",
    icon: Scissors,
    details:
      "Ranuras ajustadas para tijeras de degrafilado, peines de corte y navaja de afeitar, protegidas con doble capa para evitar perforaciones accidentales.",
    quote: "«Diseñamos mandiles oscuros con detalles en contraste para todo el equipo. Los clientes siempre comentan lo profesionales que lucen.»",
  },
  {
    trade: "Ceramistas & Artesanos",
    icon: Sparkles,
    details:
      "Faldón con abertura central para trabajar cómodo en el torno de alfarero, bolsillos amplios para herramientas de modelado y cinta métrica.",
    quote: "«El mandil soporta agua, barro y arcilla todos los días. El calce es perfecto y no limita mis movimientos al modelar.»",
  },
];

/* ─── DATA: PASOS DE TALLER CON ADRIANA MARTÍNEZ ─── */

const BESPOKE_STEPS = [
  {
    num: "01",
    title: "La Conversación",
    subtitle: "Cuéntanos tu oficio y tu visión",
    desc: "Escríbenos por WhatsApp con tu idea, fotos de referencia o los colores de tu marca. No necesitas tener todo resuelto: partimos de tu intención.",
  },
  {
    num: "02",
    title: "Asesoría con Adriana",
    subtitle: "Definición técnica de bolsillos y telas",
    desc: "Adriana Martínez te asesora directamente en qué tipo de silueta te conviene, cómo ubicar cada bolsillo según tus herramientas y qué combinación cromática resalta tu marca.",
  },
  {
    num: "03",
    title: "Aprobación de Muestra",
    subtitle: "Validación digital antes de cortar",
    desc: "Validamos contigo el esquema de colores, dimensiones y el diseño digital de tu bordado de logotipo para asegurarnos de que todo sea exacto.",
  },
  {
    num: "04",
    title: "Confección en Taller Propio",
    subtitle: "Corte manual en Lima",
    desc: "Cada pieza se corta y confecciona a mano en nuestro taller con costuras industriales reforzadas, remates bartack y textiles seleccionados de alta densidad.",
  },
  {
    num: "05",
    title: "Entrega a tu Puerta",
    subtitle: "Listo para acompañar tu jornada",
    desc: "Despachamos de forma segura a cualquier distrito de Lima Metropolitana y provincias a nivel nacional. Tu mandil llega planchado y listo para el servicio.",
  },
];

/* ─── DATA: COMPARATIVA DE DECISIÓN ─── */

const COMPARISON_TIERS = [
  {
    id: "fast",
    name: "01 · Fast",
    subtitle: "Esencial & Ágil",
    tone: "Para quien necesita resolver de inmediato",
    badge: "Modelos Prediseñados",
    points: [
      "Modelos ya estructurados y probados",
      "Eliges el color de tela disponible",
      "Bolsillos estándar de trabajo",
      "Sin bordado personalizado",
      "Tiempo de confección más ágil",
    ],
    borderClass: "border-beige/70",
    bgClass: "bg-ivory",
    buttonText: "Ver Línea Fast",
    href: "/linea/fast",
    highlight: false,
  },
  {
    id: "personalizacion",
    name: "02 · Personalización",
    subtitle: "Taller Insignia Florytela",
    tone: "La opción central: a tu medida exacta",
    badge: "Libertad Creativa Total",
    points: [
      "Diseño desde cero según tu oficio",
      "Combinaciones bicolores y contrastes",
      "Bolsillos ubicados para tus herramientas",
      "Bordado de tu logo computarizado",
      "Asesoría directa con Adriana Martínez",
      "Disponible desde 1 sola pieza sin mínimos",
    ],
    borderClass: "border-burgundy ring-2 ring-burgundy/25 shadow-lg",
    bgClass: "bg-[#FDFBF7]",
    buttonText: "Diseñar con Adriana",
    href: defaultWhatsAppUrl,
    isExternal: true,
    highlight: true,
  },
  {
    id: "deluxe",
    name: "03 · Deluxe",
    subtitle: "Alta Costura de Autor",
    tone: "La máxima expresión de lujo textil",
    badge: "Fibras Nobles & Cuero",
    points: [
      "Lino europeo y sarga de bambú",
      "Cuero vegetal de primera selección",
      "Herrajes macizos en latón y bronce",
      "Patronaje exclusivo de alta sastrería",
      "Presentación premium de colección",
    ],
    borderClass: "border-burgundy/40",
    bgClass: "bg-[#FDFCF9]",
    buttonText: "Ver Línea Deluxe",
    href: "/linea/deluxe",
    highlight: false,
  },
];

/* ─── DATA: TESTIMONIOS ─── */

const TESTIMONIALS = [
  {
    quote:
      "Adriana entendió exactamente la posición que necesitaba para mi cuchara de cata y el paño de la máquina de espresso. Llevo 8 meses usándolo a diario y las costuras siguen intactas.",
    author: "Carlos Morales",
    trade: "Barista Head & Tostador",
    location: "Barranco, Lima",
  },
  {
    quote:
      "Mandamos a hacer 8 mandiles bicolores en Terracota & Beige con el logo bordado de nuestra panadería. La atención personalizada de Adriana marcó toda la diferencia. Se ven increíbles.",
    author: "Valeria Ríos",
    trade: "Co-fundadora de Masa Madre",
    location: "Miraflores, Lima",
  },
  {
    quote:
      "La espalda cruzada en X fue la salvación para mis dolores de cuello. El mandil se siente ligero pero a la vez muy firme y resistente al agua y las manchas de tinte.",
    author: "Renato Dávila",
    trade: "Director de Barbería",
    location: "San Isidro, Lima",
  },
];

/* ─── COMPONENT: HERO ATELIER ─── */

function HeroSection() {
  const [activePhoto, setActivePhoto] = useState<"complete" | "detail">("complete");

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] pt-20 sm:pt-24 pb-16 sm:pb-20 border-b border-burgundy/15">
      {/* Fondo editorial cálido */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Patrón de puntos sutil de sastrería */}
        <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#550B14_1px,transparent_1px)] bg-size-[28px_28px]" />

        {/* Resplandores ambientales cálidos de taller */}
        <div className="absolute top-10 right-1/4 w-96 h-96 rounded-full bg-burgundy/6 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#E8E2DB]/60 blur-3xl" />

        {/* Arco sutil de compás de patronaje */}
        <div className="hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-burgundy/10 pointer-events-none" />
        <div className="hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-dashed border-burgundy/15 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Barra superior de jerarquía editorial idéntica a la tarjeta 02 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-[#FBF7F3] border border-burgundy/25 shadow-xs mb-8"
        >
          <span className="font-serif text-base text-burgundy font-medium">02</span>
          <span className="h-3 w-px bg-burgundy/30" />
          <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-charcoal">
            Taller Insignia
          </span>
          <span className="h-3 w-px bg-burgundy/30" />
          <span className="text-[9.5px] uppercase tracking-[0.16em] text-burgundy font-medium bg-burgundy/10 px-2 py-0.5">
            A Tu Medida · Confección desde 1 Pieza
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna Izquierda: Mensaje Central */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl md:text-5.5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-charcoal mb-6"
            >
              Tu visión, tus colores,
              <br />
              tus herramientas.
              <br />
              <span className="italic text-burgundy font-light">
                Confeccionado a tu medida.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-base sm:text-lg text-charcoal/75 font-light leading-relaxed mb-8 max-w-2xl"
            >
              La propuesta insignia de Florytela. No adaptamos un catálogo rígido:
              partimos de una conversación directa con{" "}
              <strong className="font-medium text-charcoal">Adriana Martínez</strong>{" "}
              para diagramar bolsillos según tu oficio real, combinar los colores de tu marca y
              bordar tu logotipo con precisión milimétrica. Todo disponible{" "}
              <span className="font-medium text-burgundy">desde una sola pieza</span>.
            </motion.p>

            {/* Badges de características destacadas de atelier */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-9 pt-2 border-t border-burgundy/15 max-w-xl"
            >
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Colores & paneles libres
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Bolsillos configurables
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Bordado de logotipo
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Sin pedido mínimo (1 pieza)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Asesoría personalizada
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                <span className="text-xs text-charcoal/80 font-light">
                  Taller propio en Lima
                </span>
              </div>
            </motion.div>

            {/* Botones de acción principal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-burgundy hover:bg-burgundy-deep text-ivory px-7 py-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-md active:scale-[0.98] border border-burgundy text-center"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Diseñar por WhatsApp con Adriana</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#estudio-paletas"
                className="inline-flex items-center justify-center gap-2 bg-[#FBF7F3] hover:bg-beige-light/50 text-charcoal px-6 py-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 border border-burgundy/25 text-center active:scale-[0.98]"
              >
                <Palette className="w-3.5 h-3.5 text-burgundy" />
                <span>Ver combinaciones de taller</span>
              </a>
            </motion.div>

            {/* Selector de navegación rápida entre las 3 líneas */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-taupe/70"
            >
              <Link
                href="/linea/fast"
                className="hover:text-charcoal transition-colors underline underline-offset-4"
              >
                01 Fast (Prediseñado)
              </Link>
              <span className="w-1 h-1 rounded-full bg-burgundy/40" />
              <span className="font-semibold text-burgundy">
                02 Personalización (A Medida)
              </span>
              <span className="w-1 h-1 rounded-full bg-burgundy/40" />
              <Link
                href="/linea/deluxe"
                className="hover:text-charcoal transition-colors underline underline-offset-4"
              >
                03 Deluxe (Alta Costura)
              </Link>
            </motion.div>
          </div>

          {/* Columna Derecha: Escaparate Interactivo de Taller con Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative bg-[#FDFBF7] border border-burgundy/30 shadow-xl overflow-hidden">
              {/* Barra superior del escaparate */}
              <div className="px-4 py-3 bg-[#FBF7F3] border-b border-burgundy/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-burgundy animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal">
                    Atelier Muestra Real
                  </span>
                </div>

                {/* Controles de vista interactivos */}
                <div className="flex items-center gap-1 bg-ivory p-0.5 border border-burgundy/20 text-[10px]">
                  <button
                    onClick={() => setActivePhoto("complete")}
                    className={`px-2.5 py-1 transition-all cursor-pointer font-medium ${
                      activePhoto === "complete"
                        ? "bg-burgundy text-ivory shadow-xs"
                        : "text-taupe hover:text-charcoal"
                    }`}
                  >
                    Silueta Completa
                  </button>
                  <button
                    onClick={() => setActivePhoto("detail")}
                    className={`px-2.5 py-1 transition-all cursor-pointer font-medium ${
                      activePhoto === "detail"
                        ? "bg-burgundy text-ivory shadow-xs"
                        : "text-taupe hover:text-charcoal"
                    }`}
                  >
                    Detalle Textil
                  </button>
                </div>
              </div>

              {/* Imagen Interactiva */}
              <div className="relative aspect-4/5 w-full bg-beige-light/30 overflow-hidden">
                <AnimatePresence mode="wait">
                  {activePhoto === "complete" ? (
                    <motion.div
                      key="photo-complete"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src="/images/personlize/complete.png"
                        alt="Mandil confeccionado a medida en Florytela"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="photo-detail"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src="/images/personlize/close-up.png"
                        alt="Detalle de costura y acabados del mandil personalizado"
                        fill
                        sizes="(max-width: 768px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Gradiente inferior para legibilidad */}
                <div className="absolute inset-0 bg-linear-to-t from-charcoal/60 via-transparent to-transparent pointer-events-none" />

                {/* Etiquetas flotantes sobre la foto */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-ivory pointer-events-none">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-ivory/90">
                      {activePhoto === "complete"
                        ? "Pechera con distribución ergonómica"
                        : "Costuras industriales reforzadas"}
                    </span>
                    <span className="text-[9px] bg-burgundy/90 text-ivory px-2 py-0.5 tracking-widest font-mono">
                      100% PERSONALIZADO
                    </span>
                  </div>
                  <p className="text-xs text-ivory/80 font-light">
                    {activePhoto === "complete"
                      ? "Cada bolsillo colocado a la altura exacta de tu mano."
                      : "Remates dobles para soportar tracción continua."}
                  </p>
                </div>
              </div>

              {/* Pie de foto de taller */}
              <div className="p-4 bg-[#FBF7F3] border-t border-burgundy/15 flex items-center justify-between text-[11px] text-charcoal/70">
                <span>Confeccionado en nuestro taller de Lima</span>
                <span className="font-serif italic text-burgundy text-sm">
                  Florytela Atelier
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: ESTUDIO DE PALETAS INTERACTIVO ─── */

function PaletteStudioSection() {
  const [selectedPalette, setSelectedPalette] = useState<BespokePalette>(
    BESPOKE_PALETTES[0]
  );

  return (
    <section
      id="estudio-paletas"
      className="py-18 sm:py-28 bg-[#FDFBF7] border-b border-burgundy/15 relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado editorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-burgundy/20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-burgundy" />
              <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy">
                Estudio de Paletas & Telas de Taller
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-charcoal">
              Explora combinaciones reales{" "}
              <br className="hidden sm:block" />
              <span className="italic text-burgundy font-light">
                para tu identidad.
              </span>
            </h2>
          </div>

          <p className="text-sm text-charcoal/70 font-light leading-relaxed max-w-md md:text-right">
            En la Línea Fast solo eliges un color base predeterminado. En
            Personalización puedes{" "}
            <strong className="font-medium text-charcoal">
              combinar dos o más tonos en contraste
            </strong>{" "}
            para pechera, bolsillos y tirantes.
          </p>
        </div>

        {/* Selector interactivo de las 6 paletas */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-10">
          {BESPOKE_PALETTES.map((palette) => {
            const isSelected = selectedPalette.id === palette.id;
            return (
              <button
                key={palette.id}
                onClick={() => setSelectedPalette(palette)}
                className={`p-3 text-left transition-all duration-300 border flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "bg-[#FAF6EE] border-burgundy shadow-md ring-1 ring-burgundy/30"
                    : "bg-[#FAF8F5] border-beige/60 hover:border-burgundy/40 hover:bg-[#FDFBF7]"
                }`}
              >
                {/* Muestras de color en círculos */}
                <div className="flex items-center gap-1.5 mb-3">
                  <span
                    className="w-4 h-4 rounded-full border border-charcoal/15 shadow-2xs"
                    style={{ backgroundColor: palette.primaryColor }}
                  />
                  <span
                    className="w-4 h-4 rounded-full border border-charcoal/15 shadow-2xs"
                    style={{ backgroundColor: palette.secondaryColor }}
                  />
                  {isSelected && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-burgundy" />
                  )}
                </div>

                <div>
                  <h4
                    className={`font-serif text-sm leading-tight transition-colors ${
                      isSelected ? "text-burgundy font-medium" : "text-charcoal"
                    }`}
                  >
                    {palette.name}
                  </h4>
                  <span className="text-[9px] uppercase tracking-wider text-taupe/80 block mt-1 line-clamp-1">
                    {palette.vibe}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Escenario de Muestra de la Paleta Seleccionada */}
        <div className="bg-[#FAF8F5] border border-burgundy/25 p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Foto del modelo con esa paleta */}
            <div className="lg:col-span-5 relative">
              <div
                className="relative aspect-3/4 sm:aspect-4/5 w-full overflow-hidden border border-burgundy/20 shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${selectedPalette.primaryColor}22 0%, ${selectedPalette.secondaryColor}33 100%)`,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPalette.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 flex items-center justify-center p-4"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={selectedPalette.image}
                        alt={`Mandil en combinación ${selectedPalette.name}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-contain object-center"
                        priority
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Badge flotante inferior */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 border border-beige/60 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-taupe font-medium block">
                      Florytela Atelier
                    </span>
                    <span className="font-serif text-sm text-charcoal font-medium">
                      {selectedPalette.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: selectedPalette.primaryColor }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: selectedPalette.secondaryColor }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Ficha técnica y cromática */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPalette.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-burgundy font-semibold">
                      Composición Cromática
                    </span>
                    <span className="h-px w-8 bg-burgundy/40" />
                    <span className="text-[10px] uppercase tracking-wider text-taupe">
                      {selectedPalette.vibe}
                    </span>
                  </div>

                  <h3 className="font-serif text-2.5xl sm:text-3xl lg:text-4xl text-charcoal font-normal mb-2">
                    {selectedPalette.name}
                  </h3>

                  <p className="font-serif italic text-base text-taupe mb-6">
                    «{selectedPalette.tagline}»
                  </p>

                  <p className="text-sm text-charcoal/75 leading-relaxed font-light mb-8">
                    {selectedPalette.description}
                  </p>

                  {/* Swatches Desglosados */}
                  <div className="mb-8">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-taupe font-medium block mb-3">
                      Desglose de Piezas
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedPalette.swatches.map((swatch, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3 bg-[#FDFBF7] border border-beige/60"
                        >
                          <span
                            className="w-7 h-7 rounded-full shrink-0 border border-charcoal/20 shadow-2xs"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div>
                            <span className="text-xs font-medium text-charcoal block">
                              {swatch.name}
                            </span>
                            <span className="text-[11px] text-taupe font-light">
                              {swatch.role}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Oficios Recomendados */}
                  <div className="mb-9">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-taupe font-medium block mb-2.5">
                      Ideal para tu proyecto:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedPalette.recommendedTrades.map((trade, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] bg-burgundy/10 text-burgundy px-3 py-1 border border-burgundy/20 font-medium"
                        >
                          {trade}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Acciones directas para esta combinación */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-6 border-t border-burgundy/15">
                    <a
                      href={getPaletteWhatsAppUrl(selectedPalette.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-burgundy hover:bg-burgundy-deep text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-xs active:scale-[0.98] text-center"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Cotizar combinación {selectedPalette.name}</span>
                    </a>

                    <span className="text-xs text-taupe font-light text-center sm:text-left">
                      ¿Tienes otra idea de color? Buscamos el tono exacto para ti.
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: LAS 4 LIBERTADES DE PERSONALIZACIÓN ─── */

function CustomFreedomsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-burgundy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-burgundy" />
            <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy">
              Arquitectura de Taller
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-charcoal">
            Las 4 libertades{" "}
            <span className="italic text-burgundy font-light">
              al diseñar tu mandil.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-charcoal/70 font-light leading-relaxed">
            Personalizar no es solo estampar un logo. En Florytela rediseñamos la
            ergonomía, la distribución de peso y los compartimentos de trabajo
            para que el mandil sea una extensión natural de tus manos.
          </p>
        </div>

        {/* Grid de 4 Pilares Editoriales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CUSTOM_FREEDOMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#FDFBF7] border border-burgundy/25 p-7 sm:p-9 flex flex-col justify-between group hover:border-burgundy/60 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-beige/60">
                    <span className="font-serif text-3xl text-burgundy font-normal leading-none select-none">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy group-hover:bg-burgundy group-hover:text-ivory transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium mb-1.5">
                    {item.title}
                  </h3>

                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy font-medium mb-4">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-charcoal/75 leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-beige/60 space-y-2">
                  {item.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-center gap-2 text-xs text-charcoal/80 font-light"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-burgundy shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: ESTUDIO POR OFICIO ─── */

function TradesStudySection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FDFBF7] border-b border-burgundy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy block mb-2">
              Ergonomía Aplicada
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal">
              Bolsillos pensados{" "}
              <span className="italic text-burgundy font-light">
                para tu oficio diario.
              </span>
            </h2>
          </div>
          <p className="text-sm text-charcoal/70 font-light leading-relaxed max-w-sm md:text-right">
            Dinos qué herramientas utilizas en cada turno y las ubicaremos para
            que nunca choquen entre sí.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRADES_STUDY.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#FAF8F5] border border-burgundy/20 p-6 flex flex-col justify-between group hover:border-burgundy/60 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>

                  <h3 className="font-serif text-lg text-charcoal font-medium mb-3">
                    {item.trade}
                  </h3>

                  <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-light mb-5">
                    {item.details}
                  </p>
                </div>

                <div>
                  <blockquote className="font-serif italic text-xs text-taupe border-l-2 border-burgundy/40 pl-3 py-1 mb-5">
                    {item.quote}
                  </blockquote>

                  <a
                    href={getTradeWhatsAppUrl(item.trade)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-burgundy hover:text-burgundy-deep transition-colors"
                  >
                    <span>Configurar para mi oficio</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: PROCESO DE TALLER CON ADRIANA ─── */

function ProcessSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-burgundy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy block mb-3">
            El Viaje de Confección
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal">
            Cómo cobra vida{" "}
            <span className="italic text-burgundy font-light">
              tu mandil a medida.
            </span>
          </h2>
          <p className="mt-3 text-sm text-charcoal/70 font-light leading-relaxed">
            Un proceso cercano, sin trámites impersonales y guiado paso a paso por
            Adriana Martínez en Lima.
          </p>
        </div>

        {/* Timeline paso a paso */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {BESPOKE_STEPS.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-[#FDFBF7] border border-burgundy/25 p-6 flex flex-col justify-between group hover:border-burgundy/60 transition-all duration-300"
            >
              <div>
                <span className="font-serif text-3xl text-burgundy/40 group-hover:text-burgundy font-normal leading-none block mb-4 transition-colors">
                  {step.num}
                </span>

                <h3 className="font-serif text-base sm:text-lg text-charcoal font-medium mb-1">
                  {step.title}
                </h3>

                <span className="text-[10px] uppercase tracking-wider text-burgundy font-medium block mb-3">
                  {step.subtitle}
                </span>

                <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>

              {idx < BESPOKE_STEPS.length - 1 && (
                <div className="hidden lg:flex items-center justify-end mt-4 pt-3 border-t border-beige/40">
                  <ChevronRight className="w-4 h-4 text-burgundy/40" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: COMPARATIVA DE LAS 3 LÍNEAS ─── */

function ComparisonSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FDFBF7] border-b border-burgundy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy block mb-3">
            Claridad para tu Decisión
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal">
            ¿Cuándo elegir{" "}
            <span className="italic text-burgundy font-light">
              la Línea Personalización?
            </span>
          </h2>
          <p className="mt-3 text-sm text-charcoal/70 font-light leading-relaxed">
            Cada línea de Florytela tiene un propósito claro. Compara aquí y
            elige la que mejor responda a tus tiempos y presupuesto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {COMPARISON_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`p-7 sm:p-9 flex flex-col justify-between border transition-all duration-300 relative ${tier.borderClass} ${tier.bgClass}`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-burgundy text-ivory text-[9px] uppercase tracking-[0.2em] font-medium px-3 py-1 shadow-xs">
                  Propuesta Insignia Florytela
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-[0.22em] font-semibold text-charcoal">
                    {tier.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-beige-light/40 border border-beige/60 text-taupe font-medium">
                    {tier.badge}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium mb-2">
                  {tier.subtitle}
                </h3>

                <p className="text-xs text-charcoal/65 font-light mb-6">
                  {tier.tone}
                </p>

                <div className="space-y-3 pt-5 border-t border-beige/60 mb-8">
                  {tier.points.map((pt, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-charcoal/80 font-light"
                    >
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          tier.highlight ? "text-burgundy" : "text-taupe"
                        }`}
                      />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {tier.isExternal ? (
                  <a
                    href={tier.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 inline-flex items-center justify-center gap-2 bg-burgundy hover:bg-burgundy-deep text-ivory shadow-xs active:scale-[0.98] text-center"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{tier.buttonText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={tier.href}
                    className="w-full py-3.5 px-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 inline-flex items-center justify-center gap-2 border border-charcoal/30 bg-transparent text-charcoal hover:bg-charcoal hover:text-ivory text-center active:scale-[0.98]"
                  >
                    <span>{tier.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: TESTIMONIOS REALES ─── */

function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-burgundy/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14 sm:mb-20">
          <span className="text-[10px] uppercase tracking-[0.28em] font-medium text-burgundy block mb-3">
            Experiencias de Taller
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal">
            Quienes ya confeccionaron{" "}
            <span className="italic text-burgundy font-light">a su medida.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#FDFBF7] border border-burgundy/20 p-8 flex flex-col justify-between shadow-xs"
            >
              <p className="font-serif text-sm sm:text-base text-charcoal/80 font-light italic leading-relaxed mb-6">
                «{t.quote}»
              </p>

              <div className="pt-4 border-t border-beige/60">
                <span className="block text-sm font-medium text-charcoal">
                  {t.author}
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-burgundy font-medium mt-0.5">
                  {t.trade}
                </span>
                <span className="block text-[10px] text-taupe font-light">
                  {t.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPONENT: CTA FINAL ATELIER ─── */

function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-burgundy text-ivory relative overflow-hidden">
      {/* Fondo con textura sutil */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] uppercase tracking-[0.32em] text-ivory/60 font-medium block mb-4">
            Atelier Florytela · Lima, Perú
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory font-normal leading-[1.12] mb-6">
            ¿Tienes una idea en mente
            <br />
            <span className="italic text-beige font-light">
              para tu mandil?
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ivory/75 font-light leading-relaxed mb-10 max-w-xl mx-auto">
            Conversemos directamente por WhatsApp. Adriana Martínez te asesora
            sin compromiso sobre siluetas, telas, combinaciones de color y
            bolsillos específicos para tu oficio.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto">
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-ivory text-burgundy hover:bg-[#FAF6EE] hover:text-burgundy-deep px-8 py-4 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-lg active:scale-[0.98] text-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Personalizar por WhatsApp con Adriana</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory/80 hover:text-ivory font-medium transition-colors py-3.5 px-6 border border-ivory/25 hover:border-ivory/60 text-center"
            >
              <span>Explorar catálogo completo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── MAIN PAGE EXPORT ─── */

export default function PersonalizacionLinePage() {
  return (
    <main className="bg-[#FAF8F5] min-h-screen">
      <HeroSection />
      <PaletteStudioSection />
      <CustomFreedomsSection />
      <TradesStudySection />
      <ProcessSection />
      <ComparisonSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
