# API Conventions (public API của crate / module)

- Tuân theo [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/).
- Đặt tên: `snake_case` cho hàm/biến/module, `UpperCamelCase` cho type/trait, `SCREAMING_SNAKE_CASE` cho const/static.
- Conversion: `as_` (rẻ, borrow), `to_` (tốn kém, tạo mới), `into_` (tiêu thụ `self`).
- Constructor: `new()`; nhiều tham số tuỳ chọn → Builder pattern; có giá trị mặc định hợp lý → `impl Default`.
- Tham số nhận borrow khi có thể: `&str` thay vì `&String`, `&[T]` thay vì `&Vec<T>`, hoặc `impl AsRef<str>` / `impl Into<String>`.
- Hàm có thể lỗi trả về `Result<T, E>` — không panic trong public API (xem `error-handling.md`).
- Type public nên derive các trait phổ biến khi hợp lý: `Debug`, `Clone`, `PartialEq`, `Eq`, `Hash`, `Default`.
- Chỉ `pub` những gì cần thiết; mặc định private, dùng `pub(crate)` cho nội bộ crate.
- Mọi item `pub` phải có doc comment `///`, có ví dụ `# Examples` nếu không hiển nhiên.
- HTTP API (nếu có, vd. axum/actix): REST, JSON `camelCase` qua `#[serde(rename_all = "camelCase")]`, trả lỗi dạng `{ "error": { "code", "message" } }`.
