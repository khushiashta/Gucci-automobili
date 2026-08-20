"use client";

import { motion } from "framer-motion";

export default function Commission() {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-[#7d171d] text-[#f3eee5]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 md:py-32 lg:px-16 xl:px-20">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-[10px] uppercase tracking-[0.4em] text-white/45"
        >
          04&nbsp;&nbsp;·&nbsp;&nbsp;Private Viewing
        </motion.p>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-10"
        >
          <h2 className="max-w-5xl font-serif text-6xl leading-[0.82] tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-[9rem]">
            Yours,
            <br />
            exceptionally.
          </h2>
        </motion.div>

        {/* Bottom content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-20 grid gap-12 border-t border-white/20 pt-10 md:grid-cols-2 md:items-end"
        >
          <div>
            <p className="max-w-md text-sm leading-7 text-white/60">
              Gucci Automobili 01 is produced in an edition of only 67
              automobiles. Private viewings are available by invitation.
            </p>

            <p className="mt-8 font-serif text-4xl sm:text-5xl">
              €420,000
            </p>
          </div>

          <div className="md:flex md:justify-end">
            <a
              href="mailto:automobili@gucci.com"
              className="group inline-flex items-center gap-6 border border-white/60 px-7 py-4 text-[10px] uppercase tracking-[0.3em] transition-all duration-300 hover:bg-[#f3eee5] hover:text-[#7d171d]"
            >
              Request a Private Viewing

              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-24 flex flex-col gap-5 border-t border-white/15 pt-7 text-[9px] uppercase tracking-[0.3em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>Gucci Automobili</p>

          <p>Milano · Italia</p>

          <p>© 2026</p>
        </div>

      </div>
    </section>
  );
}