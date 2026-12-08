import type { ErrorPart } from '@/lessons/types';

export interface ErrorLine {
  text: string;
  part: ErrorPart;
}

/** Chia thông báo lỗi rustc (đã bỏ dòng Cargo) thành từng dòng có nhãn phần. */
export function parseRustcError(stderr: string): ErrorLine[] {
  const out: ErrorLine[] = [];
  let section: 'main' | 'note' | 'help' = 'main';
  for (const text of stderr.split('\n')) {
    let part: ErrorPart;
    if (/^(error|warning)/.test(text) || /panicked at/.test(text)) {
      section = 'main';
      part = 'title';
    } else if (/^note:/.test(text) || /^\s*= note/.test(text)) {
      section = 'note';
      part = 'note';
    } else if (/^help:/.test(text) || /^\s*= help/.test(text)) {
      section = 'help';
      part = 'help';
    } else if (/^For more information/.test(text)) {
      section = 'main';
      part = 'more';
    } else if (section !== 'main') {
      part = section;
    } else if (/^\s*-->/.test(text)) {
      part = 'location';
    } else if (/^\s*\d*\s*\|.*[\^-]{1,}/.test(text) && !/^\s*\d+\s*\|/.test(text)) {
      part = 'caret';
    } else {
      part = 'code';
    }
    out.push({ text, part });
  }
  return out;
}
