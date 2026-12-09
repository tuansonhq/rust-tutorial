// Trình chiếu từng bước: điều khiển thẻ bước, dải bước, thẻ code và sân khấu.
import type { LessonPart, Scene, Step } from '@/lessons/types';
import type { ErrorLine } from '@/lib/rustc-error';
import { saveProgress, readProgress } from './progress';
import { createScene, type SceneHandle } from './scenes';

/** Code dài: cuộn trong thân thẻ code (không cuộn trang hay cột) để dòng được làm sáng hiện ra. */
function revealLine(line: HTMLElement): void {
  const box = line.closest('pre');
  if (!box || box.scrollHeight <= box.clientHeight) return;
  const b = box.getBoundingClientRect();
  const r = line.getBoundingClientRect();
  if (r.top >= b.top && r.bottom <= b.bottom) return;
  box.scrollBy({ top: r.top - b.top - box.clientHeight / 4, behavior: 'smooth' });
}

export interface SnippetData {
  /** Mã nguồn (đã bỏ dòng // @expect), dùng cho ô sửa code */
  code: string;
  stdout: string;
  errorLines: ErrorLine[];
  expect: string;
}

interface Payload {
  slug: string;
  steps: (Pick<Step, 'title' | 'code' | 'scene'> & { part: LessonPart })[];
  /** Số bước của phần bài học: học hết phần này là "xong bài" */
  learnCount: number;
  snippets: Record<string, SnippetData>;
}

