import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, FileText, Film } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/site-data";

export function CategoryPreviewSection() {
  return (
    <section
      id="kategori"
      className="relative py-24 bg-obsidian-950 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-blue">
            08 / DETAIL KATEGORI
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
            Eksplorasi Spesialisasi Layanan
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Buka halaman detail setiap kategori untuk melihat ruang lingkup
            pengerjaan, software/tech stack, estimasi SLA, dan FAQ spesifik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon =
              cat.id === "coding"
                ? Code2
                : cat.id === "editing"
                  ? Film
                  : FileText;
            return (
              <div
                key={cat.slug}
                className="group flex flex-col justify-between border border-white/10 bg-obsidian-900/90 p-7 hover:border-white/30 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="p-3 border"
                      style={{
                        borderColor: `${cat.accentHex}55`,
                        backgroundColor: `${cat.accentHex}14`,
                        color: cat.accentHex,
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                      SLA: {cat.slaEstimate}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2.5">
                      Cakupan Sub-Layanan:
                    </p>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {cat.subServices.map((sub) => (
                        <li
                          key={sub.name}
                          className="flex items-center justify-between gap-2"
                        >
                          <span>• {sub.name}</span>
                          <span className="text-[11px] text-zinc-500 shrink-0">
                            {sub.eta}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                      Mulai dari
                    </p>
                    <p
                      className="text-base font-bold"
                      style={{ color: cat.accentHex }}
                    >
                      {cat.startingPrice}
                    </p>
                  </div>
                  <Link
                    href={`/kategori/${cat.slug}`}
                    className="btn-editorial px-4 py-2.5 text-[11px]"
                  >
                    Buka Detail
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
