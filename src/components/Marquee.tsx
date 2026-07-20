"use client";

export default function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line py-4">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-xs uppercase tracking-widest2 text-mute"
          >
            {item}
            <span className="text-amber/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