export function startPlayer(): void {
  const data: Payload = JSON.parse(document.getElementById('lesson-data')!.textContent!);
  const total = data.steps.length;
  const stage = document.querySelector<HTMLElement>('[data-stage]')!;
  const stepEls = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const dots = [...document.querySelectorAll<HTMLElement>('[data-goto]')];
  const codeEls = new Map([...document.querySelectorAll<HTMLElement>('[data-code]')].map((el) => [el.dataset.code!, el]));
  const countEl = document.querySelector('[data-step-count]')!;
  const codeCard = document.querySelector<HTMLElement>('[data-codecard]');
  const codeFile = document.querySelector<HTMLElement>('[data-code-file]');
  const sandboxBtn = document.querySelector<HTMLElement>('[data-sandbox-open]');

  let current = -1;
  let scene: SceneHandle | null = null;
  let sceneType: Scene['type'] | null = null;

  // Bước thử thách / bài tập khoá nút Tiếp cho tới khi làm đúng, câu trắc nghiệm khoá tới khi trả lời
  // (người học luôn có thể bấm "Bỏ qua")
  const passed = new Set(readProgress()[data.slug]?.passed ?? []);
  const answers = new Map<string, number>();
  const skipped = new Set<number>();
  const isLocked = (i: number) => {
    const sc = data.steps[i]?.scene;
    if (!sc || skipped.has(i)) return false;
    if (sc.type === 'challenge') return !passed.has(sc.starter);
    if (sc.type === 'quiz') return !answers.has(sc.id);
    return false;
  };
  const ctx = {
    isPassed: (k: string) => passed.has(k),
    onPass(k: string) {
      passed.add(k);
      saveProgress(data.slug, { passed: [k] });
      updateGate();
    },
    answerOf: (id: string) => answers.get(id),
    onAnswer(id: string, choice: number) {
      answers.set(id, choice);
      updateGate();
    },
    /** Số câu đúng / số câu đã trả lời trong phần trắc nghiệm */
    quizScore() {
      let right = 0;
      for (const st of data.steps) {
        const sc = st.scene;
        if (sc.type !== 'quiz' || !answers.has(sc.id)) continue;
        if (sc.options[answers.get(sc.id)!]?.correct) right++;
      }
      return { right, answered: answers.size };
    },
  };

  function updateGate() {
    const article = stepEls[current];
    const gate = article.querySelector<HTMLElement>('[data-gate]');
    if (!gate) return;
    const locked = isLocked(current);
    gate.dataset.state = locked ? 'locked' : 'open';
    for (const b of article.querySelectorAll<HTMLElement>('.step__nav [data-next]')) {
      b.classList.toggle('is-locked', locked);
      b.setAttribute('aria-disabled', String(locked));
    }
  }

  function next() {
    if (isLocked(current)) {
      const gate = stepEls[current].querySelector<HTMLElement>('[data-gate]');
      gate?.classList.remove('is-flash');
      void gate?.offsetWidth;
      gate?.classList.add('is-flash');
      return;
    }
    show(current + 1);
  }

  function show(i: number) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === current) return;
    const forward = i > current;
    current = i;
    const step = data.steps[i];

    stepEls.forEach((el, k) => (el.hidden = k !== i));
    countEl.textContent = `Bước ${i + 1} / ${total}`;
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === i);
      d.classList.toggle('is-done', k < i);
      d.setAttribute('aria-current', k === i ? 'step' : 'false');
    });
    dots[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });

    // Thẻ code: đổi snippet, làm sáng dòng; bước không có code thì ẩn cả thẻ
    if (codeCard) codeCard.hidden = !step.code;
    for (const [key, el] of codeEls) {
      const on = key === step.code?.snippet;
      el.hidden = !on;
      if (!on) continue;
      if (codeFile) codeFile.textContent = el.dataset.file ?? '';
      // Chỉ code Rust mới chạy thử được trong sân chơi
      // Không cho thử sửa file không phải Rust, hay chương trình cần gõ phím (Playground không nhập được)
      if (sandboxBtn) sandboxBtn.hidden = el.dataset.runnable !== 'true';
      const lines = el.querySelectorAll('.line');
      const hl = new Set(step.code?.lines ?? []);
      lines.forEach((ln, k) => {
        ln.classList.toggle('is-hl', hl.has(k + 1));
        ln.classList.toggle('is-dim', hl.size > 0 && !hl.has(k + 1));
      });
      const first = el.querySelector<HTMLElement>('.line.is-hl');
      if (first) requestAnimationFrame(() => revealLine(first));
    }

    // Sân khấu: giữ cảnh cũ nếu cùng loại để chuyển động mượt
    if (sceneType !== step.scene.type || !scene) {
      scene?.destroy();
      scene = createScene(stage, step.scene, data.snippets, ctx);
      sceneType = step.scene.type;
    } else {
      scene.update(step.scene, forward);
    }

    updateGate();
    history.replaceState(null, '', `#buoc-${i + 1}`);
    saveProgress(data.slug, { step: i, done: i >= data.learnCount - 1 });
  }

  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-next],[data-prev],[data-goto],[data-skip],[data-jump]');
    if (!t) return;
    if (t.hasAttribute('data-jump')) show(Number(t.dataset.jump));
    else if (t.hasAttribute('data-skip')) {
      skipped.add(current);
      show(current + 1);
    } else if (t.hasAttribute('data-next')) next();
    else if (t.hasAttribute('data-prev')) show(current - 1);
    else show(Number(t.dataset.goto));
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;
    if (document.documentElement.classList.contains('sandbox-open')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      show(current - 1);
    }
  });

  // Sửa #buoc-N trên thanh địa chỉ (hoặc bấm link tới bước khác) thì nhảy tới bước đó
  window.addEventListener('hashchange', () => {
    const m = /^#buoc-(\d+)$/.exec(location.hash);
    if (m) show(Number(m[1]) - 1);
  });

  // Bắt đầu từ #buoc-N trên URL, hoặc bước đang học dở
  const fromHash = /^#buoc-(\d+)$/.exec(location.hash);
  const saved = readProgress()[data.slug];
  // Học tới bước cuối rồi thì mở lại từ đầu; chưa tới thì học tiếp chỗ dở (kể cả đang ở phần luyện tập)
  show(fromHash ? Number(fromHash[1]) - 1 : saved && saved.step < total - 1 ? saved.step : 0);
}
