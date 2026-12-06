import React from "react";
import { PersonalizacionHero } from "@/components/personalizacion/PersonalizacionHero";
import { AtelierStudio } from "@/components/personalizacion/AtelierStudio";
import { PersonalizacionCapabilities } from "@/components/personalizacion/PersonalizacionCapabilities";
import { PersonalizacionProcess } from "@/components/personalizacion/PersonalizacionProcess";
import { PersonalizacionCTA } from "@/components/personalizacion/PersonalizacionCTA";

export default function PersonalizacionLinePage() {
  return (
    <div className="bg-ivory min-h-screen">
      <PersonalizacionHero />
      <AtelierStudio />
      <PersonalizacionCapabilities />
      <PersonalizacionProcess />
      <PersonalizacionCTA />
    </div>
  );
}
