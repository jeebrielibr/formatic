import { renderWaTemplate } from "@/lib/wa-template";

export function TemplatePreview({
  template,
  fieldLabels,
}: {
  template: string;
  fieldLabels: string[];
}) {
  if (!template) {
    return (
      <div className="rounded-lg border bg-surface p-4 text-sm text-muted-foreground">
        Belum ada template.
      </div>
    );
  }

  const previewData: Record<string, string> = {};
  for (const label of fieldLabels) {
    previewData[label] = `[${label}]`;
  }

  const rendered = renderWaTemplate(template, fieldLabels, previewData);

  return (
    <div className="rounded-lg border bg-surface-container-high/50 p-4">
      <div className="ml-auto max-w-sm rounded-lg bg-success-bg p-3 shadow-sm">
        <p className="whitespace-pre-wrap text-sm">{rendered}</p>
        <p className="mt-1 text-right text-[10px] text-muted-foreground">12:00</p>
      </div>
    </div>
  );
}
