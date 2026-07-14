// components/HeartDraw.tsx
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface HeartDrawProps {
  /** Called once the draw-in animation has finished and the heartbeat begins. */
  onDrawn?: () => void;
}

/**
 * Signature moment of the "love letter" scene: a heart outline drawn
 * live with an animated SVG stroke (via framer-motion's pathLength),
 * which then settles into a continuous heartbeat pulse.
 */
export default function HeartDraw({ onDrawn }: HeartDrawProps) {
  const [isBeating, setIsBeating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBeating(true);
      onDrawn?.();
    }, 1900);
    return () => clearTimeout(timer);
  }, [onDrawn]);

  return (
    <div className="flex items-center justify-center">
      <motion.svg
        viewBox="0 0 200 180"
        className={`h-40 w-40 sm:h-56 sm:w-56 ${isBeating ? "animate-heartbeat" : ""}`}
      >
        <motion.path
          d="M100 165
             C 40 120, 10 85, 10 50
             C 10 20, 35 5, 60 5
             C 80 5, 95 18, 100 35
             C 105 18, 120 5, 140 5
             C 165 5, 190 20, 190 50
             C 190 85, 160 120, 100 165 Z"
          fill="transparent"
          stroke="#F2D28A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.6 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d="M100 165
             C 40 120, 10 85, 10 50
             C 10 20, 35 5, 60 5
             C 80 5, 95 18, 100 35
             C 105 18, 120 5, 140 5
             C 165 5, 190 20, 190 50
             C 190 85, 160 120, 100 165 Z"
          fill="#B3121C"
          initial={{ opacity: 0 }}
          animate={{ opacity: isBeating ? 0.85 : 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        />
      </motion.svg>
    </div>
  );
}
