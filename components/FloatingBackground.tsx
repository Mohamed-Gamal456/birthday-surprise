// components/FloatingBackground.tsx
"use client";

import { motion } from "framer-motion";

type Variant = "blush" | "ember";

interface FloatingBackgroundProps {
  variant?: Variant;
}

/**
 * Ambient, decorative backdrop used on both chapters of the site.
 * Purely visual — aria-hidden so screen readers skip straight to content.
 * Renders soft floating balloons, translucent orbs, and slow-drifting
 * particles using continuous CSS keyframe animations (see tailwind.config.js).
 */
export default function FloatingBackground({ variant = "blush" }: FloatingBackgroundProps) {
  const isBlush = variant === "blush";

  const balloonColors = isBlush
    ? ["bg-blush-300", "bg-blush-400", "bg-gold-300", "bg-blush-200"]
    : ["bg-ember-300", "bg-ember-100", "bg-gold-400", "bg-ember-500"];

  const orbColor = isBlush ? "bg-blush-200" : "bg-ember-300";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Large soft orbs for depth */}
      <div className={`absolute -top-24 -left-20 h-72 w-72 rounded-full ${orbColor} opacity-30 blur-3xl`} />
      <div className={`absolute bottom-0 -right-16 h-96 w-96 rounded-full ${orbColor} opacity-20 blur-3xl`} />

      {/* Floating balloons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={`balloon-${i}`}
          className="absolute animate-float"
          style={{
            left: `${8 + i * 15}%`,
            top: `${10 + (i % 3) * 18}%`,
            animationDelay: `${i * 0.6}s`,
            animationDuration: `${5 + (i % 3)}s`,
          }}
        >
          <div className={`relative h-10 w-8 rounded-[50%] ${balloonColors[i % balloonColors.length]} opacity-70 shadow-lg`}>
            <div className="absolute left-1/2 top-full h-10 w-px -translate-x-1/2 bg-current opacity-30" />
          </div>
        </div>
      ))}

      {/* Slow-drifting confetti particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={`particle-${i}`}
          className={`absolute bottom-0 block h-2 w-2 rounded-sm animate-drift ${
            i % 2 === 0 ? balloonColors[0] : balloonColors[1]
          }`}
          style={{
            left: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 9) * 0.9}s`,
            animationDuration: `${7 + (i % 5)}s`,
            opacity: 0.5,
          }}
        />
      ))}

      {/* A few gently pulsing dots for texture */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={`dot-${i}`}
          className={`absolute h-1.5 w-1.5 rounded-full ${isBlush ? "bg-plum-500" : "bg-gold-300"}`}
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 100}%` }}
          animate={{ opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </div>
  );
}
