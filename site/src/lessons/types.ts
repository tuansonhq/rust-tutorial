// Kiểu dữ liệu của một bài học dạng trình chiếu từng bước.

export type StepKind =
  | 'concept'
  | 'problem'
  | 'step'
  | 'result'
  | 'error'
  | 'read-error'
  | 'careful'
  | 'practice'
  | 'challenge'
  | 'recap'
  | 'pitfall'
  | 'quiz'
  | 'exercise';

export const KIND_LABEL: Record<StepKind, string> = {
  concept: 'Khái niệm',
  problem: 'Vấn đề',
  step: 'Từng bước',
  result: 'Kết quả',
  error: 'Lỗi',
  'read-error': 'Đọc lỗi',
  careful: 'Cẩn thận',
  practice: 'Trong thực tế',
  challenge: 'Thử thách',
  pitfall: 'Bẫy lỗi',
  quiz: 'Trắc nghiệm',
  exercise: 'Bài tập',
  recap: 'Tóm tắt',
};

/** Các phần của một thông báo lỗi rustc */
export type ErrorPart = 'title' | 'location' | 'code' | 'caret' | 'note' | 'help' | 'more';

export type PipelineNode = 'source' | 'rustc' | 'binary' | 'terminal';
export type PipelineLink = 'source-rustc' | 'rustc-binary' | 'binary-terminal';

