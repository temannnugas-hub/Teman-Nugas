"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  Search,
  ShieldCheck,
} from "lucide-react";
import { DEMO_ORDERS } from "@/data/site-data";
import { Tilt3DCard } from "@/components/ui/Interactive3D";

gsap.registerPlugin(ScrollTrigger);

export function DashboardPreviewSection() {
  const [orderCode, setOrderCode] = useState("TN-2026-084");
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderCode.trim().toUpperCase();
    if (!cleaned) {
      router.push("/dashboard");
      return;
    }
    router.push(`/dashboard?code=${encodeURIComponent(cleaned)}`);
  };

  const sampleOrder = DEMO_ORDERS[0];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                once: true,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="dashboard-preview"
      className="relative py-24 bg-obsidian-950 border-t border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute -right-24 top-1/3 h-64 sm:h-80 w-64 sm:w-80 rounded-full bg-tn-mint/10 blur-[80px] sm:blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Explanation + Quick Order Code Search */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-mint">
              10 / CUSTOMER DASHBOARD
            </p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white leading-tight">
              Pantau Progres Tugas Secara Live
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Setiap pemesanan yang sudah DP via WhatsApp mendapatkan{" "}
              <span className="text-white font-medium">Kode Order</span> yang
              tersimpan di database Supabase. Cek persentase pengerjaan, status
              pembayaran, hingga unduh file final di Customer Dashboard.
            </p>

            <form onSubmit={handleLookup} className="space-y-3 pt-2">
              <label
                htmlFor="quick-order-code"
                className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400"
              >
                Lacak dengan Kode Order (Coba: TN-2026-084 / TN-2026-091)
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    id="quick-order-code"
                    type="text"
                    value={orderCode}
                    onChange={(e) => setOrderCode(e.target.value)}
                    placeholder="Masukkan Kode Order..."
                    className="w-full border border-white/15 bg-obsidian-900 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-tn-mint focus:outline-none uppercase"
                  />
                </div>
                <button type="submit" className="btn-editorial-accent shrink-0">
                  Lacak Order
                  <ArrowRight className="h-4 w-4 text-tn-mint" />
                </button>
              </div>
            </form>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-tn-mint" />
                Powered by Supabase
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-tn-blue" />
                Update Timeline Real-Time
              </span>
            </div>
          </div>

          {/* Right: Interactive Mockup Preview Card */}
          <div className="lg:col-span-7">
            <Tilt3DCard
              glowColor="rgba(74, 201, 172, 0.22)"
              maxTilt={4.5}
              className="border border-white/15 bg-obsidian-900/95 p-6 sm:p-8 shadow-tn-glow-mint"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-white/10 tn-depth-layer">
                <div className="flex items-center gap-3">
                  <LayoutDashboard className="h-5 w-5 text-tn-blue" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                      Customer Order Monitor
                    </p>
                    <p className="text-sm font-bold text-white">
                      {sampleOrder.order_code} — {sampleOrder.project_title}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 border border-tn-blue/45 bg-tn-blue/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-tn-blue">
                  <span className="h-1.5 w-1.5 rounded-full bg-tn-mint animate-pulse" />
                  Sedang Dikerjakan • {sampleOrder.progress}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-6 tn-depth-layer">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400">Progres Pengerjaan</span>
                  <span className="font-semibold text-tn-mint">
                    {sampleOrder.progress}%
                  </span>
                </div>
                <div className="h-2 w-full bg-obsidian-950 border border-white/10 overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full bg-tn-gradient will-change-transform"
                    style={{ width: `${sampleOrder.progress}%` }}
                  />
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="border border-white/10 bg-obsidian-950 p-3">
                  <p className="text-[10px] text-zinc-500 uppercase">Klien</p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    {sampleOrder.customer_name}
                  </p>
                </div>
                <div className="border border-white/10 bg-obsidian-950 p-3">
                  <p className="text-[10px] text-zinc-500 uppercase">
                    Pembayaran
                  </p>
                  <p className="text-xs font-semibold text-tn-cream mt-0.5">
                    DP Terverifikasi
                  </p>
                </div>
                <div className="border border-white/10 bg-obsidian-950 p-3">
                  <p className="text-[10px] text-zinc-500 uppercase">Partner</p>
                  <p className="text-xs font-semibold text-white mt-0.5 truncate">
                    {sampleOrder.assigned_partner}
                  </p>
                </div>
                <div className="border border-white/10 bg-obsidian-950 p-3">
                  <p className="text-[10px] text-zinc-500 uppercase">
                    Deadline
                  </p>
                  <p className="text-xs font-semibold text-tn-lilac mt-0.5">
                    {sampleOrder.deadline}
                  </p>
                </div>
              </div>

              {/* Mini Timeline */}
              <div className="space-y-2.5 mb-6">
                {sampleOrder.timeline.slice(0, 3).map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start gap-3 text-xs border border-white/5 bg-white/[0.02] p-3"
                  >
                    <CheckCircle2 className="h-4 w-4 text-tn-mint shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-zinc-100">{ev.title}</p>
                      <p className="text-zinc-400 text-[11px]">
                        {ev.description}
                      </p>
                    </div>
                    <span className="text-[10px] text-zinc-500 shrink-0">
                      {ev.created_at}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Link href="/dashboard" className="btn-editorial">
                  Buka Full Customer Dashboard
                  <ArrowRight className="h-4 w-4 text-tn-mint" />
                </Link>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
