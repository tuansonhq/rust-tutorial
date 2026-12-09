import type { IoLine, IoVar, LessonDef, MatchArm, Scene, TermEntry } from '../types';
import cargoRand from './cargo-rand.toml?raw';
import cargoLock from './cargo-lock.toml?raw';
import secret from './secret.rs?raw';
import compareFail from './compare-fail.rs?raw';
import parse from './parse.rs?raw';
import loopNoBreak from './loop.rs?raw';
import loopBreak from './loop-break.rs?raw';
import invalidInput from './invalid-input.rs?raw';
import final from './final.rs?raw';
import matchStart from './challenge-match-start.rs?raw';
import matchSolution from './challenge-match-solution.rs?raw';
import noTrim from './pitfall-no-trim.rs?raw';
import noType from './pitfall-no-type.rs?raw';
import stringOutside from './pitfall-string-outside.rs?raw';
import quizMatch from './quiz-match.rs?raw';
import exTrimStart from './ex-trim-start.rs?raw';
import exTrimSolution from './ex-trim-solution.rs?raw';
import exCompareStart from './ex-compare-start.rs?raw';
import exCompareSolution from './ex-compare-solution.rs?raw';
import exNoCrashStart from './ex-no-crash-start.rs?raw';
import exNoCrashSolution from './ex-no-crash-solution.rs?raw';
import exCountStart from './ex-count-start.rs?raw';
import exCountSolution from './ex-count-solution.rs?raw';

// Output Cargo và các lượt chơi ở bài này là output thật (cargo 1.100.1, rand 0.10.4), chạy trên máy:
// - lần build đầu dùng CARGO_HOME trống để thấy đủ các dòng tải crate như máy mới cài;
// - các lượt chơi chạy trong terminal thật (pty), gõ số như người chơi, chép nguyên văn.
// Số bí mật là ngẫu nhiên nên mỗi lượt một khác. Chỉ đổi đường dẫn thư mục tạm thành /home/lan/projects.
// Rust Playground không nhập được từ bàn phím, nên các snippet trò chơi dùng @stdin (chỉ kiểm tra biên dịch).

const PRJ = '~/projects/guessing_game';
const ABS = '/home/lan/projects/guessing_game';
const COMPILING = `   Compiling guessing_game v0.1.0 (${ABS})`;
const finished = (secs: string) => `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in ${secs}s`;
const RUNNING = '     Running `target/debug/guessing_game`';

const T = {
  build: {
    cwd: PRJ,
    cmd: 'cargo build',
    out: [
      '    Updating crates.io index',
      '     Locking 8 packages to highest Rust 1.100.1 compatible versions',
      ' Downloading crates ...',
      '  Downloaded getrandom v0.4.4',
      '  Downloaded cfg-if v1.0.5',
      '  Downloaded cpufeatures v0.3.1',
      '  Downloaded rand_core v0.10.1',
      '  Downloaded chacha20 v0.10.2',
      '  Downloaded rand v0.10.4',
      '  Downloaded libc v0.2.191',
      '   Compiling libc v0.2.191',
      '   Compiling cfg-if v1.0.5',
      '   Compiling rand_core v0.10.1',
      '   Compiling getrandom v0.4.4',
      '   Compiling cpufeatures v0.3.1',
      '   Compiling chacha20 v0.10.2',
      '   Compiling rand v0.10.4',
      COMPILING,
      'warning: unused dependency `rand`',
      ' --> Cargo.toml:7:1',
      '  |',
      '7 | rand = "0.10.1"',
      '  | ^^^^^^^^^^^^^^^',
      '  |',
      '  = note: `cargo::unused_dependencies` is set to `warn` by default',
      'help: consider removing the dependency on `rand`',
      'warning: `guessing_game` (manifest) generated 1 warning',
      finished('4.12'),
    ].join('\n'),
  },
  update: {
    cwd: PRJ,
    cmd: 'cargo update',
    out: ['    Updating crates.io index', '     Locking 0 packages to highest Rust 1.100.1 compatible versions'].join('\n'),
  },
  runSecret: {
    cwd: PRJ,
    cmd: 'cargo run',
    out: [COMPILING, finished('0.13'), RUNNING, 'Đoán số!', 'Số bí mật là: 77', 'Hãy nhập số bạn đoán.', '4', 'Bạn đoán: 4', ''].join(
      '\n',
    ),
  },
  runSecretAgain: {
    cwd: PRJ,
    cmd: 'cargo run',
    out: [finished('0.02'), RUNNING, 'Đoán số!', 'Số bí mật là: 87', 'Hãy nhập số bạn đoán.', '5', 'Bạn đoán: 5', ''].join('\n'),
  },
  noRand: {
    cwd: PRJ,
    cmd: 'cargo build',
    out: [
      COMPILING,
      'error[E0433]: cannot find module or crate `rand` in this scope',
      ' --> src/main.rs:3:5',
      '  |',
      '3 | use rand::prelude::*;',
      '  |     ^^^^ use of unresolved module or unlinked crate `rand`',
      '  |',
      '  = help: if you wanted to use a crate named `rand`, use `cargo add rand` to add it to your `Cargo.toml`',
      '',
      'error[E0433]: cannot find module or crate `rand` in this scope',
      ' --> src/main.rs:8:25',
      '  |',
      '8 |     let secret_number = rand::rng().random_range(1..=100);',
      '  |                         ^^^^ use of unresolved module or unlinked crate `rand`',
      '  |',
      '  = help: if you wanted to use a crate named `rand`, use `cargo add rand` to add it to your `Cargo.toml`',
      '',
      'For more information about this error, try `rustc --explain E0433`.',
      'error: could not compile `guessing_game` (bin "guessing_game") due to 2 previous errors',
    ].join('\n'),
  },
} satisfies Record<string, TermEntry>;

