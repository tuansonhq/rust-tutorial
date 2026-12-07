# Plan: Website học Rust tiếng Việt

> Nguồn nội dung: [The Rust Programming Language](https://doc.rust-lang.org/stable/book/) (bản cho Rust 1.98+, edition 2024).
> Phương pháp: trình chiếu từng bước theo cách dạy của **Algo Lab / Protocol Explorer** (xem để hiểu). Luyện tập để ở tab riêng.

---

## 1. Mục tiêu

| | |
|---|---|
| **Sản phẩm** | Website học Rust miễn phí, tiếng Việt, đi theo đúng thứ tự Rust Book |
| **Người học** | Người đã biết ít nhất một ngôn ngữ lập trình (giống giả định của Rust Book), chưa biết Rust |
| **Khác biệt** | 1) Tiếng Việt · 2) Diễn hoạt bộ nhớ từng bước (ownership, borrow, lifetime…) · 3) Code chạy ngay trên trang · 4) Bài tập được chấm bằng test thật · 5) Giải thích lỗi compiler bằng tiếng Việt |
| **Đầu ra cho người học** | Sau khoá: đọc hiểu lỗi borrow checker, viết được CLI (minigrep), web server đa luồng, có test |
| **Lợi ích phụ cho bạn** | *Học Rust bằng cách dạy Rust*: mỗi bài bạn viết = một lần học sâu chương đó |

**Không làm (ở giai đoạn đầu):** tài khoản người dùng, backend riêng, diễn đàn, chứng nhận. Tiến độ lưu `localStorage` (như cả 3 site tham khảo).

---

## 2. Rust Book: cấu trúc gốc

21 chương + phụ lục. Có 2 loại chương:
- **Chương khái niệm**: 3–11, 13–20.
- **Chương dự án**: 2 (đoán số), 12 (minigrep), 21 (web server đa luồng).

Đặc điểm sư phạm của Book nên **giữ lại**:
- Đọc tuần tự, chương sau dựa trên chương trước.
- Code đánh số `Listing x-y`, xây dần một chương trình qua nhiều listing.
- Biểu tượng Ferris đánh dấu code **không compile** / **panic** / **chạy sai ý**. Book cố ý cho xem code lỗi để dạy đọc compiler.
- Hình stack/heap (trpl04-01…06.svg) ở chương Ownership.

Điểm Book **chưa có** (website sẽ bổ sung): bài tập, trắc nghiệm, diễn hoạt, tiếng Việt, tự đánh giá, theo dõi tiến độ.

> Lưu ý: đã có bản tương tác của Brown University (rust-book.cs.brown.edu) với quiz và visualization. **Không sao chép thiết kế/quiz của họ.** Website này tự thiết kế, khác biệt bằng tiếng Việt + diễn hoạt kiểu Algo Lab + bài tập chấm bằng test.

**Bản quyền:** Rust Book phát hành theo giấy phép MIT / Apache-2.0, cho phép dịch và chuyển thể. Cần **ghi nguồn rõ ràng** ở mỗi bài (link về chương gốc) và ở footer. Kiểm tra lại file LICENSE trong repo `rust-lang/book` trước khi xuất bản. Khuyến nghị: **viết lại bằng lời của mình** theo thứ tự Book, không dịch nguyên văn.

---

## 3. Mẫu một bài học: trình chiếu từng bước

> Cập nhật 07/12/2026: bỏ dạng bài viết cuộn dài (kiểu Mèo Ham Học). Mỗi bài là **một trình chiếu từng bước**
> như Algo Lab / Protocol Explorer.

Bố cục 3 cột, chiếm trọn màn hình:

| Vùng | Nội dung |
|---|---|
| **Trái: Khoá học** | Cây 22 chương / 103 bài (khớp mục lục Rust Book), bài đang học được làm sáng, chấm xanh cho bài đã xong, thanh tiến độ |
| **Giữa: Sân khấu** | Diễn hoạt trạng thái của bước hiện tại (pipeline biên dịch, lỗi rustc, placeholder, stack/heap…) |
| **Giữa dưới: Dải bước** | Các chấm số + tên bước, bấm để nhảy, phím ← → |
| **Phải: Thẻ bước** | `BƯỚC n / N` · nhãn loại · tiêu đề · 1–3 câu · bảng thông tin · ô Để ý / Cẩn thận / Mẹo · nút Quay lại / **Tiếp: tên bước sau** |
| **Phải dưới: Thẻ code** | File `.rs` của bước, dòng đang giảng được làm sáng |

