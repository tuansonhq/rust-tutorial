// Sân chơi: khung trượt để sửa và chạy thử snippet đang xem. Bài học bên dưới giữ nguyên.
import type { SnippetData } from './player';
import { createEditor, outputHtml, runCode } from './runner';

const OPEN_CLASS = 'sandbox-open';

export function startSandbox(snippets: Record<string, SnippetData>): void {
  const found = document.querySelector<HTMLElement>('[data-sandbox]');
  if (!found) return;
  const root: HTMLElement = found;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const fileEl = $('[data-sandbox-file]');
  const status = $('[data-sandbox-status]');
  const result = $('[data-sandbox-result]');
  const runBtn = $<HTMLButtonElement>('[data-sandbox-run]');
  const emptyHtml = result.innerHTML;
  const drafts = new Map<string, string>();
  const editor = createEditor($('[data-sandbox-editor]'), { label: 'Code Rust trong sân chơi', onRun: run });
  let key = '';
  let returnFocus: HTMLElement | null = null;
  let pending: AbortController | null = null;

  function setStatus(kind: string, text: string) {
    status.dataset.kind = kind;
    status.textContent = text;
  }

  async function run() {
    pending?.abort();
    const ctrl = (pending = new AbortController());
    runBtn.disabled = true;
    setStatus('busy', 'Đang biên dịch và chạy…');
    try {
      const r = await runCode(editor.value, ctrl.signal);
      if (ctrl.signal.aborted) return;
      result.innerHTML = outputHtml(r);
      const label = { ok: 'Chạy được', compile_fail: 'Không biên dịch được', panics: 'Panic', error: 'Lỗi khi chạy' };
      setStatus(r.outcome === 'ok' ? 'ok' : 'bad', label[r.outcome]);
    } catch {
      if (ctrl.signal.aborted) return;
      setStatus('bad', 'Không gọi được Rust Playground, thử lại sau');
    } finally {
      if (pending === ctrl) {
        pending = null;
        runBtn.disabled = false;
      }
    }
  }

  function open() {
    // Mở đúng snippet đang hiện trên thẻ code
    const shown = document.querySelector<HTMLElement>('[data-code]:not([hidden])');
    const next = shown?.dataset.code;
    if (!next || !snippets[next]) return;
    if (next !== key) {
      if (key) drafts.set(key, editor.value);
      key = next;
      editor.value = drafts.get(key) ?? snippets[key].code;
      result.innerHTML = emptyHtml;
      setStatus('', '');
    }
    fileEl.textContent = shown.dataset.file ?? 'main.rs';
    returnFocus = document.activeElement as HTMLElement | null;
    root.hidden = false;
    document.documentElement.classList.add(OPEN_CLASS);
    editor.refresh();
    editor.focus();
  }

  function close() {
    if (root.hidden) return;
    drafts.set(key, editor.value);
    root.hidden = true;
    document.documentElement.classList.remove(OPEN_CLASS);
    returnFocus?.focus();
  }

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-sandbox-open]')) open();
    else if (t.closest('[data-sandbox-close]')) close();
  });
  runBtn.addEventListener('click', run);
  $('[data-sandbox-reset]').addEventListener('click', () => {
    editor.value = snippets[key].code;
    drafts.delete(key);
    result.innerHTML = emptyHtml;
    setStatus('', '');
    editor.focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !root.hidden) close();
  });
}
