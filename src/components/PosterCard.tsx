"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Collection } from "@/lib/projects";
import { pad2 } from "@/lib/utils";

interface PosterCardProps {
  collection: Collection;
  index: number;
  count: number;
  previewUrl: string;
  onOpen: (id: string) => void;
  dimmed: boolean;
  hidden: boolean;
  className?: string;
  floatOffset: { x: number; y: number };
}

export default function PosterCard({
  collection,
  index,
  count,
  previewUrl,
  onOpen,
  dimmed,
  hidden,
  className = "",
  floatOffset,
}: PosterCardProps) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function handleEnter() {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }
  function handleLeave() {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
    }
  }

  return (
    <motion.button
      type="button"
      layoutId={`poster-${collection.id}`}
      data-cursor="grow"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(collection.id)}
      initial={false}
      animate={
        hidden
          ? { opacity: 0, scale: 0.85, filter: "blur(24px)", pointerEvents: "none" }
          : dimmed
            ? { opacity: 0.25, scale: 0.94, filter: "blur(6px)" }
            : {
                opacity: 1,
                scale: hovered ? 1.05 : 1,
                filter: "blur(0px)",
                x: floatOffset.x,
                y: floatOffset.y,
              }
      }
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`group text-left ${className}`}
      style={{ transformOrigin: "center" }}
      aria-label={`Open ${collection.name} collection`}
    >
      <motion.div
        animate={{
          y: hovered ? 0 : [0, -10, 0],
        }}
        transition={
          hovered
            ? { duration: 0.4 }
            : {
                duration: 5 + index,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.4,
              }
        }
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-line bg-ink-soft shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)]"
      >
        {/* glow ring */}
        <div
          className="pointer-events-none absolute -inset-6 -z-10 rounded-[30px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ background: collection.accent }}
        />

        {/* preview video */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover opacity-70 transition-transform duration-700 group-hover:scale-100"
          src={previewUrl + "#t=0.5"}
        />

        {/* gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-70"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${collection.accent}, transparent 60%)`,
          }}
        />

        {/* scan line on hover */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100">
          <div
            className="absolute inset-x-0 h-1/3 animate-scan opacity-20"
            style={{ background: `linear-gradient(${collection.accent}, transparent)` }}
          />
        </div>

        {/* content */}
        <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest2 text-mute">
              Reel {pad2(index + 1)}
            </span>
            <motion.span
              initial={false}
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -6 }}
              className="glass-thin rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-amber"
            >
              {pad2(count)} {count === 1 ? "Film" : "Films"}
            </motion.span>
          </div>

          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-widest2 text-mute">
              {collection.tagline}
            </p>
            <h3 className="font-display text-[7.5vw] leading-[0.9] text-bone md:text-[2.1vw]">
              {collection.name}
            </h3>
          </div>
        </div>

        {/* border glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[22px] border transition-colors duration-500"
          style={{
            borderColor: hovered ? collection.accent : "transparent",
          }}
        />
      </motion.div>
    </motion.button>
  );
}