export type Scene =
  | {
      /** main.rs → rustc → file chạy được → terminal */
      type: 'pipeline';
      show: PipelineNode[];
      active?: PipelineNode;
      flow?: PipelineLink;
      /** rustc từ chối, hiện dòng lỗi đầu tiên của snippet này */
      rejectedBy?: string;
      /** In stdout của snippet này trong terminal */
      output?: string;
    }
  | {
      /** Thông báo lỗi thật của rustc, làm sáng từng phần */
      type: 'error';
      snippet: string;
      focus: ErrorPart[];
      /** Lệnh hiện trên thanh terminal, mặc định "rustc main.rs" */
      cmd?: string;
    }
  | {
      /** println! thay placeholder bằng giá trị */
      type: 'format';
      template: string;
      values: Record<string, string>;
      phase: 'template' | 'fill' | 'output';
      /** Snippet có stdout dùng làm output */
      output: string;
      outputLine?: number;
    }
  | {
      /** Thử thách: người học sửa code trên sân khấu, chạy thật trên Playground, đúng thì mở khoá bước sau */
      type: 'challenge';
      /** Mục tiêu, một câu ngắn. Hỗ trợ `code`. */
      goal: string;
      /** Snippet đưa vào ô sửa lúc đầu */
      starter: string;
      /** Snippet lời giải: phải chạy được (@expect ok); stdout của nó là đáp án */
      solution: string;
      /**
       * Gợi ý mở dần từng cái, từ chung chung (hướng nghĩ) đến cụ thể (gần như đáp án).
       * Hỗ trợ **đậm**, *nghiêng*, `code`.
       */
      hints: string[];
    }
  | {
      /** Cây thư mục project + terminal chạy lệnh cargo */
      type: 'cargo';
      /**
       * Các mục trong cây, theo thứ tự hiển thị. Thư mục kết thúc bằng "/".
       * Độ sâu tính theo số dấu "/" (vd "hello_cargo/src/main.rs" nằm trong "hello_cargo/src/").
       */
      tree: string[];
      /** Mục vừa xuất hiện ở bước này (có hiệu ứng "mới") */
      added?: string[];
      /** Mục đang được nói tới; các mục khác mờ đi */
      focus?: string[];
      /** Các lệnh hiện trong terminal, lệnh cuối là lệnh của bước này */
      term: TermEntry[];
    }
  | {
      /** Chương trình đang chạy: terminal bên trái, biến trong bộ nhớ bên phải, lời gọi ở giữa */
      type: 'io';
      /** Những gì terminal đang hiện, viết tay (output thật chạy trên máy, vd khi có gõ phím) */
      term?: IoLine[];
      /** Snippet có stdout hiện tiếp trong terminal (output thật từ Playground) */
      output?: string;
      /** Chỉ hiện tới dòng thứ mấy của stdout (chương trình mới chạy tới đó). Mặc định: hết. */
      upto?: number;
      /** Snippet `output` là @expect panics: in tiếp stderr thật (thông báo panic) sau stdout */
      panic?: true;
      vars?: IoVar[];
      /** Lời gọi đang chạy, hiện giữa terminal và biến, vd "read_line(&mut guess)" */
      call?: string;
      /** Chiều dữ liệu của lời gọi: 'in' = từ bàn phím vào biến, 'out' = từ biến ra terminal */
      flow?: 'in' | 'out';
      /** Lời gọi trả về gì (vd `Ok(2)`), và bước xử lý tiếp (mặc định `.expect(…)`) cho ra gì */
      result?: { value: string; ok: boolean; then: string; via?: string };
    }
  | {
      /** match: giá trị đi qua từng arm từ trên xuống, dừng ở arm đầu tiên khớp */
      type: 'match';
      /** Dữ liệu đầu vào, vd "guess = 50, secret_number = 38" */
      given?: string;
      /** Biểu thức đưa vào match, vd "guess.cmp(&secret_number)" */
      expr: string;
      /** Giá trị của biểu thức, vd "Ordering::Greater" */
      value: string;
      arms: MatchArm[];
      /** Đã so tới arm thứ mấy (0 = chưa so arm nào) */
      checked: number;
      /** Arm khớp (đếm từ 0), phải nằm trong số arm đã so */
      matched?: number;
      /** Kết quả của arm khớp, vd dòng in ra "Lớn quá!" (không phải tên snippet) */
      shows?: string;
    }
  | {
      /** Thư viện chuẩn std: phần prelude tự có sẵn, phần khác phải `use` mới gọi gọn được */
      type: 'scope';
      prelude: string[];
      /** Các module khác trong std */
      modules: string[];
      /** Module đã đưa vào chương trình bằng `use std::...;` */
      used: string[];
    }
  | {
      /** Bảng các kiểu số nguyên i8…i128, u8…u128, isize/usize; kiểu được nói tới sáng lên */
      type: 'ints';
      /** Kiểu đang nói tới, vd ['u8', 'i8']. Rỗng/không có: cả bảng sáng như nhau. */
      focus?: IntType[];
      /** Hiện khoảng giá trị MIN … MAX của các kiểu trong focus */
      ranges?: true;
    }
  | {
      /** Một số nguyên 8 bit: từng bit, giá trị, vị trí trong khoảng MIN … MAX của kiểu */
      type: 'bits';
      ty: 'u8' | 'i8';
      /** Giá trị nằm trong 8 bit (u8: 0…255, i8: −128…127) */
      value: number;
      /** Phép tính hay literal cho ra giá trị, vd "255 + 1", "0b1111_0000" */
      expr?: string;
      /** Kết quả thật cần bit thứ 9: hiện bit đó bên ngoài, không có chỗ chứa */
      carry?: true;
      /** Kết luận của bước, hiện dưới các bit. Hỗ trợ `code`. */
      outcome?: { kind: 'ok' | 'bad' | 'warn'; text: string };
    }
  | {
      /** Tuple hoặc array: dãy ô có vị trí, ô đang được lấy ra sáng lên, biến nhận giá trị hiện dưới ô */
      type: 'boxes';
      kind: 'tuple' | 'array';
      name: string;
      /** Kiểu hiện sau tên, vd "(i32, f64, u8)", "[i32; 5]" */
      ty?: string;
      items: BoxItem[];
      /** Vị trí các ô đang được lấy ra */
      pick?: number[];
      /** Cách lấy, vd "tup.1", "a[index]" */
      access?: string;
      /** Biến nhận giá trị từ một ô (destructuring, gán) */
      binds?: { name: string; from: number }[];
      /** Vị trí nằm ngoài array (index out of bounds): hiện một ô không tồn tại */
      outside?: number;
      /** Snippet có stdout hiện ở terminal nhỏ bên dưới */
      output?: string;
      /** Kết luận của bước. Hỗ trợ `code`. */
      outcome?: { kind: 'ok' | 'bad' | 'warn'; text: string };
    }
  | {
      /** Ngăn xếp lời gọi hàm: mỗi hàm đang chạy là một khung với biến riêng; terminal bên trái */
      type: 'calls';
      /** Khung đầu mảng là main (nằm dưới cùng), khung cuối là hàm đang chạy */
      frames: CallFrame[];
      /** Mũi tên giữa hai khung trên cùng: gọi (argument vào khung mới) hoặc trả về (giá trị về khung gọi) */
      flow?: { kind: 'call' | 'return'; label: string };
      /** Snippet có stdout hiện trong terminal */
      output?: string;
      /** Chỉ hiện tới dòng thứ mấy của stdout. Mặc định: hết. */
      upto?: number;
    }
  | {
      /** Statement hay expression: tách từng phần của đoạn code, expression hiện giá trị nó cho ra */
      type: 'expr';
      /** Đoạn code minh hoạ (một vài dòng) */
      code: string;
      marks: ExprMark[];
    }
  | {
      /**
       * Bộ nhớ lúc chạy: stack (các khung hàm và biến) bên trái, heap và vùng chỉ đọc trong file chạy
       * bên phải. Con trỏ vẽ thành mũi tên: tới khối heap, tới dữ liệu trong file chạy, hoặc tới biến khác.
       */
      type: 'memory';
      /** Các khung trên stack, `main` trước; khung cuối là khung đang chạy (nằm trên cùng) */
      stack: MemFrame[];
      heap?: MemBlock[];
      /** Dữ liệu nằm sẵn trong file chạy, vd nội dung string literal */
      binary?: MemBlock[];
      /** Việc vừa xảy ra, hiện thành dải chữ phía trên, vd "drop(s): trả bộ nhớ heap" */
      event?: string;
      /** Snippet có stdout hiện trong terminal bên dưới */
      output?: string;
      upto?: number;
    }
  | {
      /**
       * Các reference tới cùng một giá trị theo từng dòng code: mỗi reference một cột, thanh dọc chạy từ chỗ
       * tạo ra nó tới lần dùng cuối. Dưới cùng là luật mượn tính ở dòng đang xét: một `&mut`, hoặc nhiều `&`.
       */
      type: 'borrows';
      /** Snippet lấy code từng dòng */
      snippet: string;
      /** Dòng đầu và dòng cuối hiện ra (đếm như code.lines, sau dòng // @expect) */
      lines: [number, number];
      /** Giá trị được mượn, vd "s: String" */
      owner: string;
      refs: BorrowRef[];
      /** Dòng đang xét: luật mượn được kiểm tra ở dòng này */
      at?: number;
      /** Dòng compiler báo lỗi */
      error?: number;
      event?: string;
      /** Snippet có stdout hiện bên dưới */
      output?: string;
    }
  | {
      /** Vòng lặp đang chạy: đầu vòng lặp, đang ở vòng thứ mấy, điều kiện/phần tử của vòng này, break/continue */
      type: 'loop';
      /** Đầu vòng lặp, vd "loop", "while number != 0", "for element in a" */
      head: string;
      /** Vòng lặp bao ngoài khi lồng nhau, vd { head: "'counting_up: loop", round: 2 } */
      outer?: { head: string; round?: number };
      /** Đang ở vòng thứ mấy (0 = chưa vào vòng lặp) */
      round: number;
      /** Điều kiện vừa xét (của while, hoặc if trong thân), vd { text: 'number != 0', value: true } */
      check?: { text: string; value: boolean };
      /** for: các phần tử lần lượt được lấy ra; phần tử thứ `round` là phần tử của vòng này */
      items?: string[];
      vars?: IoVar[];
      /** Việc vừa xảy ra: quay lại đầu vòng, break, continue, hay thoát vì điều kiện false / hết phần tử */
      event?: { kind: 'again' | 'break' | 'continue' | 'exit'; label: string };
      /** Terminal: dòng viết tay (output thật chạy trên máy) */
      term?: IoLine[];
      /** Snippet có stdout hiện trong terminal */
      output?: string;
      /** Chỉ hiện tới dòng thứ mấy của stdout */
      upto?: number;
      /** In tiếp stderr thật (thông báo panic) của snippet `output` */
      panic?: true;
    }
  | {
      /** Chuỗi if / else if / else: xét từng điều kiện từ trên xuống, chạy nhánh đầu tiên đúng */
      type: 'branch';
      /** Biến đang có, vd "number = 6" */
      given?: string;
      /** Kết quả của cả biểu thức if được gắn vào biến, vd { name: 'number', value: '5' } */
      bind?: { name: string; value?: string };
      arms: BranchArm[];
      /** Đã xét tới nhánh thứ mấy (0 = chưa xét nhánh nào) */
      checked: number;
      /** Nhánh được chạy (đếm từ 0), phải nằm trong số nhánh đã xét */
      taken?: number;
      /** Snippet mà stdout thật hiện bên dưới */
      output?: string;
    }
  | {
      /** Comment: code bạn viết (comment được tô) cạnh code compiler thực sự nhìn thấy (comment đã bị bỏ) */
      type: 'comments';
      snippet: string;
      /** Hiện stdout thật của snippet bên dưới */
      run?: true;
    }
  | {
      /** Lộ trình khoá học: các chương lấy từ curriculum, chương dự án có nhãn riêng */
      type: 'roadmap';
      /** Số chương đang được nói tới; các chương khác mờ đi */
      focus?: number[];
    }
  | {
      /** Một câu trắc nghiệm (sinh từ LessonDef.quiz, không viết tay trong steps) */
      type: 'quiz';
      /** Khoá duy nhất trong bài, vd "q2" */
      id: string;
      index: number;
      total: number;
      question: string;
      options: QuizOption[];
    };

