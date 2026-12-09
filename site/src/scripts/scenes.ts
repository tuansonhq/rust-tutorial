// Các cảnh trên sân khấu. Mỗi cảnh dựng DOM một lần rồi chỉ đổi class giữa các bước,
// để CSS transition tạo chuyển động.
import type { ErrorPart, PipelineLink, PipelineNode, Scene } from '@/lessons/types';
import { cargoScene } from './cargo-scene';
import { challengeScene, type ChallengeContext } from './challenge-scene';
import { borrowsScene } from './borrow-scene';
import { branchScene } from './branch-scene';
import { commentsScene } from './comments-scene';
import { boxesScene } from './compound-scene';
import { callsScene, exprScene } from './func-scene';
import { errorLinesHtml, esc } from './error-view';
import { ioScene, matchScene, scopeScene } from './io-scene';
import { loopScene } from './loop-scene';
import { memoryScene } from './memory-scene';
import { bitsScene, intsScene } from './num-scene';
import type { SnippetData } from './player';
import { roadmapScene } from './roadmap-scene';
import { quizScene, type QuizContext } from './quiz-scene';

export interface SceneHandle {
  update(scene: Scene, forward: boolean): void;
  destroy(): void;
}

type Snippets = Record<string, SnippetData>;

function el(html: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
}

export type SceneContext = ChallengeContext & QuizContext;

export function createScene(stage: HTMLElement, scene: Scene, snippets: Snippets, ctx: SceneContext): SceneHandle {
  stage.innerHTML = '';
  const handle =
    scene.type === 'pipeline'
      ? pipelineScene(stage, snippets)
      : scene.type === 'error'
        ? errorScene(stage, snippets)
        : scene.type === 'format'
          ? formatScene(stage, snippets)
          : scene.type === 'quiz'
            ? quizScene(stage, ctx)
            : scene.type === 'cargo'
              ? cargoScene(stage)
              : scene.type === 'io'
                ? ioScene(stage, snippets)
                : scene.type === 'scope'
                  ? scopeScene(stage)
                  : scene.type === 'match'
                    ? matchScene(stage)
                    : scene.type === 'ints'
                      ? intsScene(stage)
                      : scene.type === 'bits'
                        ? bitsScene(stage)
                        : scene.type === 'boxes'
                          ? boxesScene(stage, snippets)
                          : scene.type === 'calls'
                            ? callsScene(stage, snippets)
                            : scene.type === 'expr'
                              ? exprScene(stage)
                              : scene.type === 'roadmap'
                                ? roadmapScene(stage)
                                : scene.type === 'comments'
                                  ? commentsScene(stage, snippets)
                                  : scene.type === 'branch'
                                    ? branchScene(stage, snippets)
                                    : scene.type === 'loop'
                                      ? loopScene(stage, snippets)
                                      : scene.type === 'memory'
                                        ? memoryScene(stage, snippets)
                                        : scene.type === 'borrows'
                                          ? borrowsScene(stage, snippets)
                                          : challengeScene(stage, snippets, ctx);
  stage.dataset.scene = scene.type;
  requestAnimationFrame(() => handle.update(scene, true));
  return handle;
}

/* ---------------- main.rs → rustc → main → terminal ---------------- */

const ICON = {
  source:
    '<svg viewBox="0 0 48 48"><path d="M12 5h17l9 9v29H12z" class="i-fill"/><path d="M29 5v9h9" class="i-line"/><path d="M18 24h12M18 30h9M18 36h12" class="i-line"/></svg>',
  rustc:
    '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="8" class="i-line"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2" class="i-line"/><circle cx="24" cy="24" r="14" class="i-line i-soft"/></svg>',
  binary:
    '<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" rx="4" class="i-fill"/><path d="M17 4v6M24 4v6M31 4v6M17 38v6M24 38v6M31 38v6M4 17h6M4 24h6M4 31h6M38 17h6M38 24h6M38 31h6" class="i-line"/><text x="24" y="28" text-anchor="middle" class="i-text">01</text></svg>',
};

