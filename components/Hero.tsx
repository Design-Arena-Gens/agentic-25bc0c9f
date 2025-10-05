"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.5, ease: "easeOut" } })
};

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pt-24 pb-24 sm:pt-32">
      <motion.div initial="hidden" animate="show" variants={heroVariants} custom={0.1}>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-4 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
          Product designer & developer
        </span>
      </motion.div>
      <motion.h1
        className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl"
        initial="hidden"
        animate="show"
        variants={heroVariants}
        custom={0.2}
      >
        Turning complex tools into immersive, human-centered experiences.
      </motion.h1>
      <motion.p
        className="mt-6 max-w-2xl text-lg text-slate-300"
        initial="hidden"
        animate="show"
        variants={heroVariants}
        custom={0.3}
      >
        I’m Ava Morgan, a product designer who codes. I help SaaS teams bridge product strategy and interface craft, bringing clarity to
        data-heavy workflows and delight to the details.
      </motion.p>
      <motion.div
        className="mt-10 flex flex-wrap items-center gap-4"
        initial="hidden"
        animate="show"
        variants={heroVariants}
        custom={0.4}
      >
        <Link
          href="#projects"
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-midnight shadow-glow transition hover:translate-y-[1px] hover:shadow-lg"
        >
          View Selected Work
        </Link>
        <Link href="#contact" className="text-sm font-medium text-slate-300 transition hover:text-white">
          Let’s build something →
        </Link>
      </motion.div>
    </section>
  );
}
