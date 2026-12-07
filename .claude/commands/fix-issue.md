---
description: Phân tích và sửa một lỗi (compile error, panic, test fail, bug logic)
argument-hint: "<mô tả lỗi hoặc dán thông báo lỗi>"
---

Sửa lỗi sau: $ARGUMENTS

Quy trình:
1. Tái hiện lỗi (`cargo build` / `cargo test` / `cargo run`) và đọc kỹ thông báo của compiler (`rustc --explain EXXXX` nếu có mã lỗi).
2. Xác định nguyên nhân gốc — giải thích bằng tiếng Việt khái niệm Rust liên quan (ownership, borrow, lifetime, trait bound...).
3. Sửa tối thiểu, đúng nguyên nhân gốc. Không dùng `.clone()`, `unwrap()` hay `unsafe` chỉ để "cho qua" compiler trừ khi giải thích được vì sao hợp lý.
4. Thêm/ cập nhật test tái hiện lỗi (xem `.claude/rules/testing.md`).
5. Chạy lại `cargo clippy --all-targets -- -D warnings` và `cargo test`, báo kết quả thật.
