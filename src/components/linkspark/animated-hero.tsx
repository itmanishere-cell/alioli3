"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { pageData } from "@/lib/linkspark-data";

// ============================================================================
// DATA SOURCE
// ============================================================================
// This component reads its text content from `src/lib/linkspark-data.ts`.
// To edit the headline or tagline, please modify that file.
// ============================================================================
const { headline, tagline } = pageData.hero;

export function AnimatedHero() {
  const [isMounted, setIsMounted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const parallaxStyle = (factor: number) => {
    if (!isMounted) {
      return {};
    }
    const x = (mousePosition.x - window.innerWidth / 2) * factor;
    const y = (mousePosition.y - window.innerHeight / 2) * factor;
    return {
      transform: `translate3d(${x}px, ${y}px, 0)`,
    };
  };

  return (
    <section
      aria-labelledby="hero-headline"
      className={cn(
        "glass-card relative flex h-64 w-full items-center justify-center overflow-hidden p-6 text-center"
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={parallaxStyle(-0.02)}
      >
        <div className="absolute -inset-10 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary)/0.2),_transparent_70%)] opacity-50"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <h1
          id="hero-headline"
          className="font-headline text-7xl md:text-8xl font-bold tracking-tight text-foreground"
        >
          {headline}
        </h1>
        <p className="mt-4 max-w-xs text-lg md:text-xl text-foreground/80 font-body">
          {tagline}
        </p>
      </div>
    </section>
  );
}
