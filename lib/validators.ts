import { z } from "zod";
import type { FieldType } from "@/types";

const fieldTypes = ["text", "number", "select", "date", "textarea"] as const;

export const createFormSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi").max(200),
  description: z.string().max(500).optional().default(""),
  wa_phone: z.string().max(30).optional().default(""),
});

export const updateFormSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(500).optional(),
  wa_phone: z.string().max(30).optional(),
  is_active: z.boolean().optional(),
});

export const formFieldSchema = z.object({
  label: z.string().min(1, "Label wajib diisi").max(100),
  field_type: z.enum(fieldTypes) as z.ZodType<FieldType>,
  is_required: z.boolean().optional().default(false),
  placeholder: z.string().max(200).optional().default(""),
  options: z.array(z.string()).nullable().optional().default(null),
});

export const submitResponseSchema = z.object({
  formId: z.string().uuid(),
  data: z.record(z.string(), z.string()),
  renderedMessage: z.string().max(5000),
  formSlug: z.string().min(1).max(100),
});