/** Một reference trong cảnh "borrows": sống từ dòng `from` (tạo ra) tới dòng `to` (dùng lần cuối) */
export interface BorrowRef {
  name: string;
  mut?: true;
  from: number;
  to: number;
}

/** Một khung trong ngăn xếp lời gọi của cảnh "calls" */
export interface CallFrame {
  /** Hàm đang chạy, vd "plus_one(x: i32) -> i32" */
  fn: string;
  vars?: IoVar[];
  /** Hàm đã chạy xong: khung mờ đi, sắp biến mất */
  done?: true;
}

/** Một phần của đoạn code trong cảnh "expr" */
export interface ExprMark {
  /** Phần code, vd "let y = 6;", "x + 1" */
  text: string;
  kind: 'stmt' | 'expr';
  /** Giá trị expression cho ra, vd "11", "()" */
  value?: string;
  /** Ghi chú ngắn. Hỗ trợ `code`. */
  note?: string;
}

/** Một ô của tuple/array trong cảnh "boxes" */
export interface BoxItem {
  /** Giá trị viết như trong code, vd `500`, `"Tháng 1"` */
  value: string;
  /** Kiểu riêng của ô (tuple); array dùng chung một kiểu nên thường bỏ trống */
  type?: string;
}

export type IntType =
  | 'i8' | 'i16' | 'i32' | 'i64' | 'i128' | 'isize'
  | 'u8' | 'u16' | 'u32' | 'u64' | 'u128' | 'usize';

