import type { IoVar, LessonDef, Scene } from '../types';
import immutable from './immutable.rs?raw';
import mutable from './mutable.rs?raw';
import constant from './constant.rs?raw';
import shadowing from './shadowing.rs?raw';
import spaces from './spaces.rs?raw';
import spacesMut from './spaces-mut.rs?raw';
import doubleStart from './challenge-double-start.rs?raw';
import doubleSolution from './challenge-double-solution.rs?raw';
import constNoType from './pitfall-const-no-type.rs?raw';
import constRuntime from './pitfall-const-runtime.rs?raw';
import shadowBlock from './pitfall-shadow-block.rs?raw';
import keyword from './pitfall-keyword.rs?raw';
import unusedMut from './pitfall-unused-mut.rs?raw';
import quizShadow from './quiz-shadow.rs?raw';
import exLivesStart from './ex-lives-start.rs?raw';
import exLivesSolution from './ex-lives-solution.rs?raw';
import exDayStart from './ex-day-start.rs?raw';
import exDaySolution from './ex-day-solution.rs?raw';
import exLengthStart from './ex-length-start.rs?raw';
import exLengthSolution from './ex-length-solution.rs?raw';
import exPointsStart from './ex-points-start.rs?raw';
import exPointsSolution from './ex-points-solution.rs?raw';

// Mọi chương trình ở bài này chạy được trên Rust Playground: terminal trên sân khấu lấy stdout thật
// của snippet (scene.output), lỗi lấy từ stderr thật (cảnh 'error').

const xVar = (value: string, extra: Partial<IoVar> = {}): IoVar => ({ name: 'x', value, ...extra });
const HOURS: IoVar = { name: 'THREE_HOURS_IN_SECONDS', kind: 'const', type: 'u32', value: '10800' };

/** Từng bước chạy chương trình shadowing.rs */
const shadowStep = (vars: IoVar[], upto: number): Scene => ({ type: 'io', output: 'shadowing', upto, vars });

