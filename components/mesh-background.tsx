"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function MeshBackground() {
  const meshRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    const light = lightRef.current;
    if (!mesh || !light) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.set(light, {
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.28,
    });

    if (prefersReducedMotion) return;

    const meshX = gsap.quickTo(mesh, "x", {
      duration: 1.4,
      ease: "power3.out",
    });
    const meshY = gsap.quickTo(mesh, "y", {
      duration: 1.4,
      ease: "power3.out",
    });
    const lightX = gsap.quickTo(light, "x", {
      duration: 1.1,
      ease: "power3.out",
    });
    const lightY = gsap.quickTo(light, "y", {
      duration: 1.1,
      ease: "power3.out",
    });
    const lightScale = gsap.quickTo(light, "scale", {
      duration: 1.1,
      ease: "power3.out",
    });

    const handleMove = (event: MouseEvent) => {
      const xRatio = event.clientX / window.innerWidth - 0.5;
      const yRatio = event.clientY / window.innerHeight - 0.5;

      meshX(xRatio * 48);
      meshY(yRatio * 48);

      lightX(event.clientX);
      lightY(event.clientY);
      lightScale(1 + Math.hypot(xRatio, yRatio) * 0.08);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        ref={meshRef}
        className="absolute inset-[-8%] bg-[url('/images/hero-mesh-gradient.png')] bg-cover bg-center bg-no-repeat"
        style={{ backgroundPosition: "50% 50%" }}
      />
      <div
        ref={lightRef}
        className="absolute left-0 top-0 h-[min(42vw,22rem)] w-[min(42vw,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 236, 170, 0.72) 0%, rgba(255, 224, 140, 0.38) 28%, rgba(255, 214, 120, 0.1) 48%, transparent 62%)",
        }}
      />
      <div className="absolute inset-0 bg-white/50" />
    </div>
  );
}
