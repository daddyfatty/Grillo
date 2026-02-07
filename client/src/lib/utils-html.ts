const textArea = typeof document !== "undefined" ? document.createElement("textarea") : null;

export function decodeHtml(html: string): string {
  if (!textArea) return html;
  textArea.innerHTML = html;
  return textArea.value;
}
