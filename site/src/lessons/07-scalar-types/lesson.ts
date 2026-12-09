import type { IoVar, LessonDef, Scene } from '../types';
import parseNoType from './parse-no-type.rs?raw';
import parseAnnotated from './parse-annotated.rs?raw';
import scalars from './scalars.rs?raw';
import intRanges from './int-ranges.rs?raw';
import usize from './usize.rs?raw';
import literals from './literals.rs?raw';
import overflowPanic from './overflow-panic.rs?raw';
import overflowMethods from './overflow-methods.rs?raw';
import bigStart from './challenge-big-start.rs?raw';
import bigSolution from './challenge-big-solution.rs?raw';
import floats from './floats.rs?raw';
import operations from './operations.rs?raw';
import booleans from './booleans.rs?raw';
import chars from './chars.rs?raw';
import mix from './pitfall-mix.rs?raw';
import charQuotes from './pitfall-char-quotes.rs?raw';
import negative from './pitfall-negative.rs?raw';
import intDiv from './pitfall-int-div.rs?raw';
import overflowConst from './pitfall-overflow-const.rs?raw';
import quizOps from './quiz-ops.rs?raw';
import exSpeedStart from './ex-speed-start.rs?raw';
import exSpeedSolution from './ex-speed-solution.rs?raw';
import exHealthStart from './ex-health-start.rs?raw';
import exHealthSolution from './ex-health-solution.rs?raw';
import exTempStart from './ex-temp-start.rs?raw';
import exTempSolution from './ex-temp-solution.rs?raw';
import exGradeStart from './ex-grade-start.rs?raw';
import exGradeSolution from './ex-grade-solution.rs?raw';

// Mọi chương trình ở bài này chạy được trên Rust Playground (bản debug, máy 64-bit): terminal trên sân khấu
// lấy stdout thật của snippet, panic và lỗi lấy từ stderr thật. Khoảng MIN … MAX trong cảnh 'ints'
// tính đúng như int-ranges.rs in ra.

/** Biến của scalars.rs */
const SCALARS: IoVar[] = [
  { name: 'count', type: 'i32', value: '42' },
  { name: 'price', type: 'f64', value: '9.5' },
  { name: 'done', type: 'bool', value: 'true' },
  { name: 'grade', type: 'char', value: "'A'" },
];
/** Số byte mỗi kiểu chiếm, cho bước tóm tắt */
const BYTES: Record<string, number> = { i32: 4, f64: 8, bool: 1, char: 4 };

/** Biến của operations.rs; `hot` là biến vừa nói tới */
const opsScene = (hot: string[]): Scene => ({
  type: 'io',
  output: 'operations',
  vars: [
    { name: 'sum', type: 'i32', value: '15' },
    { name: 'difference', type: 'f64', value: '91.2' },
    { name: 'product', type: 'i32', value: '120' },
    { name: 'quotient', type: 'f64', value: '1.7608695652173911' },
    { name: 'truncated', type: 'i32', value: '-1' },
    { name: 'remainder', type: 'i32', value: '3' },
  ].map((v) => (hot.includes(v.name) ? { ...v, changed: true as const } : v)),
});

