// components/GreetingCards.tsx
"use client";

import { motion } from "framer-motion";
import { greetingCards } from "@/lib/data";

// Alternate slight rotations so cards don't feel perfectly mechanical
const rotations = [-4, 3, -2, 5];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -60, rotate: 0 },
  visible: (rotate: number) => ({
    opacity: 1,
    x: 0,
    rotate,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * Reveals each greeting card in sequence as the section scrolls
 * into view, using a staggered slide-in with a slight rotation
 * and soft shadow for a stacked, handwritten-note feel.
 */
export default function GreetingCards() {
  return (
    <section className="relative overflow-hidden px-6 py-18">
      <div className="absolute inset-0 -z-10 overflow-hidden">

      <div className="
      absolute
      left-1/2
      top-20
      h-[450px]
      w-[450px]
      -translate-x-1/2
      rounded-full
      bg-pink-300/20
      blur-[130px]
      " />

      <div className="
      absolute
      left-10
      bottom-0
      h-[300px]
      w-[300px]
      rounded-full
      bg-rose-300/15
      blur-[120px]
      " />

      <div className="
      absolute
      right-10
      top-24
      h-[250px]
      w-[250px]
      rounded-full
      bg-yellow-200/20
      blur-[120px]
      " />

    </div>
      <motion.h3
        initial={{
            opacity:0,
            y:50,
            scale:.9,
            filter:"blur(10px)"
        }}

        whileInView={{
            opacity:1,
            y:0,
            scale:1,
            filter:"blur(0px)"
        }}

        viewport={{once:true}}

        transition={{
            duration:.9,
            ease:[0.22,1,0.36,1]
        }}
        className="
        mb-20
        text-center
        font-display
        text-4xl
        md:text-6xl
        font-black
        text-plum-700
        "
      >
        A few words, just for you
      </motion.h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {greetingCards.map((card, i) => (
          <motion.article
            key={card.id}
            custom={rotations[i % rotations.length]}
            variants={cardVariants}
            whileHover={{
              y: -15,
              scale: 1.04,
              rotate: 0,
              boxShadow: "0 35px 80px rgba(255,100,150,.25)",
            }}
            className="
              group
              relative
              overflow-hidden
              min-h-[260px]
              rounded-[32px]
              border
              border-white/50
              bg-white/55
              backdrop-blur-2xl
              p-8
              shadow-[0_25px_70px_rgba(255,120,170,.15)]
              transition-all
              duration-500
            "
          >

            {/* ✨ Shine Effect */}
            <motion.div
              className="
                absolute
                inset-0
                bg-gradient-to-tr
                from-transparent
                via-white/40
                to-transparent
                skew-x-[-20deg]
              "
              animate={{
                x: ["-150%", "150%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 3,
              }}
            />
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-br
                from-white/20
                via-transparent
                to-pink-100/20
              "
            />
            {/* محتوى الكارت */}
            <div className="relative z-10">
              <h4 className="font-display text-2xl font-semibold text-plum-600">
                {card.title}
              </h4>

              <p className="mt-3 font-body text-sm leading-relaxed text-plum-500/90">
                {card.body}
              </p>
            </div>

            <p className="relative z-10 mt-6 self-end font-script text-2xl text-blush-600">
              — {card.signature}
            </p>

          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
