"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteForm } from "@/app/actions";
import { MoreVertical } from "lucide-react";

export function FormCard({
  form,
}: {
  form: { id: string; title: string; description: string; slug: string; is_active: boolean; response_count: number };
}) {
  const router = useRouter();

  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm(`Hapus form "${form.title}"?`)) return;
    await deleteForm(form.id);
    router.refresh();
  }

  return (
    <tr className="hover:bg-green-50/50 transition-colors">
      <td className="px-6 py-4">
        <Link href={`/dashboard/forms/${form.id}`} className="block">
          <p className="text-sm font-bold text-slate-900">{form.title}</p>
          {form.description && (
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{form.description}</p>
          )}
        </Link>
      </td>
      <td className="px-6 py-4">
        {form.is_active ? (
          <span className="inline-flex items-center rounded-full bg-green-50 border border-green-200 px-2 py-0.5 text-[10px] font-bold text-green-700 uppercase">
            Aktif
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500 uppercase">
            Draft
          </span>
        )}
      </td>
      <td className="px-6 py-4 text-center text-sm text-slate-900">
        {form.response_count}
      </td>
      <td className="px-6 py-4">
        <Link
          href={`/f/${form.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-green-600 font-mono hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          /f/{form.slug}
        </Link>
      </td>
      <td className="px-6 py-4 text-right">
        <button
          type="button"
          onClick={handleDelete}
          className="text-slate-400 hover:text-green-600 transition-colors p-1"
          title="Hapus form"
        >
          <MoreVertical className="h-[20px] w-[20px]" />
        </button>
      </td>
    </tr>
  );
}
