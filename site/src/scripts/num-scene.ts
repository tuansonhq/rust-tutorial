// Cảnh "ints": bảng các kiểu số nguyên, độ dài vạch theo số bit, kiểu được nói tới sáng lên kèm MIN … MAX.
// Cảnh "bits": một số 8 bit, từng bit một, để thấy vì sao u8 dừng ở 255 và 255 + 1 cần bit thứ 9.
import type { IntType, Scene } from '@/lessons/types';
import { md } from '@/lib/text';
import type { SceneHandle } from './scenes';

type BitsScene = Extract<Scene, { type: 'bits' }>;

/** Số bit của isize/usize lấy theo máy 64-bit (Rust Playground cũng vậy) */
const ROWS: { len: string; bits: number; signed: IntType; unsigned: IntType }[] = [
  { len: '8-bit', bits: 8, signed: 'i8', unsigned: 'u8' },
  { len: '16-bit', bits: 16, signed: 'i16', unsigned: 'u16' },
  { len: '32-bit', bits: 32, signed: 'i32', unsigned: 'u32' },
  { len: '64-bit', bits: 64, signed: 'i64', unsigned: 'u64' },
  { len: '128-bit', bits: 128, signed: 'i128', unsigned: 'u128' },
  { len: 'theo máy', bits: 64, signed: 'isize', unsigned: 'usize' },
];

/** MIN … MAX đúng như Rust in ra (`i8::MIN` là -128…) */
function range(bits: number, signed: boolean): string {
  const n = BigInt(bits);
  return signed ? `${-(1n << (n - 1n))} … ${(1n << (n - 1n)) - 1n}` : `0 … ${(1n << n) - 1n}`;
}

function cell(ty: IntType, bits: number, signed: boolean): string {
  return `<div class="it__cell" data-ty="${ty}" style="--w:${bits / 128}">
    <div class="it__top"><code>${ty}</code><small>${bits} bit</small></div>
    <i class="it__bar" aria-hidden="true"></i>
    <code class="it__range">${range(bits, signed)}</code>
  </div>`;
}

export function intsScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'it';
  root.innerHTML = `
    <div class="it__row it__row--head"><span></span><span>Có dấu <code>i</code></span><span>Không dấu <code>u</code></span></div>
    ${ROWS.map(
      (r) =>
        `<div class="it__row"><span class="it__len">${r.len}</span>${cell(r.signed, r.bits, true)}${cell(r.unsigned, r.bits, false)}</div>`,
    ).join('')}
    <p class="it__foot">isize / usize: 64 bit trên máy 64-bit, 32 bit trên máy 32-bit</p>`;
  stage.append(root);
  return {
    update(scene: Scene) {
      if (scene.type !== 'ints') return;
      const focus = new Set<string>(scene.focus ?? []);
      root.classList.toggle('has-focus', focus.size > 0);
      root.querySelectorAll<HTMLElement>('[data-ty]').forEach((c) => {
        const on = focus.has(c.dataset.ty!);
        c.classList.toggle('is-on', on);
        c.classList.toggle('show-range', on && Boolean(scene.ranges));
      });
    },
    destroy() {
      root.remove();
    },
  };
}

/** Giá trị của từng bit, bit cao nhất ở bên trái. Với i8, bit cao nhất mang giá trị âm (bù hai). */
function weights(ty: BitsScene['ty']): number[] {
  return [7, 6, 5, 4, 3, 2, 1, 0].map((k) => (ty === 'i8' && k === 7 ? -128 : 1 << k));
}

function bitsFrame(sc: BitsScene): string {
  const min = sc.ty === 'u8' ? 0 : -128;
  const max = sc.ty === 'u8' ? 255 : 127;
  const cells = weights(sc.ty)
    .map((w, i) => `<div class="bt__bit" data-bit="${i}"><b>0</b><small>${w}</small></div>`)
    .join('');
  return `
    <div class="bt__head"><code class="bt__expr" data-expr></code><span class="bt__ty">: ${sc.ty}</span></div>
    <div class="bt__row">
      <div class="bt__bit bt__bit--carry" data-carry><b>1</b><small>256</small></div>
      <div class="bt__box">${cells}</div>
    </div>
    <div class="bt__value"><span>=</span> <strong data-value></strong></div>
    <div class="bt__range">
      <code>${min}</code>
      <div class="bt__track"><i data-mark></i></div>
      <code>${max}</code>
    </div>
    <div class="bt__outcome" data-outcome></div>`;
}

export function bitsScene(stage: HTMLElement): SceneHandle {
  const root = document.createElement('div');
  root.className = 'bt';
  stage.append(root);
  let built = '';
  return {
    update(scene: Scene) {
      if (scene.type !== 'bits') return;
      // Khung chỉ dựng lại khi đổi kiểu; giữa các bước chỉ đổi class để bit lật có chuyển động
      if (built !== scene.ty) {
        built = scene.ty;
        root.innerHTML = bitsFrame(scene);
      }
      const byte = scene.value & 0xff;
      root.querySelectorAll<HTMLElement>('[data-bit]').forEach((b, i) => {
        const on = ((byte >> (7 - i)) & 1) === 1;
        b.classList.toggle('is-on', on);
        b.querySelector('b')!.textContent = on ? '1' : '0';
      });
      root.classList.toggle('has-carry', Boolean(scene.carry));
      root.querySelector('[data-expr]')!.textContent = scene.expr ?? String(scene.value);
      // Có bit thứ 9 thì kết quả thật là value + 256: vượt khỏi khoảng của kiểu
      const real = scene.carry ? scene.value + 256 : scene.value;
      root.querySelector('[data-value]')!.textContent = String(real);
      const min = scene.ty === 'u8' ? 0 : -128;
      const p = scene.carry ? 1 : (scene.value - min) / 255;
      root.querySelector<HTMLElement>('[data-mark]')!.style.setProperty('--p', String(p));
      const out = root.querySelector<HTMLElement>('[data-outcome]')!;
      const html = scene.outcome ? md(scene.outcome.text) : '';
      out.className = `bt__outcome${scene.outcome ? ` is-${scene.outcome.kind}` : ''}`;
      if (out.innerHTML !== html) out.innerHTML = html;
    },
    destroy() {
      root.remove();
    },
  };
}
