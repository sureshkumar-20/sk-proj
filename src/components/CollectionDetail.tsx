"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Collection } from "@/lib/projects";
import { collectionProjects, projectCount } from "@/lib/projects";
import { pad2 } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import VideoModal from "./VideoModal";

export default function CollectionDetail({
  collection,
  onClose,
}: {
  collection: Collection;
  onClose: () => void;
}) {
  const multiCategory = collection.categories.length > 1;
  const [activeCategory, setActiveCategory] = useState(collection.categories[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const flatProjects = useMemo(() => collectionProjects(collection), [collection]);

  const visibleProjects = multiCategory
    ? collection.categories.find((c) => c.id === activeCategory)?.projects ?? []
    : flatProjects;

  function openProjectByLocalIndex(localIdx: number) {
    const target = visibleProjects[localIdx];
    const globalIdx = flatProjects.findIndex((p) => p.id === target.id);
    setOpenIndex(globalIdx);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 overflow-y-auto bg-ink"
    >
      {/* close / back */}
      <div className="sticky top-0 z-20 flex items-center justify-between bg-gradient-to-b from-ink via-ink/80 to-transparent px-6 py-6 md:px-12">
        <button
          onClick={onClose}
          data-cursor="grow"
          className="glass-thin flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-widest2 text-bone transition-colors hover:border-amber hover:text-amber"
        >
          ← Back to Collections
        </button>
        <span className="font-mono text-xs uppercase tracking-widest2 text-mute">
          {pad2(projectCount(collection))} Films
        </span>
      </div>

      {/* hero banner — shares layoutId with the poster that was clicked */}
      <motion.div
        layoutId={`poster-${collection.id}`}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-6 -mt-4 mb-10 aspect-[16/9] overflow-hidden rounded-[26px] border border-line md:mx-12 md:aspect-[21/9]"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={flatProjects[0].videoUrl + "#t=0.5"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at 20% 10%, ${collection.accent}, transparent 60%)`,
          }}
        />
        <div className="relative flex h-full flex-col justify-end p-6 md:p-12">
          <p
            className="mb-3 font-mono text-xs uppercase tracking-widest2"
            style={{ color: collection.accent }}
          >
            {collection.tagline}
          </p>
          <h2 className="max-w-3xl font-display text-[11vw] leading-[0.85] text-bone md:text-[5.5vw]">
            {collection.name}
          </h2>
          <p className="mt-4 max-w-xl text-sm text-mute md:text-base">{collection.synopsis}</p>
        </div>
      </motion.div>

      {/* category tabs */}
      {multiCategory && (
        <div className="mx-6 mb-10 flex flex-wrap gap-3 md:mx-12">
          {collection.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              data-cursor="grow"
              className={`rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-widest2 transition-colors ${
                activeCategory === cat.id
                  ? "border-amber text-amber"
                  : "border-line text-mute hover:text-bone"
              }`}
            >
              {cat.name}
              <span className="ml-2 text-mute">({pad2(cat.projects.length)})</span>
            </button>
          ))}
        </div>
      )}

      {/* project grid */}
      <div className="mx-6 grid grid-cols-1 gap-6 pb-24 sm:grid-cols-2 md:mx-12 lg:grid-cols-3">
        {visibleProjects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            accent={collection.accent}
            onOpen={() => openProjectByLocalIndex(i)}
          />
        ))}
      </div>

      <VideoModal
        projects={flatProjects}
        index={openIndex}
        accent={collection.accent}
        onClose={() => setOpenIndex(null)}
        onNavigate={(i) => setOpenIndex(i)}
      />
    </motion.div>
  );
}
