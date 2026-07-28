"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Mail } from "lucide-react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  if (sent) {
    return (
      <div className="mx-auto w-full max-w-md">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)]">
          <div className="flex flex-col items-center px-8 pt-10 pb-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
              <Mail className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Cek Email
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Kami sudah mengirim link verifikasi ke{" "}
              <strong className="text-slate-700">{email}</strong>.
              Klik link di email untuk mengaktifkan akun.
            </p>
            <Link href="/login" className="mt-6 w-full">
              <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)]">
                Kembali ke Masuk
              </span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)]">
        <div className="px-8 pt-8 pb-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Daftar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Buat akun Formatic gratis untuk mulai membuat form.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-8 py-6">
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
                {error}
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="nama@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 px-8 pb-8">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)] disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none"
            >
              {loading ? "Mendaftar..." : "Daftar"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
            <p className="text-center text-sm text-slate-500">
              Sudah punya akun?{" "}
              <Link href="/login" className="font-semibold text-green-600 hover:underline">
                Masuk
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
