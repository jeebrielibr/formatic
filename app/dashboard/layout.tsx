import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  MessageSquare,
  LayoutDashboard,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Plus,
} from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  const displayName = user.user_metadata?.display_name || user.email?.split("@")[0] || "User";

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Beranda" },
    { href: "/dashboard/forms/new", icon: FileText, label: "Formulir Saya" },
    { href: "/dashboard", icon: MessageSquare, label: "Template WhatsApp" },
    { href: "/dashboard", icon: BarChart3, label: "Statistik" },
  ];

  const footerNav = [
    { href: "/dashboard", icon: Settings, label: "Pengaturan" },
  ];

  return (
    <div className="flex min-h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col h-screen p-4 gap-4 fixed left-0 top-0 w-[240px] bg-white border-r border-slate-200 z-40">
        {/* Brand */}
        <div className="px-2 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 shadow-sm">
              <MessageSquare className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Formatic
            </span>
          </Link>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-bold text-sm shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">{displayName}</p>
            <p className="text-xs text-slate-500 truncate">UMKM Member</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors text-sm font-medium"
            >
              <item.icon className="h-[20px] w-[20px]" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Link
          href="/dashboard/forms/new"
          className="w-full py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm shadow-sm"
        >
          <Plus className="h-[20px] w-[20px]" />
          <span>Buat Form Baru</span>
        </Link>

        {/* Footer Nav */}
        <div className="mt-auto border-t border-slate-200 pt-4 flex flex-col gap-1">
          {footerNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors text-sm font-medium"
            >
              <item.icon className="h-[20px] w-[20px]" />
              <span>{item.label}</span>
            </Link>
          ))}
          <form action={signOut}>
            <button
              type="submit"
              className="flex items-center gap-3 w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
            >
              <LogOut className="h-[20px] w-[20px]" />
              <span>Keluar</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center py-3 z-50">
        <Link href="/dashboard" className="flex flex-col items-center text-green-600">
          <LayoutDashboard className="h-[22px] w-[22px]" />
          <span className="text-[10px] font-bold">Beranda</span>
        </Link>
        <Link href="/dashboard/forms/new" className="flex flex-col items-center text-slate-500">
          <FileText className="h-[22px] w-[22px]" />
          <span className="text-[10px]">Formulir</span>
        </Link>
        <Link href="/dashboard/forms/new" className="flex flex-col items-center -mt-8">
          <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg ring-4 ring-white">
            <Plus className="h-[28px] w-[28px]" />
          </div>
        </Link>
        <Link href="/dashboard" className="flex flex-col items-center text-slate-500">
          <BarChart3 className="h-[22px] w-[22px]" />
          <span className="text-[10px]">Statistik</span>
        </Link>
        <Link href="/dashboard" className="flex flex-col items-center text-slate-500">
          <Settings className="h-[22px] w-[22px]" />
          <span className="text-[10px]">Akun</span>
        </Link>
      </nav>

      {/* Main Content */}
      <main id="main-content" className="flex-1 lg:ml-[240px] overflow-y-auto px-4 md:px-6 py-8 pb-24 md:pb-8 bg-slate-50">
        {children}
      </main>
    </div>
  );
}
