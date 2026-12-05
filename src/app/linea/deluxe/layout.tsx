import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Línea Deluxe — Alta Costura & Diseño de Autor",
  description:
    "Nuestra línea de mayor nivel. Mayor sofisticación, acabados de autor y siluetas distintivas para quienes conciben el mandil como una pieza de arte.",
  alternates: {
    canonical: "/linea/deluxe",
  },
  openGraph: {
    title: `Línea Deluxe | ${SITE_CONFIG.name}`,
    description:
      "Mandiles donde el diseño tiene el máximo protagonismo. Confección sastre de autor, cuero vegetal y herrajes macizos.",
    url: "/linea/deluxe",
    images: [
      {
        url: "/images/deluxe/complete.png",
        alt: "Mandil Línea Deluxe — Florytela",
      },
    ],
  },
};

export default function DeluxeLineLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
