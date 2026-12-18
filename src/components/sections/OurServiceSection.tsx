"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileText,
  Film,
  MessageCircle,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/site-data";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export function OurServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeCategory = SERVICE_CATEGORIES[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".our-service-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.25, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [activeIndex]);

  const renderCategoryVisual = (id: string, hex: string) => {
    if (id === "coding") {
      return (
        <div className="relative w-full max-w-sm mx-auto border border-white/15 bg-obsidian-950/90 p-5 shadow-tn-glow-blue">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-tn-lilac" />
              <span className="h-2.5 w-2.5 rounded-full bg-tn-cream" />
              <span className="h-2.5 w-2.5 rounded-full bg-tn-mint" />
            </div>
            <span className="text-[10px] font-mono text-tn-blue">
              teman-nugas.tsx
            </span>
          </div>
          <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-zinc-300 overflow-hidden">
            <code>
              <span className="text-tn-lilac">export async function</span>{" "}
              <span className="text-tn-blue">buildProject</span>() {"{\n"}
              {"  "}
              <span className="text-zinc-500">{"// Clean, typed & deploy ready"}</span>
              {"\n"}
              {"  "}
              <span className="text-tn-lilac">const</span> stack = [
              <span className="text-tn-cream">&quot;Next.js&quot;</span>,{" "}
              <span className="text-tn-cream">&quot;Supabase&quot;</span>];
              {"\n"}
              {"  "}
              <span className="text-tn-lilac">return</span>{" "}
              <span className="text-tn-mint">await</span> deployVercel(stack);
              {"\n}"}
            </code>
          </pre>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {["Next.js", "Supabase", "Vercel"].map((t) => (
              <div
                key={t}
                className="border border-white/10 bg-white/[0.03] py-2 text-[10px] uppercase tracking-widest text-zinc-300"
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (id === "editing") {
      return (
        <div className="relative w-full max-w-sm mx-auto border border-white/15 bg-obsidian-950/90 p-5 shadow-tn-glow-lilac">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <span className="text-[10px] uppercase tracking-[0.2em] text-tn-lilac">
              Timeline • 4K 60FPS
            </span>
            <span className="text-[10px] font-mono text-tn-cream">00:01:24:12</span>
          </div>
          {/* Video Track Mockup */}
          <div className="aspect-video border border-white/10 bg-gradient-to-br from-tn-lilac/25 via-obsidian-850 to-tn-blue/20 flex items-center justify-center relative overflow-hidden mb-4">
            <Film className="h-10 w-10 text-tn-lilac" />
            <span className="absolute bottom-2 left-2 bg-black/70 px-2 py-0.5 text-[9px] uppercase tracking-widest text-tn-cream">
              LUT: TN DARK CINEMA
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-8 text-[9px] font-mono text-zinc-500">V1</span>
              <div className="h-4 flex-1 bg-tn-lilac/35 border border-tn-lilac/60" />
              <div className="h-4 w-20 bg-tn-blue/35 border border-tn-blue/60" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 text-[9px] font-mono text-zinc-500">A1</span>
              <div className="h-4 flex-1 bg-tn-mint/30 border border-tn-mint/60" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full max-w-sm mx-auto border border-white/15 bg-obsidian-950/90 p-5 shadow-tn-glow-mint">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-tn-mint">
            Academic Verification
          </span>
          <span className="border border-tn-mint/40 bg-tn-mint/10 px-2 py-0.5 text-[10px] font-semibold text-tn-mint">
            Similarity 9%
          </span>
        </div>
        <div className="space-y-3">
          <div className="border border-white/10 bg-white/[0.02] p-3">
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">
              Struktur &amp; Sitasi
            </p>
            <p className="text-xs font-medium text-white mt-1">
              Bab I – V • Zotero / Mendeley Auto-Sync
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-white/10 bg-white/[0.02] p-3">
              <p className="text-[10px] text-zinc-400">Turnitin Mode</p>
              <p className="text-xs font-semibold text-tn-cream mt-0.5">
                No-Repository
              </p>
            </div>
            <div className="border border-white/10 bg-white/[0.02] p-3">
              <p className="text-[10px] text-zinc-400">Format Export</p>
              <p className="text-xs font-semibold text-white mt-0.5">
                DOCX + PDF + PPTX
              </p>
            </div>
          </div>
          <div
            className="h-1 w-full bg-white/10 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full w-11/12"
              style={{ backgroundColor: hex }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="our-service"
      className="relative py-24 sm:py-32 bg-obsidian-900 border-t border-white/10 overflow-hidden"
    >
      {/* Dynamic subtle ambient glow matching active service */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full blur-[150px] opacity-20 transition-colors duration-700"
        style={{ backgroundColor: activeCategory.accentHex }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="our-service-header text-center mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-cream">
            02 / OUR SERVICE
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
            Bidang Keahlian Kami
          </h2>
        </div>

        {/* Reference-inspired 3-Column Character Spotlight Layout */}
        <div
          ref={stageRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-white/10 bg-obsidian-850/70 backdrop-blur-md p-6 sm:p-10"
        >
          {/* Left Column: Editorial Bio & CTA (like "Ethan Winters" in reference) */}
          <div className="lg:col-span-5 space-y-5">
            <span
              className="inline-block text-[10px] font-semibold uppercase tracking-[0.26em] px-3 py-1 border"
              style={{
                borderColor: `${activeCategory.accentHex}55`,
                color: activeCategory.accentHex,
                backgroundColor: `${activeCategory.accentHex}14`,
              }}
            >
              {activeCategory.tagline}
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              {activeCategory.title}
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed">
              {activeCategory.description}
            </p>

            <ul className="space-y-2 pt-1">
              {activeCategory.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs text-zinc-300"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: activeCategory.accentHex }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href={`/kategori/${activeCategory.slug}`}
                className="btn-editorial"
              >
                Detail Kategori
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={getConsultWhatsAppUrl(activeCategory.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-accent"
              >
                <MessageCircle className="h-3.5 w-3.5 text-tn-mint" />
                Order via WA
              </a>
            </div>
          </div>

          {/* Center Column: Interactive Visual Stage */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            {renderCategoryVisual(activeCategory.id, activeCategory.accentHex)}

            <div className="mt-5 grid grid-cols-3 gap-3 w-full max-w-sm">
              {activeCategory.highlights.map((h) => (
                <div
                  key={h.label}
                  className="border border-white/10 bg-obsidian-900/75 p-2.5 text-center"
                >
                  <p className="text-[9px] uppercase tracking-widest text-zinc-400">
                    {h.label}
                  </p>
                  <p className="text-[11px] font-semibold text-white mt-0.5">
                    {h.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Thumbnail Selector Rail (mirrors reference right icon rail) */}
          <div className="lg:col-span-2 flex lg:flex-col justify-center gap-3">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const Icon =
                cat.id === "coding"
                  ? Code2
                  : cat.id === "editing"
                    ? Film
                    : FileText;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex lg:flex-col items-center gap-2.5 p-3 border text-left lg:text-center transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.07] border-white/40"
                      : "bg-obsidian-900/60 border-white/10 hover:border-white/25 opacity-70 hover:opacity-100"
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: cat.accentHex,
                          boxShadow: `0 0 24px -8px ${cat.accentHex}88`,
                        }
                      : undefined
                  }
                >
                  <Icon
                    className="h-5 w-5 shrink-0"
                    style={{ color: cat.accentHex }}
                  />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-200 leading-tight">
                    {cat.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Selector Strip (mirrors circular portrait row under Ethan Winters in reference) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center gap-3 rounded-full border px-5 py-2 text-xs transition-all ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "border-white/10 bg-obsidian-850 text-zinc-400 hover:text-white"
                }`}
                style={
                  isActive ? { borderColor: cat.accentHex } : undefined
                }
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: cat.accentHex }}
                />
                <span className="font-medium tracking-wide">
                  {cat.shortTitle}
                </span>
                <span className="text-[10px] text-zinc-400">
                  Mulai {cat.startingPrice}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
