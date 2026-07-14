"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { memories } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 1,
      staggerChildren: 0.6,
    },
  },
};

const item = {
    hidden: {
    opacity: 0,
    y: 90,
    scale: 0.8,
    },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
    duration: 1.2,
    ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rotations = [
  "-rotate-6",
  "rotate-3",
  "-rotate-4",
  "rotate-5",
  "-rotate-3",
  "rotate-4",
];

const positions = [
  "mt-0",
  "mt-10",
  "-mt-6",
  "mt-8",
  "-mt-8",
  "mt-6",
];
export default function MemoryGallery() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-20 h-[350px] w-[350px] rounded-full bg-pink-500/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-rose-400/20 blur-[120px]" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
        duration: 1,
        delay: 0.4,
        }}
        className="mb-20 text-center"
      >
        <h2 className="font-script text-6xl text-white">
          Our Beautiful Memories ❤️
        </h2>

        <p className="mt-4 text-lg text-white/70">
          Every picture tells a story...
        </p>
      </motion.div>

      {/* Gallery */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="
        grid
        grid-cols-1
        gap-y-12
        gap-x-10
        md:grid-cols-2
        xl:grid-cols-3
        items-start
        "
      >
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{
            scale: 1.08,
            y: -20,
            rotate: 0,
            zIndex: 20,
            }}
            className={`
            group
            relative
            overflow-hidden
            shadow-[0_20px_60px_rgba(0,0,0,.35)]
            ${rotations[index]}
            ${positions[index]}
            transition-all
            duration-500
            `}
          >
            {memory.type === "image" ? (
              <div className="relative h-[460px] overflow-hidden rounded-sm">
                <Image
                  src={memory.src}
                  alt={`Memory ${index + 1}`}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>
            ) : (
              <video
                src={memory.src}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="
                h-[460px]
                w-full
               rounded-sm
                object-cover
                "
              />
            )}
          </motion.div>
        ))}
      </motion.div>
      
      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
        duration: 0.9,
        delay: 0.8,
        }}
        viewport={{ once: true }}
        className="mt-24 text-center"
      >
        <p className="font-script text-5xl text-white">
          Forever with you ❤️
        </p>
      </motion.div>

    </section>
  );
}