"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Mail, ArrowRight } from "lucide-react";

export default function OpenLetterButton() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden flex flex-col items-center px-6 py-20 text-center">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300/20 blur-[120px]" />
      </div>

      <motion.p
        initial={{
          opacity: 0,
          y: 30,
          filter: "blur(8px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mb-10 text-lg text-plum-500"
      >
        There's one more thing waiting for you...
      </motion.p>

      <motion.button
        onClick={() => router.push("/love-letter")}
        initial={{
          opacity: 0,
          scale: 0.7,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          scale: 1.05,
          y: -3,
          boxShadow: "0 25px 70px rgba(255,80,140,.35)",
        }}
        whileTap={{
          scale: 0.96,
        }}
        className="
          group
          relative
          overflow-hidden
          inline-flex
          items-center
          gap-4
          rounded-full
          bg-gradient-to-r
          from-rose-500
          via-pink-500
          to-red-500
          px-10
          py-5
          text-lg
          font-semibold
          text-white
          shadow-[0_20px_60px_rgba(255,80,140,.25)]
        "
      >

        {/* Shine */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg]"
          animate={{
            x: ["-180%", "180%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "linear",
          }}
        />

        <motion.div
          animate={{
            rotate: [0, -12, 12, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
          className="relative z-10"
        >
          <Mail size={22} />
        </motion.div>

        <span className="relative z-10">
          Open the Letter
        </span>

        <motion.div
          className="relative z-10"
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <ArrowRight size={20} />
        </motion.div>

      </motion.button>

    </section>
  );
}