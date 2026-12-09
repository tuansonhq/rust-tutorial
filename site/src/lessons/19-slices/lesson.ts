import type { BoxItem, LessonDef, MemBlock, MemVar, Scene } from '../types';
import firstWordIndex from './first-word-index.rs?raw';
import indexOutOfSync from './index-out-of-sync.rs?raw';
import slices from './slices.rs?raw';
import rangeSyntax from './range-syntax.rs?raw';
import firstWordSlice from './first-word-slice.rs?raw';
import firstWordClear from './first-word-clear.rs?raw';
import literalSlice from './literal-slice.rs?raw';
import firstWordStr from './first-word-str.rs?raw';
import arraySlice from './array-slice.rs?raw';
import strParamStart from './challenge-str-param-start.rs?raw';
import strParamSolution from './challenge-str-param-solution.rs?raw';
import charBoundary from './pitfall-char-boundary.rs?raw';
import missingRef from './pitfall-missing-ref.rs?raw';
import quizSlice from './quiz-slice.rs?raw';
import exDateStart from './ex-date-start.rs?raw';
import exDateSolution from './ex-date-solution.rs?raw';
import exSumStart from './ex-sum-start.rs?raw';
import exSumSolution from './ex-sum-solution.rs?raw';

// Số đo thật (cargo run trên máy): String::from("hello world") có len 11, cap 11; sau clear() còn len 0, cap 11.
// String::from("hello") có len 5, cap 5. "Hello, world!" dài 13 byte. Mọi chuỗi ở đây chỉ có chữ ASCII,
// nên mỗi ô ký tự trên sân khấu đúng bằng một byte.

const HW: MemBlock = { id: 'h1', text: 'hello world', cap: 11 };
const S_HW: MemVar = { name: 's', type: 'String', ptr: { to: 'h1', len: 11, cap: 11 } };

/** Một slice trỏ vào khối `to`, bắt đầu ở byte `offset`, dài `len` */
const slice = (name: string, to: string, offset: number, len: number, extra: Partial<MemVar> = {}): MemVar => ({
  name,
  type: '&str',
  ptr: { to, offset, len },
  ...extra,
});

const helloWorld = (event?: string): Scene => ({
  type: 'memory',
  stack: [{ fn: 'main()', vars: [S_HW, slice('hello', 'h1', 0, 5), slice('world', 'h1', 6, 5)] }],
  heap: [HW],
  event,
  output: 'slices',
});

const A: BoxItem[] = ['1', '2', '3', '4', '5'].map((value) => ({ value }));

