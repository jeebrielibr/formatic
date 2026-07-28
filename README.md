<div align="center">

# 📋 Formatic

**Otomatisasi Formulir menuju Pesan WhatsApp**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

<br />

Platform otomatisasi pemesanan dan komunikasi bagi **UMKM** di Indonesia — mentransformasi interaksi WhatsApp yang tidak terstruktur menjadi data yang sistematis, profesional, dan siap ditindaklanjuti.

**Proposisi Nilai:**
- **Efisiensi Operasional** — Memangkas waktu respons dan pencatatan pesanan secara manual.
- **Akurasi Data** — Eliminasi risiko kesalahan perhitungan melalui Mesin Struk Otomatis.
- **Profesionalisme** — Format pesan WhatsApp yang rapi dan terstruktur di hadapan pelanggan.

</div>

---

## ✨ Fitur

- **Form Builder** — antarmuka *drag-and-drop* untuk menyusun dan mengurutkan *field* (Teks, Angka, Pilihan, Tanggal, Area Teks), lengkap dengan konfigurasi label, *placeholder*, dan status wajib isi.
- **WhatsApp Template Editor** — editor templat dengan *placeholder* dinamis (`{{Nama}}`, `{{Total}}`), dukungan sintaks Markdown WhatsApp (*tebal*, *miring*), dan *preview real-time* dalam bentuk *chat bubble*.
- **Mesin Struk Otomatis (Auto-Receipt Engine)** — kalkulasi otomatis untuk *field* bertipe angka/perkalian, *rendering* data respons ke format teks Markdown yang rapi.
- **Formulir Publik & Distribusi** — halaman formulir publik tanpa autentikasi, langsung terintegrasi ke WhatsApp melalui tautan `wa.me` dan fungsi *Copy to Clipboard*.
- **Dashboard Dasar** — daftar formulir yang telah dibuat dan tabel respons masuk untuk pemantauan.
- **Rate Limiting** — maksimal 20 pengiriman per IP per jam untuk mencegah *spam*.
- **Autentikasi** — register & login dengan email + password via Supabase Auth.
- **Mobile-First** — formulir publik dioptimalkan untuk layar seluler, karena mayoritas responden UMKM mengakses via ponsel.
- **Watermark** — *footer* "Dibuat dengan Formatic" pada formulir publik sebagai strategi akuisisi organik.

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, React 19) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| Auth & Database | [Supabase](https://supabase.com/) (PostgreSQL, Auth, RLS) |
| Reorder | Tombol ▲/▼ (tanpa library) |
| Validation | [Zod 4](https://zod.dev/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Hosting | [Vercel](https://vercel.com/) (frontend) + [Supabase](https://supabase.com/) (backend) |

## 🚀 Quick Start

### Prerequisites

- Node.js 20.9+
- A [Supabase](https://supabase.com/) project

### 1. Clone & Install

```bash
git clone https://github.com/your-username/formatic.git
cd formatic
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` dengan credentials dari [Supabase Dashboard](https://supabase.com/dashboard/project/_/settings/api):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

### 3. Setup Database

Jalankan SQL berikut di [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql) untuk membuat tabel dan RLS policies:

<details>
<summary><strong>Click to expand full SQL schema</strong></summary>

```sql
-- ENUM untuk tipe field
CREATE TYPE field_type AS ENUM ('text', 'number', 'select', 'date', 'textarea');

-- Tabel forms
CREATE TABLE forms (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  description   TEXT DEFAULT '',
  wa_phone      TEXT DEFAULT '',
  is_active     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_forms_user_id ON forms(user_id);
CREATE INDEX idx_forms_slug ON forms(slug);

-- Tabel form_fields
CREATE TABLE form_fields (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id       UUID NOT NULL REFERENCES forms(id) ON DELETE CASCADE,
  label         TEXT NOT NULL,
  field_type    field_type NOT NULL DEFAULT 'text',
  options       JSONB DEFAULT NULL,
  is_required   BOOLEAN DEFAULT FALSE,
  placeholder   TEXT DEFAULT '',
  sort_order    INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_form_fields_form_id ON form_fields(form_id);

-- Tabel wa_templates
CREATE TABLE wa_templates (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id       UUID NOT NULL REFERENCES forms(id) ON DELETE CASCADE UNIQUE,
  body          TEXT NOT NULL DEFAULT ''
);

-- Tabel responses
CREATE TABLE responses (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id           UUID NOT NULL REFERENCES forms(id) ON DELETE CASCADE,
  data              JSONB NOT NULL DEFAULT '{}',
  rendered_message  TEXT NOT NULL DEFAULT '',
  ip_address        INET,
  submitted_at      TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_responses_form_id ON responses(form_id);
CREATE INDEX idx_responses_submitted_at ON responses(submitted_at DESC);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER forms_updated_at
  BEFORE UPDATE ON forms
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Enable RLS
ALTER TABLE forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE wa_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

-- RLS: Owner CRUD
CREATE POLICY "Users can manage own forms"
  ON forms FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage own form fields"
  ON form_fields FOR ALL
  USING (form_id IN (SELECT id FROM forms WHERE user_id = auth.uid()))
  WITH CHECK (form_id IN (SELECT id FROM forms WHERE user_id = auth.uid()));

CREATE POLICY "Users can manage own templates"
  ON wa_templates FOR ALL
  USING (form_id IN (SELECT id FROM forms WHERE user_id = auth.uid()))
  WITH CHECK (form_id IN (SELECT id FROM forms WHERE user_id = auth.uid()));

-- RLS: Public access (form publik)
CREATE POLICY "Public can read active forms"
  ON forms FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Public can read fields of active forms"
  ON form_fields FOR SELECT
  USING (form_id IN (SELECT id FROM forms WHERE is_active = TRUE));

CREATE POLICY "Public can read templates of active forms"
  ON wa_templates FOR SELECT
  USING (form_id IN (SELECT id FROM forms WHERE is_active = TRUE));

-- RLS: Responses
CREATE POLICY "Anyone can submit responses"
  ON responses FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Form owners can read responses"
  ON responses FOR SELECT
  USING (form_id IN (SELECT id FROM forms WHERE user_id = auth.uid()));
```

</details>

### 4. Enable Auth

Di [Supabase Dashboard](https://supabase.com/dashboard/project/_/auth/providers), aktifkan **Email** provider di Authentication > Providers.

### 5. Run

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure

```
├── app/
│   ├── (auth)/                 # Login & register (route group)
│   ├── dashboard/              # Authenticated: form builder, responses
│   │   └── forms/
│   │       ├── new/            # Buat form baru
│   │       └── [id]/           # Edit form + WA template
│   │           └── responses/  # Lihat response
│   ├── f/[slug]/               # Public form (responden)
│   │   └── success/            # Submit success + WA actions
│   ├── actions.ts              # Server actions (CRUD)
│   └── page.tsx                # Landing page
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── form-builder/           # Drag-drop form editor
│   ├── wa-template/            # WA template editor + preview
│   ├── form-public/            # Public form renderer + WA buttons
│   └── dashboard/              # Dashboard cards & tables
├── lib/
│   ├── supabase/               # Client, server, public helpers
│   ├── wa-template.ts          # Render {{placeholder}} template
│   ├── receipt-engine.ts       # Auto-receipt calculation & rendering
│   ├── rate-limit.ts           # Per-IP rate limiter
│   └── utils.ts                # cn(), generateSlug()
├── types/                      # Shared TypeScript types
└── proxy.ts                    # Supabase session refresh (middleware)
```

## 📖 Cara Kerja

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Buat Formulir   │────▶│  Bagikan Link     │────▶│  Responden Isi   │
│  + Template WA   │     │  /f/[slug]        │     │  Form Publik     │
└──────────────────┘     └──────────────────┘     └────────┬─────────┘
                                                            │
                                                            ▼
                                                   ┌──────────────────┐
                                                   │  Mesin Struk     │
                                                   │  Otomatis        │
                                                   └────────┬─────────┘
                                                            │
                                                            ▼
                                                   ┌──────────────────┐
                                                   │  Pesan WhatsApp  │
                                                   │  + Kirim via WA  │
                                                   │  + Salin Pesan   │
                                                   └──────────────────┘
```

## ⚠️ Kendala & Batasan (MVP)

- **Integrasi WhatsApp** — tidak menggunakan WhatsApp Business API resmi. Hanya mengandalkan *deep link* (`wa.me`) dan *clipboard API*.
- **Free Tier Supabase** — basis data dibatasi 500 MB, bandwidth 5 GB/bulan. Diimplementasikan kebijakan retensi: respons otomatis dihapus setelah > 90 hari.
- **Performa** — waktu muat halaman formulir publik harus di bawah 2 detik (LCP < 2s).
- **Keamanan** — Row Level Security (RLS) diterapkan secara ketat di Supabase untuk isolasi data antar-pengguna.
- **Fitur yang dikecualikan dari MVP** — monetisasi, notifikasi real-time, logika kondisional, integrasi API pihak ketiga.

## 🎯 Target Bisnis (MVP)

- Validasi *Product-Market Fit* dalam waktu **30 hari** pasca-peluncuran.
- Minimal **20 pengguna awal** (*beta testers*) dari segmen UMKM lokal.
- Biaya operasional di bawah **Rp 50.000/bulan** dengan memanfaatkan *free tier* infrastruktur.

## 🤝 Contributing

Kontribusi sangat welcome! Cara berkontribusi:

1. Fork repo ini
2. Buat branch baru (`git checkout -b feature/amazing-feature`)
3. Commit perubahan (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Buka Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

Dibuat dengan ❤️ untuk UMKM Indonesia

</div>
