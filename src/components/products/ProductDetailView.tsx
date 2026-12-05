"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Truck,
  Scissors,
  CheckCircle2,
  Info,
  Layers,
  HeartHandshake,
} from "lucide-react";
import { Product } from "@/lib/products";
import { ProductGallery } from "./ProductGallery";
import { WhatsAppButton } from "../ui/WhatsAppButton";

interface ProductDetailViewProps {
  product: Product;
}

type TabType = "materials" | "dimensions" | "ideal" | "care";

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0
      ? product.colors[0].name
      : "Color Principal"
  );
  const [activeTab, setActiveTab] = useState<TabType>("materials");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
      {/* Left Column: Gallery */}
      <div className="lg:col-span-6">
        <ProductGallery images={product.images} productName={product.name} />

        {/* Guarantee Callout below gallery */}
        <div className="mt-8 grid grid-cols-3 gap-4 p-4 bg-cream/60 border border-beige text-center">
          <div className="flex flex-col items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-burgundy" />
            <span className="text-[10px] uppercase tracking-wider text-charcoal font-medium">
              Garantía de Costuras
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 border-x border-beige">
            <Scissors className="w-4 h-4 text-burgundy" />
            <span className="text-[10px] uppercase tracking-wider text-charcoal font-medium">
              Hecho a Mano
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Truck className="w-4 h-4 text-burgundy" />
            <span className="text-[10px] uppercase tracking-wider text-charcoal font-medium">
              Envío Seguro Perú
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Product Narrative & Customizer */}
      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          {/* Eyebrow & Badges */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-burgundy">
              {product.categoryLabel}
            </span>
            {product.badge && (
              <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-gold/15 text-gold border border-gold/40 font-medium">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal">
            {product.name}
          </h1>

          {/* Tagline */}
          <p className="font-serif italic text-base sm:text-lg text-taupe mt-2">
            «{product.tagline}»
          </p>

          {/* Status / Category Divider */}
          <div className="mt-4 pb-4 border-b border-beige flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-taupe font-medium">
              {product.customizable ? "Confección y personalización desde 1 pieza" : "Modelo exclusivo listo para producción"}
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-sm text-charcoal/80 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-charcoal">
                  Tono Textil: <span className="font-normal text-burgundy">{selectedColor}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`relative p-1 rounded-full border transition-all duration-200 ${
                      selectedColor === color.name
                        ? "border-burgundy ring-2 ring-burgundy/40"
                        : "border-beige hover:border-gold"
                    }`}
                    title={color.name}
                    aria-label={`Seleccionar tono ${color.name}`}
                  >
                    <span
                      className="block w-6 h-6 rounded-full shadow-xs"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Direct WhatsApp Contact CTA */}
          <div className="mt-8">
            <WhatsAppButton
              type="product"
              productName={product.name}
              productSlug={product.slug}
              selectedColor={selectedColor}
              variant="primary"
              size="lg"
              className="w-full justify-center active:scale-[0.98]"
            >
              Consultar por WhatsApp
            </WhatsAppButton>
          </div>

          {/* Technical Tabs */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-beige">
            {/* Tab navigation */}
            <div className="flex items-center gap-2 border-b border-beige overflow-x-auto no-scrollbar pb-px snap-x">
              {[
                { id: "materials" as const, label: "Materiales", icon: Layers },
                { id: "dimensions" as const, label: "Dimensiones", icon: Info },
                { id: "ideal" as const, label: "Ideal Para", icon: HeartHandshake },
                { id: "care" as const, label: "Cuidados", icon: Scissors },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-2.5 text-xs uppercase tracking-wider font-medium border-b-2 whitespace-nowrap transition-colors shrink-0 snap-start active:bg-beige-light/30 ${
                      isActive
                        ? "border-burgundy text-burgundy font-semibold"
                        : "border-transparent text-charcoal/60 hover:text-charcoal"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="pt-6 text-xs sm:text-sm text-charcoal/80 leading-relaxed font-light">
              {activeTab === "materials" && (
                <ul className="space-y-2">
                  {product.materials.map((m, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "dimensions" && (
                <div className="space-y-3">
                  <p>
                    <strong className="font-medium text-charcoal">Medidas: </strong>
                    {product.dimensions}
                  </p>
                  <p className="text-xs text-taupe">
                    El sistema de tirantes cruzados cuenta con correderas metálicas de ajuste que permiten adaptar el mandil a alturas desde 1.55 m hasta 1.95 m con total confort.
                  </p>
                </div>
              )}

              {activeTab === "ideal" && (
                <ul className="space-y-2">
                  {product.idealFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "care" && (
                <ul className="space-y-2">
                  {product.careGuide.map((cg, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-burgundy mt-1.5 shrink-0" />
                      <span>{cg}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
