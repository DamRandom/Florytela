import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Línea Fast — Modelos Prediseñados & Entrega Ágil",
  description:
    "La alternativa más sencilla y económica. Modelos y bolsillos predeterminados en colores específicos, listos para vestir tu jornada sin esperas.",
  alternates: {
    canonical: "/linea/fast",
  },
  openGraph: {
    title: `Línea Fast | ${SITE_CONFIG.name}`,
    description:
      "Modelos prediseñados listos para entrega ágil. La alternativa más sencilla y accesible de Florytela.",
    url: "/linea/fast",
    images: [
      {
        url: "/images/fast/complete.png",
        alt: "Mandil Línea Fast — Florytela",
      },
    ],
  },
};

export default function FastLineLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
