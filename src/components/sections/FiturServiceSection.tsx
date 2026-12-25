"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  LayoutDashboard,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { FEATURE_ITEMS } from "@/data/site-data";
import { Tilt3DCard } from "@/components/ui/Interactive3D";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  ShieldCheck,
  MessageCircle,
  LayoutDashboard,
  RefreshCw,
  Award,
};

export function FiturServiceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".feature-card", {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="fitur-service"
      className="relative py-24 bg-obsidian-950 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-blue">
              03 / FITUR SERVICE
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
              Kenapa Teman Nugas?
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Standar eksekusi modern dengan alur komunikasi ringkas via WhatsApp
            dan transparansi progres langsung di Customer Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Zap;
            return (
              <div key={item.id} className="feature-card flex">
                <Tilt3DCard
                  glowColor={`${item.accentHex}24`}
                  maxTilt={5}
                  className="group relative flex-1 border border-white/10 bg-obsidian-900/80 p-7 hover:border-white/25 transition-colors duration-300"
                >
                  <div
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                    style={{ backgroundColor: item.accentHex }}
                  />

                  <div className="flex items-center justify-between mb-6 tn-depth-layer">
                    <div
                      className="p-3 border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        borderColor: `${item.accentHex}44`,
                        backgroundColor: `${item.accentHex}12`,
                        color: item.accentHex,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2.5 tn-depth-layer">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
