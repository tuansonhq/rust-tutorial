import type { CallFrame, IoVar, LessonDef, Scene } from '../types';
import anotherFunction from './another-function.rs?raw';
import parameter from './parameter.rs?raw';
import twoParams from './two-params.rs?raw';
import letStatement from './let-statement.rs?raw';
import blockExpression from './block-expression.rs?raw';
import five from './five.rs?raw';
import plusOne from './plus-one.rs?raw';
import plusOneSemicolon from './plus-one-semicolon.rs?raw';
import doubleStart from './challenge-double-start.rs?raw';
import doubleSolution from './challenge-double-solution.rs?raw';
import paramType from './pitfall-param-type.rs?raw';
import argCount from './pitfall-arg-count.rs?raw';
import argType from './pitfall-arg-type.rs?raw';
import typo from './pitfall-typo.rs?raw';
import camel from './pitfall-camel.rs?raw';
import quizAdd from './quiz-add.rs?raw';
import exGreetStart from './ex-greet-start.rs?raw';
import exGreetSolution from './ex-greet-solution.rs?raw';
import exAreaStart from './ex-area-start.rs?raw';
import exAreaSolution from './ex-area-solution.rs?raw';
import exFahrenheitStart from './ex-fahrenheit-start.rs?raw';
import exFahrenheitSolution from './ex-fahrenheit-solution.rs?raw';
import exNameStart from './ex-name-start.rs?raw';
import exNameSolution from './ex-name-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: terminal trên sân khấu là stdout thật của snippet,
// lỗi là stderr thật.

const MAIN: CallFrame = { fn: 'main()' };
const ANOTHER: CallFrame = { fn: 'another_function()' };

/** Từng bước chạy another-function.rs */
const anotherStep = (frames: CallFrame[], upto: number, flow?: Extract<Scene, { type: 'calls' }>['flow']): Scene => ({
  type: 'calls',
  frames,
  flow,
  output: 'anotherFunction',
  upto,
});

const xVar = (value: string, extra: Partial<IoVar> = {}): IoVar => ({ name: 'x', type: 'i32', value, ...extra });
const PLUS_ONE = 'plus_one(x: i32) -> i32';

