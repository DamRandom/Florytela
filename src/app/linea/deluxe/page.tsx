"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  Sparkles,
  Gem,
  Award,
  Feather,
  Check,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Wine,
  Flame,
  Scissors,
  ShieldCheck,
  CheckCircle2,
  Scale,
  Package,
  Palette,
  Eye,
  Layers,
  Sparkle,
  Compass,
  Zap,
} from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

/* ─── WHATSAPP HELPERS ─── */

const defaultVipWhatsAppUrl = createWhatsAppLink({
  type: "custom",
  customNotes:
    "Hola Adriana 👋 Quisiera consultar sobre la Línea Deluxe de Florytela. Deseo cotizar una pieza de alta costura con lino belga, cuero vegetal y fornituras nobles de autor.",
});

function getMaterialWhatsAppUrl(materialTitle: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana 👋 Me cautivó la especificación de "${materialTitle}" de la Línea Deluxe. Quisiera coordinar una confección de autor con estos materiales.`,
  });
}

function getProfileWhatsAppUrl(profileName: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana 👋 Me interesa un diseño Deluxe de autor para el perfil de "${profileName}". Quisiera recibir tu asesoría personalizada para mi proyecto.`,
  });
}

/* ─── DATA: MATERIALES NOBLES ─── */

interface DeluxeMaterial {
  id: string;
  name: string;
  subtitle?: string;
  role: string;
  badge: string;
  colorName: string;
  sphereGradient: string;
  sphereShadow: string;
  specs: string[];
  description: string;
}

const DELUXE_MATERIALS: DeluxeMaterial[] = [
  {
    id: "lino-belga",
    name: "Lino Puro Belga 380 g/m²",
    subtitle: "Fibra Noble Lavada a la Piedra",
    role: "Cuerpo y estructura principal",
    badge: "380 g/m² · Origen Puro",
    colorName: "Marfil Alabastro",
    sphereGradient: "radial-gradient(circle at 35% 30%, #FAF3EA 0%, #D8C7B0 65%, #9E8C73 100%)",
    sphereShadow: "rgba(158, 140, 115, 0.5)",
    specs: [
      "Densidad textil de 380 g/m² de caída pesada",
      "Lavado a la piedra con microenzimas botánicas",
      "Termorregulación natural biológica contra el calor",
      "Gana suavidad y prestancia noble con cada lavado",
    ],
    description:
      "Una urdimbre pesada de procedencia europea que cae con aplomo escultórico. No se pega al cuerpo, respira con naturalidad y conserva su forma tras jornadas continuas de alta exigencia.",
  },
  {
    id: "cuero-vegetal",
    name: "Cuero Vacuno de Curtición Vegetal",
    subtitle: "Curtido con Roble y Mimosa",
    role: "Arnés dorsal y presillas de soporte",
    badge: "3.5 mm · Grano Entero",
    colorName: "Castaño Pátina Noble",
    sphereGradient: "radial-gradient(circle at 35% 30%, #8C5338 0%, #522718 65%, #2B1108 100%)",
    sphereShadow: "rgba(82, 39, 24, 0.55)",
    specs: [
      "Espesor sustancial de 3.2 a 3.6 mm sin deformación",
      "Curtido con taninos orgánicos de roble y mimosa",
      "Cantos biselados a mano y sellados con cera de abeja",
      "Adquiere una pátina ámbar única e irrepetible con los años",
    ],
    description:
      "Tiras extraídas de la flor más densa del cuero vacuno. Sin recubrimientos plásticos ni pigmentos sintéticos: una materia viva que se adapta a la anatomía de los hombros sin deformarse.",
  },
  {
    id: "bronce-cobre",
    name: "Herrajes de Bronce & Cobre Envejecido",
    subtitle: "Forja Pesada con Pátina Cálida de Atelier",
    role: "Mosquetones, argollas y hebillas regulables",
    badge: "Aleación Maciza · Forja Artesanal",
    colorName: "Cobre & Bronce Bruñido",
    sphereGradient: "radial-gradient(circle at 35% 30%, #E8A08C 0%, #B85641 55%, #4A1B14 100%)",
    sphereShadow: "rgba(184, 86, 65, 0.55)",
    specs: [
      "Piezas macizas forjadas a alta temperatura con peso real",
      "Pátina cobriza cepillada que dialoga con los cueros nobles",
      "Mecanismo de acople rápido sin puntos débiles ni remaches huecos",
      "Resistencia indestructible a la corrosión y fricción extrema",
    ],
    description:
      "Fundidos en aleación maciza de bronce y cobre con peso tangible y tacto gélido. Acabados con pátina cálida inspirada en la orfebrería tradicional y las cocinas de autor: herrajes con garantía estructural de por vida.",
  },
];

/* ─── DATA: HOTSPOTS DEL MANDIL EN ESCENARIO ─── */

interface ApronHotspot {
  id: string;
  name: string;
  shortDesc: string;
  metric: string;
  materialRef: string;
  top: string;
  left: string;
}

const APRON_HOTSPOTS: ApronHotspot[] = [
  {
    id: "arnes",
    name: "Arnés Dorsal en 'X'",
    shortDesc: "Cruza las escápulas y descarga el peso en la musculatura dorsal. Cero tensión en cuello.",
    metric: "3.5 mm Piel Vacuna",
    materialRef: "Cuero Vegetal",
    top: "22%",
    left: "60%",
  },
  {
    id: "peto",
    name: "Pechera Escudo en Lino Belga",
    shortDesc: "Urdimbre pesada de 380 g/m² con textura escultórica que aísla de la radiación térmica.",
    metric: "380 g/m² Puro",
    materialRef: "Lino Belga",
    top: "45%",
    left: "48%",
  },
  {
    id: "herraje",
    name: "Mosquetón Rápido Forjado",
    shortDesc: "Desenganche veloz con una mano para manipular paño o lito en pleno servicio.",
    metric: "Bronce & Cobre Macizo",
    materialRef: "Fornituras",
    top: "65%",
    left: "62%",
  },
];

/* ─── DATA: PERFILES DE ÉLITE ─── */

