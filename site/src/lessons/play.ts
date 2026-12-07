// Ghép các phần của bài (bài học → bẫy lỗi → trắc nghiệm → bài tập) thành một dãy bước để trình chiếu.
import type { LessonDef, LessonPart, PlayStep, Step } from './types';

export interface PartRange {
  part: LessonPart;
  /** Vị trí bước đầu tiên của phần trong dãy (đếm từ 0) */
  start: number;
  count: number;
}

export function playSteps(lesson: LessonDef): { steps: PlayStep[]; parts: PartRange[] } {
  const quizTotal = lesson.quiz?.length ?? 0;
  const quizSteps: Step[] = (lesson.quiz ?? []).map((q, i) => ({
    title: `Câu ${i + 1} / ${quizTotal}`,
    kind: 'quiz',
    body: q.code
      ? ['Đọc đoạn code ở thẻ bên phải, rồi chọn đáp án trên sân khấu.']
      : ['Chọn đáp án trên sân khấu. Chọn xong sẽ hiện giải thích cho từng đáp án.'],
    code: q.code,
    scene: { type: 'quiz', id: `q${i + 1}`, index: i + 1, total: quizTotal, question: q.question, options: q.options },
  }));
  const groups: [LessonPart, Step[]][] = [
    ['learn', lesson.steps],
    ['pitfall', lesson.pitfalls ?? []],
    ['quiz', quizSteps],
    ['exercise', lesson.exercises ?? []],
  ];
  const steps: PlayStep[] = [];
  const parts: PartRange[] = [];
  for (const [part, list] of groups) {
    if (!list.length) continue;
    parts.push({ part, start: steps.length, count: list.length });
    list.forEach((s, k) => steps.push({ ...s, part, partIndex: k + 1, partTotal: list.length }));
  }
  return { steps, parts };
}
