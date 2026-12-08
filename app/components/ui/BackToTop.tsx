"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const SHOW_AFTER = 600; // px scrolled before the button appears
const RING_RADIUS = 22;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrolled = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(scrolled / maxScroll, 1) : 0;

      setVisible(scrolled > SHOW_AFTER);

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(
          RING_LENGTH * (1 - progress)
        );
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goToTop}
      aria-label="Back to top"
      inert={!visible}
      className={`group fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-black/40 transition-[opacity,transform,visibility,background-color,box-shadow] duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:bg-emerald-400 hover:shadow-xl active:scale-90 sm:bottom-5 sm:right-5 sm:h-12 sm:w-12 ${
        visible
          ? "visible translate-y-0 scale-100 opacity-100"
          : "invisible pointer-events-none translate-y-3 scale-50 opacity-0"
      }`}
    >
      {/* Scroll progress ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="absolute inset-0 h-full w-full -rotate-90"
      >
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RING_RADIUS}
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH}
        />
      </svg>

      <FiArrowUp
        aria-hidden="true"
        size={20}
        className="relative transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
};
