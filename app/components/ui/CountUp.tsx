"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** A number with an optional suffix, e.g. "13+", "80+" or "7". */
  value: string;
};

const DURATION = 1200;

// Counts up to `value` the first time it is scrolled into view.
// The server renders the final value, so it is correct without JavaScript.
export const CountUp = ({ value }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  // null = show the final value as it is.
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!element || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = parseInt(match[1], 10);
    let frame = 0;

    setCurrent(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else setCurrent(null);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const suffix = value.replace(/^\d+/, "");

  return (
    <span ref={ref} className="tabular-nums">
      {current === null ? value : `${current}${suffix}`}
    </span>
  );
};