export interface EliteProfileSpec {
  title: string;
  value: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface EliteProfilePaletteItem {
  name: string;
  tone: string;
  color: string;
  type: "textil" | "cuero" | "metal";
}

export interface EliteProfile {
  id: string;
  number: string;
  trade: string;
  discipline: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  overview: string;
  specs: EliteProfileSpec[];
  palette: EliteProfilePaletteItem[];
  quote: string;
  quoteAuthor: string;
  highlight: string;
}

const ELITE_PROFILES: EliteProfile[] = [
  {
    id: "chef",
    number: "01",
    trade: "Chefs de Autor & Barras Abiertas",
    discipline: "Fine Dining · Omakase · Cocinas Vistas",
    tagline: "Autoridad escénica ante los fuegos y el comensal.",
    icon: Flame,
    accentColor: "#550B14",
    overview:
      "En el teatro culinario de una barra de degustación o cocina vista, el mandil es la primera pieza que juzga el comensal. Una confección pensada para resistir la radiación térmica sin acumular calor, liberando por completo la zona cervical durante servicios extenuantes.",
    specs: [
      { title: "Distribución de Carga", value: "Arnés en 'X' Dorsal Compensado", desc: "Transfiere el peso textil hacia la musculatura dorsal. Cero fatiga en cuello y trapecios.", icon: Scale },
      { title: "Blindaje Térmico", value: "Lino Puro Belga 380 g/m²", desc: "Fibra natural no sintética que aísla de brasas y radiación sin retener grasa ni olores.", icon: Flame },
      { title: "Bolsillería de Emplatado", value: "Separador Vertical Reforzado", desc: "Compartimento para pinzas de precisión y pluma sin alterar la caída del peto.", icon: Scissors },
      { title: "Herrajes de Tracción", value: "Fornituras Macizas Forjadas", desc: "Mosquetones de acople rápido sin aleaciones huecas ni puntos de quiebre.", icon: ShieldCheck },
    ],
    palette: [
      { name: "Lino Belga", tone: "Carbón Ahumado", color: "#2B2A29", type: "textil" },
      { name: "Cuero Vegetal", tone: "Castaño Pátina", color: "#6A361C", type: "cuero" },
      { name: "Bronce & Cobre", tone: "Cobre Envejecido", color: "#B85641", type: "metal" },
    ],
    quote: "Cuando un chef cocina en una barra abierta frente a 12 comensales, cada movimiento es una puesta en escena. Este mandil no es un uniforme: es su armadura ceremonial.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Aislamiento térmico noble · Arnés dorsal sin fatiga cervical",
  },
  {
    id: "sommelier",
    number: "02",
    trade: "Head Sommeliers & Directores de Sala",
    discipline: "Templos del Vino · Salones Gastronómicos · Hotelería de Lujo",
    tagline: "Elegancia vertical y discreción sastre entre mesas de alta gama.",
    icon: Wine,
    accentColor: "#3E0810",
    overview: "El protocolo de sala exige una sobriedad aristocrática. Un diseño con silueta vertical estilizada tipo sastre que no genera bultos al agacharse a la cava o al presentar la botella, con compartimentos secretos que preservan la compostura impecable del servicio.",
    specs: [
      { title: "Arquitectura de Silueta", value: "Patronaje Drop-7 Esbelto", desc: "Ajuste al torso sin volumen lateral que respeta la sastrería de camisa y chaleco.", icon: Scissors },
      { title: "Compartimento Secreto", value: "Alojamiento en Piel de Autor", desc: "Bolsillo interno para sacacorchos tipo Laguiole / Code38 sin rozar con monedas o llaves.", icon: Gem },
      { title: "Acústica de Sala", value: "Herrajes Silenciosos Sin Fricción", desc: "Hebillas con ajuste por fricción de cuero: cero ruidos de tintineo en el comedor.", icon: Check },
      { title: "Preservación de Prendas", value: "Canto Pulido con Cera de Abeja", desc: "Los bordes del cuero no rasgan ni manchan la camisa de lino o algodón egipcio.", icon: ShieldCheck },
    ],
    palette: [
      { name: "Lino Belga", tone: "Negro Azabache Sastre", color: "#171616", type: "textil" },
      { name: "Cuero Vegetal", tone: "Bordeaux Noir", color: "#2E0E14", type: "cuero" },
      { name: "Bronce Satinado", tone: "Bronce Ahumado", color: "#6E443B", type: "metal" },
    ],
    quote: "En el servicio de alta sala, el mejor uniforme es el que se siente como un traje sastre a medida: una elegancia tan natural que habla sin estridencias.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Caída estilizada · Bolsillo sastre de acceso milimétrico",
  },
  {
    id: "artesano",
    number: "03",
    trade: "Maestros Artesanos & Creadores",
    discipline: "Joyería · Cerámica · Escultura · Luthiers · Talleres Vivos",
    tagline: "La segunda piel de quienes conciben su oficio como una obra viva.",
    icon: Scissors,
    accentColor: "#550B14",
    overview: "Para quienes pasan jornadas entre gubias, tornos cerámicos, maderas nobles y metales preciosos. Una pieza de resistencia extrema donde el cuero y el lino ganan pátina, memorizando cada gesto del creador hasta convertirse en una reliquia viva de su taller.",
    specs: [
      { title: "Resistencia Mecánica", value: "Remaches Ciegos de 10mm", desc: "Fijaciones forjadas que soportan el peso de herramientas sin descoser la base textil.", icon: Award },
      { title: "Postura de Atelier", value: "Faldón Dividido Ergonómico", desc: "Corte central inferior para libertad absoluta de movimientos al trabajar sentado o inclinado.", icon: Feather },
      { title: "Costura de Guarnicionero", value: "Pespunte con Hilo Torzal Encerado", desc: "Costura manual impenetrable al desgaste continuo de bancos de trabajo y virutas.", icon: Sparkles },
      { title: "Evolución del Cuero", value: "Pátina Viva con Taninos de Roble", desc: "Cuero curtido al vegetal que absorbe aceites y ceras, volviéndose más bello cada año.", icon: ShieldCheck },
    ],
    palette: [
      { name: "Lino Belga", tone: "Tabaco Terracota", color: "#68331E", type: "textil" },
      { name: "Cuero Vegetal", tone: "Habano Grano Entero 3.6mm", color: "#4B2414", type: "cuero" },
      { name: "Bronce & Cobre", tone: "Forja Cobriza Bruta", color: "#A84C38", type: "metal" },
    ],
    quote: "Un artesano no quiere un mandil sintético que se degrade; busca un compañero de oficio que absorba la historia de su taller y envejezca con dignidad.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Bolsillos con fuelle · Resistencia indestructible",
  },
];

/* ─── DATA: RITUAL DE ENTREGA ─── */

interface PackagingStep {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  highlight: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PACKAGING_STEPS: PackagingStep[] = [
  {
    num: "I",
    title: "Caja Rígida Soft-Touch",
    subtitle: "Estuche Rouge Noir Estructurado",
    desc: "Fabricada con alma de cartón prensado de 1,200 g/m² con acabado terciopelo mate y cantoneras forradas a mano. Monograma grabado en bajorrelieve sobre laca borgoña profunda.",
    highlight: "Cartón rígido 1,200 g/m² · Tacto terciopelo",
    badge: "Estructura de Protección",
    icon: Package,
  },
  {
    num: "II",
    title: "Funda Guardapolvo de Lino",
    subtitle: "Bolsa de Viaje en Fibra Belga",
    desc: "Confeccionada con el mismo lino pesado del taller con cordón botánico de algodón crudo. Permite que el tejido y el cuero respiren durante transportes a catas, eventos y asesorías.",
    highlight: "100% Lino Belga · Transpirabilidad total",
    badge: "Fibra Natural Transpirable",
    icon: Feather,
  },
  {
    num: "III",
    title: "Certificado & Sello de Lacre",
    subtitle: "Acreditación de Serie Numerada",
    desc: "Pliego en papel verjurado de algodón de 300 g/m² con bordes desbarbados a mano. Registra el número de confección, fecha de taller y la firma manuscrita de Adriana Martínez bajo lacre borgoña imperial.",
    highlight: "Papel Algodón 300 g/m² · Lacre auténtico",
    badge: "Autenticidad Seriada",
    icon: Award,
  },
  {
    num: "IV",
    title: "Bálsamo Atelier para Cuero",
    subtitle: "Nutrición para la Pátina Noble",
    desc: "Frasco de cortesía a base de cera pura de abejas y aceites botánicos orgánicos. Diseñado para nutrir las correas de cuero vegetal y potenciar la aparición de una pátina ámbar legendaria.",
    highlight: "Cera de abeja natural · Pátina evolutiva",
    badge: "Cuidado de por Vida",
    icon: Sparkles,
  },
];

/* ═══════════════════════════════════════════════════════════════
   SUBCOMPONENTE: ATMÓSFERA ANIMADA ROUGE NOIR
   ═══════════════════════════════════════════════════════════════ */

function AnimatedRougeAtmosphere() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Patrón de puntos micro-texturizado */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#8A1523_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* Orbe 1: Borgoña Imperial en respiración viva */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -35, 20, 0],
          scale: [1, 1.18, 0.94, 1],
          opacity: [0.24, 0.4, 0.22, 0.24],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[550px] rounded-full bg-[#550B14] blur-[140px]"
      />

      {/* Orbe 2: Rubí luminoso lateral */}
      <motion.div
        animate={{
          x: [-25, 35, -15, -25],
          y: [20, -30, 15, 20],
          scale: [0.9, 1.25, 0.95, 0.9],
          opacity: [0.16, 0.32, 0.18, 0.16],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-0 w-[550px] h-[450px] rounded-full bg-[#8A1523] blur-[120px]"
      />

      {/* Orbe 3: Noche Bordeaux profunda */}
      <motion.div
        animate={{
          x: [30, -20, 25, 30],
          y: [-15, 25, -20, -15],
          scale: [1.1, 0.92, 1.15, 1.1],
          opacity: [0.2, 0.35, 0.2, 0.2],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-[-5%] w-[600px] h-[450px] rounded-full bg-[#3E0810] blur-[130px]"
      />

      {/* Anillo de compás arquitectónico de sastrería que rota lentamente */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
        className="hidden xl:block absolute right-[-150px] top-[15%] w-[720px] h-[720px] rounded-full border border-[#550B14]/20 border-dashed pointer-events-none"
      >
        <div className="absolute inset-8 rounded-full border border-rose-400/10 pointer-events-none" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8A1523]/25 to-transparent" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#8A1523]/25 to-transparent" />
      </motion.div>

      {/* Partículas / hilos flotantes de atelier (polvo de seda en luz teatral) */}
      {[
        { top: "18%", left: "12%", delay: 0, dur: 7 },
        { top: "35%", left: "85%", delay: 1.5, dur: 9 },
        { top: "60%", left: "22%", delay: 3, dur: 8 },
        { top: "78%", left: "75%", delay: 2, dur: 10 },
        { top: "85%", left: "40%", delay: 4.5, dur: 8.5 },
      ].map((p, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, -32, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{ top: p.top, left: p.left }}
          className="absolute w-1.5 h-1.5 rounded-full bg-rose-300 shadow-[0_0_10px_rgba(229,134,148,0.8)]"
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   1. HERO — HAUTE ATELIER STAGE (ROUGE NOIR INTERACTIVO)
   ═══════════════════════════════════════════════════════════════ */

function HauteAtelierStage() {
  const [activePhoto, setActivePhoto] = useState<"complete" | "macro">("complete");
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const activeMaterial = DELUXE_MATERIALS[selectedMaterialIndex];
  const activeHotspot = APRON_HOTSPOTS.find((h) => h.id === activeHotspotId);

  return (
    <section className="relative overflow-hidden bg-[#120406] pt-0 pb-0">
      {/* Shimmer superior carmesí */}
      <div className="absolute top-0 left-0 right-0 h-[2px] z-30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8A1523] to-transparent" />
        <span className="absolute inset-0 -translate-x-full animate-[shimmer_3.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-rose-300/60 to-transparent" />
      </div>

      {/* Atmósfera animada viva */}
      <AnimatedRougeAtmosphere />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 relative z-10">
        {/* Barra superior de jerarquía editorial con pulso sutil */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[#550B14]/40"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(184, 34, 52, 0.4)",
                  "0 0 0 8px rgba(184, 34, 52, 0)",
                  "0 0 0 0 rgba(184, 34, 52, 0)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="w-7 h-7 rounded-full bg-[#550B14] border border-rose-400/50 flex items-center justify-center shadow-xs"
            >
              <Crown className="w-3.5 h-3.5 text-rose-200" />
            </motion.div>
            <span className="font-serif text-lg text-rose-200 font-bold tracking-tight">03</span>
            <span className="h-3.5 w-px bg-rose-400/30" />
            <span className="text-[10px] uppercase tracking-[0.32em] font-semibold text-rose-200/80">
              Línea Deluxe · Alta Costura de Autor
            </span>
          </div>

          {/* Toggle vista con micro-animaciones */}
          <div className="inline-flex items-center p-1 bg-[#1C070C]/90 backdrop-blur-md border border-[#550B14]/60 shadow-inner">
            <button
              onClick={() => setActivePhoto("complete")}
              className={`relative px-4 py-1.5 text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer font-bold ${
                activePhoto === "complete"
                  ? "bg-[#550B14] text-[#FAF8F7] shadow-[0_2px_12px_rgba(85,11,20,0.5)] border border-rose-400/40"
                  : "text-rose-200/60 hover:text-rose-100"
              }`}
            >
              Silueta Completa
            </button>
            <button
              onClick={() => setActivePhoto("macro")}
              className={`relative px-4 py-1.5 text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer font-bold ${
                activePhoto === "macro"
                  ? "bg-[#550B14] text-[#FAF8F7] shadow-[0_2px_12px_rgba(85,11,20,0.5)] border border-rose-400/40"
                  : "text-rose-200/60 hover:text-rose-100"
              }`}
            >
              Detalle Textura
            </button>
          </div>
        </motion.div>

        {/* GRID PRINCIPAL HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna izquierda: Manifiesto editorial */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-7 order-2 lg:order-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.26em] text-rose-300 font-semibold">
                  Atelier de Confección
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-5.5xl font-normal leading-[1.04] tracking-tight text-[#FAF7F5]">
                La obra<br />maestra de{" "}
                <span className="italic text-[#E58694] font-light drop-shadow-[0_2px_16px_rgba(229,134,148,0.35)]">
                  Adriana Martínez.
                </span>
              </h1>
              <div className="h-[2px] w-24 bg-gradient-to-r from-[#B82234] via-rose-300 to-transparent mt-5 mb-5" />
              <p className="text-xs sm:text-sm text-rose-100/75 font-light leading-relaxed">
                Diseñado para quienes conciben su oficio como una obra de arte.
                Fibras de lino belga que envejecen con prestancia, cuero con curtición
                de taninos orgánicos y fornituras nobles de autor que jamás se quiebran.
              </p>
            </div>

            {/* Selector de materias con efecto elevación y brillo interactivo */}
            <div>
              <span className="text-[9.5px] uppercase tracking-[0.28em] font-bold text-rose-200/70 block mb-3.5">
                Materia activa en inspección:
              </span>
              <div className="flex items-center gap-4">
                {DELUXE_MATERIALS.map((mat, idx) => {
                  const isSelected = selectedMaterialIndex === idx;
                  return (
                    <motion.button
                      key={mat.id}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setSelectedMaterialIndex(idx)}
                      className="group/btn flex flex-col items-center gap-2 focus:outline-none cursor-pointer relative"
                      aria-label={`Seleccionar ${mat.name}`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="active-swatch-ring"
                          className="absolute -inset-1.5 rounded-full border-2 border-rose-400/80 shadow-[0_0_18px_rgba(229,134,148,0.5)]"
                          transition={{ type: "spring", stiffness: 450, damping: 30 }}
                        />
                      )}
                      <div
                        className={`w-12 h-12 rounded-full border-2 transition-all duration-300 shadow-lg ${
                          isSelected
                            ? "border-white scale-105 shadow-[0_6px_20px_rgba(184,34,52,0.5)]"
                            : "border-rose-200/30 opacity-70 hover:opacity-100"
                        }`}
                        style={{ background: mat.sphereGradient }}
                      />
                      <span
                        className={`text-[8.5px] uppercase tracking-wider font-bold transition-colors ${
                          isSelected ? "text-rose-200" : "text-rose-200/50"
                        }`}
                      >
                        {idx === 0 ? "Lino" : idx === 1 ? "Cuero" : "Bronce"}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Trilogía con relieve sutil */}
            <div className="border border-[#550B14]/50 bg-[#1A070A]/80 backdrop-blur-md px-4 py-3 shadow-[0_4px_20px_rgba(18,4,6,0.6)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-400/40 to-transparent" />
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-rose-200/85 text-center">
                NOBLE · ATEMPORAL · ESCULTÓRICO
              </p>
            </div>

            {/* CTA en Borgoña Imperial con sombra volumétrica y sweep */}
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={defaultVipWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-2.5 bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-8 py-4 text-xs uppercase tracking-[0.18em] font-bold transition-all duration-300 border border-rose-400/40 shadow-[0_10px_35px_rgba(85,11,20,0.55),0_0_20px_rgba(184,34,52,0.35)] hover:shadow-[0_14px_45px_rgba(138,21,35,0.7),0_0_30px_rgba(229,134,148,0.5)] overflow-hidden group/btn cursor-pointer"
            >
              <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <Crown className="w-3.5 h-3.5 shrink-0 text-rose-200" />
              <span>Cotizar mi pieza Deluxe</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>

            {/* Nav entre líneas */}
            <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-[0.22em] text-rose-200/50 pt-2 border-t border-[#550B14]/30">
              <Link href="/linea/fast" className="hover:text-rose-200 transition-colors">01 Fast</Link>
              <span className="w-0.5 h-0.5 rounded-full bg-rose-200/30" />
              <Link href="/linea/personalizacion" className="hover:text-rose-200 transition-colors">02 Personalización</Link>
              <span className="w-0.5 h-0.5 rounded-full bg-rose-200/30" />
              <span className="font-bold text-rose-200">03 Deluxe</span>
            </div>
          </motion.div>

          {/* Columna derecha: Escenario visual de autor con Hotspots interactivos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="relative bg-gradient-to-b from-[#1C070B] via-[#240A0F] to-[#160508] border border-[#550B14]/50 shadow-[0_25px_60px_-15px_rgba(10,2,4,0.95),0_0_80px_rgba(85,11,20,0.35)] overflow-hidden rounded-xs">
              {/* Línea rubí superior */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#8A1523] to-transparent z-20" />

              {/* Atmósfera interior con resplandor suave */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[420px] h-[320px] bg-[radial-gradient(ellipse,rgba(184,34,52,0.16)_0%,transparent_70%)]" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative z-10">
                {/* Foto principal interactiva con HOTSPOTS */}
                <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-[520px] overflow-hidden group/canvas">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-14 rounded-[50%] bg-[#0A0204]/80 blur-xl pointer-events-none z-20" />

                  {/* Imagen del mandil */}
                  <AnimatePresence mode="wait">
                    {activePhoto === "complete" ? (
                      <motion.div
                        key="stage-complete"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src="/images/deluxe/complete.png"
                          alt="Mandil Deluxe Florytela — Silueta completa de alta costura"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-contain object-bottom transition-transform duration-700 group-hover/canvas:scale-[1.02]"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="stage-macro"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src="/images/deluxe/close-up.png"
                          alt="Detalle de textura — Lino Belga 380g/m² y cuero vegetal"
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover object-center transition-transform duration-700 group-hover/canvas:scale-[1.03]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* HOTSPOTS INTERACTIVOS SOBRE EL MANDIL */}
                  {APRON_HOTSPOTS.map((hotspot) => {
                    const isActive = activeHotspotId === hotspot.id;
                    return (
                      <div
                        key={hotspot.id}
                        style={{ top: hotspot.top, left: hotspot.left }}
                        className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                      >
                        <button
                          onClick={() =>
                            setActiveHotspotId(isActive ? null : hotspot.id)
                          }
                          onMouseEnter={() => setActiveHotspotId(hotspot.id)}
                          className="relative flex items-center justify-center w-8 h-8 rounded-full focus:outline-none cursor-pointer group/pin"
                          aria-label={`Inspeccionar ${hotspot.name}`}
                        >
                          {/* Anillo de radar expandiéndose continuamente */}
                          <motion.span
                            animate={{ scale: [1, 2.4], opacity: [0.8, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full border border-rose-400 bg-rose-500/20"
                          />
                          {/* Segundo anillo desfasado */}
                          <motion.span
                            animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, delay: 0.6, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full border border-rose-300"
                          />
                          {/* Centro joya */}
                          <div className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 shadow-[0_0_12px_rgba(229,134,148,0.8)] ${
                            isActive
                              ? "bg-white border-rose-400 scale-125"
                              : "bg-[#8A1523] border-rose-300 group-hover/pin:scale-125"
                          }`} />
                        </button>

                        {/* Tooltip interactivo flotante */}
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.95 }}
                              transition={{ duration: 0.25 }}
                              className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 p-3 bg-[#180508]/95 backdrop-blur-xl border border-rose-400/50 shadow-[0_12px_32px_rgba(10,2,4,0.9),0_0_20px_rgba(184,34,52,0.35)] rounded-xs pointer-events-auto text-left"
                            >
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-[8.5px] uppercase tracking-wider font-bold text-rose-300">
                                  {hotspot.metric}
                                </span>
                                <span className="text-[8px] uppercase tracking-widest text-rose-200/50">
                                  {hotspot.materialRef}
                                </span>
                              </div>
                              <h4 className="font-serif text-xs font-semibold text-[#FAF7F5] mb-1 leading-snug">
                                {hotspot.name}
                              </h4>
                              <p className="text-[10px] text-rose-100/70 font-light leading-relaxed">
                                {hotspot.shortDesc}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* Badges estables sobre la foto */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                    <div className="bg-[#120406]/90 backdrop-blur-md px-3 py-1.5 border border-[#550B14]/70 flex items-center gap-2 text-[10px] text-rose-200 shadow-md">
                      <Crown className="w-3 h-3 shrink-0 text-rose-300" />
                      <span className="uppercase tracking-widest font-semibold">Atelier Lima</span>
                    </div>
                    <div className="bg-[#550B14] border border-rose-400/40 px-2.5 py-1 text-[9px] uppercase tracking-widest font-bold text-[#FAF8F7] shadow-md">
                      Toca los puntos para inspeccionar
                    </div>
                  </div>
                </div>

                {/* Panel lateral de material con transición suave */}
                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#550B14]/40 p-5 sm:p-6 flex flex-col justify-between bg-[#180508]/60 backdrop-blur-md">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMaterial.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-4 h-full"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-3 h-3 text-[#E58694]" />
                          <span className="text-[9px] uppercase tracking-[0.22em] font-bold text-rose-200/80">
                            Materia en foco
                          </span>
                        </div>
                        <div
                          className="w-14 h-14 rounded-full mb-3.5 shadow-xl border-2 border-rose-300/40"
                          style={{
                            background: activeMaterial.sphereGradient,
                            boxShadow: `0 10px 28px ${activeMaterial.sphereShadow}`,
                          }}
                        />
                        <span className="text-[9px] uppercase tracking-wider font-bold text-rose-300 block mb-1">
                          {activeMaterial.badge}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg text-[#FAF7F5] font-medium leading-tight mb-1">
                          {activeMaterial.name}
                        </h3>
                        <p className="text-[10.5px] text-rose-200/90 font-semibold mb-3">
                          {activeMaterial.role}
                        </p>
                        <p className="text-[11px] text-rose-100/75 font-light leading-relaxed">
                          {activeMaterial.description}
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-[#550B14]/40">
                        {activeMaterial.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-2 text-[10px] text-rose-100/80">
                            <Check className="w-3 h-3 text-[#E58694] shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>

                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={getMaterialWhatsAppUrl(activeMaterial.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-transparent hover:bg-[#550B14]/40 text-rose-200 border border-[#550B14]/80 hover:border-rose-300/80 px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] font-bold transition-all text-center mt-2 shadow-xs cursor-pointer"
                      >
                        <span>Cotizar con esta materia</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </motion.a>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   2. POR QUÉ DELUXE — EDITORIAL CASHMERE CON SOMBRAS Y HOVER
   ═══════════════════════════════════════════════════════════════ */

function WhyDeluxeValueSection() {
  const pilares = [
    {
      num: "01",
      title: "Presencia Escénica & Estatus",
      body: "Frente al comensal, en barras abiertas o ante clientes exigentes, una prenda de alta costura proyecta rigor, jerarquía y devoción por los detalles.",
      check: "Imponencia visual inmediata",
    },
    {
      num: "02",
      title: "Lino Belga 380g & Piel Viva",
      body: "Fibras naturales pesadas que no se deforman ni calientan. El cuero vacuno de 3.5 mm se adapta a tu cuerpo y adquiere una pátina ámbar con los años.",
      check: "Confort térmico y caída escultórica",
    },
    {
      num: "03",
      title: "Fornituras Macizas & Sastrería Manual",
      body: "Sin plásticos ni aleaciones huecas. Herrajes forjados que jamás se descascaran unidos con costuras de guarnicionero con hilo torzal encerado.",
      check: "Garantía de confección de por vida",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF6F4] border-b border-[#550B14]/15 text-charcoal relative overflow-hidden">
      {/* Resplandor superior animado */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#550B14]/30 to-transparent" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-64 bg-[#550B14] blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado 12-col asimétrico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 sm:mb-20 pb-8 border-b border-[#550B14]/15">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-px w-8 bg-burgundy" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-burgundy">
                El Argumento de Alta Costura
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal leading-tight">
              No es solo para trabajar:{" "}
              <span className="italic text-burgundy font-light">es tu firma de autoridad.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm text-charcoal/65 font-light leading-relaxed">
              La línea Fast resuelve inmediatez. La línea Personalizada adapta colores y bolsillos.
              Pero la línea Deluxe nace para cuando buscas una pieza exclusiva que proyecte
              excelencia antes de pronunciar una sola palabra.
            </p>
          </div>
        </div>

        {/* 3 Pilares con elevación tridimensional y shimmer al hover */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12">
          {pilares.map((pilar, idx) => (
            <motion.div
              key={pilar.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white border border-[#550B14]/15 p-7 sm:p-9 shadow-[0_4px_24px_rgba(85,11,20,0.06)] hover:shadow-[0_16px_45px_rgba(85,11,20,0.16)] transition-all duration-300 overflow-hidden flex flex-col cursor-default"
            >
              {/* Shimmer superior que se activa al hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#550B14] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(85,11,20,0.08),transparent_70%)] pointer-events-none" />

              <div className="flex-1">
                <div className="flex items-start justify-between mb-5">
                  <span className="font-serif text-3xl text-burgundy/30 group-hover:text-burgundy/60 transition-colors font-bold leading-none">
                    {pilar.num}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#FAF6F4] group-hover:bg-[#550B14] text-burgundy group-hover:text-ivory transition-colors flex items-center justify-center">
                    <Crown className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium mb-3 leading-snug">
                  {pilar.title}
                </h3>
                <p className="text-sm text-charcoal/65 leading-relaxed font-light">
                  {pilar.body}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#550B14]/15">
                <span className="text-[11px] text-burgundy font-bold flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                  {pilar.check}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Banner cita de Adriana con sello palpitante */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#1A070A] border border-[#550B14]/60 shadow-[0_12px_40px_rgba(85,11,20,0.25)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#8A1523] to-transparent" />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-[radial-gradient(ellipse_at_left,rgba(85,11,20,0.18)_0%,transparent_70%)] pointer-events-none" />

          <div className="p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-7">
            <div className="flex items-center gap-5">
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 15px rgba(184, 34, 52, 0.2)",
                    "0 0 30px rgba(184, 34, 52, 0.5)",
                    "0 0 15px rgba(184, 34, 52, 0.2)",
                  ],
                }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="w-14 h-14 rounded-full bg-[#550B14] border border-rose-400/50 flex items-center justify-center text-rose-200 shrink-0"
              >
                <Crown className="w-6 h-6" />
              </motion.div>
              <div>
                <p className="font-serif italic text-base sm:text-lg text-[#FAF7F5] leading-relaxed max-w-xl">
                  «Diseñamos para quienes entienden que su vestimenta es la primera declaración de excelencia de su proyecto.»
                </p>
                <span className="text-[10px] uppercase tracking-[0.24em] text-rose-200/60 font-semibold block mt-2">
                  — Adriana Martínez · Diseñadora & Fundadora
                </span>
              </div>
            </div>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={defaultVipWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2 bg-[#550B14] hover:bg-[#720E1C] text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-bold transition-all shrink-0 overflow-hidden border border-rose-400/40 shadow-[0_6px_24px_rgba(85,11,20,0.45)] group/btn cursor-pointer"
            >
              <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span>Conversar con Adriana</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3. PERFILES DE ÉLITE — TALLER DE DISTINCIÓN INTERACTIVO
   ═══════════════════════════════════════════════════════════════ */

function HauteProfilesSection() {
  const [activeProfileIndex, setActiveProfileIndex] = useState(0);
  const profile = ELITE_PROFILES[activeProfileIndex];
  const Icon = profile.icon;

  return (
    <section className="py-20 sm:py-28 bg-[#F5EFEA] border-b border-[#550B14]/15 text-charcoal relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#550B14_1px,transparent_1px)] bg-[size:28px_28px]" />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-[-8%] w-[500px] h-[500px] rounded-full bg-[#550B14]/6 blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14 pb-6 border-b border-[#550B14]/15">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-px w-6 bg-burgundy" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-burgundy">
                Perfiles de Distinción
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-4.5xl text-charcoal font-normal leading-tight">
              Concebido para quienes{" "}
              <span className="italic text-burgundy font-light">lideran su disciplina.</span>
            </h2>
          </div>
          <p className="text-sm text-charcoal/65 font-light leading-relaxed max-w-xs sm:text-right">
            Selecciona el perfil que mejor acompaña tu oficio y coordinemos una sesión de diseño a tu medida.
          </p>
        </div>

        {/* Tabs con transiciones fluidas layoutId */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {ELITE_PROFILES.map((item, idx) => {
            const ItemIcon = item.icon;
            const isSelected = activeProfileIndex === idx;
            return (
              <motion.button
                key={item.id}
                whileHover={{ y: isSelected ? 0 : -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveProfileIndex(idx)}
                className={`group/tab relative p-5 sm:p-6 text-left transition-all duration-300 border cursor-pointer overflow-hidden ${
                  isSelected
                    ? "bg-[#180508] border-burgundy/80 text-ivory shadow-[0_12px_36px_rgba(85,11,20,0.35)]"
                    : "bg-white border-[#550B14]/15 hover:border-burgundy/40 hover:bg-[#FAF6F4] shadow-xs"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-tab-glow"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 to-transparent"
                  />
                )}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span
                    className={`font-serif text-2xl sm:text-3xl font-bold leading-none ${
                      isSelected ? "text-rose-200" : "text-burgundy/30 group-hover/tab:text-burgundy/60"
                    }`}
                  >
                    {item.number}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors border ${
                      isSelected
                        ? "bg-[#550B14] text-ivory border-rose-400/40 shadow-xs"
                        : "bg-[#F5EFEA] text-burgundy border-burgundy/20"
                    }`}
                  >
                    <ItemIcon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className={`font-serif text-lg font-medium mb-1 leading-snug ${isSelected ? "text-[#FAF7F5]" : "text-charcoal"}`}>
                  {item.trade}
                </h3>
                <p className={`text-[9.5px] uppercase tracking-wider font-bold ${isSelected ? "text-rose-200/70" : "text-burgundy/70"}`}>
                  {item.discipline}
                </p>
                {isSelected && (
                  <motion.div
                    layoutId="profile-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Panel de detalle interactivo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="relative bg-white border border-burgundy/25 shadow-[0_15px_50px_rgba(85,11,20,0.1)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-burgundy to-transparent" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Col izquierda */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-[#550B14]/15">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#180508] border border-burgundy/50 flex items-center justify-center text-rose-300 shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9.5px] uppercase tracking-[0.24em] font-bold text-burgundy">
                      {profile.discipline}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium leading-tight mb-2">
                    {profile.trade}
                  </h3>
                  <p className="font-serif italic text-base text-burgundy font-light mb-4">
                    «{profile.tagline}»
                  </p>
                  <p className="text-sm text-charcoal/70 font-light leading-relaxed">
                    {profile.overview}
                  </p>
                </div>

                {/* Cita de Adriana */}
                <div className="bg-[#180508] border border-burgundy/40 p-4.5 relative overflow-hidden shadow-inner">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#8A1523] to-transparent" />
                  <Crown className="w-3.5 h-3.5 text-rose-300 mb-2" />
                  <p className="font-serif italic text-xs sm:text-sm text-[#FAF7F5] leading-relaxed">
                    «{profile.quote}»
                  </p>
                  <span className="text-[9px] uppercase tracking-widest text-rose-200/60 font-semibold block mt-2">
                    — {profile.quoteAuthor}
                  </span>
                </div>

                {/* Paleta interactiva con micro-zoom al hover */}
                <div>
                  <span className="text-[9px] uppercase tracking-[0.22em] font-bold text-burgundy block mb-3">
                    Ensamble de materias nobles:
                  </span>
                  <div className="flex items-center gap-4 flex-wrap">
                    {profile.palette.map((pal, pIdx) => (
                      <motion.div
                        key={pIdx}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 p-1 rounded-sm cursor-default"
                      >
                        <div
                          className="w-7 h-7 rounded-full border border-burgundy/40 shadow-sm shrink-0"
                          style={{ backgroundColor: pal.color }}
                        />
                        <div>
                          <span className="text-[8.5px] uppercase tracking-wider font-bold text-burgundy block leading-none">
                            {pal.name}
                          </span>
                          <span className="text-[10px] text-charcoal font-medium leading-tight block">
                            {pal.tone}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Col derecha: Especificaciones de sastrería con elevación y sombras */}
              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-[9.5px] uppercase tracking-[0.22em] font-bold text-burgundy block mb-4">
                    Especificaciones de sastrería:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {profile.specs.map((spec, specIdx) => {
                      const SpecIcon = spec.icon;
                      return (
                        <motion.div
                          key={specIdx}
                          whileHover={{ y: -3, scale: 1.01 }}
                          className="group p-4 bg-[#FAF6F4] border border-[#550B14]/15 hover:border-burgundy/50 hover:bg-white hover:shadow-[0_8px_20px_rgba(85,11,20,0.08)] transition-all duration-300 relative overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-burgundy to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-[#180508] group-hover:bg-[#550B14] transition-colors flex items-center justify-center shrink-0">
                              <SpecIcon className="w-3 h-3 text-rose-300 group-hover:text-white transition-colors" />
                            </div>
                            <span className="text-[9px] uppercase tracking-wider font-bold text-burgundy">
                              {spec.title}
                            </span>
                          </div>
                          <span className="font-serif text-sm text-charcoal font-medium block mb-1">
                            {spec.value}
                          </span>
                          <p className="text-[11px] text-charcoal/65 font-light leading-relaxed">
                            {spec.desc}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* CTA perfil */}
                <div className="pt-5 border-t border-[#550B14]/15 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={getProfileWhatsAppUrl(profile.trade)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 relative inline-flex items-center justify-center gap-2.5 bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-bold transition-all duration-300 border border-rose-400/30 shadow-[0_6px_24px_rgba(85,11,20,0.4)] hover:shadow-[0_10px_32px_rgba(138,21,35,0.6)] active:scale-[0.98] text-center overflow-hidden group/btn cursor-pointer"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <Crown className="w-3.5 h-3.5 shrink-0 text-rose-200" />
                    <span>Cotizar este perfil por WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.a>
                  <div className="flex flex-col items-center sm:items-end text-[10px] text-burgundy/80 font-medium">
                    <span>Desde 1 pieza</span>
                    <span>5 a 7 días de confección</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   4. RITUAL DE ENTREGA — UNBOXING INTERACTIVO
   ═══════════════════════════════════════════════════════════════ */

function PackagingExperienceSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-[#120406] text-[#FAF7F5] relative overflow-hidden">
      {/* Fondo con atmósfera animada */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#8A1523_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#8A1523] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#550B14]/40 to-transparent" />
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[520px] bg-[#8A1523] blur-[150px]"
        />
        <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#550B14]/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 sm:mb-16 pb-8 border-b border-[#550B14]/30">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-px w-6 bg-rose-400/80" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-rose-200/70">
                Ceremonia de Entrega · Unboxing de Colección
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-4.5xl text-[#FAF7F5] font-normal leading-tight">
              El ritual del desempaque:{" "}
              <span className="italic text-[#E58694] font-light">
                cada entrega es una obra numerada.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm text-rose-100/70 font-light leading-relaxed">
              Al encargar una pieza Deluxe, la experiencia comienza antes de colocarte el mandil.
              Selecciona cada etapa para explorar la ceremonia de entrega preparada en Lima.
            </p>
          </div>
        </div>

        {/* 4 Tarjetas interactivas con foco y selección activa */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {PACKAGING_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isSelected = activeStepIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setActiveStepIndex(idx)}
                className={`group relative p-6 sm:p-7 flex flex-col transition-all duration-300 overflow-hidden cursor-pointer ${
                  isSelected
                    ? "bg-[#20080D] border-2 border-rose-400/80 shadow-[0_15px_45px_rgba(85,11,20,0.5),0_0_30px_rgba(184,34,52,0.3)] scale-[1.02]"
                    : "bg-[#1A070A] border border-[#550B14]/40 hover:border-burgundy/80 hover:shadow-[0_8px_36px_rgba(85,11,20,0.35)]"
                }`}
              >
                {/* Indicador de activo superior */}
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
                )}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_top_right,rgba(138,21,35,0.15),transparent_70%)] pointer-events-none" />

                <div className="flex items-start justify-between mb-5">
                  <span
                    className={`font-serif text-2xl font-bold ${
                      isSelected ? "text-rose-200" : "text-rose-200/60 group-hover:text-rose-200"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#550B14] border border-rose-400 text-white shadow-[0_0_15px_rgba(229,134,148,0.5)]"
                        : "bg-[#550B14]/40 border border-burgundy/50 text-rose-300 group-hover:bg-[#550B14]"
                    }`}
                  >
                    <StepIcon className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1">
                  <span className="text-[8.5px] uppercase tracking-wider font-bold text-rose-300/80 block mb-1">
                    {step.badge}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#FAF7F5] font-medium mb-1 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[9.5px] uppercase tracking-wider font-bold text-rose-200/60 mb-4">
                    {step.subtitle}
                  </p>
                  <p className="text-xs text-rose-100/70 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#550B14]/30">
                  <span className="text-[10px] font-bold text-rose-200 flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-rose-300 shrink-0" />
                    {step.highlight}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Banda de certificación con lacre y brillo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#1A070A] border border-burgundy/60 shadow-[0_10px_45px_rgba(85,11,20,0.35)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#8A1523] to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(85,11,20,0.2)_0%,transparent_60%)] pointer-events-none" />

          <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(184, 34, 52, 0.25)",
                    "0 0 40px rgba(229, 134, 148, 0.45)",
                    "0 0 20px rgba(184, 34, 52, 0.25)",
                  ],
                }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-[#550B14] border-2 border-rose-400/60 flex items-center justify-center shrink-0"
              >
                <Crown className="w-8 h-8 text-rose-200" />
              </motion.div>
              <div>
                <span className="text-[9px] uppercase tracking-[0.28em] font-bold text-rose-200/70 block mb-1.5">
                  Certificación de Autenticidad · Atelier Lima
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-[#FAF7F5] font-medium mb-2">
                  Cada mandil lleva un número de serie registrado en nuestro libro de taller.
                </h4>
                <p className="text-xs sm:text-sm text-rose-100/70 font-light leading-relaxed">
                  Garantizamos de por vida la integridad estructural de las costuras de guarnicionero y las fornituras nobles. Una pieza que no se desgasta: adquiere historia, cicatrices y pátina de nobleza.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-[#550B14]/30 pt-6 lg:pt-0 lg:pl-8">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={defaultVipWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-2 bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-bold transition-all text-center overflow-hidden border border-rose-400/40 shadow-[0_6px_28px_rgba(85,11,20,0.5)] group/btn cursor-pointer"
              >
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <span>Solicitar encargo de autor</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.a>
              <span className="text-[10px] text-rose-200/70 font-light mt-2 text-center lg:text-right">
                Atención directa con Adriana Martínez
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5. CIERRE VIP — GRAN CONVERSIÓN CON ONDAS ATELIER
   ═══════════════════════════════════════════════════════════════ */

function LuxuryConversionCTA() {
  return (
    <section className="py-24 sm:py-36 bg-[#FAF6F4] text-charcoal relative overflow-hidden">
      {/* Ondas concéntricas de compás animadas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#550B14_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-burgundy/40 to-transparent" />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full border border-[#550B14]/15"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-dashed border-[#550B14]/12"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#550B14] blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {/* Badge VIP con halo palpitante */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#180508] border border-burgundy/60 mb-10 relative shadow-[0_6px_28px_rgba(85,11,20,0.3)]"
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute -inset-[2px] border border-rose-400/40 pointer-events-none"
          />
          <Crown className="w-3.5 h-3.5 text-rose-300" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-rose-200 font-bold">
            VIP Concierge · Adriana Martínez
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl text-charcoal font-normal leading-[1.08] mb-5 tracking-tight"
        >
          ¿Listo para vestir una prenda
          <br />
          <span className="italic text-burgundy font-light drop-shadow-xs">
            que imponga respeto y elegancia?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base text-charcoal/65 font-light leading-relaxed mb-10 max-w-xl mx-auto"
        >
          Diseñamos tu pieza Deluxe de autor desde 1 sola unidad. Conversemos directamente por
          WhatsApp con Adriana Martínez para definir cortes, texturas de lino belga, aplicaciones
          en cuero vegetal de 3.5 mm y fornituras nobles.
        </motion.p>

        <div className="h-px max-w-[140px] mx-auto bg-gradient-to-r from-transparent via-burgundy to-transparent mb-10" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto mb-10"
        >
          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={defaultVipWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center gap-2.5 bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-9 py-4 text-xs uppercase tracking-[0.18em] font-bold transition-all duration-300 border border-rose-400/40 shadow-[0_12px_40px_rgba(85,11,20,0.45),0_0_25px_rgba(184,34,52,0.3)] hover:shadow-[0_16px_50px_rgba(138,21,35,0.65),0_0_35px_rgba(229,134,148,0.5)] active:scale-[0.98] text-center cursor-pointer overflow-hidden group/btn"
          >
            <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <MessageCircle className="w-4 h-4 text-rose-200" />
            <span>Diseñar mi mandil Deluxe</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Micro-garantías */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto"
        >
          {["Asesoría con Adriana", "Desde 1 sola pieza", "Envíos a todo el Perú", "Garantía de por vida"].map((g) => (
            <div
              key={g}
              className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal/65 font-medium py-1.5 px-2 bg-white/70 border border-[#550B14]/10 shadow-2xs"
            >
              <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span>{g}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── PÁGINA PRINCIPAL DELUXE ─── */

export default function DeluxeLinePage() {
  return (
    <main className="text-charcoal min-h-screen">
      <HauteAtelierStage />
      <WhyDeluxeValueSection />
      <HauteProfilesSection />
      <PackagingExperienceSection />
      <LuxuryConversionCTA />
    </main>
  );
}
