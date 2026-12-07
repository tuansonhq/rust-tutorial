# Security

- Không hard-code secret (token, password, API key). Đọc từ biến môi trường / `.env` (crate `dotenvy`); `.env` không được commit.
- Không đọc, in ra hay gửi nội dung `.env`, khoá SSH, credential lên bất kỳ dịch vụ nào.
- `unsafe`:
  - Tránh hoàn toàn trong dự án học, trừ bài học riêng về `unsafe`.
  - Nếu dùng: mỗi block phải có comment `// SAFETY:` giải thích invariant đảm bảo an toàn.
- Validate mọi input bên ngoài (CLI args, file, network, env). Dùng type mạnh (newtype) thay cho `String` thô khi có ràng buộc.
- SQL: chỉ query có tham số (xem `database.md`). Command: dùng `std::process::Command` với args riêng, không qua shell với chuỗi nối.
- Path từ input người dùng: chống path traversal (`..`), canonicalize và kiểm tra nằm trong thư mục cho phép.
- Integer: dùng `checked_*` / `saturating_*` khi xử lý số từ input để tránh overflow.
- Dependency: hạn chế crate mới; kiểm tra bằng `cargo audit` (và `cargo deny` nếu có). Hỏi trước khi `cargo add`.
- Log không chứa dữ liệu nhạy cảm.
