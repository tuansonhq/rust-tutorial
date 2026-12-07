import type { LessonDef } from '../types';
import hello from './hello.rs?raw';
import typoMacro from './typo-macro.rs?raw';
import missingSemicolon from './missing-semicolon.rs?raw';
import undefinedName from './undefined-name.rs?raw';
import format from './format.rs?raw';
import fixStart from './challenge-fix-start.rs?raw';
import formatStart from './challenge-format-start.rs?raw';
import formatSolution from './challenge-format-solution.rs?raw';
import noBang from './pitfall-no-bang.rs?raw';
import singleQuote from './pitfall-single-quote.rs?raw';
import capitalMain from './pitfall-capital-main.rs?raw';
import braceCount from './pitfall-brace-count.rs?raw';
import quizFormat from './quiz-mixed-format.rs?raw';
import exIntroStart from './ex-intro-start.rs?raw';
import exIntroSolution from './ex-intro-solution.rs?raw';
import exTriangleStart from './ex-triangle-start.rs?raw';
import exTriangleSolution from './ex-triangle-solution.rs?raw';
import exFixStart from './ex-fix3-start.rs?raw';
import exFixSolution from './ex-fix3-solution.rs?raw';
import exBracesStart from './ex-braces-start.rs?raw';
import exBracesSolution from './ex-braces-solution.rs?raw';

const ALL: ('source' | 'rustc' | 'binary' | 'terminal')[] = ['source', 'rustc', 'binary', 'terminal'];

