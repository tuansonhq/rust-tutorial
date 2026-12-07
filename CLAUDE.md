# learn-rust

Dự án học Rust. Người dùng đang học, giao tiếp bằng tiếng Việt.

## Cách làm việc với người học
- Trả lời bằng tiếng Việt, giữ thuật ngữ kỹ thuật bằng tiếng Anh (ownership, borrow, lifetime, trait...).
- Khi sửa lỗi compile: giải thích *vì sao* compiler báo lỗi, không chỉ đưa code đã sửa.
- Ưu tiên giải pháp idiomatic hơn giải pháp "cho qua" (`clone()`, `unwrap()`, `unsafe`).
- Khi giới thiệu khái niệm mới: ví dụ tối thiểu chạy được + 1–2 bài tập nhỏ.

## Lệnh thường dùng
```bash
cargo check                                  # kiểm tra nhanh
cargo run                                    # chạy binary
cargo run --example <tên>                    # chạy ví dụ trong examples/
cargo test                                   # chạy test
cargo clippy --all-targets -- -D warnings    # lint
cargo fmt                                    # format
```

## Toolchain
- Rust 1.100 (stable), edition 2024.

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
