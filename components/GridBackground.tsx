"use client";

import { useEffect, useRef } from "react";

// Fixed grid with a soft light that follows the mouse
export default function GridBackground() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      spot.current?.style.setProperty("--x", `${e.clientX}px`);
      spot.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[#050505] bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px]">
      <div ref={spot} className="absolute inset-0 bg-[radial-gradient(400px_at_var(--x,50%)_var(--y,30%),rgba(251,191,36,0.12),transparent)]" />
    </div>
  );
}