import type { BoxItem, IoLine, IoVar, LessonDef, Scene } from '../types';
import tuple from './tuple.rs?raw';
import destructure from './destructure.rs?raw';
import tupleIndex from './tuple-index.rs?raw';
import unit from './unit.rs?raw';
import array from './array.rs?raw';
import months from './months.rs?raw';
import arrayType from './array-type.rs?raw';
import arrayAccess from './array-access.rs?raw';
import indexInput from './index-input.rs?raw';
import lastStart from './challenge-last-start.rs?raw';
import lastSolution from './challenge-last-solution.rs?raw';
import tupleField from './pitfall-tuple-field.rs?raw';
import mixed from './pitfall-mixed.rs?raw';
import display from './pitfall-display.rs?raw';
import indexI32 from './pitfall-index-i32.rs?raw';
import size from './pitfall-size.rs?raw';
import quizTuple from './quiz-tuple.rs?raw';
import exAgeStart from './ex-age-start.rs?raw';
import exAgeSolution from './ex-age-solution.rs?raw';
import exDebugStart from './ex-debug-start.rs?raw';
import exDebugSolution from './ex-debug-solution.rs?raw';
import exDestructureStart from './ex-destructure-start.rs?raw';
import exDestructureSolution from './ex-destructure-solution.rs?raw';
import exIndexStart from './ex-index-start.rs?raw';
import exIndexSolution from './ex-index-solution.rs?raw';

// Các chương trình chạy được trên Rust Playground: stdout trên sân khấu là stdout thật của snippet.
// Riêng index-input.rs đọc bàn phím (Playground không nhập được): terminal của nó là output thật khi chạy
// trên máy với `cargo run`, gõ 2 rồi gõ 10 (số thread trong dòng panic thay đổi mỗi lần chạy).

const TUP: BoxItem[] = [
  { value: '500', type: 'i32' },
  { value: '6.4', type: 'f64' },
  { value: '1', type: 'u8' },
];
const A: BoxItem[] = ['1', '2', '3', '4', '5'].map((value) => ({ value }));
const MONTHS: BoxItem[] = Array.from({ length: 12 }, (_, i) => ({ value: `"Tháng ${i + 1}"` }));

const PROMPT: IoLine = { text: 'Nhập vị trí (index) trong mảng:' };
const RUN_OK: IoLine[] = [PROMPT, { text: '2', input: true }, { text: 'Phần tử ở vị trí 2 là: 3' }];
const RUN_PANIC: IoLine[] = [
  PROMPT,
  { text: '10', input: true },
  { text: '', err: true },
  { text: "thread 'main' (428716) panicked at src/main.rs:19:19:", err: true },
  { text: 'index out of bounds: the len is 5 but the index is 10', err: true },
  { text: 'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace', err: true },
];
const aVar: IoVar = { name: 'a', type: '[i32; 5]', value: '[1, 2, 3, 4, 5]' };

/** Array a của index-input.rs, người dùng nhập 10 */
const outOfBounds = (outcome: Extract<Scene, { type: 'boxes' }>['outcome']): Scene => ({
  type: 'boxes',
  kind: 'array',
  name: 'a',
  ty: '[i32; 5]',
  items: A,
  access: 'a[index]  với index = 10',
  outside: 10,
  outcome,
});

