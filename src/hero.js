// Hero: per-character variable type that feels the cursor and the scroll, the
// load choreography, and the scroll-out of the portrait.
import { gsap } from './motion.js';
import { $, $$, clamp, finePointer, reduceMotion } from './env.js';
import { scroll } from './scroll.js';
import { pointer } from './cursor.js';

const fields = [];

export function splitChars(root) {
  const chars = [];
  $$('[data-word]', root).forEach((w) => {
    const text = w.textContent;
    w.textContent = '';
    for (const c of text) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      w.appendChild(s);
      chars.push(s);
    }
  });
  return chars;
}

export function proximityType(root, chars, opts) {
  const o = Object.assign({ radius: 220, wghtBase: 760, wghtNear: 250, wdthBase: 112, wdthNear: 80, velocity: true }, opts);
  const state = chars.map((el) => ({ el, cx: 0, cy: 0, wght: o.wghtBase, wdth: o.wdthBase }));
  const field = {
    o, state, active: false, inView: false,
    measure() {
      state.forEach((s) => {
        const r = s.el.getBoundingClientRect();
        s.cx = r.left + r.width / 2 + window.scrollX;
        s.cy = r.top + r.height / 2 + window.scrollY;
      });
    },
    reset() { state.forEach((s) => { s.el.style.removeProperty('--wght'); s.el.style.removeProperty('--wdth'); }); },
  };
  fields.push(field);
  // letters that nobody can see do not need to move
  new IntersectionObserver((entries) => { field.inView = entries[entries.length - 1].isIntersecting; }).observe(root);
  return field;
}

let idleT = 0;
let ticking = false;
function startTicker() {
  if (ticking) return;
  ticking = true;
  gsap.ticker.add((t, dt) => {
    idleT += dt / 1000;
    const vAbs = Math.abs(scroll.vel);
    fields.forEach((f) => {
      if (!f.active || !f.inView) return;
      const px = pointer.x + window.scrollX, py = pointer.y + window.scrollY;
      const velWdth = f.o.velocity ? f.o.wdthBase - vAbs * 26 : f.o.wdthBase;
      f.state.forEach((s, i) => {
        let tw = f.o.wghtBase, td = velWdth;
        if (finePointer && pointer.has) {
          const d = Math.hypot(px - s.cx, py - s.cy);
          const k = clamp(0, 1, 1 - d / f.o.radius);
          const e = k * k * (3 - 2 * k);
          tw = f.o.wghtBase + (f.o.wghtNear - f.o.wghtBase) * e;
          td = Math.min(td, f.o.wdthBase + (f.o.wdthNear - f.o.wdthBase) * e);
        } else if (!finePointer) {
          const e = 0.5 + 0.5 * Math.sin(idleT * 1.6 - i * 0.42);
          tw = f.o.wghtBase + (f.o.wghtNear - f.o.wghtBase) * e * 0.7;
        }
        s.wght += (tw - s.wght) * 0.16;
        s.wdth += (td - s.wdth) * 0.16;
        if (Math.abs(tw - s.wght) > 0.2 || Math.abs(td - s.wdth) > 0.05) {
          s.el.style.setProperty('--wght', s.wght.toFixed(1));
          s.el.style.setProperty('--wdth', s.wdth.toFixed(2));
        }
      });
    });
  });
}

export function measureFields() { fields.forEach((f) => f.measure()); }

export function initHero() {
  const heroName = $('#heroName');
  const chars = splitChars(heroName);
  const mobile = !window.matchMedia('(min-width: 880px)').matches;
  const field = proximityType(heroName, chars, {
    radius: Math.max(180, window.innerWidth * 0.16),
    wghtBase: 760, wghtNear: 220, wdthBase: mobile ? 92 : 112, wdthNear: mobile ? 70 : 78,
  });

  const contactTitle = $('#contactTitle');
  const contactChars = splitChars(contactTitle);
  const contactField = proximityType(contactTitle, contactChars, { radius: Math.max(220, window.innerWidth * 0.2), wghtBase: 800, wghtNear: 300, wdthBase: 118, wdthNear: 84, velocity: false });

  if (!reduceMotion) {
    gsap.set(chars, { yPercent: 115 });
    gsap.set($$('[data-hero-meta]'), { yPercent: 110 });
    gsap.set(['[data-hero-intro]', '[data-hero-actions]'], { y: 32, autoAlpha: 0 });
    gsap.set('.hero-portrait-cap', { autoAlpha: 0 });
    gsap.set($$('.nav > *'), { y: -14, autoAlpha: 0 });
    // portrait drifts, foot fades
    gsap.to('#heroPortrait', { yPercent: 18, scale: 0.95, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('#heroFoot', { autoAlpha: 0, y: -24, ease: 'none', scrollTrigger: { trigger: '#hero', start: '55% top', end: 'bottom top', scrub: true } });
    gsap.to('#heroName', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  } else {
    field.measure(); contactField.measure();
  }

  window.addEventListener('resize', () => { field.measure(); contactField.measure(); });

  return {
    chars, contactChars, field, contactField,
    activate() {
      field.measure(); field.active = true;
      contactField.measure(); contactField.active = true;
      startTicker();
    },
  };
}

// Load choreography.
export function heroIntro() {
  const chars = $$('#heroName .ch');
  const frame = $('#portraitFrame');
  const img = $('#portraitImg');
  const tl = gsap.timeline({ defaults: { ease: 'expoOut' } });
  tl.to(chars, { yPercent: 0, duration: 1.4, stagger: { each: 0.028, from: 'start' } }, 0)
    .to(frame, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expoOut' }, 0.15)
    .fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.8, ease: 'expoOut' }, 0.15)
    .to('.hero-portrait-cap', { autoAlpha: 1, duration: 0.9 }, 0.6)
    .to($$('[data-hero-meta]'), {
      yPercent: 0, duration: 1, stagger: 0.1,
      // the line masks are only for this rise; left on, they cut the pulse around the dot
      onComplete: () => gsap.set('.hero-meta-line', { overflow: 'visible' }),
    }, 0.4)
    .to(['[data-hero-intro]', '[data-hero-actions]'], { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12 }, 0.6)
    .to($$('.nav > *'), { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06 }, 0.7);
  return tl;
}
