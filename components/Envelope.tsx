// components/Envelope.tsx
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";

type Phase = "closed" | "flap-open" | "letter-out";

interface EnvelopeProps {
  /** Called once the letter has fully slid out and is ready to be read. */
  onOpened?: () => void;
}

/**
 * A layered CSS/SVG envelope: the body slides up into view, the flap
 * folds open, and the letter card slides upward out of the pocket.
 * Built from stacked absolutely-positioned pieces rather than a single
 * image so every step can be animated independently.
 */
export default function Envelope({ onOpened }: EnvelopeProps) {
  const [phase, setPhase] = useState<Phase>("closed");

  // Auto-advance through the open sequence once mounted
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("flap-open"), 700);
    const t2 = setTimeout(() => setPhase("letter-out"), 1700);
    const t3 = setTimeout(() => onOpened?.(), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onOpened]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto h-56 w-80 sm:h-64 sm:w-96"
    >
      {/* Envelope back / pocket */}
      <div className="absolute inset-0 rounded-md bg-parchment shadow-soft" />

      {/* Letter card — slides up out of the pocket */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={
          phase === "letter-out"
            ? { y: -170, opacity: 1 }
            : { y: 10, opacity: phase === "closed" ? 0 : 1 }
        }
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-6 top-6 z-10 flex h-48 items-start justify-center rounded-sm bg-white p-4 text-center shadow-lg sm:h-56"
      >
        <p className="font-script text-lg text-ember-600">
          Dear {siteConfig.recipientName} — open me
        </p>
      </motion.div>

      {/* Envelope left + right side triangles */}
      <div className="absolute inset-0 z-20 overflow-hidden rounded-md">
        <div
          className="absolute left-0 top-0 h-full w-1/2 bg-parchment"
          style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
        />
        <div
          className="absolute right-0 top-0 h-full w-1/2 bg-parchment"
          style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
        />
      </div>

      {/* Envelope flap — folds open like a real triangle flap */}
      <motion.div
        initial={{ rotateX: 0 }}
        animate={{ rotateX: phase === "closed" ? 0 : -170 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
        className="absolute inset-x-0 top-0 z-30 h-28 origin-top"
      >
        <div
          className="h-full w-full bg-ember-100 shadow-md"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
      </motion.div>

      {/* Wax seal on the flap tip */}
      <motion.div
        animate={{ opacity: phase === "closed" ? 1 : 0, scale: phase === "closed" ? 1 : 0.6 }}
        transition={{ duration: 0.4 }}
        className="absolute left-1/2 top-[46px] z-40 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-ember-500 text-white shadow-md"
      >
        ♥
      </motion.div>
    </motion.div>
  );
}
