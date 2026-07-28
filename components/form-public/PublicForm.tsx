"use client";

import { useState } from "react";
import { submitResponse } from "@/app/actions";
import { renderWaTemplate } from "@/lib/wa-template";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ArrowRight, Copy, Check } from "lucide-react";
import type { FormField } from "@/types";

interface PublicFormProps {
  formId: string;
  formSlug: string;
  title: string;
  description: string;
  fields: FormField[];
  templateBody: string;
}

export function PublicForm({
  formId,
  formSlug,
  title,
  description,
  fields,
  templateBody,
}: PublicFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fieldLabels = fields.map((f) => f.label);
  const renderedMessage = renderWaTemplate(templateBody, fieldLabels, formData);

  async function handleCopy() {
    if (!renderedMessage) {
      setError("Isi form terlebih dahulu untuk menyalin pesan.");
      return;
    }

    try {
      await navigator.clipboard.writeText(renderedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (copyError) {
      setError("Tidak dapat menyalin pesan. Coba lagi atau salin secara manual.");
    }
  }

  function setValue(label: string, value: string) {
    setFormData((prev) => ({ ...prev, [label]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await submitResponse(formId, formData, renderedMessage, formSlug);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengirim");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_-2px_rgba(34,195,94,0.1)]">
        <div className="px-8 pt-8 pb-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-sm text-slate-500">{description}</p>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-8 py-6">
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id} className="text-sm font-medium text-slate-700">
                  {field.label}
                  {field.is_required && (
                    <span className="text-red-500"> *</span>
                  )}
                </Label>

                {field.field_type === "textarea" ? (
                  <Textarea
                    id={field.id}
                    placeholder={field.placeholder}
                    required={field.is_required}
                    value={formData[field.label] ?? ""}
                    onChange={(e) => setValue(field.label, e.target.value)}
                  />
                ) : field.field_type === "select" ? (
                  <Select
                    required={field.is_required}
                    value={formData[field.label] ?? ""}
                    onValueChange={(v) => v && setValue(field.label, v)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue
                        placeholder={field.placeholder || "Pilih..."}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {(field.options ?? []).filter(Boolean).map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={field.id}
                    type={field.field_type === "number" ? "number" : field.field_type === "date" ? "date" : "text"}
                    placeholder={field.placeholder}
                    required={field.is_required}
                    value={formData[field.label] ?? ""}
                    onChange={(e) => setValue(field.label, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="px-8 pb-8">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(34,195,94,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(34,195,94,0.4)] disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  Kirim ke WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-green-600" />
                  <span className="text-green-600">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Salin pesan untuk kirim manual
                </>
              )}
            </button>
            <p className="mt-2 text-sm text-slate-500">
              Salin pesan untuk mengirim manual ke WhatsApp atau aplikasi lain.
            </p>
          </div>
        </form>
      </div>

      {templateBody && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
            Preview Pesan WhatsApp
          </p>
          <div className="rounded-xl bg-[#E5DDD5] p-3">
            <div className="ml-auto max-w-sm rounded-lg bg-[#DCF8C6] p-3 shadow-sm">
              <p className="whitespace-pre-wrap text-sm text-slate-800">
                {renderedMessage || "Isi form untuk melihat preview..."}
              </p>
              <p className="mt-1 text-right text-[10px] text-slate-400">12:00</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-600" />
                <span className="text-green-600">Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Salin Pesan
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
