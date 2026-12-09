// Cảnh "comments": bên trái là code bạn viết, comment được tô màu; bên phải là thứ compiler thấy:
// comment đã bị bỏ đi, chỉ còn code.
import type { Scene } from '@/lessons/types';
import { esc } from './error-view';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

/** Tách code thành từng đoạn: comment (`//` tới hết dòng, `/* … */`) hoặc code. Snippet bài học không có `//` trong chuỗi. */
function split(code: string): { text: string; comment: boolean }[] {
  const parts: { text: string; comment: boolean }[] = [];
  const re = /\/\/[^\n]*|\/\*[\s\S]*?(\*\/|$)/g;
  let last = 0;
  for (const m of code.matchAll(re)) {
    if (m.index! > last) parts.push({ text: code.slice(last, m.index), comment: false });
    parts.push({ text: m[0], comment: true });
    last = m.index! + m[0].length;
  }
  if (last < code.length) parts.push({ text: code.slice(last), comment: false });
  return parts;
}

function panes(code: string): string {
  const parts = split(code.replace(/\n$/, ''));
  const mine = parts.map((p) => (p.comment ? `<mark class="cm__c">${esc(p.text)}</mark>` : esc(p.text))).join('');
  // Phần compiler thấy: comment thay bằng khoảng trống cùng số dòng, để hai bên thẳng hàng
  const seen = parts
    .map((p) => (p.comment ? `<span class="cm__gone">${esc(p.text.replace(/[^\n]/g, ' '))}</span>` : esc(p.text)))
    .join('');
  return `
    <div class="cm__pane"><div class="cm__head">Bạn viết</div><pre class="cm__code">${mine}</pre></div>
    <div class="cm__arrow" aria-hidden="true">→</div>
    <div class="cm__pane cm__pane--seen"><div class="cm__head">Compiler thấy</div><pre class="cm__code">${seen}</pre></div>`;
}

export function commentsScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'cm';
  stage.append(root);
  let last = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'comments') return;
      const sn = snippets[scene.snippet];
      const out = scene.run ? sn.stdout.replace(/\s+$/, '') : '';
      const html = `<div class="cm__row">${panes(sn.code)}</div>${
        scene.run ? `<pre class="cm__out">${out ? esc(out) : '<span class="io__idle">(không in gì)</span>'}</pre>` : ''
      }`;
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
