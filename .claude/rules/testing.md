# Testing

- Unit test đặt cùng file trong `#[cfg(test)] mod tests { use super::*; ... }`.
- Integration test đặt trong `tests/`, chỉ dùng public API của crate.
- Doc test: ví dụ trong `///` của item public phải chạy được (`cargo test --doc`).
- Tên test mô tả hành vi: `returns_none_when_list_is_empty`, `parse_fails_on_negative_number`.
- Cấu trúc Arrange → Act → Assert. Mỗi test kiểm tra một hành vi.
- Test cả nhánh lỗi: `assert!(matches!(result, Err(AppError::NotFound(_))))`, `#[should_panic(expected = "...")]` cho panic.
- Sửa bug → thêm test tái hiện bug trước, rồi mới sửa.
- Async test: `#[tokio::test]`.
- Property-based test (tuỳ chọn): `proptest` cho hàm thuần.
- Lệnh chuẩn: `cargo test` (tất cả), `cargo test <tên>` (lọc), `cargo test -- --nocapture` (xem output).
- Không bao giờ xoá hoặc `#[ignore]` test để "cho pass" mà không được đồng ý.