/**
 * Lượt chơi thật, chỉ phần chương trình in ra (bỏ các dòng của Cargo).
 * Dòng bắt đầu bằng "> " là chữ người chơi gõ, "! " là stderr (thông báo panic).
 */
function tty(...lines: string[]): IoLine[] {
  return lines.map((l) =>
    l.startsWith('> ') ? { text: l.slice(2), input: true } : l.startsWith('! ') ? { text: l.slice(2), err: true } : { text: l },
  );
}
const PANIC_NOTE = '! note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace';

const PLAY = {
  secret: tty('Đoán số!', 'Số bí mật là: 77', 'Hãy nhập số bạn đoán.', '> 4', 'Bạn đoán: 4', ''),
  parse: tty('Đoán số!', 'Số bí mật là: 65', 'Hãy nhập số bạn đoán.', '>   76', 'Bạn đoán: 76', 'Lớn quá!'),
  loop: tty(
    'Đoán số!',
    'Số bí mật là: 28',
    'Hãy nhập số bạn đoán.',
    '> 15',
    'Bạn đoán: 15',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 45',
    'Bạn đoán: 45',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 28',
    'Bạn đoán: 28',
    'Bạn thắng!',
    'Hãy nhập số bạn đoán.',
    '> quit',
    '! ',
    "! thread 'main' (1231697) panicked at src/main.rs:22:47:",
    '! Hãy gõ một số!: ParseIntError { kind: InvalidDigit }',
    PANIC_NOTE,
  ),
  loopBreak: tty(
    'Đoán số!',
    'Số bí mật là: 51',
    'Hãy nhập số bạn đoán.',
    '> 38',
    'Bạn đoán: 38',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 68',
    'Bạn đoán: 68',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 51',
    'Bạn đoán: 51',
    'Bạn thắng!',
  ),
  invalid: tty(
    'Đoán số!',
    'Số bí mật là: 35',
    'Hãy nhập số bạn đoán.',
    '> 22',
    'Bạn đoán: 22',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 52',
    'Bạn đoán: 52',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> foo',
    'Hãy nhập số bạn đoán.',
    '> 35',
    'Bạn đoán: 35',
    'Bạn thắng!',
  ),
  // Bản cuối không in số bí mật; người chơi đoán kiểu chia đôi
  final: tty(
    'Đoán số!',
    'Hãy nhập số bạn đoán.',
    '> 50',
    'Bạn đoán: 50',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 25',
    'Bạn đoán: 25',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 12',
    'Bạn đoán: 12',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 6',
    'Bạn đoán: 6',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 9',
    'Bạn đoán: 9',
    'Lớn quá!',
    'Hãy nhập số bạn đoán.',
    '> 7',
    'Bạn đoán: 7',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 8',
    'Bạn đoán: 8',
    'Bạn thắng!',
  ),
  noTrim: tty(
    'Đoán số!',
    'Số bí mật là: 73',
    'Hãy nhập số bạn đoán.',
    '> 76',
    '! ',
    "! thread 'main' (1232635) panicked at src/main.rs:21:36:",
    '! Hãy gõ một số!: ParseIntError { kind: InvalidDigit }',
    PANIC_NOTE,
  ),
  // Người chơi gõ 19, 49, 32, 32 rồi đành bấm Ctrl+C
  stringOutside: tty(
    'Đoán số!',
    'Số bí mật là: 32',
    'Hãy nhập số bạn đoán.',
    '> 19',
    'Bạn đoán: 19',
    'Nhỏ quá!',
    'Hãy nhập số bạn đoán.',
    '> 49',
    'Hãy nhập số bạn đoán.',
    '> 32',
    'Hãy nhập số bạn đoán.',
    '> 32',
    'Hãy nhập số bạn đoán.',
    '^C',
  ),
};

const P = 'guessing_game/';
const TREE = [P, `${P}Cargo.toml`, `${P}src/`, `${P}src/main.rs`];
const TREE_LOCK = [P, `${P}Cargo.lock`, `${P}Cargo.toml`, `${P}src/`, `${P}src/main.rs`, `${P}target/`];
const cargo = (tree: string[], term: TermEntry[], extra: { added?: string[]; focus?: string[] } = {}): Scene => ({
  type: 'cargo',
  tree,
  term,
  ...extra,
});

const ORDERING_ARMS: MatchArm[] = [
  { pattern: 'Ordering::Less', code: 'println!("Nhỏ quá!")' },
  { pattern: 'Ordering::Greater', code: 'println!("Lớn quá!")' },
  { pattern: 'Ordering::Equal', code: 'println!("Bạn thắng!")' },
];
const cmpScene = (checked: number, matched?: number, shows?: string): Scene => ({
  type: 'match',
  given: 'guess = 50, secret_number = 38',
  expr: 'guess.cmp(&secret_number)',
  value: 'Ordering::Greater',
  arms: ORDERING_ARMS,
  checked,
  matched,
  shows,
});

