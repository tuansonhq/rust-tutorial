// Cảnh "memory": bộ nhớ lúc chương trình chạy. Bên trái là stack: các khung hàm chồng lên nhau, mỗi khung
// chứa biến của nó (String là ba ô ptr, len, cap). Bên phải là heap và vùng chỉ đọc trong file chạy, mỗi khối
// là một dãy ô ký tự. Con trỏ vẽ bằng SVG từ ô ptr tới ô được trỏ, tính lại mỗi khi bố cục đổi.
import type { MemBlock, MemFrame, MemVar, Scene } from '@/lessons/types';
import { esc } from './error-view';
import { termHtml } from './io-scene';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type MemoryScene = Extract<Scene, { type: 'memory' }>;

const VAR_TAG: Record<NonNullable<MemVar['state']>, string> = {
  moved: 'đã move',
  gone: 'hết scope',
  new: '',
  changed: '',
};

const varId = (v: MemVar): string => v.id ?? v.name;

function fieldHtml(label: string, inner: string): string {
  return `<span class="mm__f"><small>${label}</small>${inner}</span>`;
}
// Ô len, cap, ptr xếp thành một hàng, ptr ở cuối: chấm nằm sát mép phải để mũi tên đi ra ngoài
// mà không cắt qua chữ

function varHtml(v: MemVar): string {
  const cls = ['mm__var'];
  if (v.state) cls.push(`is-${v.state}`);
  const tag = v.state && VAR_TAG[v.state] ? `<em class="mm__tag">${VAR_TAG[v.state]}</em>` : '';
  const head = `<div class="mm__name"><span class="io__kw">let</span> ${v.mut ? '<span class="io__kw">mut</span> ' : ''}<b>${esc(v.name)}</b>${
    v.type ? `<span class="io__type">: ${esc(v.type)}</span>` : ''
  }${tag}</div>`;
  let body = '';
  if (v.ptr) {
    const p = v.ptr;
    body = `<div class="mm__fields">${p.len !== undefined ? fieldHtml('len', `<code>${p.len}</code>`) : ''}${
      p.cap !== undefined ? fieldHtml('cap', `<code>${p.cap}</code>`) : ''
    }${fieldHtml('ptr', `<i class="mm__dot" data-from="${esc(varId(v))}"></i>`)}</div>`;
  } else {
    body = v.value !== undefined ? `<code class="mm__val">${esc(v.value)}</code>` : '<span class="io__none">(chưa có)</span>';
  }
  return `<div class="${cls.join(' ')}" data-var-id="${esc(varId(v))}">${head}${body}</div>`;
}

function frameHtml(f: MemFrame, top: boolean): string {
  const cls = ['mm__frame'];
  if (top && !f.done) cls.push('is-active');
  if (f.done) cls.push('is-done');
  const vars = f.vars.length ? f.vars.map(varHtml).join('') : '<p class="io__empty">không có biến</p>';
  return `<div class="${cls.join(' ')}"><div class="mm__fn"><code>${esc(f.fn)}</code>${f.done ? '<em>xong</em>' : ''}</div>${vars}</div>`;
}

/** Dải ô mà một slice phủ lên: biến trỏ vào khối, có len mà không có cap (ptr, len) */
interface SliceRange {
  name: string;
  from: number;
  to: number;
  faded: boolean;
}

function sliceRanges(sc: MemoryScene): Map<string, SliceRange[]> {
  const out = new Map<string, SliceRange[]>();
  for (const f of sc.stack) {
    for (const v of f.vars) {
      const p = v.ptr;
      if (!p || p.len === undefined || p.cap !== undefined || !p.len || v.state === 'moved') continue;
      const from = p.offset ?? 0;
      const list = out.get(p.to) ?? [];
      list.push({ name: v.name, from, to: from + p.len, faded: v.state === 'gone' || Boolean(f.done) });
      out.set(p.to, list);
    }
  }
  return out;
}

