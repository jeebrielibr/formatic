"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function TemplateEditor({
  value,
  onChange,
  fieldLabels,
}: {
  value: string;
  onChange: (v: string) => void;
  fieldLabels: string[];
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>Template Pesan WhatsApp</Label>
        {fieldLabels.length > 0 && (
          <p className="text-xs text-muted-foreground">
            Gunakan {"{{label}}"} sebagai placeholder
          </p>
        )}
      </div>
      <Textarea
        rows={6}
        placeholder={
          fieldLabels.length > 0
            ? `Contoh:\nHalo, saya {{${fieldLabels[0]}}} ingin memesan...`
            : "Tambahkan field dulu, lalu buat template di sini."
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {fieldLabels.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {fieldLabels.map((label) => (
            <button
              key={label}
              type="button"
              className="rounded bg-muted px-2 py-0.5 text-xs font-mono hover:bg-muted/80"
              onClick={() => {
                const placeholder = `{{${label}}}`;
                onChange(value + placeholder);
              }}
            >
              {`{{${label}}}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
