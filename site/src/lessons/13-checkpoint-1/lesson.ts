import type { LessonDef } from '../types';
import quizShadow from './quiz-shadow.rs?raw';
import quizImmutable from './quiz-immutable.rs?raw';
import quizTuple from './quiz-tuple.rs?raw';
import quizFnIf from './quiz-fn-if.rs?raw';
import quizLoopBreak from './quiz-loop-break.rs?raw';
import quizForSum from './quiz-for-sum.rs?raw';
import exCelsiusStart from './ex-celsius-start.rs?raw';
import exCelsiusSolution from './ex-celsius-solution.rs?raw';
import exFibonacciStart from './ex-fibonacci-start.rs?raw';
import exFibonacciSolution from './ex-fibonacci-solution.rs?raw';
import exGiftsStart from './ex-gifts-start.rs?raw';
import exGiftsSolution from './ex-gifts-solution.rs?raw';
import exMinMaxStart from './ex-min-max-start.rs?raw';
import exMinMaxSolution from './ex-min-max-solution.rs?raw';

// Bài kiểm tra cuối chương 3: ôn chương 1–3. Ba bài tập đầu theo gợi ý ở cuối chương 3 của Rust Book
// (đổi độ, số Fibonacci, bài hát "The Twelve Days of Christmas").

