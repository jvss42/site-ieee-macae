"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface HeaderVisibilityProps {
  children: ReactNode;
}

export function HeaderVisibility({ children }: HeaderVisibilityProps) {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [dockedTop, setDockedTop] = useState(false);
  const [barHeight, setBarHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      const slot = slotRef.current;
      const bar = barRef.current;
      if (!slot) return;

      if (bar) {
        const h = Math.round(bar.getBoundingClientRect().height);
        if (h > 0 && h !== barHeight) setBarHeight(h);
      }

      const top = slot.getBoundingClientRect().top;
      setDockedTop(top <= 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [barHeight]);

  return (
    <div ref={slotRef} style={{ minHeight: dockedTop && barHeight ? barHeight : undefined }}>
      <div
        ref={barRef}
        className={
          dockedTop
            ? "fixed top-0 inset-x-0 z-40 shadow-md transition-shadow"
            : "relative z-30"
        }
      >
        {children}
      </div>
    </div>
  );
}
