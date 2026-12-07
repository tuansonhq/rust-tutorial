---
description: Build bản release và chuẩn bị binary để chạy/phân phối
argument-hint: "[tên binary hoặc target, tuỳ chọn]"
---

Dùng skill `deploy` để build release cho: $ARGUMENTS

Trước khi build bắt buộc chạy và phải pass:
1. `cargo fmt --check`
2. `cargo clippy --all-targets -- -D warnings`
3. `cargo test`

Nếu bước nào fail: dừng lại, báo lỗi, không build tiếp.
Kết thúc: báo đường dẫn binary trong `target/release/` và kích thước file.
