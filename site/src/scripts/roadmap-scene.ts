// Cảnh "roadmap": các chương của khoá học (lấy từ curriculum), chương có bài dự án gắn nhãn "Dự án".
import { CHAPTERS } from '@/data/curriculum';
import type { Scene } from '@/lessons/types';
import { esc } from './error-view';
import type { SceneHandle } from './scenes';

function tiles(): string {
  return CHAPTERS.map((c) => {
    // Chương dự án: mọi bài đều là bài dự án (chương 13 chỉ có một bài cải tiến minigrep, không tính)
    const project = c.lessons.every((l) => l.kind === 'project');
    return `<li class="rm__ch${project ? ' is-project' : ''}" data-ch="${c.number}">
      <span class="rm__num">${esc(c.badge ?? String(c.number).padStart(2, '0'))}</span>
      <span class="rm__title">${esc(c.title)}</span>
      <small class="rm__meta">${c.lessons.length} bài${project ? ' · <b>Dự án</b>' : ''}</small>
    </li>`;
  }).join('');
}

export function roadmapScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'rm';
  root.innerHTML = `<ol class="rm__list">${tiles()}</ol>`;
  stage.append(root);
  return {
    update(scene: Scene) {
      if (scene.type !== 'roadmap') return;
      const focus = new Set(scene.focus ?? []);
      root.classList.toggle('has-focus', focus.size > 0);
      root.querySelectorAll<HTMLElement>('[data-ch]').forEach((li) => li.classList.toggle('is-on', focus.has(Number(li.dataset.ch))));
    },
    destroy() {
      root.remove();
    },
  };
}
