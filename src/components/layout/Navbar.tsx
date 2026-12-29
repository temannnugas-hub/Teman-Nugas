"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu, MessageCircle, X } from "lucide-react";
import { TemanNugasLogo } from "@/components/brand/TemanNugasLogo";
import { ScrollProgressLine } from "@/components/ui/Interactive3D";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { getConsultWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "Layanan", href: "/#our-service" },
  { label: "Fitur", href: "/#fitur-service" },
  { label: "Alur", href: "/#how-it-works" },
  { label: "Portofolio", href: "/#portofolio" },
  { label: "Harga", href: "/#harga" },
  { label: "Kategori", href: "/#kategori" },
  { label: "FAQ", href: "/#faq-contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        document.body.style.overflow = "";
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        window.history.replaceState(null, "", `/#${targetId}`);
      }
    }
  };

  return (
    <>
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-obsidian-900/95 backdrop-blur-md border-b border-white/10 py-3"
            : "bg-gradient-to-b from-obsidian-950/90 via-obsidian-900/45 to-transparent py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Top Scroll Progress Hairline */}
          <ScrollProgressLine />

          {/* Left: Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 focus:outline-none"
            aria-label="Teman Nugas Home"
          >
            <TemanNugasLogo size="sm" showText />
          </Link>

          {/* Center: Editorial Navigation Links (matching reference layout) */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-300 hover:text-tn-cream transition-colors"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-tn-gradient transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          {/* Right: Sound Toggle, Dashboard & WhatsApp CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <SoundToggle />
            <Link
              href="/dashboard"
              className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                pathname === "/dashboard"
                  ? "border-tn-mint text-tn-mint bg-tn-mint/10"
                  : "border-white/15 text-zinc-200 hover:border-tn-blue/60 hover:text-white bg-white/[0.03]"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-tn-blue" />
              Dashboard
            </Link>
            <a
              href={getConsultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-tn-mint/50 bg-tn-mint/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:border-tn-cream hover:bg-tn-mint/20 transition-all"
            >
              <MessageCircle className="h-3.5 w-3.5 text-tn-mint" />
              Order WA
            </a>
          </div>

          {/* Mobile Actions: Sound Toggle & Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <SoundToggle compact className="md:hidden px-2.5 py-2 min-h-[44px]" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 p-2 text-zinc-200 hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tn-mint"
              aria-label={mobileOpen ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi Mobile"
            data-lenis-prevent
            className="lg:hidden max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-white/10 bg-obsidian-900/95 backdrop-blur-xl px-6 py-6 space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex min-h-[44px] items-center border border-white/10 bg-white/[0.02] px-3 py-2.5 text-xs uppercase tracking-[0.18em] text-zinc-200 hover:border-tn-blue/50 active:bg-white/[0.06]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/10">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={`btn-editorial w-full justify-center min-h-[44px] ${
                  pathname === "/dashboard"
                    ? "border-tn-mint text-tn-mint bg-tn-mint/10"
                    : ""
                }`}
              >
                <LayoutDashboard className="h-4 w-4 text-tn-blue" />
                Customer Dashboard
              </Link>
              <a
                href={getConsultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-editorial-accent w-full justify-center min-h-[44px]"
              >
                <MessageCircle className="h-4 w-4 text-tn-mint" />
                Konsultasi WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
