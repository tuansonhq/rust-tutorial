import type { LessonDef, MemBlock, MemVar, Scene } from '../types';
import copyInt from './copy-int.rs?raw';
import moveString from './move-string.rs?raw';
import moveError from './move-error.rs?raw';
import reassign from './reassign.rs?raw';
import clone from './clone.rs?raw';
import backupStart from './challenge-backup-start.rs?raw';
import backupSolution from './challenge-backup-solution.rs?raw';
import tupleMove from './pitfall-tuple-move.rs?raw';
import loopMove from './pitfall-loop-move.rs?raw';
import quizCloneCopy from './quiz-clone-copy.rs?raw';
import exUseNewOwnerStart from './ex-use-new-owner-start.rs?raw';
import exUseNewOwnerSolution from './ex-use-new-owner-solution.rs?raw';
import exReassignStart from './ex-reassign-start.rs?raw';
import exReassignSolution from './ex-reassign-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: terminal là stdout thật của snippet, lỗi là stderr thật.
// String::from("hello") có len 5, cap 5; String::from("ahoy") có len 4, cap 4 (đã in bằng len()/capacity()).

const H1: MemBlock = { id: 'h1', text: 'hello', cap: 5 };
const H2: MemBlock = { id: 'h2', text: 'hello', cap: 5 };

const str = (name: string, to: string, state?: MemVar['state']): MemVar => ({
  name,
  type: 'String',
  ptr: { to, len: 5, cap: 5 },
  state,
});

const main = (vars: MemVar[]) => [{ fn: 'main()', vars }];

const intVars = (y?: MemVar['state']): MemVar[] => [
  { name: 'x', type: 'i32', value: '5' },
  { name: 'y', type: 'i32', value: '5', state: y },
];

/** Hai biến cùng trỏ một khối heap (hình 4-2 trong sách) */
const shared = (event: string): Scene => ({
  type: 'memory',
  stack: main([str('s1', 'h1'), str('s2', 'h1', 'new')]),
  heap: [H1],
  event,
});

