"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";
import { FieldTypeSelector } from "./FieldTypeSelector";
import type { FieldType } from "@/types";

export interface FieldData {
  id: string;
  label: string;
  field_type: FieldType;
  is_required: boolean;
  placeholder: string;
  options: string[] | null;
  isNew?: boolean;
}

export function FieldEditor({
  field,
  onChange,
  onDelete,
}: {
  field: FieldData;
  onChange: (data: FieldData) => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-lg border bg-card p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Input
          className="flex-1 font-medium"
          placeholder="Label field..."
          value={field.label}
          onChange={(e) => onChange({ ...field, label: e.target.value })}
        />
        <FieldTypeSelector
          value={field.field_type}
          onChange={(field_type) => onChange({ ...field, field_type })}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>

      <div className="flex items-center gap-4 pl-8">
        <Input
          className="max-w-xs text-sm"
          placeholder="Placeholder..."
          value={field.placeholder}
          onChange={(e) => onChange({ ...field, placeholder: e.target.value })}
        />
        <div className="flex items-center gap-2">
          <Switch
            checked={field.is_required}
            onCheckedChange={(is_required) =>
              onChange({ ...field, is_required })
            }
          />
          <Label className="text-xs text-muted-foreground">Wajib</Label>
        </div>
      </div>

      {field.field_type === "select" && (
        <div className="pl-8">
          <Label className="mb-1 text-xs text-muted-foreground">
            Opsi (satu per baris)
          </Label>
          <Textarea
            rows={3}
            placeholder="Opsi A&#10;Opsi B&#10;Opsi C"
            value={(field.options ?? []).join("\n")}
            onChange={(e) =>
              onChange({
                ...field,
                // ponytail: no filter(Boolean) — it strips the trailing newline on
                // every Enter press, making the textarea appear broken.
                // Empty options are filtered at save/display boundaries.
                options: e.target.value.split("\n").map((s) => s.trim()),
              })
            }
          />
        </div>
      )}
    </div>
  );
}
