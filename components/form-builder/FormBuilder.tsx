"use client";

import { useState, useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { nanoid } from "nanoid";
import {
  addFormField,
  updateFormField,
  deleteFormField,
  reorderFields,
  updateForm,
  deleteForm,
  saveTemplate,
} from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { FieldList } from "./FieldList";
import { type FieldData } from "./FieldEditor";
import { TemplateEditor } from "@/components/wa-template/TemplateEditor";
import { TemplatePreview } from "@/components/wa-template/TemplatePreview";
import { Plus, Save, ExternalLink, Copy, Trash2 } from "lucide-react";
import type { FieldType, FormField, WaTemplate } from "@/types";
import { renderWaTemplate, generateWaLink } from "@/lib/wa-template";

interface FormBuilderProps {
  form: {
    id: string;
    title: string;
    description: string;
    wa_phone: string;
    slug: string;
    is_active: boolean;
  };
  initialFields: FormField[];
  initialTemplate: WaTemplate | null;
}

export function FormBuilder({
  form,
  initialFields,
  initialTemplate,
}: FormBuilderProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Form details
  const [title, setTitle] = useState(form.title);
  const [description, setDescription] = useState(form.description);
  const [waPhone, setWaPhone] = useState(form.wa_phone);
  const [isActive, setIsActive] = useState(form.is_active);

  // Fields
  const [fields, setFields] = useState<FieldData[]>(
    initialFields.map((f) => ({
      id: f.id,
      label: f.label,
      field_type: f.field_type,
      is_required: f.is_required,
      placeholder: f.placeholder,
      options: f.options,
    }))
  );

  // Template
  const [template, setTemplate] = useState(initialTemplate?.body ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fieldLabels = fields.map((f) => f.label).filter(Boolean);

  const handleAddField = useCallback(() => {
    setFields((prev) => [
      ...prev,
      {
        id: `new-${nanoid(8)}`,
        label: "",
        field_type: "text" as FieldType,
        is_required: false,
        placeholder: "",
        options: null,
        isNew: true,
      },
    ]);
  }, []);

  const handleFieldChange = useCallback(
    (index: number, data: FieldData) => {
      setFields((prev) => prev.map((f, i) => (i === index ? data : f)));
    },
    []
  );

  const handleFieldDelete = useCallback((index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleReorder = useCallback((oldIndex: number, newIndex: number) => {
    setFields((prev) => {
      const next = [...prev];
      const [moved] = next.splice(oldIndex, 1);
      next.splice(newIndex, 0, moved);
      return next;
    });
  }, []);

  const handleSave = useCallback(async () => {
    setSaving(true);
    setSaved(false);

    try {
      // Save form details
      await updateForm(form.id, {
        title,
        description,
        wa_phone: waPhone,
      });

      // Save fields: delete removed, update existing, create new
      const existingIds = new Set(
        initialFields.map((f) => f.id)
      );
      const currentIds = new Set(
        fields.filter((f) => !f.isNew).map((f) => f.id)
      );

      // Delete removed fields
      for (const id of existingIds) {
        if (!currentIds.has(id)) {
          await deleteFormField(id);
        }
      }

      // Update existing + create new + reorder
      for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        const cleanOpts = field.options?.filter(Boolean) ?? undefined;
        if (field.isNew) {
          await addFormField(form.id, {
            label: field.label,
            field_type: field.field_type,
            is_required: field.is_required,
            placeholder: field.placeholder,
            options: cleanOpts,
          });
        } else {
          await updateFormField(field.id, {
            label: field.label,
            field_type: field.field_type,
            is_required: field.is_required,
            placeholder: field.placeholder,
            options: cleanOpts ?? null,
          });
        }
      }

      // Reorder
      const allFieldIds = fields
        .filter((f) => !f.isNew)
        .map((f) => f.id);
      if (allFieldIds.length > 1) {
        await reorderFields(form.id, allFieldIds);
      }

      // Save template
      await saveTemplate(form.id, template);

      setSaved(true);
      startTransition(() => {
        router.refresh();
      });
    } catch (err) {
      console.error("Save failed:", err);
    } finally {
      setSaving(false);
    }
  }, [
    form.id,
    title,
    description,
    waPhone,
    fields,
    template,
    initialFields,
    router,
    startTransition,
  ]);

  const formUrl = `/f/${form.slug}`;

  async function handleToggleActive(checked: boolean) {
    setIsActive(checked);
    await updateForm(form.id, { is_active: checked });
  }

  async function handleDelete() {
    if (!confirm(`Hapus form "${form.title}"?`)) return;
    await deleteForm(form.id);
    router.push("/dashboard");
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{form.title}</h1>
          <div className="mt-1 flex items-center gap-2">
            {isActive ? (
              <span className="inline-flex items-center rounded-full bg-green-50 border border-green-200 px-2 py-0.5 text-[10px] font-bold text-green-700 uppercase">
                Aktif
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500 uppercase">
                Draft
              </span>
            )}
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-slate-400 hover:text-green-600"
            >
              {formUrl}
              <ExternalLink className="size-3" />
            </a>
            <button
              type="button"
              className="text-slate-400 hover:text-green-600"
              onClick={() => navigator.clipboard.writeText(window.location.origin + formUrl)}
            >
              <Copy className="size-3.5" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="text-sm text-green-600 font-medium">Tersimpan ✓</span>
          )}
          <div className="flex items-center gap-1.5">
            <Switch checked={isActive} onCheckedChange={handleToggleActive} />
            <span className="text-xs text-slate-500">{isActive ? "Aktif" : "Nonaktif"}</span>
          </div>
          <Link href={`/dashboard/forms/${form.id}/responses`}>
            <Button variant="outline" size="sm" className="hover:bg-green-50 hover:text-green-600 hover:border-green-200">
              Response
            </Button>
          </Link>
          <button
            onClick={handleSave}
            disabled={saving || isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-90 disabled:opacity-50"
          >
            <Save className="size-4" />
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
          <Button variant="ghost" size="icon" onClick={handleDelete} title="Hapus form">
            <Trash2 className="size-4 text-red-500" />
          </Button>
        </div>
      </div>

      {/* Form Details */}
      <div className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-sm font-medium text-slate-700">Judul</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="wa_phone" className="text-sm font-medium text-slate-700">Nomor WhatsApp</Label>
          <Input
            id="wa_phone"
            value={waPhone}
            onChange={(e) => setWaPhone(e.target.value)}
            placeholder="628xxxxxxxxxx"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="description" className="text-sm font-medium text-slate-700">Deskripsi</Label>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      {/* Fields */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Field Form</h2>
          <Button type="button" variant="outline" size="sm" onClick={handleAddField} className="hover:bg-green-50 hover:text-green-600 hover:border-green-200">
            <Plus className="size-4" />
            Tambah Field
          </Button>
        </div>

        {fields.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center text-sm text-slate-400">
            Belum ada field. Klik &quot;Tambah Field&quot; untuk memulai.
          </div>
        ) : (
          <FieldList
            fields={fields}
            onChange={handleFieldChange}
            onDelete={handleFieldDelete}
            onReorder={handleReorder}
          />
        )}
      </div>

      {/* WA Template */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Template WhatsApp</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <TemplateEditor
            value={template}
            onChange={setTemplate}
            fieldLabels={fieldLabels}
          />
          <div className="space-y-2">
            <Label className="text-sm font-medium text-slate-700">Preview</Label>
            <TemplatePreview template={template} fieldLabels={fieldLabels} />
            {waPhone && template && (
              <a
                href={generateWaLink(waPhone, renderWaTemplate(template, fieldLabels, Object.fromEntries(fieldLabels.map((l) => [l, `[${l}]`]))))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="mt-2 hover:bg-green-50 hover:text-green-600 hover:border-green-200">
                  Test wa.me Link
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
