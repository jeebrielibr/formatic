"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { generateSlug } from "@/lib/utils";
import type { FieldType } from "@/types";

async function requireUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) throw new Error("Unauthorized");
  return { supabase, user };
}

// ============ FORMS ============

export async function createForm(data: {
  title: string;
  description?: string;
  wa_phone?: string;
}) {
  const parsed = createFormSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  data = parsed.data;

  const { supabase, user } = await requireUser();
  const slug = generateSlug(data.title);

  const { data: form, error } = await supabase
    .from("forms")
    .insert({
      user_id: user.id,
      title: data.title,
      slug,
      description: data.description ?? "",
      wa_phone: data.wa_phone ?? "",
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  await supabase.from("wa_templates").insert({
    form_id: form.id,
    body: "",
  });

  revalidatePath("/dashboard");
  return form;
}

export async function updateForm(
  formId: string,
  data: { title?: string; description?: string; wa_phone?: string; is_active?: boolean }
) {
  const parsed = updateFormSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  data = parsed.data;

  const { supabase } = await requireUser();

  const { error } = await supabase
    .from("forms")
    .update(data)
    .eq("id", formId);

  if (error) throw new Error(error.message);
  revalidatePath(`/dashboard/forms/${formId}`);
  revalidatePath("/dashboard");
}

export async function deleteForm(formId: string) {
  const { supabase } = await requireUser();

  const { error } = await supabase.from("forms").delete().eq("id", formId);
  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
}

export async function getUserForms() {
  const { supabase } = await requireUser();

  const { data, error } = await supabase
    .from("forms")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  const formIds = data.map((f) => f.id);
  if (formIds.length === 0) return data.map((f) => ({ ...f, response_count: 0 }));

  const counts = await Promise.all(
    formIds.map((id) =>
      supabase
        .from("responses")
        .select("*", { count: "exact", head: true })
        .eq("form_id", id)
    )
  );

  return data.map((f, i) => ({
    ...f,
    response_count: counts[i].count ?? 0,
  }));
}

export async function getFormById(formId: string) {
  const { supabase } = await requireUser();

  const { data, error } = await supabase
    .from("forms")
    .select("*, form_fields(*), wa_templates(*)")
    .eq("id", formId)
    .single();

  if (error) throw new Error(error.message);

  const fields = (data.form_fields as { id: string; sort_order: number }[]).sort(
    (a, b) => a.sort_order - b.sort_order
  );
  const template = (data.wa_templates as { id: string; body: string }[])?.[0] ?? null;

  return { ...data, form_fields: fields, wa_template: template };
}

// ============ FIELDS ============

export async function addFormField(
  formId: string,
  field: { label: string; field_type: FieldType; is_required?: boolean; placeholder?: string; options?: string[] }
) {
  const parsed = formFieldSchema.safeParse(field);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  field = parsed.data as typeof field;

  const { supabase } = await requireUser();

  const { count } = await supabase
    .from("form_fields")
    .select("*", { count: "exact", head: true })
    .eq("form_id", formId);

  const { error } = await supabase.from("form_fields").insert({
    form_id: formId,
    label: field.label,
    field_type: field.field_type,
    is_required: field.is_required ?? false,
    placeholder: field.placeholder ?? "",
    options: field.options ?? null,
    sort_order: count ?? 0,
  });

  if (error) throw new Error(error.message);
  revalidatePath(`/dashboard/forms/${formId}`);
}

export async function updateFormField(
  fieldId: string,
  data: { label?: string; field_type?: FieldType; is_required?: boolean; placeholder?: string; options?: string[] | null }
) {
  const parsed = formFieldSchema.partial().safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  data = parsed.data as typeof data;

  const { supabase } = await requireUser();

  const { data: field } = await supabase
    .from("form_fields")
    .select("form_id")
    .eq("id", fieldId)
    .single();

  if (!field) throw new Error("Field not found");

  const { error } = await supabase
    .from("form_fields")
    .update(data)
    .eq("id", fieldId);

  if (error) throw new Error(error.message);
  revalidatePath(`/dashboard/forms/${field.form_id}`);
}

export async function deleteFormField(fieldId: string) {
  const { supabase } = await requireUser();

  const { data: field } = await supabase
    .from("form_fields")
    .select("form_id")
    .eq("id", fieldId)
    .single();

  if (!field) throw new Error("Field not found");

  const { error } = await supabase.from("form_fields").delete().eq("id", fieldId);
  if (error) throw new Error(error.message);
  revalidatePath(`/dashboard/forms/${field.form_id}`);
}

export async function reorderFields(formId: string, fieldIds: string[]) {
  const { supabase } = await requireUser();

  const updates = fieldIds.map((id, i) =>
    supabase.from("form_fields").update({ sort_order: i }).eq("id", id)
  );

  const results = await Promise.all(updates);
  const err = results.find((r) => r.error);
  if (err?.error) throw new Error(err.error.message);

  revalidatePath(`/dashboard/forms/${formId}`);
}

// ============ WA TEMPLATE ============

export async function saveTemplate(formId: string, body: string) {
  const { supabase } = await requireUser();

  const { error } = await supabase
    .from("wa_templates")
    .update({ body })
    .eq("form_id", formId);

  if (error) throw new Error(error.message);
  revalidatePath(`/dashboard/forms/${formId}`);
}

// ============ RESPONSES ============

export async function getResponses(formId: string) {
  const { supabase } = await requireUser();

  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .eq("form_id", formId)
    .order("submitted_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

// ============ PUBLIC (NO AUTH) ============

import { checkRateLimit } from "@/lib/rate-limit";
import { headers } from "next/headers";
import { createFormSchema, updateFormSchema, formFieldSchema, submitResponseSchema } from "@/lib/validators";

export async function getFormBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("forms")
    .select("*, form_fields(*), wa_templates(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) return null;

  const fields = (data.form_fields as { id: string; sort_order: number }[]).sort(
    (a, b) => a.sort_order - b.sort_order
  );
  const template = (data.wa_templates as { id: string; body: string }[])?.[0] ?? null;

  return { ...data, form_fields: fields, wa_template: template };
}

export async function submitResponse(
  formId: string,
  data: Record<string, string>,
  renderedMessage: string,
  formSlug: string
) {
  const parsed = submitResponseSchema.safeParse({ formId, data, renderedMessage, formSlug });
  if (!parsed.error) ({ formId, data, renderedMessage, formSlug } = parsed.data);

  const supabase = await createClient();

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "unknown";

  if (!checkRateLimit(ip, formId)) {
    throw new Error("Terlalu banyak request. Coba lagi nanti.");
  }

  const { error } = await supabase.from("responses").insert({
    form_id: formId,
    data,
    rendered_message: renderedMessage,
    ip_address: ip,
  });

  if (error) throw new Error(error.message);

  const { redirect } = await import("next/navigation");
  const params = new URLSearchParams({ msg: renderedMessage });
  redirect(`/f/${formSlug}/success?${params.toString()}`);
}
