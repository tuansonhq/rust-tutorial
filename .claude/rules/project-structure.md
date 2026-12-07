# Project Structure

Repo `rust-tutorial` gồm website dạy Rust và phần code Rust (bài tập, công cụ):

```
learn-rust/
├── site/                          # Website (Astro 7 + TypeScript), trình chiếu từng bước
│   ├── src/lessons/               # Mỗi bài một thư mục: NN-slug/lesson.ts + *.rs; types.ts, index.ts
│   ├── src/scripts/               # player.ts (điều khiển bước), scenes.ts (cảnh sân khấu), progress.ts
│   ├── src/components/Rail.astro  # Cây khoá học bên trái
│   ├── src/layouts/App.astro      # Khung 3 cột: rail | sân khấu + dải bước | thẻ bước + thẻ code
│   ├── src/pages/bai/[slug].astro # Trang bài học
│   ├── src/lib/                   # playground, snippet, snippet-cache, build-lesson, rustc-error, text
│   ├── src/data/curriculum.ts     # Lộ trình 103 bài, bám mục lục Rust Book (khớp docs/plan.md mục 4)
│   ├── src/styles/global.css      # Design tokens sáng/tối
│   ├── snippet-cache/             # Kết quả Playground của snippet (commit vào git)
│   └── scripts/cpu-compat.mjs     # Fallback WASM cho CPU không có AVX2
├── exercises/                     # (P1+) Cargo workspace, mỗi bài một crate có test
├── solutions/                     # (P1+) Lời giải, CI chạy cargo test
├── docs/plan.md                   # Kế hoạch website
└── .claude/                       # Cấu hình AI agent
```

Quy tắc:
- Thư mục bài học (`src/lessons/`) đặt tên `NN-slug` (số bài 2 chữ số + slug không dấu), slug trở thành URL `/bai/NN-slug/`.
- `number` trong `lesson.ts` phải khớp số bài trong `src/data/curriculum.ts`. Chương trong curriculum = chương của Rust Book; thêm/bớt bài phải giữ nguyên tắc mỗi mục con của sách có ít nhất một bài.
- Snippet Rust đặt tên mô tả nội dung (`move-string.rs`, `borrow-twice.rs`), mỗi file một chương trình hoàn chỉnh.
- Code Rust trong `exercises/` theo các rule Rust còn lại (code-style, error-handling, testing).
- Cảnh sân khấu mới: thêm kiểu vào `Scene` (`src/lessons/types.ts`) và hàm dựng trong `src/scripts/scenes.ts`.
- Bài mới tự xuất hiện nhờ `import.meta.glob` trong `src/lessons/index.ts`.
