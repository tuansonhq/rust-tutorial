# Project Structure

Cargo workspace chuẩn cho dự án học Rust:

```
learn-rust/
├── Cargo.toml            # workspace hoặc package gốc
├── Cargo.lock
├── src/
│   ├── main.rs           # entry point binary (mỏng, gọi vào lib)
│   ├── lib.rs            # logic chính, khai báo module
│   └── <module>/         # module lớn: mod.rs hoặc <module>.rs + thư mục con
├── examples/             # ví dụ chạy được: cargo run --example <tên>
│   └── 01_ownership.rs
├── exercises/            # (tuỳ chọn) bài tập theo chủ đề, mỗi bài một crate trong workspace
├── tests/                # integration test
├── benches/              # benchmark (criterion)
├── notes/                # ghi chú học tập .md theo chủ đề
└── .claude/              # cấu hình AI agent
```

Quy tắc:
- `main.rs` chỉ parse args + gọi hàm trong `lib.rs` → logic test được.
- Module dùng style mới: `src/foo.rs` + `src/foo/bar.rs` (không bắt buộc `mod.rs`).
- Ví dụ/bài học đánh số theo thứ tự học: `01_variables`, `02_ownership`, `03_structs`...
- Khi workspace nhiều crate: khai báo dependency chung ở `[workspace.dependencies]`.
