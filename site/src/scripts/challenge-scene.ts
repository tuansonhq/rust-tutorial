// Cảnh "Thử thách": sân khấu thành ô sửa code có mục tiêu, chấm bằng cách chạy thật trên Rust Playground.
import type { Scene } from '@/lessons/types';
import { md } from '@/lib/text';
import type { SnippetData } from './player';
import { createEditor, diffOutput, outputHtml, runCode, type Editor } from './runner';
import type { SceneHandle } from './scenes';

export interface ChallengeContext {
  isPassed(key: string): boolean;
  onPass(key: string): void;
}

/** Sau bấy nhiêu lần chạy chưa đúng thì cho xem lời giải */
const ATTEMPTS_BEFORE_SOLUTION = 2;

/** Bản nháp và số gợi ý đã mở, giữ lại khi chuyển qua lại giữa các bước */
const drafts = new Map<string, string>();
const hintsShown = new Map<string, number>();

export function challengeScene(stage: HTMLElement, snippets: Record<string, SnippetData>, ctx: ChallengeContext): SceneHandle {
  const root = document.createElement('div');
  root.className = 'ch';
  root.innerHTML = `
    <div class="ch__brief">
      <div class="ch__goal"><span class="ch__label">Mục tiêu</span><p data-goal></p></div>
      <div class="ch__want"><span class="ch__label">Cần in ra đúng</span><pre data-want></pre></div>
    </div>
    <div class="ch__box">
      <div class="ch__bar"><span class="ch__file">main.rs</span><span class="ch__keys"><kbd>Ctrl</kbd>+<kbd>Enter</kbd> để chạy</span></div>
      <div data-editor></div>
      <div class="ch__tools">
        <button type="button" class="btn btn--run" data-run><span aria-hidden="true">▶</span> Chạy</button>
        <button type="button" class="btn" data-reset>↺ Làm lại</button>
        <button type="button" class="btn btn--hint" data-hint></button>
        <button type="button" class="btn btn--ghost" data-solution hidden>Xem lời giải</button>
      </div>
    </div>
    <ol class="ch__hints" data-hints aria-live="polite"></ol>
    <div class="ch__status" data-status role="status"></div>
    <div class="ch__result" data-result></div>`;
  stage.append(root);

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const status = $('[data-status]');
  const result = $('[data-result]');
  const runBtn = $<HTMLButtonElement>('[data-run]');
  const solutionBtn = $('[data-solution]');
  const hintBtn = $<HTMLButtonElement>('[data-hint]');
  const hintList = $('[data-hints]');
  let key = '';
  let solutionKey = '';
  let hints: string[] = [];
  let attempts = 0;

  /** Hiện `n` gợi ý đầu; cập nhật nút Gợi ý và nút Xem lời giải */
  function renderHints(n: number, animateLast = false) {
    hintsShown.set(key, n);
    hintList.innerHTML = hints
      .slice(0, n)
      .map(
        (h, i) =>
          `<li class="ch__hint${animateLast && i === n - 1 ? ' is-new' : ''}"><span class="ch__hint-n">Gợi ý ${i + 1}</span><span>${md(h)}</span></li>`,
      )
      .join('');
    const left = hints.length - n;
    hintBtn.hidden = hints.length === 0;
    hintBtn.disabled = left === 0;
    hintBtn.innerHTML =
      left === 0
        ? 'Đã xem hết gợi ý'
        : `<span aria-hidden="true">💡</span> ${n === 0 ? 'Gợi ý' : 'Gợi ý tiếp'} <small>${n}/${hints.length}</small>`;
    updateSolution();
  }

  // Lời giải chỉ hiện khi đã thử vài lần hoặc đã xem hết gợi ý: tự nghĩ trước, xem đáp án sau
  function updateSolution() {
    solutionBtn.hidden = attempts < ATTEMPTS_BEFORE_SOLUTION && (hintsShown.get(key) ?? 0) < hints.length;
  }

  /** Câu nhắc thêm vào thông báo khi chạy chưa đúng */
  const nudge = () => ((hintsShown.get(key) ?? 0) < hints.length ? ' Bí thì bấm <b>💡 Gợi ý</b>.' : '');
  let pending: AbortController | null = null;
  const editor: Editor = createEditor($('[data-editor]'), { label: 'Code Rust của thử thách', onRun: run });

  function setStatus(kind: 'ok' | 'bad' | 'warn' | 'busy' | '', html: string) {
    status.dataset.kind = kind;
    status.innerHTML = html;
  }

  async function run() {
    pending?.abort();
    const ctrl = (pending = new AbortController());
    drafts.set(key, editor.value);
    runBtn.disabled = true;
    setStatus('busy', 'Đang biên dịch và chạy trên Rust Playground…');
    try {
      const r = await runCode(editor.value, ctrl.signal);
      if (ctrl.signal.aborted) return;
      const diff = r.outcome === 'ok' ? diffOutput(r.stdout, snippets[solutionKey].stdout) : null;
      result.innerHTML = (diff?.html ?? '') + outputHtml(r);
      if (r.outcome === 'ok' && !diff) {
        setStatus('ok', '<b>✓ Chính xác!</b> Chương trình chạy và in đúng. Bấm <b>Tiếp</b> để đi tiếp.');
        ctx.onPass(key);
        return;
      }
      attempts++;
      if (r.outcome === 'compile_fail') {
        setStatus('bad', `<b>✗ Chưa biên dịch được.</b> Đọc lỗi bên dưới, sửa <b>lỗi đầu tiên</b> trước rồi chạy lại.${nudge()}`);
      } else if (diff) {
        setStatus('warn', `<b>Chạy được rồi</b>, nhưng output chưa khớp ở <b>dòng ${diff.line}</b>. Chỗ khác được tô màu bên dưới.${nudge()}`);
      } else {
        setStatus('bad', `<b>✗ Chương trình dừng giữa chừng.</b> Xem thông báo bên dưới.${nudge()}`);
      }
      updateSolution();
    } catch {
      if (ctrl.signal.aborted) return;
      setStatus('bad', 'Không gọi được Rust Playground. Kiểm tra kết nối mạng rồi bấm <b>Chạy</b> lại.');
    } finally {
      if (pending === ctrl) {
        pending = null;
        runBtn.disabled = false;
      }
    }
  }

  function load(code: string) {
    editor.value = code;
    result.innerHTML = '';
  }

  runBtn.addEventListener('click', run);
  hintBtn.addEventListener('click', () => renderHints(Math.min(hints.length, (hintsShown.get(key) ?? 0) + 1), true));
  $('[data-reset]').addEventListener('click', () => {
    drafts.delete(key);
    load(snippets[key].code);
    setStatus('', '');
    editor.focus();
  });
  solutionBtn.addEventListener('click', () => {
    load(snippets[solutionKey].code);
    setStatus('warn', 'Đây là một lời giải. Đọc hiểu từng dòng, rồi bấm <b>Chạy</b> để kiểm tra.');
    editor.focus();
  });

  return {
    update(scene: Scene) {
      if (scene.type !== 'challenge' || scene.starter === key) return;
      pending?.abort();
      key = scene.starter;
      solutionKey = scene.solution;
      attempts = 0;
      hints = scene.hints;
      renderHints(hintsShown.get(key) ?? 0);
      $('[data-goal]').innerHTML = md(scene.goal);
      $('[data-want]').textContent = snippets[solutionKey].stdout.replace(/\s+$/, '');
      load(drafts.get(key) ?? snippets[key].code);
      if (ctx.isPassed(key)) setStatus('ok', '<b>✓ Bạn đã làm đúng thử thách này.</b> Có thể thử cách khác, hoặc bấm <b>Tiếp</b>.');
      else setStatus('', '');
    },
    destroy() {
      pending?.abort();
      if (key) drafts.set(key, editor.value);
      root.remove();
    },
  };
}
