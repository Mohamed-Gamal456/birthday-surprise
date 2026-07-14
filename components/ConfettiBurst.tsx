// components/ConfettiBurst.tsx
"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface ConfettiBurstProps {
  /** When it flips from false to true, the confetti fires. */
  isActive: boolean;
}

/**
 * Fires a celebratory confetti burst once `isActive` becomes true.
 * Uses canvas-confetti directly against a full-viewport canvas so it
 * layers above every other element without affecting layout.
 */
export default function ConfettiBurst({ isActive }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasFired = useRef(false);

  useEffect(() => {
    if (!isActive || hasFired.current || !canvasRef.current) return;
    hasFired.current = true;

    const fire = confetti.create(canvasRef.current, { resize: true, useWorker: true });

    const colors = ["#F2D28A", "#E8B94A", "#B3121C", "#FBF1DD", "#E4593F"];

    // A gentle multi-burst sequence rather than one single blast
    fire({ particleCount: 90, spread: 100, origin: { y: 0.6 }, colors });
    setTimeout(() => fire({ particleCount: 60, angle: 60, spread: 80, origin: { x: 0 }, colors }), 250);
    setTimeout(() => fire({ particleCount: 60, angle: 120, spread: 80, origin: { x: 1 }, colors }), 250);
    setTimeout(() => fire({ particleCount: 100, spread: 130, origin: { y: 0.5 }, colors }), 600);
  }, [isActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
