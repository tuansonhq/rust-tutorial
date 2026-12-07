---
description: Review code Rust hiện tại (file, module hoặc toàn bộ thay đổi)
argument-hint: "[đường dẫn file/thư mục, mặc định: toàn bộ src/]"
---

Dùng subagent `rust-reviewer` để review: $ARGUMENTS

(Nếu không có tham số: review toàn bộ `src/`.)

Đối chiếu với các rule trong `.claude/rules/` (đặc biệt code-style, error-handling, testing, security).
Trình bày kết quả theo mức độ: 🔴 Bug · 🟠 Nên sửa · 🟡 Gợi ý idiomatic.
Mỗi mục kèm giải thích ngắn khái niệm Rust liên quan để người học hiểu.
Không tự sửa code trừ khi được yêu cầu.
