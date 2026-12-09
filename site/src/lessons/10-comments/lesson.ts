import type { LessonDef } from '../types';
import helloComment from './hello-comment.rs?raw';
import multiLine from './multi-line.rs?raw';
import endOfLine from './end-of-line.rs?raw';
import lineAbove from './line-above.rs?raw';
import uncommentStart from './challenge-uncomment-start.rs?raw';
import uncommentSolution from './challenge-uncomment-solution.rs?raw';
import singleSlash from './pitfall-single-slash.rs?raw';
import commentedOut from './pitfall-commented-out.rs?raw';
import unterminated from './pitfall-unterminated.rs?raw';
import exSlashStart from './ex-slash-start.rs?raw';
import exSlashSolution from './ex-slash-solution.rs?raw';
import exBlockStart from './ex-block-start.rs?raw';
import exBlockSolution from './ex-block-solution.rs?raw';

// Mọi chương trình chạy được trên Rust Playground: output là stdout thật của snippet, lỗi là stderr thật.

const lesson: LessonDef = {
  slug: '10-comments',
  number: 10,
  title: 'Comment',
  book: 'ch03-04-comments',
  snippets: {
    helloComment: { file: 'src/main.rs', src: helloComment },
    multiLine: { file: 'src/main.rs', src: multiLine },
    endOfLine: { file: 'src/main.rs', src: endOfLine },
    lineAbove: { file: 'src/main.rs', src: lineAbove },
    uncommentStart: { file: 'src/main.rs', src: uncommentStart },
    uncommentSolution: { file: 'src/main.rs', src: uncommentSolution },
    singleSlash: { file: 'src/main.rs', src: singleSlash },
    commentedOut: { file: 'src/main.rs', src: commentedOut },
    unterminated: { file: 'src/main.rs', src: unterminated },
    exSlashStart: { file: 'src/main.rs', src: exSlashStart },
    exSlashSolution: { file: 'src/main.rs', src: exSlashSolution },
    exBlockStart: { file: 'src/main.rs', src: exBlockStart },
    exBlockSolution: { file: 'src/main.rs', src: exBlockSolution },
  },
  steps: [
    {
      title: 'Viết cho người đọc',
      kind: 'concept',
      body: [
        'Ai cũng muốn code dễ hiểu, nhưng đôi khi vẫn cần giải thích thêm. Khi đó ta để lại **comment**: ghi chú trong code mà compiler **bỏ qua**, chỉ người đọc thấy.',
        'Bên trái là code bạn viết, bên phải là thứ compiler nhìn thấy: comment đã biến mất.',
      ],
      code: { snippet: 'helloComment', lines: [2] },
      scene: { type: 'comments', snippet: 'helloComment' },
    },
    {
      title: '// tới hết dòng',
      kind: 'step',
      body: [
        'Cách viết comment chuẩn của Rust: bắt đầu bằng **hai dấu gạch chéo** `//`, comment kéo dài tới **hết dòng**.',
        'Chương trình này không làm gì: thân `main` chỉ có một comment, mà compiler thì bỏ qua nó.',
      ],
      code: { snippet: 'helloComment', lines: [2] },
      scene: { type: 'comments', snippet: 'helloComment', run: true },
    },
    {
      title: 'Comment nhiều dòng',
      kind: 'step',
      body: [
        'Comment dài hơn một dòng thì **mỗi dòng** đều bắt đầu bằng `//`.',
        'Dòng `println!` phía dưới không có `//` nên vẫn là code: chương trình in `Xong!`.',
      ],
      note: { kind: 'notice', text: 'Rust còn có comment khối `/* … */`, nhưng code Rust thường viết `//` cho từng dòng.' },
      code: { snippet: 'multiLine', lines: [2, 3, 4] },
      scene: { type: 'comments', snippet: 'multiLine', run: true },
    },
    {
      title: 'Comment cuối dòng code',
      kind: 'step',
      body: [
        'Comment cũng đặt được ở **cuối** một dòng có code: phần từ `//` trở đi là comment, phần trước vẫn là code.',
        '`let lucky_number = 7;` vẫn chạy bình thường, chương trình in `Số may mắn: 7`.',
      ],
      code: { snippet: 'endOfLine', lines: [2] },
      scene: { type: 'comments', snippet: 'endOfLine', run: true },
    },
    {
      title: 'Comment trên dòng riêng',
      kind: 'step',
      body: [
        'Nhưng hay gặp hơn là comment nằm trên **dòng riêng**, ngay phía trên đoạn code nó giải thích.',
        'Hai cách cho ra cùng một chương trình: compiler thấy y hệt nhau.',
      ],
      code: { snippet: 'lineAbove', lines: [2, 3] },
      scene: { type: 'comments', snippet: 'lineAbove', run: true },
    },
    {
      title: 'Tạm tắt một dòng code',
      kind: 'practice',
      body: [
        'Vì compiler bỏ qua comment, thêm `//` vào đầu một dòng code là cách nhanh để **tạm tắt** dòng đó (*comment out*) mà không phải xoá.',
        'Dòng in `Hôm nay học comment.` đang bị tắt, nên chương trình chỉ in một dòng.',
      ],
      code: { snippet: 'uncommentStart', lines: [3] },
      scene: { type: 'comments', snippet: 'uncommentStart', run: true },
    },
    {
      title: 'Thử thách: bật lại dòng code',
      kind: 'challenge',
      body: ['Cho chương trình in cả hai dòng.'],
      code: { snippet: 'uncommentStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng hai dòng bên dưới.',
        starter: 'uncommentStart',
        solution: 'uncommentSolution',
        hints: [
          'Dòng 3 đang là comment nên compiler bỏ qua.',
          'Bỏ dấu `//` ở đầu dòng 3.',
          'Dòng 3 thành `println!("Hôm nay học comment.");`.',
        ],
      },
    },
    {
      title: 'Comment giải thích vì sao',
      kind: 'practice',
      body: [
        'Code đã cho thấy chương trình làm **gì**. Comment có ích nhất khi giải thích **vì sao** làm vậy: lý do chọn con số, điều cần cẩn thận, chỗ dễ hiểu nhầm.',
        'Comment kiểu `// gán 7 cho lucky_number` chỉ lặp lại code, không giúp thêm gì.',
      ],
      code: { snippet: 'lineAbove', lines: [2] },
      scene: { type: 'comments', snippet: 'lineAbove' },
    },
    {
      title: 'Còn một loại nữa: doc comment',
      kind: 'concept',
      body: [
        'Rust còn có **documentation comment**, viết bằng `///`: dùng để viết tài liệu cho hàm, kiểu… mà người khác dùng.',
        'Chương 14 sẽ học nó, khi đưa thư viện lên crates.io.',
      ],
      code: { snippet: 'multiLine' },
      scene: { type: 'comments', snippet: 'multiLine' },
    },
    {
      title: 'Tóm lại',
      kind: 'recap',
      body: ['Comment là ghi chú cho người đọc; compiler bỏ qua:'],
      facts: [
        ['// ghi chú', 'Comment tới hết dòng'],
        ['// … (từng dòng)', 'Nhiều dòng: mỗi dòng một //'],
        ['let x = 7; // …', 'Comment cuối dòng code'],
        ['/* … */', 'Comment khối, ít dùng'],
        ['///', 'Doc comment (Chương 14)'],
      ],
      note: { kind: 'tip', text: 'Bài sau: rẽ nhánh với if.' },
      code: { snippet: 'lineAbove' },
      scene: { type: 'comments', snippet: 'lineAbove', run: true },
    },
  ],
  pitfalls: [
    {
      title: 'Chỉ một dấu gạch chéo',
      kind: 'pitfall',
      body: [
        '`/ Tính tổng` thiếu một dấu `/`: không còn là comment nữa. Rust đọc nó như code và báo *expected expression, found `/`*.',
        'Comment phải bắt đầu bằng **hai** dấu: `//`.',
      ],
      code: { snippet: 'singleSlash', lines: [2] },
      scene: { type: 'error', snippet: 'singleSlash', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Tắt mất dòng đang cần',
      kind: 'pitfall',
      body: [
        'Comment out dòng `let price = 100;` thì với compiler, biến `price` không còn tồn tại. Dòng dùng nó báo `E0425`: *cannot find value `price`*.',
        'Tạm tắt dòng nào thì để ý những dòng khác có cần nó không.',
      ],
      code: { snippet: 'commentedOut', lines: [2, 3] },
      scene: { type: 'error', snippet: 'commentedOut', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
    {
      title: 'Mở /* mà quên đóng */',
      kind: 'pitfall',
      body: [
        'Comment khối mở bằng `/*` thì phải đóng bằng `*/`. Quên đóng là lỗi `E0758`: *unterminated block comment*, comment nuốt luôn tới cuối file.',
        'Đây cũng là một lý do code Rust thường dùng `//` cho từng dòng.',
      ],
      code: { snippet: 'unterminated', lines: [2] },
      scene: { type: 'error', snippet: 'unterminated', focus: ['title', 'caret'], cmd: 'cargo build' },
    },
  ],
  quiz: [
    {
      question: 'Comment ảnh hưởng thế nào tới chương trình khi chạy?',
      options: [
        { text: 'Không ảnh hưởng gì: compiler bỏ qua comment', correct: true, why: 'Comment chỉ dành cho người đọc code.' },
        { text: 'Comment được in ra khi chạy', why: 'Muốn in thì dùng `println!`. Comment bị bỏ qua hoàn toàn.' },
        { text: 'Chương trình chạy chậm hơn', why: 'Comment không có trong file chạy được, nên không làm chậm gì.' },
        { text: 'Comment phải viết bằng tiếng Anh', why: 'Viết tiếng gì cũng được, kể cả tiếng Việt có dấu.' },
      ],
    },
    {
      question: 'Cách viết comment nhiều dòng thường gặp trong Rust?',
      options: [
        { text: 'Mỗi dòng bắt đầu bằng `//`', correct: true, why: 'Đó là kiểu comment chuẩn của Rust.' },
        { text: 'Chỉ dòng đầu có `//`, các dòng sau tự hiểu', why: '`//` chỉ có tác dụng tới hết dòng của nó.' },
        { text: 'Bắt đầu bằng `#`', why: '`#` là comment của Python, shell… không phải Rust.' },
        { text: 'Đặt trong `<!-- -->`', why: 'Đó là comment của HTML.' },
      ],
    },
    {
      question: '`let lucky_number = 7; // may mắn` có gì?',
      options: [
        { text: 'Một dòng code, theo sau là comment', correct: true, why: 'Phần từ `//` trở đi là comment, phần trước vẫn chạy.' },
        { text: 'Cả dòng là comment', why: 'Comment bắt đầu từ `//`, không phải từ đầu dòng.' },
        { text: 'Lỗi biên dịch vì comment phải nằm dòng riêng', why: 'Comment cuối dòng code hoàn toàn hợp lệ.' },
        { text: '`lucky_number` thành `7 // may mắn`', why: 'Comment không thuộc về giá trị: `lucky_number` là `7`.' },
      ],
    },
    {
      question: 'Comment nào hữu ích nhất?',
      options: [
        { text: '`// Dùng u64 vì tổng có thể vượt 4 tỉ`', correct: true, why: 'Nó giải thích **vì sao**, điều code không tự nói ra.' },
        { text: '`// Khai báo biến total`', why: 'Chỉ lặp lại điều code đã nói.' },
        { text: '`// Cộng a với b`', why: 'Đọc `a + b` là thấy rồi.' },
        { text: '`// Dòng này là code`', why: 'Không cho người đọc thêm thông tin gì.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Sửa comment hỏng',
      kind: 'exercise',
      body: ['Dòng ghi chú ở dòng 4 viết sai nên chương trình không biên dịch được.'],
      code: { snippet: 'exSlashStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exSlashStart',
        solution: 'exSlashSolution',
        hints: [
          'Đọc lỗi: Rust đọc `/` như code.',
          'Comment cần hai dấu gạch chéo.',
          'Dòng 4 thành `// Tính tổng hai số`.',
        ],
      },
    },
    {
      title: 'Bật lại cả khối',
      kind: 'exercise',
      body: ['Hai dòng in đang nằm trong một comment khối `/* … */`. Cho chương trình in đủ ba bước.'],
      code: { snippet: 'exBlockStart' },
      scene: {
        type: 'challenge',
        goal: 'In đúng ba dòng bên dưới.',
        starter: 'exBlockStart',
        solution: 'exBlockSolution',
        hints: [
          'Mọi thứ giữa `/*` và `*/` đều là comment.',
          'Xoá dòng `/*` và dòng `*/`.',
          'Còn lại ba dòng `println!` liền nhau trong `main`.',
        ],
      },
    },
  ],
};

export default lesson;
