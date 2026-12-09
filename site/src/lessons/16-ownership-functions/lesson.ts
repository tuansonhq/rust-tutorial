import type { LessonDef, MemFrame, MemVar, Scene } from '../types';
import takesOwnership from './takes-ownership.rs?raw';
import useAfterCall from './use-after-call.rs?raw';
import givesOwnership from './gives-ownership.rs?raw';
import calculateLength from './calculate-length.rs?raw';
import shoutStart from './challenge-shout-start.rs?raw';
import shoutSolution from './challenge-shout-solution.rs?raw';
import callTwice from './pitfall-call-twice.rs?raw';
import tupleOrder from './pitfall-tuple-order.rs?raw';
import quizReturn from './quiz-return.rs?raw';
import exTitleStart from './ex-title-start.rs?raw';
import exTitleSolution from './ex-title-solution.rs?raw';
import exLengthStart from './ex-length-start.rs?raw';
import exLengthSolution from './ex-length-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: terminal là stdout thật của snippet, lỗi là stderr thật.
// String::from("hello") và String::from("yours") đều có len 5, cap 5.

const str = (name: string, to: string, state?: MemVar['state']): MemVar => ({
  name,
  type: 'String',
  ptr: { to, len: 5, cap: 5 },
  state,
});

/** Từng bước chạy takes-ownership.rs (Listing 4-3) */
const takesStep = (s: {
  sState?: MemVar['state'];
  x?: boolean;
  callee?: MemFrame;
  freed?: boolean;
  event?: string;
  upto?: number;
}): Scene => ({
  type: 'memory',
  stack: [
    { fn: 'main()', vars: [str('s', 'h1', s.sState), ...(s.x ? [{ name: 'x', type: 'i32', value: '5' }] : [])] },
    ...(s.callee ? [s.callee] : []),
  ],
  heap: [{ id: 'h1', text: 'hello', cap: 5, ...(s.freed ? { state: 'freed' as const } : {}) }],
  event: s.event,
  output: s.upto === undefined ? undefined : 'takesOwnership',
  upto: s.upto || undefined,
});

const TAKES = 'takes_ownership(some_string: String)';
const COPY = 'makes_copy(some_integer: i32)';

/** Từng bước chạy gives-ownership.rs (Listing 4-4) */
const givesStep = (s: { main: MemVar[]; callee?: MemFrame; heap: Extract<Scene, { type: 'memory' }>['heap']; event: string; out?: boolean }): Scene => ({
  type: 'memory',
  stack: [{ fn: 'main()', vars: s.main }, ...(s.callee ? [s.callee] : [])],
  heap: s.heap,
  event: s.event,
  output: s.out ? 'givesOwnership' : undefined,
});

const YOURS = { id: 'h1', text: 'yours', cap: 5 };
const HELLO2 = { id: 'h2', text: 'hello', cap: 5 };

