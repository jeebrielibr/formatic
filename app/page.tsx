"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  MessageSquare,
  ArrowRight,
  Check,
  MousePointerClick,
  FileText,
  Calculator,
  Smartphone,
  ShieldCheck,
  Zap,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(!!data.session?.user);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-green-100">
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 shadow-md shadow-green-500/30">
              <MessageSquare className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Formatic
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#fitur" className="text-sm font-medium text-slate-600 transition-colors hover:text-green-600">
              Fitur
            </a>
            <a href="#alur" className="text-sm font-medium text-slate-600 transition-colors hover:text-green-600">
              Cara Kerja
            </a>
            <a href="#harga" className="text-sm font-medium text-slate-600 transition-colors hover:text-green-600">
              Harga
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-600 transition-colors hover:text-green-600">
              FAQ
            </a>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            {!isLoggedIn && (
              <a href="/login" className="text-sm font-semibold text-slate-700 transition-colors hover:text-green-600">
                Masuk
              </a>
            )}
            <a
              href={isLoggedIn ? "/dashboard" : "/register"}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)]"
            >
              {isLoggedIn ? "Dashboard" : "Coba Gratis"}
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-3 md:hidden">
            <a href="#fitur" className="block text-sm font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>Fitur</a>
            <a href="#alur" className="block text-sm font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>Cara Kerja</a>
            <a href="#harga" className="block text-sm font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>Harga</a>
            <a href="#faq" className="block text-sm font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <a
              href={isLoggedIn ? "/dashboard" : "/register"}
              className="block rounded-lg bg-green-600 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              {isLoggedIn ? "Dashboard" : "Coba Gratis"}
            </a>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 lg:pt-32 lg:pb-32">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-green-400/20 blur-3xl filter animate-pulse duration-[4000ms]" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl filter animate-pulse duration-[4000ms]" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-1.5 text-xs font-semibold text-green-600">
                <span className="flex h-2 w-2 rounded-full bg-green-600" />
                Solusi Otomatisasi untuk UMKM Indonesia
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Ubah Formulir Jadi{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Pesan WhatsApp
                </span>{" "}
                Otomatis
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-500 lg:mx-0">
                Hemat waktu, kurangi kesalahan catat pesanan manual. Formatic
                membantu Anda mengubah interaksi WhatsApp yang tidak terstruktur
                menjadi data yang rapi, profesional, dan siap diteruskan.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center">
                <a
                  href="/register"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)] sm:w-auto"
                >
                  Buat Formulir Sekarang
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#alur"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm sm:w-auto"
                >
                  Lihat Cara Kerja
                </a>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4 text-sm text-slate-500 sm:flex-row lg:justify-start justify-center">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Gratis untuk 20 Form Pertama</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Tanpa Perlu Coding</span>
                </div>
              </div>
            </div>

            {/* Hero Visual — Isometric 3D Card */}
            <div className="relative hidden lg:block" style={{ perspective: "2000px" }}>
              <div
                className="relative transform-gpu rounded-xl bg-white p-6 shadow-[0_20px_50px_-12px_rgba(34,195,94,0.25)] transition-transform duration-500 hover:rotate-x-[2deg] hover:rotate-y-[-8deg]"
                style={{ transform: "rotateX(5deg) rotateY(-12deg)" }}
              >
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">Formatic Builder</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Nama Pemesan</label>
                    <div className="mt-1 block w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800">
                      Budi Santoso
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Jumlah Item</label>
                    <div className="mt-1 block w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800">
                      2 Porsi Nasi Goreng
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed border-green-200 bg-green-50/50 p-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
                      <Calculator className="h-4 w-4" />
                      Auto-Receipt Engine
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Total: Rp 40.000</p>
                  </div>
                </div>

                <div className="my-4 flex justify-center">
                  <div className="rounded-full bg-slate-100 p-2">
                    <ArrowRight className="h-4 w-4 rotate-90 text-slate-400" />
                  </div>
                </div>

                <div className="rounded-lg bg-[#DCF8C6] p-4 text-sm text-slate-800 shadow-sm">
                  <p className="font-bold">Pesanan Baru Masuk!</p>
                  <p className="mt-1">Nama: <strong>Budi Santoso</strong></p>
                  <p>Pesanan: <strong>2 Porsi Nasi Goreng</strong></p>
                  <p>Total: <strong>Rp 40.000</strong></p>
                  <p className="mt-1 text-xs text-slate-500">Terima kasih telah memesan!</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 shadow-[0_0_20px_rgba(34,195,94,0.5)] duration-[4000ms]">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────── */}
        <section className="border-y border-slate-100 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
              {[
                { value: "< 2 detik", label: "Waktu Muat Halaman" },
                { value: "100%", label: "Akurasi Data Pesanan" },
                { value: "Rp 0", label: "Biaya Operasional Awal" },
                { value: "24/7", label: "Siap Menerima Pesanan" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{s.value}</div>
                  <p className="mt-2 text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────────── */}
        <section id="fitur" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Semua yang Anda butuhkan untuk{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  skala bisnis
                </span>
              </h2>
              <p className="mt-4 text-lg text-slate-500">
                Dirancang khusus untuk UMKM, Formatic menggabungkan kemudahan
                penggunaan dengan mesin otomatisasi yang andal.
              </p>
            </div>

            <div className="mt-16 space-y-20">
              {/* Feature 1: Form Builder */}
              <div className="flex flex-col items-center gap-12 lg:flex-row">
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <MousePointerClick className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    Form Builder Drag-and-Drop
                  </h3>
                  <p className="mt-4 text-base text-slate-500">
                    Susun formulir pesanan Anda dengan mudah tanpa pengetahuan
                    teknis. Tarik dan lepas elemen seperti teks, angka, pilihan,
                    atau tanggal. Atur label dan kebutuhan isi hanya dengan
                    beberapa klik.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-600" />
                      Konfigurasi atribut field yang intuitif
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-600" />
                      Tidak perlu pengalaman coding sama sekali
                    </li>
                  </ul>
                </div>
                <div className="w-full lg:w-1/2">
                  <div
                    className="transform-gpu rounded-xl border border-slate-100 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)] transition-transform duration-500 hover:rotate-y-[6deg] lg:rotate-y-[6deg]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="rounded-md bg-slate-100 p-2 text-center text-xs text-slate-500">Teks</div>
                        <div className="rounded-md bg-slate-100 p-2 text-center text-xs text-slate-500">Angka</div>
                        <div className="rounded-md bg-slate-100 p-2 text-center text-xs text-slate-500">Tanggal</div>
                      </div>
                      <div className="col-span-2 space-y-3 rounded-lg border border-dashed border-green-200 bg-green-50/30 p-4">
                        <div className="h-6 rounded bg-white shadow-sm" />
                        <div className="h-6 w-3/4 rounded bg-white shadow-sm" />
                        <div className="h-6 w-1/2 rounded bg-white shadow-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature 2: WhatsApp Template & Auto-Receipt (reverse) */}
              <div className="flex flex-col items-center gap-12 lg:flex-row-reverse">
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    Template WhatsApp & Mesin Struk
                  </h3>
                  <p className="mt-4 text-base text-slate-500">
                    Buat templat pesan dengan placeholder dinamis seperti{" "}
                    <code className="rounded bg-slate-100 px-1 py-0.5 text-xs text-green-600">
                      {"{{Nama}}"}
                    </code>{" "}
                    atau{" "}
                    <code className="rounded bg-slate-100 px-1 py-0.5 text-xs text-green-600">
                      {"{{Total}}"}
                    </code>
                    . Sistem kami akan otomatis menghitung angka dan merendernya
                    menjadi struk WhatsApp yang rapi.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-600" />
                      Kalkulasi otomatis untuk field bertipe angka
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-600" />
                      Dukungan sintaks Markdown WhatsApp (tebal, miring)
                    </li>
                  </ul>
                </div>
                <div className="w-full lg:w-1/2">
                  <div
                    className="transform-gpu rounded-xl border border-slate-100 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)] transition-transform duration-500 hover:rotate-y-[-6deg] lg:rotate-y-[-6deg]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="mb-2 text-xs text-slate-400">Preview Pesan</div>
                      <div className="rounded-lg bg-[#DCF8C6] p-3 text-xs text-slate-800 shadow-sm">
                        <p>Halo <strong>Budi</strong>, terima kasih telah memesan!</p>
                        <p className="mt-1">Pesanan: <strong>2x Nasi Goreng Special</strong></p>
                        <p>Total: <strong>Rp 40.000</strong></p>
                        <p className="mt-1 text-slate-500">Pesanan sedang diproses.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────── */}
        <section id="alur" className="bg-gradient-to-b from-green-50/50 to-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Alur Kerja Sederhana, Hasil Maksimal
              </h2>
              <p className="mt-4 text-lg text-slate-500">
                Dari pembuatan formulir hingga pesanan masuk ke WhatsApp Anda
                dalam 4 langkah mudah.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {([
                { icon: MousePointerClick, title: "1. Buat Formulir", desc: "Susun field pesanan dan tentukan nomor WhatsApp tujuan Anda." },
                { icon: FileText, title: "2. Atur Template", desc: "Desain format pesan WhatsApp dengan placeholder dinamis." },
                { icon: Smartphone, title: "3. Bagikan Tautan", desc: "Sebar tautan publik formulir Anda ke pelanggan (misal via Instagram)." },
                { icon: MessageSquare, title: "4. Terima Pesanan", desc: "Pelanggan mengisi form, sistem langsung mengirim pesan ke WA Anda." },
              ] as const).map((step) => (
                <div
                  key={step.title}
                  className="group relative rounded-xl border border-slate-100 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(34,195,94,0.15),_0_8px_10px_-6px_rgba(34,195,94,0.1)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 text-green-600">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Security & Trust ─────────────────────────────────── */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Aman, Cepat, &amp; Tangguh
                </h2>
                <p className="mt-4 text-lg text-slate-500">
                  Dibangun di atas infrastruktur modern dengan keamanan tingkat
                  enterprise. Fokus berjualan, biarkan Formatic menjaga datanya.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-900">Row Level Security</h4>
                      <p className="mt-1 text-sm text-slate-500">
                        Data pesanan Anda terisolasi sepenuhnya dan aman dari gangguan.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-900">Anti-Spam Bot</h4>
                      <p className="mt-1 text-sm text-slate-500">
                        Rate limiting otomatis membatasi pengiriman maksimal 20 per IP per jam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative dashboard preview */}
              <div className="relative">
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-tr from-green-100 to-emerald-100 blur-2xl" />
                <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-slate-200" />
                      <div>
                        <div className="h-2 w-20 rounded bg-slate-200" />
                        <div className="mt-1 h-2 w-12 rounded bg-slate-100" />
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">Aktif</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                        <div className="flex items-center gap-3">
                          <div className="h-6 w-6 rounded-full bg-green-100" />
                          <div>
                            <div className="h-2 w-24 rounded bg-slate-300" />
                            <div className="mt-1 h-2 w-16 rounded bg-slate-200" />
                          </div>
                        </div>
                        <div className="h-2 w-10 rounded bg-slate-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pricing / CTA ────────────────────────────────────── */}
        <section id="harga" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-900 to-emerald-950 px-6 py-16 text-center shadow-xl sm:px-16">
              <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-green-500/20 blur-3xl" />
              <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Siap Menghemat Waktu Pemesanan?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-green-200">
                  Coba Formatic gratis selama fase MVP. Bantu kami menyempurnakan
                  produk sambil Anda menghemat waktu operasional.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href="/register"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-green-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
                  >
                    Daftar Beta Tester
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#fitur"
                    className="inline-flex items-center justify-center rounded-lg border border-green-400 px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-green-800"
                  >
                    Pelajari Selengkapnya
                  </a>
                </div>
                <p className="mt-4 text-sm text-green-300">
                  Tanpa kartu kredit. Siap digunakan dalam 2 menit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section id="faq" className="border-t border-slate-100 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            <div className="mt-12 space-y-4">
              {([
                {
                  q: "Apakah Formatic berbayar?",
                  a: "Saat ini Formatic berada di fase Lean MVP. Kami menyediakan layanan ini secara gratis untuk beta tester pertama kami. Ke depannya, kami akan menjaga biaya operasional seminimal mungkin untuk UMKM.",
                },
                {
                  q: "Bagaimana cara kerja integrasi WhatsApp?",
                  a: "Formatic tidak menggunakan WhatsApp Business API yang berbayar. Kami menggunakan deep link (wa.me) standar dan Clipboard API. Saat pelanggan mengisi form, pesan akan otomatis diformat dan dibuka di aplikasi WhatsApp mereka untuk dikirim ke nomor Anda.",
                },
                {
                  q: "Apakah data pesanan saya aman?",
                  a: "Sangat aman. Kami menggunakan database PostgreSQL dengan kebijakan Row Level Security (RLS) yang ketat. Ini memastikan data formulir dan pesanan Anda hanya bisa diakses oleh Anda sendiri.",
                },
                {
                  q: "Apakah ada batasan jumlah pengiriman form?",
                  a: "Untuk mencegah spam, kami menerapkan rate limiting pada formulir publik, yaitu maksimal 20 pengiriman per IP per jam. Ini lebih dari cukup untuk kebutuhan operasional UMKM normal.",
                },
              ] as const).map((item, i) => (
                <div
                  key={i}
                  className="group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-green-200 hover:shadow-sm"
                >
                  <button
                    className="flex w-full cursor-pointer list-none items-center justify-between text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-base font-semibold text-slate-900">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-slate-400 transition-transform duration-200 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === i && (
                    <p className="mt-4 text-sm text-slate-500">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-slate-100 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600">
                  <MessageSquare className="h-4 w-4 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-bold text-slate-900">Formatic</span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-slate-500">
                Platform otomatisasi pemesanan dan komunikasi untuk UMKM Indonesia.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Produk</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href="#fitur" className="text-slate-500 hover:text-green-600">Fitur</a></li>
                <li><a href="#harga" className="text-slate-500 hover:text-green-600">Harga</a></li>
                <li><a href="#faq" className="text-slate-500 hover:text-green-600">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Perusahaan</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href="#" className="text-slate-500 hover:text-green-600">Tentang Kami</a></li>
                <li><a href="#" className="text-slate-500 hover:text-green-600">Kebijakan Privasi</a></li>
                <li><a href="#" className="text-slate-500 hover:text-green-600">Syarat &amp; Ketentuan</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-200 pt-8 text-center">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} Formatic. Dibuat untuk UMKM Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
