// Entry: boot order matters.
import { reduceMotion, $$ } from './env.js';
import { gsap, ScrollTrigger } from './motion.js';
import { initScroll, scroll } from './scroll.js';
import { initCursor, initMagnetic } from './cursor.js';
import { initSound } from './sound.js';
import { initNav } from './nav.js';
import { initHero, heroIntro, measureFields } from './hero.js';
import { initReveals } from './reveals.js';
import { initSections } from './sections.js';

const initSoundRef = initSound();
initScroll();
initCursor();
initMagnetic();
const hero = initHero();
document.documentElement.classList.add('is-ready'); // start positions are set, the hero can show
window.__mtbr = { hero, ScrollTrigger, scroll, sound: initSoundRef };

// ScrollTriggers are created in document order so pin spacing is accounted for correctly.
document.fonts.ready.then(() => {
  initSections();      // manifesto pin first (it pushes everything below it)
  initReveals();
  initNav();
  ScrollTrigger.refresh();
  if (reduceMotion) { hero.activate(); return; }
  heroIntro().eventCallback('onComplete', () => { hero.activate(); ScrollTrigger.refresh(); });
});
window.addEventListener('load', () => ScrollTrigger.refresh());

let rt;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { ScrollTrigger.refresh(); measureFields(); }, 220);
});
ScrollTrigger.addEventListener('refresh', measureFields);
if (reduceMotion) $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
