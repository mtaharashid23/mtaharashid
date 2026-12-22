// Entry: boot order matters. Scroll is stopped until the loader lets go.
import { reduceMotion, $$ } from './env.js';
import { gsap, ScrollTrigger } from './motion.js';
import { initScroll, scroll } from './scroll.js';
import { initCursor, initMagnetic } from './cursor.js';
import { initSound } from './sound.js';
import { initNav } from './nav.js';
import { initHero, heroIntro, measureFields } from './hero.js';
import { runLoader } from './preloader.js';
import { initReveals } from './reveals.js';
import { initSections } from './sections.js';

const initSoundRef = initSound();
initScroll();
scroll.stop();
initCursor();
initMagnetic();
const hero = initHero();
window.__mtbr = { hero, ScrollTrigger, scroll, sound: initSoundRef };

// ScrollTriggers are created in document order so pin spacing is accounted for correctly.
document.fonts.ready.then(() => {
  initSections();      // manifesto pin first (it pushes everything below it)
  initReveals();
  initNav();
  ScrollTrigger.refresh();
  runLoader({
    onEnter(withSound, { quick = false, instant = false, at = null, offset = 0 } = {}) {
      if (instant) { hero.activate(); ScrollTrigger.refresh(); return null; }
      const tl = heroIntro({ quick });
      tl.eventCallback('onComplete', () => { hero.activate(); ScrollTrigger.refresh(); });
      if (at) at.add(tl, offset);
      return tl;
    },
  });
});
window.addEventListener('load', () => ScrollTrigger.refresh());

let rt;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { ScrollTrigger.refresh(); measureFields(); }, 220);
});
ScrollTrigger.addEventListener('refresh', measureFields);
if (reduceMotion) $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