const lesson: LessonDef = {
  slug: '13-checkpoint-1',
  number: 13,
  title: 'Kiểm tra 1',
  book: 'ch03-05-control-flow',
  snippets: {
    quizShadow: { file: 'src/main.rs', src: quizShadow },
    quizImmutable: { file: 'src/main.rs', src: quizImmutable },
    quizTuple: { file: 'src/main.rs', src: quizTuple },
    quizFnIf: { file: 'src/main.rs', src: quizFnIf },
    quizLoopBreak: { file: 'src/main.rs', src: quizLoopBreak },
    quizForSum: { file: 'src/main.rs', src: quizForSum },
    exCelsiusStart: { file: 'src/main.rs', src: exCelsiusStart },
    exCelsiusSolution: { file: 'src/main.rs', src: exCelsiusSolution },
    exFibonacciStart: { file: 'src/main.rs', src: exFibonacciStart },
    exFibonacciSolution: { file: 'src/main.rs', src: exFibonacciSolution },
    exGiftsStart: { file: 'src/main.rs', src: exGiftsStart },
    exGiftsSolution: { file: 'src/main.rs', src: exGiftsSolution },
    exMinMaxStart: { file: 'src/main.rs', src: exMinMaxStart },
    exMinMaxSolution: { file: 'src/main.rs', src: exMinMaxSolution },
  },
  steps: [
    {
      title: 'Ôn lại chương 1 đến 3',
      kind: 'concept',
      body: [
        'Xong chương 3 là bạn đã viết được chương trình Rust hoàn chỉnh: cài Rust, dùng Cargo, làm trò chơi đoán số, rồi học biến, kiểu dữ liệu, hàm, comment, `if` và vòng lặp.',
        'Bài này không có gì mới: **12 câu trắc nghiệm** rồi **4 bài tập** gộp nhiều thứ đã học. Sai câu nào thì quay lại bài đó xem.',
      ],
      scene: { type: 'roadmap', focus: [1, 2, 3] },
    },
    {
      title: 'Những gì cần nhớ',
      kind: 'recap',
      body: ['Trước khi làm bài, lướt lại:'],
      facts: [
        ['cargo new / build / run / check', 'Tạo, biên dịch, chạy, kiểm tra nhanh (Bài 3)'],
        ['let, let mut, const', 'Mặc định bất biến; shadowing tạo biến mới (Bài 6)'],
        ['i32, u8, f64, bool, char', 'Kiểu vô hướng; tràn số, không tự đổi kiểu (Bài 7)'],
        ['(1, 2.0) và [1, 2, 3]', 'Tuple, array; index vượt độ dài thì panic (Bài 8)'],
        ['fn f(x: i32) -> i32 { x + 1 }', 'Expression cuối, không ;, là giá trị trả về (Bài 9)'],
        ['if / else if / else', 'Điều kiện phải là bool; if cho ra giá trị (Bài 11)'],
        ['loop, while, for', 'break giá trị, nhãn, for x in a, (1..4).rev() (Bài 12)'],
      ],
      note: { kind: 'tip', text: 'Sau bài này là chương 4: ownership, thứ làm Rust khác mọi ngôn ngữ khác.' },
      scene: { type: 'roadmap', focus: [3] },
    },
  ],
  quiz: [
    {
      question: 'Lệnh nào kiểm tra code có biên dịch được không, nhanh nhất vì **không** tạo file chạy?',
      options: [
        { text: '`cargo check`', correct: true, why: 'Chỉ kiểm tra, không tạo file chạy, nên nhanh hơn `cargo build` nhiều.' },
        { text: '`cargo build`', why: '`build` biên dịch ra file chạy trong `target/debug/`.' },
        { text: '`cargo run`', why: '`run` biên dịch rồi chạy luôn.' },
        { text: '`cargo new`', why: '`new` tạo project mới.' },
      ],
    },
    {
      question: 'Dấu `!` trong `println!` cho biết điều gì?',
      options: [
        { text: 'Đó là một macro, không phải hàm thường', correct: true, why: 'Macro viết ra thêm code lúc biên dịch, và không phải lúc nào cũng theo luật của hàm.' },
        { text: 'Lệnh này không bao giờ lỗi', why: '`!` không liên quan tới lỗi.' },
        { text: 'In ra rồi xuống dòng', why: 'Xuống dòng là chữ `ln`, không phải `!`.' },
        { text: 'Hàm này nguy hiểm, cần cẩn thận', why: '`!` chỉ đánh dấu macro.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizShadow' },
      options: [
        { text: '`12` rồi `6`', correct: true, why: '`x` trong khối là biến mới, che `x = 6` tới hết khối. Ra khỏi khối, `x` lại là `6`.' },
        { text: '`12` rồi `12`', why: 'Shadowing trong khối chỉ có tác dụng tới hết khối.' },
        { text: '`10` rồi `5`', why: 'Dòng 3 đã tạo `x` mới bằng `5 + 1 = 6` trước khi vào khối.' },
        { text: 'Lỗi biên dịch vì `x` không có `mut`', why: 'Shadowing dùng `let` tạo biến mới, không cần `mut`.' },
      ],
    },
    {
      question: 'Chương trình bên phải thì sao?',
      code: { snippet: 'quizImmutable' },
      options: [
        { text: 'Không biên dịch được: `x` không có `mut`', correct: true, why: 'Lỗi `E0384`, *cannot assign twice to immutable variable*.' },
        { text: 'In `6`', why: 'Biến mặc định bất biến; muốn gán lại phải khai báo `let mut x`.' },
        { text: 'In `5`', why: 'Chương trình không biên dịch được, nên không in gì.' },
        { text: 'Biên dịch được nhưng panic khi chạy', why: 'Rust bắt lỗi này ngay lúc biên dịch.' },
      ],
    },
    {
      question: 'Điều nào **đúng** về `const`?',
      options: [
        { text: 'Luôn phải ghi kiểu, và không dùng `mut` được', correct: true, why: 'Ví dụ `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;`.' },
        { text: 'Giống hệt `let`, chỉ khác tên viết hoa', why: '`const` bắt ghi kiểu, không bao giờ `mut`, và chỉ nhận giá trị tính được lúc biên dịch.' },
        { text: 'Có thể nhận giá trị chỉ biết khi chương trình chạy', why: 'Giá trị của `const` phải tính được lúc biên dịch.' },
        { text: 'Chỉ khai báo được trong `main`', why: '`const` khai báo được ở mọi scope, kể cả ngoài mọi hàm.' },
      ],
    },
    {
      question: 'Kiểu nào chứa được số `-200`?',
      options: [
        { text: '`i16`', correct: true, why: '`i16` chứa từ `-32768` tới `32767`.' },
        { text: '`u8`', why: '`u8` không có số âm: chỉ từ `0` tới `255`.' },
        { text: '`i8`', why: '`i8` chỉ từ `-128` tới `127`.' },
        { text: '`u16`', why: 'Kiểu bắt đầu bằng `u` không có số âm.' },
      ],
    },
    {
      question: 'Cái nào là giá trị kiểu `char`?',
      options: [
        { text: "`'z'`", correct: true, why: '`char` viết trong dấu nháy **đơn**.' },
        { text: '`"z"`', why: 'Dấu nháy kép là chuỗi (`&str`), dù chỉ có một chữ.' },
        { text: '`z`', why: 'Không có dấu nháy thì đó là tên biến.' },
        { text: "`'zz'`", why: 'Một `char` chỉ chứa đúng một ký tự Unicode.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizTuple' },
      options: [
        { text: '`12.8` rồi `501`', correct: true, why: '`tup.1` và `y` đều là `6.4`; `x + z` là `500 + 1`.' },
        { text: '`506.4` rồi `501`', why: '`tup.1` là phần tử thứ **hai** (index bắt đầu từ `0`), tức `6.4`.' },
        { text: '`12.8` rồi `7.4`', why: '`x` là `500`, `z` là `1`.' },
        { text: 'Lỗi biên dịch vì tuple chứa nhiều kiểu', why: 'Tuple chứa được nhiều kiểu khác nhau.' },
      ],
    },
    {
      question: 'Mảng `[1, 2, 3]`, đọc phần tử ở index lấy từ bàn phím, người dùng gõ `10`. Chuyện gì xảy ra?',
      options: [
        { text: 'Chương trình panic khi chạy tới dòng đó', correct: true, why: 'Rust kiểm tra index lúc chạy và dừng ngay, không đọc vùng nhớ ngoài mảng.' },
        { text: 'Lỗi biên dịch', why: 'Lúc biên dịch chưa biết người dùng sẽ gõ gì.' },
        { text: 'Đọc ra một giá trị rác', why: 'Đó là chuyện của C. Rust không cho đọc ngoài mảng.' },
        { text: 'Trả về `0`', why: 'Rust không tự đưa giá trị mặc định.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizFnIf' },
      options: [
        { text: '`6`', correct: true, why: '`double_positive(3)` là `6`, `double_positive(-1)` là `0`.' },
        { text: '`4`', why: '`-1` không lớn hơn `0` nên nhánh `else` cho ra `0`, không nhân đôi.' },
        { text: '`()`', why: 'Hai nhánh `if` đều là expression không có `;`, nên hàm trả về `i32`.' },
        { text: 'Lỗi biên dịch vì `if` không trả về được', why: '`if` là expression, đứng cuối thân hàm thì là giá trị trả về.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizLoopBreak' },
      options: [
        { text: '`27`', correct: true, why: '`n` thành `3`, `9`, `27`. `27 > 20` nên `break n` trả `27` ra.' },
        { text: '`9`', why: '`9` chưa lớn hơn `20`, vòng lặp chạy tiếp.' },
        { text: '`20`', why: '`break` trả ra `n`, không phải số `20` trong điều kiện.' },
        { text: '`81`', why: 'Vòng lặp dừng ngay khi `n` vượt `20`, tức ở `27`.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizForSum' },
      options: [
        { text: '`10`', correct: true, why: '`1..5` là `1, 2, 3, 4`; tổng là `10`.' },
        { text: '`15`', why: 'Range không gồm số cuối: không có `5`.' },
        { text: '`4`', why: '`sum += i` cộng dồn, không đếm số vòng.' },
        { text: '`0`', why: 'Thân vòng lặp chạy 4 lần và đổi `sum` mỗi lần.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Đổi độ F sang độ C',
      kind: 'exercise',
      body: ['Công thức: `C = (F - 32) × 5 / 9`. Hàm `to_celsius` chưa biên dịch được.'],
      code: { snippet: 'exCelsiusStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa hàm để in đúng hai dòng bên dưới.',
        starter: 'exCelsiusStart',
        solution: 'exCelsiusSolution',
        hints: [
          'Đọc dòng đầu lỗi: *cannot subtract `{integer}` from `f64`*. Rust không tự đổi số nguyên sang số thực (Bài 7). Phần giữa lỗi trỏ vào thư viện chuẩn, bỏ qua được.',
          '`help` cuối cùng: *consider using a floating-point literal by writing it with `.0`*.',
          'Dòng 2 thành `(fahrenheit - 32.0) * 5.0 / 9.0`.',
        ],
      },
    },
    {
      title: 'Số Fibonacci thứ n',
      kind: 'exercise',
      body: [
        'Dãy Fibonacci: `0, 1, 1, 2, 3, 5, 8, …`, mỗi số bằng tổng hai số trước. `F(1) = 1`, `F(2) = 1`, `F(10) = 55`. Hàm chạy được nhưng kết quả lệch.',
        '`for _ in 0..n`: tên `_` nghĩa là không cần dùng tới biến đếm, chỉ cần lặp `n` lần.',
      ],
      code: { snippet: 'exFibonacciStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa hàm để in đúng ba dòng bên dưới.',
        starter: 'exFibonacciStart',
        solution: 'exFibonacciSolution',
        hints: [
          'Thử với `n = 1`: sau một vòng, `a = 1`, `b = 1`. Với `n = 2`: `a = 1`, `b = 2`. Biến nào đang giữ đúng `F(n)`?',
          'Sau `n` vòng, `a` là `F(n)`, còn `b` đã là số tiếp theo `F(n + 1)`.',
          'Dòng 11 thành `a` (vẫn không có `;`).',
        ],
      },
    },
    {
      title: 'Bài hát quà tặng',
      kind: 'exercise',
      body: [
        'Phỏng theo bài hát *The Twelve Days of Christmas*: mỗi ngày kể món quà của ngày đó, rồi lặp lại các món của những ngày trước, ngược về ngày đầu.',
        'Chương trình đang quên mất món quà của chính ngày đang kể.',
      ],
      code: { snippet: 'exGiftsStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa vòng lặp trong để in đúng lời bên dưới.',
        starter: 'exGiftsStart',
        solution: 'exGiftsSolution',
        hints: [
          'Ngày đầu (`day = 0`), `0..0` không có phần tử nào nên không in món quà nào.',
          'Range dừng **trước** số cuối. Muốn có cả `day` thì số cuối phải là `day + 1`.',
          'Dòng 7 thành `for gift in (0..day + 1).rev() {`.',
        ],
      },
    },
    {
      title: 'Nhỏ nhất và lớn nhất',
      kind: 'exercise',
      body: ['`min_max` trả về một tuple `(nhỏ nhất, lớn nhất)` của mảng. Số lớn nhất đúng, nhưng số nhỏ nhất ra `0`, mà mảng không có số `0` nào.'],
      code: { snippet: 'exMinMaxStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exMinMaxStart',
        solution: 'exMinMaxSolution',
        hints: [
          '`min` bắt đầu từ `0`. Số nào trong mảng nhỏ hơn `0` không?',
          'Giá trị ban đầu nên lấy từ chính mảng, vd phần tử đầu tiên.',
          'Dòng 2 thành `let mut min = numbers[0];` (dòng 3 sửa tương tự cho `max` cũng được).',
        ],
      },
    },
  ],
};

export default lesson;