Quy tắc một bước:
- **Một ý**, lời dẫn 1–3 câu. Phần chính nằm ở sân khấu.
- Loại bước: Khái niệm · Vấn đề · Từng bước · Kết quả · Lỗi · Đọc lỗi · Cẩn thận · Trong thực tế · Tóm tắt.
- Output và lỗi compiler trên sân khấu **lấy từ Rust thật** (snippet-cache), không viết tay.
- Bước cuối là Tóm tắt + giới thiệu bài sau.

Cảnh sân khấu đã có: `pipeline`, `error`, `format`. Cần làm thêm cho các chương sau: `memory` (stack/heap, move,
borrow, drop), `vec` (capacity), `utf8` (byte vs char), `lifetime` (thanh scope), `refcount` (Rc), `threads`…

Luyện tập (bài tập chấm bằng `cargo test`, trắc nghiệm) để ở tab **Luyện tập** riêng, không trộn vào bài học.

## 4. Chương trình học (map với Rust Book)

**Bám sát mục lục Rust Book** (rà soát 07/12/2026): chương của site = chương của sách, mỗi mục con có ít nhất một bài, mục dài tách làm hai.
22 chương (21 chương + phụ lục) · **103 bài**: 80 bài học, 12 bài dự án (đoán số 2, minigrep 6 + 1 ở 13.3, web server 3), 9 bài kiểm tra, 2 trang tra cứu.
Nguồn sự thật là `site/src/data/curriculum.ts`; bảng dưới sinh từ file đó.
Không có bài riêng: phụ lục F (danh sách bản dịch của sách).

### Chương 1: Bắt đầu
*Rust là gì, cài đặt, chương trình đầu tiên, đọc lỗi compiler và dùng Cargo.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 1 | Rust là gì & cài đặt rustup | Lời giới thiệu, 1.1 | Bài học |  |
| 2 | Hello, world! & đọc lỗi compiler đầu tiên | 1.2 | Bài học | Giải phẫu một thông báo lỗi `rustc` (đã làm) |
| 3 | Hello, Cargo! | 1.3 | Bài học | Cây thư mục project |

### Chương 2: Dự án: trò chơi đoán số
*Làm một chương trình thật ngay từ đầu, gặp trước nhiều khái niệm sẽ học kỹ sau.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 4 | Đoán số (1): nhận dự đoán từ bàn phím | 2 | Dự án | Code chạy trên trang |
| 5 | Đoán số (2): số bí mật, so sánh, vòng lặp | 2 | Dự án |  |

### Chương 3: Khái niệm lập trình phổ biến
*Biến, kiểu dữ liệu, hàm, comment và điều khiển luồng theo cách của Rust.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 6 | Biến, mut, hằng số, shadowing | 3.1 | Bài học | Ô nhớ bị ghi đè vs biến mới (shadowing) |
| 7 | Kiểu vô hướng: số nguyên, số thực, bool, char | 3.2 | Bài học | Integer overflow (debug panic / release wrap) |
| 8 | Kiểu ghép: tuple, array | 3.2 | Bài học |  |
| 9 | Hàm: tham số, statement & expression, giá trị trả về | 3.3 | Bài học | Stack frame khi gọi hàm |
| 10 | Comment | 3.4 | Bài học |  |
| 11 | Rẽ nhánh với if | 3.5 | Bài học |  |
| 12 | Vòng lặp: loop, while, for | 3.5 | Bài học |  |
| 13 | Kiểm tra 1 | 1–3 | **Kiểm tra** |  |

### Chương 4: Hiểu về ownership
*Điều làm Rust khác mọi ngôn ngữ: ai sở hữu dữ liệu, ai được mượn, khi nào bộ nhớ được giải phóng.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 14 | Stack & heap | 4.1 | Bài học | **MemoryView**: stack frame, heap block |
| 15 | Quy tắc ownership: move, clone, Copy | 4.1 | Bài học | `String` (ptr, len, cap) bị move, biến cũ bị vô hiệu |
| 16 | Ownership khi gọi hàm & trả về | 4.1 | Bài học | Giá trị đi vào/ra hàm, `drop` khi hết scope |
| 17 | Reference & borrowing | 4.2 | Bài học | Timeline mượn: ai đang mượn |
| 18 | Mutable reference, luật mượn, dangling reference | 4.2 | Bài học | Đọc hay ghi: một `&mut` hoặc nhiều `&` |
| 19 | Slice | 4.3 | Bài học | Fat pointer (ptr, len) trỏ vào giữa chuỗi |
| 20 | Kiểm tra 2 | 4 | **Kiểm tra** |  |

