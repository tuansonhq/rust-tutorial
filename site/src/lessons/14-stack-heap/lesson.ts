import type { LessonDef, MemBlock, MemVar, Scene } from '../types';
import stackCall from './stack-call.rs?raw';
import scope from './scope.rs?raw';
import scopeError from './scope-error.rs?raw';
import stringFrom from './string-from.rs?raw';
import pushStr from './push-str.rs?raw';
import stringScope from './string-scope.rs?raw';
import mutStart from './challenge-mut-start.rs?raw';
import mutSolution from './challenge-mut-solution.rs?raw';
import literalPush from './pitfall-literal-push.rs?raw';
import dotFrom from './pitfall-dot-from.rs?raw';
import literalType from './pitfall-literal-type.rs?raw';
import quizScope from './quiz-scope.rs?raw';
import exGreetingStart from './ex-greeting-start.rs?raw';
import exGreetingSolution from './ex-greeting-solution.rs?raw';
import exScopeStart from './ex-scope-start.rs?raw';
import exScopeSolution from './ex-scope-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: terminal là stdout thật của snippet, lỗi là stderr thật.
// len và capacity của String trên sân khấu là số thật (đã in bằng len()/capacity() khi chạy thử trên máy):
// String::from("hello") có len 5, cap 5; sau push_str(", world!") có len 13, cap 13.

/** Từng bước chạy stack-call.rs */
const callStep = (s: { x?: MemVar['state']; y?: string; fn?: 'run' | 'done'; event?: string; out?: boolean }): Scene => ({
  type: 'memory',
  stack: [
    {
      fn: 'main()',
      vars: [
        { name: 'x', type: 'i32', value: '5', state: s.x },
        ...(s.y ? [{ name: 'y', type: 'i32', value: s.y, state: 'new' as const }] : []),
      ],
    },
    ...(s.fn
      ? [
          {
            fn: 'add_one(n: i32) -> i32',
            vars: [
              { name: 'n', type: 'i32', value: '5' },
              { name: 'result', type: 'i32', value: '6' },
            ],
            ...(s.fn === 'done' ? { done: true as const } : {}),
          },
        ]
      : []),
  ],
  event: s.event,
  output: s.out ? 'stackCall' : undefined,
});

const HELLO_HEAP: MemBlock = { id: 'h1', text: 'hello', cap: 5 };
const sString = (state?: MemVar['state'], mut?: true): MemVar => ({
  name: 's',
  type: 'String',
  mut,
  ptr: { to: 'h1', len: 5, cap: 5 },
  state,
});

/** s trong scope.rs: một string literal, nội dung nằm trong file chạy */
const literalStep = (state: MemVar['state'] | undefined, event: string, out: boolean): Scene => ({
  type: 'memory',
  stack: [{ fn: 'main()', vars: [{ name: 's', type: '&str', ptr: { to: 'b1', len: 5 }, state }] }],
  binary: [{ id: 'b1', text: 'hello' }],
  event,
  output: out ? 'scope' : undefined,
});

