import React, { Suspense } from "react";
import { CustomerDashboardClient } from "@/components/dashboard/CustomerDashboardClient";

export const metadata = {
  title: "Customer Dashboard — TEMANNUGAS",
  description:
    "Pantau progres pengerjaan tugas, status pembayaran DP/lunas, revisi, dan unduh file final di Customer Dashboard Teman Nugas.",
};

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-obsidian-950 pt-32 text-center text-sm text-zinc-400">
          Memuat Customer Dashboard...
        </div>
      }
    >
      <CustomerDashboardClient />
    </Suspense>
  );
}