### Chương 5: Struct: gom dữ liệu liên quan
*Tự định nghĩa kiểu dữ liệu bằng struct và gắn hành vi cho nó bằng method.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 21 | Định nghĩa & tạo struct | 5.1 | Bài học | Bố cục struct trong bộ nhớ |
| 22 | Chương trình ví dụ dùng struct | 5.2 | Bài học | `#[derive(Debug)]`, `dbg!` |
| 23 | Method | 5.3 | Bài học | `self` / `&self` / `&mut self` |

### Chương 6: Enum & pattern matching
*Mô tả các khả năng bằng enum, Option thay cho null, xử lý từng trường hợp bằng match.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 24 | Định nghĩa enum & Option | 6.1 | Bài học | Tag + payload, vì sao không có null |
| 25 | match | 6.2 | Bài học | Luồng so khớp từng nhánh |
| 26 | if let & let...else | 6.3 | Bài học |  |
| 27 | Kiểm tra 3 | 5–6 | **Kiểm tra** |  |

### Chương 7: Package, crate & module
*Tổ chức code khi project lớn dần: crate, module, privacy, path và use.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 28 | Package & crate | 7.1 | Bài học |  |
| 29 | Module: phạm vi & privacy | 7.2 | Bài học | Cây module |
| 30 | Path trong cây module | 7.3 | Bài học |  |
| 31 | Đưa path vào phạm vi với use | 7.4 | Bài học |  |
| 32 | Tách module ra nhiều file | 7.5 | Bài học | Cây module ↔ cây file |

### Chương 8: Collection thông dụng
*Vec, String và HashMap: dữ liệu nằm trên heap, lớn nhỏ tuỳ lúc chạy.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 33 | Vec: danh sách giá trị | 8.1 | Bài học | Capacity tăng gấp đôi + copy |
| 34 | String & UTF-8 (chữ tiếng Việt có dấu) | 8.2 | Bài học | **Byte vs char với chữ tiếng Việt có dấu** ("Việt" = 4 ký tự, 6 byte) |
| 35 | HashMap: khoá & giá trị | 8.3 | Bài học | Bucket & entry API |

### Chương 9: Xử lý lỗi
*Lỗi không phục hồi được với panic!, lỗi phục hồi được với Result, và khi nào dùng cái nào.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 36 | Lỗi không phục hồi được: panic! | 9.1 | Bài học |  |
| 37 | Lỗi phục hồi được: Result | 9.2 | Bài học |  |
| 38 | Chuyển lỗi lên trên: toán tử ? | 9.2 | Bài học | Lỗi "nổi bọt" qua các hàm |
| 39 | Khi nào nên panic! | 9.3 | Bài học |  |
| 40 | Kiểm tra 4 | 7–9 | **Kiểm tra** |  |

### Chương 10: Generic, trait & lifetime
*Viết code dùng chung cho nhiều kiểu, mô tả hành vi chung, và cho compiler biết reference sống bao lâu.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 41 | Kiểu dữ liệu generic | 10.1 | Bài học | Một hàm generic → nhiều bản cụ thể (monomorphization) |
| 42 | Trait: định nghĩa hành vi chung | 10.2 | Bài học |  |
| 43 | Trait bound & impl Trait | 10.2 | Bài học |  |
| 44 | Lifetime: kiểm tra reference | 10.3 | Bài học | Thanh scope của từng reference |
| 45 | Lifetime trong struct, quy tắc lược bỏ, 'static | 10.3 | Bài học |  |

### Chương 11: Viết test tự động
*Viết test, điều khiển cách test chạy, và tổ chức unit test / integration test.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 46 | Cách viết test | 11.1 | Bài học |  |
| 47 | Điều khiển cách chạy test | 11.2 | Bài học |  |
| 48 | Tổ chức test | 11.3 | Bài học |  |
| 49 | Kiểm tra 5 | 10–11 | **Kiểm tra** |  |