const lesson: LessonDef = {
  slug: '14-stack-heap',
  number: 14,
  title: 'Stack & heap',
  book: 'ch04-01-what-is-ownership',
  snippets: {
    stackCall: { file: 'src/main.rs', src: stackCall },
    scope: { file: 'src/main.rs', src: scope },
    scopeError: { file: 'src/main.rs', src: scopeError },
    stringFrom: { file: 'src/main.rs', src: stringFrom },
    pushStr: { file: 'src/main.rs', src: pushStr },
    stringScope: { file: 'src/main.rs', src: stringScope },
    mutStart: { file: 'src/main.rs', src: mutStart },
    mutSolution: { file: 'src/main.rs', src: mutSolution },
    literalPush: { file: 'src/main.rs', src: literalPush },
    dotFrom: { file: 'src/main.rs', src: dotFrom },
    literalType: { file: 'src/main.rs', src: literalType },
    quizScope: { file: 'src/main.rs', src: quizScope },
    exGreetingStart: { file: 'src/main.rs', src: exGreetingStart },
    exGreetingSolution: { file: 'src/main.rs', src: exGreetingSolution },
    exScopeStart: { file: 'src/main.rs', src: exScopeStart },
    exScopeSolution: { file: 'src/main.rs', src: exScopeSolution },
  },
  steps: [
    {
      title: 'Ai dọn bộ nhớ?',
      kind: 'concept',
      body: [
        'Chương trình nào cũng phải quản lý bộ nhớ lúc chạy. Có ngôn ngữ dùng **garbage collector** (GC) định kỳ đi tìm vùng nhớ không còn dùng; có ngôn ngữ bắt lập trình viên tự xin và tự trả bộ nhớ.',
        'Rust chọn cách thứ ba: **ownership**, một bộ quy tắc do compiler kiểm tra. Vi phạm thì không biên dịch được, và không quy tắc nào làm chương trình chạy chậm đi.',
      ],
      scene: callStep({ event: 'Bộ nhớ lúc chạy: stack bên trái, heap bên phải' }),
    },
    {
      title: 'Stack: chồng đĩa',
      kind: 'concept',
      body: [
        '**Stack** cất giá trị theo thứ tự nhận vào và lấy ra theo thứ tự **ngược lại**: vào sau, ra trước (*LIFO*). Như chồng đĩa: đặt đĩa lên đỉnh, lấy đĩa từ đỉnh. Cất vào gọi là *push*, lấy ra gọi là *pop*.',
        'Mọi thứ trên stack phải có **kích thước cố định, biết lúc biên dịch**. Như `x: i32` luôn chiếm 4 byte.',
      ],
      code: { snippet: 'stackCall', lines: [2] },
      scene: callStep({ x: 'new', event: 'push x' }),
    },
    {
      title: 'Gọi hàm: push một khung',
      kind: 'step',
      body: [
        'Khi gọi hàm, các giá trị truyền vào và biến cục bộ của hàm được **push** lên stack, thành một khung mới trên đỉnh.',
        '`add_one(x)`: khung `add_one` có `n = 5` và `result = 6`.',
      ],
      code: { snippet: 'stackCall', lines: [3, 7, 8] },
      scene: callStep({ fn: 'run', event: 'push khung add_one lên đỉnh stack' }),
    },
    {
      title: 'Hàm xong: pop khung',
      kind: 'result',
      body: [
        'Hàm chạy xong thì cả khung của nó bị **pop** khỏi stack, chỉ còn giá trị trả về `6` rơi xuống `y` của `main`.',
        'Khung vào sau cùng ra trước tiên: đúng kiểu chồng đĩa. Chương trình in `6`.',
      ],
      code: { snippet: 'stackCall', lines: [9, 3, 4] },
      scene: callStep({ y: '6', fn: 'done', event: 'pop khung add_one, trả 6 về main', out: true }),
    },
    {
      title: 'Heap: xin chỗ',
      kind: 'concept',
      body: [
        'Dữ liệu chưa biết kích thước lúc biên dịch, hoặc kích thước có thể đổi, phải nằm trên **heap**. Bạn xin một lượng chỗ; **allocator** tìm vùng trống đủ lớn, đánh dấu đang dùng, rồi trả về một **con trỏ**: địa chỉ của vùng đó. Việc này gọi là *cấp phát* (*allocate*).',
        'Con trỏ có kích thước cố định nên cất được trên stack; muốn lấy dữ liệu thật thì đi theo con trỏ. Như vào nhà hàng: báo số người, nhân viên tìm bàn đủ chỗ và dẫn bạn tới; ai tới muộn chỉ cần hỏi bàn số mấy.',
      ],
      code: { snippet: 'stringFrom', lines: [2] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString('new')] }],
        heap: [{ ...HELLO_HEAP, state: 'new' }],
        event: 'cấp phát 5 byte trên heap, con trỏ cất trên stack',
      },
    },
    {
      title: 'Stack nhanh hơn heap',
      kind: 'concept',
      body: [
        'Push lên stack nhanh hơn cấp phát trên heap: chỗ mới luôn ở đỉnh, không phải tìm. Đọc dữ liệu trên stack cũng nhanh hơn: không phải nhảy theo con trỏ. Bộ xử lý làm việc tốt hơn khi dữ liệu nằm gần nhau, như người phục vụ ghi hết món một bàn rồi mới sang bàn khác.',
        'Theo dõi phần nào của code đang dùng dữ liệu nào trên heap, tránh trùng lặp, dọn phần không dùng nữa: đó chính là việc **ownership** giải quyết.',
      ],
      code: { snippet: 'stringFrom', lines: [2] },
      scene: { type: 'memory', stack: [{ fn: 'main()', vars: [sString()] }], heap: [HELLO_HEAP] },
    },
    {
      title: 'Ba quy tắc ownership',
      kind: 'concept',
      body: [
        '1. Mỗi giá trị trong Rust có một **owner** (chủ sở hữu). 2. Tại mỗi thời điểm chỉ có **một** owner. 3. Owner ra khỏi scope thì giá trị bị **drop** (huỷ).',
        'Nhớ ba câu này: các ví dụ từ đây tới hết chương đều minh hoạ chúng. Ở đây `s` là owner của chuỗi `hello` trên heap.',
      ],
      code: { snippet: 'stringFrom', lines: [2] },
      scene: { type: 'memory', stack: [{ fn: 'main()', vars: [sString()] }], heap: [HELLO_HEAP], event: 's là owner của dữ liệu trên heap' },
    },
    {
      title: 'Scope của biến',
      kind: 'step',
      body: [
        '**Scope** là đoạn chương trình mà một thứ còn hiệu lực. `s` ở đây là một string literal: nội dung `hello` viết cứng vào file chạy, `s` chỉ trỏ tới đó (kiểu `&str`, Bài 19 nói kỹ).',
        '`s` có hiệu lực từ dòng khai báo tới hết scope hiện tại. Từ phần này, ví dụ trong sách bỏ bớt `fn main() {`; ở đây vẫn giữ để chạy được.',
      ],
      code: { snippet: 'scope', lines: [2, 3, 5] },
      scene: literalStep('new', 's vào scope: có hiệu lực', true),
    },
    {
      title: 'Hết scope',
      kind: 'result',
      body: [
        'Tới `}`, scope kết thúc và `s` không còn hiệu lực. Hai mốc cần nhớ: `s` **vào** scope thì có hiệu lực, và còn hiệu lực tới khi **ra khỏi** scope.',
        'Tới đây thì giống hầu hết ngôn ngữ khác.',
      ],
      code: { snippet: 'scope', lines: [6] },
      scene: literalStep('gone', '}: hết scope, s không còn', true),
    },
    {
      title: 'Dùng s ngoài scope',
      kind: 'read-error',
      body: [
        'Gọi `s` sau khi khối đã đóng: lỗi `E0425`, *cannot find value `s` in this scope*.',
        '`help` còn chỉ ra có một `s` ở scope khác trong cùng hàm, nhưng ở dòng 7 thì nó đã hết hiệu lực.',
      ],
      code: { snippet: 'scopeError', lines: [3, 5, 7] },
      scene: { type: 'error', snippet: 'scopeError', focus: ['title', 'caret', 'help'], cmd: 'cargo run' },
    },
    {
      title: 'Kiểu String',
      kind: 'concept',
      body: [
        'String literal tiện nhưng không đổi được, và phải biết trước nội dung lúc viết code. Chữ người dùng gõ vào thì sao? Cho những lúc đó Rust có kiểu **`String`**: dữ liệu nằm trên heap, chứa được lượng chữ không biết trước.',
        '`String::from("hello")` tạo `String` từ một literal. Dấu `::` đặt hàm `from` dưới tên kiểu `String` (Chương 5 và 7 nói kỹ).',
      ],
      code: { snippet: 'stringFrom', lines: [2, 4] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString('new')] }],
        heap: [{ ...HELLO_HEAP, state: 'new' }],
        binary: [{ id: 'b1', text: 'hello' }],
        event: 'String::from chép "hello" từ file chạy sang heap',
        output: 'stringFrom',
      },
    },
    {
      title: 'String đổi được',
      kind: 'step',
      body: [
        '`String` có `mut` thì nối thêm chữ được: `push_str(", world!")`. Chuỗi trên heap dài ra thành `13` byte.',
        'Chương trình in `hello, world!`. Vì sao `String` đổi được mà literal thì không? Khác nhau ở cách hai kiểu dùng bộ nhớ.',
      ],
      code: { snippet: 'pushStr', lines: [2, 4, 6] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [{ name: 's', type: 'String', mut: true, ptr: { to: 'h1', len: 13, cap: 13 }, state: 'changed' }] }],
        heap: [{ id: 'h1', text: 'hello, world!', cap: 13, state: 'new' }],
        event: 'push_str: chuỗi trên heap dài thêm 8 byte',
        output: 'pushStr',
      },
    },
    {
      title: 'Xin và trả bộ nhớ',
      kind: 'concept',
      body: [
        'Literal biết nội dung lúc biên dịch nên nằm luôn trong file chạy: nhanh, nhưng không đổi được. `String` cần chỗ trên heap: phải **xin** allocator lúc chạy (`String::from` lo việc này), và phải **trả** lại khi dùng xong.',
        'Phần trả mới khó. Có GC thì GC lo. Không có GC thì lập trình viên tự trả: quên thì phí bộ nhớ, trả sớm thì biến thành vô giá trị, trả hai lần cũng là bug. Mỗi lần xin phải đi với **đúng một** lần trả.',
      ],
      code: { snippet: 'stringFrom', lines: [2] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString()] }],
        heap: [HELLO_HEAP],
        binary: [{ id: 'b1', text: 'hello' }],
      },
    },
    {
      title: 'Rust trả bộ nhớ khi hết scope',
      kind: 'step',
      body: [
        'Rust làm khác: bộ nhớ tự được trả lại ngay khi **biến sở hữu nó ra khỏi scope**.',
        'Trong khối này, `s` là owner của chuỗi trên heap và in `hello`.',
      ],
      code: { snippet: 'stringScope', lines: [2, 3, 4] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString('new')] }],
        heap: [HELLO_HEAP],
        output: 'stringScope',
        upto: 1,
      },
    },
    {
      title: 'drop',
      kind: 'result',
      body: [
        'Tới `}`, `s` ra khỏi scope. Rust tự gọi một hàm đặc biệt tên **`drop`**, nơi `String` viết code trả bộ nhớ cho allocator. Khối heap được giải phóng.',
        'Ai từng dùng C++ sẽ thấy quen: kiểu giải phóng tài nguyên khi hết vòng đời này gọi là *RAII*. Đơn giản, nhưng nó quyết định cách viết code Rust khi nhiều biến cùng dùng một dữ liệu: bài sau.',
      ],
      code: { snippet: 'stringScope', lines: [5, 7] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString('gone')] }],
        heap: [{ ...HELLO_HEAP, state: 'freed' }],
        event: 'drop(s): trả bộ nhớ heap cho allocator',
        output: 'stringScope',
      },
    },
    {
      title: 'Thử thách: nối chuỗi',
      kind: 'challenge',
      body: ['Muốn nối `, Rust!` vào sau `Xin chào`, nhưng Rust không cho sửa `s`.'],
      code: { snippet: 'mutStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'mutStart',
        solution: 'mutSolution',
        hints: [
          'Đọc lỗi `E0596`: `s` không khai báo là mutable. Chữ *borrow* trong lỗi sẽ học ở Bài 17, giờ chỉ cần đọc `help`.',
          '`push_str` sửa nội dung chuỗi, nên biến phải có `mut` (Bài 6).',
          'Dòng 2 thành `let mut s = String::from("Xin chào");`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Stack, heap và ownership:'],
      facts: [
        ['Stack', 'Vào sau ra trước, kích thước cố định; mỗi lời gọi hàm một khung'],
        ['Heap', 'Xin chỗ lúc chạy, nhận về con trỏ; chậm hơn stack'],
        ['Ba quy tắc', 'Mỗi giá trị một owner; một owner một lúc; owner hết scope thì drop'],
        ['"hello"', 'Literal: nằm sẵn trong file chạy, không đổi được'],
        ['String::from("hello")', 'Dữ liệu trên heap; có mut thì push_str được'],
        ['}', 'Owner hết scope: Rust tự gọi drop, trả bộ nhớ'],
      ],
      note: { kind: 'tip', text: 'Bài sau: gán một String cho biến khác thì sao? Move, clone và Copy.' },
      code: { snippet: 'stringScope' },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [sString('gone')] }],
        heap: [{ ...HELLO_HEAP, state: 'freed' }],
        output: 'stringScope',
      },
    },
  ],
  pitfalls: [
    {
      title: 'push_str trên literal',
      kind: 'pitfall',
      body: [
        '`let mut s = "hello";` có `mut` nhưng `s` vẫn là literal `&str`: `mut` chỉ cho gán `s` sang literal khác, không cho sửa nội dung. Lỗi `E0599`: `&str` không có method `push_str`.',
        'Cần nối chuỗi thì tạo `String`: `String::from("hello")`.',
      ],
      code: { snippet: 'literalPush', lines: [2, 4] },
      scene: { type: 'error', snippet: 'literalPush', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'String.from thay cho String::from',
      kind: 'pitfall',
      body: [
        'Quen tay từ ngôn ngữ khác, viết dấu chấm. Rust báo `E0423`: không có *giá trị* nào tên `String`, `String` là một kiểu.',
        '`help` chỉ đúng: dùng dấu `::` (*path separator*).',
      ],
      code: { snippet: 'dotFrom', lines: [2] },
      scene: { type: 'error', snippet: 'dotFrom', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Gán literal cho biến kiểu String',
      kind: 'pitfall',
      body: [
        '`let s: String = "hello";`: literal có kiểu `&str`, không phải `String`. Lỗi `E0308`, *expected `String`, found `&str`*.',
        '`help` gợi ý `"hello".to_string()`; `String::from("hello")` cũng được.',
      ],
      code: { snippet: 'literalType', lines: [2] },
      scene: { type: 'error', snippet: 'literalType', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Dữ liệu nào **phải** nằm trên heap?',
      options: [
        { text: 'Nội dung của một `String` đọc từ bàn phím', correct: true, why: 'Lúc biên dịch chưa biết người dùng gõ bao nhiêu chữ, và chuỗi còn có thể dài thêm.' },
        { text: 'Một biến `i32`', why: '`i32` luôn chiếm 4 byte: nằm trên stack được.' },
        { text: 'Một tuple `(bool, char)`', why: 'Kích thước cố định, biết lúc biên dịch: nằm trên stack.' },
        { text: 'Mảng `[u8; 4]`', why: 'Mảng có độ dài cố định nên nằm trên stack.' },
      ],
    },
    {
      question: '`main` gọi `a`, `a` gọi `b`. Khung nào bị pop khỏi stack **đầu tiên**?',
      options: [
        { text: '`b`', correct: true, why: 'Vào sau ra trước: `b` được push sau cùng nên pop đầu tiên.' },
        { text: '`main`', why: '`main` vào đầu tiên nên ra sau cùng.' },
        { text: '`a`', why: '`a` chỉ xong sau khi `b` đã xong.' },
        { text: 'Cả ba cùng lúc', why: 'Mỗi hàm xong thì khung của nó bị pop, lần lượt từng khung.' },
      ],
    },
    {
      question: 'Bộ nhớ heap của một `String` được trả lại khi nào?',
      options: [
        { text: 'Khi biến sở hữu nó ra khỏi scope: Rust tự gọi `drop`', correct: true, why: 'Quy tắc thứ ba của ownership.' },
        { text: 'Khi garbage collector chạy', why: 'Rust không có garbage collector.' },
        { text: 'Khi lập trình viên gọi `free`', why: 'Rust không bắt bạn tự trả bộ nhớ.' },
        { text: 'Khi chương trình kết thúc', why: 'Sớm hơn nhiều: ngay khi owner hết scope.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizScope' },
      options: [
        { text: '`x` rồi `abcd`', correct: true, why: '`t` in trong khối trước; ra khỏi khối, `s` đã được nối thành `abcd`.' },
        { text: '`abcd` rồi `x`', why: 'Các dòng chạy từ trên xuống: khối có `t` đứng trước.' },
        { text: '`x` rồi `ab`', why: '`push_str("cd")` đã nối thêm vào `s` trước đó.' },
        { text: 'Lỗi biên dịch vì `t` bị drop', why: '`t` chỉ bị drop ở `}`, sau khi đã in xong.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Lời chào',
      kind: 'exercise',
      body: ['Biến `greeting` có `mut` rồi (Rust còn cảnh báo `mut` thừa vì chưa dùng tới). Nối thêm tên vào.'],
      code: { snippet: 'exGreetingStart' },
      scene: {
        type: 'challenge',
        goal: 'Thêm một dòng để in đúng câu bên dưới.',
        starter: 'exGreetingStart',
        solution: 'exGreetingSolution',
        hints: [
          '`push_str` nối một literal vào cuối `String`.',
          'Chuỗi cần nối là `", Lan!"`, kể cả dấu phẩy và khoảng trắng.',
          'Thêm `greeting.push_str(", Lan!");` vào giữa dòng 2 và dòng 4.',
        ],
      },
    },
    {
      title: 'Ra khỏi khối',
      kind: 'exercise',
      body: ['`message` tạo trong khối nên hết scope ở `}`. Muốn dùng nó cả trong lẫn ngoài khối.'],
      code: { snippet: 'exScopeStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'exScopeStart',
        solution: 'exScopeSolution',
        hints: [
          'Đọc lỗi `E0425`: ở dòng 7, `message` đã hết scope.',
          'Biến có hiệu lực từ chỗ khai báo tới hết scope chứa nó. Khai báo ở scope ngoài thì dùng được cả trong khối con.',
          'Chuyển dòng `let message = …;` lên trước dấu `{` của khối.',
        ],
      },
    },
  ],
};

export default lesson;
