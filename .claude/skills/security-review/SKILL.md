---
name: security-review
description: Security audit of Rust code and dependencies — unsafe blocks, panics on untrusted input, injection, secrets, vulnerable crates. Use when the user asks for a security review or before a release.
---

# Security Review (Rust)

Đối chiếu với `.claude/rules/security.md`. Các bước:

## 1. Dependencies
```bash
cargo audit          # cài: cargo install cargo-audit
cargo tree -d        # dependency trùng lặp
```
Nếu chưa cài `cargo-audit`, hỏi người dùng trước khi cài.

## 2. Quét code
Tìm và đánh giá từng chỗ:
- `unsafe` — có comment `// SAFETY:` hợp lệ không?
- `unwrap()`, `expect()`, `panic!`, indexing `[...]` trên dữ liệu từ bên ngoài → DoS bằng panic.
- Chuỗi SQL được `format!` / nối chuỗi → SQL injection.
- `Command::new("sh").arg("-c")` với input người dùng → command injection.
- Path từ input không kiểm tra `..` → path traversal.
- Phép toán số học trên input không dùng `checked_*` → overflow (panic ở debug, wrap ở release).
- Secret hard-code: grep `password|secret|token|api_key` (không phân biệt hoa thường).
- Deserialize dữ liệu không tin cậy không giới hạn kích thước.

## 3. Báo cáo
Bảng: **Mức độ** (Critical/High/Medium/Low) · **Vị trí** file:line · **Vấn đề** · **Cách sửa**.
Chỉ báo cáo những gì đã xác minh; ghi rõ mục nào chưa kiểm tra được (vd. thiếu `cargo-audit`).
