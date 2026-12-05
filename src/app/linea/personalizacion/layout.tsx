import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Línea Personalización — Mandiles a Tu Medida",
  description:
    "Libertad total para elegir colores, modelo, cantidad y disposición de bolsillos según tus herramientas. Confeccionado a tu medida desde 1 unidad.",
  alternates: {
    canonical: "/linea/personalizacion",
  },
  openGraph: {
    title: `Línea Personalización | ${SITE_CONFIG.name}`,
    description:
      "Nuestra propuesta principal creada desde cero. Colores, bolsillos y bordado a tu medida desde 1 pieza.",
    url: "/linea/personalizacion",
    images: [
      {
        url: "/images/personlize/complete.png",
        alt: "Mandil Línea Personalización — Florytela",
      },
    ],
  },
};

export default function PersonalizacionLineLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
