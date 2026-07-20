"use client";

import { motion } from "framer-motion";
import Marquee from "./Marquee";

const clients = [
  "Netlush Technologies",
  "Modern Computerz",
  "Pohar Community & Paramedical College",
  "PSKL Lilliput",
  "JK Solar",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-32"
    >
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[60vw] w-[60vw] max-h-[720px] max-w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[120px] bg-radial-glow"
        style={{ ["--glow-color" as string]: "#E7B457" }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-mono text-xs uppercase tracking-widest2 text-amber"
        >
          Reel 01 · Video Editor &amp; Motion Storyteller
        </motion.p>

        <h1 className="font-display leading-[0.85] text-bone">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="block text-[15vw] tracking-tightest2 md:text-[9vw]"
          >
            EDIT.&nbsp;GRADE.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="text-stroke block text-[15vw] tracking-tightest2 md:text-[9vw]"
          >
            DELIVER.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <p className="max-w-md text-balance text-sm leading-relaxed text-mute md:text-base">
            I cut brand films, product advertisements and on-site documentation
            for growing companies — five collections, every frame graded and
            paced for the platforms they live on.
          </p>

          <a
            href="#work"
            data-cursor="grow"
            className="glass group flex shrink-0 items-center gap-3 rounded-full py-3 pl-6 pr-3 text-sm uppercase tracking-widest2 text-bone transition-colors hover:border-amber"
          >
            View Collections
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber text-ink transition-transform duration-300 group-hover:rotate-45">
              ↗
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-10"
      >
        <Marquee items={clients} />
      </motion.div>
    </section>
  );
}
