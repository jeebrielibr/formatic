import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormBySlug } from "@/app/actions";
import { WaActions } from "@/components/form-public/WaActions";
import { CheckCircle2, MessageSquare } from "lucide-react";

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const message = typeof sp.msg === "string" ? sp.msg : "";

  const form = await getFormBySlug(slug);
  if (!form) notFound();

  return (
    <div id="main-content" className="flex min-h-full flex-col bg-slate-50">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-center px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 shadow-sm">
              <MessageSquare className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Formatic
            </span>
          </Link>
        </nav>
      </header>

      <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-green-400/10 blur-3xl filter" />

        <div className="relative z-10 w-full max-w-lg">
          {/* Success Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)]">
            <div className="px-8 pt-10 pb-2 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Berhasil!
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Pesan WhatsApp sudah dibuat. Kirim atau salin pesan di bawah.
              </p>
            </div>

            <div className="px-8 py-6">
              {message && (
                <WaActions phone={form.wa_phone} message={message} />
              )}
            </div>

            <div className="px-8 pb-8 text-center">
              <Link
                href={`/f/${slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm"
              >
                Isi ulang
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Dibuat dengan{" "}
            <span className="font-semibold text-green-600">Formatic</span>
          </p>
        </div>
      </div>
    </div>
  );
}
