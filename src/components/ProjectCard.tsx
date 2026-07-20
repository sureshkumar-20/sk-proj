"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { pad2 } from "@/lib/utils";

export default function ProjectCard({
  project,
  index,
  accent,
  onOpen,
}: {
  project: Project;
  index: number;
  accent: string;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function enter() {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }
  function leave() {
    setHovered(false);
    videoRef.current?.pause();
  }

  return (
    <motion.button
      type="button"
      data-cursor="grow"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onClick={onOpen}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-ink-soft text-left"
    >
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: accent }}
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-75 transition-transform duration-700 group-hover:scale-100"
        src={project.videoUrl + "#t=0.5"}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-mute">
            Scene {pad2(index + 1)}
          </span>
          <motion.span
            animate={{ scale: hovered ? 1 : 0.8, opacity: hovered ? 1 : 0 }}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink"
            style={{ background: accent }}
          >
            ▶
          </motion.span>
        </div>
        <div>
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest2 text-mute">
            {project.category}
          </p>
          <h4 className="font-display text-xl leading-tight text-bone md:text-2xl">
            {project.title}
          </h4>
        </div>
      </div>
    </motion.button>
  );
}
