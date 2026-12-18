"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Database,
  Download,
  ExternalLink,
  FileCheck2,
  LayoutDashboard,
  MessageCircle,
  RefreshCw,
  Search,
  Wallet,
} from "lucide-react";
import { DEMO_ORDERS } from "@/data/site-data";
import { CustomerOrder, OrderStatus } from "@/types";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import {
  getPaymentConfirmWhatsAppUrl,
  getRevisionWhatsAppUrl,
} from "@/lib/whatsapp";

const STATUS_STEPS: { key: OrderStatus; label: string }[] = [
  { key: "menunggu_dp", label: "Menunggu DP" },
  { key: "sedang_dikerjakan", label: "Sedang Dikerjakan" },
  { key: "review_revisi", label: "Review & Revisi" },
  { key: "selesai", label: "Selesai & Siap Unduh" },
];

export function CustomerDashboardClient() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") || "TN-2026-084";

  const [queryCode, setQueryCode] = useState(initialCode);
  const [activeOrder, setActiveOrder] = useState<CustomerOrder | null>(
    DEMO_ORDERS[0]
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<"supabase" | "demo">(
    isSupabaseConfigured ? "supabase" : "demo"
  );

  const fetchOrder = useCallback(async (codeToSearch: string) => {
    const normalized = codeToSearch.trim().toUpperCase();
    if (!normalized) return;

    setLoading(true);
    setErrorMsg(null);

    const supabase = getSupabaseBrowserClient();

    if (supabase) {
      try {
        const { data: orderData, error: orderError } = await supabase
          .from("orders")
          .select("*")
          .eq("order_code", normalized)
          .maybeSingle();

        if (!orderError && orderData) {
          const { data: updatesData } = await supabase
            .from("order_updates")
            .select("*")
            .eq("order_id", orderData.id)
            .order("created_at", { ascending: true });

          const mappedOrder: CustomerOrder = {
            ...orderData,
            timeline:
              updatesData && updatesData.length > 0
                ? updatesData
                : [
                    {
                      id: "init",
                      title: "Order Terdaftar di Sistem",
                      description: orderData.notes || "Sedang diproses tim.",
                      created_at: new Date(
                        orderData.created_at
                      ).toLocaleDateString("id-ID"),
                      is_completed: true,
                    },
                  ],
          };
          setActiveOrder(mappedOrder);
          setDataSource("supabase");
          setLoading(false);
          return;
        }
      } catch {
        // Fallback ke demo mode jika tabel belum dibuat
      }
    }

    // Demo fallback lookup
    const demoMatch = DEMO_ORDERS.find(
      (o) =>
        o.order_code.toUpperCase() === normalized ||
        o.customer_whatsapp.includes(normalized)
    );

    if (demoMatch) {
      setActiveOrder(demoMatch);
      setDataSource("demo");
    } else {
      setActiveOrder(null);
      setErrorMsg(
        `Kode order "${normalized}" tidak ditemukan. Coba kode demo: TN-2026-084, TN-2026-091, atau TN-2026-077.`
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrder(initialCode);
  }, [initialCode, fetchOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrder(queryCode);
  };

  const activeStepIndex = activeOrder
    ? STATUS_STEPS.findIndex((s) => s.key === activeOrder.status)
    : 0;

  return (
    <div className="min-h-screen bg-obsidian-950 pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-tn-mint mb-2">
              <LayoutDashboard className="h-4 w-4" />
              CUSTOMER DASHBOARD
            </div>
            <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
              Pelacakan Order &amp; Progres
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Masukkan Kode Order dari Admin WhatsApp untuk memantau progres,
              status DP/pelunasan, revisi, dan unduh hasil final.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 border border-white/15 bg-obsidian-900 px-3.5 py-2 text-xs">
            <Database
              className={`h-4 w-4 ${
                dataSource === "supabase" ? "text-tn-mint" : "text-tn-cream"
              }`}
            />
            <span className="text-zinc-300">
              Mode:{" "}
              <strong className="text-white">
                {dataSource === "supabase"
                  ? "Supabase Live Database"
                  : "Demo Preview (Siap Hubung Supabase)"}
              </strong>
            </span>
          </div>
        </div>

        {/* Search & Demo Quick Switch */}
        <div className="border border-white/15 bg-obsidian-900 p-5 sm:p-6 mb-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                value={queryCode}
                onChange={(e) => setQueryCode(e.target.value)}
                placeholder="Masukkan Kode Order (cth: TN-2026-084)..."
                className="w-full border border-white/15 bg-obsidian-950 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-tn-blue focus:outline-none uppercase"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-editorial-accent shrink-0 px-6"
            >
              {loading ? (
                <RefreshCw className="h-4 w-4 animate-spin text-tn-mint" />
              ) : (
                <Search className="h-4 w-4 text-tn-mint" />
              )}
              Cari Order
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span>Contoh Kode Order:</span>
            {DEMO_ORDERS.map((d) => (
              <button
                key={d.order_code}
                type="button"
                onClick={() => {
                  setQueryCode(d.order_code);
                  fetchOrder(d.order_code);
                }}
                className={`border px-2.5 py-1 text-[11px] font-mono transition-colors ${
                  activeOrder?.order_code === d.order_code
                    ? "border-tn-blue bg-tn-blue/15 text-white"
                    : "border-white/10 bg-obsidian-950 text-zinc-400 hover:text-white"
                }`}
              >
                {d.order_code} ({d.category_label})
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {errorMsg && (
          <div className="border border-tn-lilac/40 bg-tn-lilac/10 p-5 text-sm text-zinc-200 mb-8">
            {errorMsg}
          </div>
        )}

        {/* Active Order View */}
        {activeOrder && (
          <div className="space-y-6">
            {/* Top Summary & Progress Bar */}
            <div className="border border-white/15 bg-obsidian-900 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="border border-tn-blue/50 bg-tn-blue/10 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-tn-blue">
                      {activeOrder.order_code}
                    </span>
                    <span className="border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-zinc-300">
                      {activeOrder.category_label} • {activeOrder.package_name}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    {activeOrder.project_title}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Pemesan: <strong className="text-zinc-200">{activeOrder.customer_name}</strong> • Partner:{" "}
                    <strong className="text-zinc-200">{activeOrder.assigned_partner}</strong>
                  </p>
                </div>

                <div className="text-left lg:text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Deadline Target
                  </p>
                  <p className="text-sm font-semibold text-tn-cream mt-0.5 inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {activeOrder.deadline}
                  </p>
                </div>
              </div>

              {/* 4-Step Status Stepper */}
              <div className="py-6 border-b border-white/10">
                <div className="flex justify-between text-xs mb-3">
                  <span className="text-zinc-400 uppercase tracking-wider">
                    Progres Keseluruhan
                  </span>
                  <span className="font-bold text-tn-mint">
                    {activeOrder.progress}%
                  </span>
                </div>
                <div className="h-2.5 w-full bg-obsidian-950 border border-white/10 overflow-hidden mb-6">
                  <div
                    className="h-full bg-tn-gradient transition-all duration-700"
                    style={{ width: `${activeOrder.progress}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STATUS_STEPS.map((st, idx) => {
                    const reached = idx <= activeStepIndex;
                    return (
                      <div
                        key={st.key}
                        className={`border p-3 text-xs flex items-center gap-2.5 ${
                          reached
                            ? "border-tn-mint/45 bg-tn-mint/10 text-white"
                            : "border-white/10 bg-obsidian-950 text-zinc-500"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            reached ? "text-tn-mint" : "text-zinc-600"
                          }`}
                        />
                        <span className="font-medium">{st.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Payment & Actions Grid */}
              <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 grid grid-cols-3 gap-3">
                  <div className="border border-white/10 bg-obsidian-950 p-3.5">
                    <p className="text-[10px] uppercase text-zinc-500">
                      Total Biaya
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      {activeOrder.total_price}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-obsidian-950 p-3.5">
                    <p className="text-[10px] uppercase text-zinc-500">
                      Sudah Dibayar
                    </p>
                    <p className="text-sm font-bold text-tn-mint mt-1">
                      {activeOrder.paid_amount}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-obsidian-950 p-3.5">
                    <p className="text-[10px] uppercase text-zinc-500">
                      Sisa Pelunasan
                    </p>
                    <p className="text-sm font-bold text-tn-cream mt-1">
                      {activeOrder.remaining_amount}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-wrap justify-start md:justify-end gap-3">
                  {activeOrder.payment_status !== "lunas" && (
                    <a
                      href={getPaymentConfirmWhatsAppUrl({
                        orderCode: activeOrder.order_code,
                        customerName: activeOrder.customer_name,
                        paymentType:
                          activeOrder.payment_status === "belum_bayar"
                            ? "DP"
                            : "Pelunasan",
                        amount: activeOrder.remaining_amount,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial-accent px-4 py-2.5 text-[11px]"
                    >
                      <Wallet className="h-3.5 w-3.5 text-tn-mint" />
                      Konfirmasi Bayar via WA
                    </a>
                  )}
                  <a
                    href={getRevisionWhatsAppUrl({
                      orderCode: activeOrder.order_code,
                      projectTitle: activeOrder.project_title,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial px-4 py-2.5 text-[11px]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-tn-blue" />
                    Revisi / Chat Admin
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom 2-Column: Timeline & Deliverables */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 border border-white/15 bg-obsidian-900 p-6">
                <h3 className="font-serif text-2xl font-semibold text-white mb-5">
                  Log Progres Pengerjaan
                </h3>
                <div className="space-y-4">
                  {activeOrder.timeline.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start gap-3.5 border-l-2 pl-4 pb-1"
                      style={{
                        borderColor: ev.is_completed ? "#4AC9AC" : "#272b35",
                      }}
                    >
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-white">
                            {ev.title}
                          </p>
                          <span className="text-[11px] font-mono text-zinc-500">
                            {ev.created_at}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          {ev.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="border border-white/15 bg-obsidian-900 p-6 space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Catatan &amp; File Hasil
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed border border-white/10 bg-obsidian-950 p-4">
                    {activeOrder.notes}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {activeOrder.preview_url && (
                      <a
                        href={activeOrder.preview_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial w-full justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FileCheck2 className="h-4 w-4 text-tn-blue" />
                          Lihat Preview Sementara
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {activeOrder.deliverable_url ? (
                      <a
                        href={activeOrder.deliverable_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial-accent w-full justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Download className="h-4 w-4 text-tn-mint" />
                          Unduh File Master Final
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <div className="border border-dashed border-white/15 bg-obsidian-950 p-3.5 text-xs text-zinc-500 text-center">
                        Tautan unduhan file final akan terbuka otomatis setelah
                        status mencapai <strong className="text-zinc-300">Selesai &amp; Lunas</strong>.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
