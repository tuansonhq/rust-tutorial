---
name: deploy
description: Build an optimized release binary of this Rust project after quality gates (fmt, clippy, test). Use when the user asks to deploy, release, ship or build for production.
---

# Deploy / Release Rust binary

## 1. Quality gates (dừng nếu fail)
```bash
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## 2. Build release
```bash
cargo build --release            # hoặc: --bin <tên> nếu có nhiều binary
```
Cross-compile (nếu người dùng yêu cầu target khác):
```bash
rustup target add <target>       # vd. x86_64-unknown-linux-musl (binary tĩnh)
cargo build --release --target <target>
```

## 3. Tối ưu kích thước (gợi ý, chỉ thêm khi được đồng ý)
```toml
[profile.release]
lto = true
codegen-units = 1
strip = true
panic = "abort"
```

## 4. Báo cáo
- Đường dẫn binary: `target/release/<tên>` (hoặc `target/<target>/release/<tên>`)
- Kích thước: `ls -lh`
- Version trong `Cargo.toml`

Không tự `cargo publish`, không push tag, không upload lên server nếu người dùng chưa yêu cầu rõ ràng.
