"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function House() {
  return (
    <section
      id="house"
      className="overflow-hidden bg-[#f3eee5] text-[#1b1917]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 md:py-32 lg:px-16 xl:px-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid gap-12 lg:grid-cols-[1fr_0.8fr]"
        >
          <div>
            <p className="mb-7 text-[10px] uppercase tracking-[0.4em] text-black/45">
              03&nbsp;&nbsp;·&nbsp;&nbsp;The House
            </p>

            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.04em] sm:text-6xl md:text-8xl">
              An icon
              <br />
              in motion.
            </h2>
          </div>

          <div className="flex items-end lg:justify-end">
            <p className="max-w-md text-sm leading-7 text-black/60">
              Born from the language of Italian luxury, Gucci Automobili
              brings together sculptural design, meticulous craftsmanship
              and the freedom of the open road.
            </p>
          </div>
        </motion.div>

        {/* Editorial Content */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:gap-20">

          {/* Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            className="max-w-xl"
          >
            <p className="text-[9px] uppercase tracking-[0.35em] text-black/40">
              Italian craftsmanship
            </p>

            <p className="mt-8 font-serif text-4xl leading-[1.05] tracking-[-0.025em] sm:text-5xl md:text-6xl">
              Every curve,
              <br />
              stitch and surface
              <br />
              is considered.
            </p>

            <p className="mt-8 max-w-md text-sm leading-7 text-black/55">
              From the first sketch to the final detail, every element is
              created with the same attention to beauty, proportion and
              character that defines the House.
            </p>
          </motion.div>

          {/* Portrait Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1 }}
            className="relative mx-auto w-full max-w-[520px] overflow-hidden"
          >
            <Image
              src="/images/gucci-detail.jpg"
              alt="Gucci Automobili craftsmanship detail"
              width={736}
              height={981}
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="h-auto w-full transition-transform duration-[1.5s] ease-out hover:scale-[1.02]"
            />
          </motion.div>

        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-24 border-t border-black/15 pt-10"
        >
          <p className="max-w-3xl font-serif text-2xl leading-tight sm:text-3xl">
            Nothing is ordinary.
            <br />
            Nothing is accidental.
          </p>
        </motion.div>

      </div>
    </section>
  );
}