/** Một file hiện ở thẻ code */
export interface SnippetDef {
  /** Tên hiện ở đầu thẻ code, vd "main.rs", "src/main.rs", "Cargo.toml" */
  file: string;
  src: string;
  /**
   * Mặc định 'rust': chạy trên Playground lúc build và kiểm tra `// @expect`.
   * File không phải Rust (vd 'toml') chỉ để xem: không chạy, không có nút "Thử sửa".
   */
  lang?: 'rust' | 'toml';
}

/** Một khung hàm trên stack của cảnh "memory" */
export interface MemFrame {
  fn: string;
  vars: MemVar[];
  /** Hàm đã chạy xong: khung sắp bị bỏ khỏi stack */
  done?: true;
}

/** Một biến trên stack của cảnh "memory" */
export interface MemVar {
  name: string;
  type?: string;
  mut?: true;
  /** Giá trị nằm ngay trên stack, vd "5" */
  value?: string;
  /** Con trỏ: `to` là id khối heap/binary hoặc id biến khác; offset/len/cap như trong code Rust */
  ptr?: { to: string; offset?: number; len?: number; cap?: number };
  /** moved: giá trị đã move đi; gone: hết scope; new: vừa tạo; changed: vừa đổi */
  state?: 'moved' | 'gone' | 'new' | 'changed';
  /** Id để con trỏ khác trỏ tới (mặc định là name) */
  id?: string;
}

/** Một khối dữ liệu (chuỗi ký tự) trên heap hoặc trong file chạy */
export interface MemBlock {
  id: string;
  /** Nội dung, mỗi ký tự một ô (một byte với chữ ASCII) */
  text: string;
  /** Số ô đã xin (capacity); thừa ra so với text thì vẽ ô trống */
  cap?: number;
  /** new: vừa cấp phát; freed: đã giải phóng (drop) */
  state?: 'new' | 'freed';
}

/** Một nhánh của cảnh "branch" */
export interface BranchArm {
  /** Điều kiện, vd "number % 4 == 0"; bỏ trống là nhánh else */
  cond?: string;
  /** Thân nhánh, vd 'println!("...")' */
  body: string;
}

