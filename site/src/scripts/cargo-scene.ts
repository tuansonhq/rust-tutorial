// Cảnh "cargo": cây thư mục project bên trái, terminal chạy lệnh cargo bên phải.
// Output trong terminal là output thật (chạy cargo trên máy rồi chép vào lesson.ts).
import type { Scene, TermEntry } from '@/lessons/types';
import { esc } from './error-view';
import type { SceneHandle } from './scenes';

type CargoScene = Extract<Scene, { type: 'cargo' }>;

const ICON_DIR =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.6l2 2h8.4A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>';
const ICON_FILE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5" class="cg__fold"/></svg>';

/** Tô màu output kiểu Cargo: động từ trạng thái màu xanh, error đỏ, note/help xanh dương */
function outLine(line: string): string {
  const verb = /^(\s+)(Creating|Compiling|Finished|Running|Checking)(\s.*)$/.exec(line);
  if (verb) return `${verb[1]}<b class="cg__verb">${verb[2]}</b>${esc(verb[3])}`;
  if (/^error/.test(line)) return `<span class="cg__err">${esc(line)}</span>`;
  if (/^Caused by/.test(line)) return `<span class="cg__err">${esc(line)}</span>`;
  if (/^(note|help)/.test(line)) return `<span class="cg__note">${esc(line)}</span>`;
  return esc(line);
}

function termHtml(entries: TermEntry[]): string {
  return entries
    .map((e, k) => {
      const last = k === entries.length - 1;
      const lines = (e.out ?? '').replace(/\n+$/, '');
      const out = lines
        ? lines
            .split('\n')
            .map((l, n) => `<span class="cg__line" style="animation-delay:${last ? 250 + n * 90 : 0}ms">${outLine(l) || ' '}</span>`)
            .join('\n')
        : '';
      return `<div class="cg__entry${last ? ' is-last' : ''}"><div class="cg__prompt"><span class="cg__cwd">${esc(e.cwd)}</span> <span class="cg__dollar">$</span> <b>${esc(e.cmd)}</b></div>${out ? `<pre class="cg__out">${out}</pre>` : ''}</div>`;
    })
    .join('');
}

function treeHtml(sc: CargoScene): string {
  if (!sc.tree.length) return '<p class="cg__empty">Chưa có project nào</p>';
  const added = new Set(sc.added ?? []);
  const focus = sc.focus ?? [];
  return sc.tree
    .map((p) => {
      const isDir = p.endsWith('/');
      const parts = p.replace(/\/$/, '').split('/');
      const name = parts[parts.length - 1] + (isDir ? '/' : '');
      // Thư mục cha của mục đang nói tới thì không làm mờ
      const on = focus.includes(p);
      const ancestor = focus.some((f) => f !== p && f.startsWith(p));
      const cls = ['cg__node', isDir ? 'is-dir' : 'is-file'];
      if (added.has(p)) cls.push('is-new');
      if (on) cls.push('is-focus');
      else if (focus.length && !ancestor) cls.push('is-dim');
      return `<div class="${cls.join(' ')}" style="--depth:${parts.length - 1}">${isDir ? ICON_DIR : ICON_FILE}<span>${esc(name)}</span>${added.has(p) ? '<em>mới</em>' : ''}</div>`;
    })
    .join('');
}

export function cargoScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'cg';
  root.innerHTML = `
    <div class="cg__tree"><div class="cg__head">Thư mục</div><div class="cg__nodes" data-tree></div></div>
    <div class="term cg__term">
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <div class="cg__body" data-term></div>
    </div>`;
  stage.append(root);
  const tree = root.querySelector<HTMLElement>('[data-tree]')!;
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  let lastTree = '';
  let lastTerm = '';

  return {
    update(scene: Scene) {
      if (scene.type !== 'cargo') return;
      const t = treeHtml(scene);
      if (t !== lastTree) {
        lastTree = t;
        tree.innerHTML = t;
      }
      const key = JSON.stringify(scene.term);
      if (key !== lastTerm) {
        lastTerm = key;
        term.innerHTML = termHtml(scene.term);
        // Lệnh mới nhất luôn ở cuối, cuộn xuống cho thấy
        term.scrollTop = term.scrollHeight;
      }
    },
    destroy() {
      root.remove();
    },
  };
}
