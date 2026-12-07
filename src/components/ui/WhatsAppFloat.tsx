"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show after scrolling or 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
      setShowTooltip(true);
    }, 2500);

    const hideTooltipTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTooltipTimer);
    };
  }, []);

  const whatsappHref = createWhatsAppLink({ type: "general" });

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex items-end flex-col gap-2 pointer-events-none pb-safe">
      {/* Tooltip solo en pantallas sm+ para no obstruir contenido móvil */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="hidden sm:block pointer-events-auto relative bg-ivory border border-beige text-charcoal shadow-xl rounded-xl p-3.5 max-w-xs text-xs"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="absolute top-2 right-2 text-taupe hover:text-charcoal p-1 transition-colors cursor-pointer"
              aria-label="Cerrar mensaje"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-start gap-2.5 pr-4">
              <div className="w-2 h-2 rounded-full bg-emerald-600 mt-1 shrink-0" />
              <div>
                <p className="font-serif font-medium text-sm text-burgundy">
                  Florytela · Atelier
                </p>
                <p className="text-charcoal/75 mt-0.5 leading-relaxed text-xs">
                  ¿Tienes dudas sobre nuestros mandiles o líneas? Conversa directamente con nosotros.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* En móvil: botón circular discreto de 48x48px; en desktop: pill editorial */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto flex items-center justify-center sm:gap-2.5 w-12 h-12 sm:w-auto sm:h-auto bg-burgundy hover:bg-burgundy-deep text-ivory sm:px-4 sm:py-3 rounded-full shadow-lg border border-beige/35 group transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/70 focus-visible:ring-offset-2"
        aria-label="Contactar por WhatsApp"
      >
        <span className="hidden sm:inline-block text-xs uppercase tracking-wider font-medium">
          WhatsApp
        </span>
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-ivory" />
      </motion.a>
    </div>
  );
}