const lesson: LessonDef = {
  slug: '08-compound-types',
  number: 8,
  title: 'Kiểu ghép: tuple, array',
  book: 'ch03-02-data-types',
  snippets: {
    tuple: { file: 'src/main.rs', src: tuple },
    destructure: { file: 'src/main.rs', src: destructure },
    tupleIndex: { file: 'src/main.rs', src: tupleIndex },
    unit: { file: 'src/main.rs', src: unit },
    array: { file: 'src/main.rs', src: array },
    months: { file: 'src/main.rs', src: months },
    arrayType: { file: 'src/main.rs', src: arrayType },
    arrayAccess: { file: 'src/main.rs', src: arrayAccess },
    indexInput: { file: 'src/main.rs', src: indexInput },
    lastStart: { file: 'src/main.rs', src: lastStart },
    lastSolution: { file: 'src/main.rs', src: lastSolution },
    tupleField: { file: 'src/main.rs', src: tupleField },
    mixed: { file: 'src/main.rs', src: mixed },
    display: { file: 'src/main.rs', src: display },
    indexI32: { file: 'src/main.rs', src: indexI32 },
    size: { file: 'src/main.rs', src: size },
    quizTuple: { file: 'src/main.rs', src: quizTuple },
    exAgeStart: { file: 'src/main.rs', src: exAgeStart },
    exAgeSolution: { file: 'src/main.rs', src: exAgeSolution },
    exDebugStart: { file: 'src/main.rs', src: exDebugStart },
    exDebugSolution: { file: 'src/main.rs', src: exDebugSolution },
    exDestructureStart: { file: 'src/main.rs', src: exDestructureStart },
    exDestructureSolution: { file: 'src/main.rs', src: exDestructureSolution },
    exIndexStart: { file: 'src/main.rs', src: exIndexStart },
    exIndexSolution: { file: 'src/main.rs', src: exIndexSolution },
  },
  steps: [
    {
      title: 'Gom nhiều giá trị làm một',
      kind: 'concept',
      body: [
        'Bài 7 là kiểu vô hướng: mỗi biến một giá trị. Kiểu **ghép** (*compound*) gom nhiều giá trị thành **một** kiểu.',
        'Rust có sẵn hai kiểu ghép: **tuple** và **array**. Bắt đầu với tuple.',
      ],
      code: { snippet: 'tuple', lines: [2] },
      scene: { type: 'boxes', kind: 'tuple', name: 'tup', ty: '(i32, f64, u8)', items: TUP },
    },
    {
      title: 'Tạo tuple',
      kind: 'step',
      body: [
        'Viết các giá trị trong **ngoặc tròn**, cách nhau dấu phẩy. Mỗi vị trí có kiểu riêng, các kiểu không cần giống nhau: kiểu của cả tuple là `(i32, f64, u8)`.',
        'Tuple dài **cố định**: tạo xong thì không thêm, không bớt được. `{tup:?}` in cả tuple ra: `(500, 6.4, 1)`.',
      ],
      code: { snippet: 'tuple', lines: [2, 3] },
      scene: { type: 'boxes', kind: 'tuple', name: 'tup', ty: '(i32, f64, u8)', items: TUP, output: 'tuple' },
    },
    {
      title: 'Tách tuple: destructuring',
      kind: 'step',
      body: [
        '`tup` gắn với **cả** tuple. Muốn lấy từng giá trị, viết một **pattern** sau `let`: `let (x, y, z) = tup;` tách tuple thành ba biến.',
        'Cách này gọi là *destructuring*: phá tuple ra thành từng phần. Không ghi kiểu nên `1` là `i32`, kiểu mặc định của số nguyên.',
      ],
      code: { snippet: 'destructure', lines: [4] },
      scene: {
        type: 'boxes',
        kind: 'tuple',
        name: 'tup',
        items: [
          { value: '500', type: 'i32' },
          { value: '6.4', type: 'f64' },
          { value: '1', type: 'i32' },
        ],
        binds: [
          { name: 'x', from: 0 },
          { name: 'y', from: 1 },
          { name: 'z', from: 2 },
        ],
        output: 'destructure',
      },
    },
    {
      title: 'Lấy từng phần tử bằng dấu chấm',
      kind: 'step',
      body: [
        'Cách thứ hai: tên tuple, dấu chấm, rồi **vị trí**: `x.0`, `x.1`, `x.2`.',
        'Như hầu hết ngôn ngữ, vị trí đầu tiên là **0**: `x.0` là `500`, không phải `x.1`.',
      ],
      code: { snippet: 'tupleIndex', lines: [4, 5, 6] },
      scene: {
        type: 'boxes',
        kind: 'tuple',
        name: 'x',
        ty: '(i32, f64, u8)',
        items: TUP,
        access: 'x.0   x.1   x.2',
        binds: [
          { name: 'five_hundred', from: 0 },
          { name: 'six_point_four', from: 1 },
          { name: 'one', from: 2 },
        ],
        output: 'tupleIndex',
      },
    },
    {
      title: 'Unit: tuple rỗng ()',
      kind: 'concept',
      body: [
        'Tuple không có giá trị nào có tên riêng: **unit**. Cả giá trị lẫn kiểu đều viết là `()`, nghĩa là "không có gì".',
        'Biểu thức không trả về giá trị nào khác thì ngầm trả về `()`. Gặp lại ở Bài 9, khi viết hàm.',
      ],
      code: { snippet: 'unit', lines: [2] },
      scene: { type: 'boxes', kind: 'tuple', name: 'nothing', ty: '()', items: [], output: 'unit' },
    },
    {
      title: 'Array: cùng kiểu, dài cố định',
      kind: 'concept',
      body: [
        '**Array** cũng gom nhiều giá trị, viết trong **ngoặc vuông**. Khác tuple: mọi phần tử phải **cùng kiểu**.',
        'Khác array ở một số ngôn ngữ khác: array của Rust dài **cố định**. Các ô nằm liền nhau trong bộ nhớ, như hình bên phải.',
      ],
      code: { snippet: 'array', lines: [2] },
      scene: { type: 'boxes', kind: 'array', name: 'a', items: A, output: 'array' },
    },
    {
      title: 'Khi nào dùng array',
      kind: 'practice',
      body: [
        'Khi số phần tử **không bao giờ đổi**: tên 12 tháng luôn là 12. Array nằm trên **stack** như các kiểu đã học (stack và heap: Chương 4).',
        'Cần danh sách dài ngắn tuỳ lúc thì dùng **vector** (`Vec`, Bài 33). Chưa chắc nên chọn cái nào thì gần như chắc là nên chọn vector.',
      ],
      code: { snippet: 'months' },
      scene: { type: 'boxes', kind: 'array', name: 'months', ty: '[&str; 12]', items: MONTHS, output: 'months' },
    },
    {
      title: 'Kiểu của array: [i32; 5]',
      kind: 'step',
      body: [
        'Kiểu array viết trong ngoặc vuông: kiểu của **mỗi** phần tử, dấu chấm phẩy, rồi **số** phần tử.',
        '`[i32; 5]` là "5 số `i32`". Độ dài là một phần của kiểu: `[i32; 5]` và `[i32; 6]` là hai kiểu khác nhau.',
      ],
      code: { snippet: 'arrayType', lines: [2] },
      scene: { type: 'boxes', kind: 'array', name: 'a', ty: '[i32; 5]', items: A },
    },
    {
      title: 'Cùng một giá trị: [3; 5]',
      kind: 'step',
      body: [
        'Muốn mọi phần tử bằng nhau thì viết `[giá trị; số lượng]`. `[3; 5]` là 5 phần tử, phần tử nào cũng là `3`.',
        'Giống hệt `[3, 3, 3, 3, 3]` nhưng gọn hơn.',
      ],
      code: { snippet: 'arrayType', lines: [3, 6] },
      scene: {
        type: 'boxes',
        kind: 'array',
        name: 'b',
        ty: '[i32; 5]',
        items: ['3', '3', '3', '3', '3'].map((value) => ({ value })),
        output: 'arrayType',
      },
    },
    {
      title: 'Lấy phần tử: a[0]',
      kind: 'step',
      body: [
        'Array là một khối bộ nhớ liền, kích thước biết trước. Lấy một phần tử bằng **index** trong ngoặc vuông: `a[0]` là ô đầu tiên.',
        '`first` nhận `1` từ `a[0]`, `second` nhận `2` từ `a[1]`.',
      ],
      code: { snippet: 'arrayAccess', lines: [4, 5] },
      scene: {
        type: 'boxes',
        kind: 'array',
        name: 'a',
        items: A,
        access: 'a[0]   a[1]',
        binds: [
          { name: 'first', from: 0 },
          { name: 'second', from: 1 },
        ],
        output: 'arrayAccess',
      },
    },
    {
      title: 'Index do người dùng nhập',
      kind: 'step',
      body: [
        'Như trò đoán số ở Bài 4–5: đọc một dòng, `parse` thành `usize` (kiểu dùng làm index, Bài 7), rồi lấy `a[index]`.',
        '`cargo run`, gõ `2`: chương trình in `Phần tử ở vị trí 2 là: 3`.',
      ],
      code: { snippet: 'indexInput', lines: [14, 19, 21] },
      scene: {
        type: 'io',
        term: RUN_OK,
        vars: [
          aVar,
          { name: 'index', type: 'usize', value: '2' },
          { name: 'element', type: 'i32', value: '3', changed: true },
        ],
      },
    },
    {
      title: 'Gõ 10 thì sao?',
      kind: 'problem',
      body: [
        'Code này **biên dịch được**: Rust không thể biết trước người dùng sẽ gõ số nào.',
        'Nhưng `a` chỉ có 5 ô, từ `[0]` tới `[4]`. Gõ `10` là đòi một ô không tồn tại.',
      ],
      code: { snippet: 'indexInput', lines: [19] },
      scene: outOfBounds({ kind: 'bad', text: '`a` dài 5, không có ô `[10]`.' }),
    },
    {
      title: 'Panic: index out of bounds',
      kind: 'result',
      body: [
        'Mỗi lần lấy phần tử theo index, Rust kiểm tra index có **nhỏ hơn độ dài** không. Không nhỏ hơn thì **panic** ngay: *index out of bounds: the len is 5 but the index is 10*.',
        '`src/main.rs:19:19` chỉ đúng chỗ `a[index]`. Dòng `println!` cuối không bao giờ chạy.',
      ],
      code: { snippet: 'indexInput', lines: [19] },
      scene: {
        type: 'io',
        term: RUN_PANIC,
        vars: [aVar, { name: 'index', type: 'usize', value: '10', changed: true }],
      },
    },
    {
      title: 'Panic để giữ an toàn bộ nhớ',
      kind: 'concept',
      body: [
        'Nhiều ngôn ngữ cấp thấp không kiểm tra: index sai thì đọc nhầm vùng nhớ không thuộc về array, chương trình chạy tiếp với dữ liệu rác.',
        'Rust chọn **dừng ngay** thay vì để chuyện đó xảy ra: đây là một biểu hiện của **an toàn bộ nhớ** (*memory safety*). Chương 9 học cách xử lý lỗi mà không cần panic.',
      ],
      code: { snippet: 'indexInput', lines: [19] },
      scene: outOfBounds({ kind: 'ok', text: 'Rust dừng chương trình, không đọc vùng nhớ ngoài `a`.' }),
    },
    {
      title: 'Thử thách: điểm cuối cùng',
      kind: 'challenge',
      body: [
        'Nếu index là con số viết thẳng trong code, Rust biết trước nó sai và **từ chối biên dịch**. Sửa để lấy đúng điểm cuối cùng.',
      ],
      code: { snippet: 'lastStart' },
      scene: {
        type: 'challenge',
        goal: 'Lấy phần tử cuối của `scores` và in ra.',
        starter: 'lastStart',
        solution: 'lastSolution',
        hints: [
          'Bấm Chạy và đọc lỗi: *index out of bounds: the length is 5 but the index is 5*.',
          'Array dài 5 có index từ `0` tới `4`.',
          'Dòng 3 thành `let last = scores[4];`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Hai kiểu ghép có sẵn của Rust, đều dài cố định:'],
      facts: [
        ['(500, 6.4, 1)', 'Tuple: mỗi vị trí một kiểu'],
        ['let (x, y, z) = tup;', 'Destructuring: tách thành biến'],
        ['tup.0', 'Lấy phần tử tuple, đếm từ 0'],
        ['()', 'Unit: tuple rỗng, "không có gì"'],
        ['[i32; 5]', 'Array: 5 phần tử cùng kiểu i32'],
        ['[3; 5]', '5 phần tử đều là 3'],
        ['a[0]', 'Lấy phần tử array; sai index thì panic'],
      ],
      note: { kind: 'tip', text: 'Bài sau: hàm: tham số, statement & expression, giá trị trả về.' },
      code: { snippet: 'arrayAccess' },
      scene: {
        type: 'boxes',
        kind: 'array',
        name: 'a',
        items: A,
        binds: [
          { name: 'first', from: 0 },
          { name: 'second', from: 1 },
        ],
        output: 'arrayAccess',
      },
    },
  ],
  pitfalls: [
    {
      title: 'Lấy vị trí tuple không có',
      kind: 'pitfall',
      body: [
        'Tuple 3 phần tử có vị trí `0`, `1`, `2`. `tup.3` là lỗi `E0609`: *no field `3`*, và note liệt kê luôn các vị trí có thật.',
        'Với tuple, Rust luôn bắt lỗi này lúc biên dịch, vì vị trí phải là con số viết thẳng trong code.',
      ],
      code: { snippet: 'tupleField', lines: [3] },
      scene: { type: 'error', snippet: 'tupleField', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Array trộn kiểu',
      kind: 'pitfall',
      body: [
        'Phần tử đầu là số nguyên `1`, nên Rust chốt cả array là số nguyên. Tới `2.5` thì báo `E0308`: *expected integer, found floating-point number*.',
        'Cần trộn kiểu thì dùng tuple. Cần số thực thì viết hết bằng số thực: `[1.0, 2.5, 3.0]`.',
      ],
      code: { snippet: 'mixed', lines: [2] },
      scene: { type: 'error', snippet: 'mixed', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'In array bằng {}',
      kind: 'pitfall',
      body: [
        '`{}` chỉ in được những kiểu có cách hiển thị cho người đọc (*Display*). Array không có, nên báo `E0277`.',
        'Note gợi ý luôn: dùng `{:?}` (viết gọn trong chuỗi là `{a:?}`). Tuple cũng vậy.',
      ],
      code: { snippet: 'display', lines: [3] },
      scene: { type: 'error', snippet: 'display', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Index kiểu i32',
      kind: 'pitfall',
      body: [
        'Index phải là `usize`. Dùng biến `i32` là lỗi `E0277`: *cannot be indexed by `i32`*, kèm lời nhắc *slice indices are of type `usize`*.',
        'Phần dưới trỏ vào code của thư viện chuẩn, bỏ qua được. Sửa: `let i: usize = 1;`.',
      ],
      code: { snippet: 'indexI32', lines: [3, 4] },
      scene: { type: 'error', snippet: 'indexI32', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Ghi sai độ dài trong kiểu',
      kind: 'pitfall',
      body: [
        'Kiểu nói 3 phần tử mà viết 4: lỗi `E0308`, *expected an array with a size of 3, found one with a size of 4*.',
        '`help` gợi ý sửa kiểu thành `[i32; 4]`. Nhớ: độ dài là một phần của kiểu.',
      ],
      code: { snippet: 'size', lines: [2] },
      scene: { type: 'error', snippet: 'size', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizTuple' },
      options: [
        { text: '`a 1 true`', correct: true, why: '`t.1` là phần tử thứ hai (`\'a\'`). Pattern `(n, _, b)` lấy phần tử đầu và cuối, `_` bỏ qua phần tử giữa.' },
        { text: '`1 1 true`', why: 'Vị trí đếm từ 0: `t.1` là phần tử **thứ hai**.' },
        { text: '`1 a true`', why: 'Dòng in bắt đầu bằng `t.1`, rồi mới tới `n` và `b`.' },
        { text: 'Không biên dịch được vì có `_`', why: '`_` trong pattern nghĩa là "bỏ qua vị trí này", hoàn toàn hợp lệ.' },
      ],
    },
    {
      question: '`[0u8; 4]` có kiểu gì?',
      options: [
        { text: '`[u8; 4]`', correct: true, why: '4 phần tử, mỗi phần tử là `0u8`.' },
        { text: '`[u8; 0]`', why: 'Số sau dấu chấm phẩy là số lượng (4), không phải giá trị.' },
        { text: '`(u8, u8, u8, u8)`', why: 'Ngoặc tròn là tuple. Đây là array.' },
        { text: '`[4; u8]`', why: 'Kiểu array viết kiểu phần tử trước, số lượng sau.' },
      ],
    },
    {
      question: 'Điều nào **đúng**?',
      options: [
        { text: 'Phần tử array phải cùng kiểu; tuple thì không cần', correct: true, why: 'Đó là khác biệt chính giữa hai kiểu ghép.' },
        { text: 'Array thêm được phần tử khi chương trình đang chạy', why: 'Array dài cố định. Cần thêm bớt thì dùng `Vec`.' },
        { text: 'Phần tử đầu tiên của tuple là `tup.1`', why: 'Vị trí đếm từ 0: phần tử đầu là `tup.0`.' },
        { text: 'In array bằng `{}` được', why: 'Phải dùng `{:?}`: array không có cách hiển thị *Display*.' },
      ],
    },
    {
      question: 'Array `[10, 20, 30]`, index do người dùng gõ vào là `3`. Chuyện gì xảy ra?',
      options: [
        { text: 'Biên dịch được; chạy tới chỗ lấy phần tử thì panic', correct: true, why: 'Rust kiểm tra index lúc chạy: `3` không nhỏ hơn độ dài `3`.' },
        { text: 'Rust từ chối biên dịch', why: 'Rust không biết trước người dùng gõ số nào, nên chỉ kiểm tra được lúc chạy.' },
        { text: 'In ra `30`', why: '`30` ở index `2`. Index `3` không tồn tại.' },
        { text: 'In ra một giá trị rác trong bộ nhớ', why: 'Đó là chuyện ở vài ngôn ngữ cấp thấp. Rust dừng chương trình thay vì đọc bộ nhớ sai.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Lấy tuổi',
      kind: 'exercise',
      body: ['Tuple gồm tên, tuổi, chiều cao. Chương trình in nhầm tên ở chỗ tuổi.'],
      code: { snippet: 'exAgeStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng tuổi như dòng bên dưới.',
        starter: 'exAgeStart',
        solution: 'exAgeSolution',
        hints: [
          'Tuổi là phần tử **thứ hai** của tuple.',
          'Vị trí đếm từ 0, nên phần tử thứ hai là `.1`.',
          'Đổi `person.0` thành `person.1`.',
        ],
      },
    },
    {
      title: 'In cả array',
      kind: 'exercise',
      body: ['Chương trình muốn in cả bảng điểm nhưng không biên dịch được.'],
      code: { snippet: 'exDebugStart' },
      scene: {
        type: 'challenge',
        goal: 'In cả array như dòng bên dưới.',
        starter: 'exDebugStart',
        solution: 'exDebugSolution',
        hints: [
          'Đọc lỗi: array không in được bằng `{}`.',
          'Note trong lỗi gợi ý `{:?}`.',
          'Đổi `{scores}` thành `{scores:?}`.',
        ],
      },
    },
    {
      title: 'Tách đủ ba phần',
      kind: 'exercise',
      body: ['Tuple có ba phần tử, nhưng pattern chỉ có hai tên. Tách đủ ba và in thêm nơi sống.'],
      code: { snippet: 'exDestructureStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exDestructureStart',
        solution: 'exDestructureSolution',
        hints: [
          'Đọc lỗi: *expected a tuple with 3 elements, found one with 2 elements*.',
          'Pattern cần ba tên, ví dụ `(name, age, city)`. Rồi dùng `{city}` trong `println!`.',
          '`let (name, age, city) = info;` và `println!("{name}, {age} tuổi, sống ở {city}");`.',
        ],
      },
    },
    {
      title: 'Index đúng kiểu',
      kind: 'exercise',
      body: ['Lấy màu thứ ba trong array, nhưng biến index sai kiểu.'],
      code: { snippet: 'exIndexStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa kiểu để in đúng dòng bên dưới.',
        starter: 'exIndexStart',
        solution: 'exIndexSolution',
        hints: [
          'Đọc lỗi: array không lấy phần tử bằng `i32` được.',
          'Index phải là `usize`.',
          'Dòng 3 thành `let i: usize = 2;`.',
        ],
      },
    },
  ],
};

export default lesson;
