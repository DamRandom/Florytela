"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { ColorPalette } from "@/types";
import { PaletteSelector } from "./PaletteSelector";

interface PaletteSceneProps {
  palettes: ColorPalette[];
  activeIndex: number;
  onChange: (index: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  blur: number;
  minOpacity: number;
  maxOpacity: number;
  baseSpeed: number;
  wanderAngle: number;
  wanderRate: number;
  wanderTurnTimer: number;
  driftStrength: number;
  oscAmpX: number;
  oscAmpY: number;
  oscFreqX: number;
  oscFreqY: number;
  oscPhaseX: number;
  oscPhaseY: number;
  pulseFreq: number;
  pulsePhase: number;
  age: number;
  fadeInDuration: number;
  lifetime: number;
  fadeOutDuration: number;
  fadingOut: boolean;
  fadeOutAge: number;
  rgb: [number, number, number];
}

interface PendingEmission {
  delay: number;
  originXRatio: number;
  originYRatio: number;
  fromBottom: boolean;
  rgb: [number, number, number];
}

const MAX_ACTIVE_PARTICLES = 34;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [242, 232, 220];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function pickBirthColor(palette: ColorPalette): [number, number, number] {
  const warmLight: [number, number, number] = [250, 244, 235];
  const candidates = [
    palette.backgroundLightColor,
    palette.secondaryColor,
    palette.backgroundPedestalColor,
    palette.backgroundAccentColor,
    palette.primaryColor,
  ].filter((c): c is string => Boolean(c));

  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || "#E6D6C5";
  const base = hexToRgb(chosen);
  // Blend subtly toward warm ambient light so particles stay luminous and coherent across palette changes
  return mixRgb(base, warmLight, rand(0.28, 0.62));
}

function createParticle(
  x: number,
  y: number,
  rgb: [number, number, number],
  isRelease: boolean,
  fromBottom = false
): Particle {
  const size = rand(1.2, 3.6);
  // Gentle organic release from the active tab (right edge or bottom strip on mobile) vs ambient drift
  const initialAngle = isRelease
    ? fromBottom
      ? rand(-Math.PI * 0.82, -Math.PI * 0.18)
      : rand(Math.PI * 0.68, Math.PI * 1.32)
    : rand(0, Math.PI * 2);
  const initialSpeed = isRelease ? rand(6, 15) : rand(3, 9);
  const baseSpeed = rand(4, 12.5);

  return {
    x,
    y,
    vx: Math.cos(initialAngle) * initialSpeed,
    vy: Math.sin(initialAngle) * initialSpeed + (isRelease ? rand(-3.5, 2.5) : 0),
    size,
    blur: size > 2.6 ? rand(1.0, 2.2) : rand(0, 0.9),
    minOpacity: rand(0.14, 0.28),
    maxOpacity: rand(0.36, 0.72),
    baseSpeed,
    wanderAngle: initialAngle,
    wanderRate: rand(-0.45, 0.45),
    wanderTurnTimer: rand(1.2, 4.5),
    driftStrength: rand(2.5, 7.5),
    oscAmpX: rand(0.6, 2.4),
    oscAmpY: rand(0.8, 2.8),
    oscFreqX: rand(0.22, 0.65),
    oscFreqY: rand(0.19, 0.58),
    oscPhaseX: rand(0, Math.PI * 2),
    oscPhaseY: rand(0, Math.PI * 2),
    pulseFreq: rand(0.32, 0.95),
    pulsePhase: rand(0, Math.PI * 2),
    age: 0,
    fadeInDuration: isRelease ? rand(1.0, 2.2) : rand(1.5, 3.0),
    lifetime: rand(22, 38),
    fadeOutDuration: rand(3.5, 5.5),
    fadingOut: false,
    fadeOutAge: 0,
    rgb,
  };
}

export function PaletteScene({
  palettes,
  activeIndex,
  onChange,
}: PaletteSceneProps) {
  const palette = palettes[activeIndex];
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Persistent simulation refs — never reset on palette changes
  const particlesRef = useRef<Particle[]>([]);
  const pendingRef = useRef<PendingEmission[]>([]);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const initializedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const initialPaletteRef = useRef(palette);

  // Mount persistent canvas simulation once
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep existing particles inside updated responsive boundaries
      for (const p of particlesRef.current) {
        const pad = p.size + 6;
        p.x = Math.min(Math.max(p.x, pad), width - pad);
        p.y = Math.min(Math.max(p.y, pad), height - pad);
      }
    };

    updateCanvasSize();

    // Seed a quiet initial ambient cloud once on mount
    if (!initializedRef.current) {
      initializedRef.current = true;
      const { width, height } = sizeRef.current;
      const initialCount = reducedMotionRef.current ? 8 : 10;
      for (let i = 0; i < initialCount; i++) {
        const p = createParticle(
          rand(width * 0.12, width * 0.84),
          rand(height * 0.12, height * 0.86),
          pickBirthColor(initialPaletteRef.current),
          false
        );
        // Start ambient particles already softly visible
        p.age = p.fadeInDuration * rand(0.4, 1.0);
        particlesRef.current.push(p);
      }
    }

