import React from "react";
import { cn } from "@/lib/utils";

export type AtelierPatternVariant =
  | "concentric-right"
  | "concentric-left"
  | "arc-top-right"
  | "arc-bottom-left"
  | "minimal-ring";

export type AtelierPatternTone = "light" | "burgundy";
export type AtelierPatternIntensity = "whisper" | "subtle" | "editorial";

interface AtelierPatternProps {
  variant?: AtelierPatternVariant;
  tone?: AtelierPatternTone;
  intensity?: AtelierPatternIntensity;
  withDots?: boolean;
  className?: string;
}

const INTENSITY_OPACITY: Record<AtelierPatternIntensity, string> = {
  whisper: "opacity-35",
  subtle: "opacity-55",
  editorial: "opacity-80",
};

export function AtelierPattern({
  variant = "concentric-right",
  tone = "light",
  intensity = "subtle",
  withDots = false,
  className,
}: AtelierPatternProps) {
  const isDark = tone === "burgundy";
  const ringSolid = isDark ? "border-ivory/16" : "border-beige/70";
  const ringDashed = isDark ? "border-beige/14" : "border-beige/55";
  const hairline = isDark ? "bg-ivory/12" : "bg-beige/45";
  const glowPrimary = isDark ? "bg-ivory/5" : "bg-beige/30";
  const glowAccent = isDark ? "bg-beige/6" : "bg-burgundy/[0.035]";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 z-0 pointer-events-none select-none overflow-hidden",
        INTENSITY_OPACITY[intensity],
        className
      )}
    >
      {/* Optional ultra-subtle tailoring dot grid */}
      {withDots && (
        <div
          className={cn(
            "absolute inset-0 bg-size-[32px_32px]",
            isDark
              ? "opacity-[0.06] bg-[radial-gradient(#FAF8F5_1px,transparent_1px)]"
              : "opacity-[0.018] bg-[radial-gradient(#550B14_1px,transparent_1px)]"
          )}
        />
      )}

      {variant === "concentric-right" && (
        <>
          <div
            className={cn(
              "absolute -right-28 sm:-right-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] lg:w-[660px] lg:h-[660px] rounded-full border",
              ringSolid
            )}
          />
          <div
            className={cn(
              "absolute -right-28 sm:-right-24 top-1/2 -translate-y-1/2 w-[310px] h-[310px] sm:w-[430px] sm:h-[430px] lg:w-[520px] lg:h-[520px] rounded-full border border-dashed",
              ringDashed
            )}
          />
          <div
            className={cn(
              "hidden lg:block absolute right-[42%] top-0 bottom-0 w-px",
              hairline
            )}
          />
          <div
            className={cn(
              "absolute top-12 right-20 w-48 h-48 rounded-full blur-3xl",
              glowPrimary
            )}
          />
        </>
      )}

      {variant === "concentric-left" && (
        <>
          <div
            className={cn(
              "absolute -left-32 sm:-left-28 top-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[540px] sm:h-[540px] lg:w-[620px] lg:h-[620px] rounded-full border",
              ringSolid
            )}
          />
          <div
            className={cn(
              "absolute -left-32 sm:-left-28 top-1/2 -translate-y-1/2 w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] lg:w-[480px] lg:h-[480px] rounded-full border border-dashed",
              ringDashed
            )}
          />
          <div
            className={cn(
              "hidden lg:block absolute left-[38%] top-0 bottom-0 w-px",
              hairline
            )}
          />
        </>
      )}

      {variant === "arc-top-right" && (
        <>
          <div
            className={cn(
              "absolute -top-44 -right-32 sm:-top-52 sm:-right-28 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[560px] lg:h-[560px] rounded-full border",
              ringSolid
            )}
          />
          <div
            className={cn(
              "absolute -top-32 -right-20 sm:-top-40 sm:-right-16 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full border border-dashed",
              ringDashed
            )}
          />
          <div
            className={cn(
              "absolute top-10 right-16 w-40 h-40 rounded-full blur-3xl",
              glowAccent
            )}
          />
        </>
      )}

      {variant === "arc-bottom-left" && (
        <>
          <div
            className={cn(
              "absolute -bottom-44 -left-32 sm:-bottom-52 sm:-left-28 w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] lg:w-[580px] lg:h-[580px] rounded-full border",
              ringSolid
            )}
          />
          <div
            className={cn(
              "absolute -bottom-32 -left-20 sm:-bottom-36 sm:-left-16 w-[270px] h-[270px] sm:w-[370px] sm:h-[370px] lg:w-[430px] lg:h-[430px] rounded-full border border-dashed",
              ringDashed
            )}
          />
          <div
            className={cn(
              "hidden md:block absolute left-12 top-0 bottom-0 w-px",
              hairline
            )}
          />
        </>
      )}

      {variant === "minimal-ring" && (
        <>
          <div
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] lg:w-[640px] lg:h-[640px] rounded-full border",
              ringSolid
            )}
          />
          <div
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[430px] sm:h-[430px] lg:w-[510px] lg:h-[510px] rounded-full border border-dashed",
              ringDashed
            )}
          />
        </>
      )}
    </div>
  );
}
