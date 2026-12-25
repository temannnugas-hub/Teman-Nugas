"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface MotionCapabilities {
  canHover3D: boolean;
  reducedMotion: boolean;
}

/**
 * Detects whether the device supports fine-pointer hover 3D interactions
 * and respects the user's prefers-reduced-motion setting.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const [caps, setCaps] = useState<MotionCapabilities>({
    canHover3D: false,
    reducedMotion: false,
  });

  useEffect(() => {
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setCaps({
        canHover3D: hoverMq.matches && !motionMq.matches,
        reducedMotion: motionMq.matches,
      });
    };

    sync();
    hoverMq.addEventListener("change", sync);
    motionMq.addEventListener("change", sync);

    return () => {
      hoverMq.removeEventListener("change", sync);
      motionMq.removeEventListener("change", sync);
    };
  }, []);

  return caps;
}

interface Tilt3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: string;
  maxTilt?: number;
  perspective?: number;
  scaleOnHover?: number;
  disabled?: boolean;
}

/**
 * GPU-composited 3D interactive card with GSAP quickTo lerping and
 * pointer-following specular spotlight. Automatically disables mouse-tracking
 * on touch/mobile devices to keep scrolling 60fps and thermal-free.
 */
export function Tilt3DCard({
  children,
  className = "",
  glowColor = "rgba(92, 166, 230, 0.18)",
  maxTilt = 5.5,
  perspective = 1000,
  scaleOnHover = 1.01,
  disabled = false,
  style,
  ...rest
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { canHover3D } = useMotionCapabilities();
  const isInteractive = canHover3D && !disabled;

  const quickRx = useRef<gsap.QuickToFunc | null>(null);
  const quickRy = useRef<gsap.QuickToFunc | null>(null);
  const quickScale = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !isInteractive) return;

    gsap.set(el, {
      transformPerspective: perspective,
      transformStyle: "preserve-3d",
    });

    quickRx.current = gsap.quickTo(el, "rotationX", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickRy.current = gsap.quickTo(el, "rotationY", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickScale.current = gsap.quickTo(el, "scale", {
      duration: 0.4,
      ease: "power3.out",
    });

    return () => {
      gsap.set(el, {
        clearProps: "transform,transformPerspective,transformStyle",
      });
      quickRx.current = null;
      quickRy.current = null;
      quickScale.current = null;
    };
  }, [isInteractive, perspective]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * 2 * maxTilt;
    const rotX = (0.5 - py) * 2 * maxTilt;

    quickRx.current?.(rotX);
    quickRy.current?.(rotY);
    quickScale.current?.(scaleOnHover);

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(380px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 68%)`;
    }
  };

  const handlePointerLeave = () => {
    if (!isInteractive) return;
    quickRx.current?.(0);
    quickRy.current?.(0);
    quickScale.current?.(1);
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={isInteractive ? handlePointerMove : undefined}
      onPointerLeave={isInteractive ? handlePointerLeave : undefined}
      className={`relative transition-transform duration-200 active:scale-[0.992] md:active:scale-100 ${className}`}
      style={style}
      {...rest}
    >
      {/* Pointer-following subtle specular glaze (desktop only) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}

interface Hero3DStageProps {
  children: React.ReactNode;
  containerRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Interactive 3D orbital emblem stage for the Hero centerpiece.
 * Reacts smoothly to mouse parallax across the hero section on desktop,
 * and runs a lightweight off-thread CSS orbital animation that pauses
 * automatically when scrolled out of view.
 */
export function Hero3DStage({ children, containerRef }: Hero3DStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const { canHover3D, reducedMotion } = useMotionCapabilities();

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const target = containerRef?.current || stage;
    if (!stage || !target || !canHover3D) return;

    gsap.set(stage, {
      transformPerspective: 900,
      transformStyle: "preserve-3d",
    });

    const rxTo = gsap.quickTo(stage, "rotationX", {
      duration: 0.7,
      ease: "power3.out",
    });
    const ryTo = gsap.quickTo(stage, "rotationY", {
      duration: 0.7,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rxTo(-ny * 18);
      ryTo(nx * 22);
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
    };

    target.addEventListener("mousemove", onMove, { passive: true });
    target.addEventListener("mouseleave", onLeave);

    return () => {
      target.removeEventListener("mousemove", onMove);
      target.removeEventListener("mouseleave", onLeave);
      gsap.set(stage, {
        clearProps: "transform,transformPerspective,transformStyle",
      });
    };
  }, [canHover3D, containerRef]);

  const animateOrbit = inView && !reducedMotion;

  return (
    <div
      ref={stageRef}
      className="relative flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52 select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Back Depth Layer: Outer Precision Orbital Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1"
        style={{ transform: "translateZ(-24px)" }}
      >
        <div
          className={`h-full w-full rounded-full border border-white/10 ${
            animateOrbit ? "animate-tn-orbit-slow" : ""
          }`}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-tn-blue shadow-[0_0_12px_#5CA6E6]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-tn-mint shadow-[0_0_10px_#4AC9AC]" />
        </div>
      </div>

      {/* Mid Depth Layer: Tilted Geometric Diamond Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6"
        style={{ transform: "translateZ(-10px)" }}
      >
        <div
          className={`h-full w-full border border-white/15 ${
            animateOrbit ? "animate-tn-orbit-reverse" : "rotate-45"
          }`}
          style={{
            boxShadow: "inset 0 0 24px rgba(92, 166, 230, 0.08)",
          }}
        >
          <span className="absolute -top-0.5 -left-0.5 h-2 w-2 border-t border-l border-tn-cream/80" />
          <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 border-b border-r border-tn-lilac/80" />
        </div>
      </div>

      {/* Ambient Core Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-tn-blue/20 via-tn-lilac/15 to-tn-mint/20 blur-xl"
        style={{ transform: "translateZ(-14px)" }}
      />

      {/* Front Depth Layer: Elevated 3D Monogram */}
      <div
        className="relative z-10"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className={animateOrbit ? "animate-tn-float-3d" : ""}>
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Hairline scroll progress indicator fixed at the top of the navbar.
 * Uses GPU-composited scaleX with requestAnimationFrame throttling.
 */
export function ScrollProgressLine() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-white/[0.04] overflow-hidden"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-tn-gradient will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