    const drawParticles = () => {
      const { width, height } = sizeRef.current;
      ctx.clearRect(0, 0, width, height);

      for (const p of particlesRef.current) {
        // Compute organic opacity: fade-in * subtle firefly breathing * fade-out
        const fadeIn = Math.min(1, p.age / p.fadeInDuration);
        const pulse =
          0.5 + 0.5 * Math.sin(p.age * p.pulseFreq + p.pulsePhase);
        let alpha =
          (p.minOpacity + (p.maxOpacity - p.minOpacity) * pulse) * fadeIn;

        if (p.fadingOut) {
          const outProgress = Math.min(1, p.fadeOutAge / p.fadeOutDuration);
          alpha *= 1 - outProgress;
        }

        if (alpha <= 0.004) continue;

        const [r, g, b] = p.rgb;
        const glowRadius = p.size * (2.2 + p.blur * 0.9);

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          glowRadius
        );
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${Math.min(1, alpha * 1.15)})`);
        grad.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, ${alpha * 0.55})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotionRef.current) {
      drawParticles();
    }

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
      if (reducedMotionRef.current) {
        drawParticles();
      }
    });
    resizeObserver.observe(container);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        drawParticles();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);

      if (reducedMotionRef.current) {
        lastTime = now;
        return;
      }

      // Clamp delta time so tab switches never cause jumps
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;

      const { width, height } = sizeRef.current;
      if (width <= 1 || height <= 1) return;

      // 1. Process gradual staggered emissions from selected tabs
      const remainingPending: PendingEmission[] = [];
      for (const item of pendingRef.current) {
        item.delay -= dt;
        if (item.delay <= 0) {
          const spawnX = item.fromBottom
            ? Math.min(width - 20, Math.max(20, width * item.originXRatio + rand(-12, 12)))
            : width - rand(6, 16);
          const spawnY = item.fromBottom
            ? height - rand(18, 30)
            : Math.min(
                height - 20,
                Math.max(20, height * item.originYRatio + rand(-12, 12))
              );
          particlesRef.current.push(
            createParticle(spawnX, spawnY, item.rgb, true, item.fromBottom)
          );
        } else {
          remainingPending.push(item);
        }
      }
      pendingRef.current = remainingPending;

      // Gently retire oldest non-fading particles if over density cap
      let activeNonFading = 0;
      for (const p of particlesRef.current) {
        if (!p.fadingOut) activeNonFading++;
      }
      if (activeNonFading > MAX_ACTIVE_PARTICLES) {
        let excess = activeNonFading - MAX_ACTIVE_PARTICLES;
        for (const p of particlesRef.current) {
          if (!p.fadingOut && excess > 0) {
            p.fadingOut = true;
            excess--;
          }
        }
      }

      // 2. Update individual particle physics
      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.age += dt;
        if (!p.fadingOut && p.age >= p.lifetime) {
          p.fadingOut = true;
        }
        if (p.fadingOut) {
          p.fadeOutAge += dt;
          if (p.fadeOutAge >= p.fadeOutDuration) {
            continue;
          }
        }

        // Independent organic steering (gentle direction shifts & brief stillness)
        p.wanderTurnTimer -= dt;
        if (p.wanderTurnTimer <= 0) {
          p.wanderRate = rand(-0.65, 0.65);
          p.wanderTurnTimer = rand(1.4, 4.8);
        }
        p.wanderAngle += p.wanderRate * dt;

        // Subtle speed breathing so some motes pause momentarily while neighbors drift
        const speedMod =
          0.55 + 0.45 * Math.sin(p.age * (p.oscFreqX * 0.7) + p.oscPhaseY);
        const targetVx =
          Math.cos(p.wanderAngle) * p.baseSpeed * speedMod +
          Math.sin(p.age * p.oscFreqX + p.oscPhaseX) * p.oscAmpX;
        const targetVy =
          Math.sin(p.wanderAngle) * p.baseSpeed * speedMod +
          Math.cos(p.age * p.oscFreqY + p.oscPhaseY) * p.oscAmpY -
          0.6; // ultra-subtle upward buoyancy

        // Smooth velocity easing (no abrupt acceleration)
        const ease = Math.min(1, dt * (0.45 + p.driftStrength * 0.08));
        p.vx += (targetVx - p.vx) * ease;
        p.vy += (targetVy - p.vy) * ease;

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // 3. Soft boundary containment, dampened bounce & corner avoidance
        const pad = p.size + 8;
        const softZone = 26;

        // Gentle inward steering near edges
        if (p.x < pad + softZone) {
          p.vx += ((pad + softZone - p.x) / softZone) * 14 * dt;
        } else if (p.x > width - pad - softZone) {
          p.vx -= ((p.x - (width - pad - softZone)) / softZone) * 14 * dt;
        }

        if (p.y < pad + softZone) {
          p.vy += ((pad + softZone - p.y) / softZone) * 14 * dt;
        } else if (p.y > height - pad - softZone) {
          p.vy -= ((p.y - (height - pad - softZone)) / softZone) * 14 * dt;
        }

        // Strict containment with dampened bounce
        if (p.x < pad) {
          p.x = pad;
          p.vx = Math.abs(p.vx) * 0.65;
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        } else if (p.x > width - pad) {
          p.x = width - pad;
          p.vx = -Math.abs(p.vx) * 0.65;
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        }

        if (p.y < pad) {
          p.y = pad;
          p.vy = Math.abs(p.vy) * 0.65;
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        } else if (p.y > height - pad) {
          p.y = height - pad;
          p.vy = -Math.abs(p.vy) * 0.65;
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        }

        nextParticles.push(p);
      }

      // Keep a minimal quiet ambient presence if all particles aged out
      if (nextParticles.length < 7 && pendingRef.current.length === 0) {
        nextParticles.push(
          createParticle(
            rand(width * 0.15, width * 0.85),
            rand(height * 0.15, height * 0.85),
            pickBirthColor(initialPaletteRef.current),
            false
          )
        );
      }

      particlesRef.current = nextParticles;
      drawParticles();
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Enqueue gradual organic release whenever the selected palette changes
  // Existing particles are never cleared, restarted, or recolored.
  const hasMountedSelectionRef = useRef(false);
  useEffect(() => {
    initialPaletteRef.current = palette;

    if (!hasMountedSelectionRef.current) {
      hasMountedSelectionRef.current = true;
      return;
    }

    if (reducedMotionRef.current) return;

    const isBottomMobile =
      palettes.length > 4 &&
      typeof window !== "undefined" &&
      window.innerWidth < 640;

    const originXRatio = isBottomMobile
      ? (activeIndex + 0.5) / palettes.length
      : 0.95;
    const originYRatio = isBottomMobile
      ? 0.92
      : (50 + (activeIndex - (palettes.length - 1) / 2) * 9.5) / 100;
    const releaseCount = Math.floor(rand(7, 10));

    // Cap queued emissions on rapid palette switching to keep density subtle and smooth
    if (pendingRef.current.length > 18) {
      pendingRef.current = pendingRef.current.slice(-10);
    }

    // Release progressively over ~2.2s with irregular organic spacing
    let cumulativeDelay = rand(0.03, 0.12);
    for (let i = 0; i < releaseCount; i++) {
      pendingRef.current.push({
        delay: cumulativeDelay,
        originXRatio,
        originYRatio,
        fromBottom: isBottomMobile,
        rgb: pickBirthColor(palette),
      });
      cumulativeDelay += rand(0.12, 0.34);
    }
  }, [activeIndex, palette, palettes.length]);

  return (
    <div className="relative">
      {/* Escenario compacto con fondo dinámico, partículas orgánicas persistentes y lengüetas */}
      <div
        ref={containerRef}
        className="relative aspect-4/5 max-h-[430px] sm:max-h-[490px] w-full mx-auto overflow-hidden border border-beige/80 shadow-md transition-colors duration-700"
        style={{
          background: `linear-gradient(145deg, ${palette.primaryColor}, ${palette.secondaryColor})`,
        }}
      >
        {/* Capa 0: Fondo dinámico sutil */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: ["-8%", "10%", "-8%"],
                    y: ["-6%", "8%", "-6%"],
                    scale: [1, 1.12, 1],
                  }
            }
            transition={{
              x: { duration: 15, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 18, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -top-1/4 -left-1/4 w-[90%] h-[90%] rounded-full blur-3xl opacity-55 transition-colors duration-1000"
            style={{
              background: `radial-gradient(circle, ${palette.backgroundLightColor || palette.secondaryColor} 0%, transparent 70%)`,
            }}
          />

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: ["10%", "-10%", "10%"],
                    y: ["8%", "-8%", "8%"],
                    scale: [1.08, 0.96, 1.08],
                  }
            }
            transition={{
              x: { duration: 17, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 14, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -bottom-1/4 -right-1/4 w-[95%] h-[95%] rounded-full blur-3xl opacity-65 transition-colors duration-1000"
            style={{
              background: `radial-gradient(circle, ${palette.primaryColor} 0%, transparent 68%)`,
            }}
          />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-68 h-56 sm:h-68 rounded-full border border-white/20 bg-white/8" />
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-44 sm:w-56 h-5 rounded-full bg-black/20 blur-md" />
        </div>

        {/* Capa 1: Simulación persistente en Canvas (siempre detrás del mandil) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 z-[5] w-full h-full pointer-events-none"
        />

        {/* Capa 2: Mandil (siempre por encima de las partículas y del fondo) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`model-${palette.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`absolute inset-0 z-10 flex items-end justify-center pointer-events-none ${
              palettes.length > 4 ? "pb-16 sm:pb-0 sm:pr-16" : "pr-16 sm:pr-16"
            }`}
          >
            <div className="relative w-full h-[92%]">
              <Image
                src={palette.modelApronImage}
                alt={`Modelo con mandil Florytela — ${palette.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-bottom"
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Capa 3: Lengüetas / marcadores de color integrados en la foto */}
        <PaletteSelector
          palettes={palettes}
          activeIndex={activeIndex}
          onChange={onChange}
        />
      </div>
    </div>
  );
}