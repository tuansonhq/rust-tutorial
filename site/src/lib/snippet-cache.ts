// Chỉ dùng lúc build (Node). Chạy snippet trên Playground một lần, lưu kết quả vào
// site/snippet-cache/ (được commit) để build sau không cần mạng và kết quả ổn định.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { crateTypeFor, EDITION, runOnPlayground, type RunResult } from './playground';
import type { Snippet } from './snippet';

const CACHE_DIR = join(process.cwd(), 'snippet-cache');

export async function getCachedRun(snip: Snippet): Promise<RunResult | null> {
  const key = createHash('sha256')
    .update(JSON.stringify({ code: snip.code, tests: snip.tests, edition: EDITION, crate: crateTypeFor(snip.code, snip.tests) }))
    .digest('hex')
    .slice(0, 16);
  const file = join(CACHE_DIR, `${key}.json`);
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')) as RunResult;
  try {
    const result = await runOnPlayground(snip.code, snip.tests);
    mkdirSync(CACHE_DIR, { recursive: true });
    writeFileSync(file, JSON.stringify(result, null, 2) + '\n');
    return result;
  } catch (e) {
    console.warn(`[snippet] Không gọi được Playground, bỏ qua kết quả dựng sẵn: ${(e as Error).message}`);
    return null;
  }
}
