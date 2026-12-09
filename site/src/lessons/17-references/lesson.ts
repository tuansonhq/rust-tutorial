import type { LessonDef, MemVar, Scene } from '../types';
import referenceLength from './reference-length.rs?raw';
import changeBorrowed from './change-borrowed.rs?raw';
import printTwiceStart from './challenge-print-twice-start.rs?raw';
import printTwiceSolution from './challenge-print-twice-solution.rs?raw';
import missingAmpersand from './pitfall-missing-ampersand.rs?raw';
import ownedParam from './pitfall-owned-param.rs?raw';
import quizBorrow from './quiz-borrow.rs?raw';
import exCallSiteStart from './ex-call-site-start.rs?raw';
import exCallSiteSolution from './ex-call-site-solution.rs?raw';
import exTotalStart from './ex-total-start.rs?raw';
import exTotalSolution from './ex-total-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: terminal là stdout thật của snippet, lỗi là stderr thật.
// String::from("hello") có len 5, cap 5.

const S1: MemVar = { name: 's1', type: 'String', ptr: { to: 'h1', len: 5, cap: 5 } };
const HELLO = { id: 'h1', text: 'hello', cap: 5 };
const CALC = 'calculate_length(s: &String) -> usize';

/** Từng bước chạy reference-length.rs */
const lengthStep = (s: { ref?: 'new' | 'live' | 'gone'; len?: boolean; event?: string; out?: boolean }): Scene => ({
  type: 'memory',
  stack: [
    { fn: 'main()', vars: [S1, ...(s.len ? [{ name: 'len', type: 'usize', value: '5', state: 'new' as const }] : [])] },
    ...(s.ref
      ? [
          {
            fn: CALC,
            vars: [
              {
                name: 's',
                type: '&String',
                ptr: { to: 's1' },
                state: s.ref === 'new' ? ('new' as const) : s.ref === 'gone' ? ('gone' as const) : undefined,
              },
            ],
            ...(s.ref === 'gone' ? { done: true as const } : {}),
          },
        ]
      : []),
  ],
  heap: [HELLO],
  event: s.event,
  output: s.out ? 'referenceLength' : undefined,
});

