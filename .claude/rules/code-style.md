# Code Style

- Format bằng `cargo fmt` (rustfmt mặc định). Không tranh luận về format.
- Code phải sạch `cargo clippy --all-targets -- -D warnings`. Nếu cần `#[allow(clippy::...)]` thì ghi comment lý do.
- Edition: 2024.
- Ưu tiên code idiomatic:
  - Iterator (`map`, `filter`, `collect`) thay cho vòng lặp index thủ công khi rõ ràng hơn.
  - `match` / `if let` / `let else` thay cho `unwrap` kiểm tra thủ công.
  - Pattern matching và destructuring thay cho truy cập field lặp đi lặp lại.
  - `?` để propagate lỗi.
- Tránh `.clone()` không cần thiết — hiểu rõ ownership trước khi clone.
- Hàm ngắn, một nhiệm vụ. File quá ~400 dòng → tách module.
- Import: nhóm theo `std` → crate ngoài → `crate::`; không dùng glob import (`use foo::*`) trừ prelude và `use super::*` trong test.
- Comment giải thích *tại sao*, không giải thích *cái gì*. Đây là dự án học: được phép thêm comment `// NOTE(learn):` giải thích khái niệm Rust.
- Không để lại `dbg!`, `println!` debug, `todo!()` trong code đã hoàn thành.
