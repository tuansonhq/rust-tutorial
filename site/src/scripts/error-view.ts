// Hiển thị thông báo lỗi rustc theo từng phần, dùng chung cho cảnh "error" và kết quả chạy code.
import type { ErrorPart } from '@/lessons/types';
import type { ErrorLine } from '@/lib/rustc-error';

export const PART_LABEL: Partial<Record<ErrorPart, string>> = {
  title: 'Chuyện gì',
  location: 'Ở đâu',
  caret: 'Chỗ sai',
  note: 'Thông tin thêm',
  help: 'Gợi ý sửa',
  more: 'Tra cứu',
};

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Mỗi dòng một hàng; nhãn chỉ đặt ở dòng đầu của mỗi phần ("Chỗ sai" ở dòng có dấu ^, không ở dòng code). */
export function errorLinesHtml(lines: ErrorLine[]): string {
  const seen = new Set<ErrorPart>();
  return lines
    .map(({ text, part }) => {
      let label = '';
      if (PART_LABEL[part] && !seen.has(part)) {
        seen.add(part);
        label = `<span class="err__tag">${PART_LABEL[part]}</span>`;
      }
      const html = esc(text).replace(/error\[(E\d{4})\]/, 'error[<mark>$1</mark>]');
      return `<div class="err__line err__line--${part}" data-part="${part}"><span class="err__gutter">${label}</span><code>${html || ' '}</code></div>`;
    })
    .join('');
}
