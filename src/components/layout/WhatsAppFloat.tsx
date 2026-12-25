"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={getConsultWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi Langsung via WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-3 border border-tn-mint/50 bg-obsidian-850/90 backdrop-blur-md px-4 py-3 shadow-[0_0_30px_rgba(74,201,172,0.28)] hover:border-tn-cream hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tn-mint opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-tn-mint" />
      </span>
      <MessageCircle className="h-5 w-5 text-tn-mint group-hover:scale-110 transition-transform" />
      <div className="hidden sm:flex flex-col text-left leading-tight">
        <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
          Order &amp; Payment
        </span>
        <span className="text-xs font-semibold tracking-wide text-white">
          Chat WhatsApp
        </span>
      </div>
    </a>
  );
}
