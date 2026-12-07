# Git Workflow

- Branch: `main` luôn build được. Làm việc trên branch `feat/<tên>`, `fix/<tên>`, `learn/<chủ-đề>`.
- Commit theo Conventional Commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.
  - Ví dụ: `feat(ownership): add borrowing exercises`.
- Mỗi commit nhỏ, một mục đích, và phải pass `cargo fmt --check && cargo clippy -- -D warnings && cargo test`.
- **Commit `Cargo.lock`** cho binary/app.
- Không commit: `target/`, `.env`, `settings.local.json`, `CLAUDE.local.md` (đã có trong `.gitignore`).
- Claude chỉ commit/push khi được yêu cầu rõ ràng; không bao giờ `push --force` lên `main`.
