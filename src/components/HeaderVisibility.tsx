"use client";

import { useEffect, useState, type ReactNode } from "react";

interface HeaderVisibilityProps {
  children: ReactNode;
}

export function HeaderVisibility({ children }: HeaderVisibilityProps) {
  const [hasHero, setHasHero] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");

    if (!sentinel) {
      setHasHero(false);
      setVisible(true);
      return;
    }

    setHasHero(true);

    const updateFromScroll = () => {
      const rect = sentinel.getBoundingClientRect();
      setVisible(rect.bottom <= 72);
    };

    updateFromScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    window.addEventListener("scroll", updateFromScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
    };
  }, []);

  const positionClass = hasHero ? "fixed top-0 inset-x-0 z-40" : "sticky top-0 z-40";
  const visibilityClass = visible
    ? "translate-y-0 opacity-100 pointer-events-auto"
    : "-translate-y-full opacity-0 pointer-events-none";

  return (
    <div className={`${positionClass} transition-all duration-300 ${visibilityClass}`}>
      {children}
    </div>
  );
}
