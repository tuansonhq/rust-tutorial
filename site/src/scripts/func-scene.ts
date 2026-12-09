// Cảnh "calls": ngăn xếp lời gọi hàm. Mỗi hàm đang chạy là một khung chứa biến riêng của nó;
// gọi hàm thì khung mới chồng lên trên, trả về thì khung đó biến mất và giá trị rơi xuống khung gọi.
// Cảnh "expr": tách đoạn code thành statement (không cho ra giá trị) và expression (cho ra giá trị).
import type { Scene } from '@/lessons/types';
import { md } from '@/lib/text';
import { esc } from './error-view';
import { varHtml } from './io-scene';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type CallsScene = Extract<Scene, { type: 'calls' }>;
type ExprScene = Extract<Scene, { type: 'expr' }>;

function termHtml(sc: CallsScene, snippets: Record<string, SnippetData>): string {
  if (!sc.output) return '<span class="io__idle">(chưa in gì)</span>';
  const all = (snippets[sc.output]?.stdout ?? '').replace(/\n$/, '').split('\n');
  const lines = all.slice(0, sc.upto ?? all.length);
  if (!lines.length) return '<span class="io__idle">(chưa in gì)</span>';
  return lines.map((t, k) => `<span class="io__line io__out" style="--k:${k}">${esc(t) || ' '}</span>`).join('\n');
}

function stackHtml(sc: CallsScene): string {
  const top = sc.frames.length - 1;
  return sc.frames
    .map((f, i) => {
      const cls = ['cl__frame'];
      if (i === top && !f.done) cls.push('is-active');
      if (f.done) cls.push('is-done');
      const vars = f.vars?.length
        ? f.vars.map(varHtml).join('')
        : '<p class="io__empty">không có biến</p>';
      // Mũi tên nằm ngay dưới khung trên cùng: nối nó với khung gọi
      const flow =
        i === top && sc.flow && top > 0
          ? `<div class="cl__flow cl__flow--${sc.flow.kind}"><span aria-hidden="true">${sc.flow.kind === 'call' ? '↑' : '↓'}</span><code>${esc(sc.flow.label)}</code><small>${sc.flow.kind === 'call' ? 'gọi' : 'trả về'}</small></div>`
          : '';
      return `<div class="${cls.join(' ')}"><div class="cl__fn"><code>${esc(f.fn)}</code>${f.done ? '<em>xong</em>' : ''}</div><div class="cl__vars">${vars}</div></div>${flow}`;
    })
    .reverse()
    .join('');
}

export function callsScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'cl';
  root.innerHTML = `
    <div class="term io__term">
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <pre class="io__body" data-term></pre>
    </div>
    <div class="cl__stack"><div class="io__head">Ngăn xếp lời gọi</div><div class="cl__frames" data-stack></div></div>`;
  stage.append(root);
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  const stack = root.querySelector<HTMLElement>('[data-stack]')!;
  let last = { term: '', stack: '' };
  return {
    update(scene: Scene) {
      if (scene.type !== 'calls') return;
      const t = termHtml(scene, snippets);
      if (t !== last.term) {
        const before = last.term ? last.term.split('\n').length : 0;
        term.innerHTML = t;
        term.querySelectorAll<HTMLElement>('.io__line').forEach((l, k) => l.classList.toggle('is-new', k >= before));
        last.term = t;
      }
      const s = stackHtml(scene);
      if (s !== last.stack) {
        stack.innerHTML = s;
        last.stack = s;
      }
    },
    destroy() {
      root.remove();
      last = { term: '', stack: '' };
    },
  };
}

function exprHtml(sc: ExprScene): string {
  const marks = sc.marks
    .map(
      (m, i) => `<li class="ex__mark ex__mark--${m.kind}" style="--k:${i}">
        <span class="ex__kind">${m.kind === 'stmt' ? 'Statement' : 'Expression'}</span>
        <code class="ex__code">${esc(m.text)}</code>
        ${m.kind === 'expr' ? `<span class="ex__value"><i aria-hidden="true">→</i><code>${esc(m.value ?? '')}</code></span>` : '<span class="ex__value ex__value--none">không cho ra giá trị</span>'}
        ${m.note ? `<small class="ex__note">${md(m.note)}</small>` : ''}
      </li>`,
    )
    .join('');
  return `<pre class="ex__src"><code>${esc(sc.code)}</code></pre><ol class="ex__marks">${marks}</ol>`;
}

export function exprScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'ex';
  stage.append(root);
  let last = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'expr') return;
      const html = exprHtml(scene);
      if (html !== last) {
        root.innerHTML = html;
        last = html;
      }
    },
    destroy() {
      root.remove();
    },
  };
}