function pipelineScene(stage: HTMLElement, snippets: Snippets): SceneHandle {
  const root = el(`
    <div class="pl">
      <div class="pl__node" data-node="source">${ICON.source}<b>main.rs</b><small>mã nguồn</small></div>
      <div class="pl__link" data-link="source-rustc"><i></i></div>
      <div class="pl__node" data-node="rustc">${ICON.rustc}<b>rustc</b><small>trình biên dịch</small>
        <div class="pl__reject"><strong>✗ Từ chối</strong><span data-reject-text></span></div>
      </div>
      <div class="pl__link" data-link="rustc-binary"><i></i></div>
      <div class="pl__node" data-node="binary">${ICON.binary}<b>main</b><small>file chạy được</small></div>
      <div class="pl__link" data-link="binary-terminal"><i></i></div>
      <div class="pl__node pl__node--term" data-node="terminal">
        <div class="term"><div class="term__bar"><span></span><span></span><span></span></div>
          <div class="term__body"><div class="term__cmd">$ ./main</div><pre class="term__out" data-out></pre></div>
        </div>
        <small>terminal</small>
      </div>
    </div>`);
  stage.append(root);
  const order: PipelineNode[] = ['source', 'rustc', 'binary', 'terminal'];
  const links: PipelineLink[] = ['source-rustc', 'rustc-binary', 'binary-terminal'];
  const out = root.querySelector<HTMLElement>('[data-out]')!;
  const rejectText = root.querySelector<HTMLElement>('[data-reject-text]')!;
  let lastOutput = '';

  return {
    update(scene) {
      if (scene.type !== 'pipeline') return;
      const shown = new Set(scene.show);
      const activeIdx = scene.active ? order.indexOf(scene.active) : -1;
      for (const name of order) {
        const n = root.querySelector<HTMLElement>(`[data-node="${name}"]`)!;
        const i = order.indexOf(name);
        n.classList.toggle('is-shown', shown.has(name));
        n.classList.toggle('is-active', scene.active === name);
        n.classList.toggle('is-done', shown.has(name) && i < activeIdx);
        n.classList.toggle('is-blocked', Boolean(scene.rejectedBy) && i > 1);
      }
      for (const name of links) {
        const [a, b] = name.split('-') as PipelineNode[];
        const l = root.querySelector<HTMLElement>(`[data-link="${name}"]`)!;
        l.classList.toggle('is-shown', shown.has(a) && shown.has(b));
        l.classList.toggle('is-flow', scene.flow === name);
        l.classList.toggle('is-blocked', Boolean(scene.rejectedBy) && name === 'rustc-binary');
      }
      const rustc = root.querySelector<HTMLElement>('[data-node="rustc"]')!;
      rustc.classList.toggle('is-rejected', Boolean(scene.rejectedBy));
      if (scene.rejectedBy) {
        const first = snippets[scene.rejectedBy].errorLines.find((l) => l.part === 'title');
        rejectText.textContent = first?.text ?? 'error';
      }
      const text = scene.output ? snippets[scene.output].stdout.replace(/\s+$/, '') : '';
      if (text !== lastOutput) {
        lastOutput = text;
        out.innerHTML = text
          .split('\n')
          .map((line, k) => `<span style="animation-delay:${300 + k * 350}ms">${esc(line)}</span>`)
          .join('\n');
      }
    },
    destroy() {
      root.remove();
    },
  };
}

/* ---------------- Thông báo lỗi rustc, sáng từng phần ---------------- */

function errorScene(stage: HTMLElement, snippets: Snippets): SceneHandle {
  const root = el(`
    <div class="err">
      <div class="term term--err">
        <div class="term__bar"><span></span><span></span><span></span><em data-cmd>$ rustc main.rs</em></div>
        <div class="err__body" data-body></div>
      </div>
    </div>`);
  stage.append(root);
  const body = root.querySelector<HTMLElement>('[data-body]')!;
  const cmd = root.querySelector<HTMLElement>('[data-cmd]')!;
  let shownSnippet = '';

  return {
    update(scene) {
      if (scene.type !== 'error') return;
      cmd.textContent = `$ ${scene.cmd ?? 'rustc main.rs'}`;
      if (scene.snippet !== shownSnippet) {
        shownSnippet = scene.snippet;
        body.classList.remove('is-swap');
        void body.offsetWidth;
        body.classList.add('is-swap');
        body.innerHTML = errorLinesHtml(snippets[scene.snippet].errorLines);
        // Chỉ có cảnh báo (vẫn build được) thì tô vàng thay vì đỏ
        root.classList.toggle('is-warn', /^warning/.test(snippets[scene.snippet].errorLines[0]?.text ?? ''));
      }
      const focus = new Set(scene.focus);
      for (const line of body.querySelectorAll<HTMLElement>('[data-part]')) {
        const on = focus.has(line.dataset.part as ErrorPart);
        line.classList.toggle('is-focus', on);
        line.classList.toggle('is-dim', focus.size > 0 && !on);
      }
    },
    destroy() {
      root.remove();
    },
  };
}

/* ---------------- println!: placeholder → giá trị ---------------- */

function formatScene(stage: HTMLElement, snippets: Snippets): SceneHandle {
  const root = el('<div class="fmt"></div>');
  stage.append(root);
  let built = '';

  return {
    update(scene) {
      if (scene.type !== 'format') return;
      const key = scene.template + JSON.stringify(scene.values);
      if (key !== built) {
        built = key;
        const parts = scene.template.split(/(\{[a-z_]+\})/g).filter(Boolean);
        const code = parts
          .map((p) => {
            const m = /^\{([a-z_]+)\}$/.exec(p);
            if (!m) return `<span class="fmt__lit">${esc(p)}</span>`;
            const raw = scene.values[m[1]] ?? '';
            const shown = raw.replace(/^"(.*)"$/, '$1');
            return `<span class="fmt__slot" data-slot="${m[1]}"><span class="fmt__name">{${m[1]}}</span><span class="fmt__val">${esc(shown)}</span></span>`;
          })
          .join('');
        const vars = Object.entries(scene.values)
          .map(([k, v]) => `<div class="fmt__var" data-var="${k}"><span>${k}</span><b>${esc(v)}</b></div>`)
          .join('');
        const line = snippets[scene.output].stdout.split('\n')[(scene.outputLine ?? 1) - 1] ?? '';
        root.innerHTML = `
          <div class="fmt__vars"><div class="fmt__caption">Biến</div>${vars}</div>
          <div class="fmt__arrow" aria-hidden="true">↓</div>
          <div class="fmt__code"><span class="fmt__mac">println!</span>(<span class="fmt__q">"</span>${code}<span class="fmt__q">"</span>);</div>
          <div class="fmt__arrow fmt__arrow--out" aria-hidden="true">↓</div>
          <div class="term fmt__term"><div class="term__bar"><span></span><span></span><span></span></div>
            <div class="term__body"><div class="term__cmd">$ ./main</div><pre class="term__out"><span>${esc(line)}</span></pre></div></div>`;
      }
      root.dataset.phase = scene.phase;
    },
    destroy() {
      root.remove();
    },
  };
}
