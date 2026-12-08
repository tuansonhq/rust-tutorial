// Lộ trình đầy đủ (docs/plan.md, mục 4), bám theo mục lục Rust Book. Bài đã viết được nối với nội dung qua `number`.
export type LessonKind = 'lesson' | 'quiz' | 'project' | 'reference';

export interface PlannedLesson {
  number: number;
  title: string;
  /** Mục tương ứng trong Rust Book, vd "4.1"; phụ lục ghi chữ cái, vd "C" */
  book: string;
  kind: LessonKind;
}

export interface Chapter {
  /** Trùng số chương của Rust Book (22 = phụ lục) */
  number: number;
  /** Nhãn hiện ở cây khoá học thay cho số, vd "PL" cho phụ lục */
  badge?: string;
  title: string;
  summary: string;
  lessons: PlannedLesson[];
}

const L = (number: number, title: string, book: string, kind: LessonKind = 'lesson'): PlannedLesson => ({ number, title, book, kind });

// Bám sát mục lục Rust Book: chương ở đây = chương của sách, mỗi mục con có ít nhất một bài,
// mục dài được tách làm hai. Bài kiểm tra đặt sau mỗi 2–3 chương.
export const CHAPTERS: Chapter[] = [
  {
    number: 1, title: 'Bắt đầu', summary: 'Rust là gì, cài đặt, chương trình đầu tiên, đọc lỗi compiler và dùng Cargo.',
    lessons: [
      L(1, 'Rust là gì & cài đặt rustup', 'Lời giới thiệu, 1.1'),
      L(2, 'Hello, world! & đọc lỗi compiler đầu tiên', '1.2'),
      L(3, 'Hello, Cargo!', '1.3'),
    ],
  },
  {
    number: 2, title: 'Dự án: trò chơi đoán số', summary: 'Làm một chương trình thật ngay từ đầu, gặp trước nhiều khái niệm sẽ học kỹ sau.',
    lessons: [
      L(4, 'Đoán số (1): nhận dự đoán từ bàn phím', '2', 'project'),
      L(5, 'Đoán số (2): số bí mật, so sánh, vòng lặp', '2', 'project'),
    ],
  },
  {
    number: 3, title: 'Khái niệm lập trình phổ biến', summary: 'Biến, kiểu dữ liệu, hàm, comment và điều khiển luồng theo cách của Rust.',
    lessons: [
      L(6, 'Biến, mut, hằng số, shadowing', '3.1'),
      L(7, 'Kiểu vô hướng: số nguyên, số thực, bool, char', '3.2'),
      L(8, 'Kiểu ghép: tuple, array', '3.2'),
      L(9, 'Hàm: tham số, statement & expression, giá trị trả về', '3.3'),
      L(10, 'Comment', '3.4'),
      L(11, 'Rẽ nhánh với if', '3.5'),
      L(12, 'Vòng lặp: loop, while, for', '3.5'),
      L(13, 'Kiểm tra 1', '1–3', 'quiz'),
    ],
  },
  {
    number: 4, title: 'Hiểu về ownership', summary: 'Điều làm Rust khác mọi ngôn ngữ: ai sở hữu dữ liệu, ai được mượn, khi nào bộ nhớ được giải phóng.',
    lessons: [
      L(14, 'Stack & heap', '4.1'),
      L(15, 'Quy tắc ownership: move, clone, Copy', '4.1'),
      L(16, 'Ownership khi gọi hàm & trả về', '4.1'),
      L(17, 'Reference & borrowing', '4.2'),
      L(18, 'Mutable reference, luật mượn, dangling reference', '4.2'),
      L(19, 'Slice', '4.3'),
      L(20, 'Kiểm tra 2', '4', 'quiz'),
    ],
  },
  {
    number: 5, title: 'Struct: gom dữ liệu liên quan', summary: 'Tự định nghĩa kiểu dữ liệu bằng struct và gắn hành vi cho nó bằng method.',
    lessons: [
      L(21, 'Định nghĩa & tạo struct', '5.1'),
      L(22, 'Chương trình ví dụ dùng struct', '5.2'),
      L(23, 'Method', '5.3'),
    ],
  },
  {
    number: 6, title: 'Enum & pattern matching', summary: 'Mô tả các khả năng bằng enum, Option thay cho null, xử lý từng trường hợp bằng match.',
    lessons: [
      L(24, 'Định nghĩa enum & Option', '6.1'),
      L(25, 'match', '6.2'),
      L(26, 'if let & let...else', '6.3'),
      L(27, 'Kiểm tra 3', '5–6', 'quiz'),
    ],
  },
  {
    number: 7, title: 'Package, crate & module', summary: 'Tổ chức code khi project lớn dần: crate, module, privacy, path và use.',
    lessons: [
      L(28, 'Package & crate', '7.1'),
      L(29, 'Module: phạm vi & privacy', '7.2'),
      L(30, 'Path trong cây module', '7.3'),
      L(31, 'Đưa path vào phạm vi với use', '7.4'),
      L(32, 'Tách module ra nhiều file', '7.5'),
    ],
  },
  {
    number: 8, title: 'Collection thông dụng', summary: 'Vec, String và HashMap: dữ liệu nằm trên heap, lớn nhỏ tuỳ lúc chạy.',
    lessons: [
      L(33, 'Vec: danh sách giá trị', '8.1'),
      L(34, 'String & UTF-8 (chữ tiếng Việt có dấu)', '8.2'),
      L(35, 'HashMap: khoá & giá trị', '8.3'),
    ],
  },
  {
    number: 9, title: 'Xử lý lỗi', summary: 'Lỗi không phục hồi được với panic!, lỗi phục hồi được với Result, và khi nào dùng cái nào.',
    lessons: [
      L(36, 'Lỗi không phục hồi được: panic!', '9.1'),
      L(37, 'Lỗi phục hồi được: Result', '9.2'),
      L(38, 'Chuyển lỗi lên trên: toán tử ?', '9.2'),
      L(39, 'Khi nào nên panic!', '9.3'),
      L(40, 'Kiểm tra 4', '7–9', 'quiz'),
    ],
  },
  {
    number: 10, title: 'Generic, trait & lifetime', summary: 'Viết code dùng chung cho nhiều kiểu, mô tả hành vi chung, và cho compiler biết reference sống bao lâu.',
    lessons: [
      L(41, 'Kiểu dữ liệu generic', '10.1'),
      L(42, 'Trait: định nghĩa hành vi chung', '10.2'),
      L(43, 'Trait bound & impl Trait', '10.2'),
      L(44, 'Lifetime: kiểm tra reference', '10.3'),
      L(45, 'Lifetime trong struct, quy tắc lược bỏ, \'static', '10.3'),
    ],
  },
  {
    number: 11, title: 'Viết test tự động', summary: 'Viết test, điều khiển cách test chạy, và tổ chức unit test / integration test.',
    lessons: [
      L(46, 'Cách viết test', '11.1'),
      L(47, 'Điều khiển cách chạy test', '11.2'),
      L(48, 'Tổ chức test', '11.3'),
      L(49, 'Kiểm tra 5', '10–11', 'quiz'),
    ],
  },
  {
    number: 12, title: 'Dự án: công cụ dòng lệnh minigrep', summary: 'Tự làm một bản grep thu nhỏ, áp dụng mọi thứ từ chương 7 đến 11.',
    lessons: [
      L(50, 'minigrep (1): nhận tham số dòng lệnh', '12.1', 'project'),
      L(51, 'minigrep (2): đọc file', '12.2', 'project'),
      L(52, 'minigrep (3): tách module & xử lý lỗi', '12.3', 'project'),
      L(53, 'minigrep (4): thêm tính năng bằng TDD', '12.4', 'project'),
      L(54, 'minigrep (5): biến môi trường', '12.5', 'project'),
      L(55, 'minigrep (6): ghi lỗi ra stderr', '12.6', 'project'),
    ],
  },
  {
    number: 13, title: 'Closure & iterator', summary: 'Các tính năng kiểu lập trình hàm: closure bắt biến, iterator lười, và chúng nhanh đến đâu.',
    lessons: [
      L(56, 'Closure', '13.1'),
      L(57, 'Iterator', '13.2'),
      L(58, 'Cải tiến minigrep bằng iterator', '13.3', 'project'),
      L(59, 'Hiệu năng: vòng lặp hay iterator', '13.4'),
      L(60, 'Kiểm tra 6', '12–13', 'quiz'),
    ],
  },
  {
    number: 14, title: 'Cargo & crates.io', summary: 'Release profile, xuất bản crate, workspace và cài công cụ bằng cargo install.',
    lessons: [
      L(61, 'Tuỳ chỉnh build với release profile', '14.1'),
      L(62, 'Xuất bản crate lên crates.io', '14.2'),
      L(63, 'Cargo workspace', '14.3'),
      L(64, 'cargo install & lệnh Cargo tự viết', '14.4–14.5'),
    ],
  },
  {
    number: 15, title: 'Smart pointer', summary: 'Box, Deref, Drop, Rc, RefCell và vòng tham chiếu gây rò rỉ bộ nhớ.',
    lessons: [
      L(65, 'Box<T>: dữ liệu trên heap', '15.1'),
      L(66, 'Deref: dùng smart pointer như reference', '15.2'),
      L(67, 'Drop: dọn dẹp khi hết phạm vi', '15.3'),
      L(68, 'Rc<T>: đếm tham chiếu', '15.4'),
      L(69, 'RefCell<T> & interior mutability', '15.5'),
      L(70, 'Vòng tham chiếu & Weak', '15.6'),
      L(71, 'Kiểm tra 7', '14–15', 'quiz'),
    ],
  },
  {
    number: 16, title: 'Concurrency không sợ hãi', summary: 'Thread, channel, Mutex/Arc, và Send/Sync giúp compiler chặn data race.',
    lessons: [
      L(72, 'Thread: chạy code song song', '16.1'),
      L(73, 'Channel: truyền dữ liệu giữa các thread', '16.2'),
      L(74, 'Chia sẻ trạng thái: Mutex & Arc', '16.3'),
      L(75, 'Send & Sync', '16.4'),
    ],
  },
  {
    number: 17, title: 'Lập trình bất đồng bộ', summary: 'Future, async/await, chạy nhiều future, stream, các trait phía sau, và so với thread.',
    lessons: [
      L(76, 'Future & cú pháp async', '17.1'),
      L(77, 'Concurrency với async', '17.2'),
      L(78, 'Làm việc với nhiều future', '17.3'),
      L(79, 'Stream: chuỗi future', '17.4'),
      L(80, 'Các trait phía sau async', '17.5'),
      L(81, 'Future, task & thread', '17.6'),
      L(82, 'Kiểm tra 8', '16–17', 'quiz'),
    ],
  },
  {
    number: 18, title: 'Lập trình hướng đối tượng', summary: 'Rust có hướng đối tượng không, trait object, và một design pattern viết theo hai cách.',
    lessons: [
      L(83, 'Đặc điểm của ngôn ngữ hướng đối tượng', '18.1'),
      L(84, 'Trait object', '18.2'),
      L(85, 'Cài đặt một design pattern hướng đối tượng', '18.3'),
    ],
  },
  {
    number: 19, title: 'Pattern & matching', summary: 'Mọi chỗ dùng được pattern, pattern có thể không khớp, và toàn bộ cú pháp pattern.',
    lessons: [
      L(86, 'Những chỗ dùng được pattern', '19.1'),
      L(87, 'Refutability: pattern có thể không khớp', '19.2'),
      L(88, 'Cú pháp pattern', '19.3'),
    ],
  },
  {
    number: 20, title: 'Tính năng nâng cao', summary: 'Unsafe Rust, trait / kiểu / hàm nâng cao và macro.',
    lessons: [
      L(89, 'Unsafe Rust', '20.1'),
      L(90, 'Trait nâng cao', '20.2'),
      L(91, 'Kiểu nâng cao', '20.3'),
      L(92, 'Hàm & closure nâng cao', '20.4'),
      L(93, 'Macro', '20.5'),
      L(94, 'Kiểm tra 9', '18–20', 'quiz'),
    ],
  },
  {
    number: 21, title: 'Dự án cuối: web server đa luồng', summary: 'Tự viết web server từ TCP, chuyển sang thread pool, rồi tắt server êm.',
    lessons: [
      L(95, 'Web server (1): server đơn luồng', '21.1', 'project'),
      L(96, 'Web server (2): đa luồng với thread pool', '21.2', 'project'),
      L(97, 'Web server (3): tắt êm & dọn dẹp', '21.3', 'project'),
    ],
  },
  {
    number: 22, badge: 'PL', title: 'Phụ lục', summary: 'Tra cứu từ khoá, toán tử; trait derive được; công cụ phát triển; edition; Rust được làm ra thế nào.',
    lessons: [
      L(98, 'Từ khoá', 'A', 'reference'),
      L(99, 'Toán tử & ký hiệu', 'B', 'reference'),
      L(100, 'Trait derive được', 'C'),
      L(101, 'Công cụ hữu ích: rustfmt, clippy, rust-analyzer', 'D'),
      L(102, 'Edition', 'E'),
      L(103, 'Rust được làm ra thế nào & nightly', 'G'),
    ],
  },
];

export const TOTAL_LESSONS = CHAPTERS.reduce((n, c) => n + c.lessons.length, 0);

/** Bài kế tiếp trong lộ trình (đã viết hay chưa) */
export function plannedAfter(lessonNumber: number): PlannedLesson | undefined {
  return CHAPTERS.flatMap((c) => c.lessons).find((l) => l.number === lessonNumber + 1);
}

export function chapterOf(lessonNumber: number): Chapter | undefined {
  return CHAPTERS.find((c) => c.lessons.some((l) => l.number === lessonNumber));
}
