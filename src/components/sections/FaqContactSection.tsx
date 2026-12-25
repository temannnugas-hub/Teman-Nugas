"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  MessageCircle,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { FAQ_ITEMS, SERVICE_CATEGORIES } from "@/data/site-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FaqContactSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  // Quick WhatsApp Brief Builder State
  const [name, setName] = useState("");
  const [category, setCategory] = useState(SERVICE_CATEGORIES[0].title);
  const [deadline, setDeadline] = useState("");
  const [brief, setBrief] = useState("");

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Halo Admin Teman Nugas! Saya ingin konsultasi & order:`,
      `- Nama: *${name || "Calon Klien"}*`,
      `- Bidang Layanan: *${category}*`,
      `- Target Deadline: *${deadline || "Fleksibel / Diskusi"}*`,
      ``,
      `Detail Kebutuhan:`,
      `${brief || "Mohon info paket dan estimasi harganya ya Admin."}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="faq-contact"
      className="relative py-24 bg-obsidian-900 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-lilac">
                07 / FAQ &amp; CONTACT
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
                Pertanyaan Umum
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Informasi penting seputar alur pengerjaan, kerahasiaan, revisi,
                serta pembayaran langsung via WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border transition-colors ${
                      isOpen
                        ? "border-tn-blue/50 bg-obsidian-850"
                        : "border-white/10 bg-obsidian-950/60 hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-tn-cream">
                          {faq.tag}
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {faq.question}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-tn-blue" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-3">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Direct WhatsApp Order & Payment Contact Form */}
          <div className="lg:col-span-6">
            <div className="border border-white/15 bg-obsidian-950/95 p-6 sm:p-8 shadow-tn-glow-blue">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-tn-mint">
                    DIRECT WHATSAPP CONCIERGE
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-1">
                    Kirim Brief &amp; Konsultasi Gratis
                  </h3>
                </div>
                <MessageCircle className="h-7 w-7 text-tn-mint shrink-0" />
              </div>

              <form onSubmit={handleSendWhatsApp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="wa-name"
                      className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="wa-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="cth: Raka Pratama"
                      className="w-full border border-white/15 bg-obsidian-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-tn-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wa-deadline"
                      className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5"
                    >
                      Target Deadline
                    </label>
                    <input
                      id="wa-deadline"
                      type="text"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      placeholder="cth: Besok 20:00 WIB / 3 Hari"
                      className="w-full border border-white/15 bg-obsidian-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-tn-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-category"
                    className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5"
                  >
                    Pilih Bidang Layanan
                  </label>
                  <select
                    id="wa-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-white/15 bg-obsidian-900 px-3.5 py-2.5 text-sm text-white focus:border-tn-blue focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-brief"
                    className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5"
                  >
                    Deskripsi Tugas / Project
                  </label>
                  <textarea
                    id="wa-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Ceritakan singkat kebutuhan Anda (fitur web, konsep video/foto, atau jenis dokumen akademik)..."
                    className="w-full border border-white/15 bg-obsidian-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-tn-blue focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-editorial-accent w-full justify-center py-3.5"
                >
                  <Send className="h-4 w-4 text-tn-mint" />
                  Lanjutkan ke WhatsApp Admin
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400">
                <div className="flex items-start gap-2.5">
                  <Wallet className="h-4 w-4 text-tn-cream shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-zinc-200">Payment via WA:</strong>{" "}
                    Transfer Bank, QRIS &amp; E-Wallet dikonfirmasi langsung di
                    chat WhatsApp.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-tn-mint shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-zinc-200">Kode Order Resmi:</strong>{" "}
                    Diterbitkan otomatis setelah DP terverifikasi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
