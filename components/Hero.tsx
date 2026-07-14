// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/lib/data";

/**
 * Opening scene of the page: the big title fades and scales in,
 * the recipient's name follows in a script face, and the profile
 * photo arrives last with a soft bounce, then floats continuously.
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-screen overflow-hidden items-center justify-center px-6 text-center">

      {/* Background Glow */}
      <div className="absolute inset-0">
          <div className="absolute left-[-200px] top-[-120px] h-[500px] w-[500px] rounded-full bg-pink-300/30 blur-[140px]" />
          <div className="absolute right-[-180px] bottom-[-120px] h-[450px] w-[450px] rounded-full bg-rose-400/20 blur-[150px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-3 font-body text-xs uppercase tracking-[0.4em] text-plum-500/70"
      >
        A little celebration for
      </motion.p>

      <motion.h1
        initial={{
            opacity:0,
            scale:.7,
            y:60
        }}
        animate={{
            opacity:1,
            scale:1,
            y:0
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="
        font-display
        text-5xl
        md:text-7xl
        font-black
        tracking-tight
        bg-gradient-to-r
        from-rose-500
        via-pink-500
        to-red-500
        bg-clip-text
        text-transparent
        drop-shadow-[0_5px_30px_rgba(255,0,100,.25)]
        "
      >
        Happy Birthday
      </motion.h1>

      <motion.h2
        initial={{
            opacity:0,
            y:40,
            scale:.8
        }}
        animate={{
            opacity:1,
            y:0,
            scale:1
        }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="
        mt-7
        font-script
        text-7xl
        md:text-7xl
        text-rose-500
        drop-shadow-lg
        "
      >
        {siteConfig.recipientName}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-3 font-body text-sm tracking-wide text-plum-500/80"
      >
        Turning {siteConfig.age} today ✦
      </motion.p>

      {/* Profile photo — bounces in, then floats gently forever */}
      <motion.div
        initial={{
          opacity: 0,
          y: 100,
          scale: 0.6,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.2,
          delay: 1,
          type: "spring",
          stiffness: 100,
          damping: 12,
        }}
        className="
          relative
          mt-12
          mx-auto
          h-64
          w-64
          md:h-72
          md:w-72
        "
      >
      {/* Glow خلف الصورة */}
      <div className="absolute inset-[-18px] rounded-full bg-pink-400/40 blur-[70px] animate-pulse" />

      {/* الحلقة الخارجية */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-300 via-rose-300 to-red-300 p-[8px]">
        <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-white bg-white shadow-[0_25px_80px_rgba(255,80,140,.35)]">

          <Image
            src={siteConfig.profileImage}
            alt={`Photo of ${siteConfig.recipientName}`}
            fill
            priority
            sizes="240px"
            className="object-cover transition-transform duration-700 hover:scale-110"
          />

          {/* لمعان متحرك */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0"
            animate={{
              x: ["-120%", "120%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 2,
            }}
          />
        </div>
      </div>

      {/* دوائر زخرفية */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-[-18px]"
      >
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-pink-400 shadow-lg" />
        <div className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-rose-400 shadow-lg" />
        <div className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-yellow-300 shadow-lg" />
        <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-red-400 shadow-lg" />
      </motion.div>
    </motion.div>

    <motion.p
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 1.7,
        duration: 0.8,
      }}
      className="
        mt-8
        text-base
        md:text-lg
        font-medium
        text-rose-500/80
        tracking-wide
        italic
      "
    >
      Every moment is better with you{" "}
      <motion.span
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="inline-block"
      >
        ❤️
      </motion.span>
    </motion.p>

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 1.8,
        duration: 0.5,
      }}
      className="mt-2"
    >
      <motion.div
        animate={{
          y: [0, 12, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-4xl"
      >
        ⌄
      </motion.div>
    </motion.div>
    </div>
  </section>
  );
}