const lesson: LessonDef = {
  slug: '02-hello-world',
  number: 2,
  title: 'Hello, world!',
  book: 'ch01-02-hello-world',
  snippets: {
    hello: { file: 'main.rs', src: hello },
    typo: { file: 'main.rs', src: typoMacro },
    semicolon: { file: 'main.rs', src: missingSemicolon },
    undefined: { file: 'main.rs', src: undefinedName },
    format: { file: 'main.rs', src: format },
    fixStart: { file: 'main.rs', src: fixStart },
    formatStart: { file: 'main.rs', src: formatStart },
    formatSolution: { file: 'main.rs', src: formatSolution },
    noBang: { file: 'main.rs', src: noBang },
    singleQuote: { file: 'main.rs', src: singleQuote },
    capitalMain: { file: 'main.rs', src: capitalMain },
    braceCount: { file: 'main.rs', src: braceCount },
    quizFormat: { file: 'main.rs', src: quizFormat },
    exIntroStart: { file: 'main.rs', src: exIntroStart },
    exIntroSolution: { file: 'main.rs', src: exIntroSolution },
    exTriangleStart: { file: 'main.rs', src: exTriangleStart },
    exTriangleSolution: { file: 'main.rs', src: exTriangleSolution },
    exFixStart: { file: 'main.rs', src: exFixStart },
    exFixSolution: { file: 'main.rs', src: exFixSolution },
    exBracesStart: { file: 'main.rs', src: exBracesStart },
    exBracesSolution: { file: 'main.rs', src: exBracesSolution },
  },
  steps: [
    {
      title: 'Chương trình đầu tiên',
      kind: 'concept',
      body: [
        'Đây là một chương trình Rust hoàn chỉnh: nó in hai dòng chữ ra màn hình.',
        'Mã nguồn Rust nằm trong file có đuôi `.rs`. Ở bài này file tên là `main.rs`.',
      ],
      note: { kind: 'notice', text: 'Bấm **Tiếp** hoặc phím → để đi từng bước, phím ← để quay lại.' },
      code: { snippet: 'hello' },
      scene: { type: 'pipeline', show: ['source'], active: 'source' },
    },
    {
      title: 'fn main: nơi bắt đầu',
      kind: 'concept',
      body: [
        '`fn` khai báo một **hàm**. Hàm tên `main` là hàm đặc biệt: chương trình Rust **luôn bắt đầu chạy từ `main`**.',
        'Thân hàm nằm giữa cặp ngoặc nhọn `{` `}`.',
      ],
      note: { kind: 'notice', text: 'Cặp ngoặc tròn `()` để trống vì `main` không nhận tham số nào.' },
      code: { snippet: 'hello', lines: [1, 4] },
      scene: { type: 'pipeline', show: ['source'], active: 'source' },
    },
    {
      title: 'println! là một macro',
      kind: 'concept',
      body: [
        '`println!` in một dòng chữ rồi xuống dòng. Dấu **`!`** cho biết đây là **macro**, không phải hàm thường.',
        'Mỗi câu lệnh kết thúc bằng dấu chấm phẩy `;`. Thụt lề 4 dấu cách.',
      ],
      note: { kind: 'tip', text: 'Thấy `!` ở cuối tên thì đó là macro. Macro được học kỹ ở Bài 93.' },
      code: { snippet: 'hello', lines: [2, 3] },
      scene: { type: 'pipeline', show: ['source'], active: 'source' },
    },
    {
      title: 'rustc đọc và kiểm tra',
      kind: 'step',
      body: [
        'Máy tính không chạy trực tiếp file `.rs`. Trước hết **rustc**, trình biên dịch của Rust, đọc toàn bộ mã nguồn và kiểm tra nó.',
        'Rust là ngôn ngữ **biên dịch trước**: kiểm tra và dịch xong xuôi rồi mới chạy.',
      ],
      code: { snippet: 'hello' },
      scene: { type: 'pipeline', show: ['source', 'rustc'], active: 'rustc', flow: 'source-rustc' },
      facts: [['Lệnh', 'rustc main.rs']],
    },
    {
      title: 'Ra một file chạy được',
      kind: 'result',
      body: [
        'Code hợp lệ, rustc dịch nó thành **mã máy** và ghi ra file `main` (trên Windows là `main.exe`).',
        'File này chạy được trên máy không cài Rust. Python hay JavaScript thì người nhận phải cài trình thông dịch.',
      ],
      code: { snippet: 'hello' },
      scene: { type: 'pipeline', show: ['source', 'rustc', 'binary'], active: 'binary', flow: 'rustc-binary' },
      facts: [
        ['Đầu vào', 'main.rs (mã nguồn)'],
        ['Đầu ra', 'main (mã máy)'],
      ],
    },
    {
      title: 'Chạy chương trình',
      kind: 'result',
      body: ['Chạy file vừa tạo, hai dòng chữ hiện ra theo đúng thứ tự trong `main`.'],
      note: { kind: 'notice', text: 'Chữ tiếng Việt có dấu in ra bình thường: chuỗi trong Rust luôn là UTF-8.' },
      code: { snippet: 'hello', lines: [2, 3] },
      scene: { type: 'pipeline', show: ALL, active: 'terminal', flow: 'binary-terminal', output: 'hello' },
      facts: [['Lệnh', './main (Windows: .\\main.exe)']],
    },
    {
      title: 'Gõ nhầm một chữ',
      kind: 'error',
      body: [
        'Giờ cố tình viết sai: `printn!` thay vì `println!`.',
        'rustc **từ chối**. Không có file chạy được nào được tạo ra, nên chương trình sai không bao giờ được chạy.',
      ],
      note: {
        kind: 'notice',
        text: 'Đây là điểm mạnh của Rust: rất nhiều lỗi bị chặn ngay lúc biên dịch, trước khi người dùng gặp phải.',
      },
      code: { snippet: 'typo', lines: [2] },
      scene: { type: 'pipeline', show: ['source', 'rustc', 'binary'], active: 'rustc', flow: 'source-rustc', rejectedBy: 'typo' },
    },
    {
      title: 'Dòng đầu: chuyện gì xảy ra',
      kind: 'read-error',
      body: [
        'Đây là thông báo lỗi thật của rustc. Đọc **dòng đầu tiên** trước: nó nói *chuyện gì* đã xảy ra.',
        '*cannot find macro `printn` in this scope*: không tìm thấy macro nào tên `printn`.',
      ],
      code: { snippet: 'typo', lines: [2] },
      scene: { type: 'error', snippet: 'typo', focus: ['title'] },
    },
    {
      title: 'Mũi tên -->: ở đâu',
      kind: 'read-error',
      body: [
        'Dòng bắt đầu bằng `-->` cho biết **vị trí**: file `src/main.rs`, dòng 2, cột 5.',
        'Ngay dưới là chính dòng code đó, dấu `^^^^^^` chỉ đúng chỗ sai.',
      ],
      code: { snippet: 'typo', lines: [2] },
      scene: { type: 'error', snippet: 'typo', focus: ['location', 'code', 'caret'] },
      facts: [['src/main.rs:2:5', 'file : dòng : cột']],
    },
    {
      title: 'note và help: gợi ý',
      kind: 'read-error',
      body: [
        '`note` cho thêm thông tin: có một macro tên gần giống là `print`.',
        '`help` đề xuất cách sửa. Dòng có dấu `-` là code cũ, dòng có dấu `+` là code đề xuất.',
      ],
      note: {
        kind: 'warn',
        text: 'Compiler đề xuất `print!`, nhưng ý bạn là `println!`. **help là gợi ý, không phải mệnh lệnh**: đọc hiểu rồi mới sửa.',
      },
      code: { snippet: 'typo', lines: [2] },
      scene: { type: 'error', snippet: 'typo', focus: ['note', 'help'] },
    },
    {
      title: 'Lỗi có mã số',
      kind: 'read-error',
      body: [
        'Ở đây chương trình in biến `ten`, nhưng chưa hề tạo biến nào tên `ten`.',
        'Tiêu đề lỗi có thêm **mã lỗi** `E0425`. Mỗi mã có một trang giải thích kèm ví dụ.',
      ],
      note: { kind: 'tip', text: 'Chạy `rustc --explain E0425` để đọc giải thích ngay trong terminal.' },
      code: { snippet: 'undefined', lines: [2] },
      scene: { type: 'error', snippet: 'undefined', focus: ['title', 'more'] },
    },
    {
      title: 'Báo lỗi ở chỗ phát hiện ra',
      kind: 'careful',
      body: [
        'Dòng 2 thiếu dấu `;`. rustc chỉ nhận ra khi đọc tới chữ `println` ở dòng 3.',
        'Vì vậy dấu `^` nằm ở **cuối dòng 2**, kèm `help: add ; here`, còn dòng 3 được đánh dấu *unexpected token*.',
      ],
      note: {
        kind: 'warn',
        text: 'Gặp nhiều lỗi cùng lúc thì **sửa lỗi đầu tiên trước** rồi biên dịch lại. Một lỗi nhỏ thường kéo theo cả loạt lỗi phía sau.',
      },
      code: { snippet: 'semicolon', lines: [2, 3] },
      scene: { type: 'error', snippet: 'semicolon', focus: ['location', 'code', 'caret'] },
    },
    {
      title: 'Thử thách: sửa cho chạy',
      kind: 'challenge',
      body: [
        'Đến lượt bạn. Chương trình trên sân khấu có **hai lỗi** vừa học. Sửa trực tiếp trong ô code rồi bấm **▶ Chạy**.',
        'Code chạy thật trên Rust Playground. Chưa đúng thì đọc lỗi rustc hiện ra: *chuyện gì* → *ở đâu* → *gợi ý*.',
      ],
      note: {
        kind: 'tip',
        text: 'Lần chạy đầu rustc chỉ báo **một** lỗi: lỗi cú pháp khiến nó dừng sớm. Sửa xong rồi chạy lại, lỗi thứ hai mới hiện ra.',
      },
      code: { snippet: 'fixStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để chương trình biên dịch được và in đúng hai dòng bên dưới.',
        starter: 'fixStart',
        solution: 'hello',
        hints: [
          'Bấm **Chạy** trước để rustc chỉ ra lỗi. Dòng `-->` cho biết lỗi ở dòng mấy, cột mấy.',
          'Lỗi đầu tiên: câu lệnh ở **dòng 2** chưa có dấu kết thúc. Mỗi câu lệnh kết thúc bằng `;`.',
          'Lỗi thứ hai lộ ra sau khi sửa lỗi đầu: tên macro ở dòng 2 bị **thiếu một chữ**. So với dòng 3 xem.',
          'Macro in một dòng tên là `println!` (có chữ **l**). Đừng làm theo `help` gợi ý `print!`: nó không xuống dòng.',
        ],
      },
    },
    {
      title: 'Placeholder: chỗ trống',
      kind: 'concept',
      body: [
        '`println!` không chỉ in chữ cố định. Cặp ngoặc nhọn trong chuỗi là **placeholder**, một chỗ trống chờ giá trị.',
        'Viết `{ten}` nghĩa là "điền giá trị của biến `ten` vào đây". Dòng `let` tạo biến, học kỹ ở Bài 6.',
      ],
      code: { snippet: 'format', lines: [2, 3, 6] },
      scene: {
        type: 'format',
        template: '{ten} năm nay {tuoi} tuổi.',
        values: { ten: '"Lan"', tuoi: '17' },
        phase: 'template',
        output: 'format',
      },
    },
    {
      title: 'Điền giá trị vào',
      kind: 'result',
      body: [
        'Khi chạy, mỗi placeholder được thay bằng giá trị của biến cùng tên, rồi cả dòng được in ra.',
        'Viết `{}` để trống cũng được: giá trị truyền vào sau chuỗi, theo đúng thứ tự.',
      ],
      note: {
        kind: 'warn',
        text: 'Số `{}` phải khớp số giá trị. `println!("{} và {}", 1)` bị **báo lỗi lúc biên dịch**, không in nửa vời.',
      },
      code: { snippet: 'format', lines: [6] },
      scene: {
        type: 'format',
        template: '{ten} năm nay {tuoi} tuổi.',
        values: { ten: '"Lan"', tuoi: '17' },
        phase: 'output',
        output: 'format',
        outputLine: 1,
      },
    },
    {
      title: 'Thử thách: dùng placeholder',
      kind: 'challenge',
      body: [
        'Đã có sẵn hai biến `ten` và `tuoi`. Sửa dòng `println!` để in ra câu giới thiệu như khung bên phải.',
        'Dùng placeholder để lấy giá trị từ biến, đừng gõ cứng chữ `Minh` và số `20` vào chuỗi.',
      ],
      note: {
        kind: 'notice',
        text: 'Code ban đầu vẫn chạy được nhưng rustc in **warning**: biến được tạo mà không dùng tới. Làm đúng thì warning tự biến mất.',
      },
      code: { snippet: 'formatStart', lines: [6] },
      scene: {
        type: 'challenge',
        goal: 'Dùng placeholder `{ten}` và `{tuoi}` để in ra đúng dòng bên dưới.',
        starter: 'formatStart',
        solution: 'formatSolution',
        hints: [
          'Chỉ cần sửa **chuỗi** trong `println!` ở dòng 6. Hai dòng `let` giữ nguyên.',
          'Placeholder là tên biến đặt trong ngoặc nhọn, viết ngay trong chuỗi: `{ten}` sẽ thành `Minh`.',
          'Chuỗi cần có dạng `"{ten} năm nay ... tuổi."`: thay `...` bằng placeholder của biến còn lại.',
          'Output phải khớp **từng ký tự**: để ý dấu cách giữa các chữ và dấu chấm ở cuối câu.',
        ],
      },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: [
        'Chương trình Rust bắt đầu từ `fn main`. `println!` là macro in chữ, placeholder `{ten}` điền giá trị vào chuỗi.',
        'Viết code → **rustc** kiểm tra và dịch → file chạy được → chạy. Code sai bị chặn ở rustc, kèm thông báo: *chuyện gì* → `-->` *ở đâu* → `^^^` *chỗ sai* → `help` *gợi ý*.',
      ],
      note: { kind: 'tip', text: 'Bài sau: dùng **Cargo** để tạo project, build và chạy chỉ bằng một lệnh.' },
      code: { snippet: 'hello' },
      scene: { type: 'pipeline', show: ALL, active: 'terminal', output: 'hello' },
    },
  ],
  pitfalls: [
    {
      title: 'Quên dấu ! sau println',
      kind: 'pitfall',
      body: [
        'Quen tay từ ngôn ngữ khác nên viết `println(...)` như gọi hàm. Rust đi tìm một **hàm** tên `println`, không thấy, báo lỗi `E0423`.',
        'rustc đoán đúng ý bạn: `note` cho biết có một **macro** tên `println`, còn `help` chỉ chỗ cần thêm `!`.',
      ],
      note: { kind: 'tip', text: 'Lệnh in ra màn hình là macro nên luôn có `!`: `println!`, `print!`.' },
      code: { snippet: 'noBang', lines: [2] },
      scene: { type: 'error', snippet: 'noBang', focus: ['title', 'note', 'help'] },
    },
    {
      title: 'Dùng nháy đơn cho chuỗi',
      kind: 'pitfall',
      body: [
        "Trong Rust, nháy đơn như `'a'` chỉ dành cho **một ký tự** (kiểu `char`, học ở Bài 7). Chuỗi chữ luôn dùng **nháy kép** `\"...\"`.",
        "Gặp `'Xin chào!'`, rustc báo `unterminated character literal` (`E0762`) và gợi ý đổi sang nháy kép.",
      ],
      note: { kind: 'warn', text: 'Ai quen Python hay JavaScript rất hay mắc lỗi này, vì ở đó nháy đơn và nháy kép dùng như nhau.' },
      code: { snippet: 'singleQuote', lines: [2] },
      scene: { type: 'error', snippet: 'singleQuote', focus: ['title', 'help'] },
    },
    {
      title: 'Viết hoa Main',
      kind: 'pitfall',
      body: [
        'Rust phân biệt chữ hoa và chữ thường: `Main` và `main` là hai tên khác nhau. Không có hàm `main` thì chương trình không biết bắt đầu từ đâu: lỗi `E0601`.',
        'Để ý dấu `^` chỉ vào **cuối file** (dòng 3): rustc đọc hết cả file mà không tìm thấy `main`.',
      ],
      note: { kind: 'tip', text: 'Quy ước của Rust: tên hàm viết thường, nối các từ bằng dấu gạch dưới (`snake_case`), ví dụ `in_loi_chao`.' },
      code: { snippet: 'capitalMain', lines: [1] },
      scene: { type: 'error', snippet: 'capitalMain', focus: ['title', 'location', 'code', 'caret'] },
    },
    {
      title: 'Số {} không khớp số giá trị',
      kind: 'pitfall',
      body: [
        'Chuỗi có **2** placeholder `{}` nhưng chỉ truyền **1** giá trị. rustc đếm và báo ngay lúc biên dịch: *2 positional arguments in format string, but there is 1 argument*.',
        'Dấu `^^` đánh dấu từng `{}`, dấu `---` đánh dấu giá trị đã truyền: so hai bên là thấy thiếu một.',
      ],
      note: {
        kind: 'warn',
        text: 'Muốn in chính dấu ngoặc nhọn thì viết `{{}}`. Viết `println!("Dùng {} để giữ chỗ")` cũng bị lỗi, vì rustc hiểu `{}` là placeholder đang chờ giá trị.',
      },
      code: { snippet: 'braceCount', lines: [3] },
      scene: { type: 'error', snippet: 'braceCount', focus: ['title', 'code', 'caret'] },
    },
  ],
  quiz: [
    {
      question: 'Code có lỗi biên dịch. Điều gì xảy ra khi chạy `rustc main.rs`?',
      options: [
        {
          text: 'Chương trình chạy tới dòng bị lỗi rồi dừng',
          why: 'Rust biên dịch xong toàn bộ rồi mới chạy. Còn lỗi thì không có file chạy được, nên không dòng nào được chạy cả.',
        },
        {
          text: 'rustc báo lỗi và không tạo ra file chạy được',
          correct: true,
          why: 'Code sai bị chặn ngay ở bước biên dịch, trước khi chương trình kịp chạy.',
        },
        {
          text: 'rustc tự sửa theo gợi ý `help` rồi biên dịch tiếp',
          why: 'rustc chỉ gợi ý, không tự sửa code. Gợi ý cũng chưa chắc đúng ý bạn: ở bài này nó đề xuất `print!` thay vì `println!`.',
        },
        {
          text: 'Chương trình vẫn chạy, chỉ bỏ qua dòng lỗi',
          why: 'Không có chuyện bỏ qua: chỉ cần một lỗi là rustc không tạo file chạy được.',
        },
      ],
    },
    {
      question: 'Dấu `!` trong `println!` cho biết điều gì?',
      options: [
        { text: 'Chữ in ra sẽ có dấu chấm than ở cuối', why: 'Dấu `!` nằm ở tên lệnh, không nằm trong chuỗi, nên không ảnh hưởng tới chữ in ra.' },
        { text: '`println!` là một macro, không phải hàm thường', correct: true, why: 'Tên kết thúc bằng `!` là macro. Macro được học kỹ ở Bài 93.' },
        { text: 'Câu lệnh này quan trọng nên được chạy trước', why: 'Các câu lệnh trong `main` luôn chạy theo thứ tự từ trên xuống, dấu `!` không đổi thứ tự.' },
        { text: 'Không bắt buộc, viết `println(...)` cũng được', why: 'Thiếu `!` thì rustc đi tìm một hàm tên `println`, không thấy và báo lỗi `E0423` (xem phần Bẫy lỗi).' },
      ],
    },
    {
      question: 'Chương trình ở thẻ code bên phải in ra gì?',
      code: { snippet: 'quizFormat', lines: [3] },
      options: [
        {
          text: '`Chào An, năm 2026!`',
          correct: true,
          why: '`{ten}` lấy giá trị của biến `ten`, còn `{}` để trống nhận giá trị truyền sau chuỗi là `2026`. Hai kiểu viết dùng chung được trong một chuỗi.',
        },
        { text: '`Chào {ten}, năm 2026!`', why: 'Trong `println!`, `{ten}` là placeholder chứ không phải chữ thường. Muốn in đúng chữ `{ten}` phải viết `{{ten}}`.' },
        { text: '`Chào An, năm {}!`', why: '`{}` để trống là placeholder nhận giá trị truyền vào sau chuỗi, ở đây là `2026`.' },
        { text: 'Không biên dịch được vì trộn `{ten}` với `{}`', why: 'Trộn được: số `{}` để trống (1) khớp số giá trị truyền vào (1), nên rustc chấp nhận.' },
      ],
    },
    {
      question: 'Thông báo lỗi có dòng `--> src/main.rs:3:5`. Số `5` là gì?',
      options: [
        { text: 'Dòng thứ 5', why: 'Số đứng ngay sau tên file (`3`) mới là số dòng.' },
        { text: 'Cột thứ 5 trên dòng 3', correct: true, why: 'Định dạng là *file : dòng : cột*. Cột 5 thường là chữ đầu tiên sau 4 dấu cách thụt lề.' },
        { text: 'File có 5 lỗi', why: 'Dòng `-->` chỉ nói vị trí. Số lỗi nằm ở dòng tổng kết cuối cùng.' },
        { text: 'Mã lỗi E0005', why: 'Mã lỗi nằm trong tiêu đề, dạng `error[E0425]`, không nằm trong dòng `-->`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Giới thiệu bản thân',
      kind: 'exercise',
      body: [
        'Viết chương trình in ra đúng 3 dòng giới thiệu như khung *Cần in ra đúng*.',
        'Gõ code vào ô trên sân khấu rồi bấm **▶ Chạy**. Chấm bằng cách chạy thật trên Rust Playground.',
      ],
      code: { snippet: 'exIntroStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng 3 dòng bên dưới, mỗi dòng một lệnh `println!`.',
        starter: 'exIntroStart',
        solution: 'exIntroSolution',
        hints: [
          'Mỗi lệnh `println!` in một dòng rồi xuống dòng, nên cần 3 lệnh.',
          'Chuỗi đặt trong nháy kép, ví dụ: `println!("Tên: Minh");`',
          'Để ý dấu hai chấm và dấu cách sau nó: `Tên: Minh`, không phải `Tên:Minh`.',
        ],
      },
    },
    {
      title: 'Vẽ tam giác bằng dấu *',
      kind: 'exercise',
      body: ['In ra một tam giác 4 tầng bằng dấu `*`. Tầng đầu đã có sẵn.'],
      code: { snippet: 'exTriangleStart' },
      scene: {
        type: 'challenge',
        goal: 'In tam giác 4 tầng như bên dưới.',
        starter: 'exTriangleStart',
        solution: 'exTriangleSolution',
        hints: ['Tầng thứ *n* có đúng *n* dấu `*`.', 'Đã có tầng 1, cần thêm 3 lệnh `println!` nữa cho tầng 2, 3, 4.'],
      },
    },
    {
      title: 'Sửa 3 lỗi',
      kind: 'exercise',
      body: [
        'Đoạn code này có **3 lỗi**, cả 3 đều nằm trong phần Bẫy lỗi vừa xem. Sửa cho chạy được và in đúng 3 dòng.',
        'rustc không báo cả 3 lỗi cùng lúc: sửa xong lỗi này rồi chạy lại, lỗi tiếp theo mới hiện ra.',
      ],
      code: { snippet: 'exFixStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa hết lỗi để chương trình in đúng 3 dòng bên dưới.',
        starter: 'exFixStart',
        solution: 'exFixSolution',
        hints: [
          'Lần chạy đầu, rustc báo lỗi ở **dòng 3**: chuỗi đang dùng nháy đơn. Đổi sang nháy kép.',
          'Lỗi tiếp theo: câu lệnh ở dòng 2 chưa có dấu `;` ở cuối.',
          'Lỗi cuối cùng: dòng 2 gọi `println` như hàm thường, thiếu dấu `!`.',
        ],
      },
    },
    {
      title: 'In dấu ngoặc nhọn & phép tính',
      kind: 'exercise',
      body: [
        'Dòng 1 in ra chính dấu `{}`. Dòng 2 in phép nhân hai biến `a`, `b` và kết quả, để Rust tự tính (dấu `*` là phép nhân).',
      ],
      note: { kind: 'notice', text: 'Gõ cứng `56` vào chuỗi vẫn ra đúng chữ, nhưng như vậy là bỏ qua mục đích của bài.' },
      code: { snippet: 'exBracesStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng 2 dòng bên dưới. Dòng 2 dùng placeholder và để Rust tự tính `a * b`.',
        starter: 'exBracesStart',
        solution: 'exBracesSolution',
        hints: [
          'Viết `{{}}` trong chuỗi để in ra đúng hai ký tự `{}`.',
          'Placeholder `{}` để trống nhận được cả một biểu thức, ví dụ `println!("{}", a * b);`',
          'Dòng 2 có dạng `"{a} x {b} = {}"`, rồi truyền `a * b` sau chuỗi.',
        ],
      },
    },
  ],
};

export default lesson;