### Chương 12: Dự án: công cụ dòng lệnh minigrep
*Tự làm một bản grep thu nhỏ, áp dụng mọi thứ từ chương 7 đến 11.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 50 | minigrep (1): nhận tham số dòng lệnh | 12.1 | Dự án |  |
| 51 | minigrep (2): đọc file | 12.2 | Dự án |  |
| 52 | minigrep (3): tách module & xử lý lỗi | 12.3 | Dự án |  |
| 53 | minigrep (4): thêm tính năng bằng TDD | 12.4 | Dự án | TDD: đỏ → xanh → refactor |
| 54 | minigrep (5): biến môi trường | 12.5 | Dự án |  |
| 55 | minigrep (6): ghi lỗi ra stderr | 12.6 | Dự án |  |

### Chương 13: Closure & iterator
*Các tính năng kiểu lập trình hàm: closure bắt biến, iterator lười, và chúng nhanh đến đâu.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 56 | Closure | 13.1 | Bài học | Capture: borrow / mut borrow / move |
| 57 | Iterator | 13.2 | Bài học | Pipeline lazy: không chạy gì cho tới khi `collect` |
| 58 | Cải tiến minigrep bằng iterator | 13.3 | Dự án |  |
| 59 | Hiệu năng: vòng lặp hay iterator | 13.4 | Bài học |  |
| 60 | Kiểm tra 6 | 12–13 | **Kiểm tra** |  |

### Chương 14: Cargo & crates.io
*Release profile, xuất bản crate, workspace và cài công cụ bằng cargo install.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 61 | Tuỳ chỉnh build với release profile | 14.1 | Bài học |  |
| 62 | Xuất bản crate lên crates.io | 14.2 | Bài học |  |
| 63 | Cargo workspace | 14.3 | Bài học |  |
| 64 | cargo install & lệnh Cargo tự viết | 14.4–14.5 | Bài học |  |

### Chương 15: Smart pointer
*Box, Deref, Drop, Rc, RefCell và vòng tham chiếu gây rò rỉ bộ nhớ.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 65 | Box<T>: dữ liệu trên heap | 15.1 | Bài học | Box trỏ vào heap |
| 66 | Deref: dùng smart pointer như reference | 15.2 | Bài học |  |
| 67 | Drop: dọn dẹp khi hết phạm vi | 15.3 | Bài học | Thứ tự drop |
| 68 | Rc<T>: đếm tham chiếu | 15.4 | Bài học | Bộ đếm tham chiếu tăng/giảm |
| 69 | RefCell<T> & interior mutability | 15.5 | Bài học | Cờ borrow kiểm tra lúc chạy |
| 70 | Vòng tham chiếu & Weak | 15.6 | Bài học | Rò rỉ bộ nhớ do vòng `Rc` |
| 71 | Kiểm tra 7 | 14–15 | **Kiểm tra** |  |

### Chương 16: Concurrency không sợ hãi
*Thread, channel, Mutex/Arc, và Send/Sync giúp compiler chặn data race.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 72 | Thread: chạy code song song | 16.1 | Bài học | Timeline nhiều thread |
| 73 | Channel: truyền dữ liệu giữa các thread | 16.2 | Bài học | Tin nhắn chạy qua kênh |
| 74 | Chia sẻ trạng thái: Mutex & Arc | 16.3 | Bài học | Khoá: ai đang giữ, ai chờ |
| 75 | Send & Sync | 16.4 | Bài học |  |

### Chương 17: Lập trình bất đồng bộ
*Future, async/await, chạy nhiều future, stream, các trait phía sau, và so với thread.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 76 | Future & cú pháp async | 17.1 | Bài học | Executor poll các future |
| 77 | Concurrency với async | 17.2 | Bài học |  |
| 78 | Làm việc với nhiều future | 17.3 | Bài học |  |
| 79 | Stream: chuỗi future | 17.4 | Bài học |  |
| 80 | Các trait phía sau async | 17.5 | Bài học |  |
| 81 | Future, task & thread | 17.6 | Bài học |  |
| 82 | Kiểm tra 8 | 16–17 | **Kiểm tra** |  |

### Chương 18: Lập trình hướng đối tượng
*Rust có hướng đối tượng không, trait object, và một design pattern viết theo hai cách.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 83 | Đặc điểm của ngôn ngữ hướng đối tượng | 18.1 | Bài học |  |
| 84 | Trait object | 18.2 | Bài học | vtable của `dyn Trait` |
| 85 | Cài đặt một design pattern hướng đối tượng | 18.3 | Bài học |  |

### Chương 19: Pattern & matching
*Mọi chỗ dùng được pattern, pattern có thể không khớp, và toàn bộ cú pháp pattern.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 86 | Những chỗ dùng được pattern | 19.1 | Bài học |  |
| 87 | Refutability: pattern có thể không khớp | 19.2 | Bài học |  |
| 88 | Cú pháp pattern | 19.3 | Bài học |  |

