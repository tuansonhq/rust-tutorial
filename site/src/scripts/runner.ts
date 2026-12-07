// Ô sửa code + chạy trên Rust Playground + hiển thị kết quả. Dùng chung cho sân chơi và thử thách.
import { classify, cleanStderr, runOnPlayground, type Outcome } from '@/lib/playground';
import { parseRustcError } from '@/lib/rustc-error';
import { errorLinesHtml, esc } from './error-view';

export interface RunOutput {
  outcome: Outcome;
  stdout: string;
  /** stderr đã bỏ dòng của Cargo */
  stderr: string;
}

export async function runCode(code: string, signal?: AbortSignal): Promise<RunOutput> {
  const r = await runOnPlayground(code, false, signal);
  return { outcome: classify(r), stdout: r.stdout, stderr: cleanStderr(r.stderr) };
}

/**
 * Chia output thành các dòng để so: bỏ khoảng trắng cuối dòng, dòng trống ở cuối, và chuẩn hoá Unicode NFC.
 * NFC cần thiết vì bộ gõ tiếng Việt có thể tạo "ổ" dạng tổ hợp (ô + dấu hỏi rời): trông giống hệt nhưng khác byte.
 */
function outputLines(s: string): string[] {
  return s.normalize('NFC').split('\n').map((l) => l.trimEnd()).join('\n').trimEnd().split('\n');
}

/** Ký tự hiển thị được: dấu cách thành ␣ để thấy được */
const show = (s: string) => esc(s).replace(/ /g, '␣');

export interface OutputDiff {
  /** Số dòng đầu tiên bị khác (đếm từ 1) */
  line: number;
  html: string;
}

/** So output với đáp án, chỉ ra dòng và ký tự đầu tiên bị khác. Trả về null nếu khớp. */
export function diffOutput(got: string, want: string): OutputDiff | null {
  const g = outputLines(got);
  const w = outputLines(want);
  const n = Math.max(g.length, w.length);
  for (let i = 0; i < n; i++) {
    // So theo ký tự Unicode (không theo UTF-16) để chữ có dấu không bị cắt đôi
    const a = Array.from(w[i] ?? '');
    const b = Array.from(g[i] ?? '');
    if (a.join('') === b.join('')) continue;
    let k = 0;
    while (k < a.length && k < b.length && a[k] === b[k]) k++;
    const mark = (chars: string[]) =>
      `${esc(chars.slice(0, k).join(''))}<mark>${show(chars.slice(k).join('')) || '&nbsp;'}</mark>`;
    let why: string;
    if (i >= g.length) why = `Chương trình của bạn <b>thiếu dòng ${i + 1}</b>.`;
    else if (i >= w.length) why = `Chương trình của bạn <b>in thừa dòng ${i + 1}</b>.`;
    else if (k === b.length) why = `Cuối dòng còn <b>thiếu</b>: <code>${show(a.slice(k).join(''))}</code>`;
    else if (k === a.length) why = `Cuối dòng bị <b>thừa</b>: <code>${show(b.slice(k).join(''))}</code>`;
    else why = `Từ ký tự thứ ${k + 1}: cần <code>${show(a[k])}</code>, bạn in <code>${show(b[k])}</code>`;
    const html = `<div class="diff">
      <div class="diff__head">Khác nhau ở dòng ${i + 1}</div>
      <div class="diff__row"><span>Cần in</span><code>${i < w.length ? mark(a) : '<i>(không có dòng này)</i>'}</code></div>
      <div class="diff__row diff__row--got"><span>Bạn in</span><code>${i < g.length ? mark(b) : '<i>(không có dòng này)</i>'}</code></div>
      <p class="diff__why">${why}</p>
    </div>`;
    return { line: i + 1, html };
  }
  return null;
}

const TERM_BAR = (cmd: string) =>
  `<div class="term__bar"><span></span><span></span><span></span><em>${esc(cmd)}</em></div>`;

