# rust-tutorial (learn-rust)

Dự án học Rust **và** website dạy Rust tiếng Việt (`site/`, Astro + TypeScript, dạng trình chiếu từng bước). Người dùng đang học Rust, giao tiếp bằng tiếng Việt.
Kế hoạch website: `docs/plan.md`. Cách viết bài học: `site/README.md`.

## Cách làm việc với người học
- Trả lời bằng tiếng Việt, giữ thuật ngữ kỹ thuật bằng tiếng Anh (ownership, borrow, lifetime, trait...).
- Khi sửa lỗi compile: giải thích *vì sao* compiler báo lỗi, không chỉ đưa code đã sửa.
- Ưu tiên giải pháp idiomatic hơn giải pháp "cho qua" (`clone()`, `unwrap()`, `unsafe`).
- Khi giới thiệu khái niệm mới: ví dụ tối thiểu chạy được + 1–2 bài tập nhỏ.

## Lệnh thường dùng

Website (chạy trong `site/`):
```bash
npm run dev        # dev server http://localhost:4321/rust-tutorial/ (hoặc: npx astro dev --background)
npm run build      # build tĩnh; chạy snippet trên Rust Playground, lỗi nếu khác @expect
npm run check      # type check
```

Rust (exercises/, khi có):
```bash
cargo check                                  # kiểm tra nhanh
cargo run                                    # chạy binary
cargo run --example <tên>                    # chạy ví dụ trong examples/
cargo test                                   # chạy test
cargo clippy --all-targets -- -D warnings    # lint
cargo fmt                                    # format
```

## Toolchain
- Rust 1.100 (stable), edition 2024. Node 26, Astro 7.
- Máy dev không có AVX2: Astro dùng compiler WASM qua `site/scripts/cpu-compat.mjs`. Đừng xoá script này.

## Quy tắc viết bài học (site/)
- **Cách dạy: trình chiếu từng bước** như Algo Lab / Protocol Explorer (sân khấu diễn hoạt + thẻ bước + dải bước).
  KHÔNG làm dạng bài viết cuộn dài kiểu Mèo Ham Học: người dùng đã từ chối rõ ràng.
- Bài học = `site/src/lessons/NN-slug/lesson.ts` + các file `.rs`. Mỗi bước: 1–3 câu, một ý, có `scene` cho sân khấu.
- Mọi đoạn code Rust là file `.rs` riêng có dòng đầu `// @expect ...`.
- Output/lỗi compiler nêu trong lời dẫn phải khớp output thật trong `site/snippet-cache/` (đọc cache để kiểm tra, đừng đoán).
- Sau phần bài học, mỗi bài thêm (tuỳ bài) **Bẫy lỗi**, **Trắc nghiệm nhanh** (4 câu) và **Bài tập thực hành** (1–5 bài), cùng trong trình chiếu (xem `site/README.md`).
- Viết lại bằng lời của mình theo thứ tự Rust Book, không dịch nguyên văn; mỗi bài có `book` trỏ về mục gốc.
- Học cách dạy của Algo Lab / Protocol Explorer nhưng không sao chép hình vẽ, màu sắc, thương hiệu của họ; không sao chép quiz của bản Rust Book tương tác (Brown).

## Rules (bắt buộc tuân theo)
Chi tiết trong `.claude/rules/`:
- @.claude/rules/project-structure.md
- @.claude/rules/code-style.md
- @.claude/rules/error-handling.md
- @.claude/rules/testing.md
- @.claude/rules/security.md
- @.claude/rules/api-conventions.md
- @.claude/rules/database.md
- @.claude/rules/git-workflow.md

## Commands / Skills / Agents
- `/review [path]` — review code (agent `rust-reviewer`)
- `/fix-issue <lỗi>` — phân tích & sửa lỗi
- `/deploy [bin]` — quality gates + build release (skill `deploy`)
- Skill `security-review` — audit bảo mật
- Agent `rust-mentor` — giải thích khái niệm Rust kèm ví dụ
