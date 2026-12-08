"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Wait this many milliseconds before the animation starts (for staggering). */
  delay?: number;
  className?: string;
};

// "static": what the server renders (fully visible, so nothing is lost without JavaScript).
// "hidden": the element is below the fold and waits to be scrolled to.
// "shown":  it has been scrolled to and fades up.
type Phase = "static" | "hidden" | "shown";

export const Reveal = ({ children, delay = 0, className = "" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Reduced motion: leave everything visible and still.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen (or above it) when the page loads: do not animate it.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setPhase("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const phaseClass =
    phase === "hidden"
      ? "translate-y-6 opacity-0"
      : phase === "shown"
        ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-700 ease-out"
        : "";

  return (
    <div
      ref={ref}
      className={`${phaseClass} ${className}`}
      style={phase === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
