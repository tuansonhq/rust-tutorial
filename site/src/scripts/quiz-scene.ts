// Cảnh "Trắc nghiệm": câu hỏi + các đáp án; chọn xong hiện giải thích cho từng đáp án.
import type { Scene } from '@/lessons/types';
import { md } from '@/lib/text';
import type { SceneHandle } from './scenes';

export interface QuizContext {
  answerOf(id: string): number | undefined;
  onAnswer(id: string, choice: number): void;
  quizScore(): { right: number; answered: number };
}

const KEYS = 'ABCDE';

export function quizScene(stage: HTMLElement, ctx: QuizContext): SceneHandle {
  const root = document.createElement('div');
  root.className = 'qz';
  stage.append(root);
  let id = '';
  let current: Extract<Scene, { type: 'quiz' }> | null = null;

  function render() {
    if (!current) return;
    const sc = current;
    const chosen = ctx.answerOf(sc.id);
    const answered = chosen !== undefined;
    const rightIdx = sc.options.findIndex((o) => o.correct);
    const opts = sc.options
      .map((o, k) => {
        const cls = ['qz__opt'];
        if (answered) {
          if (k === rightIdx) cls.push('is-right');
          else if (k === chosen) cls.push('is-wrong');
          else cls.push('is-other');
        }
        // Sau khi chọn: giải thích đáp án đã chọn và đáp án đúng; các đáp án khác thu gọn
        const why =
          answered && (k === chosen || k === rightIdx) ? `<span class="qz__why">${md(o.why)}</span>` : '';
        const mark = answered ? (k === rightIdx ? '✓' : k === chosen ? '✗' : KEYS[k]) : KEYS[k];
        return `<li><button type="button" class="${cls.join(' ')}" data-opt="${k}" ${answered ? 'disabled' : ''}>
          <span class="qz__key">${mark}</span><span class="qz__text"><span>${md(o.text)}</span>${why}</span></button></li>`;
      })
      .join('');
    let verdict = '';
    if (answered) {
      const ok = chosen === rightIdx;
      verdict = `<div class="qz__verdict" data-kind="${ok ? 'ok' : 'bad'}">${ok ? '<b>✓ Chính xác!</b>' : '<b>✗ Chưa đúng.</b> Đọc giải thích của đáp án đúng bên trên.'}</div>`;
      const { right, answered: n } = ctx.quizScore();
      if (sc.index === sc.total && n === sc.total) {
        const msg =
          right === sc.total ? 'Xuất sắc, bạn nắm chắc bài này!' : right >= sc.total / 2 ? 'Khá tốt! Xem lại các câu sai nhé.' : 'Nên xem lại phần bài học rồi thử lại.';
        verdict += `<div class="qz__score"><b>${right} / ${sc.total}</b> câu đúng. ${msg}</div>`;
      }
    }
    root.innerHTML = `
      <div class="qz__q"><span class="ch__label">Câu ${sc.index} / ${sc.total}</span><p>${md(sc.question)}</p></div>
      <ol class="qz__opts">${opts}</ol>
      ${verdict}
      ${answered ? '' : `<p class="qz__hint">Bấm vào đáp án, hoặc nhấn phím ${KEYS.slice(0, sc.options.length).split('').join(' / ')}</p>`}`;
  }

  function choose(k: number) {
    if (!current || ctx.answerOf(current.id) !== undefined) return;
    if (k < 0 || k >= current.options.length) return;
    ctx.onAnswer(current.id, k);
    render();
  }

  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-opt]');
    if (b) choose(Number(b.dataset.opt));
  });
  const onKey = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;
    if (document.documentElement.classList.contains('sandbox-open')) return;
    const k = KEYS.indexOf(e.key.toUpperCase());
    if (k >= 0 && e.key.length === 1) choose(k);
  };
  document.addEventListener('keydown', onKey);

  return {
    update(scene: Scene) {
      if (scene.type !== 'quiz') return;
      if (scene.id !== id) {
        root.classList.remove('is-swap');
        void root.offsetWidth;
        root.classList.add('is-swap');
      }
      id = scene.id;
      current = scene;
      render();
    },
    destroy() {
      document.removeEventListener('keydown', onKey);
      root.remove();
    },
  };
}
