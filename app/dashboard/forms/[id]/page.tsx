import { notFound } from "next/navigation";
import { getFormById } from "@/app/actions";
import { FormBuilder } from "@/components/form-builder/FormBuilder";

export default async function EditFormPage({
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

  return (
    <FormBuilder
      form={form}
      initialFields={form.form_fields}
      initialTemplate={form.wa_template}
    />
  );
}