function blockHtml(b: MemBlock, ranges: SliceRange[] = []): string {
  const chars = [...b.text];
  const n = Math.max(chars.length, b.cap ?? 0);
  // Có slice trỏ vào: ô xếp theo lưới để dải phủ của mỗi slice (các hàng bên dưới) canh thẳng với ô.
  // Slice chồng lên nhau thì xuống hàng khác.
  const rows: SliceRange[][] = [];
  for (const r of ranges) {
    const row = rows.find((rs) => rs.every((o) => r.to <= o.from || r.from >= o.to));
    if (row) row.push(r);
    else rows.push([r]);
  }
  const covered = (i: number) => ranges.some((r) => !r.faded && r.from <= i && i < r.to);
  const cells = Array.from({ length: n }, (_, i) => {
    const c = chars[i];
    const cls = `mm__cell${c === undefined ? ' is-spare' : ''}${covered(i) ? ' is-sliced' : ''}`;
    const pos = ranges.length ? ` style="grid-column:${i + 1};grid-row:1"` : '';
    return `<span class="${cls}" data-i="${i}"${pos}><small>${i}</small>${c === undefined ? '' : esc(c)}</span>`;
  }).join('');
  const bars = rows
    .flatMap((rs, k) =>
      rs.map(
        (r) =>
          `<span class="mm__range${r.faded ? ' is-faded' : ''}" style="grid-column:${r.from + 1}/${r.to + 1};grid-row:${k + 2}"><b>${esc(r.name)}</b></span>`,
      ),
    )
    .join('');
  const tag = b.state === 'freed' ? '<em class="mm__tag">đã giải phóng</em>' : b.state === 'new' ? '<em class="mm__tag mm__tag--new">vừa cấp phát</em>' : '';
  return `<div class="mm__block${b.state ? ` is-${b.state}` : ''}" data-block="${esc(b.id)}"><div class="mm__cells${ranges.length ? ' has-ranges' : ''}">${cells}${bars}</div>${tag}</div>`;
}

function sceneHtml(sc: MemoryScene): string {
  const frames = sc.stack.map((f, i) => frameHtml(f, i === sc.stack.length - 1)).reverse().join('');
  const ranges = sliceRanges(sc);
  const block = (b: MemBlock) => blockHtml(b, ranges.get(b.id));
  const heap = sc.heap?.length ? sc.heap.map(block).join('') : '<p class="io__empty">trống</p>';
  const binary = sc.binary?.length
    ? `<div class="mm__region mm__region--bin"><div class="io__head">File chạy <span>chỉ đọc</span></div>${sc.binary.map(block).join('')}</div>`
    : '';
  return `
    ${sc.event ? `<div class="mm__event">${esc(sc.event)}</div>` : ''}
    <div class="mm__region mm__region--stack"><div class="io__head">Stack</div><div class="mm__frames">${frames}</div></div>
    <div class="mm__right">
      <div class="mm__region mm__region--heap"><div class="io__head">Heap</div>${heap}</div>
      ${binary}
    </div>`;
}

/** Mọi con trỏ của cảnh: id biến nguồn → đích và trạng thái */
function pointers(sc: MemoryScene): { from: string; to: string; offset: number; faded: boolean }[] {
  const freed = new Set([...(sc.heap ?? []), ...(sc.binary ?? [])].filter((b) => b.state === 'freed').map((b) => b.id));
  return sc.stack.flatMap((f) =>
    f.vars
      // Biến đã move không còn dùng con trỏ của nó nữa: không vẽ, cho đỡ rối
      .filter((v) => v.ptr && v.state !== 'moved')
      .map((v) => ({
        from: varId(v),
        to: v.ptr!.to,
        offset: v.ptr!.offset ?? 0,
        faded: v.state === 'moved' || v.state === 'gone' || freed.has(v.ptr!.to) || Boolean(f.done),
      })),
  );
}

