"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { letterLines, siteConfig } from "@/lib/data";

interface LetterRevealProps {
  onComplete?: () => void;
}

export default function LetterReveal({ onComplete }: LetterRevealProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (visibleCount < letterLines.length) {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 500);

      return () => clearTimeout(timer);
    }

    // بعد انتهاء الرسالة يظهر الزر
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 700);

    return () => clearTimeout(timer);
  }, [visibleCount]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        glass
        mx-auto
        max-w-2xl
        rounded-[32px]
        p-8
        md:p-12
        shadow-[0_25px_80px_rgba(0,0,0,.25)]
      "
    >
      {/* أعلى الرسالة */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-8 text-right font-script text-3xl text-rose-600"
      >
        To {siteConfig.recipientName} ❤️
      </motion.p>

      {/* الرسالة */}
      <div className="space-y-2">
        {letterLines.map((line, index) =>
          line === "" ? (
            <div
              key={index}
              className={index < visibleCount ? "h-5" : "hidden"}
            />
          ) : (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={
                index < visibleCount
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0 }
              }
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
              className="text-lg leading-9 text-plum-700"
            >
              {line}
            </motion.p>
          )
        )}
      </div>

      {/* التوقيع */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          visibleCount >= letterLines.length
            ? { opacity: 1 }
            : {}
        }
        transition={{ duration: 0.8 }}
        className="mt-10 text-right"
      >
        <p className="text-lg text-plum-500">
          With all my love,
        </p>

        <p className="font-script text-4xl text-rose-600">
          {siteConfig.senderName}
        </p>
      </motion.div>

      {/* زر Continue */}
      {showButton && (
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 flex justify-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={onComplete}
            className="
              rounded-full
              bg-gradient-to-r
              from-rose-500
              via-pink-500
              to-red-500
              px-8
              py-4
              text-lg
              font-semibold
              text-white
              shadow-xl
            "
          >
            Continue ❤️
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}