const lesson: LessonDef = {
  slug: '07-scalar-types',
  number: 7,
  title: 'Kiểu vô hướng: số nguyên, số thực, bool, char',
  book: 'ch03-02-data-types',
  snippets: {
    parseNoType: { file: 'src/main.rs', src: parseNoType },
    parseAnnotated: { file: 'src/main.rs', src: parseAnnotated },
    scalars: { file: 'src/main.rs', src: scalars },
    intRanges: { file: 'src/main.rs', src: intRanges },
    usize: { file: 'src/main.rs', src: usize },
    literals: { file: 'src/main.rs', src: literals },
    overflowPanic: { file: 'src/main.rs', src: overflowPanic },
    overflowMethods: { file: 'src/main.rs', src: overflowMethods },
    bigStart: { file: 'src/main.rs', src: bigStart },
    bigSolution: { file: 'src/main.rs', src: bigSolution },
    floats: { file: 'src/main.rs', src: floats },
    operations: { file: 'src/main.rs', src: operations },
    booleans: { file: 'src/main.rs', src: booleans },
    chars: { file: 'src/main.rs', src: chars },
    mix: { file: 'src/main.rs', src: mix },
    charQuotes: { file: 'src/main.rs', src: charQuotes },
    negative: { file: 'src/main.rs', src: negative },
    intDiv: { file: 'src/main.rs', src: intDiv },
    overflowConst: { file: 'src/main.rs', src: overflowConst },
    quizOps: { file: 'src/main.rs', src: quizOps },
    exSpeedStart: { file: 'src/main.rs', src: exSpeedStart },
    exSpeedSolution: { file: 'src/main.rs', src: exSpeedSolution },
    exHealthStart: { file: 'src/main.rs', src: exHealthStart },
    exHealthSolution: { file: 'src/main.rs', src: exHealthSolution },
    exTempStart: { file: 'src/main.rs', src: exTempStart },
    exTempSolution: { file: 'src/main.rs', src: exTempSolution },
    exGradeStart: { file: 'src/main.rs', src: exGradeStart },
    exGradeSolution: { file: 'src/main.rs', src: exGradeSolution },
  },
  steps: [
    {
      title: 'Mỗi giá trị đều có kiểu',
      kind: 'concept',
      body: [
        'Rust là ngôn ngữ **kiểu tĩnh** (*statically typed*): lúc biên dịch phải biết kiểu của mọi biến. Thường Rust tự suy ra kiểu từ giá trị và cách bạn dùng nó.',
        'Nhưng có lúc nhiều kiểu đều hợp lý. `"42".parse()` đổi chuỗi thành số được, nhưng số kiểu gì? `cargo build` thì Rust dừng lại hỏi.',
      ],
      code: { snippet: 'parseNoType', lines: [2] },
      scene: { type: 'error', snippet: 'parseNoType', focus: ['title'], cmd: 'cargo build' },
    },
    {
      title: 'Đọc lỗi E0284',
      kind: 'read-error',
      body: [
        '*type annotations needed*: cần ghi kiểu. `^^^^^` chỉ vào `guess`, còn `type must be known at this point` chỉ vào `parse`: tới đây Rust phải biết kiểu rồi.',
        '`help` gợi ý ghi kiểu cho `guess`: `let guess: /* Type */`. Phần `note: required by a bound…` trỏ vào code của thư viện chuẩn, tạm bỏ qua.',
      ],
      code: { snippet: 'parseNoType', lines: [2] },
      scene: { type: 'error', snippet: 'parseNoType', focus: ['title', 'code', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Ghi kiểu cho biến',
      kind: 'step',
      body: [
        'Thêm `: u32` sau tên biến, như đã làm ở Bài 5. Giờ Rust biết cần đổi chuỗi thành `u32`, chương trình in `guess = 42`.',
        'Phần ghi kiểu này gọi là *type annotation*. Bài này sẽ gặp nhiều kiểu khác nhau để ghi vào đó.',
      ],
      code: { snippet: 'parseAnnotated', lines: [2] },
      scene: {
        type: 'io',
        output: 'parseAnnotated',
        vars: [{ name: 'guess', type: 'u32', value: '42', changed: true }],
      },
    },
    {
      title: 'Bốn kiểu vô hướng',
      kind: 'concept',
      body: [
        'Kiểu **vô hướng** (*scalar*) chứa **một** giá trị đơn lẻ. Rust có bốn kiểu vô hướng chính: số nguyên, số thực, bool và ký tự.',
        'Bên phải không ghi kiểu nào, Rust tự suy ra như ở khung Bộ nhớ. Bài sau học kiểu **ghép**, gom nhiều giá trị làm một.',
      ],
      facts: [
        ['Số nguyên', 'i32, u8, u64…  ví dụ 42'],
        ['Số thực', 'f64, f32  ví dụ 9.5'],
        ['bool', 'true hoặc false'],
        ['char', "một ký tự: 'A', 'ế', '😻'"],
      ],
      code: { snippet: 'scalars', lines: [2, 3, 4, 5] },
      scene: { type: 'io', output: 'scalars', vars: SCALARS },
    },
    {
      title: 'Số nguyên: i và u',
      kind: 'concept',
      body: [
        'Số nguyên là số **không có phần lẻ**. Tên kiểu gồm một chữ và một số: `i` là **có dấu** (âm được), `u` là **không dấu** (chỉ từ 0 trở lên).',
        'Con số là số **bit** kiểu đó chiếm: `u32` ở Bài 5 là số không dấu dài 32 bit. Bảng bên phải là mọi kiểu số nguyên của Rust.',
      ],
      scene: { type: 'ints' },
    },
    {
      title: 'Có dấu, không dấu',
      kind: 'concept',
      body: [
        'Cùng 8 bit, nhưng `u8` chứa `0 … 255`, còn `i8` chứa `-128 … 127`: một nửa số chỗ dành cho số âm.',
        'Tổng quát với *n* bit: không dấu từ 0 đến 2ⁿ − 1; có dấu từ −2ⁿ⁻¹ đến 2ⁿ⁻¹ − 1. Hằng số có sẵn `u8::MIN`, `u8::MAX` cho biết hai đầu đó.',
      ],
      code: { snippet: 'intRanges', lines: [2, 3] },
      scene: { type: 'ints', focus: ['u8', 'i8'], ranges: true },
    },
    {
      title: 'u8 là 8 ô bit',
      kind: 'step',
      body: [
        'Mỗi bit chỉ là `0` hoặc `1`, mỗi ô mang một giá trị: 1, 2, 4, … 128. Giá trị của số là tổng các ô đang bật.',
        '8 bit có 2⁸ = 256 cách bật tắt, nên `u8` có đúng 256 giá trị. Bật hết cả 8 ô là số lớn nhất: `255`.',
      ],
      code: { snippet: 'intRanges', lines: [2] },
      scene: {
        type: 'bits',
        ty: 'u8',
        value: 255,
        expr: 'u8::MAX',
        outcome: { kind: 'ok', text: 'Cả 8 bit đều là 1: 128 + 64 + … + 1 = `255`.' },
      },
    },
    {
      title: 'i8: bit đầu mang giá trị âm',
      kind: 'step',
      body: [
        'Số có dấu lưu theo kiểu **bù hai** (*two’s complement*): bit đầu tiên mang giá trị `-128` thay vì `128`.',
        'Chỉ bật bit đầu là số nhỏ nhất `-128`. Bật 7 bit còn lại là số lớn nhất `127`. Vẫn 256 giá trị, chỉ dời một nửa sang phía âm.',
      ],
      code: { snippet: 'intRanges', lines: [3] },
      scene: {
        type: 'bits',
        ty: 'i8',
        value: -128,
        expr: 'i8::MIN',
        outcome: { kind: 'ok', text: '`1000_0000` = `-128`: số nhỏ nhất của `i8`.' },
      },
    },
    {
      title: 'Thêm bit, khoảng rộng gấp bội',
      kind: 'result',
      body: [
        'Mỗi bit thêm vào làm khoảng giá trị rộng gấp đôi. `u32` lên tới `4294967295` (hơn 4 tỉ), `i32` khoảng `-2147483648 … 2147483647`.',
        'Chạy chương trình bên phải là thấy đúng các con số trong bảng.',
      ],
      code: { snippet: 'intRanges', lines: [4, 5] },
      scene: { type: 'ints', focus: ['u8', 'i8', 'u32', 'i32'], ranges: true },
    },
    {
      title: 'isize và usize',
      kind: 'concept',
      body: [
        'Hai kiểu này dài theo **máy**: 64 bit trên máy 64-bit, 32 bit trên máy 32-bit. Rust Playground chạy máy 64-bit nên chương trình bên phải in `usize chiếm 8 byte`.',
        'Chỗ hay dùng `usize` nhất là **vị trí** (*index*) của phần tử trong một danh sách: gặp ở Bài 8.',
      ],
      code: { snippet: 'usize' },
      scene: { type: 'ints', focus: ['isize', 'usize'], ranges: true },
    },
    {
      title: 'Viết số theo nhiều cách',
      kind: 'step',
      body: [
        'Dấu `_` trong `98_222` chỉ để dễ đọc, giống `98.222` trên giấy. `0x` là hệ 16, `0o` hệ 8, `0b` hệ 2. `b\'A\'` là **byte**: mã của chữ A, kiểu `u8`.',
        'Hậu tố như `57u8` ghi luôn kiểu vào số. Không ghi kiểu, không hậu tố thì số nguyên mặc định là `i32`.',
      ],
      note: { kind: 'tip', text: 'Chưa biết chọn kiểu nào thì cứ để mặc định `i32`.' },
      code: { snippet: 'literals', lines: [2, 3, 4, 5, 6, 7] },
      scene: {
        type: 'io',
        output: 'literals',
        vars: [
          { name: 'decimal', type: 'i32', value: '98_222' },
          { name: 'hex', type: 'i32', value: '0xff' },
          { name: 'octal', type: 'i32', value: '0o77' },
          { name: 'binary', type: 'i32', value: '0b1111_0000' },
          { name: 'byte', type: 'u8', value: "b'A'", changed: true },
          { name: 'typed', type: 'u8', value: '57u8', changed: true },
        ],
      },
    },
    {
      title: "b'A' bên trong là số 65",
      kind: 'result',
      body: [
        'Mỗi literal chỉ là một cách viết, giá trị bên trong vẫn là số: terminal in `hex = 255`, `binary = 240`, `byte = 65`.',
        "Chữ A có mã 65, nằm vừa trong một `u8`: `0100_0001`.",
      ],
      code: { snippet: 'literals', lines: [6, 13] },
      scene: {
        type: 'bits',
        ty: 'u8',
        value: 65,
        expr: "b'A'",
        outcome: { kind: 'ok', text: '64 + 1 = `65`: mã của chữ `A`.' },
      },
    },
    {
      title: 'Tràn số: 255 + 1',
      kind: 'problem',
      body: [
        '`u8` đang là `255` mà cộng thêm 1 thì sao? Kết quả đúng là `256` = `1_0000_0000`: cần tới **9 bit**.',
        '`u8` chỉ có 8 ô, bit thứ 9 không có chỗ chứa. Đó là **tràn số** (*integer overflow*).',
      ],
      code: { snippet: 'overflowPanic', lines: [2, 5] },
      scene: {
        type: 'bits',
        ty: 'u8',
        value: 0,
        expr: '255 + 1',
        carry: true,
        outcome: { kind: 'bad', text: '`256` vượt quá `u8::MAX` (`255`).' },
      },
    },
    {
      title: 'Bản debug: panic',
      kind: 'result',
      body: [
        '`cargo run` mặc định build bản **debug**: Rust cài sẵn phép kiểm tra tràn số. `level` lên `254`, `255`, tới lần cộng tiếp theo thì chương trình **panic**: *attempt to add with overflow*.',
        'Panic là chương trình dừng lại vì lỗi, chi tiết ở Bài 36. Dòng `panicked at src/main.rs:5:9` chỉ đúng chỗ `level += 1`.',
      ],
      code: { snippet: 'overflowPanic', lines: [5] },
      scene: {
        type: 'io',
        output: 'overflowPanic',
        panic: true,
        vars: [{ name: 'level', type: 'u8', mut: true, value: '255', changed: true }],
      },
    },
    {
      title: 'Bản release: quay vòng',
      kind: 'careful',
      body: [
        'Build bản **release** (`cargo build --release`, Bài 3) thì không có phép kiểm tra đó. Bit thứ 9 bị bỏ đi, số **quay vòng** về đầu: `256` thành `0`, `257` thành `1`.',
        'Không panic, nhưng giá trị sai mà không ai báo. Dựa vào chuyện quay vòng này bị coi là **lỗi** trong code.',
      ],
      code: { snippet: 'overflowPanic', lines: [5] },
      scene: {
        type: 'bits',
        ty: 'u8',
        value: 0,
        expr: '255 + 1',
        outcome: { kind: 'warn', text: 'Bỏ bit thứ 9, còn `0000_0000` = `0`.' },
      },
    },
    {
      title: 'Tự chọn cách xử lý tràn số',
      kind: 'practice',
      body: [
        'Nếu tràn số có thể xảy ra, hãy nói rõ muốn gì bằng một trong bốn họ method của số nguyên. Bên phải: `250 + 10` trên `u8`.',
        '`{:?}` in được những giá trị như `None` hay `(4, true)`. `None` nghĩa là "không có kết quả", chi tiết ở Bài 24.',
      ],
      facts: [
        ['wrapping_*', 'luôn quay vòng: 4'],
        ['checked_*', 'tràn thì trả None'],
        ['overflowing_*', 'giá trị kèm "có tràn không": (4, true)'],
        ['saturating_*', 'dừng ở MAX hoặc MIN: 255'],
      ],
      code: { snippet: 'overflowMethods', lines: [4, 5, 6, 7] },
      scene: {
        type: 'io',
        output: 'overflowMethods',
        vars: [{ name: 'hp', type: 'u8', value: '250' }],
      },
    },
    {
      title: 'Thử thách: làng 300 người',
      kind: 'challenge',
      body: ['`300` không vừa kiểu `u8`. Đổi kiểu của `villagers` để chương trình in đúng.'],
      code: { snippet: 'bigStart' },
      scene: {
        type: 'challenge',
        goal: 'Đổi kiểu để in đúng dòng bên dưới.',
        starter: 'bigStart',
        solution: 'bigSolution',
        hints: [
          'Bấm Chạy và đọc lỗi: `300` nằm ngoài khoảng `0..=255` của `u8`.',
          'Cần kiểu số nguyên nhiều bit hơn: `u16` chứa tới `65535`.',
          'Dòng 2 thành `let villagers: u16 = 300;`.',
        ],
      },
    },
    {
      title: 'Số thực: f64 và f32',
      kind: 'concept',
      body: [
        'Số có phần thập phân là **số thực** (*floating-point*): `f64` (64 bit) và `f32` (32 bit), đều có dấu. Không ghi kiểu thì mặc định là `f64`.',
        'Trên máy hiện nay `f64` chạy nhanh gần bằng `f32` mà chính xác hơn nhiều: so `1.0 / 3.0` ở hai dòng cuối terminal.',
      ],
      code: { snippet: 'floats', lines: [2, 3, 5, 6] },
      scene: {
        type: 'io',
        output: 'floats',
        vars: [
          { name: 'x', type: 'f64', value: '2.5', bytes: 8 },
          { name: 'y', type: 'f32', value: '3.25', bytes: 4 },
          { name: 'a', type: 'f64', value: '0.3333333333333333', bytes: 8, changed: true },
          { name: 'b', type: 'f32', value: '0.33333334', bytes: 4, changed: true },
        ],
      },
    },
    {
      title: 'Phép tính',
      kind: 'step',
      body: [
        'Mọi kiểu số đều có cộng `+`, trừ `-`, nhân `*`, chia `/` và chia lấy dư `%`.',
        'Mỗi phép tính cho ra một giá trị, gắn vào một biến. Kiểu của kết quả theo kiểu của hai số đem tính: số nguyên với số nguyên ra số nguyên.',
      ],
      code: { snippet: 'operations', lines: [2, 3, 4, 5, 6, 7] },
      scene: opsScene([]),
    },
    {
      title: 'Chia số nguyên bỏ phần lẻ',
      kind: 'careful',
      body: [
        '`-5 / 3` là `-1.66…`, nhưng hai số nguyên chia nhau thì phần lẻ bị **bỏ đi** về phía 0: được `-1`, không phải `-2`.',
        '`43 % 5` là phần dư: 43 = 8 × 5 + 3, nên được `3`.',
      ],
      code: { snippet: 'operations', lines: [6, 7] },
      scene: opsScene(['truncated', 'remainder']),
    },
    {
      title: 'bool: true hoặc false',
      kind: 'concept',
      body: [
        'Kiểu `bool` chỉ có hai giá trị `true` và `false`, chiếm 1 byte. Phép so sánh như `100 > 50` cho ra một `bool`.',
        'Chỗ dùng `bool` nhiều nhất là điều kiện của `if`: Bài 11.',
      ],
      code: { snippet: 'booleans', lines: [2, 3, 4] },
      scene: {
        type: 'io',
        output: 'booleans',
        vars: [
          { name: 't', type: 'bool', value: 'true', bytes: 1 },
          { name: 'f', type: 'bool', value: 'false', bytes: 1 },
          { name: 'is_big', type: 'bool', value: 'true', bytes: 1, changed: true },
        ],
      },
    },
    {
      title: 'char: một ký tự Unicode',
      kind: 'concept',
      body: [
        '`char` viết trong **nháy đơn** `\'z\'`; nháy kép `"z"` là chuỗi. Mỗi `char` chiếm 4 byte, chứa được một ký tự Unicode bất kỳ: chữ có dấu, chữ Hán, emoji.',
        '"Một chữ" theo mắt người đọc không phải lúc nào cũng là một `char`. Chuyện này để Bài 34, khi học chuỗi tiếng Việt.',
      ],
      code: { snippet: 'chars', lines: [2, 3, 4, 5] },
      scene: {
        type: 'io',
        output: 'chars',
        vars: [
          { name: 'c', type: 'char', value: "'z'", bytes: 4 },
          { name: 'z', type: 'char', value: "'ℤ'", bytes: 4 },
          { name: 'heart_eyed_cat', type: 'char', value: "'😻'", bytes: 4 },
          { name: 'e', type: 'char', value: "'ế'", bytes: 4, changed: true },
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Bốn kiểu vô hướng, mỗi biến chứa một giá trị:'],
      facts: [
        ['i8 … i128, isize', 'Số nguyên có dấu; mặc định i32'],
        ['u8 … u128, usize', 'Số nguyên không dấu, từ 0'],
        ['f64, f32', 'Số thực; mặc định f64'],
        ['bool', 'true / false, 1 byte'],
        ['char', "'A', nháy đơn, 4 byte"],
        ['Tràn số', 'debug: panic · release: quay vòng'],
      ],
      note: { kind: 'tip', text: 'Bài sau: kiểu ghép, gom nhiều giá trị làm một: tuple và array.' },
      code: { snippet: 'scalars' },
      scene: { type: 'io', output: 'scalars', vars: SCALARS.map((v) => ({ ...v, bytes: BYTES[v.type!] })) },
    },
  ],
  pitfalls: [
    {
      title: 'Cộng số nguyên với số thực',
      kind: 'pitfall',
      body: [
        '`5` là số nguyên, `2.5` là số thực. Rust không tự đổi kiểu cho bạn, nên báo `E0277`: *cannot add a float to an integer*.',
        'Danh sách dài *the following other types implement…* bên dưới có thể bỏ qua. Sửa: viết `5.0 + 2.5`.',
      ],
      code: { snippet: 'mix', lines: [2] },
      scene: { type: 'error', snippet: 'mix', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Ký tự trong nháy kép',
      kind: 'pitfall',
      body: [
        '`"A"` trong nháy kép là chuỗi `&str`, không phải `char`. Rust báo `E0308`: cần `char`, nhận `&str`.',
        '`help` chỉ luôn cách sửa: dùng nháy đơn `\'A\'`.',
      ],
      code: { snippet: 'charQuotes', lines: [2] },
      scene: { type: 'error', snippet: 'charQuotes', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Số âm cho kiểu không dấu',
      kind: 'pitfall',
      body: [
        '`u32` không chứa được số âm. Rust báo `E0600`: không dùng được dấu `-` với `u32`, kèm note *unsigned values cannot be negated*.',
        'Giá trị có thể âm (nhiệt độ, tiền nợ…) thì chọn kiểu có dấu: `i32`.',
      ],
      code: { snippet: 'negative', lines: [2] },
      scene: { type: 'error', snippet: 'negative', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Chia số nguyên mà mong ra số lẻ',
      kind: 'pitfall',
      body: [
        '7 cái bánh chia 2 người, chương trình in `Mỗi người 3 cái bánh`. Không lỗi gì cả: `7 / 2` giữa hai số nguyên bỏ phần lẻ.',
        'Cần `3.5` thì dùng số thực ngay từ đầu: `7.0 / 2.0`.',
      ],
      code: { snippet: 'intDiv', lines: [4] },
      scene: {
        type: 'io',
        output: 'intDiv',
        vars: [
          { name: 'total', type: 'i32', value: '7' },
          { name: 'people', type: 'i32', value: '2' },
          { name: 'each', type: 'i32', value: '3', changed: true },
        ],
      },
    },
    {
      title: 'Tràn số ngay lúc biên dịch',
      kind: 'pitfall',
      body: [
        'Ở đây Rust thấy trước `x` là `255`, nên `x + 1` chắc chắn tràn. Thay vì đợi tới lúc chạy mới panic, Rust **từ chối biên dịch**: *this arithmetic operation will overflow*.',
        'Note cho biết đây là quy tắc `arithmetic_overflow`, mặc định bật (*deny*). Sửa bằng kiểu lớn hơn, hoặc một method ở bước *Tự chọn cách xử lý tràn số*.',
      ],
      code: { snippet: 'overflowConst', lines: [2, 3] },
      scene: { type: 'error', snippet: 'overflowConst', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Kiểu `i8` chứa được những số nào?',
      options: [
        { text: '`-128 … 127`', correct: true, why: 'Có dấu, 8 bit: từ −2⁷ đến 2⁷ − 1.' },
        { text: '`0 … 255`', why: 'Đó là `u8`, kiểu không dấu.' },
        { text: '`-127 … 127`', why: 'Thiếu `-128`: bit đầu mang giá trị −128, bật riêng nó là được `-128`.' },
        { text: '`-256 … 255`', why: '8 bit chỉ có 256 giá trị, khoảng này cần 512.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra hai dòng gì?',
      code: { snippet: 'quizOps' },
      options: [
        { text: '`-3` rồi `1`', correct: true, why: '`-7 / 2` là −3,5, bỏ phần lẻ về phía 0 được `-3`. 7 = 2 × 3 + 1, dư `1`.' },
        { text: '`-4` rồi `1`', why: 'Rust bỏ phần lẻ về phía 0, không làm tròn xuống.' },
        { text: '`-3.5` rồi `1`', why: 'Hai số nguyên chia nhau cho ra số nguyên.' },
        { text: '`-3` rồi `2`', why: '`%` là phần dư: 7 chia 3 được 2, dư 1.' },
      ],
    },
    {
      question: 'Với `let hp: u8 = 250;`, `hp.checked_add(10)` cho ra gì?',
      options: [
        { text: '`None`', correct: true, why: '`250 + 10` tràn `u8`, nên `checked_add` trả `None`.' },
        { text: '`4`', why: 'Đó là `wrapping_add`: quay vòng.' },
        { text: '`255`', why: 'Đó là `saturating_add`: dừng ở MAX.' },
        { text: 'Chương trình panic', why: 'Họ `checked_*` không panic: báo tràn bằng `None`.' },
      ],
    },
    {
      question: 'Dòng nào tạo được một `char`?',
      options: [
        { text: "`let c = 'ế';`", correct: true, why: 'Nháy đơn, một ký tự: chữ có dấu cũng là một `char` hợp lệ.' },
        { text: '`let c = "ế";`', why: 'Nháy kép là chuỗi `&str`.' },
        { text: "`let c: char = 'ab';`", why: 'Một `char` chỉ chứa một ký tự.' },
        { text: '`let c: char = 65;`', why: '`65` là số nguyên, không tự thành ký tự.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Tốc độ trung bình',
      kind: 'exercise',
      body: ['Đi 7 km trong 2 giờ, nhưng chương trình in `3 km/h`. Sửa để ra đúng tốc độ.'],
      code: { snippet: 'exSpeedStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng tốc độ bên dưới.',
        starter: 'exSpeedStart',
        solution: 'exSpeedSolution',
        hints: [
          'Hai số nguyên chia nhau thì phần lẻ bị bỏ.',
          'Số viết có phần thập phân thì Rust hiểu là số thực `f64`.',
          'Đổi thành `let distance = 7.0;` và `let hours = 2.0;`.',
        ],
      },
    },
    {
      title: 'Máu không xuống dưới 0',
      kind: 'exercise',
      body: ['Máu `20`, trúng `30` sát thương. `u8` không có số âm nên chương trình không biên dịch được. Cho máu dừng ở `0`.'],
      code: { snippet: 'exHealthStart' },
      scene: {
        type: 'challenge',
        goal: 'Máu dừng ở 0 thay vì tràn số.',
        starter: 'exHealthStart',
        solution: 'exHealthSolution',
        hints: [
          'Đọc lỗi: `20_u8 - 30_u8` sẽ tràn số.',
          'Cần phép trừ "chạm MIN thì dừng": họ method `saturating_*`.',
          'Dòng 4 thành `let health = health.saturating_sub(damage);`.',
        ],
      },
    },
    {
      title: 'Nhiệt độ âm',
      kind: 'exercise',
      body: ['Trời lạnh `-5` độ, nhưng kiểu của biến không chứa được số âm. Sửa kiểu.'],
      code: { snippet: 'exTempStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa kiểu để in đúng dòng bên dưới.',
        starter: 'exTempStart',
        solution: 'exTempSolution',
        hints: [
          'Đọc lỗi: kiểu không dấu không có số âm.',
          'Cần kiểu có dấu, tên bắt đầu bằng `i`.',
          'Dòng 2 thành `let temperature: i32 = -5;`.',
        ],
      },
    },
    {
      title: 'Điểm chữ',
      kind: 'exercise',
      body: ['Chương trình muốn in `Điểm: A+` nhưng dòng 2 sai kiểu. Sửa lại.'],
      code: { snippet: 'exGradeStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exGradeStart',
        solution: 'exGradeSolution',
        hints: [
          'Đọc lỗi: cần `char` nhưng nhận `&str`.',
          '`char` viết trong nháy đơn; nháy kép là chuỗi.',
          "Dòng 2 thành `let grade: char = 'A';`.",
        ],
      },
    },
  ],
};

export default lesson;
