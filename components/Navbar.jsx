"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-6 text-white md:px-10 lg:px-16"
    >
      {/* Logo */}
      <a
        href="#"
        className="text-xl font-medium tracking-[0.2em] transition-opacity hover:opacity-70"
      >
        GUCCI
      </a>

      {/* Navigation */}
      <div className="hidden items-center gap-10 text-[10px] uppercase tracking-[0.25em] md:flex">
        <a
          href="#journey"
          className="transition-opacity duration-300 hover:opacity-50"
        >
          The Journey
        </a>

        <a
          href="#car"
          className="transition-opacity duration-300 hover:opacity-50"
        >
          The Car
        </a>

        <a
          href="#house"
          className="transition-opacity duration-300 hover:opacity-50"
        >
          The Craft
        </a>
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="group inline-flex items-center gap-3 border border-white/60 px-4 py-2.5 text-[9px] uppercase tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-[#7d171d]"
      >
        Private Viewing

        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>
    </motion.nav>
  );
}