const lesson: LessonDef = {
  slug: '06-variables',
  number: 6,
  title: 'Biến, mut, hằng số, shadowing',
  book: 'ch03-01-variables-and-mutability',
  snippets: {
    immutable: { file: 'src/main.rs', src: immutable },
    mutable: { file: 'src/main.rs', src: mutable },
    constant: { file: 'src/main.rs', src: constant },
    shadowing: { file: 'src/main.rs', src: shadowing },
    spaces: { file: 'src/main.rs', src: spaces },
    spacesMut: { file: 'src/main.rs', src: spacesMut },
    doubleStart: { file: 'src/main.rs', src: doubleStart },
    doubleSolution: { file: 'src/main.rs', src: doubleSolution },
    constNoType: { file: 'src/main.rs', src: constNoType },
    constRuntime: { file: 'src/main.rs', src: constRuntime },
    shadowBlock: { file: 'src/main.rs', src: shadowBlock },
    keyword: { file: 'src/main.rs', src: keyword },
    unusedMut: { file: 'src/main.rs', src: unusedMut },
    quizShadow: { file: 'src/main.rs', src: quizShadow },
    exLivesStart: { file: 'src/main.rs', src: exLivesStart },
    exLivesSolution: { file: 'src/main.rs', src: exLivesSolution },
    exDayStart: { file: 'src/main.rs', src: exDayStart },
    exDaySolution: { file: 'src/main.rs', src: exDaySolution },
    exLengthStart: { file: 'src/main.rs', src: exLengthStart },
    exLengthSolution: { file: 'src/main.rs', src: exLengthSolution },
    exPointsStart: { file: 'src/main.rs', src: exPointsStart },
    exPointsSolution: { file: 'src/main.rs', src: exPointsSolution },
  },
  steps: [
    {
      title: 'Chương 3: những thứ ngôn ngữ nào cũng có',
      kind: 'concept',
      body: [
        'Chương này học những khái niệm có ở hầu hết ngôn ngữ lập trình: biến, kiểu dữ liệu, hàm, comment, rẽ nhánh và vòng lặp, theo cách làm của Rust.',
        'Bài đầu tiên: **biến**. Tạo project mới bằng `cargo new variables` để làm theo.',
      ],
      note: {
        kind: 'notice',
        text: 'Rust giữ riêng một số từ khoá (*keyword*) như `fn`, `let`, `mut`, `type`, `match`: không dùng làm tên biến hay tên hàm được. Danh sách đầy đủ ở Phụ lục A của sách.',
      },
      scene: { type: 'io', output: 'mutable', vars: [xVar('6', { mut: true })] },
    },
    {
      title: 'Biến mặc định không đổi được',
      kind: 'concept',
      body: [
        'Như Bài 4: biến tạo bằng `let` mặc định là **immutable**: đã gắn giá trị thì không đổi được.',
        'Chương trình bên phải gắn `x = 5` rồi thử gán `x = 6`. `cargo run` thì Rust từ chối biên dịch.',
      ],
      code: { snippet: 'immutable', lines: [2, 4] },
      scene: { type: 'error', snippet: 'immutable', focus: ['title'], cmd: 'cargo run' },
    },
    {
      title: 'Đọc lỗi E0384',
      kind: 'read-error',
      body: [
        '*cannot assign twice to immutable variable `x`*: không được gán lần hai cho biến không đổi được.',
        'Rust chỉ hai chỗ: dòng 2 là lần gán đầu (`first assignment`), dòng 4 là lần gán thứ hai bị cấm.',
      ],
      code: { snippet: 'immutable', lines: [2, 4] },
      scene: { type: 'error', snippet: 'immutable', focus: ['title', 'location', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Vì sao Rust cấm?',
      kind: 'concept',
      body: [
        'Giả sử một đoạn code tin rằng `x` không bao giờ đổi, đoạn khác lại đổi nó, đôi khi mới đổi. Lỗi kiểu đó rất khó tìm.',
        'Rust bảo đảm: biến không `mut` thì **chắc chắn** không đổi, bạn khỏi phải tự để ý. Bị lỗi biên dịch không có nghĩa bạn kém: nó chỉ nghĩa là code chưa an toàn như bạn muốn.',
      ],
      note: { kind: 'tip', text: '`help` đã gợi ý cách sửa: thêm `mut` vào lúc tạo biến.' },
      code: { snippet: 'immutable', lines: [2] },
      scene: { type: 'error', snippet: 'immutable', focus: ['help'], cmd: 'cargo run' },
    },
    {
      title: 'mut: cho phép đổi',
      kind: 'step',
      body: [
        'Thêm `mut`: `let mut x = 5;`. Giờ chương trình biên dịch được. Dòng `println!` đầu in `5`.',
        '`mut` còn là lời nhắn cho người đọc code: *biến này sẽ bị đổi ở đâu đó phía dưới*.',
      ],
      code: { snippet: 'mutable', lines: [2, 3] },
      scene: { type: 'io', output: 'mutable', upto: 1, vars: [xVar('5', { mut: true, changed: true })] },
    },
    {
      title: 'Gán giá trị mới',
      kind: 'result',
      body: [
        '`x = 6;` gắn giá trị mới cho `x`. Dòng `println!` thứ hai in `6`.',
        'Dùng `mut` hay không là tuỳ bạn: chọn cách nào làm code dễ hiểu nhất trong tình huống đó.',
      ],
      code: { snippet: 'mutable', lines: [4, 5] },
      scene: { type: 'io', output: 'mutable', upto: 2, vars: [xVar('6', { mut: true, changed: true })] },
    },
    {
      title: 'Hằng số: const',
      kind: 'concept',
      body: [
        '**Hằng số** cũng gắn một giá trị với một tên và không đổi được, nhưng khai báo bằng `const` thay vì `let`, và **luôn phải ghi kiểu** (`: u32`).',
        'Giá trị `60 * 60 * 3` được tính ngay lúc biên dịch. Viết vậy dễ hiểu và dễ kiểm tra hơn ghi thẳng `10800`.',
      ],
      code: { snippet: 'constant', lines: [1] },
      scene: { type: 'io', output: 'constant', vars: [{ ...HOURS, changed: true }] },
    },
    {
      title: 'const khác let thế nào',
      kind: 'concept',
      body: [
        'Hằng số **luôn** không đổi được: không có `const mut`. Nó khai báo được ở mọi phạm vi, kể cả **ngoài mọi hàm** như bên phải, nên chỗ nào trong chương trình cũng dùng được.',
        'Giá trị của hằng số phải tính được **lúc biên dịch**, không được là thứ chỉ biết khi chương trình chạy.',
      ],
      facts: [
        ['Đổi giá trị', 'let mut: được · const: không bao giờ'],
        ['Ghi kiểu', 'let: tuỳ · const: bắt buộc'],
        ['Phạm vi', 'let: trong hàm · const: mọi nơi'],
        ['Giá trị', 'const: tính được lúc biên dịch'],
        ['Đặt tên', 'const: CHỮ_HOA_GẠCH_DƯỚI'],
      ],
      code: { snippet: 'constant', lines: [1, 4] },
      scene: { type: 'io', output: 'constant', vars: [HOURS] },
    },
    {
      title: 'Khi nào dùng hằng số',
      kind: 'practice',
      body: [
        'Những con số dùng ở nhiều chỗ và mang ý nghĩa riêng: điểm tối đa người chơi đạt được, tốc độ ánh sáng, số giây trong một ngày…',
        'Đặt tên cho chúng thì người đọc hiểu con số nghĩa là gì; cần đổi thì chỉ sửa **một chỗ**.',
      ],
      code: { snippet: 'constant' },
      scene: { type: 'io', output: 'constant', vars: [HOURS] },
    },
    {
      title: 'Shadowing: let thêm lần nữa',
      kind: 'step',
      body: [
        'Bài 5 đã gặp: khai báo biến mới **trùng tên** biến cũ. Biến mới **che** (*shadow*) biến cũ: từ đó trở đi, gọi tên `x` là gọi biến mới.',
        'Bắt đầu: `let x = 5;`.',
      ],
      code: { snippet: 'shadowing', lines: [2] },
      scene: shadowStep([xVar('5', { changed: true })], 0),
    },
    {
      title: 'let x = x + 1',
      kind: 'step',
      body: [
        'Vế phải dùng `x` cũ (`5`), cộng 1, rồi gắn cho một biến `x` **mới**: `6`.',
        '`x` cũ vẫn còn đó nhưng bị che, không gọi tới được nữa.',
      ],
      code: { snippet: 'shadowing', lines: [4] },
      scene: shadowStep([xVar('5', { shadowed: true }), xVar('6', { changed: true })], 0),
    },
    {
      title: 'Shadowing trong khối con',
      kind: 'step',
      body: [
        'Cặp `{ }` tạo một **khối** (*scope*) con. Trong đó `let x = x * 2;` lại che `x` thêm lần nữa: `6 * 2 = 12`.',
        '`println!` trong khối in `12`.',
      ],
      code: { snippet: 'shadowing', lines: [6, 7, 8, 9] },
      scene: shadowStep(
        [xVar('5', { shadowed: true }), xVar('6', { shadowed: true }), xVar('12', { depth: 1, changed: true })],
        1,
      ),
    },
    {
      title: 'Hết khối, hết che',
      kind: 'result',
      body: [
        'Ra khỏi `}` thì khối kết thúc, `x` bên trong **biến mất**. Biến bị nó che, `x = 6`, lại là biến được gọi tới.',
        'Nên dòng cuối in `6`, không phải `12`.',
      ],
      code: { snippet: 'shadowing', lines: [11] },
      scene: shadowStep(
        [xVar('5', { shadowed: true }), xVar('6', { changed: true }), xVar('12', { depth: 1, gone: true })],
        2,
      ),
    },
    {
      title: 'Shadowing khác mut',
      kind: 'concept',
      body: [
        'Shadowing phải có `let`. Quên `let` mà gán lại thì Rust báo lỗi như bên phải: không ai lỡ tay đổi biến được.',
        'Có `let` thì biến đổi giá trị vài bước được, xong các bước đó biến vẫn **không đổi được**, an toàn như mọi biến thường.',
      ],
      code: { snippet: 'doubleStart', lines: [3] },
      scene: { type: 'error', snippet: 'doubleStart', focus: ['title', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Thử thách: nhân đôi bằng shadowing',
      kind: 'challenge',
      body: ['Sửa chương trình để in `x = 10`, **không dùng `mut`**: dùng shadowing.'],
      code: { snippet: 'doubleStart' },
      scene: {
        type: 'challenge',
        goal: 'Không dùng `mut`, sửa để in đúng dòng bên dưới.',
        starter: 'doubleStart',
        solution: 'doubleSolution',
        hints: [
          'Shadowing là tạo biến **mới** trùng tên, nên dòng 3 cần một từ khoá ở đầu.',
          'Từ khoá tạo biến là `let`.',
          'Dòng 3 thành `let x = x * 2;`.',
        ],
      },
    },
    {
      title: 'Shadowing đổi được kiểu',
      kind: 'concept',
      body: [
        'Shadowing tạo biến **mới**, nên biến mới được phép mang **kiểu khác**. `spaces` đầu là chuỗi `"   "`, `spaces` sau là số `3` (độ dài chuỗi, từ `.len()`).',
        'Khỏi phải nghĩ hai tên `spaces_str` và `spaces_num`.',
      ],
      code: { snippet: 'spaces', lines: [2, 3, 4] },
      scene: {
        type: 'io',
        output: 'spaces',
        vars: [
          { name: 'spaces', type: '&str', value: '"   "', shadowed: true },
          { name: 'spaces', type: 'usize', value: '3', changed: true },
        ],
      },
    },
    {
      title: 'mut không đổi được kiểu',
      kind: 'read-error',
      body: [
        'Làm điều đó bằng `mut` thì không được: `mut` cho đổi **giá trị**, không cho đổi **kiểu**. Rust báo `E0308`: cần `&str` (kiểu lúc tạo biến) nhưng nhận `usize`.',
        '`expected due to this value` chỉ vào giá trị ban đầu, nơi kiểu của biến được chốt.',
      ],
      code: { snippet: 'spacesMut', lines: [2, 3] },
      scene: { type: 'error', snippet: 'spacesMut', focus: ['title', 'code', 'caret'], cmd: 'cargo run' },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Ba cách gắn tên cho giá trị:'],
      facts: [
        ['let x = 5;', 'Không đổi được (mặc định)'],
        ['let mut x = 5;', 'Đổi giá trị được, kiểu giữ nguyên'],
        ['const MAX: u32 = 100;', 'Hằng số: ghi kiểu, tính lúc biên dịch'],
        ['let x = x + 1;', 'Shadowing: biến mới che biến cũ, đổi được kiểu'],
        ['{ … }', 'Biến tạo trong khối hết khi khối kết thúc'],
      ],
      note: { kind: 'tip', text: 'Bài sau: các kiểu dữ liệu vô hướng: số nguyên, số thực, bool, char.' },
      code: { snippet: 'shadowing' },
      scene: shadowStep([xVar('5', { shadowed: true }), xVar('6'), xVar('12', { depth: 1, gone: true })], 2),
    },
  ],
  pitfalls: [
    {
      title: 'Hằng số thiếu kiểu',
      kind: 'pitfall',
      body: [
        '`let` thì Rust tự suy ra kiểu, nhưng `const` thì **bắt buộc** ghi. Thiếu là lỗi *missing type for `const` item*.',
        '`help` gợi ý `: i32`. Nên chọn kiểu hợp với ý nghĩa: điểm không âm thì `u32`.',
      ],
      code: { snippet: 'constNoType', lines: [1] },
      scene: { type: 'error', snippet: 'constNoType', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Hằng số tính từ biến',
      kind: 'pitfall',
      body: [
        '`hours` là biến, chỉ có giá trị khi chương trình chạy. Hằng số phải tính được lúc biên dịch, nên Rust báo `E0435`: dùng giá trị không phải hằng trong hằng số.',
        '`help` gợi ý đổi sang `let`. Khi đó nhớ đổi tên thành chữ thường `seconds`, vì tên CHỮ_HOA chỉ dành cho hằng số.',
      ],
      code: { snippet: 'constRuntime', lines: [2, 3] },
      scene: { type: 'error', snippet: 'constRuntime', focus: ['title', 'caret', 'help'], cmd: 'cargo build' },
    },
    {
      title: 'Tưởng shadowing trong khối đổi được biến bên ngoài',
      kind: 'pitfall',
      body: [
        '`let total = total + 5;` **trong khối** tạo biến mới chỉ sống trong khối đó. Ra khỏi khối, `total` lại là `10`.',
        'Code vẫn chạy, không có lỗi gì: chỉ có kết quả không như mong đợi. Muốn đổi luôn bên ngoài thì shadow ở ngoài khối (hoặc dùng `mut`).',
      ],
      code: { snippet: 'shadowBlock', lines: [5, 6, 9] },
      scene: {
        type: 'io',
        output: 'shadowBlock',
        vars: [
          { name: 'total', value: '10', changed: true },
          { name: 'total', value: '15', depth: 1, gone: true },
        ],
      },
    },
    {
      title: 'Dùng từ khoá làm tên biến',
      kind: 'pitfall',
      body: [
        '`type` là từ khoá của Rust nên không làm tên biến được: lỗi *expected identifier, found keyword*. Lỗi thứ hai chỉ là hệ quả của lỗi đầu.',
        '`help` gợi ý `r#type`, nhưng đổi tên khác dễ đọc hơn nhiều: `kind`, `account_type`.',
      ],
      code: { snippet: 'keyword', lines: [2] },
      scene: { type: 'error', snippet: 'keyword', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Thêm mut cho chắc',
      kind: 'pitfall',
      body: [
        'Thói quen thêm `mut` cho mọi biến "phòng khi cần". Rust **cảnh báo** biến không cần `mut`, và gợi ý bỏ đi.',
        'Chỉ thêm `mut` khi thật sự đổi biến: để `mut` còn giữ được ý nghĩa *biến này sẽ đổi*.',
      ],
      code: { snippet: 'unusedMut', lines: [2] },
      scene: { type: 'error', snippet: 'unusedMut', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Chương trình bên phải in ra hai dòng gì?',
      code: { snippet: 'quizShadow' },
      options: [
        { text: '`7` rồi `6`', correct: true, why: '`x` thành `6`, trong khối che thành `7` và in ra; hết khối thì `x` lại là `6`.' },
        { text: '`7` rồi `7`', why: '`x = 7` chỉ sống trong khối. Ra ngoài, biến được gọi tới là `x = 6`.' },
        { text: '`4` rồi `6`', why: 'Trong khối, `x` đang là `6` (đã nhân đôi), cộng 1 được `7`.' },
        { text: 'Không biên dịch được vì khai báo `x` nhiều lần', why: 'Khai báo lại bằng `let` là shadowing, hoàn toàn hợp lệ.' },
      ],
    },
    {
      question: '`let mut s = "abc"; s = s.len();` bị lỗi vì sao?',
      options: [
        { text: 'Vì `s` thiếu `mut`', why: '`s` có `mut` rồi. Vấn đề nằm ở kiểu.' },
        { text: 'Vì `mut` cho đổi giá trị, không cho đổi kiểu', correct: true, why: '`s` là `&str`, còn `s.len()` là `usize`. Muốn đổi kiểu thì dùng shadowing: `let s = s.len();`.' },
        { text: 'Vì chuỗi không có method `len`', why: 'Có: `"abc".len()` là `3`.' },
        { text: 'Vì không được gán lại biến đã khai báo', why: 'Biến `mut` gán lại được, miễn cùng kiểu.' },
      ],
    },
    {
      question: 'Điều nào **đúng** về `const`?',
      options: [
        { text: 'Viết `const mut` để có hằng số đổi được', why: 'Không có `const mut`: hằng số luôn không đổi được.' },
        { text: 'Bắt buộc ghi kiểu, ví dụ `const MAX: u32 = 100;`', correct: true, why: 'Khác `let`, Rust không tự suy ra kiểu cho hằng số.' },
        { text: 'Giá trị có thể là số người dùng nhập vào', why: 'Giá trị phải tính được lúc biên dịch; số nhập vào chỉ có khi chạy.' },
        { text: 'Chỉ khai báo được bên trong hàm', why: 'Ngược lại: hằng số khai báo được cả ngoài mọi hàm.' },
      ],
    },
    {
      question: 'Tên hằng số nào đúng quy ước của Rust?',
      options: [
        { text: '`maxPoints`', why: 'Kiểu camelCase không dùng trong Rust.' },
        { text: '`max_points`', why: 'Chữ thường gạch dưới là quy ước cho biến và hàm, không phải hằng số.' },
        { text: '`MAX_POINTS`', correct: true, why: 'Hằng số viết toàn chữ hoa, nối từ bằng gạch dưới.' },
        { text: '`MaxPoints`', why: 'Viết hoa chữ đầu mỗi từ là quy ước cho tên kiểu (struct, enum…).' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Mất mạng',
      kind: 'exercise',
      body: ['Mỗi lần thua, `lives` giảm 1. Chương trình chưa biên dịch được: sửa cho nó in đủ ba dòng.'],
      code: { snippet: 'exLivesStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa **một chỗ** để in đúng ba dòng bên dưới.',
        starter: 'exLivesStart',
        solution: 'exLivesSolution',
        hints: [
          'Đọc lỗi: `lives` bị gán lại nhưng không đổi được.',
          'Biến sẽ bị gán lại nhiều lần thì lúc tạo cần `mut`.',
          'Dòng 2 thành `let mut lives = 3;`.',
        ],
      },
    },
    {
      title: 'Số giây trong một ngày',
      kind: 'exercise',
      body: [
        'Chương trình dùng hằng số `SECONDS_PER_DAY` nhưng chưa khai báo. Khai báo nó ở dòng comment, tính bằng phép nhân cho dễ đọc.',
      ],
      code: { snippet: 'exDayStart' },
      scene: {
        type: 'challenge',
        goal: 'Khai báo hằng số để chương trình in đúng hai dòng bên dưới.',
        starter: 'exDayStart',
        solution: 'exDaySolution',
        hints: [
          'Hằng số khai báo bằng `const`, ngoài hàm `main` cũng được.',
          'Nhớ ghi kiểu: số giây không âm, dùng `u32`.',
          '`const SECONDS_PER_DAY: u32 = 24 * 60 * 60;`',
        ],
      },
    },
    {
      title: 'Đổi chữ thành độ dài',
      kind: 'exercise',
      body: ['Muốn dùng lại tên `word` cho độ dài của chữ, nhưng `mut` không cho đổi kiểu. Sửa bằng shadowing.'],
      code: { snippet: 'exLengthStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exLengthStart',
        solution: 'exLengthSolution',
        hints: [
          '`word` đầu là chuỗi, `word.len()` là số: hai kiểu khác nhau.',
          'Shadowing tạo biến mới, được phép khác kiểu. Biến mới cần `let`.',
          'Bỏ `mut` ở dòng 2, và dòng 3 thành `let word = word.len();`.',
        ],
      },
    },
    {
      title: 'Nhân đôi cho cả bên ngoài',
      kind: 'exercise',
      body: [
        'Điểm nhân đôi chỉ có tác dụng trong khối. Sửa để **cả hai dòng** in `20`.',
      ],
      code: { snippet: 'exPointsStart' },
      scene: {
        type: 'challenge',
        goal: 'Cả hai dòng đều in `20`.',
        starter: 'exPointsStart',
        solution: 'exPointsSolution',
        hints: [
          'Biến tạo trong khối `{ }` hết khi khối kết thúc.',
          'Shadow `points` **trước** khối, không phải trong khối.',
          'Chuyển dòng `let points = points * 2;` lên ngay dưới `let points = 10;`.',
        ],
      },
    },
  ],
};

export default lesson;
