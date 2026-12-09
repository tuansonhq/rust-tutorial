import type { LessonDef, Scene, TermEntry } from '../types';

// Output trong terminal là output thật trên máy (rustc 1.100.1, rustup 1.29.3), chép nguyên văn; đường dẫn
// thư mục tạm đổi thành /home/lan/projects. Lệnh cài đặt, cập nhật và gỡ Rust chỉ hiện lệnh, không kèm
// output: chạy chúng sẽ đổi toolchain của máy. Dòng "Rust is installed now. Great!" trích từ sách.

const T = {
  version: { cwd: '~', cmd: 'rustc --version', out: 'rustc 1.100.1 (20ddd0171 2026-11-25)' },
  install: { cwd: '~', cmd: "curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh" },
  xcode: { cwd: '~', cmd: 'xcode-select --install' },
  apt: { cwd: '~', cmd: 'sudo apt install build-essential' },
  rustup: {
    cwd: '~',
    cmd: 'rustup --version',
    out: [
      'rustup 1.29.3 (edbc831ce 2026-11-02)',
      'info: This is the version for the rustup toolchain manager, not the rustc compiler.',
      'info: the currently active `rustc` version is `rustc 1.100.1 (20ddd0171 2026-11-25)`',
    ].join('\n'),
  },
  path: { cwd: '~', cmd: 'echo $PATH' },
  update: { cwd: '~', cmd: 'rustup update' },
  uninstall: { cwd: '~', cmd: 'rustup self uninstall' },
  doc: { cwd: '~', cmd: 'rustup doc' },
  dollar: { cwd: '~', cmd: '$ rustc --version', out: 'bash: $: command not found' },
  notFound: { cwd: '~', cmd: 'rustc --version', out: 'bash: rustc: command not found' },
  linker: {
    cwd: '~/projects/hello_rust',
    cmd: 'cargo build',
    out: [
      '   Compiling hello_rust v0.1.0 (/home/lan/projects/hello_rust)',
      'error: linker `cc` not found',
      '  |',
      '  = note: No such file or directory (os error 2)',
      '',
      'error: could not compile `hello_rust` (bin "hello_rust") due to 1 previous error',
    ].join('\n'),
  },
} satisfies Record<string, TermEntry>;

/** Các công cụ rustup đặt vào ~/.cargo/bin */
const BIN = [
  'cargo',
  'cargo-clippy',
  'cargo-fmt',
  'clippy-driver',
  'rust-analyzer',
  'rust-gdb',
  'rust-lldb',
  'rustc',
  'rustdoc',
  'rustfmt',
  'rustup',
].map((f) => `~/.cargo/bin/${f}`);
const TREE = ['~/.cargo/', '~/.cargo/bin/', ...BIN];

const term = (entries: TermEntry[], focus?: string[]): Scene => ({ type: 'cargo', tree: TREE, focus, term: entries });

