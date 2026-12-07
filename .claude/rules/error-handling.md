# Error Handling

- Lỗi có thể phục hồi → `Result<T, E>`; lỗi lập trình (bug, invariant bị vi phạm) → `panic!`.
- **Library code** (`src/lib.rs`, module): định nghĩa error enum riêng với `thiserror`:
  ```rust
  #[derive(Debug, thiserror::Error)]
  pub enum AppError {
      #[error("not found: {0}")]
      NotFound(String),
      #[error(transparent)]
      Io(#[from] std::io::Error),
  }
  ```
- **Binary / main / script**: dùng `anyhow::Result` và `.context("...")` để thêm ngữ cảnh.
- Propagate bằng `?`. Không nuốt lỗi (`let _ = ...`, `.ok()`) nếu không có lý do được comment.
- `unwrap()` / `expect()`:
  - Cấm trong library code và đường xử lý input người dùng.
  - Được phép trong test, ví dụ, và khi chắc chắn không fail — khi đó dùng `expect("lý do vì sao không thể fail")`.
- Tránh indexing có thể panic (`v[i]`) với dữ liệu bên ngoài → dùng `.get(i)`.
- Thông báo lỗi: chữ thường, không dấu chấm cuối, mô tả cụ thể (`"failed to read config file"`).
