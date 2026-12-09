import type { IoLine, IoVar, LessonDef, Scene } from '../types';
import loopForever from './loop-forever.rs?raw';
import loopBreakValue from './loop-break-value.rs?raw';
import loopLabels from './loop-labels.rs?raw';
import whileCountdown from './while-countdown.rs?raw';
import whileIndex from './while-index.rs?raw';
import whileIndexPanic from './while-index-panic.rs?raw';
import forArray from './for-array.rs?raw';
import forRangeRev from './for-range-rev.rs?raw';
import continueSkip from './continue-skip.rs?raw';
import countdownStart from './challenge-countdown-start.rs?raw';
import countdownSolution from './challenge-countdown-solution.rs?raw';
import noMut from './pitfall-no-mut.rs?raw';
import whileBreakValue from './pitfall-while-break-value.rs?raw';
import missingSemicolon from './pitfall-missing-semicolon.rs?raw';
import labelQuote from './pitfall-label-quote.rs?raw';
import quizContinue from './quiz-continue.rs?raw';
import exSumStart from './ex-sum-start.rs?raw';
import exSumSolution from './ex-sum-solution.rs?raw';
import exPowerStart from './ex-power-start.rs?raw';
import exPowerSolution from './ex-power-solution.rs?raw';
import exFibStart from './ex-fib-start.rs?raw';
import exFibSolution from './ex-fib-solution.rs?raw';

// Terminal của vòng lặp vô hạn là output thật khi chạy loop-forever.rs trên máy (cargo run, rồi Ctrl-C),
// chỉ giữ 4 dòng đầu. Mọi chương trình khác chạy được trên Rust Playground: terminal là stdout thật
// của snippet, lỗi là stderr thật.

const AGAIN: IoLine[] = Array.from({ length: 4 }, () => ({ text: 'lại nữa!' }));

const counter = (value: string, changed = true): IoVar => ({ name: 'counter', type: 'i32', mut: true, value, ...(changed ? { changed } : {}) });

/** Từng bước chạy loop-labels.rs */
const labelStep = (s: {
  outer: number;
  inner: number;
  count: string;
  remaining: string;
  check: { text: string; value: boolean };
  event: Extract<Scene, { type: 'loop' }>['event'];
  upto?: number;
}): Scene => ({
  type: 'loop',
  head: 'loop',
  outer: { head: "'counting_up: loop", round: s.outer },
  round: s.inner,
  check: s.check,
  event: s.event,
  vars: [
    { name: 'count', type: 'i32', mut: true, value: s.count },
    { name: 'remaining', type: 'i32', mut: true, value: s.remaining, depth: 1 },
  ],
  output: 'loopLabels',
  upto: s.upto,
});

/** Từng bước chạy while-countdown.rs */
const countdownStep = (round: number, number: string, value: boolean, upto?: number): Scene => ({
  type: 'loop',
  head: 'while number != 0',
  round,
  check: { text: `number != 0  (number = ${number})`, value },
  event: value ? undefined : { kind: 'exit', label: 'điều kiện false: thoát vòng lặp' },
  vars: [{ name: 'number', type: 'i32', mut: true, value: number, changed: true }],
  output: 'whileCountdown',
  upto,
});

const ARRAY_A = ['10', '20', '30', '40', '50'];
const A_VAR: IoVar = { name: 'a', type: '[i32; 5]', value: '[10, 20, 30, 40, 50]' };

/** Từng bước chạy continue-skip.rs */
const skipStep = (round: number, check: boolean | undefined, event: Extract<Scene, { type: 'loop' }>['event'], upto?: number): Scene => ({
  type: 'loop',
  head: 'for number in 1..6',
  round,
  items: ['1', '2', '3', '4', '5'],
  check: check === undefined ? undefined : { text: 'number == 3', value: check },
  event,
  vars: round <= 5 ? [{ name: 'number', type: 'i32', value: String(round), depth: 1, changed: true }] : [],
  output: 'continueSkip',
  upto,
});

