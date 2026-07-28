function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function renderWaTemplate(
  template: string,
  fieldLabels: string[],
  data: Record<string, string>
): string {
  let result = template;
  for (const label of fieldLabels) {
    const placeholder = `{{${label}}}`;
    const value = data[label] ?? "";
    const regex = new RegExp(escapeRegex(placeholder), "gi");
    result = result.replace(regex, value);
  }
  return result.trim();
}

export function generateWaLink(phone: string, message: string): string {
  const clean = phone.replace(/[^\d+]/g, "").replace(/^\+/, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${clean}?text=${encoded}`;
}