const lesson: LessonDef = {
  slug: '16-ownership-functions',
  number: 16,
  title: 'Ownership khi gọi hàm & trả về',
  book: 'ch04-01-what-is-ownership',
  snippets: {
    takesOwnership: { file: 'src/main.rs', src: takesOwnership },
    useAfterCall: { file: 'src/main.rs', src: useAfterCall },
    givesOwnership: { file: 'src/main.rs', src: givesOwnership },
    calculateLength: { file: 'src/main.rs', src: calculateLength },
    shoutStart: { file: 'src/main.rs', src: shoutStart },
    shoutSolution: { file: 'src/main.rs', src: shoutSolution },
    callTwice: { file: 'src/main.rs', src: callTwice },
    tupleOrder: { file: 'src/main.rs', src: tupleOrder },
    quizReturn: { file: 'src/main.rs', src: quizReturn },
    exTitleStart: { file: 'src/main.rs', src: exTitleStart },
    exTitleSolution: { file: 'src/main.rs', src: exTitleSolution },
    exLengthStart: { file: 'src/main.rs', src: exLengthStart },
    exLengthSolution: { file: 'src/main.rs', src: exLengthSolution },
  },
  steps: [
    {
      title: 'Truyền vào hàm cũng như gán',
      kind: 'concept',
      body: [
        'Truyền một giá trị vào hàm hoạt động giống hệt gán cho biến: kiểu không có `Copy` thì **move**, có `Copy` thì **chép**.',
        'Ví dụ này đánh dấu bằng comment chỗ mỗi biến vào và ra khỏi scope. Bắt đầu: `s` là owner của `hello` trên heap.',
      ],
      code: { snippet: 'takesOwnership', lines: [2] },
      scene: takesStep({ sState: 'new' }),
    },
    {
      title: 's move vào hàm',
      kind: 'step',
      body: [
        '`takes_ownership(s)`: giá trị của `s` move vào tham số `some_string`. Khung mới trên stack giờ là owner của chuỗi trên heap.',
        'Từ dòng này, `s` trong `main` không còn hợp lệ.',
      ],
      code: { snippet: 'takesOwnership', lines: [4, 14] },
      scene: takesStep({
        sState: 'moved',
        callee: { fn: TAKES, vars: [str('some_string', 'h1', 'new')] },
        event: 'giá trị của s move vào some_string',
      }),
    },
    {
      title: 'Hàm xong: drop',
      kind: 'result',
      body: [
        'Hàm in `hello`. Tới `}` của hàm, `some_string` ra khỏi scope: Rust gọi `drop`, bộ nhớ heap được giải phóng ngay trong hàm.',
        'Chuỗi `hello` đã sống hết đời của nó bên trong `takes_ownership`.',
      ],
      code: { snippet: 'takesOwnership', lines: [15, 16] },
      scene: takesStep({
        sState: 'moved',
        callee: { fn: TAKES, vars: [str('some_string', 'h1', 'gone')], done: true },
        freed: true,
        event: 'drop(some_string): giải phóng heap',
        upto: 1,
      }),
    },
    {
      title: 'x được chép vào hàm',
      kind: 'step',
      body: [
        '`makes_copy(x)`: `i32` có `Copy`, nên `some_integer` nhận một **bản chép** của `5`. `x` không bị move.',
        'Hàm in `5`; hết hàm, `some_integer` ra khỏi scope, không có gì đặc biệt.',
      ],
      code: { snippet: 'takesOwnership', lines: [7, 9, 18, 19] },
      scene: takesStep({
        sState: 'moved',
        x: true,
        callee: { fn: COPY, vars: [{ name: 'some_integer', type: 'i32', value: '5', state: 'new' }] },
        freed: true,
        event: 'chép 5 từ x vào some_integer',
        upto: 2,
      }),
    },
    {
      title: 'x vẫn dùng được',
      kind: 'result',
      body: [
        'Sau lời gọi, `main` vẫn dùng `x` bình thường: in `x vẫn dùng được: 5`.',
        'Hết `main`, `x` ra khỏi scope, rồi tới `s`. `s` đã move đi nên không có gì xảy ra: chuỗi đã được giải phóng trong `takes_ownership` rồi.',
      ],
      code: { snippet: 'takesOwnership', lines: [11, 12] },
      scene: takesStep({ sState: 'moved', x: true, freed: true, upto: 0 }),
    },
    {
      title: 'Dùng s sau lời gọi',
      kind: 'read-error',
      body: [
        'Dùng `s` sau `takes_ownership(s)`: lỗi `E0382`, giống hệt bài trước. Rust kiểm tra lúc biên dịch, nên bảo vệ bạn khỏi lỗi này.',
        'Phần `note` mới: tham số `some_string: String` **nhận ownership** (*takes ownership of the value*), và gợi ý cho hàm *mượn* thay vì sở hữu: chính là reference ở bài sau.',
      ],
      code: { snippet: 'useAfterCall', lines: [4, 6, 9] },
      scene: { type: 'error', snippet: 'useAfterCall', focus: ['title', 'caret', 'note'], cmd: 'cargo run' },
    },
    {
      title: 'Trả về cũng chuyển ownership',
      kind: 'concept',
      body: [
        'Giá trị trả về cũng có thể chuyển ownership. `gives_ownership` tạo `some_string`, chuỗi `yours` trên heap.',
      ],
      code: { snippet: 'givesOwnership', lines: [2, 12, 14] },
      scene: givesStep({
        main: [{ name: 's1', type: 'String' }],
        callee: { fn: 'gives_ownership() -> String', vars: [str('some_string', 'h1', 'new')] },
        heap: [{ ...YOURS, state: 'new' }],
        event: 'some_string là owner của "yours"',
      }),
    },
    {
      title: 'Move ra hàm gọi',
      kind: 'result',
      body: [
        '`some_string` là expression cuối nên được trả về và **move** ra hàm gọi, thành `s1`. Khung của hàm biến mất nhưng chuỗi trên heap **không** bị drop: nó đã có owner mới.',
      ],
      code: { snippet: 'givesOwnership', lines: [16, 2] },
      scene: givesStep({
        main: [str('s1', 'h1', 'new')],
        callee: { fn: 'gives_ownership() -> String', vars: [str('some_string', 'h1', 'moved')], done: true },
        heap: [YOURS],
        event: 'giá trị trả về move vào s1',
      }),
    },
    {
      title: 'Vào rồi ra',
      kind: 'step',
      body: [
        '`takes_and_gives_back(s2)`: `s2` move vào `a_string`, rồi `a_string` lại được trả về và move vào `s3`.',
        'Chuỗi `hello` trên heap vẫn nằm yên một chỗ suốt quá trình; chỉ có owner đổi từ `s2` sang `a_string` rồi sang `s3`.',
      ],
      code: { snippet: 'givesOwnership', lines: [4, 6, 20, 23] },
      scene: givesStep({
        main: [str('s1', 'h1'), str('s2', 'h2', 'moved'), str('s3', 'h2', 'new')],
        callee: { fn: 'takes_and_gives_back(a_string: String) -> String', vars: [str('a_string', 'h2', 'moved')], done: true },
        heap: [YOURS, HELLO2],
        event: 's2 → a_string → s3',
      }),
    },
    {
      title: 'Hết main',
      kind: 'result',
      body: [
        'Chương trình in `yours hello`. Hết `main`: `s3` bị drop, `s2` đã move nên không có gì xảy ra, `s1` bị drop.',
        'Quy luật luôn vậy: gán cho biến khác là move; biến có dữ liệu trên heap ra khỏi scope thì bị `drop`, **trừ khi** ownership đã chuyển sang biến khác.',
      ],
      code: { snippet: 'givesOwnership', lines: [8, 9, 10] },
      scene: givesStep({
        main: [str('s1', 'h1', 'gone'), str('s2', 'h2', 'moved'), str('s3', 'h2', 'gone')],
        heap: [
          { ...YOURS, state: 'freed' },
          { ...HELLO2, state: 'freed' },
        ],
        event: 'drop(s3), drop(s1)',
        out: true,
      }),
    },
    {
      title: 'Trả lại bằng tuple',
      kind: 'step',
      body: [
        'Muốn hàm dùng một giá trị mà không lấy luôn của mình thì sao? Có thể trả nó về, kèm kết quả, trong một **tuple**: `(s, length)`.',
        '`calculate_length` nhận `s1`, tính `len()` rồi trả cả chuỗi lẫn độ dài. Chương trình in `Độ dài của \'hello\' là 5.`',
      ],
      code: { snippet: 'calculateLength', lines: [4, 9, 10, 12] },
      scene: {
        type: 'memory',
        stack: [
          {
            fn: 'main()',
            vars: [str('s1', 'h1', 'moved'), str('s2', 'h1', 'new'), { name: 'len', type: 'usize', value: '5', state: 'new' }],
          },
          {
            fn: 'calculate_length(s: String) -> (String, usize)',
            vars: [str('s', 'h1', 'moved'), { name: 'length', type: 'usize', value: '5' }],
            done: true,
          },
        ],
        heap: [{ id: 'h1', text: 'hello', cap: 5 }],
        event: 'trả về (s, length): chuỗi move ra s2',
        output: 'calculateLength',
      },
    },
    {
      title: 'Lằng nhằng quá',
      kind: 'careful',
      body: [
        'Chạy được, nhưng hàm nào cũng phải nhận ownership rồi trả lại thì quá rườm rà cho một việc thường gặp.',
        'May là Rust có cách dùng một giá trị **mà không chuyển ownership**: **reference**. Đó là bài sau.',
      ],
      code: { snippet: 'calculateLength', lines: [4, 12] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [str('s1', 'h1', 'moved'), str('s2', 'h1'), { name: 'len', type: 'usize', value: '5' }] }],
        heap: [{ id: 'h1', text: 'hello', cap: 5 }],
        output: 'calculateLength',
      },
    },
    {
      title: 'Thử thách: hét to',
      kind: 'challenge',
      body: ['`shout` lấy mất `word`. Sửa để `main` vẫn dùng được `word` sau lời gọi, **không** dùng `clone`.'],
      code: { snippet: 'shoutStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'shoutStart',
        solution: 'shoutSolution',
        hints: [
          'Đọc lỗi `E0382`: `word` đã move vào `shout` ở dòng 4.',
          'Cho `shout` trả chuỗi về: thêm `-> String` và để `s` làm expression cuối. Rồi nhận lại nó trong `main`.',
          'Dòng 9 thành `fn shout(s: String) -> String {`, thêm dòng `s` trước `}`, và dòng 4 thành `let word = shout(word);`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Ownership qua hàm:'],
      facts: [
        ['f(s) với s: String', 's move vào tham số, hết hợp lệ ở nơi gọi'],
        ['f(x) với x: i32', 'Chép, x vẫn dùng được'],
        ['} cuối hàm', 'Tham số còn giữ ownership thì bị drop'],
        ['fn f() -> String', 'Giá trị trả về move ra nơi gọi'],
        ['-> (String, usize)', 'Trả lại cả giá trị lẫn kết quả: được, nhưng rườm rà'],
      ],
      note: { kind: 'tip', text: 'Bài sau: reference, cho hàm mượn giá trị mà không lấy ownership.' },
      code: { snippet: 'takesOwnership' },
      scene: takesStep({ sState: 'moved', x: true, freed: true, upto: 0 }),
    },
  ],
  pitfalls: [
    {
      title: 'Gọi hàm hai lần với cùng String',
      kind: 'pitfall',
      body: [
        'Lần gọi đầu đã move `s` vào hàm. Lần thứ hai không còn gì để truyền: lỗi `E0382`, *value used here after move*.',
        'Cần dùng nhiều lần thì cho hàm trả giá trị về, hoặc chờ bài sau dùng reference.',
      ],
      code: { snippet: 'callTwice', lines: [4, 5] },
      scene: { type: 'error', snippet: 'callTwice', focus: ['title', 'code', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Đảo thứ tự trong tuple trả về',
      kind: 'pitfall',
      body: [
        'Chữ ký hứa `(String, usize)` mà trả `(length, s)`: hai lỗi `E0308`, mỗi phần tử sai kiểu một lỗi.',
        'Đừng làm theo `help` `length.to_string()`: nó chỉ đoán theo kiểu. Sửa đúng là đổi lại thứ tự: `(s, length)`.',
      ],
      code: { snippet: 'tupleOrder', lines: [9, 12] },
      scene: { type: 'error', snippet: 'tupleOrder', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Sau `takes_ownership(s);` với `s: String`, `main` còn dùng `s` được không?',
      options: [
        { text: 'Không: `s` đã move vào hàm', correct: true, why: 'Dùng lại là lỗi `E0382`.' },
        { text: 'Được, vì hàm chỉ đọc `s`', why: 'Tham số kiểu `String` lấy ownership, bất kể hàm làm gì với nó.' },
        { text: 'Được, nếu `s` có `mut`', why: '`mut` không ngăn được move.' },
        { text: 'Được, nhưng chỉ đọc', why: 'Sau khi move thì không dùng được theo cách nào nữa.' },
      ],
    },
    {
      question: 'Bộ nhớ heap của `some_string` trong `takes_ownership` được giải phóng lúc nào?',
      options: [
        { text: 'Ở `}` cuối hàm `takes_ownership`', correct: true, why: '`some_string` là owner và ra khỏi scope ở đó.' },
        { text: 'Ở `}` cuối `main`', why: 'Ownership đã chuyển vào hàm, nên chuỗi chết cùng hàm.' },
        { text: 'Không bao giờ', why: 'Rust luôn drop khi owner hết scope.' },
        { text: 'Khi `main` gán `s` lại', why: '`s` đã move đi; chuỗi được giải phóng ngay khi hàm xong.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizReturn' },
      options: [
        { text: '`Rust 4`', correct: true, why: '`a` move vào hàm rồi được trả lại thành `b`; `n` là `4`.' },
        { text: 'Lỗi biên dịch vì `a` đã move', why: 'Sau lời gọi chỉ dùng `b` và `n`, không dùng `a`.' },
        { text: '`4 Rust`', why: 'Tuple trả về `(s, n)`, nhận vào `(b, n)` theo đúng thứ tự.' },
        { text: '`Rust 5`', why: '`"Rust"` có 4 byte.' },
      ],
    },
    {
      question: 'Gọi `makes_copy(x)` với `x: i32`. Sau đó thì sao?',
      options: [
        { text: '`x` vẫn dùng được, vì `i32` có `Copy`', correct: true, why: 'Hàm nhận một bản chép.' },
        { text: '`x` bị move, không dùng được nữa', why: 'Kiểu có `Copy` thì được chép, không move.' },
        { text: '`x` thành `0`', why: 'Giá trị của `x` không đổi.' },
        { text: 'Phải viết `makes_copy(x.clone())`', why: 'Không cần: số nguyên tự được chép.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Hàm tạo tiêu đề',
      kind: 'exercise',
      body: ['`make_title` tạo một `String` và muốn trả nó ra cho `main`. Chữ ký còn thiếu một thứ.'],
      code: { snippet: 'exTitleStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exTitleStart',
        solution: 'exTitleSolution',
        hints: [
          'Có hai lỗi, đọc lỗi `E0308` trước: hàm không ghi kiểu trả về thì trả `()`, nhưng `t` là `String`. Lỗi kia chỉ là hệ quả.',
          '`help` gợi ý luôn: *try adding a return type*.',
          'Dòng 6 thành `fn make_title() -> String {`.',
        ],
      },
    },
    {
      title: 'Trả chuỗi về kèm độ dài',
      kind: 'exercise',
      body: ['`calculate_length` lấy mất `s1`. Cho hàm trả lại chuỗi bằng tuple như `calculate_length` trong bài.'],
      code: { snippet: 'exLengthStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới, không dùng `clone`.',
        starter: 'exLengthStart',
        solution: 'exLengthSolution',
        hints: [
          'Hàm cần trả về `(String, usize)`: chuỗi ban đầu và độ dài của nó.',
          'Trong hàm: `let length = s.len();` rồi trả `(s, length)`. Ở `main`, nhận bằng `let (s1, len) = …;` (shadowing).',
          'Dòng 4 thành `let (s1, len) = calculate_length(s1);`, dòng 9 thành `fn calculate_length(s: String) -> (String, usize) {`, thân hàm thành `let length = s.len();` và `(s, length)`.',
        ],
      },
    },
  ],
};

export default lesson;
