"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";
import { TESTIMONIAL_ITEMS } from "@/data/site-data";
import { Tilt3DCard } from "@/components/ui/Interactive3D";

gsap.registerPlugin(ScrollTrigger);

export function TestimoniSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".testimoni-card", {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          y: 24,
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
      id="testimoni"
      className="relative py-24 bg-obsidian-900 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-cream">
              06 / TESTIMONI KLIEN
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
              Dipercaya Mahasiswa &amp; Kreator
            </h2>
          </div>
          <div className="flex items-center gap-4 border border-white/10 bg-obsidian-850 px-5 py-3">
            <div className="flex items-center gap-1 text-tn-cream">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-tn-cream" />
              ))}
            </div>
            <div className="text-xs">
              <span className="font-bold text-white">4.9 / 5.0</span>
              <span className="text-zinc-400"> • 320+ Order Selesai</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIAL_ITEMS.map((item) => (
            <div key={item.id} className="testimoni-card flex">
              <Tilt3DCard
                glowColor={`${item.accentHex}20`}
                maxTilt={4.5}
                className="flex-1 flex flex-col justify-between border border-white/10 bg-obsidian-850/90 p-6 hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 tn-depth-layer">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-1 border"
                      style={{
                        borderColor: `${item.accentHex}55`,
                        color: item.accentHex,
                      }}
                    >
                      {item.category}
                    </span>
                    <Quote className="h-4 w-4 text-zinc-600" />
                  </div>

                  <p className="text-sm text-zinc-200 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-400">{item.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-0.5 text-tn-cream">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-tn-cream" />
                      ))}
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1">
                      {item.projectTitle}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
