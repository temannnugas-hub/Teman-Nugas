"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  FileText,
  Film,
  Globe,
  MessageCircle,
  Sparkles,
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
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
                className={`min-h-[44px] sm:min-h-0 border px-3.5 py-2 sm:py-1.5 text-[11px] uppercase tracking-[0.16em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint ${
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
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-obsidian-900 text-zinc-200 hover:border-tn-cream hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Portofolio berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-obsidian-900 text-zinc-200 hover:border-tn-cream hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0">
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
                    className="portfolio-card-item min-w-[280px] sm:min-w-[310px] max-w-[310px] shrink-0 snap-start"
                  >
                    <Tilt3DCard
                      glowColor={`${item.accentHex}2a`}
                      maxTilt={6}
                      className={`group border bg-obsidian-900 overflow-hidden hover:border-white/35 transition-colors ${
                        item.featured
                          ? "border-tn-cream/45 shadow-[0_0_32px_-12px_rgba(74,201,172,0.38)]"
                          : "border-white/10"
                      }`}
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedItem(item)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedItem(item);
                          }
                        }}
                        className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint"
                      >
                        {/* Atmospheric Visual / Highlight Photo Header */}
                        <div
                          className="relative h-52 p-4 flex flex-col justify-between overflow-hidden"
                          style={
                            item.image
                              ? undefined
                              : {
                                  background: `radial-gradient(circle at 80% 20%, ${item.accentHex}33, #0b0c0e 78%)`,
                                }
                          }
                        >
                          {item.image && (
                            <>
                              <Image
                                src={item.image}
                                alt={item.imageAlt || item.title}
                                fill
                                sizes="(max-width: 640px) 280px, 310px"
                                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                                priority={Boolean(item.featured)}
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-obsidian-950/90"
                              />
                            </>
                          )}

                          <div className="relative z-10 flex items-center justify-between gap-2 tn-depth-layer">
                            <span
                              className="whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.14em] px-2 py-1 border bg-black/75 backdrop-blur-sm"
                              style={{
                                borderColor: `${item.accentHex}55`,
                                color: item.accentHex,
                              }}
                            >
                              {item.categoryLabel}
                            </span>
                            {item.featured ? (
                              <span className="whitespace-nowrap inline-flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] px-2 py-1 border border-tn-cream/60 bg-black/75 text-tn-cream backdrop-blur-sm">
                                <Sparkles className="h-3 w-3 shrink-0" />
                                Highlight
                              </span>
                            ) : (
                              <Icon
                                className="h-5 w-5 opacity-80 transition-transform duration-300 group-hover:scale-110"
                                style={{ color: item.accentHex }}
                              />
                            )}
                          </div>

                          <div className="relative z-10 tn-depth-layer">
                            <p className="text-[10px] uppercase tracking-widest text-zinc-200 drop-shadow">
                              {item.clientType} • {item.year}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-tn-cream drop-shadow">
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
                          <div className="pt-2 flex items-center justify-between gap-2 text-[11px] text-zinc-300">
                            <span>Durasi: {item.duration}</span>
                            <div className="flex items-center gap-3">
                              {item.liveUrl && (
                                <a
                                  href={item.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-tn-mint hover:underline font-medium"
                                >
                                  Buka Web <Globe className="h-3 w-3" />
                                </a>
                              )}
                              <span className="inline-flex items-center gap-1 text-tn-blue group-hover:translate-x-0.5 transition-transform">
                                Detail <ExternalLink className="h-3 w-3" />
                              </span>
                            </div>
                          </div>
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
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          <div
            ref={modalRef}
            data-lenis-prevent
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain border border-white/20 bg-obsidian-900 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-obsidian-900/90 text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint"
              aria-label="Tutup modal"
            >
              <X className="h-4 w-4" />
            </button>

            {selectedItem.image && (
              <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden border border-white/15 bg-obsidian-950">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt || selectedItem.title}
                  fill
                  sizes="(max-width: 640px) 92vw, 540px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 border border-tn-cream/55 bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-tn-cream backdrop-blur-sm">
                  Highlight Foto Karya
                </span>
              </div>
            )}

            <span
              className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] px-2.5 py-1 border mb-4"
              style={{
                borderColor: `${selectedItem.accentHex}55`,
                color: selectedItem.accentHex,
              }}
            >
              {selectedItem.categoryLabel}
            </span>

            <h3
              id="portfolio-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-white"
            >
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
              {selectedItem.liveUrl && (
                <a
                  href={selectedItem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial"
                >
                  <Globe className="h-4 w-4 text-tn-blue" />
                  Buka Website
                </a>
              )}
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
