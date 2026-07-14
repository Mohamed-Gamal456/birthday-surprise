// app/love-letter/page.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FloatingBackground from "@/components/FloatingBackground";
import HeartDraw from "@/components/HeartDraw";
import Envelope from "@/components/Envelope";
import LetterReveal from "@/components/LetterReveal";
import MemoryGallery from "@/components/MemoryGallery";
import ConfettiBurst from "@/components/ConfettiBurst";

// The scene advances through these stages in order
type Stage = "heart" | "envelope" | "letter" | "notes";

const STAGE_ORDER: Stage[] = ["heart", "envelope", "letter", "notes"];

export default function LoveLetterPage() {
  const [stage, setStage] = useState<Stage>("heart");
  const [confettiActive, setConfettiActive] = useState(false);

  const goToNextStage = () => {
    const currentIndex = STAGE_ORDER.indexOf(stage);
    const next = STAGE_ORDER[currentIndex + 1];
    if (next) setStage(next);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-ember-900 via-ember-700 to-ember-600">
      <div className="grain-overlay absolute inset-0" />
      <FloatingBackground variant="ember" />
      <ConfettiBurst isActive={confettiActive} />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
        <AnimatePresence mode="wait">
          {stage === "heart" && (
            <motion.div
              key="heart"
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <HeartDraw onDrawn={() => setTimeout(goToNextStage, 1300)} />
              <p className="mt-6 font-script text-3xl text-parchment">for you, always</p>
            </motion.div>
          )}

          {stage === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Envelope onOpened={goToNextStage} />
            </motion.div>
          )}

          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <LetterReveal
                onComplete={() => {
                  goToNextStage();
                  setConfettiActive(true);

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              />
            </motion.div>
          )}

          {stage === "notes" && (
            <motion.div
              key="notes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <p className="text-center font-script text-3xl text-parchment">
                A few more little things…
              </p>
              <MemoryGallery />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
