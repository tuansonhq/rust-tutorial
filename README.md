# learn-rust

Kho học Rust: ví dụ, bài tập và ghi chú theo chủ đề.

## Yêu cầu
- Rust stable (cài qua [rustup](https://rustup.rs)): `rustup update stable`

## Bắt đầu
```bash
cargo run                     # chạy chương trình chính
cargo run --example <tên>     # chạy một ví dụ trong examples/
cargo test                    # chạy test
```

## Lộ trình
- [ ] Biến, kiểu dữ liệu, hàm, control flow
- [ ] Ownership, borrowing, slices
- [ ] Struct, enum, pattern matching
- [ ] Module, crate, package
- [ ] Collections (Vec, String, HashMap)
- [ ] Error handling (`Result`, `?`, `thiserror`, `anyhow`)
- [ ] Generics, traits, lifetimes
- [ ] Closures, iterators
- [ ] Smart pointers (`Box`, `Rc`, `RefCell`, `Arc`)
- [ ] Concurrency, async/await (tokio)

## Cấu hình AI agent
Thư mục `.claude/` chứa rules, commands, skills và agents cho Claude Code — xem `CLAUDE.md`.
