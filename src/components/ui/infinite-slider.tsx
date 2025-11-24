import React, { useEffect, useRef, useState } from "react";

interface InfiniteSliderProps {
  children: React.ReactNode;
  duration?: number; // Time (s) to scroll the width of one full set
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  gap?: string; // Tailwind gap class
  className?: string;
}

export const InfiniteSlider: React.FC<InfiniteSliderProps> = ({
  children,
  duration = 20,
  direction = "left",
  pauseOnHover = true,
  gap = "gap-8",
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);

  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const offsetRef = useRef<number>(0);
  const playingRef = useRef<boolean>(true);

  const [setWidth, setSetWidth] = useState<number>(0);

  // Measure the width of a single set and update on resize
  useEffect(() => {
    const measure = () => {
      if (!setRef.current) return;
      const width = setRef.current.getBoundingClientRect().width;
      setSetWidth(width);
    };

    measure();

    const ro = new ResizeObserver(() => measure());
    if (setRef.current) ro.observe(setRef.current);
    if (containerRef.current) ro.observe(containerRef.current);

    // Fallback on window resize as well
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Smooth, continuous animation using rAF with seamless wrapping
  useEffect(() => {
    const step = (ts: number) => {
      if (!trackRef.current) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }

      const last = lastTsRef.current ?? ts;
      const dt = (ts - last) / 1000; // seconds
      lastTsRef.current = ts;

      if (playingRef.current && setWidth > 0 && duration > 0) {
        const dir = direction === "right" ? 1 : -1;
        const pxPerSec = setWidth / duration; // move exactly one set per duration
        let next = offsetRef.current + dir * pxPerSec * dt;

        // Wrap so offset always stays within (-setWidth, 0]
        if (next <= -setWidth) next += setWidth;
        if (next > 0) next -= setWidth;

        offsetRef.current = next;
        trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [setWidth, duration, direction]);

  const onMouseEnter = () => {
    if (pauseOnHover) playingRef.current = false;
  };
  const onMouseLeave = () => {
    if (pauseOnHover) playingRef.current = true;
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div ref={trackRef} className={`flex ${gap} will-change-transform`}>
        {/* First set */}
        <div ref={setRef} className={`flex ${gap} shrink-0`}>
          {children}
        </div>
        {/* Second set (duplicate for seamless loop) */}
        <div className={`flex ${gap} shrink-0`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};