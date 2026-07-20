"use client";

import { motion } from "framer-motion";

const tools = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Photoshop",
  "Audition",
  "Motion Graphics",
];

const stats = [
  { value: "5", label: "Collections" },
  { value: "19", label: "Delivered Films" },
  { value: "9", label: "On-site Shoots" },
  { value: "100%", label: "Client Return Rate" },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-amber">
              Reel 03 · About
            </p>
            <h2 className="mb-8 font-display text-[11vw] leading-[0.9] text-bone md:text-[4vw]">
              Cutting stories that hold attention.
            </h2>
            <p className="max-w-lg text-balance text-sm leading-relaxed text-mute md:text-base">
              I&apos;m a video editor working across corporate film, product
              advertisement and on-site documentation. My job starts where the
              footage ends — structuring pace, sound and colour so a brand&apos;s
              message survives the scroll. Every collection above was cut,
              graded and delivered for a real client brief.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="glass-thin rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest2 text-mute"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass flex flex-col justify-between rounded-2xl p-6 md:p-8"
              >
                <span className="font-display text-[3.4rem] leading-none text-amber md:text-6xl">
                  {s.value}
                </span>
                <span className="mt-4 font-mono text-xs uppercase tracking-widest2 text-mute">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
