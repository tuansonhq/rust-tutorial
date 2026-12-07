// Tiến độ học lưu trong trình duyệt: bước đang học và bài đã xong.
export interface LessonProgress {
  step: number;
  done: boolean;
  /** Thử thách đã làm đúng (khoá = snippet starter) */
  passed?: string[];
}

const KEY = 'hocrust:progress';

export function readProgress(): Record<string, LessonProgress> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function saveProgress(slug: string, p: Partial<LessonProgress>): void {
  try {
    const all = readProgress();
    const prev = all[slug] ?? { step: 0, done: false };
    const passed = [...new Set([...(prev.passed ?? []), ...(p.passed ?? [])])];
    all[slug] = { ...prev, ...p, done: prev.done || Boolean(p.done), passed };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
}
