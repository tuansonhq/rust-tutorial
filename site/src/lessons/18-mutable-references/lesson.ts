import type { BorrowRef, LessonDef, MemVar, Scene } from '../types';
import changeMut from './change-mut.rs?raw';
import twoMut from './two-mut.rs?raw';
import scopeBraces from './scope-braces.rs?raw';
import mixBorrows from './mix-borrows.rs?raw';
import lastUse from './last-use.rs?raw';
import dangle from './dangle.rs?raw';
import noDangle from './no-dangle.rs?raw';
import reorderStart from './challenge-reorder-start.rs?raw';
import reorderSolution from './challenge-reorder-solution.rs?raw';
import notMut from './pitfall-not-mut.rs?raw';
import sharedToMut from './pitfall-shared-to-mut.rs?raw';
import quizLastUse from './quiz-last-use.rs?raw';
import exExclaimStart from './ex-exclaim-start.rs?raw';
import exExclaimSolution from './ex-exclaim-solution.rs?raw';
import exTwoWritersStart from './ex-two-writers-start.rs?raw';
import exTwoWritersSolution from './ex-two-writers-solution.rs?raw';
import exMakeNameStart from './ex-make-name-start.rs?raw';
import exMakeNameSolution from './ex-make-name-solution.rs?raw';

// Số đo thật (cargo run trên máy): String::from("hello") có len 5, cap 5;
// sau push_str(", world") có len 12, cap 12.

const CHANGE = 'change(some_string: &mut String)';

/** Từng bước chạy change-mut.rs */
const changeStep = (s: { phase: 'call' | 'pushed' | 'back'; event?: string }): Scene => {
  const pushed = s.phase !== 'call';
  const owner: MemVar = {
    name: 's',
    type: 'String',
    mut: true,
    ptr: pushed ? { to: 'h1', len: 12, cap: 12 } : { to: 'h1', len: 5, cap: 5 },
    state: s.phase === 'pushed' ? 'changed' : undefined,
  };
  return {
    type: 'memory',
    stack: [
      { fn: 'main()', vars: [owner] },
      {
        fn: CHANGE,
        vars: [
          {
            name: 'some_string',
            type: '&mut String',
            ptr: { to: 's' },
            state: s.phase === 'call' ? 'new' : s.phase === 'back' ? 'gone' : undefined,
          },
        ],
        ...(s.phase === 'back' ? { done: true as const } : {}),
      },
    ],
    heap: [pushed ? { id: 'h1', text: 'hello, world', cap: 12, state: s.phase === 'pushed' ? ('new' as const) : undefined } : { id: 'h1', text: 'hello', cap: 5 }],
    event: s.event,
    output: s.phase === 'back' ? 'changeMut' : undefined,
  };
};

const TWO_MUT: BorrowRef[] = [
  { name: 'r1', mut: true, from: 4, to: 7 },
  { name: 'r2', mut: true, from: 5, to: 7 },
];
const MIX: BorrowRef[] = [
  { name: 'r1', from: 4, to: 8 },
  { name: 'r2', from: 5, to: 8 },
  { name: 'r3', mut: true, from: 6, to: 8 },
];
const LAST_USE: BorrowRef[] = [
  { name: 'r1', from: 4, to: 6 },
  { name: 'r2', from: 5, to: 6 },
  { name: 'r3', mut: true, from: 9, to: 10 },
];

const lastUseScene: Scene = {
  type: 'borrows',
  snippet: 'lastUse',
  lines: [2, 10],
  owner: 's: String',
  refs: LAST_USE,
  at: 9,
  output: 'lastUse',
};

