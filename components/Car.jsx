"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Car() {
  return (
    <section
      id="car"
      className="overflow-hidden bg-[#7d171d] text-[#f3eee5]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 md:py-32 lg:px-16 xl:px-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <div>
            <p className="mb-7 text-[10px] uppercase tracking-[0.4em] text-white/55">
              02&nbsp;&nbsp;·&nbsp;&nbsp;The Automobile
            </p>

            <h2 className="font-serif text-6xl leading-[0.82] tracking-[-0.04em] sm:text-7xl md:text-8xl">
              GUCCI
              <br />
              AUTOMOBILI 01
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/65 lg:pb-2">
            A grand touring automobile imagined in Milan.
            Sculpted for open roads, golden hours and the
            art of arriving beautifully.
          </p>
        </motion.div>

        {/* Product image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="relative mt-16 aspect-[4/3] overflow-hidden sm:mt-20 lg:aspect-[16/8]"
        >
          <Image
            src="/images/main-car.jpeg"
            alt="Gucci Automobili 01 — cherry red vintage convertible"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 85vw"
            className="object-cover object-[center_80%] transition-transform duration-[1.5s] ease-out hover:scale-[1.025]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
            <p className="text-[9px] uppercase tracking-[0.35em] text-white/65">
              Automobili Milano
            </p>

            <p className="mt-2 font-serif text-2xl sm:text-3xl">
              Made to be remembered.
            </p>
          </div>
        </motion.div>

        {/* Specifications */}
        <div className="mt-16 border-t border-white/20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">

            <Spec
              number="01"
              label="Engine"
              value="4.7L V8"
            />

            <Spec
              number="02"
              label="Power"
              value="320 HP"
            />

            <Spec
              number="03"
              label="Transmission"
              value="5-Speed"
            />

            <Spec
              number="04"
              label="Production"
              value="67 Units"
            />

          </div>
        </div>

        {/* Purchase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-20 flex flex-col gap-10 border-t border-white/20 pt-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-white/45">
              Limited production
            </p>

            <p className="mt-3 font-serif text-4xl sm:text-5xl">
              €420,000
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-6 border border-white/60 px-7 py-4 text-[10px] uppercase tracking-[0.3em] transition-all duration-300 hover:bg-[#f3eee5] hover:text-[#7d171d]"
          >
            Request a Private Viewing

            <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Spec({ number, label, value }) {
  return (
    <div className="border-b border-white/20 py-7 sm:px-6 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
      <div className="flex items-start justify-between gap-4">
        <span className="text-[9px] tracking-[0.25em] text-white/35">
          {number}
        </span>

        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/45">
            {label}
          </p>

          <p className="mt-3 font-serif text-2xl">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}