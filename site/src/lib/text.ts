export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Markdown tối giản cho lời dẫn: `code`, **đậm**, *nghiêng*, và **`code đậm`**. */
export function md(s: string): string {
  return s
    .split(/(\*\*`[^`]+`\*\*|`[^`]+`)/g)
    .map((part) =>
      /^\*\*`.+`\*\*$/.test(part)
        ? `<strong><code>${esc(part.slice(3, -3))}</code></strong>`
        : part.length > 1 && part.startsWith('`') && part.endsWith('`')
          ? `<code>${esc(part.slice(1, -1))}</code>`
          : esc(part)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>'),
    )
    .join('');
}
