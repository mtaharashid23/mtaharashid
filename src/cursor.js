// Custom cursor (fine pointers only). It is a state indicator, not decoration:
// the ring opens over anything that can be clicked.
import { gsap } from './motion.js';
import { $, $$, finePointer, reduceMotion } from './env.js';

export const pointer = { x: -9999, y: -9999, has: false, speed: 0 };
let lastX = 0, lastY = 0, lastT = 0;
window.addEventListener('pointermove', (e) => {
  const now = performance.now();
  if (lastT) {
    const dt = Math.max(8, now - lastT);
    const sp = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt; // px per ms
    pointer.speed += (sp - pointer.speed) * 0.3;
  }
  lastX = e.clientX; lastY = e.clientY; lastT = now;
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.has = true;
}, { passive: true });
window.addEventListener('pointerleave', () => { pointer.has = false; });
document.addEventListener('mouseleave', () => { pointer.has = false; });

export function initCursor() {
  const el = $('#cursor');
  if (!el || !finePointer || reduceMotion) return;
  document.body.classList.add('has-cursor');
  // the dot is the pointer, so it never lags; only the ring trails behind it
  const at = $('.cursor-at', el), trail = $('.cursor-trail', el);
  const setX = gsap.quickSetter(at, 'x', 'px'), setY = gsap.quickSetter(at, 'y', 'px');
  const xTo = gsap.quickTo(trail, 'x', { duration: 0.32, ease: 'power3' });
  const yTo = gsap.quickTo(trail, 'y', { duration: 0.32, ease: 'power3' });
  let hidden = true;
  window.addEventListener('pointermove', (e) => {
    const { clientX: x, clientY: y } = e;
    setX(x); setY(y);
    // on entry the ring starts where the pointer is instead of flying in from the corner
    if (hidden) { hidden = false; xTo(x, x); yTo(y, y); el.classList.remove('is-hidden'); } else { xTo(x); yTo(y); }
  }, { passive: true });
  document.addEventListener('mouseleave', () => { hidden = true; el.classList.add('is-hidden'); });
  window.addEventListener('pointerdown', () => el.classList.add('is-down'));
  window.addEventListener('pointerup', () => el.classList.remove('is-down'));

  document.addEventListener('pointerover', (e) => {
    el.classList.toggle('is-link', !!e.target.closest('a, button, [data-cursor]'));
  });
  el.classList.add('is-hidden');
}

export function initMagnetic() {
  if (!finePointer || reduceMotion) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.32);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)', overwrite: true });
    });
  });
}
