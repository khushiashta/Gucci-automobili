"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Journey() {
  return (
    <section
      id="journey"
      className="bg-[#f3eee5] text-[#171717]"
    >
      {/* Main Journey */}
      <div className="mx-auto grid min-h-[780px] max-w-[1600px] grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">

        {/* LEFT — Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center px-8 py-20 sm:px-12 lg:px-16 xl:px-20"
        >
          <p className="mb-8 text-[10px] uppercase tracking-[0.35em] text-[#7d171d]">
            01&nbsp;&nbsp;·&nbsp;&nbsp;The Journey
          </p>

          <h2 className="max-w-[560px] font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Some journeys
            <br />
            deserve a story.
          </h2>

          <div className="my-10 h-[1px] w-12 bg-[#7d171d]" />

          <p className="max-w-[400px] text-sm leading-7 text-black/60 sm:text-base">
            There are cars that take you somewhere.
            <br />
            And then there are cars that make the
            <br />
            journey itself worth remembering.
          </p>
        </motion.div>

        {/* RIGHT — Journey Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="relative min-h-[560px] overflow-hidden lg:min-h-[780px]"
        >
          <Image
            src="/images/journey-car.jpeg"
            alt="Italian coastal road"
            fill
            sizes="(max-width: 1024px) 100vw, 57.5vw"
            className="object-cover object-[58%_bottom] transition-transform duration-[1.5s] ease-out hover:scale-[1.03]"
          />

          {/* Very subtle cinematic overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          {/* Caption */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="absolute bottom-8 left-8 text-white sm:bottom-10 sm:left-10"
          >
            <p className="mb-3 text-[9px] uppercase tracking-[0.35em]">
              Italian Summer
            </p>

            <h3 className="font-serif text-3xl leading-[0.95] italic sm:text-4xl">
              Wherever
              <br />
              the road leads.
            </h3>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="border-t border-black/10">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 sm:grid-cols-3">

          {/* 01 */}
          <div className="border-b border-black/10 px-8 py-10 sm:border-b-0 sm:border-r sm:px-12 lg:px-20">
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[#7d171d]">
              01
            </p>

            <h4 className="font-serif text-3xl">
              The Coast
            </h4>

            <p className="mt-2 text-sm text-black/50">
              Endless horizons.
            </p>
          </div>

          {/* 02 */}
          <div className="border-b border-black/10 px-8 py-10 sm:border-b-0 sm:border-r sm:px-12 lg:px-20">
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[#7d171d]">
              02
            </p>

            <h4 className="font-serif text-3xl">
              The Sun
            </h4>

            <p className="mt-2 text-sm text-black/50">
              Golden hours.
            </p>
          </div>

          {/* 03 */}
          <div className="px-8 py-10 sm:px-12 lg:px-20">
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[#7d171d]">
              03
            </p>

            <h4 className="font-serif text-3xl">
              The Road
            </h4>

            <p className="mt-2 text-sm text-black/50">
              Made for moments.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}