const lesson: LessonDef = {
  slug: '15-move-clone-copy',
  number: 15,
  title: 'Quy tắc ownership: move, clone, Copy',
  book: 'ch04-01-what-is-ownership',
  snippets: {
    copyInt: { file: 'src/main.rs', src: copyInt },
    moveString: { file: 'src/main.rs', src: moveString },
    moveError: { file: 'src/main.rs', src: moveError },
    reassign: { file: 'src/main.rs', src: reassign },
    clone: { file: 'src/main.rs', src: clone },
    backupStart: { file: 'src/main.rs', src: backupStart },
    backupSolution: { file: 'src/main.rs', src: backupSolution },
    tupleMove: { file: 'src/main.rs', src: tupleMove },
    loopMove: { file: 'src/main.rs', src: loopMove },
    quizCloneCopy: { file: 'src/main.rs', src: quizCloneCopy },
    exUseNewOwnerStart: { file: 'src/main.rs', src: exUseNewOwnerStart },
    exUseNewOwnerSolution: { file: 'src/main.rs', src: exUseNewOwnerSolution },
    exReassignStart: { file: 'src/main.rs', src: exReassignStart },
    exReassignSolution: { file: 'src/main.rs', src: exReassignSolution },
  },
  steps: [
    {
      title: 'Gán một số nguyên',
      kind: 'concept',
      body: [
        'Nhiều biến có thể cùng dính tới một dữ liệu theo nhiều cách. Bắt đầu với số nguyên: `let x = 5; let y = x;`.',
        'Dễ đoán: gắn `5` vào `x`, rồi **chép** giá trị trong `x` sang `y`. Số nguyên có kích thước cố định, nên cả hai số `5` đều được push lên stack.',
      ],
      code: { snippet: 'copyInt', lines: [2, 3] },
      scene: { type: 'memory', stack: main(intVars('new')), event: 'chép 5 từ x sang y' },
    },
    {
      title: 'Còn String thì sao?',
      kind: 'concept',
      body: [
        'Bản `String` trông y hệt: `let s2 = s1;`. Nhưng nó không chạy như số nguyên. Trước hết nhìn lại `String`: ba phần nằm trên **stack** là con trỏ `ptr` tới nội dung, độ dài `len` và sức chứa `cap`; nội dung nằm trên **heap**.',
        '`len` là số byte nội dung đang dùng, `cap` là tổng số byte đã xin allocator. Lúc này chưa cần để ý `cap`.',
      ],
      code: { snippet: 'moveString', lines: [2] },
      scene: { type: 'memory', stack: main([str('s1', 'h1', 'new')]), heap: [H1] },
    },
    {
      title: 'Chỉ chép phần trên stack',
      kind: 'step',
      body: [
        '`let s2 = s1;` chép `ptr`, `len`, `cap` trên stack sang `s2`. Dữ liệu trên heap mà con trỏ trỏ tới thì **không** được chép.',
        'Giờ hai con trỏ cùng trỏ vào một chỗ.',
      ],
      code: { snippet: 'moveString', lines: [3] },
      scene: shared('chép ptr, len, cap; heap giữ nguyên'),
    },
    {
      title: 'Nếu chép cả heap?',
      kind: 'concept',
      body: [
        'Rust **không** làm như hình này: chép luôn cả nội dung trên heap. Nếu làm vậy, `s2 = s1` sẽ rất tốn kém khi dữ liệu trên heap lớn.',
      ],
      code: { snippet: 'moveString', lines: [3] },
      scene: {
        type: 'memory',
        stack: main([str('s1', 'h1'), str('s2', 'h2', 'new')]),
        heap: [H1, { ...H2, state: 'new' }],
        event: 'Rust KHÔNG làm thế này',
      },
    },
    {
      title: 'Nguy cơ giải phóng hai lần',
      kind: 'careful',
      body: [
        'Quay lại hình hai con trỏ chung một khối. Biến hết scope thì Rust gọi `drop` dọn heap của nó. `s1` và `s2` cùng hết scope thì cả hai sẽ giải phóng **cùng một vùng nhớ**.',
        'Đó là lỗi **double free**, một trong các lỗi an toàn bộ nhớ: giải phóng hai lần có thể làm hỏng bộ nhớ, thậm chí mở đường cho lỗ hổng bảo mật.',
      ],
      code: { snippet: 'moveString', lines: [2, 3] },
      scene: shared('s1 và s2 cùng drop: giải phóng 2 lần!'),
    },
    {
      title: 'Rust vô hiệu s1',
      kind: 'error',
      body: [
        'Để an toàn, sau `let s2 = s1;` Rust coi `s1` **không còn hợp lệ**, nên hết scope cũng không phải giải phóng gì cho nó.',
        'Thử dùng `s1` sau đó: không biên dịch được.',
      ],
      code: { snippet: 'moveError', lines: [3, 5] },
      scene: { type: 'error', snippet: 'moveError', focus: ['title'], cmd: 'cargo run' },
    },
    {
      title: 'Đọc lỗi: borrow of moved value',
      kind: 'read-error',
      body: [
        '`E0382` kể đủ câu chuyện: `s1` có kiểu `String`, **không có trait `Copy`** nên bị move (dòng 2); *value moved here* ở dòng 3; dòng 5 dùng lại sau khi đã move.',
        'Chữ *borrow* (mượn) là của Bài 17. `help` gợi ý `clone()`, phần sau của bài này.',
      ],
      code: { snippet: 'moveError', lines: [2, 3, 5] },
      scene: { type: 'error', snippet: 'moveError', focus: ['title', 'code', 'caret', 'help'], cmd: 'cargo run' },
    },
    {
      title: 'Đó là move',
      kind: 'result',
      body: [
        'Chép con trỏ, độ dài, sức chứa mà không chép dữ liệu nghe giống *shallow copy*; nhưng Rust còn vô hiệu biến cũ, nên gọi là **move**: `s1` đã được move sang `s2`. Chỉ `s2` hợp lệ, hết scope chỉ mình nó giải phóng bộ nhớ.',
        'Hệ quả của thiết kế này: Rust **không bao giờ tự** chép sâu dữ liệu. Mọi lần tự chép đều rẻ.',
      ],
      code: { snippet: 'moveString', lines: [3, 5] },
      scene: {
        type: 'memory',
        stack: main([str('s1', 'h1', 'moved'), str('s2', 'h1')]),
        heap: [H1],
        event: 's1 đã move sang s2',
        output: 'moveString',
      },
    },
    {
      title: 'Gán giá trị mới: drop ngay',
      kind: 'step',
      body: [
        'Ngược lại, gán hẳn một giá trị mới cho biến đang có thì Rust gọi `drop` và giải phóng giá trị cũ **ngay lập tức**.',
        '`s` nhận `String` mới `ahoy`; chuỗi `hello` không còn ai trỏ tới nên bị drop luôn. Chương trình in `ahoy, world!` (cảnh báo: giá trị đầu chưa đọc lần nào đã bị ghi đè).',
      ],
      code: { snippet: 'reassign', lines: [2, 3, 5] },
      scene: {
        type: 'memory',
        stack: main([{ name: 's', type: 'String', mut: true, ptr: { to: 'h2', len: 4, cap: 4 }, state: 'changed' }]),
        heap: [
          { ...H1, state: 'freed' },
          { id: 'h2', text: 'ahoy', cap: 4, state: 'new' },
        ],
        event: 'drop chuỗi cũ "hello" ngay khi gán',
        output: 'reassign',
      },
    },
    {
      title: 'clone: chép cả heap',
      kind: 'step',
      body: [
        'Muốn chép sâu thật, cả dữ liệu trên heap, thì gọi method **`clone`** (method học ở Chương 5). Đây đúng là hình "chép cả heap" lúc nãy, nhưng do bạn chủ động yêu cầu.',
        'Cả hai cùng hợp lệ: chương trình in `s1 = hello, s2 = hello`. Thấy `clone` là biết có code tốn kém có thể đang chạy.',
      ],
      code: { snippet: 'clone', lines: [3, 5] },
      scene: {
        type: 'memory',
        stack: main([str('s1', 'h1'), str('s2', 'h2', 'new')]),
        heap: [H1, { ...H2, state: 'new' }],
        event: 'clone: cấp phát khối mới và chép nội dung',
        output: 'clone',
      },
    },
    {
      title: 'Số nguyên không cần clone',
      kind: 'concept',
      body: [
        'Nhưng ví dụ số nguyên đầu bài chạy được, `x` vẫn dùng được sau `let y = x;` mà không cần `clone`. Mâu thuẫn?',
        'Không: số nguyên có kích thước biết trước, nằm **trọn** trên stack, chép rất nhanh. Không có gì khác nhau giữa chép nông và chép sâu, nên chẳng có lý do vô hiệu `x`.',
      ],
      code: { snippet: 'copyInt', lines: [3, 5] },
      scene: { type: 'memory', stack: main(intVars()), output: 'copyInt' },
    },
    {
      title: 'Trait Copy',
      kind: 'concept',
      body: [
        'Rust có một đánh dấu đặc biệt: trait **`Copy`** (trait học ở Chương 10). Kiểu có `Copy` thì gán sang biến khác là **chép**, không move, biến cũ vẫn dùng được. Kiểu nào có `Drop` (cần làm gì đó lúc hết scope) thì không được có `Copy`.',
        'Có `Copy`: mọi kiểu số nguyên, `bool`, mọi kiểu số thực, `char`, và tuple chỉ gồm các kiểu `Copy`: `(i32, i32)` có, `(i32, String)` thì không. Cần cấp phát hay là tài nguyên thì không có `Copy`.',
      ],
      code: { snippet: 'copyInt', lines: [3] },
      scene: {
        type: 'memory',
        stack: main([...intVars(), { name: 'p', type: '(i32, i32)', value: '(1, 2)' }, str('s', 'h1')]),
        heap: [H1],
        event: 'x, y, p: Copy · s: String, không Copy',
      },
    },
    {
      title: 'Thử thách: bản sao lưu',
      kind: 'challenge',
      body: ['Cần **hai** chuỗi độc lập: `original` và `backup`, cả hai đều in được.'],
      code: { snippet: 'backupStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'backupStart',
        solution: 'backupSolution',
        hints: [
          'Đọc lỗi `E0382`: `original` đã move sang `backup` ở dòng 3.',
          'Muốn cả hai cùng có dữ liệu riêng thì phải chép sâu, đúng như `help` gợi ý.',
          'Dòng 3 thành `let backup = original.clone();`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Gán một giá trị cho biến khác:'],
      facts: [
        ['let s2 = s1; (String)', 'Move: chép ptr/len/cap, s1 hết hợp lệ'],
        ['Dùng s1 sau move', 'Lỗi E0382: borrow of moved value'],
        ['s = String::from(…)', 'Giá trị cũ bị drop ngay'],
        ['s1.clone()', 'Chép sâu cả heap: tốn kém, phải gọi rõ ràng'],
        ['let y = x; (i32)', 'Copy: chép giá trị, x vẫn dùng được'],
        ['Kiểu có Copy', 'Số nguyên, số thực, bool, char, tuple toàn kiểu Copy'],
      ],
      note: { kind: 'tip', text: 'Bài sau: truyền giá trị vào hàm và trả về từ hàm cũng move hoặc copy y như vậy.' },
      code: { snippet: 'moveString' },
      scene: {
        type: 'memory',
        stack: main([str('s1', 'h1', 'moved'), str('s2', 'h1')]),
        heap: [H1],
        output: 'moveString',
      },
    },
  ],
  pitfalls: [
    {
      title: 'Tuple có String',
      kind: 'pitfall',
      body: [
        '`(1, 2)` chỉ gồm số nên có `Copy`: gán xong `point` vẫn dùng được. `(30, String::from("Lan"))` có một `String` nên **không** có `Copy`: gán là move, dùng lại `person` là lỗi `E0382` (`{:?}` dùng để in cả tuple, Chương 5 nói kỹ).',
        'Lỗi ghi rõ kiểu `(i32, String)` *does not implement the `Copy` trait*.',
      ],
      code: { snippet: 'tupleMove', lines: [2, 3, 6, 7, 8] },
      scene: { type: 'error', snippet: 'tupleMove', focus: ['title', 'code', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Move trong vòng lặp',
      kind: 'pitfall',
      body: [
        'Vòng đầu, `s` được move vào `t`. Vòng thứ hai, `s` không còn gì để move: lỗi `E0382`, *value moved here, in previous iteration of loop*.',
        'Lỗi chỉ ra cả vòng lặp đang chứa nó (*inside of this loop*).',
      ],
      code: { snippet: 'loopMove', lines: [2, 4, 5] },
      scene: { type: 'error', snippet: 'loopMove', focus: ['title', 'code', 'caret'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Sau `let s2 = s1;` với `s1` là `String`, cái gì được chép?',
      options: [
        { text: '`ptr`, `len`, `cap` trên stack; nội dung trên heap thì không', correct: true, why: 'Rồi `s1` bị vô hiệu: đó là move.' },
        { text: 'Cả nội dung trên heap', why: 'Chỉ `clone()` mới chép nội dung trên heap.' },
        { text: 'Không chép gì, `s2` chỉ là tên khác của `s1`', why: '`s2` là biến riêng với bản chép `ptr`, `len`, `cap` của nó.' },
        { text: 'Chỉ `ptr`', why: '`len` và `cap` cũng được chép.' },
      ],
    },
    {
      question: 'Vì sao Rust vô hiệu `s1` sau `let s2 = s1;`?',
      options: [
        { text: 'Để `s1` và `s2` không cùng giải phóng một vùng nhớ (double free)', correct: true, why: 'Chỉ còn `s2` hợp lệ, nên chỉ một lần giải phóng.' },
        { text: 'Để tiết kiệm stack', why: '`s1` vẫn nằm trên stack, chỉ không dùng được nữa.' },
        { text: 'Vì `String` không chép được', why: '`clone()` chép được, chỉ là Rust không tự làm.' },
        { text: 'Vì `s1` không có `mut`', why: '`mut` không liên quan: có `mut` thì vẫn bị move.' },
      ],
    },
    {
      question: 'Kiểu nào có trait `Copy`?',
      options: [
        { text: '`(i32, bool)`', correct: true, why: 'Tuple chỉ gồm các kiểu `Copy` thì có `Copy`.' },
        { text: '`String`', why: '`String` giữ dữ liệu trên heap và cần `drop`: không `Copy`.' },
        { text: '`(i32, String)`', why: 'Có một phần là `String` thì cả tuple không `Copy`.' },
        { text: 'Không kiểu nào, phải `clone` hết', why: 'Số nguyên, số thực, `bool`, `char` đều có `Copy`.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizCloneCopy' },
      options: [
        { text: '`5 5 hi hi`', correct: true, why: '`a` là số nên được chép; `s` được `clone` nên vẫn hợp lệ.' },
        { text: 'Lỗi biên dịch vì `a` đã move sang `b`', why: '`i32` có `Copy`: gán là chép, không move.' },
        { text: 'Lỗi biên dịch vì `s` đã move sang `t`', why: '`s.clone()` tạo bản chép mới, `s` không bị move.' },
        { text: '`5 5 hi`', why: '`t` là một `String` đầy đủ với nội dung `hi`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Dùng owner mới',
      kind: 'exercise',
      body: ['Không cần `clone` ở đây: chuỗi đã có owner mới, chỉ việc dùng nó.'],
      code: { snippet: 'exUseNewOwnerStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới, không dùng `clone`.',
        starter: 'exUseNewOwnerStart',
        solution: 'exUseNewOwnerSolution',
        hints: [
          'Đọc lỗi `E0382`: sau dòng 3, `s1` đã move sang `s2`.',
          'Cảnh báo còn cho biết `s2` chưa được dùng lần nào.',
          'Dòng 5 thành `println!("Đang học {s2}");`.',
        ],
      },
    },
    {
      title: 'Đổi trạng thái',
      kind: 'exercise',
      body: ['Gán `String` mới cho `status`: chuỗi cũ bị drop ngay. Nhưng Rust chưa cho gán.'],
      code: { snippet: 'exReassignStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'exReassignStart',
        solution: 'exReassignSolution',
        hints: [
          'Đọc lỗi `E0384`: gán lại một biến không có `mut`.',
          'Biến muốn gán lại phải khai báo `mut` (Bài 6).',
          'Dòng 2 thành `let mut status = String::from("đang tải");`.',
        ],
      },
    },
  ],
};

export default lesson;