### Chương 20: Tính năng nâng cao
*Unsafe Rust, trait / kiểu / hàm nâng cao và macro.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 89 | Unsafe Rust | 20.1 | Bài học |  |
| 90 | Trait nâng cao | 20.2 | Bài học |  |
| 91 | Kiểu nâng cao | 20.3 | Bài học |  |
| 92 | Hàm & closure nâng cao | 20.4 | Bài học |  |
| 93 | Macro | 20.5 | Bài học | Macro "nở" thành code |
| 94 | Kiểm tra 9 | 18–20 | **Kiểm tra** |  |

### Chương 21: Dự án cuối: web server đa luồng
*Tự viết web server từ TCP, chuyển sang thread pool, rồi tắt server êm.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 95 | Web server (1): server đơn luồng | 21.1 | Dự án |  |
| 96 | Web server (2): đa luồng với thread pool | 21.2 | Dự án | Thread pool nhận request |
| 97 | Web server (3): tắt êm & dọn dẹp | 21.3 | Dự án |  |

### Phụ lục (Appendix A–G)
*Tra cứu từ khoá, toán tử; trait derive được; công cụ phát triển; edition; Rust được làm ra thế nào.*

| Bài | Tên | Book | Loại | Diễn hoạt / điểm nhấn |
|---|---|---|---|---|
| 98 | Từ khoá | A | Tra cứu |  |
| 99 | Toán tử & ký hiệu | B | Tra cứu |  |
| 100 | Trait derive được | C | Bài học |  |
| 101 | Công cụ hữu ích: rustfmt, clippy, rust-analyzer | D | Bài học |  |
| 102 | Edition | E | Bài học |  |
| 103 | Rust được làm ra thế nào & nightly | G | Bài học |  |

Thi cuối khoá: sau chương 21.

---

## 5. Kiến trúc kỹ thuật

### 5.1 Stack (đã chốt: Astro + TypeScript, 07/12/2026)

| Phần | Chọn | Lý do |
|---|---|---|
| Khung site | **Astro + TypeScript** | Mỗi bài là dữ liệu bước (`lesson.ts`) + trình chiếu phía trình duyệt; trang vẫn được dựng sẵn thành HTML tĩnh, nhanh, SEO tốt |
| Diễn hoạt | **SVG + TypeScript**, dữ liệu bước khai báo (giống Algo Lab: `steps: [{label, kind, body, note, state}]`) | Một engine dùng cho nhiều bài, thêm bài = thêm dữ liệu |
| Chạy code | **Rust Playground API** (`POST https://play.rust-lang.org/execute`, có chế độ `tests: true`) | Không cần backend. Giai đoạn sau nếu bị giới hạn lượt gọi: tự host `rust-playground` bằng Docker |
| Tiến độ, Bloom, quiz | `localStorage` | Không cần tài khoản |
| Tìm kiếm | Pagefind | Index tĩnh, chạy tốt với tiếng Việt |
| Deploy | Vercel hoặc Cloudflare Pages (từ repo GitHub `rust-tutorial`) | Miễn phí, tự build khi push |

**Đã làm ở P0:** mỗi snippet là một file `.rs` thật cạnh bài học, dòng đầu `// @expect …` khai báo kết quả mong đợi.
Lúc build, snippet được chạy trên Playground, kết quả lưu ở `site/snippet-cache/` và build **lỗi** nếu khác mong đợi.
Việc này thay cho công cụ `tools/check-snippets` dự kiến ở mục 5.4.

*Phương án khác (không chọn):* **mdBook** (công cụ làm Rust Book) nhanh nhất nhưng khó làm diễn hoạt/quiz. **Leptos (Rust → WASM)** "ăn chay" bằng Rust nhưng chậm hơn nhiều khi bạn còn đang học. Khuyến nghị: Astro cho site; sau này viết 1–2 widget bằng Rust/WASM như một bài tập nâng cao.

### 5.2 Cấu trúc repo