const lesson: LessonDef = {
  slug: '17-references',
  number: 17,
  title: 'Reference & borrowing',
  book: 'ch04-02-references-and-borrowing',
  snippets: {
    referenceLength: { file: 'src/main.rs', src: referenceLength },
    changeBorrowed: { file: 'src/main.rs', src: changeBorrowed },
    printTwiceStart: { file: 'src/main.rs', src: printTwiceStart },
    printTwiceSolution: { file: 'src/main.rs', src: printTwiceSolution },
    missingAmpersand: { file: 'src/main.rs', src: missingAmpersand },
    ownedParam: { file: 'src/main.rs', src: ownedParam },
    quizBorrow: { file: 'src/main.rs', src: quizBorrow },
    exCallSiteStart: { file: 'src/main.rs', src: exCallSiteStart },
    exCallSiteSolution: { file: 'src/main.rs', src: exCallSiteSolution },
    exTotalStart: { file: 'src/main.rs', src: exTotalStart },
    exTotalSolution: { file: 'src/main.rs', src: exTotalSolution },
  },
  steps: [
    {
      title: 'Cho mượn thay vì cho luôn',
      kind: 'concept',
      body: [
        'Bài trước phải trả `String` về bằng tuple, vì nó đã move vào `calculate_length`. Cách gọn hơn: đưa cho hàm một **reference** tới `String`.',
        'Reference giống con trỏ: là một địa chỉ, đi theo nó thì tới dữ liệu, mà dữ liệu đó do **biến khác** sở hữu. Khác con trỏ ở chỗ: reference luôn được bảo đảm trỏ tới một giá trị hợp lệ suốt đời của nó.',
      ],
      code: { snippet: 'referenceLength', lines: [2] },
      scene: lengthStep({ event: 's1 là owner của "hello"' }),
    },
    {
      title: 'Truyền &s1',
      kind: 'step',
      body: [
        'Gọi `calculate_length(&s1)`, và hàm nhận tham số kiểu `&String` thay vì `String`. Code tuple ở khai báo biến và giá trị trả về biến mất hết.',
        'Trong hàm, `s` trỏ tới **biến** `s1`, rồi `s1` mới trỏ tới chuỗi trên heap.',
      ],
      code: { snippet: 'referenceLength', lines: [4, 9] },
      scene: lengthStep({ ref: 'new', event: 's trỏ tới s1, không lấy ownership' }),
    },
    {
      title: 'Dấu & là reference',
      kind: 'concept',
      body: [
        'Dấu `&` tạo reference: `&s1` **trỏ tới** giá trị của `s1` nhưng **không sở hữu** nó. Vì không sở hữu, nên reference thôi được dùng thì giá trị nó trỏ tới cũng không bị drop.',
        'Trong chữ ký, `&String` cho biết tham số là reference. Ngược với `&` là *dereference* bằng toán tử `*`, sẽ gặp ở Chương 8 và 15.',
      ],
      code: { snippet: 'referenceLength', lines: [4, 9, 10] },
      scene: lengthStep({ ref: 'live' }),
    },
    {
      title: 'Hết hàm: không drop',
      kind: 'result',
      body: [
        '`s` có scope như mọi tham số: tới `}` của hàm thì hết. Nhưng `s` không sở hữu thứ nó trỏ tới, nên chuỗi `hello` **không** bị drop.',
        '`s1` vẫn dùng được: chương trình in `Độ dài của \'hello\' là 5.` Hàm nhận reference thì không phải trả giá trị về để trả ownership, vì nó chưa từng có ownership.',
      ],
      code: { snippet: 'referenceLength', lines: [11, 6] },
      scene: lengthStep({ ref: 'gone', len: true, event: 's hết scope, String vẫn còn nguyên', out: true }),
    },
    {
      title: 'Borrowing',
      kind: 'concept',
      body: [
        'Việc tạo một reference gọi là **borrowing** (mượn). Như ngoài đời: ai đó sở hữu một thứ, bạn mượn nó, dùng xong phải trả lại. Bạn không sở hữu nó.',
        'Vậy nếu sửa thứ đang mượn thì sao?',
      ],
      code: { snippet: 'referenceLength', lines: [4] },
      scene: lengthStep({ ref: 'live', event: 'calculate_length đang mượn s1' }),
    },
    {
      title: 'Sửa thứ đang mượn',
      kind: 'error',
      body: [
        '`change` nhận `&String` rồi gọi `push_str` để nối thêm chữ vào chuỗi đang mượn.',
        '`cargo run`: không chạy.',
      ],
      code: { snippet: 'changeBorrowed', lines: [4, 7, 8] },
      scene: {
        type: 'memory',
        stack: [
          { fn: 'main()', vars: [{ name: 's', type: 'String', ptr: { to: 'h1', len: 5, cap: 5 } }] },
          { fn: 'change(some_string: &String)', vars: [{ name: 'some_string', type: '&String', ptr: { to: 's' }, state: 'new' }] },
        ],
        heap: [HELLO],
        event: 'some_string.push_str(", world") ?',
      },
    },
    {
      title: 'Reference mặc định không sửa được',
      kind: 'read-error',
      body: [
        '`E0596`: *`some_string` is a `&` reference, so it cannot be borrowed as mutable*. Biến mặc định bất biến, reference cũng vậy: không được sửa thứ mình chỉ có reference tới.',
        '`help` gợi ý `&mut String`: **mutable reference**, chủ đề của bài sau.',
      ],
      code: { snippet: 'changeBorrowed', lines: [7, 8] },
      scene: { type: 'error', snippet: 'changeBorrowed', focus: ['title', 'caret', 'help'], cmd: 'cargo run' },
    },
    {
      title: 'Thử thách: in hai lần',
      kind: 'challenge',
      body: ['`print_twice` chỉ cần **đọc** chuỗi, không cần sở hữu nó. Cho nó mượn, đừng cho luôn; không dùng `clone`.'],
      code: { snippet: 'printTwiceStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'printTwiceStart',
        solution: 'printTwiceSolution',
        hints: [
          'Đọc `note` của lỗi `E0382`: tham số `s: String` lấy ownership; *consider changing this parameter type … to borrow instead*.',
          'Đổi kiểu tham số thành reference, và truyền reference lúc gọi.',
          'Dòng 9 thành `fn print_twice(s: &String) {`, dòng 4 thành `print_twice(&word);`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Reference và borrowing:'],
      facts: [
        ['&s1', 'Tạo reference tới s1: trỏ tới, không sở hữu'],
        ['fn f(s: &String)', 'Tham số là reference'],
        ['Reference hết scope', 'Giá trị nó trỏ tới không bị drop'],
        ['Borrowing', 'Việc tạo reference: mượn rồi trả, không sở hữu'],
        ['s.push_str(…) qua &String', 'Lỗi E0596: reference mặc định không sửa được'],
      ],
      note: { kind: 'tip', text: 'Bài sau: &mut để sửa thứ đang mượn, và luật mượn của Rust.' },
      code: { snippet: 'referenceLength' },
      scene: lengthStep({ ref: 'gone', len: true, out: true }),
    },
  ],
  pitfalls: [
    {
      title: 'Quên & lúc gọi',
      kind: 'pitfall',
      body: [
        'Hàm nhận `&String` mà truyền `s1`: lỗi `E0308`, *expected `&String`, found `String`*.',
        '`help` chỉ đúng: *consider borrowing here*, thêm `&`.',
      ],
      code: { snippet: 'missingAmpersand', lines: [4, 9] },
      scene: { type: 'error', snippet: 'missingAmpersand', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Truyền & mà hàm nhận String',
      kind: 'pitfall',
      body: [
        'Ngược lại: truyền `&s1` mà tham số là `String`. Lỗi `E0308`, *expected `String`, found `&String`*.',
        '`help` bảo bỏ `&`, nhưng làm theo thì `s1` bị move và dòng `println!` phía sau lại lỗi. Hàm chỉ đọc thì nên sửa chữ ký thành `s: &String`.',
      ],
      code: { snippet: 'ownedParam', lines: [4, 9] },
      scene: { type: 'error', snippet: 'ownedParam', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: '`&s1` làm gì?',
      options: [
        { text: 'Tạo một reference trỏ tới `s1`, không lấy ownership', correct: true, why: '`s1` vẫn là owner.' },
        { text: 'Chép cả chuỗi trên heap', why: 'Đó là `clone()`. Reference không chép dữ liệu.' },
        { text: 'Move `s1` vào chỗ được truyền tới', why: 'Truyền `s1` (không có `&`) mới là move.' },
        { text: 'Lấy địa chỉ rồi giải phóng `s1`', why: 'Reference không giải phóng gì cả.' },
      ],
    },
    {
      question: 'Tham số `s: &String` ra khỏi scope ở cuối hàm. Chuỗi nó trỏ tới thì sao?',
      options: [
        { text: 'Vẫn còn nguyên, vì `s` không sở hữu nó', correct: true, why: 'Chỉ owner hết scope mới làm giá trị bị drop.' },
        { text: 'Bị drop cùng `s`', why: '`s` chỉ mượn, nên không drop thứ không phải của mình.' },
        { text: 'Bị move về `main`', why: 'Không có gì move cả: ownership vẫn luôn ở `main`.' },
        { text: 'Thành chuỗi rỗng', why: 'Hàm không đổi gì trên chuỗi.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizBorrow' },
      options: [
        { text: '`abc 4`', correct: true, why: 'Hàm mượn `a`, trả về `3 + 1`; `a` vẫn dùng được.' },
        { text: 'Lỗi biên dịch vì `a` đã move', why: 'Truyền `&a` là cho mượn, không move.' },
        { text: '`abc 3`', why: 'Hàm cộng thêm `1` vào độ dài.' },
        { text: 'Lỗi biên dịch vì reference không gọi `len()` được', why: 'Đọc qua reference thì được, chỉ sửa là không.' },
      ],
    },
    {
      question: 'Vì sao `some_string.push_str(", world")` lỗi khi `some_string: &String`?',
      options: [
        { text: 'Reference mặc định không sửa được, như biến mặc định bất biến', correct: true, why: 'Cần `&mut String`: bài sau.' },
        { text: 'Vì `String` không có `push_str`', why: '`String` có `push_str`; vấn đề là đang sửa qua reference thường.' },
        { text: 'Vì phải `clone` trước', why: 'Clone rồi sửa bản chép thì chuỗi gốc vẫn không đổi.' },
        { text: 'Vì `", world"` là literal', why: '`push_str` nhận literal bình thường.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Cho mượn ở chỗ gọi',
      kind: 'exercise',
      body: ['`count_letters` đã nhận `&String` rồi; chỉ có lời gọi là chưa đúng.'],
      code: { snippet: 'exCallSiteStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exCallSiteStart',
        solution: 'exCallSiteSolution',
        hints: [
          'Đọc lỗi `E0308`: cần `&String`, đang truyền `String`.',
          '`help`: *consider borrowing here*.',
          'Dòng 4 thành `let n = count_letters(&name);`.',
        ],
      },
    },
    {
      title: 'Tổng độ dài',
      kind: 'exercise',
      body: ['`total_len` chỉ cần đọc hai chuỗi. Sửa để `main` vẫn in được cả hai sau lời gọi, không dùng `clone`.'],
      code: { snippet: 'exTotalStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exTotalStart',
        solution: 'exTotalSolution',
        hints: [
          'Có hai lỗi `E0382`, mỗi chuỗi một lỗi: cả `a` lẫn `b` đã move vào hàm.',
          'Cả hai tham số đổi thành `&String`, và truyền `&a`, `&b`.',
          'Dòng 5 thành `let total = total_len(&a, &b);`, dòng 10 thành `fn total_len(x: &String, y: &String) -> usize {`.',
        ],
      },
    },
  ],
};

export default lesson;
