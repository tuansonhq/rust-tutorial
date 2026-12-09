# Website Học Rust

Website học Rust tiếng Việt dạng **trình chiếu từng bước** (cách dạy của Algo Lab / Protocol Explorer):
sân khấu diễn hoạt ở giữa, thẻ bước bên phải, dải bước bên dưới, phím ← → để đi. Dựng bằng Astro + TypeScript.
Kế hoạch: [`../docs/plan.md`](../docs/plan.md).

## Chạy

```bash
npm install
npm run dev       # http://localhost:4321/rust-tutorial/
npm run build     # dựng site tĩnh vào dist/ (gọi Rust Playground cho snippet mới)
npm run check     # kiểm tra kiểu
```

## Viết một bài học

Mỗi bài là một thư mục trong `src/lessons/`:

```
src/lessons/02-hello-world/
├── lesson.ts          # danh sách bước (LessonDef, xem src/lessons/types.ts)
├── hello.rs           # mỗi đoạn code là một file .rs thật
└── typo-macro.rs
```

Một bước gồm:

| Trường | Ý nghĩa |
|---|---|
| `title`, `kind` | Tên bước và loại (Khái niệm, Vấn đề, Lỗi, Đọc lỗi, Kết quả, Cẩn thận, Tóm tắt…) |
| `body` | 1–3 câu ngắn. Hỗ trợ `` `code` ``, `**đậm**`, `*nghiêng*` |
| `note` | Ô "Để ý" / "Cẩn thận" / "Mẹo" |
| `code` | Snippet hiện ở thẻ code và các dòng được làm sáng |
| `scene` | Trạng thái sân khấu: `pipeline` (main.rs → rustc → file chạy được → terminal), `error` (lỗi/cảnh báo rustc thật, sáng từng phần; `cmd` đổi lệnh trên thanh terminal), `format` (placeholder → giá trị), `cargo` (cây thư mục + terminal chạy lệnh cargo), `io` (chương trình đang chạy: terminal kể cả chữ người dùng gõ, biến trong bộ nhớ (`let`/`const`, bị che, trong khối con, hết scope), lời gọi và `Result` của nó; `output` + `upto` lấy stdout thật của snippet thay vì viết tay, `panic` in tiếp stderr thật của snippet `@expect panics`; biến có `bytes` thì vẽ số byte nó chiếm), `scope` (std, prelude và `use`), `match` (giá trị đi qua từng arm: không khớp / khớp / bỏ qua), `ints` (bảng các kiểu số nguyên, `focus` làm sáng kiểu, `ranges` hiện MIN … MAX), `bits` (một số `u8`/`i8` thành 8 ô bit; `carry` hiện bit thứ 9 tràn ra ngoài, `outcome` là kết luận), `boxes` (tuple/array thành dãy ô có vị trí; `pick` làm sáng ô được lấy, `binds` hiện biến nhận giá trị dưới ô, `outside` hiện ô không tồn tại khi index vượt độ dài, `output` in stdout thật của snippet), `calls` (ngăn xếp lời gọi hàm: mỗi khung là một hàm với biến riêng, `flow` là mũi tên gọi / trả về, terminal lấy stdout thật), `expr` (tách đoạn code thành statement và expression, expression kèm giá trị), `roadmap` (các chương của khoá học lấy từ curriculum, `focus` làm sáng chương), `comments` (code bạn viết với comment tô màu, cạnh code compiler thấy; `run` hiện stdout thật), `branch` (chuỗi if / else if / else: xét điều kiện từ trên xuống, điều kiện ra true hay false, nhánh nào chạy; `bind` hiện biến nhận giá trị của `if`, `output` in stdout thật), `loop` (vòng lặp đang chạy: đầu vòng lặp, vòng thứ mấy, `outer` cho vòng lồng ngoài, `check` là điều kiện vừa xét, `items` là phần tử của `for`, `event` là quay lại / break / continue / thoát; biến và terminal như cảnh `io`, dòng `key` là phím tắt như `^C`), `memory` (bộ nhớ lúc chạy: `stack` là các khung hàm với biến, `heap` và `binary` là các khối ký tự; biến có `ptr` thì vẽ mũi tên tới khối (`offset` để trỏ vào giữa) hoặc tới biến khác; `ptr` có `len` mà không có `cap` là slice: dưới khối có thêm thanh đánh dấu các ô slice phủ, kèm tên biến; `state` của biến: moved / gone / new / changed, của khối: new / freed; `event` là dải chú thích), `borrows` (thời gian sống của các reference tới cùng một giá trị: code của `snippet` từ dòng `lines[0]` tới `lines[1]`, mỗi reference trong `refs` là một cột với thanh từ `from` (tạo ra) tới `to` (dùng lần cuối), `mut` cho `&mut`; ở dòng `at` đếm `&` và `&mut` còn sống và báo luật mượn được hay lỗi; `error` tô dòng compiler báo lỗi) |
| `facts` | Bảng thông tin nhỏ (tuỳ chọn) |

Cảnh mới: thêm kiểu vào `Scene` trong `types.ts` và hàm dựng trong `src/scripts/scenes.ts`.

