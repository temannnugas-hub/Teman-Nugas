"use client";

import React, { useMemo, useState } from "react";
import { Check, MessageCircle, Search } from "lucide-react";
import {
  GRANULAR_PRICE_LIST,
  PRICING_PACKAGES,
  SERVICE_CATEGORIES,
} from "@/data/site-data";
import { ServiceCategorySlug } from "@/types";
import { getOrderPackageWhatsAppUrl } from "@/lib/whatsapp";

export function PricingSection() {
  const [activeCat, setActiveCat] = useState<ServiceCategorySlug>(
    "coding-programming-website"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategoryObj = useMemo(
    () =>
      SERVICE_CATEGORIES.find((c) => c.slug === activeCat) ||
      SERVICE_CATEGORIES[0],
    [activeCat]
  );

  const packages = useMemo(
    () => PRICING_PACKAGES.filter((p) => p.category === activeCat),
    [activeCat]
  );

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRANULAR_PRICE_LIST.filter((row) => {
      if (!q) return true;
      return (
        row.serviceName.toLowerCase().includes(q) ||
        row.scope.toLowerCase().includes(q) ||
        row.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  return (
    <section
      id="harga"
      className="relative py-24 sm:py-28 bg-obsidian-900 border-t border-white/10 overflow-hidden"
    >
      {/* Atmospheric Mist behind Title (mirrors EDICIONES section in reference) */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[340px] w-[720px] rounded-full bg-tn-lilac/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Reference-Style Display Heading ("EDICIONES" -> "PAKET & HARGA") */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-tn-cream">
            09 / DAFTAR LAYANAN &amp; HARGA
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl uppercase tracking-[0.12em] text-white">
            PAKET &amp; HARGA
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Pilih bidang layanan Anda. Semua pembayaran &amp; negosiasi custom
            langsung melalui WhatsApp.
          </p>

          {/* Category Switcher Tabs */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 border border-white/10 bg-obsidian-950/90 p-1.5">
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = cat.slug === activeCat;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCat(cat.slug)}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                    isSelected
                      ? "bg-white/10 text-white border border-white/25"
                      : "text-zinc-400 hover:text-white border border-transparent"
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: `${cat.accentHex}88`,
                          color: cat.accentHex,
                        }
                      : undefined
                  }
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference-Inspired 3-Column Dark Atmospheric Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between border bg-obsidian-950/90 transition-all duration-300 ${
                pkg.popular
                  ? "border-tn-cream/60 shadow-[0_0_40px_-14px_rgba(232,226,166,0.35)]"
                  : "border-white/15 hover:border-white/30"
              }`}
            >
              <div>
                {/* Atmospheric Header Art Strip (mirrors edition box art in reference) */}
                <div
                  className="relative h-36 p-6 flex flex-col justify-between border-b border-white/10 overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 75% 25%, ${pkg.accentHex}38, #090a0d 75%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-300">
                      ETA: {pkg.eta}
                    </span>
                    {pkg.popular && (
                      <span className="border border-tn-cream/60 bg-tn-cream/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-tn-cream">
                        PALING LARIS
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {pkg.tier}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {pkg.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bulleted Spec List */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: pkg.accentHex }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Reference-style Bottom Price + Action Row */}
              <div className="px-6 py-5 border-t border-white/10 bg-obsidian-900/60 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500">
                    {pkg.unit}
                  </p>
                  <p className="text-lg font-bold text-white">{pkg.price}</p>
                </div>
                <a
                  href={getOrderPackageWhatsAppUrl({
                    category: activeCategoryObj.title,
                    packageName: pkg.tier,
                    price: pkg.price,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial px-4 py-2.5 text-[11px]"
                  style={{ borderColor: `${pkg.accentHex}77` }}
                >
                  <MessageCircle
                    className="h-3.5 w-3.5"
                    style={{ color: pkg.accentHex }}
                  />
                  Order WA
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Full Granular Price List Table */}
        <div className="mt-16 border border-white/10 bg-obsidian-950/90 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-white">
                Daftar Harga Per-Layanan Lengkap
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Harga final menyesuaikan kompleksitas &amp; deadline — diskusi
                langsung di WhatsApp.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari layanan (cth: Turnitin, Next.js)..."
                className="w-full border border-white/15 bg-obsidian-900 pl-9 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-tn-blue focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  <th className="py-3.5 pr-4">Kategori</th>
                  <th className="py-3.5 pr-4">Layanan</th>
                  <th className="py-3.5 pr-4">Estimasi</th>
                  <th className="py-3.5 pr-4">Rentang Harga</th>
                  <th className="py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 pr-4 whitespace-nowrap">
                      <span className="border border-white/15 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-wider text-zinc-300">
                        {row.categoryLabel}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-white">
                        {row.serviceName}
                      </p>
                      <p className="text-xs text-zinc-500">{row.scope}</p>
                    </td>
                    <td className="py-4 pr-4 whitespace-nowrap text-zinc-400 text-xs">
                      {row.eta}
                    </td>
                    <td className="py-4 pr-4 whitespace-nowrap font-semibold text-tn-cream">
                      {row.price}
                    </td>
                    <td className="py-4 text-right whitespace-nowrap">
                      <a
                        href={getOrderPackageWhatsAppUrl({
                          category: row.categoryLabel,
                          packageName: row.serviceName,
                          price: row.price,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-tn-mint/40 bg-tn-mint/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-tn-mint hover:bg-tn-mint/20 transition-colors"
                      >
                        Pesan WA
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
