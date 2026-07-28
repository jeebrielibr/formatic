"use client";

import { FieldEditor, type FieldData } from "./FieldEditor";
import { Button } from "@/components/ui/button";
import { ChevronUp, ChevronDown } from "lucide-react";

export function FieldList({
  fields,
  onChange,
  onDelete,
  onReorder,
}: {
  fields: FieldData[];
  onChange: (index: number, data: FieldData) => void;
  onDelete: (index: number) => void;
  onReorder: (oldIndex: number, newIndex: number) => void;
}) {
  return (
    <div className="space-y-3">
      {fields.map((field, i) => (
        <div key={field.id} className="flex items-start gap-1">
          <div className="flex flex-col pt-4">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
              onClick={() => onReorder(i, i - 1)}
              disabled={i === 0}
              title="Pindah ke atas"
            >
              <ChevronUp className="size-3.5" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
              onClick={() => onReorder(i, i + 1)}
              disabled={i === fields.length - 1}
              title="Pindah ke bawah"
            >
              <ChevronDown className="size-3.5" />
            </Button>
          </div>
          <div className="flex-1">
            <FieldEditor
              field={field}
              onChange={(data) => onChange(i, data)}
              onDelete={() => onDelete(i)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
