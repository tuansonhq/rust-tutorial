// Gọi Rust Playground (play.rust-lang.org). Dùng chung cho build (Node) và trình duyệt.

export type Outcome = 'ok' | 'compile_fail' | 'panics' | 'error';

export interface RunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  exitDetail?: string;
}

export const PLAYGROUND_URL = 'https://play.rust-lang.org/execute';
export const EDITION = '2024';

/**
 * Bài học luôn là chương trình hoàn chỉnh nên mặc định chạy như binary, kể cả khi người học gõ sai `fn Main`
 * (phải ra lỗi E0601 như `cargo run`, chứ không âm thầm biên dịch thành thư viện).
 * Chỉ code test không có hàm main mới chạy như thư viện.
 */
export function crateTypeFor(code: string, tests: boolean): 'bin' | 'lib' {
  return tests && !/\bfn\s+main\s*\(/.test(code) ? 'lib' : 'bin';
}

export async function runOnPlayground(code: string, tests = false, signal?: AbortSignal): Promise<RunResult> {
  const res = await fetch(PLAYGROUND_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      channel: 'stable',
      mode: 'debug',
      edition: EDITION,
      crateType: crateTypeFor(code, tests),
      tests,
      code,
      backtrace: false,
    }),
    signal,
  });
  if (!res.ok) throw new Error(`Rust Playground trả về HTTP ${res.status}`);
  const j = await res.json();
  return { success: Boolean(j.success), stdout: j.stdout ?? '', stderr: j.stderr ?? '', exitDetail: j.exitDetail };
}

const CARGO_NOISE = /^\s*(Compiling|Finished|Running|Blocking|Downloading|Downloaded|Updating|Locking|Adding|Doc-tests) /;

/** Bỏ các dòng của Cargo (Compiling…, Finished…) chỉ giữ thông báo của compiler/chương trình. */
export function cleanStderr(stderr: string): string {
  return stderr
    .split('\n')
    .filter(
      (l) =>
        !CARGO_NOISE.test(l) &&
        !/^warning: `playground` \((bin|lib)/.test(l) &&
        !/^error: could not compile `playground`/.test(l) &&
        !/^error: test failed, to rerun pass/.test(l),
    )
    .join('\n')
    .replace(/^\n+|\s+$/g, '');
}

export function errorCodes(stderr: string): string[] {
  return [...new Set([...stderr.matchAll(/error\[(E\d{4})\]/g)].map((m) => m[1]))];
}

export function classify(r: RunResult): Outcome {
  if (r.success) return 'ok';
  if (/error(\[E\d{4}\])?:/.test(r.stderr) && /could not compile/.test(r.stderr)) return 'compile_fail';
  if (/panicked at/.test(r.stderr)) return 'panics';
  return 'error';
}

export const OUTCOME_LABEL: Record<Outcome, string> = {
  ok: 'Chạy được',
  compile_fail: 'Không compile',
  panics: 'Panic',
  error: 'Lỗi khi chạy',
};

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Tô màu từng dòng thông báo của rustc, gắn link tới giải thích mã lỗi. */
function formatCompilerOutput(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      let html = esc(line).replace(
        /error\[(E\d{4})\]/g,
        'error[<a href="https://doc.rust-lang.org/error_codes/$1.html" target="_blank" rel="noopener">$1</a>]',
      );
      let cls = '';
      if (/^error/.test(line)) cls = 'ln-error';
      else if (/^warning/.test(line)) cls = 'ln-warning';
      else if (/^(help|\s*= help)/.test(line)) cls = 'ln-help';
      else if (/^(note|\s*= note)/.test(line)) cls = 'ln-note';
      else if (/panicked at/.test(line)) cls = 'ln-error';
      return cls ? `<span class="${cls}">${html}</span>` : html;
    })
    .join('\n');
}

/** HTML của khung kết quả, dùng cho cả kết quả dựng sẵn lúc build và kết quả chạy trực tiếp. */
export function renderOutputHtml(r: RunResult): string {
  const err = cleanStderr(r.stderr);
  const out = r.stdout.replace(/\s+$/, '');
  const parts: string[] = [];
  if (out) parts.push(`<pre class="out-stdout">${esc(out)}</pre>`);
  if (err) parts.push(`<pre class="out-stderr">${formatCompilerOutput(err)}</pre>`);
  if (!parts.length) parts.push('<pre class="out-empty">(Chương trình chạy xong, không in gì)</pre>');
  return parts.join('');
}
