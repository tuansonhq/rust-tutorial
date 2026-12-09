import type { LessonDef } from '../types';
import quizMove from './quiz-move.rs?raw';
import quizCopy from './quiz-copy.rs?raw';
import quizFnMove from './quiz-fn-move.rs?raw';
import quizLonger from './quiz-longer.rs?raw';
import quizMutTwice from './quiz-mut-twice.rs?raw';
import quizBorrowConflict from './quiz-borrow-conflict.rs?raw';
import quizSliceRange from './quiz-slice-range.rs?raw';
import exGreetStart from './ex-greet-start.rs?raw';
import exGreetSolution from './ex-greet-solution.rs?raw';
import exAddWordStart from './ex-add-word-start.rs?raw';
import exAddWordSolution from './ex-add-word-solution.rs?raw';
import exLastWordStart from './ex-last-word-start.rs?raw';
import exLastWordSolution from './ex-last-word-solution.rs?raw';
import exMakeGreetingStart from './ex-make-greeting-start.rs?raw';
import exMakeGreetingSolution from './ex-make-greeting-solution.rs?raw';

// Bài kiểm tra cuối chương 4: ôn ownership, borrowing và slice (Bài 14–19).

const lesson: LessonDef = {
  slug: '20-checkpoint-2',
  number: 20,
  title: 'Kiểm tra 2',
  book: 'ch04-03-slices',
  snippets: {
    quizMove: { file: 'src/main.rs', src: quizMove },
    quizCopy: { file: 'src/main.rs', src: quizCopy },
    quizFnMove: { file: 'src/main.rs', src: quizFnMove },
    quizLonger: { file: 'src/main.rs', src: quizLonger },
    quizMutTwice: { file: 'src/main.rs', src: quizMutTwice },
    quizBorrowConflict: { file: 'src/main.rs', src: quizBorrowConflict },
    quizSliceRange: { file: 'src/main.rs', src: quizSliceRange },
    exGreetStart: { file: 'src/main.rs', src: exGreetStart },
    exGreetSolution: { file: 'src/main.rs', src: exGreetSolution },
    exAddWordStart: { file: 'src/main.rs', src: exAddWordStart },
    exAddWordSolution: { file: 'src/main.rs', src: exAddWordSolution },
    exLastWordStart: { file: 'src/main.rs', src: exLastWordStart },
    exLastWordSolution: { file: 'src/main.rs', src: exLastWordSolution },
    exMakeGreetingStart: { file: 'src/main.rs', src: exMakeGreetingStart },
    exMakeGreetingSolution: { file: 'src/main.rs', src: exMakeGreetingSolution },
  },
  steps: [
    {
      title: 'Ôn lại chương 4',
      kind: 'concept',
      body: [
        'Chương 4 là phần khó nhất với người mới học Rust: ownership, borrowing và slice. Nhờ ba thứ này, Rust giữ bộ nhớ an toàn ngay lúc compile mà không cần garbage collector.',
        'Bài này không có gì mới: **12 câu trắc nghiệm** rồi **4 bài tập**. Sai câu nào thì quay lại bài đó xem.',
      ],
      scene: { type: 'roadmap', focus: [4] },
    },
    {
      title: 'Những gì cần nhớ',
      kind: 'recap',
      body: ['Trước khi làm bài, lướt lại:'],
      facts: [
        ['Stack và heap', 'String: (ptr, len, cap) trên stack, chữ trên heap (Bài 14)'],
        ['Ba quy tắc ownership', 'Một owner; một lúc chỉ một; owner hết scope thì drop (Bài 15)'],
        ['let s2 = s1;', 'String bị move; i32, bool, char… là Copy; clone() chép cả heap (Bài 15)'],
        ['f(s) và return s', 'Truyền vào hàm cũng move; trả về là trả ownership ra (Bài 16)'],
        ['&s', 'Mượn để đọc, không lấy ownership (Bài 17)'],
        ['&mut s', 'Một &mut hoặc nhiều &; sống tới lần dùng cuối; không dangling (Bài 18)'],
        ['&s[1..4], &str', 'Slice: (ptr, len) trỏ vào một đoạn; tham số nên là &str (Bài 19)'],
      ],
      note: { kind: 'tip', text: 'Sau bài này là chương 5: struct, tự định nghĩa kiểu dữ liệu.' },
      scene: { type: 'roadmap', focus: [4] },
    },
  ],
  quiz: [
    {
      question: 'Dữ liệu nào phải nằm trên **heap**?',
      options: [
        { text: 'Nội dung chữ của một `String`', correct: true, why: 'Độ dài có thể đổi lúc chạy, nên không biết trước kích thước.' },
        { text: 'Một số `i32`', why: 'Kích thước cố định 4 byte: nằm trên stack.' },
        { text: 'Một array `[i32; 3]`', why: 'Kích thước biết lúc compile: nằm trên stack.' },
        { text: 'Ba ô `ptr`, `len`, `cap` của `String`', why: 'Ba ô này có kích thước cố định, nằm trên stack; chỉ phần chữ nằm trên heap.' },
      ],
    },
    {
      question: 'Câu nào **không** phải quy tắc ownership?',
      options: [
        { text: 'Một giá trị có thể có nhiều owner nếu khai báo `let mut`', correct: true, why: '`mut` chỉ cho phép sửa; mỗi lúc vẫn chỉ có một owner.' },
        { text: 'Mỗi giá trị có một owner', why: 'Đây là quy tắc thứ nhất.' },
        { text: 'Tại một thời điểm chỉ có một owner', why: 'Đây là quy tắc thứ hai.' },
        { text: 'Owner ra khỏi scope thì giá trị bị drop', why: 'Đây là quy tắc thứ ba.' },
      ],
    },
    {
      question: 'Chương trình bên phải thì sao?',
      code: { snippet: 'quizMove' },
      options: [
        { text: 'Lỗi biên dịch `E0382`: `s1` đã move sang `s2`', correct: true, why: '`String` không phải Copy: gán là move.' },
        { text: 'In `hi hi`', why: 'Muốn vậy phải viết `s1.clone()`.' },
        { text: 'Chạy được, nhưng `s1` in ra chuỗi rỗng', why: 'Biến đã move không dùng được nữa, Rust không cho đọc.' },
        { text: 'Panic lúc chạy', why: 'Lỗi bị bắt ngay lúc compile.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizCopy' },
      options: [
        { text: '`5 5`', correct: true, why: '`i32` là Copy: `y` nhận bản chép, `x` vẫn dùng được.' },
        { text: 'Lỗi biên dịch vì `x` đã move', why: 'Kiểu Copy không bị move.' },
        { text: '`5 0`', why: 'Bản chép giữ nguyên giá trị.' },
        { text: '`0 5`', why: '`x` không bị đổi.' },
      ],
    },
    {
      question: 'Kiểu nào là **Copy**?',
      options: [
        { text: '`(i32, char)`', correct: true, why: 'Tuple mà mọi phần tử đều Copy thì cũng là Copy.' },
        { text: '`String`', why: 'Có dữ liệu trên heap: không phải Copy.' },
        { text: '`(i32, String)`', why: 'Có một phần tử không Copy thì cả tuple không Copy.' },
        { text: '`[String; 2]`', why: 'Phần tử là `String` nên array không Copy.' },
      ],
    },
    {
      question: 'Chương trình bên phải thì sao?',
      code: { snippet: 'quizFnMove' },
      options: [
        { text: 'Lỗi biên dịch `E0382`: `s` đã move vào `take`', correct: true, why: 'Truyền vào hàm cũng move như gán.' },
        { text: 'In `4 rust`', why: '`take` nhận `String`, nên lấy luôn ownership.' },
        { text: 'In `4` rồi panic', why: 'Lỗi bị bắt lúc compile.' },
        { text: 'Lỗi vì `take` không trả `s` về', why: 'Hàm không bắt buộc trả lại; lỗi nằm ở chỗ dùng `s` sau khi move.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizLonger' },
      options: [
        { text: '`ferris`', correct: true, why: '`ferris` dài hơn; hàm trả ownership của nó ra cho `z`.' },
        { text: '`rust`', why: '`4 >= 6` là false, nên trả về `b`.' },
        { text: 'Lỗi biên dịch vì `x`, `y` đã move', why: 'Sau khi move, `x` và `y` không còn được dùng nữa.' },
        { text: '`rustferris`', why: 'Hàm không nối chuỗi.' },
      ],
    },
    {
      question: 'Gọi `calculate_length(&s1)` xong, `s1` thế nào?',
      options: [
        { text: 'Vẫn dùng được: hàm chỉ mượn', correct: true, why: 'Reference không lấy ownership.' },
        { text: 'Đã move vào hàm', why: 'Có `&` thì là mượn.' },
        { text: 'Bị drop khi hàm kết thúc', why: 'Chỉ owner hết scope mới drop.' },
        { text: 'Thành chuỗi rỗng', why: 'Hàm chỉ đọc, không đổi gì.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizMutTwice' },
      options: [
        { text: '`hey!!`', correct: true, why: 'Hai lần mượn `&mut` nối tiếp nhau, không chồng lên nhau.' },
        { text: 'Lỗi `E0499`: hai `&mut`', why: 'Mỗi `&mut s` hết sống khi lời gọi xong, nên không cùng lúc.' },
        { text: '`hey!`', why: '`bump` được gọi hai lần.' },
        { text: '`hey`', why: '`bump` sửa thẳng vào `s` qua `&mut`.' },
      ],
    },
    {
      question: 'Chương trình bên phải thì sao?',
      code: { snippet: 'quizBorrowConflict' },
      options: [
        { text: 'Lỗi `E0502`: sửa `v` khi `r` còn dùng', correct: true, why: '`push_str` cần `&mut`, mà `r` còn sống tới `println!`.' },
        { text: 'In `a`', why: 'Không compile được.' },
        { text: 'In `ab`', why: 'Không compile được.' },
        { text: 'Lỗi `E0499`', why: 'Chỉ có một `&mut`; vấn đề là nó chồng với `&` (`r`).' },
      ],
    },
    {
      question: 'Hàm nào biên dịch được?',
      options: [
        { text: '`fn f() -> String { String::from("x") }`', correct: true, why: 'Trả về chính `String`: ownership move ra ngoài.' },
        { text: '`fn f() -> &String { let s = String::from("x"); &s }`', why: '`s` bị drop khi hàm kết thúc: dangling reference.' },
        { text: '`fn f(s: &String) { s.push_str("x"); }`', why: '`&String` không sửa được; cần `&mut String`.' },
        { text: '`fn f() { let s = String::from("x"); let t = s; println!("{s}"); }`', why: '`s` đã move sang `t`.' },
      ],
    },
    {
      question: 'Chương trình bên phải in ra gì?',
      code: { snippet: 'quizSliceRange' },
      options: [
        { text: '`orr 3`', correct: true, why: 'Byte 1, 2, 3 của `borrow`: số cuối của range không được lấy.' },
        { text: '`orro 4`', why: '`[1..4]` không lấy byte số 4.' },
        { text: '`bor 3`', why: 'Range bắt đầu từ byte 1, không phải 0.' },
        { text: '`borr 4`', why: 'Range `[1..4]` dài `4 - 1 = 3`.' },
      ],
    },
  ],
  exercises: [
    {
      title: 'Chào hai lần',
      kind: 'exercise',
      body: ['`greet` chỉ cần đọc tên. Sửa để gọi được hai lần mà không dùng `clone`; tham số nên có kiểu idiomatic nhất.'],
      code: { snippet: 'exGreetStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'exGreetStart',
        solution: 'exGreetSolution',
        hints: [
          'Lỗi `E0382`: lần gọi đầu đã move `name` vào `greet` (Bài 16).',
          'Cho mượn thay vì cho luôn. Hàm chỉ đọc chuỗi thì tham số nên là `&str` (Bài 19).',
          'Dòng 1 thành `fn greet(name: &str) {`, dòng 7 và 8 thành `greet(&name);`.',
        ],
      },
    },
    {
      title: 'Nối thêm từ',
      kind: 'exercise',
      body: ['`add_word` đã viết đúng. Chỉ có `main` là chưa đúng; sửa từng lỗi một.'],
      code: { snippet: 'exAddWordStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exAddWordStart',
        solution: 'exAddWordSolution',
        hints: [
          'Lỗi `E0308`: hàm cần `&mut String`, đang truyền `String`.',
          'Truyền `&mut sentence`. Muốn mượn để ghi thì biến phải là `let mut` (Bài 18).',
          'Dòng 7 thành `let mut sentence = String::from("Rust");`, dòng 8 và 9 truyền `&mut sentence`.',
        ],
      },
    },
    {
      title: 'Từ cuối cùng',
      kind: 'exercise',
      body: [
        '`last_word` duyệt từ cuối về đầu (`.rev()`, như ở Bài 12) để tìm dấu cách cuối cùng. Chạy được, nhưng từ trả về dính cả dấu cách phía trước.',
      ],
      code: { snippet: 'exLastWordStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng hai dòng bên dưới.',
        starter: 'exLastWordStart',
        solution: 'exLastWordSolution',
        hints: [
          'Với `"hello world"`, dấu cách ở byte 5. `&s[5..]` bắt đầu từ chính dấu cách.',
          'Từ cuối bắt đầu ở byte **sau** dấu cách.',
          'Dòng 6 thành `return &s[i + 1..];`.',
        ],
      },
    },
    {
      title: 'Tạo lời chào',
      kind: 'exercise',
      body: ['`make_greeting` tạo một `String` mới rồi trả về reference tới nó. Lỗi lần này có mã khác, nhưng vẫn là chuyện dangling reference.'],
      code: { snippet: 'exMakeGreetingStart' },
      scene: {
        type: 'challenge',
        goal: 'Sửa để in đúng dòng bên dưới.',
        starter: 'exMakeGreetingStart',
        solution: 'exMakeGreetingSolution',
        hints: [
          'Lỗi `E0515`: *returns a reference to data owned by the current function*. `greeting` bị drop khi hàm kết thúc.',
          'Trả về chính `String`, để ownership move ra cho người gọi (Bài 18).',
          'Dòng 1 thành `fn make_greeting(name: &str) -> String {`, dòng 4 thành `greeting`.',
        ],
      },
    },
  ],
};

export default lesson;