const lesson: LessonDef = {
  slug: '01-installation',
  number: 1,
  title: 'Rust là gì & cài đặt rustup',
  book: 'ch01-01-installation',
  snippets: {},
  steps: [
    {
      title: 'Rust là gì',
      kind: 'concept',
      body: [
        'Rust giúp viết phần mềm **nhanh** và **đáng tin cậy**. Thường thì ngôn ngữ dễ dùng lại khó kiểm soát chi tiết cấp thấp như bộ nhớ, và ngược lại.',
        'Rust muốn có cả hai: bạn tự quyết được những chi tiết cấp thấp mà không phải chịu những rắc rối vốn đi kèm.',
      ],
      scene: { type: 'pipeline', show: ['source', 'rustc', 'binary', 'terminal'] },
    },
    {
      title: 'Trình biên dịch gác cổng',
      kind: 'concept',
      body: [
        'Code cấp thấp dễ có những lỗi rất khó thấy, ở ngôn ngữ khác chỉ lộ ra khi test kỹ hoặc khi chương trình đã chạy. Trình biên dịch của Rust (`rustc`) **từ chối biên dịch** code có những lỗi đó, kể cả lỗi khi chạy nhiều luồng.',
        'Bạn sẽ gặp rất nhiều lỗi compiler trong khoá này. Hãy coi nó là người đồng hành chỉ chỗ sai, không phải kẻ cản đường.',
      ],
      scene: { type: 'pipeline', show: ['source', 'rustc', 'binary', 'terminal'], active: 'rustc', flow: 'source-rustc' },
    },
    {
      title: 'Công cụ đi kèm',
      kind: 'concept',
      body: [
        'Rust có sẵn bộ công cụ hiện đại: **Cargo** quản lý thư viện và build project, **rustfmt** định dạng code cho cả nhóm cùng một kiểu, **rust-analyzer** cho editor gợi ý code và báo lỗi ngay khi gõ.',
        'Cài Rust một lần là có đủ cả bộ, nằm chung trong `~/.cargo/bin`.',
      ],
      scene: term([], ['~/.cargo/bin/cargo', '~/.cargo/bin/rustfmt', '~/.cargo/bin/rust-analyzer']),
    },
    {
      title: 'Rust dành cho ai',
      kind: 'concept',
      body: [
        'Rust nhắm tới cả **tốc độ chạy** lẫn **tốc độ viết**: các tính năng bậc cao biên dịch ra code nhanh như tự viết tay ở cấp thấp (*zero-cost abstractions*).',
        'Nhờ compiler kiểm tra kỹ, sửa hay thêm tính năng không còn đáng sợ như với code cũ không ai dám đụng.',
      ],
      facts: [
        ['Nhóm lập trình viên', 'compiler bắt lỗi thay cho review'],
        ['Sinh viên', 'học về hệ thống, hệ điều hành'],
        ['Công ty', 'CLI, web, nhúng, trình duyệt Firefox…'],
        ['Mã nguồn mở', 'đóng góp cho chính Rust'],
      ],
      scene: { type: 'pipeline', show: ['source', 'rustc', 'binary', 'terminal'], active: 'binary', flow: 'rustc-binary' },
    },
    {
      title: 'Học khoá này thế nào',
      kind: 'concept',
      body: [
        'Khoá học đi theo đúng thứ tự Rust Book: chương sau dựa trên chương trước, nên học lần lượt từ đầu. Sách (và khoá này) giả định bạn đã viết code bằng một ngôn ngữ nào đó, ngôn ngữ nào cũng được.',
        'Mỗi bài là một chuỗi bước ngắn. Sau phần học có bẫy lỗi, trắc nghiệm và bài tập chạy thật.',
      ],
      scene: { type: 'roadmap' },
    },
    {
      title: 'Chương khái niệm, chương dự án',
      kind: 'concept',
      body: [
        'Phần lớn là chương **khái niệm**. Chương 2, 12 và 21 là **dự án**: viết trò đoán số, công cụ tìm chữ trong file `minigrep`, và một web server.',
        'Thích bắt tay làm ngay thì chương 2 là chỗ đó. Thích nắm chắc từng chi tiết trước thì có thể học chương 3 rồi quay lại chương 2.',
      ],
      scene: { type: 'roadmap', focus: [2, 12, 21] },
    },
    {
      title: 'Đọc lệnh trong terminal',
      kind: 'step',
      body: [
        'Dòng bắt đầu bằng `$` là **lệnh** gõ vào terminal. Không gõ chữ `$`: đó là dấu nhắc của terminal. Dòng không có `$` là **output** của lệnh phía trên.',
        'Trên sân khấu, phần trước `$` (`~`) là thư mục đang đứng. Ví dụ PowerShell trong sách dùng `>` thay cho `$`.',
      ],
      scene: term([T.version]),
    },
    {
      title: 'Cài rustup trên Linux và macOS',
      kind: 'step',
      body: [
        'Rust được cài qua **rustup**, công cụ dòng lệnh quản lý các phiên bản Rust và công cụ đi kèm. Lệnh bên phải tải script cài rustup, rồi rustup cài bản Rust **stable** mới nhất.',
        'Cần có mạng; có thể bị hỏi mật khẩu. Cài xong sẽ thấy dòng *Rust is installed now. Great!*',
      ],
      note: { kind: 'notice', text: 'Bản Rust nào mới hơn cũng chạy được ví dụ trong khoá: Rust cam kết code biên dịch được hôm nay vẫn biên dịch được ở bản sau. Thông báo lỗi có thể khác chút ít.' },
      scene: term([T.install]),
    },
    {
      title: 'Cần một linker',
      kind: 'careful',
      body: [
        'Rust cần **linker**: chương trình ghép các phần đã biên dịch thành một file chạy được. Thường máy đã có sẵn; nếu không thì cài một trình biên dịch C, nó có kèm linker.',
        'macOS: `xcode-select --install`. Linux: cài GCC hoặc Clang, ví dụ Ubuntu là gói `build-essential`.',
      ],
      scene: term([T.install, T.xcode, T.apt]),
    },
    {
      title: 'Cài trên Windows',
      kind: 'step',
      body: [
        'Trên Windows, vào https://www.rust-lang.org/tools/install và làm theo hướng dẫn. Giữa chừng sẽ được đề nghị cài **Visual Studio**: nó cung cấp linker và các thư viện cần để biên dịch.',
        'Các lệnh trong khoá chạy được cả trên cmd.exe và PowerShell; chỗ nào khác nhau sẽ ghi rõ.',
      ],
      scene: term([T.install]),
    },
    {
      title: 'Kiểm tra cài đặt',
      kind: 'result',
      body: [
        'Mở terminal và gõ `rustc --version`. Thấy số phiên bản, mã commit và ngày phát hành dạng `rustc x.y.z (abcabcabc yyyy-mm-dd)` là cài thành công.',
        'Không thấy thì kiểm tra Rust có trong biến `PATH` chưa: `echo $PATH` (Windows CMD: `echo %PATH%`, PowerShell: `echo $env:Path`).',
      ],
      scene: term([T.version, T.path]),
    },
    {
      title: 'rustup cài những gì',
      kind: 'step',
      body: [
        'Mọi công cụ nằm trong `~/.cargo/bin`: `rustc` (trình biên dịch), `cargo`, `rustup`, `rustfmt`, `clippy` (gợi ý viết code tốt hơn)…',
        '`rustup --version` in phiên bản của chính rustup, và nhắc luôn đó không phải phiên bản của `rustc`.',
      ],
      scene: term([T.version, T.rustup], ['~/.cargo/bin/rustc', '~/.cargo/bin/cargo', '~/.cargo/bin/rustup']),
    },
    {
      title: 'Cập nhật và gỡ cài đặt',
      kind: 'step',
      body: [
        'Có bản Rust mới thì chỉ cần `rustup update`.',
        'Muốn gỡ cả Rust lẫn rustup: `rustup self uninstall`.',
      ],
      scene: term([T.update, T.uninstall], ['~/.cargo/bin/rustup']),
    },
    {
      title: 'Tài liệu offline và trình soạn thảo',
      kind: 'practice',
      body: [
        'Cài Rust là có sẵn tài liệu đọc offline: `rustup doc` mở nó trong trình duyệt. Gặp kiểu hay hàm nào của thư viện chuẩn mà chưa rõ thì tra ở đó.',
        'Viết Rust bằng editor nào cũng được. Nhiều editor (như VS Code) hỗ trợ Rust qua rust-analyzer: gợi ý code, báo lỗi ngay khi gõ.',
      ],
      scene: term([T.doc], ['~/.cargo/bin/rust-analyzer']),
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Những lệnh cần nhớ:'],
      facts: [
        ['curl … sh.rustup.rs | sh', 'Cài rustup và Rust (Linux, macOS)'],
        ['rustc --version', 'Kiểm tra đã cài được chưa'],
        ['rustup update', 'Cập nhật Rust'],
        ['rustup self uninstall', 'Gỡ Rust và rustup'],
        ['rustup doc', 'Mở tài liệu offline'],
        ['$ lệnh', 'Gõ phần sau dấu $, không gõ $'],
      ],
      note: { kind: 'tip', text: 'Bài sau: chương trình Hello, world! đầu tiên, và đọc lỗi compiler đầu tiên.' },
      scene: term([T.version, T.rustup]),
    },
  ],
  pitfalls: [
    {
      title: 'Gõ cả dấu $',
      kind: 'pitfall',
      body: [
        'Chép nguyên dòng `$ rustc --version` từ sách vào terminal: shell tưởng `$` là tên một lệnh, báo *command not found*.',
        'Chỉ gõ phần sau dấu `$`.',
      ],
      scene: term([T.dollar]),
    },
    {
      title: 'Terminal cũ chưa thấy rustc',
      kind: 'pitfall',
      body: [
        'Vừa cài xong mà gõ `rustc` lại báo *command not found*: terminal mở **trước** lúc cài chưa biết `~/.cargo/bin` đã được thêm vào `PATH`.',
        'Mở terminal mới là được, hoặc chạy `source "$HOME/.cargo/env"` trong terminal đang mở.',
      ],
      scene: term([T.notFound]),
    },
    {
      title: 'Thiếu linker',
      kind: 'pitfall',
      body: [
        'Biên dịch project đầu tiên mà gặp *linker `cc` not found*: máy chưa có linker.',
        'Cài trình biên dịch C như ở bước *Cần một linker*: Ubuntu `sudo apt install build-essential`, macOS `xcode-select --install`, Windows thì cài Visual Studio.',
      ],
      scene: term([T.linker]),
    },
  ],
  quiz: [
    {
      question: 'Trong sách, dòng `$ cargo --version` nghĩa là gì?',
      options: [
        { text: 'Gõ `cargo --version` vào terminal', correct: true, why: '`$` là dấu nhắc của terminal, không phải một phần của lệnh.' },
        { text: 'Gõ nguyên `$ cargo --version`', why: 'Gõ cả `$` thì shell báo *command not found*.' },
        { text: 'Đó là output của lệnh phía trên', why: 'Dòng output không bắt đầu bằng `$`.' },
        { text: 'Chỉ chạy được trong PowerShell', why: 'Ví dụ PowerShell dùng `>`. `$` là terminal Linux/macOS (và nói chung).' },
      ],
    },
    {
      question: 'rustup là gì?',
      options: [
        { text: 'Công cụ dòng lệnh cài và quản lý các phiên bản Rust cùng công cụ đi kèm', correct: true, why: 'Nó cài `rustc`, `cargo`… và lo việc cập nhật, gỡ cài đặt.' },
        { text: 'Trình biên dịch Rust', why: 'Trình biên dịch là `rustc`.' },
        { text: 'Editor để viết code Rust', why: 'rustup không phải editor; editor nào cũng viết Rust được.' },
        { text: 'Thư viện chuẩn của Rust', why: 'Thư viện chuẩn là `std`, đi kèm toolchain rustup cài.' },
      ],
    },
    {
      question: 'Build project mà gặp *linker `cc` not found* thì làm gì?',
      options: [
        { text: 'Cài một trình biên dịch C (vd `build-essential` trên Ubuntu)', correct: true, why: 'Trình biên dịch C có kèm linker mà Rust cần.' },
        { text: 'Cài lại rustup', why: 'rustup không cài linker; thiếu là do máy chưa có trình biên dịch C.' },
        { text: 'Chạy `rustup update`', why: 'Cập nhật Rust không thêm linker vào máy.' },
        { text: 'Sửa code trong `main.rs`', why: 'Lỗi này không do code; chương trình Hello world cũng gặp.' },
      ],
    },
    {
      question: 'Những chương nào của Rust Book là chương **dự án**?',
      options: [
        { text: '2, 12 và 21', correct: true, why: 'Trò đoán số, minigrep và web server.' },
        { text: '1, 2 và 3', why: 'Chương 1 là cài đặt, chương 3 là khái niệm.' },
        { text: 'Chỉ chương 21', why: 'Còn chương 2 (đoán số) và chương 12 (minigrep).' },
        { text: 'Mọi chương đều là dự án', why: 'Phần lớn là chương khái niệm.' },
      ],
    },
  ],
};

export default lesson;
