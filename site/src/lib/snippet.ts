import type { Outcome } from './playground';

export interface Snippet {
  code: string;
  expect: Outcome;
  /** Mã lỗi mong đợi khi expect = compile_fail, vd. E0382 */
  errorCode?: string;
  /** Chạy bằng `cargo test` thay vì `cargo run` */
  tests: boolean;
  /**
   * Chương trình đọc bàn phím: Playground không nhập được, chạy thật có thể lặp mãi.
   * Chỉ kiểm tra biên dịch (chạy `cargo test`, không chạy main) và không cho "Thử sửa".
   */
  stdin: boolean;
}

/**
 * Đọc chỉ thị ở đầu file .rs rồi bỏ chúng khỏi code hiển thị:
 *   // @expect ok | compile_fail [E0382] | panics
 *   // @test
 *   // @stdin   (đọc bàn phím: chỉ kiểm tra biên dịch, @expect là ok hoặc compile_fail)
 */
export function parseSnippet(raw: string): Snippet {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  let expect: Outcome = 'ok';
  let errorCode: string | undefined;
  let tests = false;
  let stdin = false;
  while (lines.length && /^\s*\/\/\s*@/.test(lines[0])) {
    const [directive, ...args] = lines.shift()!.replace(/^\s*\/\/\s*@/, '').trim().split(/\s+/);
    if (directive === 'expect') {
      const value = args[0] as Outcome;
      if (!['ok', 'compile_fail', 'panics', 'error'].includes(value)) throw new Error(`@expect không hợp lệ: ${value}`);
      expect = value;
      errorCode = args[1];
    } else if (directive === 'test') {
      tests = true;
    } else if (directive === 'stdin') {
      stdin = true;
    } else {
      throw new Error(`Chỉ thị không hỗ trợ: @${directive}`);
    }
  }
  if (stdin && (tests || !['ok', 'compile_fail'].includes(expect)))
    throw new Error('@stdin chỉ đi với @expect ok hoặc compile_fail, không đi với @test');
  // Biên dịch kèm test harness (không có test nào) để kiểm tra code mà không chạy main
  return { code: lines.join('\n').replace(/\s+$/, '') + '\n', expect, errorCode, tests: tests || stdin, stdin };
}