export function memoryScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'mm';
  root.innerHTML = `
    <div class="mm__body" data-body></div>
    <svg class="mm__wires" aria-hidden="true">
      <defs><marker id="mm-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" /></marker></defs>
      <g data-wires></g>
    </svg>
    <div class="term io__term mm__term" hidden>
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <pre class="io__body" data-term></pre>
    </div>`;
  stage.append(root);
  const body = root.querySelector<HTMLElement>('[data-body]')!;
  const wires = root.querySelector<SVGGElement>('[data-wires]')!;
  const termBox = root.querySelector<HTMLElement>('.mm__term')!;
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  let current: MemoryScene | null = null;
  let last = { body: '', term: '' };

  function draw() {
    if (!current) return;
    const base = root.getBoundingClientRect();
    const paths = pointers(current)
      .map((p) => {
        const dot = body.querySelector<HTMLElement>(`[data-from="${CSS.escape(p.from)}"]`);
        if (!dot) return '';
        const a = dot.getBoundingClientRect();
        const x1 = a.left + a.width / 2 - base.left;
        const y1 = a.top + a.height / 2 - base.top;
        const cell = body.querySelector<HTMLElement>(`[data-block="${CSS.escape(p.to)}"] [data-i="${p.offset}"]`);
        let d: string;
        if (cell) {
          const b = cell.getBoundingClientRect();
          const right = b.left - base.left > x1 + 20;
          if (p.offset === 0 && right) {
            // Ô đầu tiên nằm bên phải: cắm vào mép trái của ô, như hình trong sách
            const x2 = b.left - base.left - 2;
            const y2 = b.top + b.height / 2 - base.top;
            const dx = Math.max(30, (x2 - x1) / 2);
            d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
          } else if (right) {
            // Slice trỏ vào giữa khối, heap bên phải: cắm vào đáy ô từ phía dưới,
            // để đường không cắt ngang các ô đứng trước nó
            const x2 = b.left + b.width / 2 - base.left;
            const y2 = b.bottom - base.top + 2;
            d = `M${x1},${y1} C${x1 + 60},${y1} ${x2},${Math.max(y2 + 60, y1 + 30)} ${x2},${y2}`;
          } else {
            // Ô ở giữa khối (slice) hoặc heap nằm phía dưới (màn hình hẹp): cắm vào ô từ phía trên.
            // Heap ở dưới thì vòng ra ngoài mép phải vùng stack trước, để không cắt qua ô len/cap.
            const x2 = b.left + b.width / 2 - base.left;
            const y2 = b.top - base.top - 2;
            const stackBox = body.querySelector<HTMLElement>('.mm__region--stack')!.getBoundingClientRect();
            const below = b.top > stackBox.bottom;
            const out = below ? stackBox.right - base.left + 18 : x1 + 60;
            d = `M${x1},${y1} C${out},${y1} ${below ? out : x2},${y2 - 60} ${x2},${y2}`;
          }
        } else {
          // Tới biến khác trên stack: vòng ra bên phải rồi quay về mép phải của biến đó
          const target = body.querySelector<HTMLElement>(`[data-var-id="${CSS.escape(p.to)}"]`);
          if (!target) return '';
          const b = target.getBoundingClientRect();
          // Cắm vào ngang tên biến (phần trên của hàng), tránh chấm ptr của chính biến đó ở góc dưới
          const x2 = b.right - base.left + 2;
          const y2 = b.top + Math.min(14, b.height / 2) - base.top;
          const bend = Math.max(x1, x2) + 46;
          d = `M${x1},${y1} C${bend},${y1} ${bend},${y2} ${x2},${y2}`;
        }
        return `<path d="${d}" class="mm__wire${p.faded ? ' is-faded' : ''}" marker-end="url(#mm-head)" />`;
      })
      .join('');
    wires.innerHTML = paths;
  }

  // Bố cục đổi (cỡ màn hình, chữ xuống dòng, chuyển động CSS) thì vẽ lại mũi tên
  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  root.addEventListener('transitionend', draw);

  return {
    update(scene: Scene) {
      if (scene.type !== 'memory') return;
      current = scene;
      const html = sceneHtml(scene);
      if (html !== last.body) {
        body.innerHTML = html;
        last.body = html;
      }
      termBox.hidden = !scene.output;
      const t = scene.output ? termHtml(scene, snippets) : '';
      if (t !== last.term) {
        const before = last.term ? last.term.split('\n').length : 0;
        term.innerHTML = t;
        term.querySelectorAll<HTMLElement>('.io__line').forEach((l, k) => l.classList.toggle('is-new', k >= before));
        last.term = t;
      }
      draw();
      requestAnimationFrame(draw);
    },
    destroy() {
      ro.disconnect();
      root.remove();
      current = null;
      last = { body: '', term: '' };
    },
  };
}
