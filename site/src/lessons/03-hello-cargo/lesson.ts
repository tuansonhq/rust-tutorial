import type { LessonDef, Scene, TermEntry } from '../types';
import cargoToml from './hello-cargo.toml?raw';
import mainDefault from './main-default.rs?raw';
import mainGreet from './main-greet.rs?raw';
import mainTypo from './main-typo.rs?raw';

// Output trong terminal là output thật của cargo 1.100.1 (chạy trên máy, chép nguyên văn).
// Chỉ đổi đường dẫn thư mục tạm lúc chạy thành /home/lan/projects cho dễ đọc.

const HOME = '~/projects';
const PRJ = '~/projects/hello_cargo';
const ABS = '/home/lan/projects/hello_cargo';

const COMPILING = `   Compiling hello_cargo v0.1.0 (${ABS})`;
const finished = (secs: string) => `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in ${secs}s`;
const RUNNING = '     Running `target/debug/hello_cargo`';

const T = {
  version: { cwd: '~', cmd: 'cargo --version', out: 'cargo 1.100.1 (3acc79c0c 2026-11-05)' },
  new: {
    cwd: HOME,
    cmd: 'cargo new hello_cargo',
    out: [
      '    Creating binary (application) `hello_cargo` package',
      'note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html',
    ].join('\n'),
  },
  cd: { cwd: HOME, cmd: 'cd hello_cargo' },
  build: { cwd: PRJ, cmd: 'cargo build', out: [COMPILING, finished('0.55')].join('\n') },
  runBin: { cwd: PRJ, cmd: './target/debug/hello_cargo', out: 'Hello, world!' },
  runEdited: { cwd: PRJ, cmd: 'cargo run', out: [COMPILING, finished('0.12'), RUNNING, 'Xin chào từ Cargo!'].join('\n') },
  runAgain: { cwd: PRJ, cmd: 'cargo run', out: [finished('0.01'), RUNNING, 'Xin chào từ Cargo!'].join('\n') },
  check: {
    cwd: PRJ,
    cmd: 'cargo check',
    out: [`    Checking hello_cargo v0.1.0 (${ABS})`, finished('0.05')].join('\n'),
  },
  checkTypo: {
    cwd: PRJ,
    cmd: 'cargo check',
    out: [
      `    Checking hello_cargo v0.1.0 (${ABS})`,
      'error: cannot find macro `printn` in this scope',
      ' --> src/main.rs:2:5',
      '  |',
      '2 |     printn!("Xin chào từ Cargo!");',
      '  |     ^^^^^^',
      '  |',
      'note: similarly named macro `print` defined here',
      ' --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/macros.rs:86:0',
      'help: a macro with a similar name exists',
      '  |',
      '2 -     printn!("Xin chào từ Cargo!");',
      '2 +     print!("Xin chào từ Cargo!");',
      '  |',
      '',
      'error: could not compile `hello_cargo` (bin "hello_cargo") due to 1 previous error',
    ].join('\n'),
  },
  release: {
    cwd: PRJ,
    cmd: 'cargo build --release',
    out: [COMPILING, '    Finished `release` profile [optimized] target(s) in 0.15s'].join('\n'),
  },
  runOutside: {
    cwd: HOME,
    cmd: 'cargo run',
    out: 'error: could not find `Cargo.toml` in `/home/lan/projects` or any parent directory',
  },
  buildNoSrc: {
    cwd: PRJ,
    cmd: 'cargo build',
    out: [
      `error: failed to parse manifest at \`${ABS}/Cargo.toml\``,
      '',
      'Caused by:',
      '  no targets specified in the manifest',
      '  either src/lib.rs, src/main.rs, a [lib] section, or [[bin]] section must be present',
    ].join('\n'),
  },
} satisfies Record<string, TermEntry>;

