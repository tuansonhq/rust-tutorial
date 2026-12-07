// Máy dev dùng CPU cũ không có AVX2 (vd. Xeon E5 Sandy Bridge): native binding của
// @astrojs/compiler bị "Illegal instruction". Trên những máy đó, tắt file .node và
// dùng bản WebAssembly (WASI) thay thế. Máy có AVX2 (Vercel, máy mới) không bị ảnh hưởng.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, renameSync } from 'node:fs';
import { createRequire } from 'node:module';

if (process.platform !== 'linux' || process.arch !== 'x64' || process.env.CPU_COMPAT_RUNNING) process.exit(0);
const cpuinfo = existsSync('/proc/cpuinfo') ? readFileSync('/proc/cpuinfo', 'utf8') : '';
if (/\bavx2\b/.test(cpuinfo)) process.exit(0);

const require = createRequire(import.meta.url);
const native = 'node_modules/@astrojs/compiler-binding-linux-x64-gnu/astro.linux-x64-gnu.node';
const { version } = require('@astrojs/compiler-binding/package.json');

let hasWasi = true;
try { require.resolve('@astrojs/compiler-binding-wasm32-wasi'); } catch { hasWasi = false; }
if (!hasWasi) {
  console.log(`[cpu-compat] CPU không có AVX2 → cài @astrojs/compiler-binding-wasm32-wasi@${version}`);
  execSync(`npm install --no-save --force --ignore-scripts @astrojs/compiler-binding-wasm32-wasi@${version}`, {
    stdio: 'inherit',
    env: { ...process.env, CPU_COMPAT_RUNNING: '1' },
  });
}
if (existsSync(native)) {
  renameSync(native, `${native}.disabled`);
  console.log('[cpu-compat] Đã tắt native Astro compiler, dùng bản WASI.');
}