```
rust-tutorial/
├── site/                          # Astro + TypeScript
│   ├── src/lessons/               # 02-hello-world/{lesson.ts, *.rs} … mỗi bài một thư mục
│   ├── src/scripts/               # player.ts (điều khiển bước), scenes.ts (cảnh sân khấu), progress.ts
│   ├── src/components/Rail.astro  # cây khoá học
│   ├── src/layouts/App.astro      # khung 3 cột ở mục 3
│   ├── src/lib/                   # playground, snippet-cache, build-lesson, rustc-error
│   └── snippet-cache/             # output thật của từng snippet (commit)
├── exercises/                     # (tab Luyện tập) Cargo workspace: mỗi bài một crate có test
├── solutions/                     # lời giải, CI chạy `cargo test`
└── docs/plan.md
```

### 5.3 Dữ liệu một bài (`lesson.ts`)

```ts
{
  slug: '11-move-clone-copy', number: 11, title: 'Move, clone, Copy', book: 'ch04-01-what-is-ownership',
  snippets: { moveString: { file: 'main.rs', src: moveString } },   // import ./move-string.rs?raw
  steps: [
    { title: 's2 = s1', kind: 'concept', body: ['...'], note: { kind: 'warn', text: '...' },
      code: { snippet: 'moveString', lines: [3] },
      scene: { type: 'memory', /* trạng thái stack/heap */ } },
  ],
}
```

### 5.4 Kiểm soát chất lượng code (rất quan trọng)

Mỗi đoạn code trong bài gắn nhãn, giống hệ Ferris của Rust Book:
`ok` · `compile_fail(E0382)` · `panics` · `wrong_output`

CI (GitHub Actions) mỗi lần push:
1. `tools/check-snippets` compile mọi đoạn code và **so kết quả với nhãn** (`compile_fail` phải fail đúng mã lỗi).
2. `cargo test` trên `solutions/`: lời giải phải pass. Trên `exercises/`: đề phải compile.
3. Build Astro, kiểm tra link hỏng.

→ Không bao giờ có code mẫu sai trên site. Công cụ này viết bằng Rust, cũng là một bài tập thực tế cho bạn.

---

## 6. Lộ trình làm (theo giai đoạn)

| Giai đoạn | Làm gì | Xong khi |
|---|---|---|
| **P0: Nền móng** | Khởi tạo Astro, design system (màu, chữ, sáng/tối), layout bài học, `RunnableCode`, `KeyPoints`, `WatchOut`, `CompilerError` | Một trang mẫu chạy được code Rust qua Playground |
| **P1: Bài thử nghiệm** | Làm **trọn vẹn 1 bài: Bài 15 (move/clone/Copy)** dạng trình chiếu với cảnh `memory` (stack/heap) | Tự học thử, nhờ 1–2 người đọc, chỉnh template. **Chốt template trước khi nhân bản** |
| **P2: MVP** | Chương 1–4 (bài 1–20) + Dự án đoán số + Kiểm tra 1–2 + trang tiến độ + tìm kiếm + CI kiểm code | Deploy công khai bản beta |
| **P3** | Chương 5–9 (bài 21–40), visual: enum layout, Vec capacity, UTF-8, `?` | |
| **P4** | Chương 10–13 (bài 41–60) + Dự án minigrep, visual: lifetime, closure capture, iterator pipeline | |
| **P5** | Chương 14–17 (bài 61–82), visual: Rc/RefCell, thread, channel, mutex, executor | |
| **P6** | Chương 18–21 + Dự án web server + Phụ lục (bài 83–103) + thi cuối | Bản 1.0 |
| **Sau 1.0** | Chứng nhận, tự host Playground, widget Rust/WASM, bản tiếng Anh | |

Nhịp gợi ý: **2–3 bài/tuần**, khớp với nhịp tự học Rust Book của bạn: đọc chương → hiểu → viết bài dạy chương đó.

---

## 7. Quyết định cần bạn chốt

1. ~~**Stack**~~: đã chốt Astro + TypeScript.
2. **Nội dung**: viết lại bằng lời mình theo thứ tự Book (khuyến nghị) hay dịch sát?
3. **Repo**: site nằm chung repo `rust-tutorial` (khuyến nghị, cùng `exercises/`) hay tách riêng?
4. **Tên miền / thương hiệu**: tên site, có linh vật riêng không (không dùng lại Ferris làm logo chính nếu muốn nhận diện riêng)?
5. ~~**Hosting**~~: đã chốt GitHub Pages (07/12/2026), deploy bằng `.github/workflows/deploy.yml` khi push lên `main`: https://tuansonhq.github.io/rust-tutorial/

Sau khi chốt: cập nhật `CLAUDE.md` và `.claude/rules/project-structure.md` cho đúng cấu trúc mới (hiện đang mô tả một Cargo project đơn), rồi bắt đầu P0.
