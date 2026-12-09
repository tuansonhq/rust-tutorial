// Lúc build: chạy & kiểm tra snippet, tô màu code, dựng dữ liệu JSON cho trình chiếu.
import { codeToHtml } from 'shiki';
import { playSteps } from '@/lessons/play';
import type { LessonDef } from '@/lessons/types';
import { classify, cleanStderr, errorCodes, type Outcome } from './playground';
import { parseRustcError, type ErrorLine } from './rustc-error';
import { getCachedRun } from './snippet-cache';
import { parseSnippet } from './snippet';

export interface BuiltSnippet {
  file: string;
  lang: 'rust' | 'toml';
  code: string;
  codeHtml: string;
  expect: Outcome;
  /** Chạy thử được trên Playground (nút "Thử sửa", thử thách): code Rust không đọc bàn phím */
  runnable: boolean;
  stdout: string;
  stderr: string;
  errorLines: ErrorLine[];
}

export async function buildSnippets(lesson: LessonDef): Promise<Record<string, BuiltSnippet>> {
  const out: Record<string, BuiltSnippet> = {};
  for (const [key, { file, src, lang = 'rust' }] of Object.entries(lesson.snippets)) {
    // File không phải Rust (Cargo.toml...) chỉ để xem: không chạy, không kiểm tra
    if (lang !== 'rust') {
      out[key] = {
        file,
        lang,
        code: src,
        codeHtml: await codeToHtml(src.replace(/\n$/, ''), {
          lang,
          themes: { light: 'github-light', dark: 'github-dark' },
          defaultColor: false,
        }),
        expect: 'ok',
        runnable: false,
        stdout: '',
        stderr: '',
        errorLines: [],
      };
      continue;
    }
    const snip = parseSnippet(src);
    const result = await getCachedRun(snip);
    if (result) {
      const got = classify(result);
      const codeOk = !snip.errorCode || errorCodes(result.stderr).includes(snip.errorCode);
      if (got !== snip.expect || !codeOk) {
        const want = snip.expect + (snip.errorCode ? ` ${snip.errorCode}` : '');
        const msg = `[snippet] ${lesson.slug} · ${key} (${file}): mong đợi "${want}" nhưng Playground trả về "${got}"\n${cleanStderr(result.stderr)}`;
        if (process.env.SNIPPET_STRICT === '0') console.warn(msg);
        else throw new Error(msg);
      }
    }
    const stderr = result ? cleanStderr(result.stderr) : '';
    out[key] = {
      file,
      lang,
      code: snip.code,
      codeHtml: await codeToHtml(snip.code.replace(/\n$/, ''), {
        lang: 'rust',
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
      }),
      expect: snip.expect,
      runnable: !snip.stdin,
      // Snippet @stdin chỉ được biên dịch, stdout lúc đó là của cargo test, không phải của chương trình
      stdout: snip.stdin ? '' : (result?.stdout ?? ''),
      stderr,
      errorLines: stderr ? parseRustcError(stderr) : [],
    };
  }
  // Mọi snippet được bước nào đó tham chiếu phải tồn tại
  for (const [i, step] of playSteps(lesson).steps.entries()) {
    const sc = step.scene;
    const refs = [
      step.code?.snippet,
      'snippet' in sc ? sc.snippet : undefined,
      'output' in sc ? sc.output : undefined,
      'rejectedBy' in sc ? sc.rejectedBy : undefined,
      sc.type === 'challenge' ? sc.starter : undefined,
      sc.type === 'challenge' ? sc.solution : undefined,
    ];
    const where = `[lesson] ${lesson.slug} bước ${i + 1} (${step.part})`;
    if (sc.type === 'quiz') {
      const right = sc.options.filter((o) => o.correct).length;
      if (right !== 1) throw new Error(`${where}: câu trắc nghiệm phải có đúng 1 đáp án đúng (đang có ${right})`);
      if (sc.options.length < 2 || sc.options.length > 5) throw new Error(`${where}: câu trắc nghiệm cần 2–5 đáp án`);
    }
    if (step.part === 'exercise' && sc.type !== 'challenge')
      throw new Error(`${where}: bài tập phải dùng cảnh 'challenge' để chấm được`);
    for (const r of refs) if (r && !out[r]) throw new Error(`${where}: không có snippet "${r}"`);
    // Đáp án của thử thách là stdout thật của lời giải, nên lời giải phải chạy được
    // và code ban đầu không được tình cờ đã đúng sẵn.
    if (sc.type === 'challenge') {
      const sol = out[sc.solution];
      const start = out[sc.starter];
      if (sol.expect !== 'ok') throw new Error(`${where}: lời giải "${sc.solution}" phải là @expect ok`);
      if (!sol.runnable || !start.runnable)
        throw new Error(`${where}: thử thách chạy thật trên Playground nên không dùng snippet đọc bàn phím (@stdin)`);
      if (sc.hints.length === 0) throw new Error(`${where}: thử thách cần ít nhất một gợi ý`);
      if (start.expect === 'ok' && start.stdout.trimEnd() === sol.stdout.trimEnd())
        throw new Error(`${where}: code ban đầu "${sc.starter}" đã in đúng đáp án, thử thách không còn gì để làm`);
    }
  }
  return out;
}