const lesson: LessonDef = {
  slug: '18-mutable-references',
  number: 18,
  title: 'Mutable reference, luật mượn, dangling reference',
  book: 'ch04-02-references-and-borrowing',
  snippets: {
    changeMut: { file: 'src/main.rs', src: changeMut },
    twoMut: { file: 'src/main.rs', src: twoMut },
    scopeBraces: { file: 'src/main.rs', src: scopeBraces },
    mixBorrows: { file: 'src/main.rs', src: mixBorrows },
    lastUse: { file: 'src/main.rs', src: lastUse },
    dangle: { file: 'src/main.rs', src: dangle },
    noDangle: { file: 'src/main.rs', src: noDangle },
    reorderStart: { file: 'src/main.rs', src: reorderStart },
    reorderSolution: { file: 'src/main.rs', src: reorderSolution },
    notMut: { file: 'src/main.rs', src: notMut },
    sharedToMut: { file: 'src/main.rs', src: sharedToMut },
    quizLastUse: { file: 'src/main.rs', src: quizLastUse },
    exExclaimStart: { file: 'src/main.rs', src: exExclaimStart },
    exExclaimSolution: { file: 'src/main.rs', src: exExclaimSolution },
    exTwoWritersStart: { file: 'src/main.rs', src: exTwoWritersStart },
    exTwoWritersSolution: { file: 'src/main.rs', src: exTwoWritersSolution },
    exMakeNameStart: { file: 'src/main.rs', src: exMakeNameStart },
    exMakeNameSolution: { file: 'src/main.rs', src: exMakeNameSolution },
  },
  steps: [
    {
      title: '&mut: mượn để sửa',
      kind: 'concept',
      body: [
        'Bài trước, sửa chuỗi qua `&String` bị lỗi. Sửa lại ba chỗ: biến thành `let mut s`, lời gọi thành `change(&mut s)`, tham số thành `some_string: &mut String`.',
        '`&mut` là **mutable reference**: mượn để ghi. Nhìn chữ ký là biết ngay `change` sẽ sửa thứ nó mượn.',
      ],
      code: { snippet: 'changeMut', lines: [2, 4, 9] },
      scene: changeStep({ phase: 'call', event: 'some_string mượn s để ghi' }),
    },
    {
      title: 'Sửa qua reference',
      kind: 'step',
      body: [
        '`some_string.push_str(", world")` nối chữ vào chuỗi mà `s` sở hữu. Chuỗi dài ra thành 12 byte, nên `s` cập nhật `len` và `cap`.',
        '`some_string` vẫn chỉ mượn: chủ của chuỗi vẫn là `s`.',
      ],
      code: { snippet: 'changeMut', lines: [10] },
      scene: changeStep({ phase: 'pushed', event: 'ghi qua some_string, s thấy ngay' }),
    },
    {
      title: 'Trả lại thứ đã mượn',
      kind: 'result',
      body: [
        'Hết hàm, `some_string` ra khỏi scope và không drop gì cả. Quay về `main`, `s` đã là `hello, world`: chương trình in đúng dòng đó.',
      ],
      code: { snippet: 'changeMut', lines: [11, 6] },
      scene: changeStep({ phase: 'back' }),
    },
    {
      title: 'Hai &mut cùng lúc',
      kind: 'error',
      body: [
        '`&mut` có một giới hạn lớn: đang có một mutable reference tới một giá trị thì **không được có reference nào khác** tới giá trị đó.',
        'Ở đây `r1` còn sống tới `println!` ở dòng 7, mà dòng 5 đã tạo thêm `r2`. Hai thanh chồng lên nhau.',
      ],
      code: { snippet: 'twoMut', lines: [4, 5, 7] },
      scene: { type: 'borrows', snippet: 'twoMut', lines: [2, 7], owner: 's: String', refs: TWO_MUT, at: 5, error: 5 },
    },
    {
      title: 'Đọc lỗi E0499',
      kind: 'read-error',
      body: [
        '*cannot borrow `s` as mutable more than once at a time*: không được mượn `s` để ghi hai lần cùng lúc.',
        'Ba nhãn kể đủ câu chuyện: lần mượn đầu ở dòng 4, lần thứ hai ở dòng 5, và lần mượn đầu *later used here* ở dòng 7.',
      ],
      code: { snippet: 'twoMut', lines: [4, 5, 7] },
      scene: { type: 'error', snippet: 'twoMut', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Vì sao cấm: data race',
      kind: 'concept',
      body: [
        'Luật này chặn **data race** ngay lúc compile. Data race xảy ra khi đủ ba điều: hai con trỏ trở lên truy cập cùng dữ liệu cùng lúc, ít nhất một con trỏ ghi, và không có cơ chế đồng bộ.',
        'Data race gây hành vi không xác định, rất khó lần ra lúc chạy. Rust từ chối compile luôn.',
      ],
      code: { snippet: 'twoMut', lines: [4, 5] },
      scene: {
        type: 'borrows',
        snippet: 'twoMut',
        lines: [2, 7],
        owner: 's: String',
        refs: TWO_MUT,
        at: 5,
        error: 5,
        event: 'hai con trỏ · có ghi · không đồng bộ',
      },
    },
    {
      title: 'Tách ra bằng scope',
      kind: 'step',
      body: [
        'Nhiều `&mut` vẫn được, miễn là **không cùng lúc**. Dùng ngoặc nhọn tạo scope mới: `r1` hết scope ở `}` dòng 7, rồi mới tạo `r2`.',
        'Hai thanh không chồng nhau. Chương trình in `hello, world!`.',
      ],
      code: { snippet: 'scopeBraces', lines: [4, 5, 6, 7, 9] },
      scene: {
        type: 'borrows',
        snippet: 'scopeBraces',
        lines: [2, 12],
        owner: 's: String',
        refs: [
          { name: 'r1', mut: true, from: 5, to: 6 },
          { name: 'r2', mut: true, from: 9, to: 10 },
        ],
        at: 9,
        output: 'scopeBraces',
      },
    },
    {
      title: 'Nhiều & thì được',
      kind: 'step',
      body: [
        '`r1` và `r2` đều là reference chỉ đọc. Bao nhiêu cái cùng lúc cũng được: người chỉ đọc không làm ảnh hưởng tới ai khác đang đọc.',
      ],
      code: { snippet: 'mixBorrows', lines: [4, 5] },
      scene: { type: 'borrows', snippet: 'mixBorrows', lines: [2, 8], owner: 's: String', refs: MIX, at: 5 },
    },
    {
      title: 'Thêm một &mut',
      kind: 'error',
      body: [
        'Dòng 6 tạo `r3 = &mut s` trong khi `r1`, `r2` còn sống tới dòng 8. Người đang đọc không ngờ giá trị bị đổi ngay dưới tay mình, nên Rust cấm.',
      ],
      code: { snippet: 'mixBorrows', lines: [6, 8] },
      scene: { type: 'borrows', snippet: 'mixBorrows', lines: [2, 8], owner: 's: String', refs: MIX, at: 6, error: 6 },
    },
    {
      title: 'Đọc lỗi E0502',
      kind: 'read-error',
      body: [
        '*cannot borrow `s` as mutable because it is also borrowed as immutable*: không được mượn để ghi khi đang có người mượn để đọc.',
        'Nhãn cuối chỉ chỗ reference chỉ đọc *later used here*: chính lần dùng đó giữ cho nó còn sống.',
      ],
      code: { snippet: 'mixBorrows', lines: [4, 6, 8] },
      scene: { type: 'error', snippet: 'mixBorrows', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Sống tới lần dùng cuối',
      kind: 'concept',
      body: [
        'Scope của một reference bắt đầu từ chỗ tạo ra nó và kéo tới **lần cuối nó được dùng**, không phải tới `}`.',
        '`r1`, `r2` dùng lần cuối ở `println!` dòng 6, trước khi tạo `r3`. Không chồng nhau, nên chương trình chạy, in hai dòng.',
      ],
      code: { snippet: 'lastUse', lines: [4, 5, 6, 9, 10] },
      scene: lastUseScene,
    },
    {
      title: 'Dangling reference',
      kind: 'error',
      body: [
        'Dangling pointer là con trỏ tới vùng nhớ đã bị giải phóng. Rust bảo đảm reference **không bao giờ** dangling: dữ liệu không được ra khỏi scope trước reference tới nó.',
        '`dangle` thử trả về `&s`, mà `s` bị drop ngay khi hàm kết thúc. Nếu được phép, reference sẽ trỏ vào chỗ không còn gì.',
      ],
      code: { snippet: 'dangle', lines: [5, 6, 8, 9] },
      scene: {
        type: 'memory',
        stack: [
          { fn: 'main()', vars: [{ name: 'reference_to_nothing', type: '&String', ptr: { to: 's' }, state: 'new' }] },
          { fn: 'dangle() -> &String', vars: [{ name: 's', type: 'String', ptr: { to: 'h1', len: 5, cap: 5 }, state: 'gone' }], done: true },
        ],
        heap: [{ id: 'h1', text: 'hello', cap: 5, state: 'freed' }],
        event: 's bị drop, &s trỏ vào chỗ không còn gì',
      },
    },
    {
      title: 'Đọc lỗi E0106',
      kind: 'read-error',
      body: [
        '`E0106` nhắc tới *lifetime*, chủ đề của Chương 10. Bỏ qua phần đó, dòng `help` đầu tiên nói đúng vấn đề: *this function\'s return type contains a borrowed value, but there is no value for it to be borrowed from*.',
        'Kiểu trả về là thứ đi mượn, nhưng không có giá trị nào để mượn.',
      ],
      code: { snippet: 'dangle', lines: [5] },
      scene: { type: 'error', snippet: 'dangle', focus: ['title', 'caret', 'help'], cmd: 'cargo run' },
    },
    {
      title: 'Trả String luôn',
      kind: 'result',
      body: [
        'Cách sửa: trả về chính `String`. Ownership được move ra ngoài cho `string`, không gì bị giải phóng. Đây cũng là gợi ý cuối của `help`.',
      ],
      code: { snippet: 'noDangle', lines: [2, 6, 9] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [{ name: 'string', type: 'String', ptr: { to: 'h1', len: 5, cap: 5 }, state: 'new' }] }],
        heap: [{ id: 'h1', text: 'hello', cap: 5 }],
        event: 'ownership move ra main, chuỗi vẫn còn',
        output: 'noDangle',
      },
    },
    {
      title: 'Thử thách: đổi thứ tự',
      kind: 'challenge',
      body: ['`first` mượn `list` để đọc, rồi `list` bị sửa trong khi `first` còn dùng. Sửa bằng cách sắp lại các dòng; không dùng `clone`.'],
      code: { snippet: 'reorderStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'reorderStart',
        solution: 'reorderSolution',
        hints: [
          'Lỗi `E0502`: `push_str` cần mượn `list` để ghi, trong khi `first` còn được dùng ở `println!` phía sau.',
          'Reference sống tới lần dùng cuối. Dùng `first` xong trước khi sửa `list`.',
          'Đưa dòng `println!("Ban đầu: {first}");` lên ngay sau `let first = &list;`, trước `list.push_str(", cam");`.',
        ],
      },
    },
    {
      title: 'Luật của reference',
      kind: 'recap',
      body: ['Hai luật, đúng ở mọi thời điểm: **hoặc một `&mut`, hoặc bao nhiêu `&` cũng được**; và reference luôn phải hợp lệ.'],
      facts: [
        ['&mut s', 'Mượn để ghi; s phải khai báo let mut'],
        ['Hai &mut cùng lúc', 'Lỗi E0499'],
        ['&mut khi còn &', 'Lỗi E0502'],
        ['Scope của reference', 'Từ chỗ tạo ra tới lần dùng cuối'],
        ['Trả về &biến_cục_bộ', 'Lỗi E0106: trả giá trị luôn'],
      ],
      note: { kind: 'tip', text: 'Bài sau: slice, một kiểu reference khác, trỏ vào một phần của dữ liệu.' },
      code: { snippet: 'lastUse' },
      scene: lastUseScene,
    },
  ],
  pitfalls: [
    {
      title: 'Quên mut ở biến',
      kind: 'pitfall',
      body: [
        'Muốn tạo `&mut s` thì bản thân `s` phải là `let mut`. Thiếu `mut`: lỗi `E0596`, *cannot borrow `s` as mutable, as it is not declared as mutable*.',
        '`help` chỉ đúng chỗ thêm `mut`.',
      ],
      code: { snippet: 'notMut', lines: [2, 4] },
      scene: { type: 'error', snippet: 'notMut', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Truyền & mà hàm cần &mut',
      kind: 'pitfall',
      body: [
        '`&String` và `&mut String` là hai kiểu khác nhau. Truyền `&s` cho tham số `&mut String`: lỗi `E0308`, *types differ in mutability*.',
        'Sửa lời gọi thành `change(&mut s)`.',
      ],
      code: { snippet: 'sharedToMut', lines: [4, 9] },
      scene: { type: 'error', snippet: 'sharedToMut', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Ở cùng một thời điểm, được có những reference nào tới một giá trị?',
      options: [
        { text: 'Một `&mut`, hoặc bao nhiêu `&` cũng được', correct: true, why: 'Đó chính là luật mượn.' },
        { text: 'Bao nhiêu `&mut` cũng được, miễn biến là `let mut`', why: 'Hai `&mut` cùng lúc là lỗi `E0499`.' },
        { text: 'Một `&mut` và nhiều `&` cùng lúc', why: '`&mut` khi còn `&` là lỗi `E0502`.' },
        { text: 'Chỉ một reference, dù là `&` hay `&mut`', why: 'Nhiều `&` cùng lúc thì được.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizLastUse' },
      options: [
        { text: '`2 abc`', correct: true, why: '`r` dùng lần cuối ở dòng 5, trước khi tạo `m`, nên không chồng nhau.' },
        { text: 'Lỗi `E0502` vì `r` và `m` cùng nằm trong `main`', why: 'Reference sống tới lần dùng cuối, không phải tới `}`.' },
        { text: '`3 abc`', why: '`len` được tính khi chuỗi còn là `ab`.' },
        { text: 'Lỗi `E0499`', why: 'Chỉ có một `&mut` là `m`.' },
      ],
    },
    {
      question: 'Scope của một reference kết thúc ở đâu?',
      options: [
        { text: 'Ở lần cuối cùng reference đó được dùng', correct: true, why: 'Compiler thấy reference không còn được dùng nữa.' },
        { text: 'Ở dấu `}` đóng khối chứa nó', why: 'Đó là scope của biến sở hữu, dùng để quyết định khi nào drop.' },
        { text: 'Khi hàm `main` kết thúc', why: 'Reference có thể hết sớm hơn nhiều.' },
        { text: 'Khi giá trị nó trỏ tới bị drop', why: 'Ngược lại: reference phải hết trước khi giá trị bị drop.' },
      ],
    },
    {
      question: 'Vì sao `fn dangle() -> &String { let s = String::from("hi"); &s }` bị từ chối?',
      options: [
        { text: '`s` bị drop khi hàm kết thúc, reference trả về sẽ trỏ vào vùng nhớ đã giải phóng', correct: true, why: 'Rust không cho reference sống lâu hơn dữ liệu.' },
        { text: 'Vì hàm không được trả về `String`', why: 'Trả `String` (không có `&`) là cách sửa đúng.' },
        { text: 'Vì thiếu `mut`', why: 'Không có gì bị sửa ở đây.' },
        { text: 'Vì `&s` tạo hai `&mut`', why: '`&s` là reference chỉ đọc.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Thêm dấu chấm than',
      kind: 'exercise',
      body: ['`add_exclaim` cần **sửa** chuỗi được truyền vào. Sửa chữ ký, lời gọi, và cả khai báo biến; mỗi lần sửa, đọc lỗi mới.'],
      code: { snippet: 'exExclaimStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exExclaimStart',
        solution: 'exExclaimSolution',
        hints: [
          'Lỗi `E0596`: `s` là `&` reference nên không sửa được thứ nó trỏ tới.',
          'Đổi tham số thành `&mut String`. Khi đó lời gọi phải truyền `&mut greeting`, và muốn mượn để ghi thì `greeting` phải là `let mut`.',
          'Dòng 7 thành `fn add_exclaim(s: &mut String) {`, dòng 3 thành `add_exclaim(&mut greeting);`, dòng 2 thành `let mut greeting = String::from("Xin chào");`.',
        ],
      },
    },
    {
      title: 'Hai người cùng ghi',
      kind: 'exercise',
      body: ['`a` và `b` đều mượn `score` để ghi. Sắp lại các dòng để hai lần mượn không chồng nhau.'],
      code: { snippet: 'exTwoWritersStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exTwoWritersStart',
        solution: 'exTwoWritersSolution',
        hints: [
          'Lỗi `E0499`: `a` còn được dùng ở dòng 6 trong khi dòng 5 đã tạo `b`.',
          'Dùng xong `a` rồi mới tạo `b`.',
          'Đổi chỗ dòng 5 và dòng 6: `a.push_str("0");` lên trước `let b = &mut score;`.',
        ],
      },
    },
    {
      title: 'Hàm tạo tên',
      kind: 'exercise',
      body: ['`make_name` tạo một `String` rồi trả về reference tới nó. Sửa để trả về đúng cách.'],
      code: { snippet: 'exMakeNameStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exMakeNameStart',
        solution: 'exMakeNameSolution',
        hints: [
          'Lỗi `E0106`: kiểu trả về là thứ đi mượn, nhưng `s` sẽ bị drop khi hàm kết thúc.',
          'Trả về chính `String`, để ownership move ra cho người gọi.',
          'Dòng 6 thành `fn make_name() -> String {`, dòng 8 thành `s`.',
        ],
      },
    },
  ],
};

export default lesson;
