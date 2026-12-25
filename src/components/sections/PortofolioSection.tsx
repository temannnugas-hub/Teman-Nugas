"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  FileText,
  Film,
  MessageCircle,
  X,
} from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/site-data";
import { PortfolioItem, ServiceCategorySlug } from "@/types";
import { Tilt3DCard } from "@/components/ui/Interactive3D";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

type FilterValue = "all" | ServiceCategorySlug;

export function PortofolioSection() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (filter === "all") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".portfolio-reveal", {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = trackRef.current.querySelectorAll(".portfolio-card-item");
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { opacity: 0.35, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [filter]);

  useEffect(() => {
    if (!selectedItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);

    if (
      modalRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, y: 14, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const scrollTrack = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const distance = direction === "next" ? 360 : -360;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="portofolio"
      className="relative py-24 sm:py-28 bg-obsidian-950 border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Filter Pills */}
        <div className="portfolio-reveal flex flex-wrap items-center justify-between gap-4 mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-mint">
            05 / PORTOFOLIO PILIHAN
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { value: "all", label: "Semua" },
              {
                value: "coding-programming-website",
                label: "Coding & Web",
              },
              { value: "video-photo-editing", label: "Video & Photo" },
              {
                value: "academic-document-service",
                label: "Academic Doc",
              },
            ].map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value as FilterValue)}
                className={`border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-all ${
                  filter === tab.value
                    ? "border-tn-cream bg-white/10 text-white"
                    : "border-white/10 bg-obsidian-900 text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reference-inspired Split Layout: Left Intro + Arrows, Right Horizontal Cards ("Locaciones Jugables" style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="portfolio-reveal lg:col-span-4 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Karya &amp; Project Terkurasi
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Setiap project dikerjakan dengan standar rapi, estetik, dan
              berorientasi hasil. Klik kartu untuk melihat detail deliverables
              dan stack yang digunakan.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label="Portofolio sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian-900 text-zinc-200 hover:border-tn-cream hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Portofolio berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian-900 text-zinc-200 hover:border-tn-cream hover:text-white transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto no-scrollbar pb-3 snap-x snap-mandatory"
            >
              {filteredItems.map((item) => {
                const Icon =
                  item.visualPattern === "code"
                    ? Code2
                    : item.visualPattern === "media"
                      ? Film
                      : FileText;
                return (
                  <article
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="portfolio-card-item min-w-[280px] sm:min-w-[310px] max-w-[310px] snap-start cursor-pointer"
                  >
                    <Tilt3DCard
                      glowColor={`${item.accentHex}2a`}
                      maxTilt={6}
                      className="group border border-white/10 bg-obsidian-900 overflow-hidden hover:border-white/30 transition-colors"
                    >
                      {/* Atmospheric Visual Header */}
                      <div
                        className="relative h-48 p-5 flex flex-col justify-between overflow-hidden"
                        style={{
                          background: `radial-gradient(circle at 80% 20%, ${item.accentHex}33, #0b0c0e 78%)`,
                        }}
                      >
                        <div className="flex items-center justify-between tn-depth-layer">
                          <span
                            className="text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 border bg-black/50"
                            style={{
                              borderColor: `${item.accentHex}55`,
                              color: item.accentHex,
                            }}
                          >
                            {item.categoryLabel}
                          </span>
                          <Icon
                            className="h-5 w-5 opacity-80 transition-transform duration-300 group-hover:scale-110"
                            style={{ color: item.accentHex }}
                          />
                        </div>

                        <div className="tn-depth-layer">
                          <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                            {item.clientType} • {item.year}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-tn-cream">
                            {item.metrics}
                          </p>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-3 border-t border-white/10">
                        <h3 className="font-serif text-xl font-semibold text-white group-hover:text-tn-cream transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {item.summary}
                        </p>
                        <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-300">
                          <span>Durasi: {item.duration}</span>
                          <span className="inline-flex items-center gap-1 text-tn-blue group-hover:translate-x-0.5 transition-transform">
                            Detail <ExternalLink className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-xl border border-white/20 bg-obsidian-900 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 border border-white/15 p-2 text-zinc-400 hover:text-white"
              aria-label="Tutup modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] px-2.5 py-1 border mb-4"
              style={{
                borderColor: `${selectedItem.accentHex}55`,
                color: selectedItem.accentHex,
              }}
            >
              {selectedItem.categoryLabel}
            </span>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {selectedItem.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              {selectedItem.clientType} • Pengerjaan {selectedItem.duration} •{" "}
              <span className="text-tn-cream">{selectedItem.metrics}</span>
            </p>

            <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
              {selectedItem.summary}
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-white/10 bg-obsidian-950 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Deliverables
                </p>
                <ul className="space-y-1.5 text-xs text-zinc-200">
                  {selectedItem.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-white/10 bg-obsidian-950 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Tools &amp; Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.stackOrTools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-zinc-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="btn-editorial"
              >
                Tutup
              </button>
              <a
                href={getConsultWhatsAppUrl(
                  `Project serupa "${selectedItem.title}"`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-accent"
              >
                <MessageCircle className="h-4 w-4 text-tn-mint" />
                Pesan Serupa via WA
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
