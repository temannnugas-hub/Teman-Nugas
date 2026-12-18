"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/site-data";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative py-24 bg-obsidian-900 border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-lilac">
            04 / HOW IT WORKS
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
            Alur Order Simpel &amp; Transparan
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Dari konsultasi brief hingga pelunasan dilakukan langsung melalui
            WhatsApp, dengan pemantauan status real-time di Customer Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((s) => (
            <div
              key={s.step}
              className="step-card relative flex flex-col justify-between border border-white/10 bg-obsidian-850/90 p-6 hover:border-white/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-display text-4xl font-bold tracking-wider"
                    style={{ color: s.accentHex }}
                  >
                    {s.step}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-white/10" />
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400 mb-1">
                  {s.subtitle}
                </p>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p
                  className="text-[11px] font-medium"
                  style={{ color: s.accentHex }}
                >
                  {s.note}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 border border-white/10 bg-obsidian-950/80 p-6 sm:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-tn-cream font-semibold">
              Siap Mulai Project atau Tugas Anda?
            </p>
            <p className="text-sm text-zinc-400 mt-1">
              Konsultasi gratis tanpa syarat. Kirim brief &amp; deadline ke
              Admin WhatsApp kami sekarang.
            </p>
          </div>
          <a
            href={getConsultWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-accent shrink-0"
          >
            <MessageCircle className="h-4 w-4 text-tn-mint" />
            Mulai Konsultasi WA
          </a>
        </div>
      </div>
    </section>
  );
}
