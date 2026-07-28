"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createForm } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";

export default function NewFormPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    setLoading(true);

    try {
      const form = await createForm({
        title: title.trim(),
        description: description.trim(),
        wa_phone: waPhone.trim(),
      });
      router.push(`/dashboard/forms/${form.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat form");
      setLoading(false);
    }
  }

  return (
    <div id="main-content">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Buat Form Baru</h1>
      <div className="max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="px-6 pt-6 pb-2">
            <h2 className="text-lg font-semibold text-slate-900">Detail Form</h2>
            <p className="mt-1 text-sm text-slate-500">
              Isi informasi dasar form. Kamu bisa mengubahnya nanti.
            </p>
          </div>
          <div className="space-y-4 px-6 py-4">
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
                {error}
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                Judul Form *
              </Label>
              <Input
                id="title"
                placeholder="Contoh: Pemesanan Katering"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                Deskripsi
              </Label>
              <Textarea
                id="description"
                placeholder="Deskripsi singkat tentang form ini..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wa_phone" className="text-sm font-medium text-slate-700">
                Nomor WhatsApp
              </Label>
              <Input
                id="wa_phone"
                placeholder="628xxxxxxxxxx"
                value={waPhone}
                onChange={(e) => setWaPhone(e.target.value)}
              />
              <p className="text-xs text-slate-400">
                Nomor WA tujuan untuk tombol &quot;Kirim via WhatsApp&quot;.
              </p>
            </div>
          </div>
          <div className="px-6 pb-6 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)] disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none"
            >
              {loading ? "Membuat..." : "Buat Form"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
