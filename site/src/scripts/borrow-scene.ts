// Cảnh "borrows": thời gian sống của các reference tới cùng một giá trị, theo từng dòng code.
// Mỗi reference một cột: thanh dọc từ dòng tạo ra nó tới dòng dùng nó lần cuối.
// Thanh luật mượn bên dưới đếm số `&` và `&mut` còn sống ở dòng đang xét.
import type { BorrowRef, Scene } from '@/lessons/types';
import { esc } from './error-view';
import { termHtml } from './io-scene';
import type { SnippetData } from './player';
import type { SceneHandle } from './scenes';

type BorrowsScene = Extract<Scene, { type: 'borrows' }>;

/** Code của các dòng cần hiện: bỏ comment cuối dòng (thanh đã nói thay) và phần thụt lề chung */
function codeLines(sc: BorrowsScene, snippets: Record<string, SnippetData>): string[] {
  const all = snippets[sc.snippet].code.split('\n');
  const [from, to] = sc.lines;
  const lines = all.slice(from - 1, to).map((l) => l.replace(/\s*\/\/.*$/, ''));
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length));
  return lines.map((l) => l.slice(Number.isFinite(indent) ? indent : 0));
}

const alive = (r: BorrowRef, n: number) => r.from <= n && n <= r.to;

/** Luật mượn ở một dòng: một &mut và không gì khác, hoặc bao nhiêu & cũng được */
function verdict(refs: BorrowRef[], n: number) {
  const live = refs.filter((r) => alive(r, n));
  const muts = live.filter((r) => r.mut).length;
  const shared = live.length - muts;
  const ok = muts === 0 || (muts === 1 && shared === 0);
  const text = !live.length
    ? 'không có reference nào còn sống'
    : ok
      ? muts
        ? 'một &mut, không ai khác: được ghi'
        : `${shared} × & cùng đọc: được`
      : muts > 1
        ? `${muts} × &mut cùng lúc: lỗi`
        : '&mut trong khi còn &: lỗi';
  return { live, muts, shared, ok, text };
}

/** Ô của một reference trên một dòng: chưa có, mới tạo, đang sống, dùng lần cuối */
function cellClass(r: BorrowRef, n: number): string {
  if (!alive(r, n)) return '';
  const parts = ['is-live'];
  if (n === r.from) parts.push('is-from');
  if (n === r.to) parts.push('is-to');
  return parts.join(' ');
}

export function borrowsScene(stage: HTMLElement, snippets: Record<string, SnippetData>): SceneHandle {
  const root = document.createElement('div');
  root.className = 'bw';
  root.innerHTML = `
    <div class="bw__event" data-event hidden></div>
    <div class="bw__wrap"><table class="bw__table" data-table></table></div>
    <div class="bw__rule" data-rule hidden></div>
    <div class="term io__term bw__term" hidden>
      <div class="term__bar"><span></span><span></span><span></span><em>Terminal</em></div>
      <pre class="io__body" data-term></pre>
    </div>`;
  stage.append(root);
  const table = root.querySelector<HTMLElement>('[data-table]')!;
  const eventEl = root.querySelector<HTMLElement>('[data-event]')!;
  const ruleEl = root.querySelector<HTMLElement>('[data-rule]')!;
  const termBox = root.querySelector<HTMLElement>('.bw__term')!;
  const term = root.querySelector<HTMLElement>('[data-term]')!;
  let built = '';
  let lastTerm = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'borrows') return;
      // Bảng dựng lại khi đổi ví dụ; giữa các bước của cùng ví dụ chỉ đổi class của hàng
      const key = JSON.stringify([scene.snippet, scene.lines, scene.refs, scene.owner]);
      if (key !== built) {
        built = key;
        const code = codeLines(scene, snippets);
        table.style.setProperty('--refs', String(scene.refs.length));
        table.innerHTML = `
          <colgroup><col class="bw__c-num"><col>${scene.refs.map(() => '<col class="bw__c-ref">').join('')}</colgroup>
          <thead><tr>
            <th></th>
            <th class="bw__owner">Giá trị <code>${esc(scene.owner)}</code></th>
            ${scene.refs
              .map((r) => `<th class="bw__head ${r.mut ? 'is-mut' : 'is-shared'}"><code>${esc(r.name)}</code><small>${r.mut ? '&amp;mut' : '&amp;'}</small></th>`)
              .join('')}
          </tr></thead>
          <tbody>${code
            .map((text, k) => {
              const n = scene.lines[0] + k;
              return `<tr data-line="${n}"><td class="bw__num">${n}</td><td class="bw__code"><code>${esc(text) || ' '}</code></td>${scene.refs
                .map((r) => `<td class="bw__cell ${r.mut ? 'is-mut' : 'is-shared'} ${cellClass(r, n)}"><i class="bw__bar"></i><i class="bw__dot"></i></td>`)
                .join('')}</tr>`;
            })
            .join('')}</tbody>`;
      }
      const v = scene.at !== undefined ? verdict(scene.refs, scene.at) : undefined;
      table.querySelectorAll<HTMLElement>('tr[data-line]').forEach((tr) => {
        const n = Number(tr.dataset.line);
        tr.classList.toggle('is-at', n === scene.at);
        tr.classList.toggle('is-error', n === scene.error);
        tr.querySelectorAll<HTMLElement>('.bw__cell').forEach((td, i) => {
          // Ở dòng đang xét mà vi phạm luật: các reference còn sống chuyển màu lỗi
          td.classList.toggle('is-clash', !!v && !v.ok && n === scene.at && alive(scene.refs[i], n));
        });
      });

      eventEl.hidden = !scene.event;
      if (scene.event && eventEl.textContent !== scene.event) eventEl.textContent = scene.event;

      ruleEl.hidden = !v;
      if (v) {
        const html = `
          <span class="bw__at">Dòng ${scene.at}</span>
          <span class="bw__count is-shared"><code>&amp;</code> đọc <b>${v.shared}</b></span>
          <span class="bw__count is-mut"><code>&amp;mut</code> ghi <b>${v.muts}</b></span>
          <span class="bw__verdict ${v.ok ? 'is-ok' : 'is-bad'}">${v.ok ? '✓' : '✗'} ${esc(v.text)}</span>`;
        if (ruleEl.dataset.html !== html) {
          ruleEl.dataset.html = html;
          ruleEl.innerHTML = html;
        }
      }

      termBox.hidden = !scene.output;
      const t = scene.output ? termHtml(scene, snippets) : '';
      if (t !== lastTerm) {
        lastTerm = t;
        term.innerHTML = t;
      }
    },
    destroy() {
      root.remove();
    },
  };
}
