// Cảnh "loop": vòng lặp đang chạy. Bên trái là vòng lặp (đầu vòng, vòng thứ mấy, điều kiện hoặc
// phần tử của vòng này, việc vừa xảy ra: quay lại đầu, break, continue, thoát); bên phải là biến;
// bên dưới là terminal với stdout thật của snippet.
import type { Scene } from '@/lessons/types';
import { esc } from './error-view';
import { termHtml, varHtml } from './io-scene';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type LoopScene = Extract<Scene, { type: 'loop' }>;

const EVENT_ICON: Record<NonNullable<LoopScene['event']>['kind'], string> = {
  again: '↻',
  continue: '↷',
  break: '⏹',
  exit: '⏏',
};

/** Đầu vòng lặp: từ khoá tô màu, phần còn lại giữ nguyên */
function headHtml(head: string): string {
  return esc(head).replace(/^('[a-z_]+:\s*)?(loop|while|for)\b/, (_m, label: string | undefined, kw: string) =>
    `${label ? `<span class="lp__label">${label}</span>` : ''}<span class="lp__kw">${kw}</span>`,
  );
}

function roundHtml(round: number | undefined): string {
  if (!round) return '<span class="lp__round is-idle">chưa vào</span>';
  return `<span class="lp__round" data-round="${round}">↻ vòng ${round}</span>`;
}

function itemsHtml(sc: LoopScene): string {
  if (!sc.items) return '';
  return `<div class="lp__items">${sc.items
    .map((it, i) => {
      const st = i < sc.round - 1 ? 'is-done' : i === sc.round - 1 ? 'is-now' : 'is-wait';
      return `<code class="lp__item ${st}">${esc(it)}</code>`;
    })
    .join('')}</div>`;
}

function innerHtml(sc: LoopScene): string {
  const check = sc.check
    ? `<div class="lp__check"><code>${esc(sc.check.text)}</code><b class="${sc.check.value ? 'is-true' : 'is-false'}">${sc.check.value}</b></div>`
    : '';
  const ev = sc.event
    ? `<div class="lp__event lp__event--${sc.event.kind}"><span aria-hidden="true">${EVENT_ICON[sc.event.kind]}</span>${esc(sc.event.label)}</div>`
    : '';
  const stopped = sc.event && (sc.event.kind === 'break' || sc.event.kind === 'exit');
  return `<div class="lp__box${stopped ? ' is-stopped' : ''}">
      <div class="lp__head"><code>${headHtml(sc.head)}</code>${roundHtml(sc.round)}</div>
      ${itemsHtml(sc)}${check}${ev}
    </div>`;
}

function loopHtml(sc: LoopScene): string {
  if (!sc.outer) return innerHtml(sc);
  return `<div class="lp__box lp__box--outer">
      <div class="lp__head"><code>${headHtml(sc.outer.head)}</code>${roundHtml(sc.outer.round)}</div>
      ${innerHtml(sc)}
    </div>`;
}

export function loopScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'lp';
  root.innerHTML = `
    <div class="lp__loop" data-loop></div>
    <div class="io__mem lp__mem"><div class="io__head">Bộ nhớ</div><div class="io__vars" data-vars></div></div>
    <div class="term io__term lp__term">
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <pre class="io__body" data-term></pre>
    </div>`;
  stage.append(root);
  const loop = root.querySelector<HTMLElement>('[data-loop]')!;
  const vars = root.querySelector<HTMLElement>('[data-vars]')!;
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  let last = { loop: '', vars: '', term: '' };
  return {
    update(scene: Scene) {
      if (scene.type !== 'loop') return;
      const l = loopHtml(scene);
      if (l !== last.loop) {
        loop.innerHTML = l;
        last.loop = l;
      }
      const v = scene.vars?.length ? scene.vars.map(varHtml).join('') : '<p class="io__empty">Chưa có biến nào</p>';
      if (v !== last.vars) {
        vars.innerHTML = v;
        last.vars = v;
      }
      root.classList.toggle('no-vars', !scene.vars?.length);
      const t = termHtml(scene, snippets);
      if (t !== last.term) {
        // Dòng đã có từ trước thì không chạy hiệu ứng hiện ra nữa
        const before = last.term ? last.term.split('\n').length : 0;
        term.innerHTML = t;
        term.querySelectorAll<HTMLElement>('.io__line').forEach((line, k) => line.classList.toggle('is-new', k >= before));
        term.scrollTop = term.scrollHeight;
        last.term = t;
      }
    },
    destroy() {
      root.remove();
      last = { loop: '', vars: '', term: '' };
    },
  };
}
