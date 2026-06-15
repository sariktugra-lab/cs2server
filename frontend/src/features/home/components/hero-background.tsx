"use client";

import { useState } from "react";
import { Particles } from "./particles";

interface HeroBackgroundProps {
  /**
   * Optional looping video background (e.g. "/videos/hero.mp4"). When absent or
   * if it fails to load, we gracefully fall back to the particle + gradient
   * treatment alone. Keep clips short, muted and compressed for performance.
   */
  videoSrc?: string;
  poster?: string;
}

/**
 * Layered hero backdrop:
 *  1. optional muted/looping video (with graceful fallback),
 *  2. animated gradient aurora blobs,
 *  3. interactive particle field,
 *  4. grid + vignette overlays for AAA depth.
 */
export function HeroBackground({ videoSrc, poster }: HeroBackgroundProps) {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {videoSrc && videoOk && (
        <video
          className="absolute inset-0 size-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          onError={() => setVideoOk(false)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Aurora gradient blobs */}
      <div className="absolute -top-32 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px] animate-float" />
      <div className="absolute -right-40 top-10 size-[34rem] rounded-full bg-chart-2/15 blur-[130px]" />
      <div className="absolute -left-40 top-1/2 size-[30rem] rounded-full bg-chart-4/12 blur-[130px]" />

      {/* Particle field */}
      <Particles className="absolute inset-0 size-full" density={90} />

      {/* Grid + vignette */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
