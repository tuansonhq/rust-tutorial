import type { IoLine, IoVar, LessonDef, TermEntry } from '../types';
import cargoToml from './guessing-game.toml?raw';
import hello from './hello.rs?raw';
import guess from './guess.rs?raw';
import apples from './apples.rs?raw';
import noExpect from './no-expect.rs?raw';
import placeholders from './placeholders.rs?raw';
import fruitStart from './challenge-fruit-start.rs?raw';
import fruitSolution from './challenge-fruit-solution.rs?raw';
import noMut from './pitfall-no-mut.rs?raw';
import refNotMut from './pitfall-ref-not-mut.rs?raw';
import noUse from './pitfall-no-use.rs?raw';
import chainSemicolon from './pitfall-chain-semicolon.rs?raw';
import readTwice from './pitfall-read-twice.rs?raw';
import quizPlaceholder from './quiz-placeholder.rs?raw';
import exScoreStart from './ex-score-start.rs?raw';
import exScoreSolution from './ex-score-solution.rs?raw';
import exReadStart from './ex-read-start.rs?raw';
import exAreaStart from './ex-area-start.rs?raw';
import exAreaSolution from './ex-area-solution.rs?raw';
import exFullPathStart from './ex-full-path-start.rs?raw';
import exFullPathSolution from './ex-full-path-solution.rs?raw';

// Rust Playground không nhập được từ bàn phím, nên mọi terminal có người gõ số ở bài này
// là output thật chạy trên máy (cargo 1.100.1, trong terminal thật), chép nguyên văn.
// Chỉ đổi đường dẫn thư mục tạm lúc chạy thành /home/lan/projects cho dễ đọc.

const HOME = '~/projects';
const PRJ = '~/projects/guessing_game';
const ABS = '/home/lan/projects/guessing_game';

const T = {
  new: {
    cwd: HOME,
    cmd: 'cargo new guessing_game',
    out: [
      '    Creating binary (application) `guessing_game` package',
      'note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html',
    ].join('\n'),
  },
  cd: { cwd: HOME, cmd: 'cd guessing_game' },
  runHello: {
    cwd: PRJ,
    cmd: 'cargo run',
    out: [
      `   Compiling guessing_game v0.1.0 (${ABS})`,
      '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.18s',
      '     Running `target/debug/guessing_game`',
      'Hello, world!',
    ].join('\n'),
  },
  // Người chơi gõ 6 rồi Enter: số 6 hiện trên terminal vì terminal in lại phím vừa gõ
  runGuess: {
    cwd: PRJ,
    cmd: 'cargo run',
    out: [
      `   Compiling guessing_game v0.1.0 (${ABS})`,
      '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.19s',
      '     Running `target/debug/guessing_game`',
      'Đoán số!',
      'Hãy nhập số bạn đoán.',
      '6',
      'Bạn đoán: 6',
      '',
    ].join('\n'),
  },
} satisfies Record<string, TermEntry>;

/* Terminal của chương trình đoán số, qua từng giai đoạn */
const PROMPT: IoLine[] = [{ text: 'Đoán số!' }, { text: 'Hãy nhập số bạn đoán.' }];
const TYPED: IoLine[] = [...PROMPT, { text: '6', input: true }];
// Dòng trống cuối: guess chứa cả "\n" của phím Enter, println! lại xuống dòng thêm lần nữa
const PRINTED: IoLine[] = [...TYPED, { text: 'Bạn đoán: 6' }, { text: '' }];
// Input không phải UTF-8 (vd chuyển một file nhị phân vào): read_line trả về Err, expect dừng chương trình
const PANIC: IoLine[] = [
  ...PROMPT,
  { text: '', err: true },
  { text: "thread 'main' (813021) panicked at src/main.rs:12:10:", err: true },
  {
    text: 'Không đọc được dòng nhập: Error { kind: InvalidData, message: "stream did not contain valid UTF-8" }',
    err: true,
  },
  { text: 'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace', err: true },
];

const guessVar = (value: string | null, changed?: true): IoVar => ({ name: 'guess', type: 'String', mut: true, value, changed });
const READ = 'io::stdin().read_line(&mut guess)';

