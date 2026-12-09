import type { BranchArm, LessonDef, Scene } from '../types';
import branches from './branches.rs?raw';
import branchesFalse from './branches-false.rs?raw';
import skipIf from './skip-if.rs?raw';
import notBool from './not-bool.rs?raw';
import notZero from './not-zero.rs?raw';
import elseIf from './else-if.rs?raw';
import gradeStart from './challenge-grade-start.rs?raw';
import gradeSolution from './challenge-grade-solution.rs?raw';
import ifInLet from './if-in-let.rs?raw';
import ifLetMismatch from './if-let-mismatch.rs?raw';
import assign from './pitfall-assign.rs?raw';
import noBraces from './pitfall-no-braces.rs?raw';
import missingElse from './pitfall-missing-else.rs?raw';
import parens from './pitfall-parens.rs?raw';
import quizFirstTrue from './quiz-first-true.rs?raw';
import exEvenStart from './ex-even-start.rs?raw';
import exEvenSolution from './ex-even-solution.rs?raw';
import exMaxStart from './ex-max-start.rs?raw';
import exMaxSolution from './ex-max-solution.rs?raw';
import exWeatherStart from './ex-weather-start.rs?raw';
import exWeatherSolution from './ex-weather-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: chữ in ra trên sân khấu là stdout thật của snippet,
// lỗi là stderr thật.

const LESS_THAN_5: BranchArm[] = [
  { cond: 'number < 5', body: 'println!("điều kiện đúng");' },
  { body: 'println!("điều kiện sai");' },
];

const DIVISIBLE: BranchArm[] = [
  { cond: 'number % 4 == 0', body: 'println!("… chia hết cho 4");' },
  { cond: 'number % 3 == 0', body: 'println!("… chia hết cho 3");' },
  { cond: 'number % 2 == 0', body: 'println!("… chia hết cho 2");' },
  { body: 'println!("… không chia hết cho 4, 3 hay 2");' },
];

/** Từng bước chạy else-if.rs với number = 6 */
const divisibleStep = (checked: number, taken?: number): Scene => ({
  type: 'branch',
  given: 'number = 6',
  arms: DIVISIBLE,
  checked,
  taken,
  output: taken === undefined ? undefined : 'elseIf',
});

const IF_IN_LET: BranchArm[] = [{ cond: 'condition', body: '5' }, { body: '6' }];