export interface MatchArm {
  pattern: string;
  code: string;
}

/** Một dòng trong terminal của cảnh "io" */
export interface IoLine {
  text: string;
  /** Chữ người dùng gõ vào (kèm Enter) */
  input?: true;
  /** Phím tắt người dùng bấm (vd ctrl-C hiện thành ^C), không kèm Enter */
  key?: true;
  /** Dòng của stderr (vd thông báo panic) */
  err?: true;
}

/** Một biến trong bộ nhớ của cảnh "io" */
export interface IoVar {
  name: string;
  type?: string;
  mut?: true;
  /** Giá trị viết như trong code Rust, vd `5`, `""`, `"6\n"`. null = chưa có biến này. */
  value: string | null;
  /** Giá trị vừa đổi ở bước này */
  changed?: true;
  /** Đã bị một biến mới cùng tên che (shadowing) */
  shadowed?: true;
  /** Hằng số khai báo bằng `const` (mặc định là biến `let`) */
  kind?: 'let' | 'const';
  /** Nằm trong mấy lớp khối `{ }` con (0 = thân hàm) */
  depth?: number;
  /** Khối chứa nó đã kết thúc: biến không còn nữa */
  gone?: true;
  /** Số byte giá trị chiếm trong bộ nhớ: vẽ thành từng ô nhỏ */
  bytes?: number;
}

/** Một lệnh trong cảnh terminal của Cargo */
export interface TermEntry {
  /** Thư mục hiện tại hiện ở dấu nhắc, vd "~/projects/hello_cargo" */
  cwd: string;
  cmd: string;
  /** Output thật của lệnh (chạy trên máy, không viết tay) */
  out?: string;
}

export interface QuizOption {
  /** Hỗ trợ `code`, **đậm** */
  text: string;
  /** Đúng một đáp án có correct: true */
  correct?: true;
  /** Vì sao đáp án này đúng / sai: hiện ra sau khi chọn */
  why: string;
}

export interface QuizQuestion {
  question: string;
  /** Snippet minh hoạ hiện ở thẻ code (câu hỏi kiểu "chương trình này in gì?") */
  code?: { snippet: string; lines?: number[] };
  options: QuizOption[];
}

/** Các phần của một bài, theo thứ tự trình chiếu */
export type LessonPart = 'learn' | 'pitfall' | 'quiz' | 'exercise';

export const PART_LABEL: Record<LessonPart, string> = {
  learn: 'Bài học',
  pitfall: 'Bẫy lỗi',
  quiz: 'Trắc nghiệm',
  exercise: 'Bài tập',
};

export interface Note {
  kind: 'notice' | 'warn' | 'tip';
  text: string;
}

export interface Step {
  title: string;
  kind: StepKind;
  /** Mỗi phần tử là một đoạn văn. Hỗ trợ **đậm**, *nghiêng*, `code`. */
  body: string[];
  note?: Note;
  /** Thẻ code bên phải: snippet nào, sáng những dòng nào (đếm từ 1). Không có thì ẩn thẻ code. */
  code?: { snippet: string; lines?: number[] };
  scene: Scene;
  /** Bảng thông tin nhỏ trong thẻ bước */
  facts?: [string, string][];
}

export interface LessonDef {
  slug: string;
  number: number;
  title: string;
  /** Mục trong Rust Book, vd "ch01-02-hello-world" */
  book: string;
  /** Tên file hiển thị → nội dung file .rs (import ?raw) */
  snippets: Record<string, SnippetDef>;
  /** Phần bài học */
  steps: Step[];
  /**
   * Bẫy lỗi người học hay mắc (tuỳ bài): mỗi bẫy một bước kind 'pitfall',
   * thường dùng cảnh 'error' với code sai thật để sân khấu hiện lỗi rustc thật.
   */
  pitfalls?: Step[];
  /** Trắc nghiệm nhanh (tuỳ bài), thường 4 câu */
  quiz?: QuizQuestion[];
  /** Bài tập thực hành (tuỳ bài), 1–5 bài: mỗi bài một bước kind 'exercise' với cảnh 'challenge' */
  exercises?: Step[];
}

/** Một bước sau khi ghép các phần lại để trình chiếu */
export interface PlayStep extends Step {
  part: LessonPart;
  /** Thứ tự trong phần (đếm từ 1) và số bước của phần */
  partIndex: number;
  partTotal: number;
}