const lesson: LessonDef = {
  slug: '19-slices',
  number: 19,
  title: 'Slice',
  book: 'ch04-03-slices',
  snippets: {
    firstWordIndex: { file: 'src/main.rs', src: firstWordIndex },
    indexOutOfSync: { file: 'src/main.rs', src: indexOutOfSync },
    slices: { file: 'src/main.rs', src: slices },
    rangeSyntax: { file: 'src/main.rs', src: rangeSyntax },
    firstWordSlice: { file: 'src/main.rs', src: firstWordSlice },
    firstWordClear: { file: 'src/main.rs', src: firstWordClear },
    literalSlice: { file: 'src/main.rs', src: literalSlice },
    firstWordStr: { file: 'src/main.rs', src: firstWordStr },
    arraySlice: { file: 'src/main.rs', src: arraySlice },
    strParamStart: { file: 'src/main.rs', src: strParamStart },
    strParamSolution: { file: 'src/main.rs', src: strParamSolution },
    charBoundary: { file: 'src/main.rs', src: charBoundary },
    missingRef: { file: 'src/main.rs', src: missingRef },
    quizSlice: { file: 'src/main.rs', src: quizSlice },
    exDateStart: { file: 'src/main.rs', src: exDateStart },
    exDateSolution: { file: 'src/main.rs', src: exDateSolution },
    exSumStart: { file: 'src/main.rs', src: exSumStart },
    exSumSolution: { file: 'src/main.rs', src: exSumSolution },
  },
  steps: [
    {
      title: 'Bài toán: từ đầu tiên',
      kind: 'concept',
      body: [
        'Viết hàm nhận một chuỗi gồm các từ cách nhau bởi dấu cách, trả về **từ đầu tiên**. Không có dấu cách thì cả chuỗi là một từ. (Bài này chỉ dùng chữ ASCII; UTF-8 để Chương 8.)',
        'Tham số `&String` là ổn, vì hàm không cần ownership. Nhưng trả về kiểu gì? Chưa có cách nào nói về **một phần** của chuỗi, nên tạm trả về chỉ số nơi từ kết thúc.',
      ],
      code: { snippet: 'firstWordIndex', lines: [1] },
      scene: { type: 'memory', stack: [{ fn: 'main()', vars: [S_HW] }], heap: [HW], event: 'first_word(&s) -> ?' },
    },
    {
      title: 'Tìm dấu cách',
      kind: 'step',
      body: [
        '`as_bytes()` biến chuỗi thành dãy byte. `iter()` lấy lần lượt từng phần tử, `enumerate()` gói mỗi phần tử thành tuple `(chỉ số, &phần tử)`; pattern `(i, &item)` tách tuple đó ra. Iterator để Chương 13, pattern để Chương 6.',
        '`b\' \'` là byte của dấu cách. Gặp nó ở vòng 6 thì `return 5`; không gặp thì trả `s.len()`.',
      ],
      code: { snippet: 'firstWordIndex', lines: [2, 4, 5, 6, 10] },
      scene: {
        type: 'loop',
        head: 'for (i, &item) in bytes.iter().enumerate()',
        round: 6,
        items: ['h', 'e', 'l', 'l', 'o', '␣', 'w', 'o', 'r', 'l', 'd'],
        check: { text: "item == b' '", value: true },
        vars: [
          { name: 'i', type: 'usize', value: '5', changed: true },
          { name: 'item', type: 'u8', value: "b' '", changed: true },
        ],
        event: { kind: 'break', label: 'return i: trả về 5' },
        output: 'firstWordIndex',
      },
    },
    {
      title: 'Con số lạc nhịp',
      kind: 'careful',
      body: [
        '`word` nhận `5`, rồi `s.clear()` xoá sạch chuỗi. Chương trình vẫn compile và chạy: in `word = 5, s = ""`.',
        '`5` chỉ có nghĩa khi đi cùng **đúng chuỗi lúc đó**, nhưng nó là một giá trị riêng, chẳng gắn gì với `s`. Viết thêm `second_word` thì phải giữ tới hai chỉ số `(usize, usize)` cho khớp với chuỗi: rất dễ sai.',
      ],
      code: { snippet: 'indexOutOfSync', lines: [16, 18, 21] },
      scene: {
        type: 'memory',
        stack: [
          {
            fn: 'main()',
            vars: [
              { name: 's', type: 'String', mut: true, ptr: { to: 'h1', len: 0, cap: 11 }, state: 'changed' },
              { name: 'word', type: 'usize', value: '5' },
            ],
          },
        ],
        heap: [{ id: 'h1', text: '', cap: 11 }],
        event: 'word vẫn là 5, nhưng s đã rỗng',
        output: 'indexOutOfSync',
      },
    },
    {
      title: 'String slice',
      kind: 'concept',
      body: [
        'Rust có lời giải: **string slice**, một reference tới một **đoạn liền nhau** của `String`. `&s[0..5]` là reference tới phần `hello`, không phải tới cả `String`.',
        'Slice là một loại reference, nên nó không có ownership.',
      ],
      code: { snippet: 'slices', lines: [4, 5] },
      scene: helloWorld('hello và world trỏ vào giữa s'),
    },
    {
      title: 'Bên trong một slice',
      kind: 'concept',
      body: [
        'Range `[start..end]`: `start` là vị trí đầu, `end` là **sau** vị trí cuối một bậc. Slice lưu hai thứ: con trỏ tới byte `start` và độ dài `end - start`.',
        '`world = &s[6..11]`: con trỏ tới byte số 6, `len` là `11 - 6 = 5`. Chương trình in `hello | world`.',
      ],
      code: { snippet: 'slices', lines: [5, 7] },
      scene: helloWorld('world: ptr tới byte 6, len 5'),
    },
    {
      title: 'Viết range gọn hơn',
      kind: 'concept',
      body: [
        'Bắt đầu từ `0` thì bỏ số đầu: `&s[..2]` như `&s[0..2]`. Lấy tới hết chuỗi thì bỏ số cuối: `&s[3..]` như `&s[3..len]`. Bỏ cả hai, `&s[..]`, là slice của cả chuỗi.',
        'Hai dòng in ra giống hệt nhau.',
      ],
      code: { snippet: 'rangeSyntax', lines: [5, 6, 7, 9, 10] },
      scene: {
        type: 'memory',
        stack: [
          {
            fn: 'main()',
            vars: [
              { name: 's', type: 'String', ptr: { to: 'h1', len: 5, cap: 5 } },
              { name: 'len', type: 'usize', value: '5' },
              slice('start', 'h1', 0, 2),
              slice('end', 'h1', 3, 2),
              slice('all', 'h1', 0, 5),
            ],
          },
        ],
        heap: [{ id: 'h1', text: 'hello', cap: 5 }],
        output: 'rangeSyntax',
      },
    },
    {
      title: 'first_word trả về &str',
      kind: 'step',
      body: [
        'Kiểu của string slice viết là **`&str`**. Viết lại `first_word`: gặp dấu cách ở `i` thì trả `&s[0..i]`, không gặp thì trả `&s[..]`.',
        'Giờ hàm trả về **một giá trị gắn liền với dữ liệu**: con trỏ tới đầu từ cùng độ dài của nó. Chương trình in `Từ đầu tiên: hello`.',
      ],
      code: { snippet: 'firstWordSlice', lines: [1, 6, 10, 15] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [S_HW, slice('word', 'h1', 0, 5, { state: 'new' })] }],
        heap: [HW],
        event: 'word gắn với chính chuỗi trong s',
        output: 'firstWordSlice',
      },
    },
    {
      title: 'clear() bị chặn',
      kind: 'error',
      body: [
        'Thử lại lỗi lúc nãy với bản trả về slice: `word` mượn `s` để đọc và còn được dùng ở dòng 20, mà dòng 18 `s.clear()` cần mượn để ghi. Hai thanh chồng nhau.',
        'Lỗi logic ban nãy giờ thành lỗi compile, phát hiện sớm hơn hẳn.',
      ],
      code: { snippet: 'firstWordClear', lines: [16, 18, 20] },
      scene: {
        type: 'borrows',
        snippet: 'firstWordClear',
        lines: [14, 20],
        owner: 's: String',
        refs: [
          { name: 'word', from: 16, to: 20 },
          { name: 'clear', mut: true, from: 18, to: 18 },
        ],
        at: 18,
        error: 18,
      },
    },
    {
      title: 'Đọc lỗi E0502',
      kind: 'read-error',
      body: [
        'Đúng lỗi của bài trước: *cannot borrow `s` as mutable because it is also borrowed as immutable*. `clear` phải cắt ngắn `String`, nên cần một `&mut`.',
        '`println!` sau đó còn dùng `word`, nên reference chỉ đọc vẫn đang sống. Rust loại bỏ được cả một nhóm lỗi ngay lúc compile.',
      ],
      code: { snippet: 'firstWordClear', lines: [16, 18, 20] },
      scene: { type: 'error', snippet: 'firstWordClear', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'String literal là slice',
      kind: 'concept',
      body: [
        'String literal nằm sẵn trong file chạy (Bài 14). Giờ đã biết kiểu thật của nó: `s` có kiểu **`&str`**, một slice trỏ vào chỗ đó trong file chạy.',
        'Cũng vì thế mà string literal không sửa được: `&str` là reference chỉ đọc.',
      ],
      code: { snippet: 'literalSlice', lines: [2] },
      scene: {
        type: 'memory',
        stack: [{ fn: 'main()', vars: [slice('s', 'b1', 0, 13)] }],
        binary: [{ id: 'b1', text: 'Hello, world!' }],
        event: 's: &str trỏ vào file chạy',
        output: 'literalSlice',
      },
    },
    {
      title: 'Tham số &str',
      kind: 'step',
      body: [
        'Người viết Rust lâu năm sẽ cho `first_word` nhận **`s: &str`**. Một hàm dùng được cho cả slice của `String`, reference tới `String`, lẫn string literal.',
        'Truyền `&my_string` vào chỗ cần `&str` được là nhờ *deref coercion*, Chương 15. Chương trình in `world`, `hello`, `good`.',
      ],
      code: { snippet: 'firstWordStr', lines: [1, 18, 20, 22] },
      scene: {
        type: 'memory',
        stack: [
          {
            fn: 'main()',
            vars: [
              { name: 'my_string', type: 'String', ptr: { to: 'h1', len: 11, cap: 11 } },
              slice('my_string_literal', 'b1', 0, 12),
            ],
          },
        ],
        heap: [HW],
        binary: [{ id: 'b1', text: 'good morning' }],
        event: 'first_word(s: &str) nhận được cả hai',
        output: 'firstWordStr',
      },
    },
    {
      title: 'Slice của array',
      kind: 'concept',
      body: [
        'Slice không chỉ dành cho chuỗi. `&a[1..3]` là slice của array, kiểu **`&[i32]`**, cũng lưu con trỏ tới phần tử đầu và độ dài.',
        '`assert_eq!` dừng chương trình nếu hai vế khác nhau; ở đây hai vế bằng nhau nên chạy tiếp. Vector ở Chương 8 cũng dùng loại slice này.',
      ],
      code: { snippet: 'arraySlice', lines: [4, 6, 7] },
      scene: {
        type: 'boxes',
        kind: 'array',
        name: 'a',
        ty: '[i32; 5]',
        items: A,
        pick: [1, 2],
        access: '&a[1..3]',
        output: 'arraySlice',
        outcome: { kind: 'ok', text: '`slice: &[i32]`: con trỏ tới phần tử 1, len 2' },
      },
    },
    {
      title: 'Thử thách: nhận cả literal',
      kind: 'challenge',
      body: ['`first_word` đang chỉ nhận `&String`, nên không gọi được với string literal. Sửa **chữ ký** của hàm, đừng sửa `main`.'],
      code: { snippet: 'strParamStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'strParamStart',
        solution: 'strParamSolution',
        hints: [
          'Lỗi `E0308`: cần `&String`, nhưng `greeting` là `&str`.',
          'Tham số kiểu `&str` nhận được cả literal lẫn `&String`.',
          'Dòng 1 thành `fn first_word(s: &str) -> &str {`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Slice là reference tới một đoạn liền nhau của dữ liệu, không có ownership:'],
      facts: [
        ['&s[start..end]', 'Từ byte start tới trước byte end'],
        ['&s[..2], &s[3..], &s[..]', 'Bỏ số đầu, số cuối, hoặc cả hai'],
        ['&str', 'String slice: (con trỏ, len); string literal cũng là &str'],
        ['fn f(s: &str)', 'Nhận được cả &String lẫn &str'],
        ['&a[1..3]', 'Slice của array, kiểu &[i32]'],
      ],
      note: { kind: 'tip', text: 'Ownership, borrowing và slice giữ bộ nhớ an toàn ngay lúc compile. Bài sau: kiểm tra cả Chương 4.' },
      code: { snippet: 'firstWordStr' },
      scene: helloWorld(),
    },
  ],
  pitfalls: [
    {
      title: 'Cắt giữa một ký tự',
      kind: 'pitfall',
      body: [
        'Range đếm bằng **byte**, không phải bằng ký tự. Trong `"chào"`, chữ `à` chiếm hai byte (2 và 3), nên `&s[0..3]` cắt đúng giữa chữ đó. Chương trình panic: *end byte index 3 is not a char boundary; it is inside \'à\' (bytes 2..4 of string)*.',
        'Chỉ số của string slice phải rơi vào ranh giới ký tự UTF-8. Chương 8 nói kỹ về chuỗi UTF-8.',
      ],
      code: { snippet: 'charBoundary', lines: [3] },
      scene: {
        type: 'io',
        output: 'charBoundary',
        panic: true,
        vars: [{ name: 's', type: 'String', value: '"chào"' }],
      },
    },
    {
      title: 'Quên & trước s[..]',
      kind: 'pitfall',
      body: [
        '`s[0..5]` (không có `&`) là chính đoạn `str`, mà kích thước của nó không biết được lúc compile. Lỗi `E0277`: *the size for values of type `str` cannot be known at compilation time*.',
        '`help` chỉ đúng: *consider borrowing here*, viết `&s[0..5]`.',
      ],
      code: { snippet: 'missingRef', lines: [3] },
      scene: { type: 'error', snippet: 'missingRef', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: '`let world = &s[6..11];` lưu những gì?',
      options: [
        { text: 'Con trỏ tới byte số 6 của chuỗi, và độ dài 5', correct: true, why: 'Slice = (con trỏ tới đầu đoạn, len).' },
        { text: 'Một bản chép mới của chữ `world` trên heap', why: 'Slice không chép dữ liệu, nó chỉ trỏ vào.' },
        { text: 'Hai chỉ số 6 và 11, không gắn với `s`', why: 'Slice gắn với dữ liệu, nên compiler mới kiểm tra được.' },
        { text: 'Ownership của 5 byte cuối của `s`', why: 'Slice là reference, không có ownership.' },
      ],
    },
    {
      question: 'Với `let s = String::from("hello");`, `&s[..]` giống với cái nào?',
      options: [
        { text: '`&s[0..s.len()]`', correct: true, why: 'Bỏ cả hai số: từ đầu tới hết chuỗi.' },
        { text: '`&s[0..0]`', why: 'Đó là slice rỗng.' },
        { text: '`&s[1..s.len()]`', why: 'Bỏ số đầu nghĩa là bắt đầu từ `0`.' },
        { text: '`s.clone()`', why: 'Clone tạo `String` mới; slice chỉ trỏ vào.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizSlice' },
      options: [
        { text: '`acean-rust 5`', correct: true, why: '`a` là 4 byte đầu, `b` là phần còn lại: 9 − 4 = 5 byte.' },
        { text: '`acean-rust 6`', why: '`rustacean` dài 9 byte, bỏ 4 byte đầu còn 5.' },
        { text: '`cean-rusta 4`', why: '`&s[..4]` lấy byte 0 tới 3, tức `rust`.' },
        { text: 'Lỗi biên dịch vì hai slice cùng trỏ vào `s`', why: 'Nhiều reference chỉ đọc cùng lúc thì được.' },
      ],
    },
    {
      question: 'String literal `"hello"` có kiểu gì?',
      options: [
        { text: '`&str`', correct: true, why: 'Slice trỏ vào chỗ chuỗi nằm trong file chạy.' },
        { text: '`String`', why: '`String` nằm trên heap; muốn có thì gọi `String::from("hello")`.' },
        { text: '`&String`', why: 'Không có `String` nào ở đây để mà trỏ tới.' },
        { text: '`&mut str`', why: 'String literal không sửa được.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Cắt ngày tháng',
      kind: 'exercise',
      body: ['Chương trình chạy được nhưng cắt sai: năm thiếu một chữ số, tháng cũng vậy. Sửa các range.'],
      code: { snippet: 'exDateStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exDateStart',
        solution: 'exDateSolution',
        hints: [
          'Số cuối của range **không** được lấy: `[0..3]` chỉ lấy byte 0, 1, 2.',
          'Năm là byte 0 tới 3, tháng là byte 5 và 6.',
          'Dòng 3 thành `&date[0..4]` (hoặc `&date[..4]`), dòng 4 thành `&date[5..7]`.',
        ],
      },
    },
    {
      title: 'Tổng một đoạn array',
      kind: 'exercise',
      body: ['`sum` nhận slice `&[i32]`. Gọi nó với đoạn từ phần tử 1 tới 3 của `a`.'],
      code: { snippet: 'exSumStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exSumStart',
        solution: 'exSumSolution',
        hints: [
          'Lỗi `E0308`: *expected `&[i32]`, found `[{integer}]`*. `a[1..4]` không có `&` là chính đoạn phần tử, chưa phải slice.',
          'Slice là reference: cần dấu `&`.',
          'Dòng 3 thành `let total = sum(&a[1..4]);`.',
        ],
      },
    },
  ],
};

export default lesson;
