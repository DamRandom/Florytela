"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { AtelierPattern } from "@/components/ui/AtelierPattern";
import { createWhatsAppLink } from "@/lib/whatsapp";

/* ─── WHATSAPP HELPERS ─── */

const defaultVipWhatsAppUrl = createWhatsAppLink({
  type: "custom",
  customNotes:
    "Hola Adriana, quisiera consultar sobre la Línea Deluxe de Florytela y recibir asesoría sobre sus piezas de alta costura.",
});

function getMaterialWhatsAppUrl(materialTitle: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana, me interesa la especificación de "${materialTitle}" de la Línea Deluxe. Quisiera coordinar una confección de autor con estos materiales.`,
  });
}

function getProfileWhatsAppUrl(profileName: string) {
  return createWhatsAppLink({
    type: "custom",
    customNotes: `Hola Adriana, me interesa un diseño Deluxe de autor para el perfil de "${profileName}". Quisiera recibir tu asesoría personalizada para mi proyecto.`,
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
    sphereGradient:
      "radial-gradient(circle at 35% 30%, #FAF3EA 0%, #D8C7B0 65%, #9E8C73 100%)",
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
    sphereGradient:
      "radial-gradient(circle at 35% 30%, #8C5338 0%, #522718 65%, #2B1108 100%)",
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
    sphereGradient:
      "radial-gradient(circle at 35% 30%, #E8A08C 0%, #B85641 55%, #4A1B14 100%)",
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

/* ─── DATA: HOTSPOTS DEL MANDIL EN ESCENARIO (VISTA SILUETA COMPLETA) ─── */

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
    shortDesc:
      "Cruza las escápulas y descarga el peso en la musculatura dorsal. Cero tensión en cuello.",
    metric: "3.5 mm Piel Vacuna",
    materialRef: "Cuero Vegetal",
    top: "22%",
    left: "60%",
  },
  {
    id: "peto",
    name: "Pechera Escudo en Lino Belga",
    shortDesc:
      "Urdimbre pesada de 380 g/m² con textura escultórica que aísla de la radiación térmica.",
    metric: "380 g/m² Puro",
    materialRef: "Lino Belga",
    top: "45%",
    left: "48%",
  },
  {
    id: "herraje",
    name: "Mosquetón Rápido Forjado",
    shortDesc:
      "Desenganche veloz con una mano para manipular paño o lito en pleno servicio.",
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
}

export interface EliteProfilePaletteItem {
  name: string;
  tone: string;
  color: string;
  type: "textil" | "cuero" | "metal";
}

export interface EliteProfile {
  id: string;
  trade: string;
  discipline: string;
  tagline: string;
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
    trade: "Chefs de Autor & Barras Abiertas",
    discipline: "Fine Dining · Omakase · Cocinas Vistas",
    tagline: "Autoridad escénica ante los fuegos y el comensal.",
    overview:
      "En el teatro culinario de una barra de degustación o cocina vista, el mandil es la primera pieza que juzga el comensal. Una confección pensada para resistir la radiación térmica sin acumular calor, liberando por completo la zona cervical durante servicios extenuantes.",
    specs: [
      {
        title: "Distribución de Carga",
        value: "Arnés en 'X' Dorsal Compensado",
        desc: "Transfiere el peso textil hacia la musculatura dorsal. Cero fatiga en cuello y trapecios.",
      },
      {
        title: "Blindaje Térmico",
        value: "Lino Puro Belga 380 g/m²",
        desc: "Fibra natural no sintética que aísla de brasas y radiación sin retener grasa ni olores.",
      },
      {
        title: "Bolsillería de Emplatado",
        value: "Separador Vertical Reforzado",
        desc: "Compartimento para pinzas de precisión y pluma sin alterar la caída del peto.",
      },
      {
        title: "Herrajes de Tracción",
        value: "Fornituras Macizas Forjadas",
        desc: "Mosquetones de acople rápido sin aleaciones huecas ni puntos de quiebre.",
      },
    ],
    palette: [
      { name: "Lino Belga", tone: "Carbón Ahumado", color: "#2B2A29", type: "textil" },
      { name: "Cuero Vegetal", tone: "Castaño Pátina", color: "#6A361C", type: "cuero" },
      { name: "Bronce & Cobre", tone: "Cobre Envejecido", color: "#B85641", type: "metal" },
    ],
    quote:
      "Cuando un chef cocina en una barra abierta frente a 12 comensales, cada movimiento es una puesta en escena. Este mandil no es un uniforme: es su armadura ceremonial.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Aislamiento térmico noble · Arnés dorsal sin fatiga cervical",
  },
  {
    id: "sommelier",
    trade: "Head Sommeliers & Directores de Sala",
    discipline: "Templos del Vino · Salones Gastronómicos · Hotelería de Lujo",
    tagline: "Elegancia vertical y discreción sastre entre mesas de alta gama.",
    overview:
      "El protocolo de sala exige una sobriedad aristocrática. Un diseño con silueta vertical estilizada tipo sastre que no genera bultos al agacharse a la cava o al presentar la botella, con compartimentos secretos que preservan la compostura impecable del servicio.",
    specs: [
      {
        title: "Arquitectura de Silueta",
        value: "Patronaje Drop-7 Esbelto",
        desc: "Ajuste al torso sin volumen lateral que respeta la sastrería de camisa y chaleco.",
      },
      {
        title: "Compartimento Secreto",
        value: "Alojamiento en Piel de Autor",
        desc: "Bolsillo interno para sacacorchos tipo Laguiole / Code38 sin rozar con monedas o llaves.",
      },
      {
        title: "Acústica de Sala",
        value: "Herrajes Silenciosos Sin Fricción",
        desc: "Hebillas con ajuste por fricción de cuero: cero ruidos de tintineo en el comedor.",
      },
      {
        title: "Preservación de Prendas",
        value: "Canto Pulido con Cera de Abeja",
        desc: "Los bordes del cuero no rasgan ni manchan la camisa de lino o algodón egipcio.",
      },
    ],
    palette: [
      { name: "Lino Belga", tone: "Negro Azabache Sastre", color: "#171616", type: "textil" },
      { name: "Cuero Vegetal", tone: "Bordeaux Noir", color: "#2E0E14", type: "cuero" },
      { name: "Bronce Satinado", tone: "Bronce Ahumado", color: "#6E443B", type: "metal" },
    ],
    quote:
      "En el servicio de alta sala, el mejor uniforme es el que se siente como un traje sastre a medida: una elegancia tan natural que habla sin estridencias.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Caída estilizada · Bolsillo sastre de acceso milimétrico",
  },
  {
    id: "artesano",
    trade: "Maestros Artesanos & Creadores",
    discipline: "Joyería · Cerámica · Escultura · Luthiers · Talleres Vivos",
    tagline: "La segunda piel de quienes conciben su oficio como una obra viva.",
    overview:
      "Para quienes pasan jornadas entre gubias, tornos cerámicos, maderas nobles y metales preciosos. Una pieza de resistencia extrema donde el cuero y el lino ganan pátina, memorizando cada gesto del creador hasta convertirse en una reliquia viva de su taller.",
    specs: [
      {
        title: "Resistencia Mecánica",
        value: "Remaches Ciegos de 10mm",
        desc: "Fijaciones forjadas que soportan el peso de herramientas sin descoser la base textil.",
      },
      {
        title: "Postura de Atelier",
        value: "Faldón Dividido Ergonómico",
        desc: "Corte central inferior para libertad absoluta de movimientos al trabajar sentado o inclinado.",
      },
      {
        title: "Costura de Guarnicionero",
        value: "Pespunte con Hilo Torzal Encerado",
        desc: "Costura manual impenetrable al desgaste continuo de bancos de trabajo y virutas.",
      },
      {
        title: "Evolución del Cuero",
        value: "Pátina Viva con Taninos de Roble",
        desc: "Cuero curtido al vegetal que absorbe aceites y ceras, volviéndose más bello cada año.",
      },
    ],
    palette: [
      { name: "Lino Belga", tone: "Tabaco Terracota", color: "#68331E", type: "textil" },
      { name: "Cuero Vegetal", tone: "Habano Grano Entero 3.6mm", color: "#4B2414", type: "cuero" },
      { name: "Bronce & Cobre", tone: "Forja Cobriza Bruta", color: "#A84C38", type: "metal" },
    ],
    quote:
      "Un artesano no quiere un mandil sintético que se degrade; busca un compañero de oficio que absorba la historia de su taller y envejezca con dignidad.",
    quoteAuthor: "Adriana Martínez · Dirección Creativa",
    highlight: "Bolsillos con fuelle · Resistencia indestructible",
  },
];

/* ─── DATA: RITUAL DE ENTREGA ─── */

interface PackagingStep {
  title: string;
  subtitle: string;
  desc: string;
  highlight: string;
  badge: string;
}

const PACKAGING_STEPS: PackagingStep[] = [
  {
    title: "Caja Rígida Soft-Touch",
    subtitle: "Estuche Rouge Noir Estructurado",
    desc: "Fabricada con alma de cartón prensado de 1,200 g/m² con acabado terciopelo mate y cantoneras forradas a mano. Monograma grabado en bajorrelieve sobre laca borgoña profunda.",
    highlight: "Cartón rígido 1,200 g/m² · Tacto terciopelo",
    badge: "Estructura de Protección",
  },
  {
    title: "Funda Guardapolvo de Lino",
    subtitle: "Bolsa de Viaje en Fibra Belga",
    desc: "Confeccionada con el mismo lino pesado del taller con cordón botánico de algodón crudo. Permite que el tejido y el cuero respiren durante transportes a catas, eventos y asesorías.",
    highlight: "100% Lino Belga · Transpirabilidad total",
    badge: "Fibra Natural Transpirable",
  },
  {
    title: "Certificado & Sello de Lacre",
    subtitle: "Acreditación de Serie Numerada",
    desc: "Pliego en papel verjurado de algodón de 300 g/m² con bordes desbarbados a mano. Registra el número de confección, fecha de taller y la firma manuscrita de Adriana Martínez bajo lacre borgoña imperial.",
    highlight: "Papel Algodón 300 g/m² · Lacre auténtico",
    badge: "Autenticidad Seriada",
  },
  {
    title: "Bálsamo Atelier para Cuero",
    subtitle: "Nutrición para la Pátina Noble",
    desc: "Frasco de cortesía a base de cera pura de abejas y aceites botánicos orgánicos. Diseñado para nutrir las correas de cuero vegetal y potenciar la aparición de una pátina ámbar legendaria.",
    highlight: "Cera de abeja natural · Pátina evolutiva",
    badge: "Cuidado de por Vida",
  },
];

/* ═══════════════════════════════════════════════════════════════
   1. HERO — HAUTE ATELIER STAGE (ROUGE NOIR SOBRIO)
   ═══════════════════════════════════════════════════════════════ */

function HauteAtelierStage() {
  const [activePhoto, setActivePhoto] = useState<"complete" | "macro">("complete");
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const activeMaterial = DELUXE_MATERIALS[selectedMaterialIndex];
  const activeHotspot =
    activePhoto === "complete"
      ? APRON_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? null
      : null;

  const handlePhotoChange = (view: "complete" | "macro") => {
    setActivePhoto(view);
    if (view === "macro") {
      setActiveHotspotId(null);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#120406] border-b border-[#550B14]/40">
      {/* Patrón geométrico sobrio sobre fondo Rouge Noir */}
      <AtelierPattern
        variant="concentric-right"
        tone="burgundy"
        intensity="subtle"
        withDots
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 relative z-10">
        {/* Barra superior editorial */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[#550B14]/45"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-rose-300/45" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-rose-200/80">
              Línea Deluxe · Alta Costura de Autor
            </span>
          </div>

          {/* Toggle vista fotográfica */}
          <div
            role="tablist"
            aria-label="Vista fotográfica del mandil"
            className="inline-flex items-center p-1 bg-[#1C070C] border border-[#550B14]/60"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePhoto === "complete"}
              onClick={() => handlePhotoChange("complete")}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-wider transition-colors duration-200 cursor-pointer font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 ${
                activePhoto === "complete"
                  ? "bg-[#550B14] text-[#FAF8F7]"
                  : "text-rose-200/65 hover:text-rose-100"
              }`}
            >
              Silueta Completa
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePhoto === "macro"}
              onClick={() => handlePhotoChange("macro")}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-wider transition-colors duration-200 cursor-pointer font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 ${
                activePhoto === "macro"
                  ? "bg-[#550B14] text-[#FAF8F7]"
                  : "text-rose-200/65 hover:text-rose-100"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col gap-7 order-2 lg:order-1"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.26em] text-rose-300/85 font-semibold block mb-3">
                Atelier de Confección
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.375rem] font-normal leading-[1.06] tracking-tight text-[#FAF7F5]">
                La obra
                <br />
                maestra de{" "}
                <span className="italic text-[#E58694] font-light">
                  Adriana Martínez.
                </span>
              </h1>
              <div className="h-px w-16 bg-rose-300/35 mt-5 mb-5" />
              <p className="text-xs sm:text-sm text-rose-100/75 font-light leading-relaxed">
                Diseñado para quienes conciben su oficio como una obra de arte.
                Fibras de lino belga que envejecen con prestancia, cuero con curtición
                de taninos orgánicos y fornituras nobles de autor que jamás se quiebran.
              </p>
            </div>

            {/* Selector de materias */}
            <div>
              <span className="text-[9.5px] uppercase tracking-[0.26em] font-semibold text-rose-200/70 block mb-3.5">
                Materia activa en inspección:
              </span>
              <div className="flex items-center gap-5">
                {DELUXE_MATERIALS.map((mat, idx) => {
                  const isSelected = selectedMaterialIndex === idx;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setSelectedMaterialIndex(idx)}
                      aria-pressed={isSelected}
                      aria-label={`Seleccionar ${mat.name}`}
                      className="group/btn flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#120406] rounded-sm"
                    >
                      <div
                        className={`w-11 h-11 rounded-full transition-all duration-250 ${
                          isSelected
                            ? "ring-2 ring-rose-300/80 ring-offset-2 ring-offset-[#120406] opacity-100"
                            : "border border-rose-200/25 opacity-70 hover:opacity-100"
                        }`}
                        style={{ background: mat.sphereGradient }}
                      />
                      <span
                        className={`text-[9px] uppercase tracking-wider font-semibold transition-colors ${
                          isSelected ? "text-rose-200" : "text-rose-200/55 group-hover/btn:text-rose-200/80"
                        }`}
                      >
                        {idx === 0 ? "Lino" : idx === 1 ? "Cuero" : "Bronce"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trilogía */}
            <div className="border border-[#550B14]/55 bg-[#1A070A] px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.28em] font-semibold text-rose-200/80 text-center">
                NOBLE · ATEMPORAL · ESCULTÓRICO
              </p>
            </div>

            {/* CTA principal */}
            <a
              href={defaultVipWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors duration-250 border border-rose-300/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
            >
              <span>Consultar sobre la Línea Deluxe</span>
            </a>

            {/* Navegación entre líneas sin numeración */}
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-rose-200/55 pt-2 border-t border-[#550B14]/35">
              <Link href="/linea/fast" className="hover:text-rose-200 transition-colors">
                Fast
              </Link>
              <span className="w-0.5 h-0.5 rounded-full bg-rose-200/35" />
              <Link
                href="/linea/personalizacion"
                className="hover:text-rose-200 transition-colors"
              >
                Personalización
              </Link>
              <span className="w-0.5 h-0.5 rounded-full bg-rose-200/35" />
              <span className="font-semibold text-rose-200">Deluxe</span>
            </div>
          </motion.div>

          {/* Columna derecha: Escenario fotográfico + ficha de material */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="relative bg-[#1B070B] border border-[#550B14]/55 shadow-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative z-10">
                {/* Foto principal interactiva */}
                <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-[520px] overflow-hidden group/canvas bg-[#160508]">
                  <AnimatePresence mode="wait">
                    {activePhoto === "complete" ? (
                      <motion.div
                        key="stage-complete"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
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
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src="/images/deluxe/close-up.png"
                          alt="Detalle de textura — Lino Belga 380g/m² y cuero vegetal"
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover object-center transition-transform duration-700 group-hover/canvas:scale-[1.02]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Gradiente inferior sutil para legibilidad de etiqueta */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120406]/85 via-[#120406]/35 to-transparent pointer-events-none z-10" />

                  {/* Hotspots únicamente en vista Silueta Completa (coordenadas exactas sobre la prenda) */}
                  {activePhoto === "complete" &&
                    APRON_HOTSPOTS.map((hotspot) => {
                      const isActive = activeHotspotId === hotspot.id;
                      return (
                        <div
                          key={hotspot.id}
                          style={{ top: hotspot.top, left: hotspot.left }}
                          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setActiveHotspotId(isActive ? null : hotspot.id)
                            }
                            aria-expanded={isActive}
                            aria-label={`Inspeccionar ${hotspot.name}`}
                            className="flex items-center justify-center w-8 h-8 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200/80"
                          >
                            <span
                              className={`block w-3 h-3 rounded-full border transition-all duration-200 ${
                                isActive
                                  ? "bg-[#FAF7F5] border-rose-300 scale-125"
                                  : "bg-[#550B14]/90 border-rose-200/80 hover:scale-115 hover:bg-[#8A1523]"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}

                  {/* Tarjeta de detalle del hotspot anclada de forma segura dentro del marco (sin recortes en móvil) */}
                  <AnimatePresence>
                    {activeHotspot && (
                      <motion.div
                        key={activeHotspot.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.22 }}
                        className="absolute bottom-14 left-4 right-4 z-30 p-3.5 bg-[#160508]/95 backdrop-blur-md border border-[#550B14]/80 text-left"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[9px] uppercase tracking-wider font-semibold text-rose-300">
                            {activeHotspot.metric} · {activeHotspot.materialRef}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveHotspotId(null)}
                            className="text-[9px] uppercase tracking-wider text-rose-200/65 hover:text-rose-100 cursor-pointer focus-visible:outline-none focus-visible:underline"
                          >
                            Cerrar
                          </button>
                        </div>
                        <h4 className="font-serif text-sm font-medium text-[#FAF7F5] mb-1">
                          {activeHotspot.name}
                        </h4>
                        <p className="text-[11px] text-rose-100/75 font-light leading-relaxed">
                          {activeHotspot.shortDesc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Pie discreto sobre la foto */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="bg-[#120406]/85 px-3 py-1 border border-[#550B14]/65 text-[9.5px] uppercase tracking-[0.2em] font-medium text-rose-200/90">
                      Atelier Lima
                    </span>
                    <span className="text-[9.5px] uppercase tracking-[0.16em] text-rose-100/75 font-light">
                      {activePhoto === "complete"
                        ? "Toca los puntos para inspeccionar"
                        : "Detalle textil · Lino y cuero"}
                    </span>
                  </div>
                </div>

                {/* Panel lateral de material */}
                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#550B14]/45 p-5 sm:p-6 flex flex-col justify-between bg-[#160508]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMaterial.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-4 h-full"
                    >
                      <div>
                        <span className="text-[9.5px] uppercase tracking-[0.24em] font-semibold text-rose-200/75 block mb-3">
                          Materia en foco
                        </span>
                        <div
                          className="w-12 h-12 rounded-full mb-3.5 border border-rose-200/25"
                          style={{ background: activeMaterial.sphereGradient }}
                        />
                        <span className="text-[9.5px] uppercase tracking-wider font-semibold text-rose-300/90 block mb-1">
                          {activeMaterial.badge}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg text-[#FAF7F5] font-medium leading-tight mb-1">
                          {activeMaterial.name}
                        </h3>
                        <p className="text-[11px] text-rose-200/85 font-medium mb-3">
                          {activeMaterial.role}
                        </p>
                        <p className="text-xs text-rose-100/75 font-light leading-relaxed">
                          {activeMaterial.description}
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-[#550B14]/40">
                        {activeMaterial.specs.map((spec, sIdx) => (
                          <div
                            key={sIdx}
                            className="flex items-start gap-2 text-[11px] text-rose-100/80 font-light"
                          >
                            <Check className="w-3 h-3 text-rose-300/80 shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>

                      <a
                        href={getMaterialWhatsAppUrl(activeMaterial.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center bg-transparent hover:bg-[#550B14]/50 text-rose-200 border border-[#550B14]/85 hover:border-rose-300/50 px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors text-center mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
                      >
                        <span>Consultar sobre este material</span>
                      </a>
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
   2. POR QUÉ DELUXE — EDITORIAL CASHMERE
   ═══════════════════════════════════════════════════════════════ */

function WhyDeluxeValueSection() {
  const pilares = [
    {
      title: "Presencia Escénica & Estatus",
      body: "Frente al comensal, en barras abiertas o ante clientes exigentes, una prenda de alta costura proyecta rigor, jerarquía y devoción por los detalles.",
      check: "Imponencia visual inmediata",
    },
    {
      title: "Lino Belga 380g & Piel Viva",
      body: "Fibras naturales pesadas que no se deforman ni calientan. El cuero vacuno de 3.5 mm se adapta a tu cuerpo y adquiere una pátina ámbar con los años.",
      check: "Confort térmico y caída escultórica",
    },
    {
      title: "Fornituras Macizas & Sastrería Manual",
      body: "Sin plásticos ni aleaciones huecas. Herrajes forjados que jamás se descascaran unidos con costuras de guarnicionero con hilo torzal encerado.",
      check: "Garantía de confección de por vida",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF6F4] border-b border-[#550B14]/15 text-charcoal relative overflow-hidden">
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
              <span className="italic text-burgundy font-light">
                es tu firma de autoridad.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm text-charcoal/70 font-light leading-relaxed">
              La línea Fast resuelve inmediatez. La línea Personalizada adapta colores y
              bolsillos. Pero la línea Deluxe nace para cuando buscas una pieza exclusiva que
              proyecte excelencia antes de pronunciar una sola palabra.
            </p>
          </div>
        </div>

        {/* 3 Pilares editoriales — móvil: fila horizontal con peek / tablet y desktop: 3 columnas */}
        <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-6 md:scroll-pl-0 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar mb-12">
          {pilares.map((pilar, idx) => (
            <motion.article
              key={pilar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group w-[82vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 md:shrink snap-start bg-white border border-[#550B14]/15 hover:border-burgundy/40 p-6 sm:p-7 md:p-9 shadow-xs transition-colors duration-300 flex flex-col"
            >
              <div className="flex-1">
                <span className="block w-6 h-px bg-burgundy/65 group-hover:w-10 transition-all duration-300 mb-6" />
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium mb-3 leading-snug">
                  {pilar.title}
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                  {pilar.body}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#550B14]/15">
                <span className="text-[11px] text-burgundy font-semibold flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
                  <span>{pilar.check}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Banner cita de Adriana */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#1A070A] border border-[#550B14]/55"
        >
          <div className="p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-7">
            <div className="border-l-2 border-rose-300/40 pl-5">
              <p className="font-serif italic text-base sm:text-lg text-[#FAF7F5] leading-relaxed max-w-xl">
                «Diseñamos para quienes entienden que su vestimenta es la primera declaración de
                excelencia de su proyecto.»
              </p>
              <span className="text-[10px] uppercase tracking-[0.24em] text-rose-200/65 font-semibold block mt-2.5">
                — Adriana Martínez · Diseñadora & Fundadora
              </span>
            </div>

            <a
              href={defaultVipWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#550B14] hover:bg-[#720E1C] text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-250 shrink-0 border border-rose-300/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
            >
              <span>Conversar con Adriana</span>
            </a>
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

  return (
    <section className="py-20 sm:py-28 bg-[#F5EFEA] border-b border-[#550B14]/15 text-charcoal relative overflow-hidden">
      <AtelierPattern variant="arc-top-right" intensity="whisper" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14 pb-6 border-b border-[#550B14]/15">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-px w-6 bg-burgundy" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-burgundy">
                Perfiles de Distinción
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.625rem] text-charcoal font-normal leading-tight">
              Concebido para quienes{" "}
              <span className="italic text-burgundy font-light">lideran su disciplina.</span>
            </h2>
          </div>
          <p className="text-sm text-charcoal/70 font-light leading-relaxed max-w-xs sm:text-right">
            Selecciona el perfil que mejor acompaña tu oficio y coordinemos una sesión de diseño
            a tu medida.
          </p>
        </div>

        {/* Tabs de perfiles — 3 columnas en móvil y desktop */}
        <div
          role="tablist"
          aria-label="Perfiles de oficio Deluxe"
          className="grid grid-cols-3 gap-1.5 min-[375px]:gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10"
        >
          {ELITE_PROFILES.map((item, idx) => {
            const isSelected = activeProfileIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveProfileIndex(idx)}
                className={`relative p-2 min-[375px]:p-3 sm:p-5 md:p-6 text-left flex flex-col justify-start transition-colors duration-250 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/70 ${
                  isSelected
                    ? "bg-[#180508] border-[#550B14] text-ivory"
                    : "bg-white border-[#550B14]/15 hover:border-burgundy/40 hover:bg-[#FAF6F4]"
                }`}
              >
                <span
                  className={`block w-4 md:w-5 h-px mb-2.5 md:mb-4 ${
                    isSelected ? "bg-rose-300/60" : "bg-burgundy/45"
                  }`}
                />
                <h3
                  className={`font-serif text-[13px] min-[375px]:text-sm sm:text-base md:text-lg font-medium mb-1 md:mb-1.5 leading-tight md:leading-snug ${
                    isSelected ? "text-[#FAF7F5]" : "text-charcoal"
                  }`}
                >
                  {item.trade}
                </h3>
                <p
                  className={`text-[8px] min-[375px]:text-[8.5px] sm:text-[9px] md:text-[9.5px] uppercase tracking-normal min-[375px]:tracking-wide md:tracking-wider font-semibold leading-snug break-words ${
                    isSelected ? "text-rose-200/70" : "text-burgundy/75"
                  }`}
                >
                  {item.discipline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Panel de detalle interactivo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-burgundy/20 shadow-sm overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Col izquierda */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-[#550B14]/15">
                <div>
                  <span className="text-[9.5px] uppercase tracking-[0.24em] font-semibold text-burgundy block mb-2.5">
                    {profile.discipline}
                  </span>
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
                <div className="bg-[#180508] border border-burgundy/40 p-5">
                  <p className="font-serif italic text-xs sm:text-sm text-[#FAF7F5] leading-relaxed">
                    «{profile.quote}»
                  </p>
                  <span className="text-[9px] uppercase tracking-widest text-rose-200/65 font-semibold block mt-2.5">
                    — {profile.quoteAuthor}
                  </span>
                </div>

                {/* Paleta de materias nobles */}
                <div>
                  <span className="text-[9.5px] uppercase tracking-[0.22em] font-semibold text-burgundy block mb-3">
                    Ensamble de materias nobles:
                  </span>
                  <div className="flex items-center gap-4 flex-wrap">
                    {profile.palette.map((pal, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-full border border-charcoal/15 shrink-0"
                          style={{ backgroundColor: pal.color }}
                        />
                        <div>
                          <span className="text-[8.5px] uppercase tracking-wider font-semibold text-burgundy block leading-none">
                            {pal.name}
                          </span>
                          <span className="text-[11px] text-charcoal font-medium leading-tight block mt-0.5">
                            {pal.tone}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Col derecha: Especificaciones de sastrería */}
              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-[9.5px] uppercase tracking-[0.22em] font-semibold text-burgundy block mb-4">
                    Especificaciones de sastrería:
                  </span>
                  <div className="flex sm:grid sm:grid-cols-2 gap-3 sm:gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-6 sm:scroll-pl-0 -mx-6 px-6 sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar">
                    {profile.specs.map((spec, specIdx) => (
                      <div
                        key={specIdx}
                        className="w-[78%] min-w-[225px] max-w-[270px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 sm:shrink snap-start p-4 sm:p-5 bg-[#FAF6F4] border border-[#550B14]/15 hover:border-burgundy/35 transition-colors duration-250"
                      >
                        <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-burgundy block mb-1.5">
                          {spec.title}
                        </span>
                        <span className="font-serif text-base text-charcoal font-medium block mb-1.5">
                          {spec.value}
                        </span>
                        <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                          {spec.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA perfil */}
                <div className="pt-5 border-t border-[#550B14]/15 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href={getProfileWhatsAppUrl(profile.trade)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-250 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/70"
                  >
                    <span>Consultar este perfil por WhatsApp</span>
                  </a>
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
   4. RITUAL DE ENTREGA
   ═══════════════════════════════════════════════════════════════ */

function PackagingExperienceSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-[#120406] text-[#FAF7F5] relative overflow-hidden border-b border-[#550B14]/40">
      <AtelierPattern
        variant="arc-bottom-left"
        tone="burgundy"
        intensity="whisper"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 sm:mb-16 pb-8 border-b border-[#550B14]/35">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-px w-6 bg-rose-300/60" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-rose-200/75">
                Ceremonia de Entrega · Unboxing de Colección
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.625rem] text-[#FAF7F5] font-normal leading-tight">
              El ritual del desempaque:{" "}
              <span className="italic text-[#E58694] font-light">
                cada entrega es una obra numerada.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm text-rose-100/75 font-light leading-relaxed">
              Al encargar una pieza Deluxe, la experiencia comienza antes de colocarte el mandil.
              Selecciona cada etapa para explorar la ceremonia de entrega preparada en Lima.
            </p>
          </div>
        </div>

        {/* 4 Tarjetas limpias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {PACKAGING_STEPS.map((step, idx) => {
            const isSelected = activeStepIndex === idx;

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                aria-pressed={isSelected}
                className={`text-left p-6 sm:p-7 flex flex-col transition-colors duration-250 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 ${
                  isSelected
                    ? "bg-[#20080D] border-rose-300/55"
                    : "bg-[#1A070A] border-[#550B14]/45 hover:border-[#8A1523]/70"
                }`}
              >
                <div className="flex-1">
                  <span
                    className={`block w-6 h-px mb-5 transition-colors ${
                      isSelected ? "bg-rose-300/80" : "bg-[#8A1523]/65"
                    }`}
                  />
                  <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-rose-300/85 block mb-1.5">
                    {step.badge}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#FAF7F5] font-medium mb-1 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[9.5px] uppercase tracking-wider font-semibold text-rose-200/60 mb-4">
                    {step.subtitle}
                  </p>
                  <p className="text-xs text-rose-100/75 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#550B14]/35 w-full">
                  <span className="text-[10.5px] font-medium text-rose-200/90 flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-rose-300/80 shrink-0" />
                    <span>{step.highlight}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Banda de certificación */}
        <div className="bg-[#1A070A] border border-[#550B14]/55">
          <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-8 border-l-2 border-rose-300/40 pl-5">
              <span className="text-[9.5px] uppercase tracking-[0.26em] font-semibold text-rose-200/70 block mb-2">
                Certificación de Autenticidad · Atelier Lima
              </span>
              <h4 className="font-serif text-xl sm:text-2xl text-[#FAF7F5] font-medium mb-2">
                Cada mandil lleva un número de serie registrado en nuestro libro de taller.
              </h4>
              <p className="text-xs sm:text-sm text-rose-100/75 font-light leading-relaxed">
                Garantizamos de por vida la integridad estructural de las costuras de
                guarnicionero y las fornituras nobles. Una pieza que no se desgasta: adquiere
                historia, cicatrices y pátina de nobleza.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-[#550B14]/35 pt-6 lg:pt-0 lg:pl-8">
              <a
                href={defaultVipWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-250 text-center border border-rose-300/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
              >
                <span>Solicitar encargo de autor</span>
              </a>
              <span className="text-[10px] text-rose-200/70 font-light mt-2.5 text-center lg:text-right">
                Atención directa con Adriana Martínez
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5. CIERRE VIP
   ═══════════════════════════════════════════════════════════════ */

function LuxuryConversionCTA() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF6F4] text-charcoal relative overflow-hidden">
      <AtelierPattern variant="minimal-ring" intensity="subtle" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {/* Etiqueta sobria VIP Concierge */}
        <div className="inline-flex items-center px-5 py-2 bg-[#180508] border border-burgundy/45 mb-8">
          <span className="text-[10px] uppercase tracking-[0.28em] text-rose-200/90 font-semibold">
            VIP Concierge · Adriana Martínez
          </span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.375rem] text-charcoal font-normal leading-[1.08] mb-5 tracking-tight">
          ¿Listo para vestir una prenda
          <br />
          <span className="italic text-burgundy font-light">
            que imponga respeto y elegancia?
          </span>
        </h2>

        <p className="text-sm sm:text-base text-charcoal/70 font-light leading-relaxed mb-9 max-w-xl mx-auto">
          Diseñamos tu pieza Deluxe de autor desde 1 sola unidad. Conversemos directamente por
          WhatsApp con Adriana Martínez para definir cortes, texturas de lino belga, aplicaciones
          en cuero vegetal de 3.5 mm y fornituras nobles.
        </p>

        <div className="h-px max-w-[120px] mx-auto bg-burgundy/35 mb-9" />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto mb-10">
          <a
            href={defaultVipWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#550B14] hover:bg-[#720E1C] text-[#FAF8F7] px-9 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors duration-250 border border-[#550B14] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/70"
          >
            <span>Diseñar mi mandil Deluxe</span>
          </a>
        </div>

        {/* Micro-garantías */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          {[
            "Asesoría con Adriana",
            "Desde 1 sola pieza",
            "Envíos a todo el Perú",
            "Garantía de por vida",
          ].map((g) => (
            <div
              key={g}
              className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal/70 font-medium py-2 px-2.5 bg-white/80 border border-[#550B14]/15"
            >
              <Check className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span>{g}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PÁGINA PRINCIPAL DELUXE ─── */

export default function DeluxeLinePage() {
  return (
    <div className="text-charcoal min-h-screen">
      <HauteAtelierStage />
      <WhyDeluxeValueSection />
      <HauteProfilesSection />
      <PackagingExperienceSection />
      <LuxuryConversionCTA />
    </div>
  );
}
