import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Oswald,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AmbientMusicProvider } from "@/components/providers/AmbientMusicProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const siteUrl = (() => {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://temannugas.vercel.app";
  try {
    return new URL(raw).toString();
  } catch {
    return "https://temannugas.vercel.app";
  }
})();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "TEMANNUGAS — Your Digital & Academic Partner",
  description:
    "Jasa profesional Coding & Programming Website, Video & Photo Editing, serta Academic Document Service. Komunikasi cepat & pembayaran langsung via WhatsApp dengan tracking Customer Dashboard.",
  keywords: [
    "Teman Nugas",
    "Joki Coding Website",
    "Jasa Pembuatan Website Next.js",
    "Jasa Video Photo Editing",
    "Academic Document Service",
    "Cek Turnitin & Formatting Skripsi",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "TEMANNUGAS",
    title: "TEMANNUGAS — Your Digital & Academic Partner",
    description:
      "Jasa profesional Coding & Programming Website, Video & Photo Editing, serta Academic Document Service. Komunikasi cepat & pembayaran langsung via WhatsApp dengan tracking Customer Dashboard.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TEMANNUGAS — Your Digital & Academic Partner",
    description:
      "Jasa profesional Coding & Programming Website, Video & Photo Editing, serta Academic Document Service.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${oswald.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="font-sans bg-obsidian-900 text-zinc-100 antialiased selection:bg-tn-mint/30 selection:text-white">
        <SmoothScrollProvider>
          <AmbientMusicProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </AmbientMusicProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
