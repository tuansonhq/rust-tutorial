// Cảnh "io": chương trình đang chạy. Terminal bên trái (kể cả chữ người dùng gõ),
// bộ nhớ (các biến) bên phải, lời gọi đang chạy và Result nó trả về ở giữa.
// Cảnh "scope": thư viện chuẩn std, phần prelude tự có sẵn, `use` đưa thêm tên vào chương trình.
import type { IoLine, IoVar, Scene } from '@/lessons/types';
import { esc } from './error-view';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type IoScene = Extract<Scene, { type: 'io' }>;
type ScopeScene = Extract<Scene, { type: 'scope' }>;

/** Giá trị kiểu Rust; ký tự thoát như \n được tô riêng để thấy rõ */
function valueHtml(v: string): string {
  return esc(v).replace(/\\[nrt]/g, '<b class="io__esc">$&</b>');
}

export function varHtml(v: IoVar): string {
  const head = `<span class="io__kw">${v.kind ?? 'let'}</span> ${v.mut ? '<span class="io__kw">mut</span> ' : ''}<b>${esc(v.name)}</b>${v.type ? `<span class="io__type">: ${esc(v.type)}</span>` : ''}`;
  const val =
    v.value === null
      ? '<span class="io__none">(chưa có)</span>'
      : `<code class="io__val">${valueHtml(v.value)}</code>`;
  const cls = ['io__var'];
  if (v.changed) cls.push('is-changed');
  if (v.value === null) cls.push('is-none');
  if (v.shadowed) cls.push('is-shadowed');
  if (v.gone) cls.push('is-gone');
  const bytes = v.bytes
    ? `<span class="io__bytes" title="${v.bytes} byte">${'<i></i>'.repeat(v.bytes)}<small>${v.bytes} byte</small></span>`
    : '';
  const tag = v.gone ? '<em class="io__tag">hết scope</em>' : v.shadowed ? '<em class="io__tag">bị che</em>' : '';
  const depth = v.depth ? ` style="--depth:${v.depth}"` : '';
  if (v.depth) cls.push('is-inner');
  return `<div class="${cls.join(' ')}"${depth} data-var="${esc(v.name)}"><div class="io__decl">${head}${tag}</div>${val}${bytes}</div>`;
}

type TermSource = Pick<IoScene, 'term' | 'output' | 'upto' | 'panic'>;

function termLines(sc: TermSource, snippets: Record<string, SnippetData>): IoLine[] {
  const lines = [...(sc.term ?? [])];
  if (sc.output) {
    const out = (snippets[sc.output]?.stdout ?? '').replace(/\n$/, '').split('\n');
    lines.push(...out.slice(0, sc.upto ?? out.length).map((text) => ({ text })));
    if (sc.panic) lines.push(...(snippets[sc.output]?.errorLines ?? []).map((l) => ({ text: l.text, err: true as const })));
  }
  return lines;
}

/** Nội dung terminal: dòng viết tay rồi tới stdout thật của snippet (và stderr nếu panic) */
export function termHtml(sc: TermSource, snippets: Record<string, SnippetData>): string {
  const lines = termLines(sc, snippets);
  if (!lines.length) return '<span class="io__idle">(chưa in gì)</span>';
  return lines
    .map((l, k) => {
      const cls = l.input || l.key ? 'io__in' : l.err ? 'io__err' : 'io__out';
      return `<span class="io__line ${cls}" style="--k:${k}">${esc(l.text) || ' '}${l.input ? '<i class="io__enter">↵</i>' : ''}</span>`;
    })
    .join('\n');
}

function resultHtml(sc: IoScene): string {
  const r = sc.result;
  if (!r) return '';
  return `<div class="io__result ${r.ok ? 'is-ok' : 'is-err'}">
    <span class="io__chip">${esc(r.value)}</span>
    <span class="io__then">${esc(r.via ?? '.expect(…)')} →</span>
    <span class="io__chip io__chip--then">${esc(r.then)}</span>
  </div>`;
}

export function ioScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'io';
  root.innerHTML = `
    <div class="term io__term">
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <pre class="io__body" data-term></pre>
    </div>
    <div class="io__mid" data-mid></div>
    <div class="io__mem"><div class="io__head">Bộ nhớ</div><div class="io__vars" data-vars></div></div>`;
  stage.append(root);
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  const mid = root.querySelector<HTMLElement>('[data-mid]')!;
  const vars = root.querySelector<HTMLElement>('[data-vars]')!;
  let last = { term: '', mid: '', vars: '' };

  return {
    update(scene: Scene) {
      if (scene.type !== 'io') return;
      const t = termHtml(scene, snippets);
      // Chỉ thay phần đổi để chuyển động không lặp lại ở phần đứng yên
      if (t !== last.term) {
        // Dòng đã có từ trước thì không chạy hiệu ứng hiện ra nữa
        const before = last.term ? last.term.split('\n').length : 0;
        term.innerHTML = t;
        term.querySelectorAll<HTMLElement>('.io__line').forEach((l, k) => l.classList.toggle('is-new', k >= before));
        term.scrollTop = term.scrollHeight;
        last.term = t;
      }
      const m = scene.call
        ? `<div class="io__call${scene.flow ? ` io__call--${scene.flow}` : ''}"><code>${esc(scene.call)}</code><span class="io__arrow" aria-hidden="true"></span></div>${resultHtml(scene)}`
        : '';
      if (m !== last.mid) {
        mid.innerHTML = m;
        last.mid = m;
      }
      root.classList.toggle('has-call', Boolean(scene.call));
      const v = scene.vars?.length
        ? scene.vars.map(varHtml).join('')
        : '<p class="io__empty">Chưa có biến nào</p>';
      if (v !== last.vars) {
        vars.innerHTML = v;
        last.vars = v;
      }
    },
    destroy() {
      root.remove();
      last = { term: '', mid: '', vars: '' };
    },
  };
}