const lesson: LessonDef = {
  slug: '12-loops',
  number: 12,
  title: 'Vòng lặp: loop, while, for',
  book: 'ch03-05-control-flow',
  snippets: {
    loopForever: { file: 'src/main.rs', src: loopForever },
    loopBreakValue: { file: 'src/main.rs', src: loopBreakValue },
    loopLabels: { file: 'src/main.rs', src: loopLabels },
    whileCountdown: { file: 'src/main.rs', src: whileCountdown },
    whileIndex: { file: 'src/main.rs', src: whileIndex },
    whileIndexPanic: { file: 'src/main.rs', src: whileIndexPanic },
    forArray: { file: 'src/main.rs', src: forArray },
    forRangeRev: { file: 'src/main.rs', src: forRangeRev },
    continueSkip: { file: 'src/main.rs', src: continueSkip },
    countdownStart: { file: 'src/main.rs', src: countdownStart },
    countdownSolution: { file: 'src/main.rs', src: countdownSolution },
    noMut: { file: 'src/main.rs', src: noMut },
    whileBreakValue: { file: 'src/main.rs', src: whileBreakValue },
    missingSemicolon: { file: 'src/main.rs', src: missingSemicolon },
    labelQuote: { file: 'src/main.rs', src: labelQuote },
    quizContinue: { file: 'src/main.rs', src: quizContinue },
    exSumStart: { file: 'src/main.rs', src: exSumStart },
    exSumSolution: { file: 'src/main.rs', src: exSumSolution },
    exPowerStart: { file: 'src/main.rs', src: exPowerStart },
    exPowerSolution: { file: 'src/main.rs', src: exPowerSolution },
    exFibStart: { file: 'src/main.rs', src: exFibStart },
    exFibSolution: { file: 'src/main.rs', src: exFibSolution },
  },
  steps: [
    {
      title: 'Lặp lại code',
      kind: 'concept',
      body: [
        'Nhiều khi cần chạy một khối code nhiều lần. Vòng lặp chạy hết thân của nó rồi **quay ngay lại đầu**.',
        'Rust có ba loại vòng lặp: `loop`, `while` và `for`. Thử từng loại với `cargo new loops`.',
      ],
      code: { snippet: 'loopForever', lines: [2, 3, 4] },
      scene: { type: 'loop', head: 'loop', round: 0 },
    },
    {
      title: 'loop: chạy mãi',
      kind: 'step',
      body: [
        '`loop` bảo Rust chạy khối code **đi chạy lại mãi mãi**, cho tới khi bạn bảo nó dừng.',
        '`cargo run`: `lại nữa!` được in liên tục, không ngừng.',
      ],
      code: { snippet: 'loopForever', lines: [2, 3, 4] },
      scene: { type: 'loop', head: 'loop', round: 4, event: { kind: 'again', label: 'quay lại đầu vòng' }, term: AGAIN },
    },
    {
      title: 'Ctrl-C để dừng',
      kind: 'step',
      body: [
        'Chương trình kẹt trong vòng lặp vô tận thì bấm **ctrl-C** trong terminal để ngắt nó. `^C` là chỗ bạn bấm.',
        'Sau `^C` có thể còn thấy thêm một dòng `lại nữa!` hoặc không, tuỳ lúc đó vòng lặp đang chạy tới đâu.',
      ],
      code: { snippet: 'loopForever', lines: [2, 3, 4] },
      scene: {
        type: 'loop',
        head: 'loop',
        round: 4,
        event: { kind: 'exit', label: 'ctrl-C: chương trình bị ngắt' },
        term: [...AGAIN, { text: '^C', key: true }],
      },
    },
    {
      title: 'break: dừng bằng code',
      kind: 'concept',
      body: [
        'Từ khoá **`break`** đặt trong vòng lặp để dừng nó bằng code, như trò chơi đoán số (Bài 5) thoát khi đoán đúng. Ở đó còn có **`continue`**: bỏ phần còn lại của vòng này, sang vòng sau.',
        'Ví dụ này mỗi vòng tăng `counter` thêm `1` rồi hỏi `counter == 10` chưa. Vòng 1: chưa, quay lại đầu.',
      ],
      code: { snippet: 'loopBreakValue', lines: [2, 4, 5, 7] },
      scene: {
        type: 'loop',
        head: 'loop',
        round: 1,
        check: { text: 'counter == 10', value: false },
        event: { kind: 'again', label: 'quay lại đầu vòng' },
        vars: [counter('1'), { name: 'result', type: 'i32', value: null }],
      },
    },
    {
      title: 'Trả giá trị ra khỏi loop',
      kind: 'step',
      body: [
        'Một công dụng của `loop` là thử lại một việc có thể thất bại, rồi đưa kết quả ra ngoài. Viết giá trị ngay sau `break`: nó thành giá trị của cả vòng lặp.',
        'Vòng 10: `counter == 10` đúng, `break counter * 2` dừng vòng lặp và trả `20` ra, gắn vào `result`.',
      ],
      code: { snippet: 'loopBreakValue', lines: [4, 7, 8] },
      scene: {
        type: 'loop',
        head: 'loop',
        round: 10,
        check: { text: 'counter == 10', value: true },
        event: { kind: 'break', label: 'break counter * 2  →  20' },
        vars: [counter('10'), { name: 'result', type: 'i32', value: '20', changed: true }],
      },
    },
    {
      title: 'Kết quả là 20',
      kind: 'result',
      body: [
        'Dấu `;` sau `}` của vòng lặp kết thúc statement `let`. Chương trình in `Kết quả là 20`.',
        'Cũng có thể `return` ngay trong vòng lặp. Khác nhau: `break` chỉ thoát **vòng lặp**, `return` luôn thoát cả **hàm**.',
      ],
      code: { snippet: 'loopBreakValue', lines: [10, 12] },
      scene: {
        type: 'loop',
        head: 'loop',
        round: 10,
        event: { kind: 'break', label: 'break counter * 2  →  20' },
        vars: [counter('10', false), { name: 'result', type: 'i32', value: '20' }],
        output: 'loopBreakValue',
      },
    },
    {
      title: 'Vòng lặp lồng nhau',
      kind: 'concept',
      body: [
        'Vòng lặp trong vòng lặp: `break` và `continue` tác động lên vòng **trong cùng** chỗ nó đứng. Muốn nhắm vòng khác thì đặt **nhãn** (*loop label*) cho vòng đó; nhãn bắt đầu bằng một dấu nháy đơn: `\'counting_up`.',
        'Vòng trong đếm ngược `remaining` từ `10`. Tới `9` thì gặp `break` không nhãn: chỉ thoát vòng trong, vòng ngoài chạy tiếp.',
      ],
      code: { snippet: 'loopLabels', lines: [3, 7, 9, 10] },
      scene: labelStep({
        outer: 1,
        inner: 2,
        count: '0',
        remaining: '9',
        check: { text: 'remaining == 9', value: true },
        event: { kind: 'break', label: 'break: chỉ thoát vòng trong' },
        upto: 3,
      }),
    },
    {
      title: "break 'counting_up",
      kind: 'step',
      body: [
        'Vòng ngoài đếm `count` từ `0`. Tới `count = 2`, ngay vòng trong đầu tiên đã gặp `break \'counting_up;`: thoát luôn **vòng ngoài** có nhãn đó.',
        'Chương trình in xong `End count = 2`.',
      ],
      code: { snippet: 'loopLabels', lines: [12, 13, 20] },
      scene: labelStep({
        outer: 3,
        inner: 1,
        count: '2',
        remaining: '10',
        check: { text: 'count == 2', value: true },
        event: { kind: 'break', label: "break 'counting_up: thoát vòng ngoài" },
      }),
    },
    {
      title: 'while: lặp khi điều kiện còn đúng',
      kind: 'concept',
      body: [
        'Rất hay gặp: điều kiện còn đúng thì lặp, hết đúng thì `break`. Viết bằng `loop`, `if`, `else`, `break` được, nhưng Rust có sẵn cách gọn hơn: **`while`**.',
        'Trước mỗi vòng, `while` xét điều kiện. `3 != 0` đúng: chạy thân, in `3!`, rồi giảm `number`.',
      ],
      code: { snippet: 'whileCountdown', lines: [4, 5, 7] },
      scene: countdownStep(1, '3', true, 1),
    },
    {
      title: 'Lặp tiếp',
      kind: 'step',
      body: [
        'Mỗi vòng điều kiện được xét lại. Vòng 2 in `2!`, vòng 3 in `1!`.',
        'Không cần `if` hay `break` lồng bên trong: code ít tầng hơn và dễ đọc hơn.',
      ],
      code: { snippet: 'whileCountdown', lines: [4, 5, 7] },
      scene: countdownStep(3, '1', true, 3),
    },
    {
      title: 'Điều kiện false: thoát',
      kind: 'result',
      body: [
        '`number` giờ là `0`, điều kiện `0 != 0` ra `false`: vòng lặp dừng, chương trình chạy tiếp phía sau.',
        'Nó in `CẤT CÁNH!!!`.',
      ],
      code: { snippet: 'whileCountdown', lines: [4, 10] },
      scene: countdownStep(4, '0', false),
    },
    {
      title: 'Duyệt mảng bằng while',
      kind: 'step',
      body: [
        'Dùng `while` để đi qua từng phần tử của mảng `a`: đếm `index` từ `0`, lặp tới khi `index < 5` không còn đúng.',
        'Cả năm giá trị được in. `index` có lúc lên tới `5`, nhưng vòng lặp dừng trước khi lấy phần tử thứ sáu.',
      ],
      code: { snippet: 'whileIndex', lines: [3, 5, 6, 8] },
      scene: {
        type: 'loop',
        head: 'while index < 5',
        round: 6,
        items: ARRAY_A,
        check: { text: 'index < 5  (index = 5)', value: false },
        event: { kind: 'exit', label: 'điều kiện false: thoát vòng lặp' },
        vars: [A_VAR, { name: 'index', type: 'usize', mut: true, value: '5', changed: true }],
        output: 'whileIndex',
      },
    },
    {
      title: 'Cách này dễ sai',
      kind: 'careful',
      body: [
        'Đổi mảng còn **4** phần tử mà quên sửa điều kiện `index < 5`: vòng thứ năm lấy `a[4]`, không tồn tại. Chương trình **panic** (Bài 8).',
        'Nó còn chậm: mỗi vòng, compiler phải thêm code kiểm tra index có nằm trong mảng không.',
      ],
      code: { snippet: 'whileIndexPanic', lines: [2, 5, 6] },
      scene: {
        type: 'loop',
        head: 'while index < 5',
        round: 5,
        items: ['10', '20', '30', '40'],
        check: { text: 'index < 5  (index = 4)', value: true },
        vars: [
          { name: 'a', type: '[i32; 4]', value: '[10, 20, 30, 40]' },
          { name: 'index', type: 'usize', mut: true, value: '4', changed: true },
        ],
        output: 'whileIndexPanic',
        panic: true,
      },
    },
    {
      title: 'for: với từng phần tử',
      kind: 'step',
      body: [
        'Gọn hơn: **`for`** chạy thân một lần cho **mỗi phần tử** của mảng. `for element in a`: mỗi vòng, `element` là phần tử tiếp theo.',
        'Vòng 3: `element` là `30`. Không có index nào phải tự đếm.',
      ],
      code: { snippet: 'forArray', lines: [4, 5] },
      scene: {
        type: 'loop',
        head: 'for element in a',
        round: 3,
        items: ARRAY_A,
        event: { kind: 'again', label: 'sang phần tử tiếp theo' },
        vars: [A_VAR, { name: 'element', type: 'i32', value: '30', depth: 1, changed: true }],
        output: 'forArray',
        upto: 3,
      },
    },
    {
      title: 'for an toàn hơn',
      kind: 'result',
      body: [
        'Hết phần tử thì vòng lặp dừng. Output y hệt bản `while`, nhưng không thể vượt quá cuối mảng hay bỏ sót phần tử nào, và thường còn chạy nhanh hơn.',
        'Đổi số phần tử của mảng cũng không phải sửa chỗ nào khác. An toàn và gọn, nên `for` là vòng lặp dùng nhiều nhất trong Rust.',
      ],
      code: { snippet: 'forArray', lines: [4, 5] },
      scene: {
        type: 'loop',
        head: 'for element in a',
        round: 6,
        items: ARRAY_A,
        event: { kind: 'exit', label: 'hết phần tử: thoát vòng lặp' },
        vars: [A_VAR],
        output: 'forArray',
      },
    },
    {
      title: 'Range và rev',
      kind: 'step',
      body: [
        'Chạy code một số lần nhất định cũng dùng `for`, với một **Range** của thư viện chuẩn: `1..4` sinh lần lượt `1`, `2`, `3`, dừng **trước** `4`.',
        '`.rev()` đảo ngược thứ tự. Bản đếm ngược viết lại bằng `for`: gọn hơn hẳn.',
      ],
      code: { snippet: 'forRangeRev', lines: [2, 3, 5] },
      scene: {
        type: 'loop',
        head: 'for number in (1..4).rev()',
        round: 4,
        items: ['3', '2', '1'],
        event: { kind: 'exit', label: 'hết phần tử: thoát vòng lặp' },
        output: 'forRangeRev',
      },
    },
    {
      title: 'continue: bỏ qua một vòng',
      kind: 'step',
      body: [
        'Quay lại `continue`: nó bỏ **phần còn lại** của vòng hiện tại và nhảy sang vòng sau, vòng lặp không dừng.',
        'Vòng 3: `number == 3` đúng, gặp `continue`, nên `println!` của vòng này không chạy.',
      ],
      code: { snippet: 'continueSkip', lines: [2, 3, 4] },
      scene: skipStep(3, true, { kind: 'continue', label: 'continue: bỏ println, sang vòng sau' }, 2),
    },
    {
      title: 'Thiếu mỗi số 3',
      kind: 'result',
      body: [
        'Các vòng khác điều kiện ra `false`, `println!` chạy bình thường.',
        'Chương trình in `1`, `2`, `4`, `5`: thiếu đúng số `3`.',
      ],
      code: { snippet: 'continueSkip', lines: [6] },
      scene: skipStep(6, undefined, { kind: 'exit', label: 'hết phần tử: thoát vòng lặp' }),
    },
    {
      title: 'Thử thách: đếm ngược từ 5',
      kind: 'challenge',
      body: ['Chương trình đang đếm **xuôi** từ `1` tới `4`. Sửa thành đếm ngược `5!` … `1!` rồi mới cất cánh.'],
      code: { snippet: 'countdownStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa vòng `for` để in đúng các dòng bên dưới.',
        starter: 'countdownStart',
        solution: 'countdownSolution',
        hints: [
          'Range dừng **trước** số cuối: `1..5` chỉ có `1` tới `4`. Muốn có `5` thì số cuối phải là `6`.',
          '`.rev()` đảo ngược Range. Nhớ đặt Range trong ngoặc tròn trước khi gọi `.rev()`.',
          'Dòng 2 thành `for number in (1..6).rev() {`.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Ba loại vòng lặp:'],
      facts: [
        ['loop { … }', 'Lặp mãi, tới khi break'],
        ['break giá_trị;', 'Thoát loop và trả giá trị ra'],
        ['continue;', 'Bỏ phần còn lại, sang vòng sau'],
        ["'nhan: loop { … }", "break 'nhan; thoát vòng có nhãn"],
        ['while dieu_kien { … }', 'Lặp khi điều kiện còn true'],
        ['for x in a { … }', 'Mỗi phần tử một vòng: an toàn, dùng nhiều nhất'],
        ['(1..4).rev()', 'Range 1, 2, 3 rồi đảo ngược'],
      ],
      note: { kind: 'tip', text: 'Bài sau: Kiểm tra 1, ôn lại chương 1 đến 3.' },
      code: { snippet: 'forRangeRev' },
      scene: {
        type: 'loop',
        head: 'for number in (1..4).rev()',
        round: 4,
        items: ['3', '2', '1'],
        event: { kind: 'exit', label: 'hết phần tử: thoát vòng lặp' },
        output: 'forRangeRev',
      },
    },
  ],
  pitfalls: [
    {
      title: 'Biến đếm thiếu mut',
      kind: 'pitfall',
      body: [
        'Biến thay đổi qua từng vòng (`counter += 1`) phải khai báo `mut`. Thiếu thì lỗi `E0384`, *cannot assign twice to immutable variable* (Bài 6).',
        '`help` chỉ luôn chỗ thêm `mut`.',
      ],
      code: { snippet: 'noMut', lines: [2, 6] },
      scene: { type: 'error', snippet: 'noMut', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'break có giá trị trong while',
      kind: 'pitfall',
      body: [
        'Chỉ `loop` mới trả giá trị qua `break` được. Trong `while` thì lỗi `E0571`: *can only break with a value inside `loop`*.',
        '`while` có thể dừng vì điều kiện false mà không qua `break` nào, khi đó lấy đâu ra giá trị? Cần giá trị thì dùng `loop`.',
      ],
      code: { snippet: 'whileBreakValue', lines: [4, 7] },
      scene: { type: 'error', snippet: 'whileBreakValue', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Quên ; sau let … = loop',
      kind: 'pitfall',
      body: [
        '`let result = loop { … }` là một statement `let`, nên sau `}` cuối phải có `;`. Quên nó thì Rust gặp `println` khi đang chờ `;`.',
        '`help` chỉ đúng chỗ: *add `;` here*.',
      ],
      code: { snippet: 'missingSemicolon', lines: [9, 11] },
      scene: { type: 'error', snippet: 'missingSemicolon', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Nhãn thiếu dấu nháy',
      kind: 'pitfall',
      body: [
        'Nhãn vòng lặp phải bắt đầu bằng dấu nháy đơn. Viết `counting_up:` thì lỗi *malformed loop label*, và `break counting_up` bị hiểu là một biến không tồn tại.',
        'Cả hai `help` đều gợi ý thêm `\'`: `\'counting_up`.',
      ],
      code: { snippet: 'labelQuote', lines: [2, 4] },
      scene: { type: 'error', snippet: 'labelQuote', focus: ['title', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizContinue' },
      options: [
        { text: '`1` rồi `3`', correct: true, why: 'Khi `i` là `2`, `continue` bỏ qua `println!` của vòng đó.' },
        { text: '`1`', why: '`continue` không dừng vòng lặp, chỉ bỏ qua phần còn lại của vòng hiện tại.' },
        { text: '`1`, `2`, `3`', why: 'Vòng `i == 2` gặp `continue` trước khi tới `println!`.' },
        { text: '`1`, `3`, `4`', why: '`1..4` dừng trước `4`: chỉ có `1`, `2`, `3`.' },
      ],
    },
    {
      question: 'Loại vòng lặp nào trả giá trị ra qua `break` được?',
      options: [
        { text: '`loop`', correct: true, why: '`let result = loop { … break gia_tri; };`' },
        { text: '`while`', why: 'Trong `while`, `break` có giá trị là lỗi `E0571`.' },
        { text: '`for`', why: '`for` cũng không: chỉ `loop` mới được.' },
        { text: 'Cả ba', why: 'Chỉ `loop`, vì nó chỉ dừng được qua `break`.' },
      ],
    },
    {
      question: 'Hai vòng lặp lồng nhau, không có nhãn. `break;` ở vòng trong thoát khỏi đâu?',
      options: [
        { text: 'Chỉ vòng trong', correct: true, why: '`break` tác động lên vòng trong cùng chỗ nó đứng.' },
        { text: 'Cả hai vòng', why: 'Muốn thoát vòng ngoài thì phải dùng nhãn: `break \'nhan;`.' },
        { text: 'Cả hàm', why: 'Đó là `return`.' },
        { text: 'Không biên dịch được vì thiếu nhãn', why: 'Nhãn là tuỳ chọn.' },
      ],
    },
    {
      question: '`for i in 1..4 { … }` chạy thân vòng lặp mấy lần?',
      options: [
        { text: '3 lần', correct: true, why: '`1..4` sinh `1`, `2`, `3`, dừng trước `4`.' },
        { text: '4 lần', why: 'Range không gồm số cuối.' },
        { text: '5 lần', why: 'Range từ `1` tới trước `4` chỉ có ba số.' },
        { text: 'Mãi mãi, tới khi `break`', why: 'Đó là `loop`. `for` dừng khi hết phần tử.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Tổng từ 1 đến 10',
      kind: 'exercise',
      body: ['Cộng dồn các số từ `1` tới `10` vào `total`.'],
      code: { snippet: 'exSumStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exSumStart',
        solution: 'exSumSolution',
        hints: [
          'Đọc lỗi `E0384`: `total` đổi giá trị mỗi vòng.',
          'Biến muốn đổi giá trị phải khai báo `mut`.',
          'Dòng 2 thành `let mut total = 0;`.',
        ],
      },
    },
    {
      title: 'Luỹ thừa của 2',
      kind: 'exercise',
      body: ['Nhân đôi `power` tới khi vượt `1000`, rồi đưa giá trị đó ra khỏi vòng lặp.'],
      code: { snippet: 'exPowerStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exPowerStart',
        solution: 'exPowerSolution',
        hints: [
          'Đọc lỗi: `result` có kiểu `()`, vì `break` không mang giá trị nào ra.',
          'Viết giá trị muốn trả ra ngay sau `break`.',
          'Dòng 7 thành `break power;`.',
        ],
      },
    },
    {
      title: 'Số Fibonacci thứ n',
      kind: 'exercise',
      body: ['Dãy Fibonacci: `0, 1, 1, 2, 3, 5, …`, mỗi số bằng tổng hai số trước. Công thức đúng rồi, nhưng thân vòng lặp chưa chạy lần nào.'],
      code: { snippet: 'exFibStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa điều kiện để in đúng dòng bên dưới.',
        starter: 'exFibStart',
        solution: 'exFibSolution',
        hints: [
          'Ngay vòng đầu, `i` là `0`: `0 > 10` ra `false` nên vòng lặp thoát luôn.',
          'Lặp khi `i` còn **nhỏ hơn** `n`.',
          'Dòng 7 thành `while i < n {`.',
        ],
      },
    },
  ],
};

export default lesson;
