-- ============================================================================
-- TEMAN NUGAS - SUPABASE DATABASE SCHEMA
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Tabel Orders untuk Customer Dashboard
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_whatsapp TEXT NOT NULL,
  category_slug TEXT NOT NULL CHECK (
    category_slug IN (
      'coding-programming-website',
      'video-photo-editing',
      'academic-document-service'
    )
  ),
  category_label TEXT NOT NULL,
  package_name TEXT NOT NULL,
  project_title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'menunggu_dp' CHECK (
    status IN ('menunggu_dp', 'sedang_dikerjakan', 'review_revisi', 'selesai')
  ),
  progress INTEGER NOT NULL DEFAULT 10 CHECK (progress >= 0 AND progress <= 100),
  payment_status TEXT NOT NULL DEFAULT 'belum_bayar' CHECK (
    payment_status IN ('belum_bayar', 'dp_terverifikasi', 'lunas')
  ),
  total_price TEXT NOT NULL,
  paid_amount TEXT NOT NULL DEFAULT 'Rp 0',
  remaining_amount TEXT NOT NULL,
  deadline TEXT NOT NULL,
  assigned_partner TEXT NOT NULL DEFAULT 'Tim Teman Nugas',
  preview_url TEXT,
  deliverable_url TEXT,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Timeline Update Progres Order
CREATE TABLE IF NOT EXISTS public.order_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index untuk lookup cepat di Customer Dashboard
CREATE INDEX IF NOT EXISTS idx_orders_order_code ON public.orders(order_code);
CREATE INDEX IF NOT EXISTS idx_orders_whatsapp ON public.orders(customer_whatsapp);
CREATE INDEX IF NOT EXISTS idx_order_updates_order_id ON public.order_updates(order_id);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_updates ENABLE ROW LEVEL SECURITY;

-- Policy: Pelanggan bisa membaca order jika mengetahui order_code (atau lewat RPC terproteksi)
-- Untuk kemudahan demo & tracking publik berbasis kode order unik:
CREATE POLICY "Allow read orders by order_code"
  ON public.orders
  FOR SELECT
  USING (true);

CREATE POLICY "Allow read order_updates"
  ON public.order_updates
  FOR SELECT
  USING (true);

-- Grant SELECT untuk Data API (anon & authenticated)
GRANT SELECT ON public.orders TO anon, authenticated;
GRANT SELECT ON public.order_updates TO anon, authenticated;

-- ============================================================================
-- SEED DATA CONTOH (Untuk uji coba langsung Customer Dashboard)
-- ============================================================================
INSERT INTO public.orders (
  order_code,
  customer_name,
  customer_whatsapp,
  category_slug,
  category_label,
  package_name,
  project_title,
  status,
  progress,
  payment_status,
  total_price,
  paid_amount,
  remaining_amount,
  deadline,
  assigned_partner,
  preview_url,
  deliverable_url,
  notes
) VALUES
(
  'TN-2026-084',
  'Raka Pratama',
  '6281234567890',
  'coding-programming-website',
  'Coding & Website',
  'Pro Fullstack Web',
  'Website Company Profile + Booking Klinik Next.js',
  'sedang_dikerjakan',
  72,
  'dp_terverifikasi',
  'Rp 850.000',
  'Rp 425.000',
  'Rp 425.000',
  '22 Des 2026 • 23:59 WIB',
  'Dev Lead #02 (Next.js & Supabase)',
  'https://preview-demo.temannugas.id/tn-084',
  NULL,
  'Integrasi form booking ke WhatsApp selesai, sedang finishing animasi GSAP dan responsive mobile.'
),
(
  'TN-2026-091',
  'Nadia Putri',
  '6285711223344',
  'video-photo-editing',
  'Video & Photo Editing',
  'Pro Reels & Color Grading',
  'Video Cinematic Aftermovie Event Kampus (90 Detik)',
  'review_revisi',
  90,
  'dp_terverifikasi',
  'Rp 250.000',
  'Rp 125.000',
  'Rp 125.000',
  '20 Des 2026 • 18:00 WIB',
  'Editor #04 (Premiere & DaVinci)',
  'https://preview-demo.temannugas.id/tn-091',
  NULL,
  'Draft v1 sudah diunggah. Menunggu feedback revisi minor bagian transisi beat ke-2 via WhatsApp.'
),
(
  'TN-2026-077',
  'Dimas Wijaya',
  '6281999887766',
  'academic-document-service',
  'Academic Document Service',
  'Ultimate Skripsi Formatting & Turnitin',
  'Rapikan Layout Bab 1-5, Daftar Pustaka Zotero & Cek Turnitin',
  'selesai',
  100,
  'lunas',
  'Rp 180.000',
  'Rp 180.000',
  'Rp 0',
  '18 Des 2026 • 12:00 WIB',
  'Academic Partner #01',
  'https://preview-demo.temannugas.id/tn-077',
  'https://drive.google.com/demo-deliverable-tn-077',
  'Similarity Turnitin turun ke 11%. File DOCX, PDF siap cetak, dan laporan Turnitin telah tersedia.'
)
ON CONFLICT (order_code) DO NOTHING;
