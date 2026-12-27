import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Film,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  PRICING_PACKAGES,
  SERVICE_CATEGORIES,
} from "@/data/site-data";
import {
  getConsultWhatsAppUrl,
  getOrderPackageWhatsAppUrl,
} from "@/lib/whatsapp";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) {
    return { title: "Kategori Tidak Ditemukan — TEMANNUGAS" };
  }
  return {
    title: `${category.title} — TEMANNUGAS`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const packages = PRICING_PACKAGES.filter(
    (p) => p.category === category.slug
  );
  const relatedPortfolio = PORTFOLIO_ITEMS.filter(
    (p) => p.category === category.slug
  );

  const Icon =
    category.id === "coding"
      ? Code2
      : category.id === "editing"
        ? Film
        : FileText;

  return (
    <div className="min-h-screen bg-obsidian-950 pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <Link
          href="/#kategori"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Semua Kategori
        </Link>

        {/* Category Hero Banner */}
        <div
          className="relative border border-white/15 bg-obsidian-900 p-7 sm:p-12 overflow-hidden mb-12"
          style={{
            background: `radial-gradient(circle at 85% 15%, ${category.accentHex}26, #101216 70%)`,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-3">
                <div
                  className="p-2.5 border"
                  style={{
                    borderColor: `${category.accentHex}55`,
                    backgroundColor: `${category.accentHex}18`,
                    color: category.accentHex,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.26em]"
                  style={{ color: category.accentHex }}
                >
                  {category.tagline}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-[0.1em] text-white">
                {category.title}
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                {category.extendedDescription}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getConsultWhatsAppUrl(category.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-accent"
                >
                  <MessageCircle className="h-4 w-4 text-tn-mint" />
                  Konsultasi &amp; Order via WA
                </a>
                <Link href="/dashboard" className="btn-editorial">
                  Cek Progres di Dashboard
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3 border border-white/10 bg-obsidian-950/80 p-5">
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
                <span className="text-zinc-400">Estimasi Pengerjaan</span>
                <span className="font-semibold text-white inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-tn-cream" />
                  {category.slaEstimate}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
                <span className="text-zinc-400">Harga Mulai</span>
                <span
                  className="font-bold text-base"
                  style={{ color: category.accentHex }}
                >
                  {category.startingPrice}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Sistem Pembayaran</span>
                <span className="font-medium text-tn-mint inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  DP 50% via WA
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Services & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-white">
              Cakupan Sub-Layanan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.subServices.map((sub) => (
                <div
                  key={sub.name}
                  className="border border-white/10 bg-obsidian-900 p-5 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {sub.name}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {sub.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span
                      className="font-semibold"
                      style={{ color: category.accentHex }}
                    >
                      {sub.priceRange}
                    </span>
                    <span className="text-zinc-500">{sub.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/10 bg-obsidian-900 p-6">
              <h2 className="font-serif text-2xl font-semibold text-white mb-4">
                Yang Anda Dapatkan
              </h2>
              <ul className="space-y-3">
                {category.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-0.5"
                      style={{ color: category.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-white/10 bg-obsidian-900 p-6">
              <h2 className="font-serif text-2xl font-semibold text-white mb-4">
                Tools &amp; Teknologi
              </h2>
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-white/15 bg-obsidian-950 px-3 py-1.5 text-xs text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Pricing Packages */}
        <div className="mb-16">
          <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-[0.1em] text-white mb-8">
            Paket Layanan {category.shortTitle}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between border border-white/15 bg-obsidian-900 p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                      ETA: {pkg.eta}
                    </span>
                    {pkg.popular && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-tn-cream">
                        POPULER
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {pkg.tier}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 mb-5">
                    {pkg.subtitle}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-zinc-300"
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

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase">
                      {pkg.unit}
                    </p>
                    <p className="text-lg font-bold text-white">{pkg.price}</p>
                  </div>
                  <a
                    href={getOrderPackageWhatsAppUrl({
                      category: category.title,
                      packageName: pkg.tier,
                      price: pkg.price,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-accent px-4 py-2 text-[11px]"
                  >
                    Order WA
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Portfolio & Category FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              Contoh Portofolio Kategori Ini
            </h2>
            {relatedPortfolio.map((item) => (
              <div
                key={item.id}
                className="border border-white/10 bg-obsidian-900 p-5 space-y-2.5"
              >
                {item.image && (
                  <div className="relative h-44 w-full overflow-hidden border border-white/10 bg-obsidian-950">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">
                    {item.clientType} • {item.duration}
                  </span>
                  <span className="text-tn-cream font-medium">
                    {item.metrics}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              FAQ Khusus {category.shortTitle}
            </h2>
            {category.categoryFaqs.map((faq) => (
              <div
                key={faq.q}
                className="border border-white/10 bg-obsidian-900 p-5 space-y-2"
              >
                <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
