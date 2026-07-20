"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.1,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const raf_id = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(raf_id);
      lenis.destroy();
    };
  }, []);

  // Pause/resume Lenis when a modal is open (data attribute toggled on <html>)
  useEffect(() => {
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      if (!lenisRef.current) return;
      if (el.dataset.lock === "true") {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    });
    observer.observe(el, { attributes: true, attributeFilter: ["data-lock"] });
    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
