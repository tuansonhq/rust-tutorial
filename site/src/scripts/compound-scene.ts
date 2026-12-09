// Cảnh "boxes": tuple / array là một dãy ô nằm liền nhau, mỗi ô có vị trí (.0 hay [0]).
// Ô đang được lấy ra sáng lên, biến nhận giá trị hiện ngay dưới ô đó, vị trí vượt quá độ dài hiện thành ô không tồn tại.
import type { Scene } from '@/lessons/types';
import { md } from '@/lib/text';
import { esc } from './error-view';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type BoxesScene = Extract<Scene, { type: 'boxes' }>;

function idx(sc: BoxesScene, i: number): string {
  return sc.kind === 'tuple' ? `.${i}` : `[${i}]`;
}

function frame(sc: BoxesScene): string {
  const [open, close] = sc.kind === 'tuple' ? ['(', ')'] : ['[', ']'];
  const slots = sc.items
    .map(
      (it, i) => `<div class="bx__slot" data-i="${i}">
        <small class="bx__idx">${idx(sc, i)}</small>
        <code class="bx__val">${esc(it.value)}</code>
        ${it.type ? `<small class="bx__ty">${esc(it.type)}</small>` : ''}
        <div class="bx__bind" data-bind></div>
      </div>`,
    )
    .join('');
  // Ô nằm ngoài array: chèn "…" nếu cách xa ô cuối
  const out =
    sc.outside !== undefined
      ? `${sc.outside > sc.items.length ? '<div class="bx__gap">…</div>' : ''}<div class="bx__slot bx__slot--ghost"><small class="bx__idx">${idx(sc, sc.outside)}</small><code class="bx__val">?</code><small class="bx__ty">không có</small></div>`
      : '';
  const empty = sc.items.length === 0 ? '<div class="bx__empty">không có ô nào</div>' : '';
  return `
    <div class="bx__head"><code><span class="bx__kw">let</span> <b>${esc(sc.name)}</b>${sc.ty ? `<span class="bx__type">: ${esc(sc.ty)}</span>` : ''}</code></div>
    <div class="bx__body">
      <span class="bx__br">${open}</span>
      <div class="bx__slots bx__slots--${sc.kind}">${slots}${empty}</div>
      <span class="bx__br">${close}</span>
      ${out}
    </div>
    <div class="bx__access" data-access></div>
    <pre class="bx__out" data-out></pre>
    <div class="bx__outcome" data-outcome></div>`;
}

export function boxesScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'bx';
  stage.append(root);
  let built = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'boxes') return;
      // Khung dựng lại khi đổi dữ liệu; giữa các bước của cùng dữ liệu chỉ đổi class để có chuyển động
      const key = JSON.stringify([scene.kind, scene.name, scene.ty, scene.items, scene.outside]);
      if (key !== built) {
        built = key;
        root.innerHTML = frame(scene);
      }
      const pick = new Set(scene.pick ?? []);
      root.classList.toggle('has-pick', pick.size > 0 || Boolean(scene.binds?.length));
      root.querySelectorAll<HTMLElement>('.bx__slot[data-i]').forEach((s) => {
        const i = Number(s.dataset.i);
        const binds = (scene.binds ?? []).filter((b) => b.from === i);
        s.classList.toggle('is-pick', pick.has(i) || binds.length > 0);
        const html = binds.map((b) => `<i aria-hidden="true">↓</i><code>${esc(b.name)}</code>`).join('');
        const slot = s.querySelector<HTMLElement>('[data-bind]')!;
        if (slot.innerHTML !== html) slot.innerHTML = html;
      });
      const access = root.querySelector<HTMLElement>('[data-access]')!;
      const a = scene.access ? `<code>${esc(scene.access)}</code>` : '';
      if (access.innerHTML !== a) access.innerHTML = a;
      const out = root.querySelector<HTMLElement>('[data-out]')!;
      const text = scene.output ? (snippets[scene.output]?.stdout ?? '').replace(/\s+$/, '') : '';
      if (out.textContent !== text) out.textContent = text;
      const oc = root.querySelector<HTMLElement>('[data-outcome]')!;
      const html = scene.outcome ? md(scene.outcome.text) : '';
      oc.className = `bx__outcome${scene.outcome ? ` is-${scene.outcome.kind}` : ''}`;
      if (oc.innerHTML !== html) oc.innerHTML = html;
    },
    destroy() {
      root.remove();
    },
  };
}
