# Database

Áp dụng khi bài tập/dự án có dùng database.

- Thư viện ưu tiên: `sqlx` (async, kiểm tra query lúc compile) với SQLite cho bài học, PostgreSQL cho dự án thật. `diesel` nếu cần ORM.
- Luôn dùng query có tham số (`sqlx::query!("... WHERE id = $1", id)`) — **tuyệt đối không** nối chuỗi SQL với input người dùng.
- Migration đặt trong `migrations/`, tạo bằng `sqlx migrate add <tên>`; không sửa migration đã chạy, tạo migration mới.
- Connection string lấy từ biến môi trường `DATABASE_URL` (file `.env`, không commit).
- Dùng connection pool (`PgPool`/`SqlitePool`), truyền qua state, không tạo connection mới mỗi request.
- Map row vào struct với `#[derive(sqlx::FromRow)]`.
- Nhiều thao tác ghi liên quan → dùng transaction (`pool.begin()` … `tx.commit()`).
- Tên bảng/cột: `snake_case`, bảng số nhiều (`users`, `orders`).
- Test DB dùng `#[sqlx::test]` hoặc SQLite in-memory.