const lesson: LessonDef = {
  slug: '09-functions',
  number: 9,
  title: 'Hàm: tham số, statement & expression, giá trị trả về',
  book: 'ch03-03-how-functions-work',
  snippets: {
    anotherFunction: { file: 'src/main.rs', src: anotherFunction },
    parameter: { file: 'src/main.rs', src: parameter },
    twoParams: { file: 'src/main.rs', src: twoParams },
    letStatement: { file: 'src/main.rs', src: letStatement },
    blockExpression: { file: 'src/main.rs', src: blockExpression },
    five: { file: 'src/main.rs', src: five },
    plusOne: { file: 'src/main.rs', src: plusOne },
    plusOneSemicolon: { file: 'src/main.rs', src: plusOneSemicolon },
    doubleStart: { file: 'src/main.rs', src: doubleStart },
    doubleSolution: { file: 'src/main.rs', src: doubleSolution },
    paramType: { file: 'src/main.rs', src: paramType },
    argCount: { file: 'src/main.rs', src: argCount },
    argType: { file: 'src/main.rs', src: argType },
    typo: { file: 'src/main.rs', src: typo },
    camel: { file: 'src/main.rs', src: camel },
    quizAdd: { file: 'src/main.rs', src: quizAdd },
    exGreetStart: { file: 'src/main.rs', src: exGreetStart },
    exGreetSolution: { file: 'src/main.rs', src: exGreetSolution },
    exAreaStart: { file: 'src/main.rs', src: exAreaStart },
    exAreaSolution: { file: 'src/main.rs', src: exAreaSolution },
    exFahrenheitStart: { file: 'src/main.rs', src: exFahrenheitStart },
    exFahrenheitSolution: { file: 'src/main.rs', src: exFahrenheitSolution },
    exNameStart: { file: 'src/main.rs', src: exNameStart },
    exNameSolution: { file: 'src/main.rs', src: exNameSolution },
  },
  steps: [
    {
      title: 'Hàm ở khắp nơi',
      kind: 'concept',
      body: [
        'Bạn đã gặp hàm quan trọng nhất: `main`, nơi chương trình bắt đầu. Từ khoá `fn` dùng để khai báo hàm mới.',
        'Tên hàm và tên biến trong Rust viết kiểu **snake case**: chữ thường, nối từ bằng gạch dưới, như `another_function`. Làm theo với `cargo new functions`.',
      ],
      code: { snippet: 'anotherFunction', lines: [1, 7] },
      scene: anotherStep([MAIN], 0),
    },
    {
      title: 'main chạy trước',
      kind: 'step',
      body: [
        'Bên phải là **ngăn xếp lời gọi**: mỗi hàm đang chạy là một khung. Lúc đầu chỉ có `main`.',
        'Các dòng trong `main` chạy lần lượt từ trên xuống: dòng đầu in `Hello, world!`.',
      ],
      code: { snippet: 'anotherFunction', lines: [2] },
      scene: anotherStep([MAIN], 1),
    },
    {
      title: 'Gọi hàm: tên và cặp ngoặc',
      kind: 'step',
      body: [
        'Gọi hàm bằng tên của nó và cặp ngoặc tròn: `another_function();`. Một khung mới chồng lên trên `main`, thân hàm bắt đầu chạy.',
        'Thân hàm nằm giữa cặp ngoặc nhọn `{ }`. Nó in `Một hàm khác.`',
      ],
      code: { snippet: 'anotherFunction', lines: [4, 8] },
      scene: anotherStep([MAIN, ANOTHER], 2, { kind: 'call', label: 'another_function()' }),
    },
    {
      title: 'Xong thì quay về',
      kind: 'result',
      body: [
        'Chạy hết thân hàm thì khung của nó biến mất, `main` chạy tiếp từ chỗ đã gọi.',
        '`another_function` định nghĩa **sau** `main` mà vẫn gọi được: Rust không quan tâm hàm viết trước hay sau, chỉ cần nó nằm ở chỗ nơi gọi nhìn thấy.',
      ],
      code: { snippet: 'anotherFunction', lines: [5] },
      scene: anotherStep([MAIN, { ...ANOTHER, done: true }], 2),
    },
    {
      title: 'Tham số',
      kind: 'step',
      body: [
        'Hàm có thể có **tham số** (*parameter*): biến đặc biệt nằm trong chữ ký của hàm, `x: i32`. Giá trị cụ thể truyền vào lúc gọi là **argument**: ở đây là `5`.',
        'Khung mới có sẵn biến `x = 5`. `println!` đặt `5` vào chỗ `{x}`.',
      ],
      code: { snippet: 'parameter', lines: [2, 5, 6] },
      scene: {
        type: 'calls',
        frames: [MAIN, { fn: 'another_function(x: i32)', vars: [xVar('5', { changed: true })] }],
        flow: { kind: 'call', label: '5 → x' },
        output: 'parameter',
      },
    },
    {
      title: 'Tham số phải ghi kiểu',
      kind: 'concept',
      body: [
        'Trong chữ ký hàm, tham số nào cũng **phải** ghi kiểu. Rust cố ý thiết kế vậy: biết kiểu ở chữ ký thì gần như không phải ghi kiểu ở chỗ nào khác.',
        'Biết hàm cần kiểu gì, Rust cũng báo lỗi dễ hiểu hơn khi bạn truyền sai.',
      ],
      note: { kind: 'notice', text: 'Thiếu kiểu tham số là lỗi biên dịch: xem phần Bẫy lỗi.' },
      code: { snippet: 'parameter', lines: [5] },
      scene: {
        type: 'calls',
        frames: [MAIN, { fn: 'another_function(x: i32)', vars: [xVar('5')] }],
        flow: { kind: 'call', label: '5 → x' },
        output: 'parameter',
      },
    },
    {
      title: 'Nhiều tham số',
      kind: 'step',
      body: [
        'Nhiều tham số thì cách nhau dấu phẩy: `value: i32, unit_label: char`. Argument truyền vào theo đúng thứ tự: `5` vào `value`, `\'h\'` vào `unit_label`.',
        'Chương trình in `Số đo là: 5h`.',
      ],
      code: { snippet: 'twoParams', lines: [2, 5, 6] },
      scene: {
        type: 'calls',
        frames: [
          MAIN,
          {
            fn: 'print_labeled_measurement(value: i32, unit_label: char)',
            vars: [
              { name: 'value', type: 'i32', value: '5', changed: true },
              { name: 'unit_label', type: 'char', value: "'h'", changed: true },
            ],
          },
        ],
        flow: { kind: 'call', label: "5, 'h'" },
        output: 'twoParams',
      },
    },
    {
      title: 'Statement và expression',
      kind: 'concept',
      body: [
        'Thân hàm là một chuỗi **statement**, có thể kết thúc bằng một **expression**. Rust là ngôn ngữ dựa trên expression, nên phân biệt hai thứ này rất quan trọng.',
        'Statement là lệnh **làm một việc**, không cho ra giá trị. Expression **tính ra một giá trị**. `let y = 6;` là statement; `6` bên trong nó là expression.',
      ],
      scene: {
        type: 'expr',
        code: 'let y = 6;',
        marks: [
          { text: 'let y = 6;', kind: 'stmt', note: 'Tạo biến bằng `let` là statement. Định nghĩa hàm cũng là statement.' },
          { text: '6', kind: 'expr', value: '6' },
        ],
      },
    },
    {
      title: 'let không cho ra giá trị',
      kind: 'read-error',
      body: [
        'Statement không cho ra giá trị, nên không gán `let` cho biến khác được. Rust báo *expected expression, found `let` statement*: chỗ đó cần một expression.',
        'Khác C hay Ruby, nơi phép gán trả về giá trị nên viết được `x = y = 6`. Trong Rust thì không. Cảnh báo phía dưới về dấu ngoặc thừa chỉ là phụ.',
      ],
      code: { snippet: 'letStatement', lines: [2] },
      scene: { type: 'error', snippet: 'letStatement', focus: ['title', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Expression ở khắp nơi',
      kind: 'concept',
      body: [
        'Phần lớn code Rust là expression: phép tính `5 + 6` ra `11`; gọi hàm, gọi macro đều là expression.',
        'Một **block** mới tạo bằng cặp ngoặc nhọn cũng là expression: nó cho ra giá trị của dòng cuối.',
      ],
      scene: {
        type: 'expr',
        code: '5 + 6\nplus_one(5)\nprintln!("Chào")\n{ let x = 3; x + 1 }',
        marks: [
          { text: '5 + 6', kind: 'expr', value: '11' },
          { text: 'plus_one(5)', kind: 'expr', value: '6', note: 'Gọi hàm: giá trị là thứ hàm trả về.' },
          { text: 'println!("Chào")', kind: 'expr', value: '()', note: 'Gọi macro. `println!` không trả gì nên giá trị là unit `()` (Bài 8).' },
          { text: '{ let x = 3; x + 1 }', kind: 'expr', value: '4', note: 'Block: giá trị của dòng cuối.' },
        ],
      },
    },
    {
      title: 'Block là expression',
      kind: 'step',
      body: [
        'Block `{ let x = 3; x + 1 }` cho ra `4`, và `4` được gắn vào `y` như một phần của statement `let`.',
        'Hết block thì `x` hết scope (Bài 6). Chương trình in `Giá trị của y là: 4`.',
      ],
      code: { snippet: 'blockExpression', lines: [2, 3, 4, 5] },
      scene: {
        type: 'io',
        output: 'blockExpression',
        vars: [
          { name: 'x', type: 'i32', value: '3', depth: 1, gone: true },
          { name: 'y', type: 'i32', value: '4', changed: true },
        ],
      },
    },
    {
      title: 'Dòng cuối không có dấu chấm phẩy',
      kind: 'careful',
      body: [
        'Để ý `x + 1` **không có** dấu `;` ở cuối, khác hầu hết các dòng từ trước tới giờ. Expression không kết thúc bằng `;`.',
        'Thêm `;` vào sau một expression là biến nó thành statement: nó không cho ra giá trị nữa. Nhớ điều này cho phần tiếp theo.',
      ],
      code: { snippet: 'blockExpression', lines: [4] },
      scene: {
        type: 'expr',
        code: 'let y = {\n    let x = 3;\n    x + 1\n};',
        marks: [
          { text: 'x + 1', kind: 'expr', value: '4', note: 'Dòng cuối, không có `;`: giá trị của cả block.' },
          { text: 'x + 1;', kind: 'stmt', note: 'Thêm `;` thì thành statement: block không còn giá trị nào (thành `()`).' },
        ],
      },
    },
    {
      title: 'Hàm trả về giá trị',
      kind: 'step',
      body: [
        'Hàm có thể trả giá trị về cho nơi gọi. Không đặt tên cho giá trị trả về, nhưng phải ghi **kiểu** của nó sau mũi tên: `-> i32`.',
        'Giá trị trả về chính là **expression cuối cùng** trong thân hàm. Có thể trả về sớm bằng từ khoá `return`, nhưng phần lớn hàm trả về expression cuối.',
      ],
      code: { snippet: 'five', lines: [1, 2, 3, 6] },
      scene: {
        type: 'calls',
        frames: [{ fn: 'main()', vars: [{ name: 'x', type: 'i32', value: null }] }, { fn: 'five() -> i32' }],
        flow: { kind: 'call', label: 'five()' },
        output: 'five',
        upto: 0,
      },
    },
    {
      title: 'five() trả về 5',
      kind: 'result',
      body: [
        'Thân `five` chỉ có số `5`, không `;`: hoàn toàn hợp lệ. `5` rơi về `main` và gắn vào `x`, nên `let x = five();` giống hệt `let x = 5;`.',
        'Chương trình in `Giá trị của x là: 5`.',
      ],
      code: { snippet: 'five', lines: [2, 6] },
      scene: {
        type: 'calls',
        frames: [{ fn: 'main()', vars: [{ name: 'x', type: 'i32', value: '5', changed: true }] }, { fn: 'five() -> i32', done: true }],
        flow: { kind: 'return', label: '5' },
        output: 'five',
      },
    },
    {
      title: 'Tham số và giá trị trả về',
      kind: 'step',
      body: [
        '`plus_one` nhận một `i32` và trả về một `i32`. Gọi `plus_one(5)`: khung mới có `x = 5`.',
        'Để ý `x` này là biến **riêng** của `plus_one`, khác với `x` của `main`: mỗi khung có biến của nó.',
      ],
      code: { snippet: 'plusOne', lines: [2, 7] },
      scene: {
        type: 'calls',
        frames: [{ fn: 'main()', vars: [xVar('', { value: null })] }, { fn: PLUS_ONE, vars: [xVar('5', { changed: true })] }],
        flow: { kind: 'call', label: '5 → x' },
        output: 'plusOne',
        upto: 0,
      },
    },
    {
      title: 'Trả về 6',
      kind: 'result',
      body: [
        '`x + 1` là expression cuối, không `;`, nên `plus_one` trả về `6`. Giá trị đó gắn vào `x` của `main`.',
        'Chương trình in `Giá trị của x là: 6`.',
      ],
      code: { snippet: 'plusOne', lines: [8, 2] },
      scene: {
        type: 'calls',
        frames: [{ fn: 'main()', vars: [xVar('6', { changed: true })] }, { fn: PLUS_ONE, vars: [xVar('5')], done: true }],
        flow: { kind: 'return', label: '6' },
        output: 'plusOne',
      },
    },
    {
      title: 'Lỡ thêm dấu chấm phẩy',
      kind: 'error',
      body: [
        'Thêm `;` vào sau `x + 1` thì sao? Dòng đó thành statement, thân hàm không còn expression cuối nào.',
        '`cargo run`: Rust từ chối biên dịch.',
      ],
      code: { snippet: 'plusOneSemicolon', lines: [8] },
      scene: { type: 'error', snippet: 'plusOneSemicolon', focus: ['title'], cmd: 'cargo run' },
    },
    {
      title: 'Đọc lỗi: expected i32, found ()',
      kind: 'read-error',
      body: [
        '*mismatched types*: chữ ký hứa trả về `i32`, nhưng thân hàm chẳng có expression cuối nào, nên ngầm trả về `()`, kiểu unit ở Bài 8.',
        '`help` chỉ thẳng vào dấu `;` thừa: *remove this semicolon to return this value*.',
      ],
      code: { snippet: 'plusOneSemicolon', lines: [7, 8] },
      scene: { type: 'error', snippet: 'plusOneSemicolon', focus: ['title', 'code', 'caret', 'help'], cmd: 'cargo run' },
    },
    {
      title: 'Thử thách: nhân đôi',
      kind: 'challenge',
      body: ['Hàm `double` tính đúng `x * 2`, nhưng chữ ký còn thiếu một thứ nên `main` không nhận được kết quả.'],
      code: { snippet: 'doubleStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa chữ ký hàm để in đúng dòng bên dưới.',
        starter: 'doubleStart',
        solution: 'doubleSolution',
        hints: [
          'Đọc lỗi `E0308`: hàm không ghi kiểu trả về thì ngầm trả về `()`, nhưng thân hàm lại cho ra `i32`.',
          '`help` gợi ý: *try adding a return type*.',
          'Dòng 6 thành `fn double(x: i32) -> i32 {`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Viết và gọi hàm:'],
      facts: [
        ['fn ten_ham() { … }', 'Khai báo hàm, tên snake case'],
        ['fn f(x: i32, c: char)', 'Tham số luôn ghi kiểu'],
        ['f(5, \'h\')', 'Gọi hàm, argument theo thứ tự'],
        ['let y = 6;', 'Statement: không cho ra giá trị'],
        ['x + 1', 'Expression: cho ra giá trị, không có ;'],
        ['fn f() -> i32 { 5 }', 'Trả về expression cuối'],
      ],
      note: { kind: 'tip', text: 'Bài sau: comment, ghi chú trong code.' },
      code: { snippet: 'plusOne' },
      scene: {
        type: 'calls',
        frames: [{ fn: 'main()', vars: [xVar('6')] }],
        output: 'plusOne',
      },
    },
  ],
  pitfalls: [
    {
      title: 'Tham số thiếu kiểu',
      kind: 'pitfall',
      body: [
        '`fn greet(name)` thiếu kiểu: Rust báo *expected one of `:`, `@`, or `|`*, tức là sau tên tham số cần dấu `:` và kiểu.',
        '`help` đầu tiên là cái cần: *give it a type*. Sửa: `fn greet(name: &str)`.',
      ],
      code: { snippet: 'paramType', lines: [5] },
      scene: { type: 'error', snippet: 'paramType', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Truyền thừa argument',
      kind: 'pitfall',
      body: [
        '`plus_one` có một tham số mà gọi với hai argument: lỗi `E0061`, *this function takes 1 argument but 2 arguments were supplied*.',
        'Note chỉ tới chỗ định nghĩa hàm để so; `help` gợi ý bỏ argument thừa.',
      ],
      code: { snippet: 'argCount', lines: [2, 6] },
      scene: { type: 'error', snippet: 'argCount', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Argument sai kiểu',
      kind: 'pitfall',
      body: [
        'Tham số là `i32` mà truyền `2.5`: lỗi `E0308`, *expected `i32`, found floating-point number*.',
        'Nhờ chữ ký có kiểu, Rust chỉ được đúng argument nào sai và vì sao.',
      ],
      code: { snippet: 'argType', lines: [2] },
      scene: { type: 'error', snippet: 'argType', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Gõ sai tên hàm',
      kind: 'pitfall',
      body: [
        '`another_funtion` thiếu chữ `c`: lỗi `E0425`, *cannot find function*. Rust còn tìm ra hàm có tên gần giống.',
        '`help` chỉ luôn chữ cần thêm.',
      ],
      code: { snippet: 'typo', lines: [2] },
      scene: { type: 'error', snippet: 'typo', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Đặt tên hàm kiểu camelCase',
      kind: 'pitfall',
      body: [
        'Quen tay từ ngôn ngữ khác, viết `anotherFunction`. Chương trình vẫn chạy, nhưng Rust **cảnh báo**: tên hàm nên viết snake case.',
        'Cảnh báo gợi ý luôn tên đúng: `another_function`.',
      ],
      code: { snippet: 'camel', lines: [5] },
      scene: { type: 'error', snippet: 'camel', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizAdd' },
      options: [
        { text: '`10`', correct: true, why: '`add(2, 3)` trả về `5`; block cho ra `base * 2` là `10`.' },
        { text: '`5`', why: 'Đó mới là `base`. Dòng cuối của block nhân đôi nó.' },
        { text: '`()`', why: 'Dòng cuối `base * 2` không có `;`, nên block cho ra `10`.' },
        { text: 'Không biên dịch được vì block không gán cho biến được', why: 'Block là expression nên gán cho biến được.' },
      ],
    },
    {
      question: 'Cái nào là **statement**?',
      options: [
        { text: '`let y = 6;`', correct: true, why: 'Tạo biến bằng `let` là statement: nó không cho ra giá trị.' },
        { text: '`5 + 6`', why: 'Phép tính là expression, cho ra `11`.' },
        { text: '`plus_one(5)`', why: 'Gọi hàm là expression, cho ra giá trị hàm trả về.' },
        { text: '`{ 3 }`', why: 'Block là expression, cho ra `3`.' },
      ],
    },
    {
      question: '`fn seven() -> i32 { 7; }` bị lỗi vì sao?',
      options: [
        { text: 'Có `;` nên thân hàm không có expression cuối, hàm trả về `()` thay vì `i32`', correct: true, why: 'Bỏ `;` đi là xong: `{ 7 }`.' },
        { text: 'Hàm không có tham số thì không trả về được', why: '`five()` ở bài này không có tham số mà vẫn trả về `5`.' },
        { text: 'Phải viết `return 7;`', why: '`return` dùng được, nhưng cách thường gặp là để expression cuối, không `;`.' },
        { text: 'Tên hàm phải viết hoa', why: 'Tên hàm viết snake case, chữ thường.' },
      ],
    },
    {
      question: 'Điều nào **đúng** về hàm trong Rust?',
      options: [
        { text: 'Tham số nào cũng phải ghi kiểu', correct: true, why: 'Rust cố ý bắt ghi kiểu ở chữ ký hàm.' },
        { text: 'Rust tự suy ra kiểu của tham số', why: 'Không: thiếu kiểu tham số là lỗi biên dịch.' },
        { text: 'Hàm phải định nghĩa trước `main`', why: 'Viết trước hay sau đều được, chỉ cần nơi gọi nhìn thấy.' },
        { text: 'Tên hàm nên viết camelCase', why: 'Quy ước của Rust là snake case: `another_function`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Gọi hàm chào',
      kind: 'exercise',
      body: ['Hàm `greet` đã viết sẵn nhưng chưa ai gọi nó (Rust còn cảnh báo *function `greet` is never used*).'],
      code: { snippet: 'exGreetStart' },
      scene: {
        type: 'challenge',
        goal: 'Gọi `greet` để in đúng hai dòng bên dưới.',
        starter: 'exGreetStart',
        solution: 'exGreetSolution',
        hints: [
          'Gọi hàm bằng tên và cặp ngoặc.',
          'Lời gọi đặt trong `main`, sau dòng in `Bắt đầu`.',
          'Thêm `greet();` vào dòng 3.',
        ],
      },
    },
    {
      title: 'Diện tích hình chữ nhật',
      kind: 'exercise',
      body: ['Hình chữ nhật rộng `5`, cao `3`. Lời gọi hàm đang thiếu một argument.'],
      code: { snippet: 'exAreaStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa lời gọi để in đúng diện tích bên dưới.',
        starter: 'exAreaStart',
        solution: 'exAreaSolution',
        hints: [
          'Đọc lỗi `E0061`: hàm cần 2 argument, mới truyền 1.',
          'Argument thứ hai là chiều cao, `3`.',
          'Dòng 2 thành `let area = rectangle_area(5, 3);`.',
        ],
      },
    },
    {
      title: 'Đổi độ C sang độ F',
      kind: 'exercise',
      body: ['Công thức đúng rồi, nhưng hàm không trả về được kết quả.'],
      code: { snippet: 'exFahrenheitStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa hàm để in đúng dòng bên dưới.',
        starter: 'exFahrenheitStart',
        solution: 'exFahrenheitSolution',
        hints: [
          'Đọc lỗi: hàm hứa trả về `f64` nhưng thực ra trả về `()`.',
          'Dòng cuối của thân hàm phải là expression.',
          'Bỏ dấu `;` ở cuối dòng 7.',
        ],
      },
    },
    {
      title: 'Truyền tên vào hàm',
      kind: 'exercise',
      body: ['`greet` không nhìn thấy biến `name` của `main`: mỗi hàm chỉ thấy biến của nó. Truyền tên vào qua tham số.'],
      code: { snippet: 'exNameStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exNameStart',
        solution: 'exNameSolution',
        hints: [
          'Đọc lỗi `E0425`: trong `greet` không có biến nào tên `name`.',
          'Thêm tham số `name: &str` cho `greet`, rồi truyền `name` lúc gọi.',
          'Dòng 3 thành `greet(name);`, dòng 6 thành `fn greet(name: &str) {`.',
        ],
      },
    },
  ],
};

export default lesson;
