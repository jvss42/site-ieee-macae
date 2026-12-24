"use client";

import { useEffect, useState, type ReactNode } from "react";

interface HeaderVisibilityProps {
  children: ReactNode;
}

export function HeaderVisibility({ children }: HeaderVisibilityProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");

    // Em rotas internas (sem abertura em tela cheia), o cabeçalho fica sempre visível.
    if (!sentinel) {
      setVisible(true);
      return;
    }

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

  return (
    <div
      className={`sticky top-0 z-40 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      {children}
    </div>
  );
}
