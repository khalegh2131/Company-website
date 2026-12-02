function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(value: string) {
  return escapeHtml(value)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

/** Minimal markdown: headings, paragraphs, bullet lists and bold. Output is escaped. */
export function renderMarkdown(source: string) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const html: string[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("## ")) {
      html.push(`<h2>${inline(trimmed.slice(3).trim())}</h2>`);
      continue;
    }
    if (trimmed.startsWith("# ")) {
      html.push(`<h2>${inline(trimmed.slice(2).trim())}</h2>`);
      continue;
    }
    if (/^[-*]\s/m.test(trimmed) && trimmed.split("\n").every((line) => /^[-*]\s/.test(line.trim()))) {
      const items = trimmed
        .split("\n")
        .map((line) => `<li>${inline(line.trim().replace(/^[-*]\s+/, ""))}</li>`)
        .join("");
      html.push(`<ul>${items}</ul>`);
      continue;
    }
    html.push(`<p>${inline(trimmed).replace(/\n/g, "<br />")}</p>`);
  }

  return html.join("\n");
}
