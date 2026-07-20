"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { pad2 } from "@/lib/utils";

interface VideoModalProps {
  projects: Project[];
  index: number | null;
  accent: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function VideoModal({
  projects,
  index,
  accent,
  onClose,
  onNavigate,
}: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const open = index !== null;
  const project = open ? projects[index!] : null;

  useEffect(() => {
    document.documentElement.dataset.lock = open ? "true" : "false";
    return () => {
      document.documentElement.dataset.lock = "false";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(((index as number) + 1) % projects.length);
      if (e.key === "ArrowLeft")
        onNavigate(((index as number) - 1 + projects.length) % projects.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, projects.length, onClose, onNavigate]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [index]);

  return (
    <AnimatePresence>
      {open && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 px-4 py-8 md:px-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} video player`}
        >
          {/* backdrop click to close */}
          <button
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={onClose}
            aria-label="Close video"
            tabIndex={-1}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex w-full max-w-6xl flex-col"
          >
            <div className="mb-4 flex items-center justify-between px-1">
              <span className="font-mono text-xs uppercase tracking-widest2 text-mute">
                {pad2(index! + 1)} / {pad2(projects.length)}
              </span>
              <button
                onClick={onClose}
                data-cursor="grow"
                className="glass-thin flex h-10 w-10 items-center justify-center rounded-full text-bone transition-colors hover:border-amber hover:text-amber"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-black shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-video w-full">
                <video
                  key={project.id}
                  ref={videoRef}
                  src={project.videoUrl}
                  controls
                  playsInline
                  className="h-full w-full bg-black object-contain"
                />
              </div>

              {/* prev / next */}
              <button
                onClick={() => onNavigate(((index as number) - 1 + projects.length) % projects.length)}
                data-cursor="grow"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-bone backdrop-blur transition-colors hover:bg-black/80"
                aria-label="Previous video"
              >
                ‹
              </button>
              <button
                onClick={() => onNavigate(((index as number) + 1) % projects.length)}
                data-cursor="grow"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-bone backdrop-blur transition-colors hover:bg-black/80"
                aria-label="Next video"
              >
                ›
              </button>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 px-1 md:flex-row md:items-end">
              <div>
                <p
                  className="mb-2 font-mono text-[11px] uppercase tracking-widest2"
                  style={{ color: accent }}
                >
                  {project.category}
                </p>
                <h3 className="font-display text-3xl leading-none text-bone md:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-mute">{project.blurb}</p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-mute">
                <span className="glass-thin rounded-full px-4 py-2">Client · {project.client}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
