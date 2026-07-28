import Link from "next/link";
import { getUserForms } from "@/app/actions";
import { FormCard } from "@/components/dashboard/FormCard";
import { createClient } from "@/lib/supabase/server";
import { Inbox, CheckCircle, Send, ArrowRight, Plus, Search, Bell, MessageSquare } from "lucide-react";

export default async function DashboardPage() {
  const forms = await getUserForms();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "Kamu";

  const totalResponses = forms.reduce((sum, f) => sum + (f.response_count || 0), 0);
  const activeForms = forms.filter((f) => f.is_active).length;
  const draftForms = forms.filter((f) => !f.is_active).length;

  const hour = new Date().getHours();
  const greeting = hour < 11 ? "Selamat Pagi" : hour < 17 ? "Selamat Siang" : "Selamat Malam";

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.02em]">
            {greeting}, {displayName}
          </h1>
          <p className="mt-1 text-slate-500">
            Pantau perkembangan pesanan dan performa formulir kamu hari ini.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-green-50 hover:text-green-600 transition-colors">
            <Bell className="h-[20px] w-[20px]" />
          </button>
          <button className="p-2 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-green-50 hover:text-green-600 transition-colors">
            <Search className="h-[20px] w-[20px]" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Responses */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-green-200 transition-colors flex items-center gap-4">
          <div className="p-4 bg-green-50 text-green-600 rounded-lg">
            <Inbox className="h-7 w-7" />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold">Total Respons</p>
            <h3 className="text-2xl font-semibold text-slate-900">{totalResponses.toLocaleString("id-ID")}</h3>
            <p className="text-green-600 text-xs font-semibold flex items-center gap-1">
              <ArrowRight className="h-3 w-3" />
              {forms.length} form aktif
            </p>
          </div>
        </div>

        {/* Active Forms */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-green-200 transition-colors flex items-center gap-4">
          <div className="p-4 bg-green-50 text-green-600 rounded-lg">
            <CheckCircle className="h-7 w-7" />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold">Formulir Aktif</p>
            <h3 className="text-2xl font-semibold text-slate-900">{activeForms}</h3>
            <p className="text-slate-500 text-xs font-semibold">
              {draftForms} draft belum publik
            </p>
          </div>
        </div>

        {/* Messages Sent */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-green-200 transition-colors flex items-center gap-4">
          <div className="p-4 bg-green-50 text-green-600 rounded-lg">
            <Send className="h-7 w-7" />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold">Pesan Terkirim</p>
            <h3 className="text-2xl font-semibold text-slate-900">{totalResponses.toLocaleString("id-ID")}</h3>
            <p className="text-green-600 text-xs font-semibold flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              Via WhatsApp
            </p>
          </div>
        </div>
      </div>

      {/* Recent Forms */}
      {forms.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Inbox className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="mb-2 text-slate-900 font-medium">Belum ada form.</p>
          <p className="text-sm text-slate-500 mb-6">
            Yuk, buat form pertama kamu! 🚀
          </p>
          <Link
            href="/dashboard/forms/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity shadow-sm"
          >
            <Plus className="h-[18px] w-[18px]" />
            Buat Form Pertama
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Forms Table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">Daftar Formulir Terakhir</h2>
              <span className="text-sm font-semibold text-green-600">Lihat Semua</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nama Formulir</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Respons</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tautan</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {forms.slice(0, 5).map((form) => (
                    <FormCard key={form.id} form={form} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Panel Placeholder */}
          <div className="bg-white rounded-xl border border-slate-200 hidden lg:flex flex-col items-center justify-center p-8 text-center">
            <MessageSquare className="h-12 w-12 text-slate-300 mb-3" />
            <p className="text-sm text-slate-500">Preview WhatsApp</p>
            <p className="text-xs text-slate-400 mt-1">Pilih form untuk melihat preview</p>
          </div>
        </div>
      )}
    </div>
  );
}
