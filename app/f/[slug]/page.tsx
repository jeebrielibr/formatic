import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormBySlug } from "@/app/actions";
import { PublicForm } from "@/components/form-public/PublicForm";
import { MessageSquare } from "lucide-react";

export default async function PublicFormPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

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

      <div className="relative flex flex-1 flex-col items-center px-4 py-10 sm:py-16">
        <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-green-400/10 blur-3xl filter" />

        <div className="relative z-10 w-full max-w-lg">
          <PublicForm
            formId={form.id}
            formSlug={form.slug}
            title={form.title}
            description={form.description}
            fields={form.form_fields}
            templateBody={form.wa_template?.body ?? ""}
          />

          <p className="mt-8 text-center text-xs text-slate-400">
            Dibuat dengan{" "}
            <span className="font-semibold text-green-600">Formatic</span>
          </p>
        </div>
      </div>
    </div>
  );
}