const strGuess = (value: string, extra: Partial<IoVar> = {}): IoVar => ({ name: 'guess', type: 'String', mut: true, value, ...extra });
const numGuess = (value: string | null, extra: Partial<IoVar> = {}): IoVar => ({ name: 'guess', type: 'u32', value, ...extra });
const secretVar = (value: string, type = 'u32'): IoVar => ({ name: 'secret_number', type, value });

const lesson: LessonDef = {
  slug: '05-guessing-game-loop',
  number: 5,
  title: 'Đoán số (2): số bí mật, so sánh, vòng lặp',
  book: 'ch02-00-guessing-game-tutorial',
  snippets: {
    toml: { file: 'Cargo.toml', src: cargoRand, lang: 'toml' },
    lock: { file: 'Cargo.lock (trích)', src: cargoLock, lang: 'toml' },
    secret: { file: 'src/main.rs', src: secret },
    compareFail: { file: 'src/main.rs', src: compareFail },
    parse: { file: 'src/main.rs', src: parse },
    loop: { file: 'src/main.rs', src: loopNoBreak },
    loopBreak: { file: 'src/main.rs', src: loopBreak },
    invalid: { file: 'src/main.rs', src: invalidInput },
    final: { file: 'src/main.rs', src: final },
    matchStart: { file: 'src/main.rs', src: matchStart },
    matchSolution: { file: 'src/main.rs', src: matchSolution },
    noTrim: { file: 'src/main.rs', src: noTrim },
    noType: { file: 'src/main.rs', src: noType },
    stringOutside: { file: 'src/main.rs', src: stringOutside },
    quizMatch: { file: 'src/main.rs', src: quizMatch },
    exTrimStart: { file: 'src/main.rs', src: exTrimStart },
    exTrimSolution: { file: 'src/main.rs', src: exTrimSolution },
    exCompareStart: { file: 'src/main.rs', src: exCompareStart },
    exCompareSolution: { file: 'src/main.rs', src: exCompareSolution },
    exNoCrashStart: { file: 'src/main.rs', src: exNoCrashStart },
    exNoCrashSolution: { file: 'src/main.rs', src: exNoCrashSolution },
    exCountStart: { file: 'src/main.rs', src: exCountStart },
    exCountSolution: { file: 'src/main.rs', src: exCountSolution },
  },
  steps: [
    {
      title: 'Hoàn thiện trò chơi',
      kind: 'concept',
      body: [
        'Bài 4 đã đọc được số người chơi gõ. Bài này làm nốt: **sinh số bí mật**, **so sánh** với số đoán, cho **đoán nhiều lần** tới khi trúng, và **không sập** khi gõ bậy.',
        'Bên trái là một ván chơi thật với bản hoàn chỉnh. Đoán kiểu chia đôi thì 7 lượt là trúng.',
      ],
      scene: { type: 'io', term: PLAY.final, vars: [secretVar('8'), numGuess('8')] },
    },
    {
      title: 'Crate rand',
      kind: 'concept',
      body: [
        'Thư viện chuẩn của Rust chưa có hàm sinh số ngẫu nhiên. Đội Rust làm riêng một **crate** tên `rand` cho việc này.',
        'Project của bạn là *binary crate*: chạy được. `rand` là *library crate*: không tự chạy, chỉ để chương trình khác dùng. Khai báo nó dưới mục `[dependencies]` trong `Cargo.toml`.',
      ],
      code: { snippet: 'toml', lines: [6, 7] },
      scene: cargo(TREE, [], { focus: [`${P}Cargo.toml`] }),
    },
    {
      title: 'Số phiên bản "0.10.1"',
      kind: 'concept',
      body: [
        'Cargo hiểu số phiên bản theo **Semantic Versioning** (SemVer). Viết `"0.10.1"` thật ra là `^0.10.1`: chấp nhận mọi bản **từ 0.10.1 tới dưới 0.11.0**.',
        'Các bản trong khoảng đó được coi là dùng được với code của bạn. Bản 0.11.0 trở đi có thể đổi cách dùng, nên Cargo không tự lấy.',
      ],
      facts: [
        ['0.10.1, 0.10.4, 0.10.9', 'Được dùng'],
        ['0.11.0', 'Không: khác số giữa'],
        ['0.9.9', 'Không: cũ hơn 0.10.1'],
        ['1.0.0', 'Không'],
      ],
      code: { snippet: 'toml', lines: [7] },
      scene: cargo(TREE, [], { focus: [`${P}Cargo.toml`] }),
    },
    {
      title: 'cargo build tải crate về',
      kind: 'step',
      body: [
        'Chưa sửa code, chạy `cargo build`. Cargo cập nhật danh mục crate từ **crates.io**, chọn phiên bản, tải `rand` **và các crate mà `rand` cần**, biên dịch chúng, rồi mới tới project của bạn.',
        'Để ý: bạn ghi `0.10.1` nhưng Cargo lấy `rand v0.10.4`, bản mới nhất còn hợp với `^0.10.1`.',
      ],
      note: {
        kind: 'notice',
        text: 'Dòng `warning: unused dependency` là Cargo nhắc: đã khai báo `rand` mà code chưa dùng. Lát nữa dùng thì cảnh báo hết. Máy bạn có thể ra số phiên bản và thứ tự dòng hơi khác.',
      },
      code: { snippet: 'toml', lines: [7] },
      scene: cargo(TREE_LOCK, [T.build], { added: [`${P}Cargo.lock`, `${P}target/`] }),
    },
    {
      title: 'Cargo.lock: build lần nào cũng như nhau',
      kind: 'concept',
      body: [
        'Lần build đầu, Cargo ghi phiên bản chính xác của từng crate vào `Cargo.lock`. Các lần sau nó dùng đúng các bản đó, không chọn lại.',
        'Nhờ vậy tuần sau `rand` ra bản mới (lỡ có lỗi) thì project vẫn build y như hôm nay. Vì quan trọng như thế, `Cargo.lock` thường được commit vào git cùng code.',
      ],
      code: { snippet: 'lock', lines: [7, 8, 9] },
      scene: cargo(TREE_LOCK, [T.build], { focus: [`${P}Cargo.lock`] }),
    },
    {
      title: 'cargo update: nâng phiên bản',
      kind: 'concept',
      body: [
        'Muốn lấy bản mới thì chạy `cargo update`: Cargo bỏ qua `Cargo.lock`, chọn lại bản mới nhất **vẫn hợp với `Cargo.toml`**, rồi ghi lại vào `Cargo.lock`.',
        'Hôm nay chưa có gì mới nên nó khoá `0` crate. Ra bản 0.10.5 thì `update` lấy; ra 0.11.0 thì không, phải tự sửa số trong `Cargo.toml`.',
      ],
      note: { kind: 'tip', text: 'Cargo và crates.io còn nhiều thứ nữa, học ở chương 14 (Bài 61–64).' },
      code: { snippet: 'toml', lines: [7] },
      scene: cargo(TREE_LOCK, [T.build, T.update], { focus: [`${P}Cargo.lock`, `${P}Cargo.toml`] }),
    },
    {
      title: 'Sinh số bí mật',
      kind: 'step',
      body: [
        '`use rand::prelude::*;` đưa các thứ hay dùng của `rand` vào chương trình. `rand::rng()` trả về bộ sinh số ngẫu nhiên, method `random_range(1..=100)` lấy một số trong khoảng đó.',
        '`random_range` đến từ trait `RngExt` nằm trong `rand::prelude`, nên thiếu dòng `use` là không gọi được. Tạm in số bí mật ra để thử; bản cuối sẽ xoá dòng này.',
      ],
      note: {
        kind: 'tip',
        text: 'Không ai thuộc lòng crate nào có gì. `cargo doc --open` dựng tài liệu của mọi crate project đang dùng rồi mở trong trình duyệt.',
      },
      code: { snippet: 'secret', lines: [3, 8, 10] },
      scene: {
        type: 'io',
        term: PLAY.secret,
        vars: [{ name: 'secret_number', value: '77', changed: true }, strGuess('"4\\n"')],
        call: 'rand::rng().random_range(1..=100)',
      },
    },
    {
      title: '1..=100: khoảng có cả hai đầu',
      kind: 'concept',
      body: [
        '`1..=100` là một **range** lấy cả `1` lẫn `100`. Còn `1..100` thì **không có** `100`.',
        'Chạy thử vài lần: mỗi lần một số bí mật khác. Lần thứ hai không có dòng `Compiling` vì code không đổi.',
      ],
      code: { snippet: 'secret', lines: [8] },
      scene: cargo(TREE_LOCK, [T.runSecret, T.runSecretAgain], { focus: [`${P}src/main.rs`] }),
    },
    {
      title: 'So sánh: cmp và Ordering',
      kind: 'concept',
      body: [
        '`use std::cmp::Ordering;` đưa vào enum `Ordering`, có ba variant: `Less`, `Greater`, `Equal`, ba kết quả có thể khi so hai giá trị.',
        '`guess.cmp(&secret_number)` so `guess` với `secret_number` và trả về một trong ba variant đó. Biểu thức `match` chọn việc cần làm theo variant nhận được.',
      ],
      code: { snippet: 'compareFail', lines: [1, 23, 24, 25, 26, 27] },
      scene: cmpScene(0),
    },
    {
      title: 'match thử arm đầu tiên',
      kind: 'step',
      body: [
        '`match` gồm các **arm**: mỗi arm là một *pattern* và đoạn code chạy khi khớp. Rust thử từng arm **từ trên xuống**.',
        'Ví dụ đoán `50`, số bí mật `38`: `cmp` trả về `Ordering::Greater`. Arm đầu là `Ordering::Less`: không khớp, bỏ qua code của nó.',
      ],
      code: { snippet: 'compareFail', lines: [24] },
      scene: cmpScene(1),
    },
    {
      title: 'Khớp thì chạy và dừng',
      kind: 'result',
      body: [
        'Arm thứ hai `Ordering::Greater` khớp: chạy `println!("Lớn quá!")`.',
        '`match` **dừng ngay ở arm khớp đầu tiên**, nên arm `Ordering::Equal` không được xét tới.',
      ],
      note: { kind: 'tip', text: '`match` và pattern học kỹ ở Bài 25 (chương 6) và Bài 86–87 (chương 19).' },
      code: { snippet: 'compareFail', lines: [25] },
      scene: cmpScene(2, 1, 'Lớn quá!'),
    },
    {
      title: 'Thử thách: đủ ba trường hợp',
      kind: 'challenge',
      body: [
        '`match` phía trên bị thiếu một arm. Bấm **▶ Chạy** để xem Rust nói gì, rồi bổ sung cho đủ.',
        'Ở đây `guess` và `secret_number` là số cho sẵn, không cần gõ phím.',
      ],
      code: { snippet: 'matchStart' },
      scene: {
        type: 'challenge',
        goal: 'Thêm arm còn thiếu để chương trình biên dịch được và in đúng dòng bên dưới.',
        starter: 'matchStart',
        solution: 'matchSolution',
        hints: [
          'Rust báo lỗi `E0004`: `match` phải xử lý **mọi** variant có thể có. Đọc xem variant nào chưa có arm.',
          '`Ordering` có ba variant: `Less`, `Greater`, `Equal`. Code mới có hai.',
          'Thêm dòng `Ordering::Greater => println!("Lớn quá!"),` vào giữa hai arm đang có.',
        ],
      },
    },
    {
      title: 'Chưa biên dịch được: khác kiểu',
      kind: 'read-error',
      body: [
        'Ghép `match` vào trò chơi thì Rust báo `E0308` (mismatched types): `cmp` cần `&String` (vì `guess` là `String`) nhưng nhận `&{integer}`: một số nguyên chưa chốt kiểu, mặc định là `i32`.',
        'Rust có kiểu **tĩnh** và **chặt**: không so chữ với số được. Phải đổi chữ người chơi gõ thành số trước.',
      ],
      note: {
        kind: 'warn',
        text: 'Lỗi còn kèm một `note` và một `help` nhắc tới `Iterator::cmp`. Bỏ qua chúng: gọi method khác không giải quyết được chuyện chữ với số.',
      },
      code: { snippet: 'compareFail', lines: [23] },
      scene: { type: 'error', snippet: 'compareFail', focus: ['title', 'location', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Shadowing: dùng lại tên guess',
      kind: 'concept',
      body: [
        'Thêm dòng `let guess: u32 = guess.trim().parse().expect("Hãy gõ một số!");`. Đã có biến `guess` rồi, nhưng Rust cho tạo biến mới **cùng tên**: biến mới **che** (*shadow*) biến cũ.',
        'Hay dùng khi đổi một giá trị sang kiểu khác: khỏi phải đặt hai tên `guess_str` và `guess`. Bài 6 (chương 3) nói kỹ về shadowing.',
      ],
      code: { snippet: 'parse', lines: [21] },
      scene: {
        type: 'io',
        term: PLAY.parse.slice(0, 4),
        vars: [strGuess('"  76\\n"', { shadowed: true }), numGuess('76', { changed: true })],
      },
    },
    {
      title: 'trim: bỏ khoảng trắng hai đầu',
      kind: 'concept',
      body: [
        '`guess` bên phải dấu `=` là `String` cũ. `.trim()` cắt khoảng trắng ở **đầu và cuối**, kể cả `\\n` của phím Enter (trên Windows là `\\r\\n`).',
        'Người chơi gõ `  76` rồi Enter: `"  76\\n"` thành `"76"`. Chỉ khi còn toàn chữ số mới đổi sang số được.',
      ],
      code: { snippet: 'parse', lines: [21] },
      scene: {
        type: 'io',
        term: PLAY.parse.slice(0, 4),
        vars: [strGuess('"  76\\n"')],
        call: 'guess.trim()  →  "76"',
      },
    },
    {
      title: 'parse: đổi chữ thành số',
      kind: 'concept',
      body: [
        '`.parse()` đổi chuỗi sang kiểu khác. `let guess: u32` (dấu `:` để **ghi kiểu**) cho Rust biết cần đổi sang `u32`: số nguyên không âm 32 bit, hợp với số nhỏ dương.',
        'Chuỗi như `A👍%` không thể là số, nên `parse` trả về `Result`. Vẫn dùng `.expect`: `Err` thì dừng chương trình với câu `Hãy gõ một số!`.',
      ],
      note: {
        kind: 'notice',
        text: '`guess` là `u32` và được so với `secret_number`, nên Rust **suy ra** `secret_number` cũng là `u32`. Giờ hai bên cùng kiểu, so được. Các kiểu số học ở Bài 7.',
      },
      code: { snippet: 'parse', lines: [9, 21, 25] },
      scene: {
        type: 'io',
        term: PLAY.parse.slice(0, 4),
        vars: [secretVar('65'), strGuess('"  76\\n"', { shadowed: true }), numGuess('76', { changed: true })],
        call: 'guess.trim().parse()',
        result: { value: 'Ok(76)', ok: true, then: '76' },
      },
    },
    {
      title: 'Chạy thử: so sánh được rồi',
      kind: 'result',
      body: [
        'Gõ `  76` (có dấu cách phía trước): `trim` bỏ hết, chương trình vẫn hiểu là `76`. Số bí mật lần này là `65`, nên in `Lớn quá!`.',
        'Thử thêm vài lần: đoán trúng, đoán lớn, đoán nhỏ. Có điều mỗi lần chạy chỉ được đoán **một lần**.',
      ],
      code: { snippet: 'parse', lines: [23, 25, 26, 27, 28, 29] },
      scene: {
        type: 'io',
        term: PLAY.parse,
        vars: [secretVar('65'), strGuess('"  76\\n"', { shadowed: true }), numGuess('76')],
        call: 'guess.cmp(&secret_number)',
        result: { value: 'Ordering::Greater', ok: true, then: 'Lớn quá!', via: 'match' },
      },
    },
    {
      title: 'loop: đoán nhiều lần',
      kind: 'step',
      body: [
        '`loop` tạo **vòng lặp vô tận**. Chuyển mọi thứ từ lời mời nhập số trở xuống vào trong `loop { … }` (thụt vào thêm 4 dấu cách) là đoán được mãi.',
        'Mãi thật: đoán trúng rồi nó vẫn hỏi tiếp. Cách thoát duy nhất là gõ chữ không phải số cho `parse` thất bại, hoặc bấm Ctrl+C.',
      ],
      note: { kind: 'tip', text: '`loop`, `while`, `for` học kỹ ở Bài 12.' },
      code: { snippet: 'loop', lines: [13, 22, 31] },
      scene: { type: 'io', term: PLAY.loop, vars: [secretVar('28')] },
    },
    {
      title: 'break: thắng thì thoát',
      kind: 'step',
      body: [
        'Thêm `break;` sau `println!("Bạn thắng!")`: đoán trúng thì **thoát vòng lặp**. `loop` là phần cuối của `main`, nên thoát vòng lặp cũng là kết thúc chương trình.',
        'Arm có nhiều câu lệnh thì bọc chúng trong `{ }`.',
      ],
      code: { snippet: 'loopBreak', lines: [29, 30, 31, 32] },
      scene: { type: 'io', term: PLAY.loopBreak, vars: [secretVar('51'), numGuess('51')] },
    },
    {
      title: 'Gõ bậy thì hỏi lại',
      kind: 'concept',
      body: [
        'Thay `.expect(…)` bằng `match` trên `Result` của `parse`: **xử lý** lỗi chứ không để chương trình sập. `Ok(num)` khớp khi đổi được: lấy `num` làm giá trị của `guess`.',
        'Gõ `foo` thì `parse` trả về `Err`. `Err(_)` khớp mọi lỗi (`_` nghĩa là *gì cũng được*), chạy `continue`: bỏ phần còn lại, sang **vòng lặp tiếp theo**, hỏi lại.',
      ],
      code: { snippet: 'invalid', lines: [22, 23, 24, 25] },
      scene: {
        type: 'match',
        given: 'guess = "foo\\n"',
        expr: 'guess.trim().parse()',
        value: 'Err(ParseIntError { kind: InvalidDigit })',
        arms: [
          { pattern: 'Ok(num)', code: 'num' },
          { pattern: 'Err(_)', code: 'continue' },
        ],
        checked: 2,
        matched: 1,
        shows: 'continue: quay lại đầu vòng lặp',
      },
    },
    {
      title: 'Chạy thử: foo bị bỏ qua',
      kind: 'result',
      body: [
        'Gõ `foo`: chương trình không sập, không in `Bạn đoán`, chỉ hỏi lại. Đoán trúng `35` thì thắng và thoát.',
      ],
      code: { snippet: 'invalid', lines: [22, 23, 24, 25] },
      scene: { type: 'io', term: PLAY.invalid, vars: [secretVar('35'), numGuess('35')] },
    },
    {
      title: 'Bản hoàn chỉnh',
      kind: 'result',
      body: [
        'Việc cuối: **xoá dòng in số bí mật**, không thì chẳng còn gì để đoán. Đây là code hoàn chỉnh của trò chơi.',
        'Bạn đã dùng `let`, `match`, method, associated function, crate bên ngoài… Các chương sau sẽ học kỹ từng thứ.',
      ],
      code: { snippet: 'final' },
      scene: { type: 'io', term: PLAY.final, vars: [secretVar('8'), numGuess('8')] },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Phần 2 của trò chơi dùng những thứ sau:'],
      facts: [
        ['rand = "0.10.1"', 'Thêm crate; SemVer ^0.10.1'],
        ['Cargo.lock / cargo update', 'Giữ nguyên / nâng phiên bản crate'],
        ['random_range(1..=100)', 'Số ngẫu nhiên từ 1 tới 100'],
        ['cmp → Ordering', 'Less, Greater, Equal'],
        ['match', 'Chạy arm khớp đầu tiên, phải đủ mọi trường hợp'],
        ['let guess: u32 = …', 'Shadowing + ghi kiểu'],
        ['trim().parse()', 'Bỏ khoảng trắng, đổi chữ thành số'],
        ['loop / break / continue', 'Lặp mãi / thoát / sang vòng sau'],
      ],
      note: { kind: 'tip', text: 'Bài sau (chương 3): biến, `mut`, hằng số và shadowing kỹ hơn.' },
      code: { snippet: 'final' },
      scene: { type: 'io', term: PLAY.final, vars: [secretVar('8'), numGuess('8')] },
    },
  ],
  pitfalls: [
    {
      title: 'Quên khai báo rand trong Cargo.toml',
      kind: 'pitfall',
      body: [
        'Viết `use rand::prelude::*;` mà `Cargo.toml` chưa có dòng `rand = …`: Rust không biết `rand` ở đâu, báo `E0433` ở **mỗi chỗ** dùng `rand`.',
        'Dòng `help` chỉ cách: `cargo add rand` tự thêm crate vào `Cargo.toml`. Thêm tay dòng `rand = "0.10.1"` dưới `[dependencies]` cũng được.',
      ],
      code: { snippet: 'secret', lines: [3, 8] },
      scene: cargo(TREE_LOCK, [T.noRand], { focus: [`${P}Cargo.toml`] }),
    },
    {
      title: 'Quên trim trước parse',
      kind: 'pitfall',
      body: [
        'Viết `guess.parse()` thiếu `.trim()`. Người chơi gõ `76` rồi Enter, chuỗi là `"76\\n"`. Ký tự `\\n` không phải chữ số, nên `parse` thất bại và chương trình panic với `InvalidDigit`.',
        'Code vẫn biên dịch được: lỗi chỉ lộ ra **lúc chạy**. Luôn `trim()` chữ đọc từ bàn phím trước khi `parse`.',
      ],
      code: { snippet: 'noTrim', lines: [21] },
      scene: {
        type: 'io',
        term: PLAY.noTrim,
        vars: [secretVar('73'), strGuess('"76\\n"')],
        call: 'guess.parse()',
        result: { value: 'Err(InvalidDigit)', ok: false, then: 'panic!' },
      },
    },
    {
      title: 'Không ghi kiểu cho guess',
      kind: 'pitfall',
      body: [
        'Viết `let guess = guess.trim().parse()…` thiếu `: u32`. `parse` đổi được sang nhiều kiểu, Rust không biết bạn muốn kiểu nào, nên báo `E0282`: cần chú thích kiểu (*type annotations needed*).',
        'Ghi rõ kiểu: `let guess: u32 = …`.',
      ],
      code: { snippet: 'noType', lines: [21] },
      scene: { type: 'error', snippet: 'noType', focus: ['title', 'location', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Quên break',
      kind: 'pitfall',
      body: [
        '`loop` không tự dừng. Không có `break` trong arm `Ordering::Equal` thì đoán trúng xong game vẫn hỏi tiếp, chỉ thoát được bằng cách làm nó sập hoặc Ctrl+C.',
        'Mỗi `loop` cần một đường ra rõ ràng: ở đây là `break` khi thắng.',
      ],
      code: { snippet: 'loop', lines: [29] },
      scene: { type: 'io', term: PLAY.loop, vars: [secretVar('28')] },
    },
    {
      title: 'Tạo String bên ngoài loop',
      kind: 'pitfall',
      body: [
        'Đưa `let mut guess = String::new();` ra trước `loop`. `read_line` **nối thêm** (Bài 4), nên lượt hai `guess` thành `"19\\n49\\n"`, `trim` còn `"19\\n49"`: không phải số.',
        'Có `Err(_) => continue` nên chương trình lặng lẽ hỏi lại **mãi mãi**, đoán trúng `32` cũng vô ích. Tạo `String` mới **bên trong** vòng lặp.',
      ],
      code: { snippet: 'stringOutside', lines: [13, 15] },
      scene: {
        type: 'io',
        term: PLAY.stringOutside,
        vars: [secretVar('32'), strGuess('"19\\n49\\n32\\n32\\n"', { changed: true })],
      },
    },
  ],
  quiz: [
    {
      question: '`Cargo.toml` ghi `rand = "0.10.1"`. Cargo được phép dùng bản nào?',
      options: [
        { text: 'Chỉ đúng `0.10.1`', why: '`"0.10.1"` là `^0.10.1`: các bản 0.10.x mới hơn cũng được. Lúc build Cargo đã lấy 0.10.4.' },
        { text: '`0.10.7`', correct: true, why: 'Nằm trong khoảng từ 0.10.1 tới dưới 0.11.0.' },
        { text: '`0.11.0`', why: 'Đổi số giữa (khi số đầu là 0) có thể đổi cách dùng, nên nằm ngoài `^0.10.1`.' },
        { text: 'Bản mới nhất có trên crates.io', why: 'Cargo chỉ lấy bản mới nhất **trong khoảng** cho phép, không phải bản mới nhất bất kỳ.' },
      ],
    },
    {
      question: '`Cargo.lock` dùng để làm gì?',
      options: [
        { text: 'Khoá project để người khác không sửa được', why: 'Nó không khoá gì cả, chỉ ghi lại phiên bản.' },
        {
          text: 'Ghi phiên bản chính xác của từng crate, để lần build sau giống hệt',
          correct: true,
          why: 'Cargo dùng đúng các bản trong đó tới khi bạn `cargo update`.',
        },
        { text: 'Chứa mã nguồn của các crate đã tải', why: 'Mã nguồn crate nằm trong thư mục cache của Cargo; `Cargo.lock` chỉ ghi tên, phiên bản, checksum.' },
        { text: 'Liệt kê các crate bạn muốn dùng', why: 'Đó là mục `[dependencies]` trong `Cargo.toml`.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizMatch', lines: [4, 5, 7] },
      options: [
        { text: '`Nhỏ quá!`', correct: true, why: '20 nhỏ hơn 70, `cmp` trả về `Ordering::Less`, khớp arm đầu.' },
        { text: '`Lớn quá!`', why: '`guess.cmp(&secret_number)` so `guess` (20) **với** `secret_number` (70): 20 nhỏ hơn.' },
        { text: '`Nhỏ quá!` rồi `Lớn quá!`', why: '`match` chỉ chạy **một** arm: arm khớp đầu tiên.' },
        { text: 'Không biên dịch được', why: 'Cả hai đều là `u32` và `match` đủ ba variant, nên biên dịch được.' },
      ],
    },
    {
      question: 'Trong vòng lặp, `Err(_) => continue` làm gì khi người chơi gõ `abc`?',
      options: [
        { text: 'Dừng chương trình và báo lỗi', why: 'Đó là việc của `.expect(…)`. `continue` không dừng chương trình.' },
        { text: 'Thoát khỏi vòng lặp', why: 'Thoát vòng lặp là `break`.' },
        {
          text: 'Bỏ phần còn lại của lượt này, quay lại đầu vòng lặp hỏi số mới',
          correct: true,
          why: '`continue` sang lần lặp tiếp theo; `_` khớp mọi lỗi.',
        },
        { text: 'Gán `guess` bằng 0 rồi chạy tiếp', why: 'Arm `Err(_)` không cho giá trị nào; nó `continue` luôn.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Bỏ khoảng trắng trước khi đổi',
      kind: 'exercise',
      body: [
        '`input` giống chữ đọc từ bàn phím: có dấu cách và `\\n`. Chương trình panic. Sửa để in đúng gấp đôi số đó.',
      ],
      code: { snippet: 'exTrimStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để chương trình không panic và in dòng bên dưới.',
        starter: 'exTrimStart',
        solution: 'exTrimSolution',
        hints: [
          'Bấm **Chạy**: lỗi là `InvalidDigit`. Trong `input` có ký tự nào không phải chữ số?',
          'Dấu cách và `\\n` phải bị bỏ trước khi `parse`.',
          'Thêm `.trim()`: `input.trim().parse()`.',
        ],
      },
    },
    {
      title: 'So chữ với số',
      kind: 'exercise',
      body: [
        '`guess` đang là chuỗi `"50"`, `secret_number` là số. Rust không so được, báo `E0308`.',
        'Đổi `guess` sang `u32` bằng shadowing, giống trò chơi, rồi để `match` so như cũ.',
      ],
      code: { snippet: 'exCompareStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để chương trình biên dịch được và in dòng bên dưới.',
        starter: 'exCompareStart',
        solution: 'exCompareSolution',
        hints: [
          'Lỗi nói `cmp` cần `&str` (vì `guess` là chuỗi) nhưng nhận `&u32`. Phải đổi `guess` thành số trước khi `match`.',
          'Tạo biến mới cùng tên, có ghi kiểu: `let guess: u32 = …`.',
          'Thêm trước `match`: `let guess: u32 = guess.trim().parse().expect("Hãy gõ một số!");`',
        ],
      },
    },
    {
      title: 'Không sập khi gõ bậy',
      kind: 'exercise',
      body: [
        '`"năm mươi"` không phải số nên `.expect` làm chương trình panic. Thay `.expect` bằng `match`: đổi được thì lấy số, không được thì dùng `0`.',
      ],
      code: { snippet: 'exNoCrashStart' },
      scene: {
        type: 'challenge',
        goal: 'Không panic; chữ không phải số thì in `Số: 0`.',
        starter: 'exNoCrashStart',
        solution: 'exNoCrashSolution',
        hints: [
          '`parse` trả về `Result`, có hai variant `Ok` và `Err`. `match` trên nó giống trò chơi.',
          'Arm `Ok(num) => num` lấy số; arm `Err(_)` cho giá trị thay thế.',
          '`let number: u32 = match input.trim().parse() { Ok(num) => num, Err(_) => 0 };`',
        ],
      },
    },
    {
      title: 'Đếm tới 3',
      kind: 'exercise',
      body: [
        'Vòng lặp đang dừng ngay sau `Lần 1`. Sửa để nó in `Lần 1`, `Lần 2`, `Lần 3`, rồi thoát vòng lặp và in `Xong!`.',
      ],
      code: { snippet: 'exCountStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng 4 dòng bên dưới.',
        starter: 'exCountStart',
        solution: 'exCountSolution',
        hints: [
          'Lúc `count` còn nhỏ hơn 3 (`Ordering::Less`) thì chưa được thoát.',
          'Arm `Ordering::Less` nên dùng `continue` để sang vòng sau, thay cho `break`.',
          'Sau dấu `}` đóng `loop`, thêm `println!("Xong!");`.',
        ],
      },
    },
  ],
};

export default lesson;