const lesson: LessonDef = {
  slug: '04-guessing-game-input',
  number: 4,
  title: 'Đoán số (1): nhận dự đoán từ bàn phím',
  book: 'ch02-00-guessing-game-tutorial',
  snippets: {
    toml: { file: 'Cargo.toml', src: cargoToml, lang: 'toml' },
    hello: { file: 'src/main.rs', src: hello },
    guess: { file: 'src/main.rs', src: guess },
    apples: { file: 'src/main.rs', src: apples },
    noExpect: { file: 'src/main.rs', src: noExpect },
    placeholders: { file: 'src/main.rs', src: placeholders },
    fruitStart: { file: 'src/main.rs', src: fruitStart },
    fruitSolution: { file: 'src/main.rs', src: fruitSolution },
    noMut: { file: 'src/main.rs', src: noMut },
    refNotMut: { file: 'src/main.rs', src: refNotMut },
    noUse: { file: 'src/main.rs', src: noUse },
    chainSemicolon: { file: 'src/main.rs', src: chainSemicolon },
    readTwice: { file: 'src/main.rs', src: readTwice },
    quizPlaceholder: { file: 'src/main.rs', src: quizPlaceholder },
    exScoreStart: { file: 'src/main.rs', src: exScoreStart },
    exScoreSolution: { file: 'src/main.rs', src: exScoreSolution },
    exReadStart: { file: 'src/main.rs', src: exReadStart },
    exAreaStart: { file: 'src/main.rs', src: exAreaStart },
    exAreaSolution: { file: 'src/main.rs', src: exAreaSolution },
    exFullPathStart: { file: 'src/main.rs', src: exFullPathStart },
    exFullPathSolution: { file: 'src/main.rs', src: exFullPathSolution },
  },
  steps: [
    {
      title: 'Trò chơi đoán số',
      kind: 'concept',
      body: [
        'Chương này làm một chương trình thật: máy nghĩ một số từ 1 đến 100, bạn đoán, máy báo *nhỏ quá* hay *lớn quá* cho tới khi bạn đoán trúng.',
        'Dọc đường sẽ gặp `let`, `match`, method, crate bên ngoài… Giờ chỉ cần biết dùng; các chương sau mới giải thích kỹ.',
      ],
      note: {
        kind: 'notice',
        text: 'Bài này làm **phần 1**: hỏi người chơi, đọc số họ gõ, rồi in lại. Bài 5 làm phần còn lại.',
      },
      scene: { type: 'io', term: PRINTED, vars: [guessVar('"6\\n"')] },
    },
    {
      title: 'Tạo project mới',
      kind: 'step',
      body: [
        'Vào thư mục `projects` đã tạo ở chương 1, dùng Cargo tạo project `guessing_game` rồi `cd` vào đó.',
        'Như Bài 3, Cargo dựng sẵn `Cargo.toml` và một chương trình Hello, world!. `cargo run` để chắc mọi thứ chạy được.',
      ],
      note: { kind: 'tip', text: 'Lúc làm trò chơi, cứ sửa một chút là `cargo run` thử ngay một lần.' },
      code: { snippet: 'toml' },
      scene: {
        type: 'cargo',
        tree: ['guessing_game/', 'guessing_game/Cargo.toml', 'guessing_game/src/', 'guessing_game/src/main.rs'],
        added: ['guessing_game/', 'guessing_game/Cargo.toml', 'guessing_game/src/', 'guessing_game/src/main.rs'],
        term: [T.new, T.cd, T.runHello],
      },
    },
    {
      title: 'Code phần 1',
      kind: 'concept',
      body: [
        'Thay toàn bộ `src/main.rs` bằng đoạn code bên phải. Chạy thử: chương trình in hai dòng, **dừng lại chờ** bạn gõ. Gõ `6` rồi Enter, nó in lại số vừa gõ.',
        'Code ngắn nhưng nhiều thứ mới. Các bước sau đi từng dòng một.',
      ],
      code: { snippet: 'guess' },
      scene: {
        type: 'cargo',
        tree: ['guessing_game/', 'guessing_game/Cargo.toml', 'guessing_game/src/', 'guessing_game/src/main.rs'],
        focus: ['guessing_game/src/main.rs'],
        term: [T.runGuess],
      },
    },
    {
      title: 'use std::io: lấy thư viện nhập/xuất',
      kind: 'concept',
      body: [
        'Thư viện chuẩn **std** đi kèm Rust. Một số thứ hay dùng (như `String`) nằm trong **prelude**, được đưa sẵn vào mọi chương trình.',
        'Module `io` (nhập/xuất) thì không có sẵn. Dòng `use std::io;` đưa nó vào, để từ đó gọi gọn là `io::…`.',
      ],
      code: { snippet: 'guess', lines: [1] },
      scene: {
        type: 'scope',
        prelude: ['String', 'Vec', 'Option', 'Result', 'Box'],
        modules: ['io', 'fs', 'env', 'collections', 'cmp', 'time'],
        used: ['io'],
      },
    },
    {
      title: 'Hai dòng đầu: hỏi người chơi',
      kind: 'concept',
      body: [
        '`fn main` là nơi chương trình bắt đầu. Hai lệnh `println!` in lời giới thiệu và lời mời nhập số, giống Bài 2.',
        'Chưa có biến nào: bộ nhớ bên phải còn trống.',
      ],
      code: { snippet: 'guess', lines: [3, 4, 6] },
      scene: { type: 'io', term: PROMPT },
    },
    {
      title: 'let: tạo biến',
      kind: 'concept',
      body: [
        '`let` tạo một **biến** và gắn giá trị cho nó. `let apples = 5;` tạo biến `apples` mang giá trị `5`.',
        'Biến trong Rust mặc định **không đổi được** (immutable): đã gắn `5` thì mãi là `5`.',
      ],
      note: { kind: 'notice', text: '`//` mở đầu một comment: Rust bỏ qua mọi thứ từ đó tới hết dòng.' },
      code: { snippet: 'apples', lines: [2] },
      scene: { type: 'io', term: [], vars: [{ name: 'apples', value: '5', changed: true }] },
    },
    {
      title: 'mut: biến đổi được',
      kind: 'concept',
      body: [
        'Muốn đổi giá trị về sau thì thêm `mut` trước tên biến: `let mut bananas = 5;`.',
        'Nhờ `mut`, dòng `bananas = bananas + 1;` gắn giá trị mới `6` cho nó. Bài 6 (chương 3) sẽ nói kỹ về biến và `mut`.',
      ],
      code: { snippet: 'apples', lines: [3, 4, 5] },
      scene: {
        type: 'io',
        term: [{ text: 'Táo: 5, chuối: 6' }],
        vars: [
          { name: 'apples', value: '5' },
          { name: 'bananas', mut: true, value: '6', changed: true },
        ],
      },
    },
    {
      title: 'String::new(): một chuỗi rỗng',
      kind: 'concept',
      body: [
        '`let mut guess = String::new();` tạo biến `guess` **đổi được**, giá trị là một `String` mới, rỗng.',
        '`String` là kiểu chuỗi của std, dài ra được, mã hoá UTF-8. Dấu `::` nghĩa là `new` là **associated function** của kiểu `String`: hàm gắn với kiểu đó. Nhiều kiểu có hàm `new` để tạo giá trị mới.',
      ],
      code: { snippet: 'guess', lines: [8] },
      scene: { type: 'io', term: PROMPT, vars: [guessVar('""', true)] },
    },
    {
      title: 'io::stdin(): cửa nhận bàn phím',
      kind: 'concept',
      body: [
        '`io::stdin()` trả về một *handle* tới **standard input**: nơi chữ bạn gõ trong terminal đi vào chương trình.',
        'Nếu không có `use std::io;` ở đầu file, vẫn gọi được bằng tên đầy đủ: `std::io::stdin()`.',
      ],
      code: { snippet: 'guess', lines: [10] },
      scene: { type: 'io', term: PROMPT, vars: [guessVar('""')], call: 'io::stdin()' },
    },
    {
      title: 'read_line(&mut guess): đọc một dòng',
      kind: 'step',
      body: [
        '`.read_line(&mut guess)` chờ bạn gõ, tới khi bấm Enter thì **nối thêm** cả dòng vừa gõ vào cuối `guess` (không xoá nội dung cũ).',
        'Gõ `6` rồi Enter, `guess` thành `"6\\n"`: có cả ký tự xuống dòng `\\n` của phím Enter.',
      ],
      note: {
        kind: 'notice',
        text: '`&` là **reference**: cho `read_line` dùng chung biến `guess` mà không phải chép ra bản khác. Reference mặc định cũng không đổi được, nên phải viết `&mut guess` để nó ghi vào được. Bài 17–18 (chương 4) sẽ học kỹ.',
      },
      code: { snippet: 'guess', lines: [10, 11] },
      scene: { type: 'io', term: TYPED, vars: [guessVar('"6\\n"', true)], call: READ, flow: 'in' },
    },
    {
      title: 'Result: thành công hay thất bại',
      kind: 'concept',
      body: [
        'Đọc từ bàn phím có thể hỏng, nên `read_line` trả về một giá trị kiểu `Result`. `Result` là một *enum*: một kiểu có vài **variant** (trạng thái) cố định.',
        '`Result` có hai variant: `Ok` (thành công, kèm kết quả) và `Err` (thất bại, kèm lý do). Đọc `"6\\n"` thành công trả về `Ok(2)`: đã đọc 2 byte.',
      ],
      note: { kind: 'tip', text: 'Enum được học kỹ ở Bài 24 (chương 6), `Result` ở Bài 37.' },
      code: { snippet: 'guess', lines: [10, 11] },
      scene: {
        type: 'io',
        term: TYPED,
        vars: [guessVar('"6\\n"')],
        call: READ,
        result: { value: 'Ok(2)', ok: true, then: '2' },
      },
    },
    {
      title: '.expect(): xử lý Result',
      kind: 'concept',
      body: [
        '`.expect("…")` gọi trên `Result`. Gặp `Ok` thì lấy giá trị bên trong ra (ở đây là `2`, ta không dùng tới). Gặp `Err` thì **dừng chương trình** và in câu bạn truyền vào.',
        'Ví dụ khi dữ liệu nhập không phải chữ UTF-8, `read_line` trả về `Err`: chương trình *panic* với đúng câu `Không đọc được dòng nhập`.',
      ],
      note: {
        kind: 'notice',
        text: 'Ba dòng `io::stdin()` `.read_line(…)` `.expect(…)` thật ra là **một câu lệnh**. Viết liền một dòng cũng được, nhưng tách dòng trước mỗi `.method()` cho dễ đọc.',
      },
      code: { snippet: 'guess', lines: [10, 11, 12] },
      scene: { type: 'io', term: PANIC, vars: [guessVar('""')], call: READ, result: { value: 'Err(…)', ok: false, then: 'panic!' } },
    },
    {
      title: 'Không gọi expect thì sao?',
      kind: 'read-error',
      body: [
        'Bỏ `.expect(…)` đi thì vẫn build được, nhưng Rust **cảnh báo** (`warning`, không phải `error`): bạn chưa xử lý `Result`, chương trình không biết làm gì nếu việc đọc thất bại.',
        '`note` giải thích: `Result` này có thể là `Err`, cần được xử lý.',
      ],
      note: {
        kind: 'warn',
        text: '`help` gợi ý `let _ = …` để bỏ qua cảnh báo: đó là giấu lỗi đi chứ không phải xử lý. Giờ dùng `expect`; cách xử lý lỗi đàng hoàng học ở chương 9 (Bài 36–39).',
      },
      code: { snippet: 'noExpect', lines: [10] },
      scene: { type: 'error', snippet: 'noExpect', focus: ['title', 'location', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Placeholder {}: in giá trị',
      kind: 'concept',
      body: [
        'Dòng cuối `println!("Bạn đoán: {guess}")` in nội dung `guess`. Cặp `{}` là chỗ giữ giá trị: in biến thì ghi tên biến vào giữa, như `{x}`.',
        'In kết quả của một biểu thức thì để `{}` trống, rồi ghi biểu thức sau chuỗi, cách nhau bằng dấu phẩy, theo đúng thứ tự các `{}`.',
      ],
      code: { snippet: 'placeholders', lines: [5] },
      scene: {
        type: 'io',
        term: [{ text: 'x = 5, còn y + 2 = 12' }],
        vars: [
          { name: 'x', value: '5' },
          { name: 'y', value: '10' },
        ],
        call: 'println!("x = {x}, còn y + 2 = {}", y + 2)',
        flow: 'out',
      },
    },
    {
      title: 'Thử thách: đếm trái cây',
      kind: 'challenge',
      body: [
        'Sửa dòng `println!` để in câu đầy đủ như khung *Cần in ra đúng*.',
        'Dùng `{apples}`, `{bananas}` cho hai biến, và một `{}` trống cho tổng `apples + bananas`.',
      ],
      code: { snippet: 'fruitStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng một dòng bên dưới; số tổng do Rust tính, không gõ tay.',
        starter: 'fruitStart',
        solution: 'fruitSolution',
        hints: [
          'Giữ nguyên `Có {apples} táo`, viết tiếp phần còn lại vào **cùng chuỗi**.',
          'Biến thì ghi thẳng tên vào ngoặc: `{bananas}`. Biểu thức thì để `{}` trống.',
          'Biểu thức đặt sau chuỗi, cách bằng dấu phẩy: `println!("… tổng cộng {} quả", apples + bananas);`',
        ],
      },
    },
    {
      title: 'Chạy thử phần 1',
      kind: 'result',
      body: [
        '`cargo run`, gõ `6`, Enter: chương trình in `Bạn đoán: 6`. Phần 1 xong: nhận được số từ bàn phím và in ra.',
        'Để ý **dòng trống** cuối cùng: `guess` là `"6\\n"`, nên in `guess` thì xuống dòng một lần, `println!` lại xuống dòng thêm lần nữa.',
      ],
      note: {
        kind: 'tip',
        text: 'Bài 5 sẽ bỏ `\\n` đi (bằng `trim`) để đổi chữ `"6"` thành số `6` mà so với số bí mật.',
      },
      code: { snippet: 'guess', lines: [14] },
      scene: { type: 'io', term: PRINTED, vars: [guessVar('"6\\n"')], call: 'println!("Bạn đoán: {guess}")', flow: 'out' },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Phần 1 của trò chơi dùng những thứ sau:'],
      facts: [
        ['use std::io;', 'Đưa module io của std vào'],
        ['let / let mut', 'Tạo biến; mut để đổi được'],
        ['String::new()', 'Chuỗi rỗng mới (associated function)'],
        ['read_line(&mut guess)', 'Nối dòng vừa gõ (cả \\n) vào guess'],
        ['Result + .expect()', 'Ok thì lấy giá trị, Err thì dừng'],
        ['{guess}, {}', 'In biến, in biểu thức'],
      ],
      note: { kind: 'tip', text: 'Bài sau: sinh số bí mật bằng crate `rand`, so sánh, và cho đoán nhiều lần.' },
      code: { snippet: 'guess' },
      scene: { type: 'io', term: PRINTED, vars: [guessVar('"6\\n"')] },
    },
  ],
  pitfalls: [
    {
      title: 'Quên mut khi tạo guess',
      kind: 'pitfall',
      body: [
        'Viết `let guess = String::new();`. `read_line` cần ghi vào `guess`, nhưng `guess` không đổi được, nên Rust báo `E0596`: không mượn (borrow) để sửa được.',
        '`help` chỉ đúng chỗ: thêm `mut` vào lúc tạo biến.',
      ],
      code: { snippet: 'noMut', lines: [4, 7] },
      scene: { type: 'error', snippet: 'noMut', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Viết &guess thay vì &mut guess',
      kind: 'pitfall',
      body: [
        'Có `let mut` rồi nhưng truyền `&guess`. `read_line` cần một reference *đổi được* (`&mut String`), bạn đưa reference *chỉ đọc* (`&String`), nên Rust báo sai kiểu `E0308`.',
        'Biến `mut` thôi chưa đủ: chỗ truyền vào cũng phải ghi `&mut`.',
      ],
      code: { snippet: 'refNotMut', lines: [7] },
      scene: { type: 'error', snippet: 'refNotMut', focus: ['title', 'caret', 'note', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Quên use std::io',
      kind: 'pitfall',
      body: [
        'Thiếu dòng `use std::io;` thì Rust không biết `io` là gì, báo `E0433`.',
        'Sửa bằng một trong hai cách: thêm `use std::io;` ở đầu file, hoặc gọi tên đầy đủ `std::io::stdin()`.',
      ],
      note: {
        kind: 'warn',
        text: 'Rust đưa ra mấy gợi ý `help` đoán theo tên gần giống: `i8`, `mio`, `no_std_io2`. Chỉ `use std::io;` là đúng; các gợi ý kia không liên quan.',
      },
      code: { snippet: 'noUse', lines: [4] },
      scene: { type: 'error', snippet: 'noUse', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Thêm ; vào giữa chuỗi method',
      kind: 'pitfall',
      body: [
        'Ba dòng `io::stdin()` `.read_line(…)` `.expect(…)` là **một** câu lệnh. Đặt `;` cuối mỗi dòng sẽ cắt nó làm ba: dòng thứ hai bắt đầu bằng `.`, Rust không hiểu.',
        'Chỉ đặt **một** dấu `;` ở cuối cả chuỗi, sau `.expect(…)`.',
      ],
      code: { snippet: 'chainSemicolon', lines: [6, 7, 8] },
      scene: { type: 'error', snippet: 'chainSemicolon', focus: ['title', 'location', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'read_line nối thêm, không ghi đè',
      kind: 'pitfall',
      body: [
        'Gọi `read_line` hai lần vào cùng một `guess`: gõ `6` rồi `7`. Lần 2 in ra **cả** `6` lẫn `7`, vì `read_line` nối dòng mới vào sau nội dung cũ.',
        'Muốn mỗi lần đọc một dòng mới thì tạo `String` mới cho mỗi lần đọc. Bài 5 sẽ làm vậy trong vòng lặp.',
      ],
      code: { snippet: 'readTwice', lines: [7, 9, 12, 14] },
      scene: {
        type: 'io',
        term: [
          { text: '6', input: true },
          { text: 'Lần 1: 6' },
          { text: '' },
          { text: '7', input: true },
          { text: 'Lần 2: 6' },
          { text: '7' },
          { text: '' },
        ],
        vars: [guessVar('"6\\n7\\n"', true)],
        call: READ,
        flow: 'in',
      },
    },
  ],
  quiz: [
    {
      question: 'Chạy chương trình đoán số, gõ `42` rồi Enter. Lúc đó `guess` chứa gì?',
      options: [
        { text: 'Số `42`', why: '`guess` là `String`, nên nó chứa chữ, không chứa số. Đổi sang số là việc của Bài 5.' },
        { text: 'Chuỗi `"42"`', why: 'Còn thiếu một ký tự: phím Enter cũng được đọc vào.' },
        { text: 'Chuỗi `"42\\n"`', correct: true, why: '`read_line` đọc cả ký tự xuống dòng `\\n` của phím Enter.' },
        { text: 'Chuỗi rỗng `""`', why: '`read_line` đã nối dòng vừa gõ vào `guess`, nên nó không còn rỗng.' },
      ],
    },
    {
      question: 'Vì sao phải viết `let mut guess` chứ không phải `let guess`?',
      options: [
        { text: 'Vì `String` luôn phải có `mut`', why: '`let s = String::new();` vẫn hợp lệ. Chỉ cần `mut` khi định sửa nó.' },
        {
          text: 'Vì `read_line` cần ghi dòng vừa gõ vào `guess`',
          correct: true,
          why: 'Biến mặc định không đổi được. `read_line` sửa nội dung `guess`, nên `guess` phải là `mut`.',
        },
        { text: 'Để `guess` in ra được bằng `println!`', why: 'In một biến không cần `mut`: in chỉ đọc, không sửa.' },
        { text: 'Để chương trình chạy nhanh hơn', why: '`mut` chỉ cho phép đổi giá trị, không liên quan tốc độ.' },
      ],
    },
    {
      question: '`read_line` trả về `Err`. Khi đó `.expect("Không đọc được dòng nhập")` làm gì?',
      options: [
        { text: 'Bỏ qua lỗi, chạy tiếp với `guess` rỗng', why: 'Đó là kiểu "nuốt lỗi". `expect` thì ngược lại: dừng hẳn.' },
        { text: 'Hỏi lại người chơi cho tới khi đọc được', why: '`expect` không tự thử lại. Muốn vậy phải tự viết vòng lặp.' },
        {
          text: 'Dừng chương trình (panic) và in câu `Không đọc được dòng nhập`',
          correct: true,
          why: 'Gặp `Err` thì `expect` panic kèm câu bạn truyền vào.',
        },
        { text: 'Báo lỗi lúc biên dịch', why: 'Lúc biên dịch chưa ai gõ gì. `Err` chỉ xảy ra khi chương trình chạy.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizPlaceholder', lines: [5] },
      options: [
        { text: '`3 + 4 = 7`', correct: true, why: '`{a}`, `{b}` in hai biến; `{}` trống lấy giá trị của `a + b` ghi sau dấu phẩy.' },
        { text: '`{a} + {b} = 7`', why: 'Tên biến trong ngoặc nhọn được thay bằng giá trị của nó, không in nguyên chữ.' },
        { text: '`3 + 4 = {}`', why: '`{}` trống được điền bằng biểu thức sau dấu phẩy, ở đây là `a + b`.' },
        { text: '`3 + 4 = a + b`', why: '`a + b` được tính ra `7` rồi mới điền vào `{}`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Điểm số đổi được',
      kind: 'exercise',
      body: [
        'Chương trình muốn đổi `score` từ `0` thành `10` nhưng không biên dịch được. Bấm **▶ Chạy** để xem lỗi, sửa rồi chạy lại.',
      ],
      code: { snippet: 'exScoreStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa **một chỗ** để chương trình in hai dòng bên dưới.',
        starter: 'exScoreStart',
        solution: 'exScoreSolution',
        hints: [
          'Đọc lỗi: Rust không cho gán giá trị thứ hai cho một biến không đổi được.',
          'Biến muốn đổi giá trị về sau thì lúc tạo phải có một từ khoá đặc biệt.',
          'Sửa dòng tạo biến thành `let mut score = 0;`.',
        ],
      },
    },
    {
      title: 'Sửa phần nhập số',
      kind: 'exercise',
      body: [
        'Code phần 1 bị gõ sai **hai chỗ**. Sửa cho chạy được.',
        'Rust Playground không gõ được từ bàn phím, nên `guess` rỗng và dòng cuối chỉ in `Bạn đoán: `.',
      ],
      code: { snippet: 'exReadStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để chương trình biên dịch được và in ba dòng bên dưới.',
        starter: 'exReadStart',
        solution: 'guess',
        hints: [
          'Rust báo lỗi `E0308` trước: `read_line` cần kiểu khác với kiểu bạn đưa vào. Đọc dòng `expected` và `found`.',
          'Chỗ truyền vào `read_line` phải là reference đổi được: `&mut guess`.',
          'Sửa xong lỗi đầu sẽ lộ lỗi thứ hai: `guess` chưa đổi được. Thêm `mut` vào `let guess`.',
        ],
      },
    },
    {
      title: 'Diện tích hình chữ nhật',
      kind: 'exercise',
      body: ['In thêm chiều cao và diện tích. Diện tích để Rust tính bằng `width * height`, không tính nhẩm rồi gõ số.'],
      code: { snippet: 'exAreaStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng 3 dòng bên dưới.',
        starter: 'exAreaStart',
        solution: 'exAreaSolution',
        hints: [
          'Chiều cao làm giống dòng chiều rộng: `{height}`.',
          'Diện tích là một biểu thức, nên dùng `{}` trống và ghi biểu thức sau dấu phẩy.',
          '`println!("Diện tích: {}", width * height);`',
        ],
      },
    },
    {
      title: 'Không dùng use',
      kind: 'exercise',
      body: [
        'Chương trình thiếu `use std::io;`. Hãy sửa mà **không thêm dòng `use`**: gọi `stdin` bằng tên đầy đủ.',
        'Playground không gõ được từ bàn phím, nên `name` rỗng và chương trình in `Bạn nhập: `.',
      ],
      code: { snippet: 'exFullPathStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để chương trình biên dịch được và in dòng bên dưới.',
        starter: 'exFullPathStart',
        solution: 'exFullPathSolution',
        hints: [
          'Lỗi `E0433`: Rust không biết `io` ở đâu ra.',
          '`io` là module nằm trong thư viện chuẩn `std`.',
          'Viết `std::io::stdin()` thay cho `io::stdin()`.',
        ],
      },
    },
  ],
};

export default lesson;
