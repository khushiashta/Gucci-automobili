"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-black text-white">
      <motion.div
  initial={{ scale: 1.08 }}
  animate={{ scale: 1 }}
  transition={{
    duration: 2.5,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="absolute inset-0"
>
  <Image
    src="/images/red-car.jpeg"
    alt="Gucci Automobili vintage red convertible"
    fill
    priority
    className="object-cover object-[center_75%]"
  />
</motion.div>

      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      <div className="relative z-10 flex h-full -translate-y-8 flex-col items-center justify-center px-6 text-center md:-translate-y-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-4 text-xs uppercase tracking-[0.5em] text-white/80"
        >
          AUTOMOBILI · MILANO · 1967
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-6xl font-medium leading-[0.8] tracking-[-0.03em] sm:text-8xl md:text-[9rem]"
        >
          GUCCI
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-3 text-2xl tracking-[0.35em] sm:text-3xl md:text-5xl"
        >
          AUTOMOBILI
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-8 text-sm uppercase tracking-[0.35em] text-white/80"
        >
          The Art of Arriving
        </motion.p>

        <motion.a
  href="#car"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.8 }}
  className="mt-10 inline-block border border-white/70 px-7 py-4 text-[10px] uppercase tracking-[0.3em] text-white transition-all duration-300 hover:bg-white hover:text-black"
>
  Discover the car
</motion.a>
      </div>

      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "90px" }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-0 left-1/2 w-px bg-white/60"
      />
    </section>
  );
}