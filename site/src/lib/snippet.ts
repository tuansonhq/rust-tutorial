import type { Outcome } from './playground';

export interface Snippet {
  code: string;
  expect: Outcome;
  /** Mã lỗi mong đợi khi expect = compile_fail, vd. E0382 */
  errorCode?: string;
  /** Chạy bằng `cargo test` thay vì `cargo run` */
  tests: boolean;
}

/**
 * Đọc chỉ thị ở đầu file .rs rồi bỏ chúng khỏi code hiển thị:
 *   // @expect ok | compile_fail [E0382] | panics
 *   // @test
 */
export function parseSnippet(raw: string): Snippet {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  let expect: Outcome = 'ok';
  let errorCode: string | undefined;
  let tests = false;
  while (lines.length && /^\s*\/\/\s*@/.test(lines[0])) {
    const [directive, ...args] = lines.shift()!.replace(/^\s*\/\/\s*@/, '').trim().split(/\s+/);
    if (directive === 'expect') {
      const value = args[0] as Outcome;
      if (!['ok', 'compile_fail', 'panics', 'error'].includes(value)) throw new Error(`@expect không hợp lệ: ${value}`);
      expect = value;
      errorCode = args[1];
    } else if (directive === 'test') {
      tests = true;
    } else {
      throw new Error(`Chỉ thị không hỗ trợ: @${directive}`);
    }
  }
  return { code: lines.join('\n').replace(/\s+$/, '') + '\n', expect, errorCode, tests };
}
