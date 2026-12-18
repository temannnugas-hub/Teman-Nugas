import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-obsidian-950 flex items-center justify-center px-5">
      <div className="max-w-md w-full border border-white/15 bg-obsidian-900 p-8 text-center space-y-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-tn-lilac">
          404 • HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="font-display text-4xl uppercase tracking-[0.12em] text-white">
          Oops, Tersesat?
        </h1>
        <p className="text-sm text-zinc-400">
          Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
        </p>
        <Link href="/" className="btn-editorial-accent inline-flex">
          <ArrowLeft className="h-4 w-4 text-tn-mint" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
