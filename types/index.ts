export type FieldType = "text" | "number" | "select" | "date" | "textarea";

export interface Form {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  description: string;
  wa_phone: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FormField {
  id: string;
  form_id: string;
  label: string;
  field_type: FieldType;
  options: string[] | null;
  is_required: boolean;
  placeholder: string;
  sort_order: number;
}

export interface WaTemplate {
  id: string;
  form_id: string;
  body: string;
}

export interface FormResponse {
  id: string;
  form_id: string;
  data: Record<string, string>;
  rendered_message: string;
  ip_address: string | null;
  submitted_at: string;
}