Output trong cảnh `cargo` và `io` viết tay trong `lesson.ts`, nên phải là output thật chạy trên máy (Playground không chạy được lệnh cargo, cũng không nhập được từ bàn phím). Ghi chú điều đó ở đầu `lesson.ts`.

### Bước thử thách

Mỗi bài nên có 1–2 bước `kind: 'challenge'` ở chỗ quan trọng. Sân khấu thành ô sửa code, người học bấm **Chạy**
(code chạy thật trên Rust Playground), làm đúng thì nút **Tiếp** mới mở (có nút "Bỏ qua" để không bị kẹt).

```ts
scene: {
  type: 'challenge',
  goal: 'Dùng placeholder `{ten}` và `{tuoi}` để in ra đúng dòng bên dưới.',
  starter: 'formatStart',     // snippet đưa vào ô sửa lúc đầu
  solution: 'formatSolution', // snippet lời giải, phải là @expect ok
  hints: [                    // mở dần từng cái khi bấm "💡 Gợi ý"
    'Chỉ cần sửa **chuỗi** trong `println!` ở dòng 6.',          // 1. hướng nghĩ
    'Placeholder là tên biến trong ngoặc nhọn: `{ten}`.',          // 2. khái niệm cần dùng
    'Chuỗi cần có dạng `"{ten} năm nay ... tuổi."`.',             // 3. gần như đáp án
  ],
},
```

Viết gợi ý từ **chung chung → cụ thể**: gợi ý đầu chỉ hướng nghĩ, gợi ý cuối gần như đáp án. Nếu gợi ý nhắc tới
thông báo của rustc thì phải khớp output thật (chạy thử trên Playground, đừng đoán). Nút "Xem lời giải" chỉ hiện
khi đã xem hết gợi ý hoặc chạy sai 2 lần.

Đáp án là **stdout thật của snippet lời giải**, so từng dòng (bỏ khoảng trắng cuối dòng). Build báo lỗi nếu lời giải
không chạy được, hoặc code ban đầu đã in đúng đáp án sẵn.

### Bẫy lỗi, trắc nghiệm, bài tập (tuỳ bài)

Sau phần bài học, `lesson.ts` có thể thêm 3 phần. Bài nào hợp phần nào thì thêm phần đó. Player nối chúng vào cùng một trình chiếu, theo thứ tự
**Bài học → Bẫy lỗi → Trắc nghiệm → Bài tập**, và dải bước có nhãn để nhảy tới từng phần:

| Trường | Nội dung | Ghi chú |
|---|---|---|
| `pitfalls: Step[]` | Lỗi người học hay mắc, mỗi bẫy một bước `kind: 'pitfall'` | Dùng cảnh `error` với snippet sai thật (`@expect compile_fail E0xxx`). Lời dẫn phải khớp output trong `snippet-cache/` |
| `quiz: QuizQuestion[]` | Trắc nghiệm nhanh, thường 4 câu | Mỗi câu đúng **1** đáp án `correct: true`, **mọi** đáp án có `why`. Câu hỏi "in ra gì?" thì gắn `code` và đáp án phải khớp stdout thật. Tự viết, không lấy quiz của bản Brown |
| `exercises: Step[]` | Bài tập thực hành 1–5 bài, `kind: 'exercise'` | Bắt buộc cảnh `challenge` (starter, solution, hints) để chấm được |

Xong bài (chấm xanh ở cây khoá học) tính khi học hết **phần bài học**; ba phần sau là luyện thêm.

### Sân chơi

Thẻ code có nút **Thử sửa ↗**: mở khung trượt để sửa và chạy snippet đang xem, không ảnh hưởng bài học.
Không cần khai báo gì thêm trong `lesson.ts`.

### Snippet `.rs`

Dòng đầu file khai báo kết quả mong đợi (bị ẩn khi hiển thị):

| Chỉ thị | Ý nghĩa |
|---|---|
| `// @expect ok` | Chạy thành công |
| `// @expect compile_fail` hoặc `// @expect compile_fail E0382` | Không compile (đúng mã lỗi nếu có ghi) |
| `// @expect panics` | Compile được nhưng panic khi chạy |
| `// @test` | Chạy bằng `cargo test` |
| `// @stdin` | Chương trình đọc bàn phím (Playground không nhập được, có thể lặp mãi): chỉ kiểm tra biên dịch, đi với `@expect ok` hoặc `compile_fail`; ẩn nút "Thử sửa", không dùng làm thử thách |

Lúc build, mỗi snippet chạy trên Rust Playground một lần, kết quả lưu trong `snippet-cache/` (**commit thư mục này**).
Output trên terminal và thông báo lỗi trên sân khấu lấy từ đó, không viết tay. Kết quả khác `@expect` → **build lỗi**
(`SNIPPET_STRICT=0` để chỉ cảnh báo).

## Ghi chú máy dev

- CPU không có AVX2: `scripts/cpu-compat.mjs` chuyển Astro compiler sang bản WebAssembly (tự chạy trước install/dev/build/check).
- Repo nằm trên phân vùng `fuseblk` (NTFS) không có inotify: `astro.config.mjs` bật `usePolling` để dev server thấy file thay đổi.
