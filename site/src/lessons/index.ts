import type { LessonDef } from './types';

const modules = import.meta.glob<{ default: LessonDef }>('./*/lesson.ts', { eager: true });

export const LESSONS: LessonDef[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.number - b.number);

export const lessonByNumber = new Map(LESSONS.map((l) => [l.number, l]));