function chips(names: string[], cls: string, on: Set<string>): string {
  return names.map((n) => `<code class="sc__chip ${cls}${on.has(n) ? ' is-on' : ''}">${esc(n)}</code>`).join('');
}

function scopeHtml(sc: ScopeScene): string {
  const used = new Set(sc.used);
  const prog = [
    ...sc.prelude.map((n) => `<code class="sc__chip sc__chip--pre">${esc(n)}</code>`),
    ...sc.used.map((n) => `<code class="sc__chip sc__chip--used">${esc(n)}</code>`),
  ].join('');
  const useLine = sc.used.length
    ? sc.used.map((n) => `<code class="sc__use">use std::${esc(n)};</code>`).join('')
    : '<span class="sc__use sc__use--none">chưa có use</span>';
  return `
    <div class="sc__std">
      <div class="sc__head">std <span>thư viện chuẩn</span></div>
      <div class="sc__pre">
        <div class="sc__head">prelude <span>tự có sẵn trong mọi chương trình</span></div>
        <div class="sc__chips">${chips(sc.prelude, 'sc__chip--pre', new Set())}</div>
      </div>
      <div class="sc__chips sc__mods">${chips(sc.modules, 'sc__chip--mod', used)}</div>
    </div>
    <div class="sc__link${sc.used.length ? ' is-on' : ''}"><span class="sc__arrow" aria-hidden="true"></span>${useLine}</div>
    <div class="sc__prog">
      <div class="sc__head">main.rs <span>gọi thẳng tên được</span></div>
      <div class="sc__chips">${prog}</div>
    </div>`;
}

export function scopeScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'sc';
  stage.append(root);
  let last = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'scope') return;
      const html = scopeHtml(scene);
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

type MatchScene = Extract<Scene, { type: 'match' }>;

/** Trạng thái từng arm: đang chờ, không khớp, khớp, hay bị bỏ qua vì đã có arm khớp phía trên */
function armState(sc: MatchScene, i: number): string {
  const done = sc.matched !== undefined && sc.matched < sc.checked;
  if (i < sc.checked) return i === sc.matched ? 'is-match' : 'is-miss';
  return done ? 'is-skip' : 'is-wait';
}

const ARM_MARK: Record<string, string> = { 'is-match': '✓ khớp', 'is-miss': '✗ không khớp', 'is-skip': 'bỏ qua', 'is-wait': '' };

export function matchScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'mt';
  stage.append(root);
  let built = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'match') return;
      // Khung dựng lại khi đổi ví dụ; giữa các bước của cùng ví dụ chỉ đổi class để có chuyển động
      const key = JSON.stringify([scene.given, scene.expr, scene.value, scene.arms]);
      if (key !== built) {
        built = key;
        root.innerHTML = `
          ${scene.given ? `<div class="mt__given">${esc(scene.given)}</div>` : ''}
          <div class="mt__head"><code class="mt__kw">match</code> <code>${esc(scene.expr)}</code> <span class="mt__eq">=</span> <code class="mt__value">${esc(scene.value)}</code></div>
          <ol class="mt__arms">${scene.arms
            .map(
              (a, i) =>
                `<li class="mt__arm" data-arm="${i}"><code class="mt__pat">${esc(a.pattern)}</code><span class="mt__fat">=&gt;</span><code class="mt__code">${esc(a.code)}</code><span class="mt__mark"></span></li>`,
            )
            .join('')}</ol>
          <div class="mt__out" data-out></div>`;
      }
      root.querySelectorAll<HTMLElement>('[data-arm]').forEach((li, i) => {
        const st = armState(scene, i);
        li.className = `mt__arm ${st}${i === scene.checked - 1 ? ' is-current' : ''}`;
        li.querySelector('.mt__mark')!.textContent = ARM_MARK[st];
      });
      const out = root.querySelector<HTMLElement>('[data-out]')!;
      const html = scene.shows ? `<span>Kết quả</span><code>${esc(scene.shows)}</code>` : '';
      if (out.innerHTML !== html) out.innerHTML = html;
    },
    destroy() {
      root.remove();
    },
  };
}
