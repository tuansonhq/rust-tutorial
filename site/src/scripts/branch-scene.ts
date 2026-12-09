// Cảnh "branch": chuỗi if / else if / else. Các điều kiện được xét lần lượt từ trên xuống,
// nhánh đầu tiên có điều kiện true được chạy, các nhánh sau không được xét nữa.
import type { BranchArm, Scene } from '@/lessons/types';
import { esc } from './error-view';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type BranchScene = Extract<Scene, { type: 'branch' }>;

/** Trạng thái một nhánh: chờ, điều kiện false, được chạy, hay không được xét vì đã có nhánh chạy phía trên */
function armState(sc: BranchScene, i: number): string {
  if (i < sc.checked) return i === sc.taken ? 'is-match' : 'is-miss';
  return sc.taken !== undefined && sc.taken < sc.checked ? 'is-skip' : 'is-wait';
}

const MARK: Record<string, string> = { 'is-match': '✓ chạy', 'is-miss': '✗ bỏ qua', 'is-skip': 'không xét', 'is-wait': '' };

function keyword(arms: BranchArm[], i: number): string {
  if (i === 0) return 'if';
  return arms[i].cond === undefined ? 'else' : 'else if';
}

export function branchScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'mt br';
  stage.append(root);
  let built = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'branch') return;
      // Khung dựng lại khi đổi ví dụ; giữa các bước của cùng ví dụ chỉ đổi class để có chuyển động
      const key = JSON.stringify([scene.given, scene.bind?.name, scene.arms]);
      if (key !== built) {
        built = key;
        root.innerHTML = `
          ${scene.given ? `<div class="mt__given">${esc(scene.given)}</div>` : ''}
          ${scene.bind ? `<div class="mt__head"><code class="mt__kw">let</code> <code>${esc(scene.bind.name)}</code> <span class="mt__eq">=</span> <code class="mt__value" data-bind></code></div>` : ''}
          <ol class="mt__arms">${scene.arms
            .map(
              (a, i) =>
                `<li class="mt__arm" data-arm="${i}"><code class="mt__pat"><span class="mt__kw">${keyword(scene.arms, i)}</span>${
                  a.cond === undefined ? '' : ` ${esc(a.cond)}`
                } <span class="br__val"></span></code><code class="mt__code">{ ${esc(a.body)} }</code><span class="mt__mark"></span></li>`,
            )
            .join('')}</ol>
          <div class="mt__out" data-out></div>`;
      }
      root.querySelectorAll<HTMLElement>('[data-arm]').forEach((li, i) => {
        const st = armState(scene, i);
        li.className = `mt__arm ${st}${i === scene.checked - 1 ? ' is-current' : ''}`;
        li.querySelector('.mt__mark')!.textContent = MARK[st];
        // Nhánh có điều kiện, đã xét: hiện điều kiện ra true hay false
        const val = li.querySelector<HTMLElement>('.br__val')!;
        const shown = scene.arms[i].cond !== undefined && i < scene.checked;
        val.textContent = shown ? String(i === scene.taken) : '';
        val.hidden = !shown;
      });
      const bind = root.querySelector<HTMLElement>('[data-bind]');
      if (bind) {
        bind.textContent = scene.bind?.value ?? '?';
        bind.classList.toggle('is-unknown', scene.bind?.value === undefined);
      }
      const out = root.querySelector<HTMLElement>('[data-out]')!;
      const text = scene.output ? snippets[scene.output].stdout.replace(/\s+$/, '') : '';
      const html = scene.output ? `<span>In ra</span><code>${text ? esc(text) : '(không in gì)'}</code>` : '';
      if (out.innerHTML !== html) out.innerHTML = html;
    },
    destroy() {
      root.remove();
    },
  };
}
