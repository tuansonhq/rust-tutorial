// Tên site tạm thời: đổi ở đây khi đã chốt thương hiệu.
export const SITE = {
  name: 'Học Rust',
  tagline: 'Học Rust bằng tiếng Việt, từng bước một',
  description:
    'Khoá học Rust miễn phí bằng tiếng Việt, đi theo The Rust Programming Language: diễn hoạt bộ nhớ từng bước, code chạy ngay trên trang, bài tập chấm bằng test.',
  bookBase: 'https://doc.rust-lang.org/stable/book/',
  repo: 'https://github.com/tuansonhq/rust-tutorial',
};

/**
 * Đường dẫn trong site, có gắn tiền tố `base`: GitHub Pages phục vụ site ở /rust-tutorial/
 * nên không được viết cứng "/bai/..." (sẽ trỏ ra ngoài site).
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