const lesson: LessonDef = {
  slug: '11-if',
  number: 11,
  title: 'Rẽ nhánh với if',
  book: 'ch03-05-control-flow',
  snippets: {
    branches: { file: 'src/main.rs', src: branches },
    branchesFalse: { file: 'src/main.rs', src: branchesFalse },
    skipIf: { file: 'src/main.rs', src: skipIf },
    notBool: { file: 'src/main.rs', src: notBool },
    notZero: { file: 'src/main.rs', src: notZero },
    elseIf: { file: 'src/main.rs', src: elseIf },
    gradeStart: { file: 'src/main.rs', src: gradeStart },
    gradeSolution: { file: 'src/main.rs', src: gradeSolution },
    ifInLet: { file: 'src/main.rs', src: ifInLet },
    ifLetMismatch: { file: 'src/main.rs', src: ifLetMismatch },
    assign: { file: 'src/main.rs', src: assign },
    noBraces: { file: 'src/main.rs', src: noBraces },
    missingElse: { file: 'src/main.rs', src: missingElse },
    parens: { file: 'src/main.rs', src: parens },
    quizFirstTrue: { file: 'src/main.rs', src: quizFirstTrue },
    exEvenStart: { file: 'src/main.rs', src: exEvenStart },
    exEvenSolution: { file: 'src/main.rs', src: exEvenSolution },
    exMaxStart: { file: 'src/main.rs', src: exMaxStart },
    exMaxSolution: { file: 'src/main.rs', src: exMaxSolution },
    exWeatherStart: { file: 'src/main.rs', src: exWeatherStart },
    exWeatherSolution: { file: 'src/main.rs', src: exWeatherSolution },
  },
  steps: [
    {
      title: 'Chạy code tuỳ điều kiện',
      kind: 'concept',
      body: [
        'Chạy một đoạn code khi điều kiện đúng, và lặp lại code khi điều kiện còn đúng: hai viên gạch cơ bản của hầu hết ngôn ngữ. Trong Rust đó là **`if`** và **vòng lặp** (bài sau).',
        '`if` nói: *nếu điều kiện này đúng thì chạy khối code này, không thì đừng chạy*. Làm theo với `cargo new branches`.',
      ],
      code: { snippet: 'branches', lines: [4, 5, 6, 7, 8] },
      scene: { type: 'branch', given: 'number = 3', arms: LESS_THAN_5, checked: 0 },
    },
    {
      title: 'Điều kiện đúng',
      kind: 'step',
      body: [
        'Mọi biểu thức `if` bắt đầu bằng từ khoá `if`, theo sau là **điều kiện**: ở đây hỏi `number` có nhỏ hơn `5` không. `number` là `3` nên điều kiện ra `true`.',
        'Khối code ngay sau điều kiện, trong cặp ngoặc nhọn, được chạy: chương trình in `điều kiện đúng`.',
      ],
      code: { snippet: 'branches', lines: [2, 4, 5] },
      scene: { type: 'branch', given: 'number = 3', arms: LESS_THAN_5, checked: 1, taken: 0, output: 'branches' },
    },
    {
      title: 'Arm và else',
      kind: 'concept',
      body: [
        'Mỗi khối code gắn với một điều kiện của `if` còn gọi là **arm**, giống arm của `match` trong trò chơi đoán số (Bài 5).',
        'Phần `else` là tuỳ chọn: nó cho chương trình một khối code khác để chạy khi điều kiện ra `false`.',
      ],
      code: { snippet: 'branches', lines: [6, 7, 8] },
      scene: { type: 'branch', given: 'number = 3', arms: LESS_THAN_5, checked: 1, taken: 0, output: 'branches' },
    },
    {
      title: 'Điều kiện sai: chạy else',
      kind: 'step',
      body: [
        'Đổi `number` thành `7`. Giờ `7 < 5` ra `false`: khối của `if` bị bỏ qua, khối của `else` chạy.',
        'Chạy lại, chương trình in `điều kiện sai`.',
      ],
      code: { snippet: 'branchesFalse', lines: [2, 6, 7] },
      scene: { type: 'branch', given: 'number = 7', arms: LESS_THAN_5, checked: 2, taken: 1, output: 'branchesFalse' },
    },
    {
      title: 'Không có else',
      kind: 'step',
      body: [
        'Không có `else` mà điều kiện ra `false` thì chương trình chỉ bỏ qua khối `if` và chạy tiếp phần code phía sau.',
        'Ở đây `number` là `7`: dòng trong `if` không chạy, chỉ có `Xong` được in.',
      ],
      code: { snippet: 'skipIf', lines: [4, 5, 6, 8] },
      scene: {
        type: 'branch',
        given: 'number = 7',
        arms: [{ cond: 'number < 5', body: 'println!("number nhỏ hơn 5");' }],
        checked: 1,
        output: 'skipIf',
      },
    },
    {
      title: 'Điều kiện phải là bool',
      kind: 'error',
      body: [
        'Điều kiện của `if` **bắt buộc** là `bool`. Thử viết `if number` với `number` là số `3`.',
        '`cargo run`: Rust từ chối biên dịch.',
      ],
      code: { snippet: 'notBool', lines: [4] },
      scene: { type: 'error', snippet: 'notBool', focus: ['title'], cmd: 'cargo run' },
    },
    {
      title: 'Đọc lỗi: expected bool, found integer',
      kind: 'read-error',
      body: [
        '`E0308` *mismatched types*: chỗ điều kiện cần `bool` nhưng nhận một số nguyên. Khác Ruby hay JavaScript, Rust **không** tự đổi kiểu khác sang `bool`.',
        'Bạn phải viết rõ điều kiện bạn muốn hỏi.',
      ],
      code: { snippet: 'notBool', lines: [4] },
      scene: { type: 'error', snippet: 'notBool', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Viết rõ điều kiện',
      kind: 'result',
      body: [
        'Muốn chạy khối code khi số khác `0` thì hỏi đúng câu đó: `number != 0`. Phép so sánh cho ra `bool`, nên hợp lệ.',
        'Chương trình in `number khác 0`.',
      ],
      code: { snippet: 'notZero', lines: [4, 5] },
      scene: {
        type: 'branch',
        given: 'number = 3',
        arms: [{ cond: 'number != 0', body: 'println!("number khác 0");' }],
        checked: 1,
        taken: 0,
        output: 'notZero',
      },
    },
    {
      title: 'Nhiều điều kiện: else if',
      kind: 'concept',
      body: [
        'Ghép `else` với `if` thành **`else if`** để có nhiều điều kiện. Chương trình này có bốn lối đi.',
        'Rust xét từng điều kiện **từ trên xuống**. Đầu tiên: `6 % 4 == 0`? `6` chia `4` dư `2`, nên `false`, bỏ qua.',
      ],
      code: { snippet: 'elseIf', lines: [2, 4, 5] },
      scene: divisibleStep(1),
    },
    {
      title: 'Nhánh đúng đầu tiên thắng',
      kind: 'step',
      body: [
        'Tiếp theo: `6 % 3 == 0` ra `true`. Khối này chạy, in `number chia hết cho 3`.',
        '`6` cũng chia hết cho `2`, nhưng dòng đó **không** được in, `else` cũng vậy. Rust chỉ chạy khối của điều kiện đúng **đầu tiên**, tìm thấy rồi thì không xét các điều kiện còn lại.',
      ],
      code: { snippet: 'elseIf', lines: [6, 7] },
      scene: divisibleStep(2, 1),
    },
    {
      title: 'Quá nhiều else if',
      kind: 'careful',
      body: [
        'Chuỗi `else if` dài làm code rối mắt. Có hơn một `else if` thì nên cân nhắc viết lại.',
        'Chương 6 có cấu trúc rẽ nhánh mạnh hơn cho những trường hợp này: `match` (Bài 25).',
      ],
      code: { snippet: 'elseIf', lines: [6, 8, 10] },
      scene: divisibleStep(2, 1),
    },
    {
      title: 'Thử thách: xếp loại điểm',
      kind: 'challenge',
      body: ['`95` điểm mà chỉ được `Đạt`, không phải `Giỏi`. Điều kiện nào cũng đúng, chỉ có thứ tự là sai.'],
      code: { snippet: 'gradeStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để `95` điểm in đúng dòng bên dưới.',
        starter: 'gradeStart',
        solution: 'gradeSolution',
        hints: [
          '`95 >= 50` ra `true` nên nhánh đầu chạy luôn, nhánh `>= 90` không bao giờ được xét.',
          'Điều kiện hẹp hơn (`>= 90`) phải đứng trước điều kiện rộng hơn (`>= 50`).',
          'Đổi chỗ hai nhánh: `if score >= 90` in `Giỏi`, `else if score >= 50` in `Đạt`.',
        ],
      },
    },
    {
      title: 'if là expression',
      kind: 'concept',
      body: [
        '`if` là **expression** (Bài 9), nên đặt được ở vế phải của `let` để gắn kết quả vào biến.',
        'Nhớ lại: block cho ra giá trị của expression cuối, mà một con số đứng riêng cũng là expression. Giá trị của cả `if` là giá trị của khối được chạy.',
      ],
      code: { snippet: 'ifInLet', lines: [3] },
      scene: { type: 'branch', given: 'condition = true', bind: { name: 'number' }, arms: IF_IN_LET, checked: 0 },
    },
    {
      title: 'number nhận 5',
      kind: 'result',
      body: [
        '`condition` là `true` nên khối đầu chạy, cho ra `5`. `5` được gắn vào `number`.',
        'Chương trình in `Giá trị của number là: 5`.',
      ],
      code: { snippet: 'ifInLet', lines: [2, 3, 5] },
      scene: {
        type: 'branch',
        given: 'condition = true',
        bind: { name: 'number', value: '5' },
        arms: IF_IN_LET,
        checked: 1,
        taken: 0,
        output: 'ifInLet',
      },
    },
    {
      title: 'Hai nhánh khác kiểu',
      kind: 'error',
      body: [
        'Vì giá trị của `if` có thể đến từ bất kỳ nhánh nào, các nhánh phải cho ra **cùng một kiểu**. Thử để nhánh `if` cho ra số, nhánh `else` cho ra chuỗi.',
        '`cargo run`: lỗi.',
      ],
      code: { snippet: 'ifLetMismatch', lines: [4] },
      scene: { type: 'error', snippet: 'ifLetMismatch', focus: ['title'], cmd: 'cargo run' },
    },
    {
      title: 'Đọc lỗi: incompatible types',
      kind: 'read-error',
      body: [
        '*`if` and `else` have incompatible types*: dấu `-` dưới `5` là *expected because of this*, còn `^^^^^` dưới `"sáu"` nói *expected integer, found `&str`*.',
        'Một biến chỉ có một kiểu, và Rust phải biết chắc kiểu của `number` lúc biên dịch để kiểm tra mọi chỗ dùng nó. Kiểu chỉ biết khi chạy thì không kiểm tra được.',
      ],
      code: { snippet: 'ifLetMismatch', lines: [4] },
      scene: { type: 'error', snippet: 'ifLetMismatch', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Rẽ nhánh với `if`:'],
      facts: [
        ['if dieu_kien { … }', 'Điều kiện phải là bool'],
        ['else { … }', 'Chạy khi điều kiện false (tuỳ chọn)'],
        ['else if … { … }', 'Xét từ trên xuống, chạy nhánh đúng đầu tiên'],
        ['let x = if c { 5 } else { 6 };', 'if là expression, cho ra giá trị'],
        ['Mọi nhánh cùng kiểu', 'Biến chỉ có một kiểu'],
      ],
      note: { kind: 'tip', text: 'Bài sau: lặp lại code với loop, while và for.' },
      code: { snippet: 'elseIf' },
      scene: divisibleStep(2, 1),
    },
  ],
  pitfalls: [
    {
      title: 'Viết = thay cho ==',
      kind: 'pitfall',
      body: [
        '`if number = 3` là **gán**, không phải so sánh. Phép gán không cho ra `bool` mà cho ra `()`, nên lỗi *expected `bool`, found `()`*.',
        '`help` đoán đúng ý bạn: *you might have meant to compare for equality*, tức `==`.',
      ],
      code: { snippet: 'assign', lines: [4] },
      scene: { type: 'error', snippet: 'assign', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Quên cặp ngoặc nhọn',
      kind: 'pitfall',
      body: [
        'Một số ngôn ngữ cho phép bỏ ngoặc nhọn khi thân `if` chỉ có một dòng. Rust thì không: *expected `{`, found `println`*.',
        'Note chỉ vào điều kiện còn thiếu khối code phía sau.',
      ],
      code: { snippet: 'noBraces', lines: [4, 5] },
      scene: { type: 'error', snippet: 'noBraces', focus: ['title', 'caret', 'note'], cmd: 'cargo build' },
    },
    {
      title: 'Dùng if làm giá trị mà thiếu else',
      kind: 'pitfall',
      body: [
        '`let number = if condition { 5 };`: khi `condition` là `false` thì `number` nhận gì? `if` không có `else` cho ra `()`, không phải số. Lỗi `E0317`.',
        '`help`: thêm khối `else` cho ra đúng kiểu cần.',
      ],
      code: { snippet: 'missingElse', lines: [4] },
      scene: { type: 'error', snippet: 'missingElse', focus: ['title', 'caret', 'note', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Ngoặc tròn quanh điều kiện',
      kind: 'pitfall',
      body: [
        'Quen tay từ C hay Java, viết `if (number < 5)`. Vẫn chạy, nhưng Rust **cảnh báo**: ngoặc tròn ở đây thừa.',
        'Code Rust không đặt điều kiện trong ngoặc tròn: `if number < 5 {`.',
      ],
      code: { snippet: 'parens', lines: [4] },
      scene: { type: 'error', snippet: 'parens', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizFirstTrue' },
      options: [
        { text: '`A`', correct: true, why: '`15 % 5 == 0` đúng ngay ở nhánh đầu, nên chỉ nhánh đó chạy.' },
        { text: '`A` rồi `B`', why: '`15` cũng chia hết cho `3`, nhưng Rust dừng ở nhánh đúng đầu tiên.' },
        { text: '`B`', why: 'Nhánh `% 5` đứng trước và đã đúng, nên nhánh `% 3` không được xét.' },
        { text: '`C`', why: '`else` chỉ chạy khi mọi điều kiện phía trên đều sai.' },
      ],
    },
    {
      question: 'Với `let x = 4;`, điều kiện nào biên dịch được?',
      options: [
        { text: '`if x != 0 {`', correct: true, why: 'Phép so sánh cho ra `bool`.' },
        { text: '`if x {`', why: '`x` là số nguyên; Rust không tự đổi số sang `bool`.' },
        { text: '`if x = 4 {`', why: 'Đó là phép gán, cho ra `()`. So sánh phải dùng `==`.' },
        { text: '`if x == "4" {`', why: 'So một số với một chuỗi: hai kiểu khác nhau, không so được.' },
      ],
    },
    {
      question: '`let v = if ok { 1 } else { "một" };` bị lỗi vì sao?',
      options: [
        { text: 'Hai nhánh cho ra hai kiểu khác nhau, mà `v` chỉ có một kiểu', correct: true, why: 'Rust phải biết kiểu của `v` lúc biên dịch.' },
        { text: '`if` không dùng được ở vế phải của `let`', why: '`if` là expression nên dùng được, miễn hai nhánh cùng kiểu.' },
        { text: 'Thiếu dấu `;` sau `1`', why: 'Thêm `;` thì nhánh đó lại cho ra `()`. Cần bỏ trống để `1` là giá trị của khối.' },
        { text: 'Điều kiện phải viết trong ngoặc tròn', why: 'Ngoặc tròn quanh điều kiện là thừa, Rust còn cảnh báo.' },
      ],
    },
    {
      question: 'Một `if` không có `else`, điều kiện ra `false`. Chuyện gì xảy ra?',
      options: [
        { text: 'Khối `if` bị bỏ qua, chương trình chạy tiếp phần phía sau', correct: true, why: 'Đúng như ví dụ in mỗi `Xong`.' },
        { text: 'Chương trình panic', why: 'Điều kiện sai là chuyện bình thường, không phải lỗi.' },
        { text: 'Không biên dịch được vì thiếu `else`', why: '`else` là tuỳ chọn. Chỉ bắt buộc khi dùng `if` làm giá trị.' },
        { text: 'Khối `if` vẫn chạy một lần', why: 'Khối `if` chỉ chạy khi điều kiện ra `true`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Chẵn hay lẻ',
      kind: 'exercise',
      body: ['`number % 2` cho ra số dư khi chia cho `2`, là một số chứ không phải `bool`.'],
      code: { snippet: 'exEvenStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa điều kiện để in đúng dòng bên dưới.',
        starter: 'exEvenStart',
        solution: 'exEvenSolution',
        hints: [
          'Đọc lỗi `E0308`: điều kiện cần `bool`, nhận số nguyên.',
          'Số chẵn là số chia `2` dư `0`.',
          'Dòng 4 thành `if number % 2 == 0 {`.',
        ],
      },
    },
    {
      title: 'Số lớn hơn',
      kind: 'exercise',
      body: ['`larger` trả về số lớn hơn trong hai số. Khi `a` không lớn hơn `b` thì hàm chưa biết trả về gì.'],
      code: { snippet: 'exMaxStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa hàm để in đúng dòng bên dưới.',
        starter: 'exMaxStart',
        solution: 'exMaxSolution',
        hints: [
          'Đọc lỗi `E0317`: `if` thiếu `else` cho ra `()`, nhưng hàm hứa trả về `i32`.',
          'Thêm nhánh `else` trả về `b`.',
          'Dòng 2 thành `if a > b { a } else { b }`.',
        ],
      },
    },
    {
      title: 'Thời tiết',
      kind: 'exercise',
      body: ['`10` độ mà chương trình bảo trời `mát`. Thêm một mức: từ `15` độ là `mát`, dưới `15` độ là `lạnh`.'],
      code: { snippet: 'exWeatherStart' },
      scene: {
        type: 'challenge',
        goal: 'Thêm nhánh để in đúng dòng bên dưới.',
        starter: 'exWeatherStart',
        solution: 'exWeatherSolution',
        hints: [
          'Chèn một `else if` vào giữa `if` và `else`.',
          'Nhánh mới: `else if temperature >= 15 { "mát" }`. Nhánh `else` cuối cho ra `"lạnh"`.',
          'Dòng 4 thành `let feeling = if temperature >= 30 { "nóng" } else if temperature >= 15 { "mát" } else { "lạnh" };`.',
        ],
      },
    },
  ],
};

export default lesson;
