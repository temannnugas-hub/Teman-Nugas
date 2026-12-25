"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowRight,
  Code2,
  FileText,
  Film,
  LayoutDashboard,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { TemanNugasLogo } from "@/components/brand/TemanNugasLogo";
import { Hero3DStage } from "@/components/ui/Interactive3D";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(".hero-orb", {
          y: -14,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.9,
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-obsidian-950 bg-obsidian-grid"
    >
      {/* Atmospheric Mist & Logo-Matched Color Glows (lighter blur on mobile for 60fps) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-orb absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] sm:h-[460px] w-[520px] sm:w-[780px] rounded-full bg-tn-blue/15 blur-[80px] sm:blur-[130px] will-change-transform" />
        <div className="hero-orb absolute top-1/3 -left-24 h-[260px] sm:h-[340px] w-[260px] sm:w-[340px] rounded-full bg-tn-lilac/12 blur-[75px] sm:blur-[120px] will-change-transform" />
        <div className="hero-orb absolute bottom-10 -right-20 h-[280px] sm:h-[360px] w-[280px] sm:w-[360px] rounded-full bg-tn-mint/12 blur-[75px] sm:blur-[120px] will-change-transform" />
        {/* Subtle vertical vignette like the reference hero */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-950/60 via-transparent to-obsidian-900" />
      </div>

      {/* Center Hero Focal Stack (mirrors reference centered title & CTA) */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 my-auto flex flex-col items-center text-center">
        <div className="hero-stagger mb-4">
          <Hero3DStage containerRef={heroRef}>
            <TemanNugasLogo size="hero" showText={false} />
          </Hero3DStage>
        </div>

        <div className="hero-stagger inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.28em] text-tn-cream mb-5">
          <Sparkles className="h-3.5 w-3.5 text-tn-mint" />
          OPEN ORDER 24/7 • RESPON KILAT WHATSAPP
        </div>

        <h1 className="hero-stagger font-display text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-[0.14em] text-white leading-[0.95] drop-shadow-[0_12px_36px_rgba(0,0,0,0.8)]">
          TEMANNUGAS
        </h1>

        <p className="hero-stagger mt-4 font-sans text-xs sm:text-sm uppercase tracking-[0.38em] text-zinc-300">
          YOUR DIGITAL &amp; ACADEMIC PARTNER
        </p>

        <p className="hero-stagger mt-6 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
          Solusi satu pintu untuk{" "}
          <span className="text-tn-blue font-medium">
            Coding &amp; Website
          </span>
          ,{" "}
          <span className="text-tn-lilac font-medium">
            Video &amp; Photo Editing
          </span>
          , serta{" "}
          <span className="text-tn-mint font-medium">
            Academic Document Service
          </span>
          . Konsultasi &amp; pembayaran langsung ke WhatsApp, progres terpantau
          live di Customer Dashboard.
        </p>

        {/* Reference-inspired Rectangular Editorial CTAs */}
        <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={getConsultWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-accent px-7 py-3.5"
          >
            <MessageCircle className="h-4 w-4 text-tn-mint" />
            Order &amp; Konsultasi WA
          </a>
          <a href="#our-service" className="btn-editorial px-7 py-3.5">
            Jelajahi Layanan
            <ArrowRight className="h-4 w-4 text-tn-cream" />
          </a>
          <Link
            href="/dashboard"
            className="btn-editorial px-6 py-3.5 border-tn-blue/40 hover:border-tn-blue"
          >
            <LayoutDashboard className="h-4 w-4 text-tn-blue" />
            Track Order
          </Link>
        </div>
      </div>

      {/* Bottom Trust & Pillar Strip (mirrors platform badges at bottom of reference hero) */}
      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-10">
        <div className="hero-stagger grid grid-cols-1 sm:grid-cols-3 border border-white/10 bg-obsidian-900/75 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <a
            href="#our-service"
            className="group flex items-center justify-between px-5 py-4 hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 border border-tn-blue/35 bg-tn-blue/10 text-tn-blue">
                <Code2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Bidang 01
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white group-hover:text-tn-blue transition-colors">
                  Coding &amp; Website
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-tn-blue group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#our-service"
            className="group flex items-center justify-between px-5 py-4 hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 border border-tn-lilac/35 bg-tn-lilac/10 text-tn-lilac">
                <Film className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Bidang 02
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white group-hover:text-tn-lilac transition-colors">
                  Video &amp; Photo Editing
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-tn-lilac group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#our-service"
            className="group flex items-center justify-between px-5 py-4 hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 border border-tn-mint/35 bg-tn-mint/10 text-tn-mint">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Bidang 03
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white group-hover:text-tn-mint transition-colors">
                  Academic Document
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-tn-mint group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}
