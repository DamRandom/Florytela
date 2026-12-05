import { SITE_CONFIG } from "./constants";

export interface WhatsAppLinkOptions {
  type?: "general" | "product" | "custom" | "b2b";
  productName?: string;
  productSlug?: string;
  selectedColor?: string;
  customNotes?: string;
}

export function createWhatsAppLink(options: WhatsAppLinkOptions = {}): string {
  const {
    type = "general",
    productName,
    productSlug,
    selectedColor,
    customNotes,
  } = options;

  let text = "";

  switch (type) {
    case "product":
      text = `Hola Adriana y equipo Florytela ✨\nMe gustaría recibir información sobre el mandil *${productName || "de su catálogo"}*${
        selectedColor ? ` en tono *${selectedColor}*` : ""
      }.`;
      if (productSlug) {
        text += `\nReferencia: ${SITE_CONFIG.url}/catalogo/${productSlug}`;
      }
      break;

    case "custom":
      text = customNotes
        ? customNotes
        : `Hola Adriana 👋 Me gustaría recibir asesoría sobre la línea de personalización de Florytela.`;
      break;

    case "b2b":
      text =
        customNotes ||
        `Hola equipo Florytela 🥂 Les escribo para consultar información comercial sobre mandiles para nuestro equipo o negocio.`;
      break;

    case "general":
    default:
      text =
        customNotes ||
        `Hola Adriana y equipo Florytela ✨ Estuve navegando por su sitio web y me gustaría recibir información sobre sus mandiles.`;
      break;
  }

  const encodedMessage = encodeURIComponent(text);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}
