"use client";

import { useEffect, useRef, useState } from "react";
import PosterCard from "./PosterCard";
import { collections, projectCount, collectionProjects } from "@/lib/projects";

interface PosterFieldProps {
  activeId: string | null;
  onOpen: (id: string) => void;
}

// Literal position classes per poster so Tailwind's static scanner picks them up.
const desktopPosition = [
  "md:absolute md:top-[2%] md:left-[2%] md:w-[280px]", // Netlush
  "md:absolute md:top-[6%] md:left-[33%] md:w-[360px]", // Modern Computerz
  "md:absolute md:top-[0%] md:right-[2%] md:w-[260px]", // Pohar
  "md:absolute md:top-[58%] md:left-[9%] md:w-[250px]", // PSKL Lilliput
  "md:absolute md:bottom-[2%] md:right-[15%] md:w-[290px]", // JK Solar
];

const depth = [16, 26, 20, 14, 22];

export default function PosterField({ activeId, onOpen }: PosterFieldProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [offsets, setOffsets] = useState(
    collections.map(() => ({ x: 0, y: 0 }))
  );

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nx = (e.clientX / w) * 2 - 1; // -1..1
      const ny = (e.clientY / h) * 2 - 1;
      setOffsets(
        collections.map((_, i) => ({
          x: nx * depth[i % depth.length],
          y: ny * depth[i % depth.length],
        }))
      );
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const hasActive = activeId !== null;

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12">
      {/* Desktop scattered stage */}
      <div className="relative hidden md:block md:h-[1020px]">
        {collections.map((c, i) => (
          <PosterCard
            key={c.id}
            collection={c}
            index={i}
            count={projectCount(c)}
            previewUrl={collectionProjects(c)[0].videoUrl}
            onOpen={onOpen}
            dimmed={hasActive && activeId !== c.id}
            hidden={hasActive && activeId === c.id}
            floatOffset={offsets[i]}
            className={desktopPosition[i]}
          />
        ))}
      </div>

      {/* Mobile / tablet stacked grid */}
      <div className="grid grid-cols-1 gap-6 py-4 sm:grid-cols-2 md:hidden">
        {collections.map((c, i) => (
          <PosterCard
            key={c.id}
            collection={c}
            index={i}
            count={projectCount(c)}
            previewUrl={collectionProjects(c)[0].videoUrl}
            onOpen={onOpen}
            dimmed={hasActive && activeId !== c.id}
            hidden={hasActive && activeId === c.id}
            floatOffset={{ x: 0, y: 0 }}
            className="w-full"
          />
        ))}
      </div>
    </div>
  );
}
