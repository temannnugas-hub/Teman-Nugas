# TEMANNUGAS — Your Digital & Academic Partner

Website resmi **Teman Nugas** untuk layanan:
1. **Coding & Programming Website**
2. **Video & Photo Editing**
3. **Academic Document Service**

Dilengkapi dengan alur komunikasi & pembayaran langsung ke **WhatsApp**, animasi **GSAP + Lenis**, **Detail Kategori**, **Daftar Layanan & Harga**, serta **Customer Dashboard** berbasis **Supabase** dan siap deploy ke **Vercel**.

---

## Tech Stack
- **Next.js 14** (App Router + TypeScript)
- **Tailwind CSS** (Palet dark obsidian + warna logo TN `#5CA6E6`, `#C984CE`, `#4AC9AC`, `#E8E2A6`)
- **GSAP + ScrollTrigger** & **Lenis** smooth scroll
- **Lucide React** icons
- **Supabase** (`orders` & `order_updates` untuk Customer Dashboard)
- **Vercel** ready

---

## Cara Menjalankan di Lokal

1. Buka terminal di folder project `D:\Teman_Nugas`:
   ```bash
   cd D:\Teman_Nugas
   npm install
   ```

2. Salin `.env.example` menjadi `.env.local` dan isi nomor WhatsApp Admin serta kredensial Supabase Anda:
   ```bash
   copy .env.example .env.local
   ```
   Isi `.env.local`:
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
   > **Catatan:** Jika `NEXT_PUBLIC_SUPABASE_URL` belum diisi, Customer Dashboard otomatis berjalan dalam **Demo Preview Mode** menggunakan kode order contoh (`TN-2026-084`, `TN-2026-091`, `TN-2026-077`).

3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`.

---

## Setup Database Supabase

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** di dashboard Supabase Anda.
3. Salin dan jalankan seluruh isi file `supabase/schema.sql`.
4. Ambil **Project URL** dan **anon public key** di **Project Settings → API**, lalu masukkan ke `.env.local` (dan Environment Variables di Vercel).

---

## Deploy ke Vercel

1. Push folder `D:\Teman_Nugas` ke repository GitHub Anda.
2. Import repository tersebut di [Vercel](https://vercel.com/new).
3. Tambahkan Environment Variables (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4. Klik **Deploy** dan hubungkan domain custom Anda di **Project Settings → Domains**.
