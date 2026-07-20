export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-line py-20 md:py-28">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[50vw] w-[50vw] max-h-[600px] max-w-[600px] -translate-x-1/2 rounded-full opacity-10 blur-[120px] bg-radial-glow"
        style={{ ["--glow-color" as string]: "#E7B457" }}
      />
      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-amber">
          Reel 04 · Get in Touch
        </p>
        <h2 className="mb-10 max-w-3xl font-display text-[13vw] leading-[0.9] text-bone md:text-[6vw]">
          Have a story that needs cutting?
        </h2>

        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <a
            href="mailto:hello@senthil-edits.com"
            data-cursor="grow"
            className="group inline-flex items-center gap-4 border-b border-line pb-2 font-display text-2xl text-bone transition-colors hover:text-amber md:text-3xl"
          >
            hello@senthil-edits.com
            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>

          <div className="flex gap-8 font-mono text-xs uppercase tracking-widest2 text-mute">
            <a href="#" className="transition-colors hover:text-bone">
              Instagram
            </a>
            <a href="#" className="transition-colors hover:text-bone">
              LinkedIn
            </a>
            <a href="#" className="transition-colors hover:text-bone">
              YouTube
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-mute md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Senthil. All frames reserved.</span>
          <span className="font-mono uppercase tracking-widest2">
            Built for the screen, cut for attention.
          </span>
        </div>
      </div>
    </footer>
  );
}