const P = 'hello_cargo/';
/** Cây ngay sau `cargo new` */
const TREE_NEW = [P, `${P}.git/`, `${P}.gitignore`, `${P}Cargo.toml`, `${P}src/`, `${P}src/main.rs`];
/** Cây sau `cargo build`: thêm Cargo.lock và target/debug/ */
const TREE_BUILT = [
  P,
  `${P}.git/`,
  `${P}.gitignore`,
  `${P}Cargo.lock`,
  `${P}Cargo.toml`,
  `${P}src/`,
  `${P}src/main.rs`,
  `${P}target/`,
  `${P}target/debug/`,
  `${P}target/debug/hello_cargo`,
];
const TREE_RELEASE = [...TREE_BUILT, `${P}target/release/`, `${P}target/release/hello_cargo`];
const DEBUG_BIN = `${P}target/debug/hello_cargo`;
const MAIN = `${P}src/main.rs`;

const cargo = (tree: string[], term: TermEntry[], extra: { added?: string[]; focus?: string[] } = {}): Scene => ({
  type: 'cargo',
  tree,
  term,
  ...extra,
});

const lesson: LessonDef = {
  slug: '03-hello-cargo',
  number: 3,
  title: 'Hello, Cargo!',
  book: 'ch01-03-hello-cargo',
  snippets: {
    toml: { file: 'Cargo.toml', src: cargoToml, lang: 'toml' },
    main: { file: 'src/main.rs', src: mainDefault },
    greet: { file: 'src/main.rs', src: mainGreet },
    typo: { file: 'src/main.rs', src: mainTypo },
  },
  steps: [
    {
      title: 'Cargo là gì',
      kind: 'concept',
      body: [
        'Gọi `rustc` bằng tay ổn với một file. Project thật có nhiều file và dùng thư viện của người khác, nên cần một công cụ lo hết việc đó.',
        'Công cụ ấy là **Cargo**: nó tạo project, build, chạy, và tải thư viện (gọi là *crate*). Cargo được cài sẵn cùng Rust.',
      ],
      note: { kind: 'tip', text: 'Gõ `cargo --version` để kiểm tra. Thấy số phiên bản là dùng được.' },
      scene: cargo([], [T.version]),
    },
    {
      title: 'cargo new: tạo project',
      kind: 'step',
      body: [
        '`cargo new hello_cargo` tạo thư mục `hello_cargo` với khung project dựng sẵn: file cấu hình `Cargo.toml` và code trong `src/main.rs`.',
        'Nó còn tạo sẵn một git repo (thư mục `.git` và file `.gitignore`).',
      ],
      note: {
        kind: 'notice',
        text: 'Tên project viết thường, nối từ bằng dấu gạch dưới: `hello_cargo`, giống quy ước đặt tên hàm.',
      },
      scene: cargo(TREE_NEW, [T.new], { added: TREE_NEW }),
    },
    {
      title: 'Cargo.toml: thẻ căn cước của project',
      kind: 'concept',
      body: [
        '`Cargo.toml` viết bằng định dạng **TOML**. Mục `[package]` ghi tên, phiên bản và **edition** (phiên bản ngôn ngữ Rust mà project dùng).',
        'Mục `[dependencies]` liệt kê các crate project cần. Giờ nó còn trống; Bài 5 sẽ thêm crate đầu tiên (`rand`, để sinh số ngẫu nhiên).',
      ],
      code: { snippet: 'toml', lines: [1, 2, 3, 4] },
      scene: cargo(TREE_NEW, [T.new], { focus: [`${P}Cargo.toml`] }),
    },
    {
      title: 'Code nằm trong src/',
      kind: 'concept',
      body: [
        'Cargo tạo sẵn `src/main.rs` với đúng chương trình Hello, world! của bài trước.',
        'Quy ước của Cargo: **code để trong `src/`**, thư mục gốc chỉ chứa cấu hình, README, giấy phép… Nhờ vậy project nào mở ra cũng quen.',
      ],
      code: { snippet: 'main' },
      scene: cargo(TREE_NEW, [T.new], { focus: [MAIN] }),
    },
    {
      title: 'cargo build: biên dịch',
      kind: 'step',
      body: [
        'Vào thư mục project rồi chạy `cargo build`. Cargo gọi `rustc` giúp bạn và báo `Finished` khi xong.',
        'File chạy được nằm ở `target/debug/hello_cargo`. Lần build đầu còn sinh ra `Cargo.lock`, nơi Cargo ghi lại chính xác phiên bản từng crate đã dùng.',
      ],
      note: {
        kind: 'notice',
        text: '`target/` chỉ chứa thứ build ra, có thể tạo lại bất cứ lúc nào, nên `.gitignore` đã bỏ nó khỏi git. `Cargo.lock` thì Cargo tự quản, đừng sửa tay.',
      },
      code: { snippet: 'main' },
      scene: cargo(TREE_BUILT, [T.cd, T.build], {
        added: [`${P}Cargo.lock`, `${P}target/`, `${P}target/debug/`, DEBUG_BIN],
      }),
    },
    {
      title: 'Chạy file vừa build',
      kind: 'result',
      body: [
        'Gõ đường dẫn tới file đó để chạy, giống bài trước chạy `./main`.',
        'Chương trình in `Hello, world!`. Đến đây vẫn là hai bước: build, rồi chạy.',
      ],
      code: { snippet: 'main', lines: [2] },
      scene: cargo(TREE_BUILT, [T.build, T.runBin], { focus: [DEBUG_BIN] }),
    },
    {
      title: 'cargo run: build và chạy một lần',
      kind: 'step',
      body: [
        'Sửa câu chào trong `src/main.rs`, rồi chạy `cargo run`. Cargo thấy code đổi nên **build lại** (`Compiling`), xong thì **chạy luôn** (`Running`).',
        'Dòng cuối là câu chào mới. Lúc học, bạn sẽ dùng `cargo run` nhiều nhất.',
      ],
      code: { snippet: 'greet', lines: [2] },
      scene: cargo(TREE_BUILT, [T.runBin, T.runEdited], { focus: [MAIN, DEBUG_BIN] }),
    },
    {
      title: 'Không đổi thì không build lại',
      kind: 'result',
      body: [
        'Chạy `cargo run` lần nữa mà không sửa gì: lần này **không có dòng `Compiling`**, chỉ mất 0.01 giây.',
        'Cargo nhớ lần build trước. Code không đổi thì nó chạy luôn file cũ, khỏi biên dịch lại.',
      ],
      code: { snippet: 'greet', lines: [2] },
      scene: cargo(TREE_BUILT, [T.runEdited, T.runAgain], { focus: [DEBUG_BIN] }),
    },
    {
      title: 'cargo check: chỉ kiểm tra',
      kind: 'concept',
      body: [
        '`cargo check` kiểm tra code có biên dịch được không nhưng **không tạo file chạy được**, nên nhanh hơn `cargo build` nhiều.',
        'Trong lúc viết code, cứ vài dòng lại `cargo check` một lần. Khi cần chạy thử mới `cargo run`.',
      ],
      note: { kind: 'tip', text: 'Project càng lớn, `cargo check` càng nhanh hơn `cargo build` rõ rệt.' },
      code: { snippet: 'greet' },
      scene: cargo(TREE_BUILT, [T.runAgain, T.check], { focus: [MAIN] }),
    },
    {
      title: 'Lỗi qua Cargo vẫn là lỗi rustc',
      kind: 'read-error',
      body: [
        'Gõ nhầm `printn!` rồi `cargo check`. Cargo chuyển nguyên thông báo của rustc ra cho bạn: vẫn *chuyện gì* → `-->` *ở đâu* → `^^^` *chỗ sai* → `help` như Bài 2.',
        'Dòng cuối là của Cargo: build thất bại vì 1 lỗi. Dòng `note` chỉ chỗ macro `print` được định nghĩa trong thư viện chuẩn, bỏ qua được.',
      ],
      note: {
        kind: 'warn',
        text: 'Gợi ý `print!` chưa chắc đúng ý bạn: muốn xuống dòng thì sửa thành `println!`.',
      },
      code: { snippet: 'typo', lines: [2] },
      scene: cargo(TREE_BUILT, [T.check, T.checkTypo], { focus: [MAIN] }),
    },
    {
      title: '--release: bản để phát hành',
      kind: 'concept',
      body: [
        '`cargo build` mặc định build bản **dev**: biên dịch nhanh, chạy chưa nhanh nhất, tiện cho lúc đang sửa code.',
        'Thêm `--release` thì Cargo **tối ưu** (`[optimized]`): build lâu hơn, chạy nhanh hơn. File ra nằm riêng ở `target/release/`.',
      ],
      note: {
        kind: 'notice',
        text: 'Đo tốc độ chương trình thì luôn đo bản `--release`. Bản dev chậm hơn có khi tới chục lần.',
      },
      code: { snippet: 'greet' },
      scene: cargo(TREE_RELEASE, [T.check, T.release], {
        added: [`${P}target/release/`, `${P}target/release/hello_cargo`],
        focus: [`${P}target/release/hello_cargo`],
      }),
    },
    {
      title: 'Cargo là cách làm chung',
      kind: 'practice',
      body: [
        'Gần như mọi project Rust đều dùng Cargo. Lấy code của người khác về thì chỉ cần ba lệnh như bên dưới.',
        'Không phải đọc hướng dẫn build riêng của từng project: lệnh nào cũng giống nhau.',
      ],
      facts: [
        ['git clone <địa chỉ repo>', 'Tải code về'],
        ['cd <tên project>', 'Vào thư mục project'],
        ['cargo build', 'Tải crate cần dùng và build'],
      ],
      scene: cargo(TREE_BUILT, [T.build], { focus: [`${P}Cargo.toml`, `${P}Cargo.lock`] }),
    },
    {
      title: 'Tự làm trên máy',
      kind: 'practice',
      body: [
        'Phần này không chấm được trong trình duyệt, vì lệnh Cargo phải chạy trên máy bạn. Mở terminal và làm lại từ đầu:',
        '`cargo new hello_cargo` → `cd hello_cargo` → `cargo run` → sửa câu chào → `cargo run` lần nữa → gõ sai một chỗ rồi `cargo check` xem lỗi.',
      ],
      note: {
        kind: 'tip',
        text: 'Từ bài sau, mọi bài đều giả định bạn làm trong một project Cargo, không gọi `rustc` trực tiếp nữa.',
      },
      code: { snippet: 'greet' },
      scene: cargo(TREE_BUILT, [T.new, T.cd, T.runEdited]),
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: [
        'Project Cargo: cấu hình ở `Cargo.toml`, code ở `src/`, đồ build ra ở `target/` (không đưa vào git).',
        'Bốn lệnh cần nhớ:',
      ],
      facts: [
        ['cargo new <tên>', 'Tạo project mới'],
        ['cargo check', 'Kiểm tra lỗi, không tạo file chạy'],
        ['cargo run', 'Build (nếu cần) rồi chạy'],
        ['cargo build --release', 'Build bản tối ưu vào target/release/'],
      ],
      note: { kind: 'tip', text: 'Bài sau: bắt đầu dự án trò chơi đoán số, nhận dự đoán từ bàn phím.' },
      code: { snippet: 'greet' },
      scene: cargo(TREE_RELEASE, [T.runAgain]),
    },
  ],
  pitfalls: [
    {
      title: 'Sửa code nhưng chạy file cũ',
      kind: 'pitfall',
      body: [
        'Đã build, sửa câu chào, rồi chạy thẳng `./target/debug/hello_cargo`. Kết quả vẫn là `Hello, world!` cũ, vì file đó được build **trước khi** bạn sửa.',
        'Chạy file trong `target/` không tự build lại. Muốn chắc chắn chạy code mới nhất, dùng `cargo run`.',
      ],
      code: { snippet: 'greet', lines: [2] },
      scene: cargo(TREE_BUILT, [T.build, T.runBin], { focus: [MAIN, DEBUG_BIN] }),
    },
    {
      title: 'Chạy cargo sai thư mục',
      kind: 'pitfall',
      body: [
        'Vừa `cargo new` xong đã gõ `cargo run`, quên `cd` vào project. Cargo tìm `Cargo.toml` ở thư mục hiện tại và các thư mục cha, không thấy nên báo lỗi.',
        'Đọc dòng lỗi: nó nói rõ đang tìm ở đâu. `cd hello_cargo` rồi chạy lại là xong.',
      ],
      note: { kind: 'tip', text: 'Đứng ở bất kỳ thư mục con nào của project (vd `src/`) thì `cargo run` vẫn chạy, vì Cargo tìm ngược lên thư mục cha.' },
      scene: cargo(TREE_NEW, [T.new, T.runOutside], { focus: [P, `${P}Cargo.toml`] }),
    },
    {
      title: 'Để main.rs ngoài src/',
      kind: 'pitfall',
      body: [
        'Chép `main.rs` vào thẳng thư mục project thay vì `src/`. Cargo không tìm thấy code nên báo *no targets specified*: không có gì để build.',
        'Dòng cuối liệt kê chỗ Cargo đi tìm, trong đó có `src/main.rs`. Chuyển file về `src/` là hết lỗi.',
      ],
      scene: cargo([P, `${P}.gitignore`, `${P}Cargo.toml`, `${P}main.rs`], [T.buildNoSrc], { focus: [`${P}main.rs`] }),
    },
  ],
  quiz: [
    {
      question: 'Lệnh nào kiểm tra code có lỗi không mà **không** tạo file chạy được?',
      options: [
        { text: '`cargo check`', correct: true, why: 'Nó chỉ kiểm tra, bỏ qua bước tạo file chạy được, nên nhanh nhất.' },
        { text: '`cargo build`', why: '`cargo build` kiểm tra rồi tạo luôn file chạy được trong `target/debug/`.' },
        { text: '`cargo run`', why: '`cargo run` build ra file chạy được rồi chạy nó.' },
        { text: '`cargo new`', why: '`cargo new` tạo project mới, không kiểm tra code.' },
      ],
    },
    {
      question: 'Sau `cargo build` trong project `hello_cargo`, file chạy được nằm ở đâu?',
      options: [
        { text: '`hello_cargo/src/hello_cargo`', why: '`src/` chỉ chứa mã nguồn. Đồ build ra luôn để trong `target/`.' },
        { text: '`hello_cargo/target/debug/hello_cargo`', correct: true, why: 'Build mặc định là bản dev, nằm trong `target/debug/`.' },
        {
          text: '`hello_cargo/target/release/hello_cargo`',
          why: 'Chỉ khi thêm `--release` thì file mới nằm ở `target/release/`.',
        },
        { text: 'Ngay cạnh `Cargo.toml`', why: 'Đó là cách của `rustc main.rs` ở bài trước. Cargo gom hết đồ build vào `target/`.' },
      ],
    },
    {
      question: 'Vừa sửa `src/main.rs`. Cách nào **chắc chắn** chạy đúng code mới?',
      options: [
        { text: 'Chạy `./target/debug/hello_cargo`', why: 'File này chỉ là bản build lần trước. Chưa build lại thì nó vẫn chạy code cũ.' },
        { text: 'Chạy `cargo check`', why: '`cargo check` chỉ kiểm tra lỗi, không chạy chương trình.' },
        { text: 'Chạy `cargo run`', correct: true, why: 'Cargo thấy code đổi thì build lại trước, rồi mới chạy.' },
        { text: 'Xoá `Cargo.lock` rồi chạy file trong `target/`', why: '`Cargo.lock` ghi phiên bản crate, không liên quan tới việc build lại. File trong `target/` vẫn là bản cũ.' },
      ],
    },
    {
      question: 'Thứ nào **không** nằm trong `Cargo.toml`?',
      options: [
        { text: 'Tên project', why: 'Có: dòng `name` trong mục `[package]`.' },
        { text: 'Edition của Rust', why: 'Có: dòng `edition` trong mục `[package]`.' },
        { text: 'Danh sách crate cần dùng', why: 'Có: mục `[dependencies]`.' },
        { text: 'Code của hàm `main`', correct: true, why: 'Code nằm trong `src/main.rs`. `Cargo.toml` chỉ chứa cấu hình.' },
      ],
    },
  ],
};

export default lesson;