/** Khung terminal cho kết quả: lỗi compile hiện theo từng phần, còn lại là stdout (+ cảnh báo/panic). */
export function outputHtml(r: RunOutput): string {
  if (r.outcome === 'compile_fail') {
    return `<div class="term term--err run__term">${TERM_BAR('$ cargo run')}<div class="err__body">${errorLinesHtml(parseRustcError(r.stderr))}</div></div>`;
  }
  const out = r.stdout.replace(/\s+$/, '');
  const stdout = out
    ? `<pre class="term__out">${esc(out)}</pre>`
    : '<pre class="term__out run__empty">(chương trình không in gì)</pre>';
  const stderr = r.stderr
    ? `<pre class="run__stderr run__stderr--${r.outcome === 'ok' ? 'warn' : 'bad'}">${esc(r.stderr)}</pre>`
    : '';
  // Cảnh báo (warning) in ra lúc biên dịch, trước khi chương trình chạy
  const before = r.outcome === 'ok' ? stderr : '';
  const after = r.outcome === 'ok' ? '' : stderr;
  return `<div class="term run__term">${TERM_BAR('$ cargo run')}<div class="term__body">${before}${stdout}${after}</div></div>`;
}

export interface Editor {
  value: string;
  focus(): void;
  /** Tính lại chiều cao, gọi khi ô sửa vừa hiện ra (lúc ẩn thì không đo được) */
  refresh(): void;
}

const INDENT = '    ';

/** Chèn chữ tại con trỏ, giữ được Ctrl+Z (execCommand vẫn là cách duy nhất làm được việc này). */
function insert(ta: HTMLTextAreaElement, text: string): void {
  if (!document.execCommand('insertText', false, text)) {
    ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input'));
  }
}

/** Dựng ô sửa code (textarea + cột số dòng) vào `mount`. */
export function createEditor(mount: HTMLElement, opts: { label: string; onRun(): void }): Editor {
  mount.innerHTML = `<div class="ed"><pre class="ed__nums" aria-hidden="true"></pre><textarea class="ed__input" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${esc(opts.label)}"></textarea></div>`;
  const ta = mount.querySelector('textarea')!;
  const nums = mount.querySelector<HTMLElement>('.ed__nums')!;

  const refresh = () => {
    const n = ta.value.split('\n').length;
    nums.textContent = Array.from({ length: n }, (_, k) => k + 1).join('\n');
    ta.style.height = 'auto';
    // Cộng thêm chỗ cho thanh cuộn ngang (nếu có dòng dài) để không che dòng cuối
    ta.style.height = `${ta.scrollHeight + ta.offsetHeight - ta.clientHeight}px`;
  };
  ta.addEventListener('input', refresh);
  ta.addEventListener('scroll', () => (nums.scrollTop = ta.scrollTop));

  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      opts.onRun();
      return;
    }
    if (e.key === 'Escape') {
      ta.blur();
      return;
    }
    const { selectionStart: s, selectionEnd: end, value } = ta;
    const lineStart = value.lastIndexOf('\n', s - 1) + 1;
    if (e.key === 'Tab' && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (e.shiftKey) {
        // Bỏ tối đa 4 dấu cách đầu dòng hiện tại
        const lead = /^ {1,4}/.exec(value.slice(lineStart))?.[0].length ?? 0;
        if (lead) {
          ta.setSelectionRange(lineStart, lineStart + lead);
          insert(ta, '');
          ta.setSelectionRange(Math.max(lineStart, s - lead), Math.max(lineStart, end - lead));
        }
      } else {
        insert(ta, INDENT);
      }
    } else if (e.key === 'Enter' && !e.shiftKey && s === end) {
      // Giữ thụt lề của dòng trên; sau dấu { thì thụt thêm một bậc
      e.preventDefault();
      const indent = /^ */.exec(value.slice(lineStart))![0];
      const before = value.slice(0, s).trimEnd();
      if (before.endsWith('{') && value[s] === '}') {
        insert(ta, `\n${indent}${INDENT}\n${indent}`);
        const caret = s + 1 + indent.length + INDENT.length;
        ta.setSelectionRange(caret, caret);
      } else {
        insert(ta, `\n${indent}${before.endsWith('{') ? INDENT : ''}`);
      }
    }
  });

  return {
    get value() {
      return ta.value;
    },
    set value(v: string) {
      ta.value = v;
      ta.scrollTop = 0;
      refresh();
    },
    focus() {
      ta.focus({ preventScroll: true });
    },
    refresh,
  };
}
