// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages: https://tuansonhq.github.io/rust-tutorial/ (dev server cũng chạy ở /rust-tutorial/)
  site: 'https://tuansonhq.github.io',
  base: '/rust-tutorial',
  vite: {
    server: {
      // Repo nằm trên phân vùng fuseblk (NTFS): không có sự kiện inotify,
      // nên dev server phải tự kiểm tra file định kỳ mới thấy thay đổi.
      watch: { usePolling: true, interval: 400 },
    },
  },
});
