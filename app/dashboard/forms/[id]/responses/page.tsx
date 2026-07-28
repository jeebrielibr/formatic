import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormById, getResponses } from "@/app/actions";
import { ResponseTable } from "@/components/dashboard/ResponseTable";
import { ArrowLeft } from "lucide-react";

export default async function ResponsesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let form;
  try {
    form = await getFormById(id);
  } catch {
    notFound();
  }

  const responses = await getResponses(id);

  return (
    <div id="main-content">
      <div className="mb-6 flex items-center gap-4">
        <Link
          href={`/dashboard/forms/${id}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-green-50 hover:text-green-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Respons</h1>
          <p className="text-sm text-slate-500">
            {form.title} — {responses.length} respons
          </p>
        </div>
      </div>

      <ResponseTable responses={responses} />
    </div>
  );
}
