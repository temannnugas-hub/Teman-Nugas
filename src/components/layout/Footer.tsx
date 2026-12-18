import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { TemanNugasLogo } from "@/components/brand/TemanNugasLogo";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-obsidian-950 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <TemanNugasLogo size="md" showText showTagline />
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              Partner digital &amp; akademik terpercaya untuk pengembangan website,
              editing video &amp; foto berkelas studio, serta pendampingan dokumen
              akademik presisi. Komunikasi dan pembayaran aman langsung via
              WhatsApp resmi.
            </p>
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-zinc-300">
              <ShieldCheck className="h-3.5 w-3.5 text-tn-mint" />
              Privasi Terjamin • Payment Langsung via WA
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-tn-cream">
              Bidang Layanan
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link
                  href="/kategori/coding-programming-website"
                  className="hover:text-tn-blue transition-colors inline-flex items-center gap-1"
                >
                  Coding &amp; Programming Website
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/kategori/video-photo-editing"
                  className="hover:text-tn-lilac transition-colors inline-flex items-center gap-1"
                >
                  Video &amp; Photo Editing
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/kategori/academic-document-service"
                  className="hover:text-tn-mint transition-colors inline-flex items-center gap-1"
                >
                  Academic Document Service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-tn-cream">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/#our-service" className="hover:text-white">
                  Our Service
                </Link>
              </li>
              <li>
                <Link href="/#portofolio" className="hover:text-white">
                  Portofolio
                </Link>
              </li>
              <li>
                <Link href="/#harga" className="hover:text-white">
                  Daftar Harga
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  Customer Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-tn-cream">
              Direct Order
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Siap bantu 24/7 untuk konsultasi brief, estimasi harga, dan
              pelacakan progres.
            </p>
            <a
              href={getConsultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-accent w-full justify-center text-[11px]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-tn-mint" />
              Chat Admin WA
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} Teman Nugas. Your Digital &amp;
            Academic Partner.
          </p>
          <p className="tracking-wider uppercase text-[10px]">
            Built with Next.js • Tailwind • GSAP • Lenis • Supabase • Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
