"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import PosterField from "./PosterField";
import CollectionDetail from "./CollectionDetail";
import { collections, getCollection } from "@/lib/projects";

export default function WorkSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeCollection = activeId ? getCollection(activeId) : undefined;

  useEffect(() => {
    document.documentElement.dataset.lock = activeId ? "true" : "false";
  }, [activeId]);

  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="mx-auto mb-16 max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-amber">
              Reel 02 · Selected Work
            </p>
            <h2 className="font-display text-[13vw] leading-[0.85] text-bone md:text-[5vw]">
              Project Collections
            </h2>
          </div>
          <p className="max-w-sm text-sm text-mute md:text-right">
            {collections.length} curated collections. Hover a poster to preview the
            reel, click to step inside.
          </p>
        </div>
      </div>

      <LayoutGroup>
        <PosterField activeId={activeId} onOpen={setActiveId} />

        <AnimatePresence>
          {activeCollection && (
            <CollectionDetail
              key={activeCollection.id}
              collection={activeCollection}
              onClose={() => setActiveId(null)}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
