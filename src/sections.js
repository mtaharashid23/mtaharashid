// Section behaviours: manifesto word fill, the front/back split stage,
// the record's parallax years, the Karachi clock with the visitor's offset.
import { gsap, ScrollTrigger } from './motion.js';
import { $, $$, reduceMotion } from './env.js';
import { measureFields } from './hero.js';
import { sound } from './sound.js';

function wrapWords(node, out) {
  Array.from(node.childNodes).forEach((child) => {
    if (child.nodeType === 3) {
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
        const s = document.createElement('span'); s.className = 'mw'; s.textContent = tok;
        frag.appendChild(s); out.push(s);
      });
      node.replaceChild(frag, child);
    } else if (child.nodeType === 1) wrapWords(child, out);
  });
}

export function initManifesto() {
  const text = $('#manifestoText');
  if (!text) return;
  const words = [];
  wrapWords(text, words);
  if (reduceMotion) { words.forEach((w) => w.classList.add('is-on')); return; }
  let lastOn = -1;
  ScrollTrigger.create({
    trigger: '#manifesto', start: 'top top', end: '+=120%', pin: '.manifesto-pin', pinSpacing: true, scrub: true, refreshPriority: 2,
    onUpdate: (self) => {
      const on = Math.floor(gsap.utils.mapRange(0.05, 0.88, 0, words.length, self.progress));
      if (on === lastOn) return;
      words.forEach((w, i) => w.classList.toggle('is-on', i < on));
      lastOn = on;
    },
  });
}

export function initRecord() {
  $$('[data-job]')[0]?.classList.add('is-current');
  if (reduceMotion) return;
  $$('[data-job]').forEach((job) => {
    gsap.fromTo($('.job-year', job), { xPercent: 0 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: job, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from($$('.job-body > *', job), { autoAlpha: 0, y: 22, duration: 1, stagger: 0.07, scrollTrigger: { trigger: job, start: 'top 86%', once: true } });
  });
  // one year is filled at a time: the row closest to the middle of the screen
  const jobs = $$('[data-job]');
  let focused = null;
  const focus = () => {
    const mid = window.innerHeight / 2;
    let best = null, bestD = Infinity;
    jobs.forEach((job) => {
      const r = job.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) { bestD = d; best = job; }
    });
    if (best === focused) return;
    focused && focused.classList.remove('is-focus');
    best.classList.add('is-focus');
    focused = best;
  };
  ScrollTrigger.create({ trigger: '#jobs', start: 'top bottom', end: 'bottom top', onUpdate: focus, onRefresh: focus });
}

export function initClock() {
  const timeEl = $('#localTime');
  const diffEl = $('#timeDiff');
  if (!timeEl) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hour12: false });
  const tick = () => { timeEl.textContent = fmt.format(new Date()) + ' PKT'; };
  tick(); setInterval(tick, 15000);
  if (diffEl) {
    const visitorEast = -new Date().getTimezoneOffset(); // minutes east of UTC
    const diff = 300 - visitorEast; // Karachi is UTC+5, no DST
    const h = Math.floor(Math.abs(diff) / 60), m = Math.abs(diff) % 60;
    const span = m ? `${h}h ${m}m` : `${h}h`;
    diffEl.textContent = diff === 0 ? 'Same time as you' : `${span} ${diff > 0 ? 'ahead of' : 'behind'} you`;
  }
}

export function initContact() {
  if (reduceMotion) return;
  gsap.from('#contactTitle .ch', {
    yPercent: 110, duration: 1.4, stagger: 0.035, ease: 'expoOut',
    onComplete: measureFields, // the letters were below the line when they were last measured
    scrollTrigger: { trigger: '#contact', start: 'top 70%', once: true },
  });
}

// Front / Back: the lists rise in as the section arrives. On desktop the stage then
// pins: the lists let go, the two words meet side by side, and leave for one line.
export function initStack() {
  const pin = $('#stackPin');
  if (!pin || reduceMotion) return;
  const lists = $$('.stack-list'), notes = $$('.stack-note'), titles = $$('.stack-title');
  const divider = $('#stackDivider'), label = $('.stack-divider-label'), resolve = $('#stackResolve');

  // wrap list items so they can rise out of a mask
  lists.forEach((list) => {
    const spans = $$('li', list).map((li) => {
      const s = document.createElement('span'); s.className = 'stack-item'; s.textContent = li.textContent;
      li.replaceChildren(s);
      return s;
    });
    gsap.from(spans, { yPercent: 115, duration: 1, stagger: 0.05, scrollTrigger: { trigger: list, start: 'top 88%', once: true } });
  });

  const mm = gsap.matchMedia();
  mm.add('(max-width: 879px)', () => {
    gsap.from(resolve, { autoAlpha: 0, y: 24, duration: 1, scrollTrigger: { trigger: resolve, start: 'top 90%', once: true } });
  });
  mm.add('(min-width: 880px)', () => {
    // where each word has to go so the pair sits centred, one space apart (layout boxes, so transforms never skew it)
    const meet = (i) => {
      const gap = parseFloat(getComputedStyle(titles[0]).fontSize) * 0.26;
      const [a, b] = titles.map((t) => t.offsetWidth);
      const left = (pin.clientWidth - (a + gap + b)) / 2;
      return { x: (i ? left + a + gap : left) - titles[i].offsetLeft, y: (pin.clientHeight - titles[i].offsetHeight) / 2 - titles[i].offsetTop };
    };
    let met = false;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#stack', start: 'top top', end: '+=150%', pin, pinSpacing: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1,
        // a tick when the sides meet
        onUpdate: (self) => { const now = self.progress > 0.54; if (now !== met) { met = now; if (now) sound.click(); } },
      },
      defaults: { ease: 'none' },
    });
    tl.to([...lists, ...notes, label], { autoAlpha: 0, y: -14, duration: 0.12, ease: 'power1.in' }, 0.2)
      .to(divider, { scaleY: 0, transformOrigin: '50% 50%', duration: 0.18, ease: 'power2.inOut' }, 0.24)
      .to(titles, { x: (i) => meet(i).x, y: (i) => meet(i).y, duration: 0.28, ease: 'power2.inOut' }, 0.26)
      // the pair holds for a moment, then makes room for the line
      .to(titles, { yPercent: -70, autoAlpha: 0, duration: 0.12, ease: 'power2.in' }, 0.62)
      .fromTo(resolve, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.72)
      .to({}, { duration: 0.12 }, 0.88);
  });
}

export function initAbout() {
  const photo = $('#aboutPhoto');
  if (!photo) return;
  const pic = $('picture', photo);
  if (reduceMotion) return;
  gsap.set(pic, { clipPath: 'inset(100% 0 0 0)' });
  gsap.timeline({ defaults: { ease: 'expoOut' }, scrollTrigger: { trigger: photo, start: 'top 80%', once: true } })
    .to(pic, { clipPath: 'inset(0% 0 0 0)', duration: 1.5 }, 0)
    .fromTo($('img', pic), { scale: 1.18 }, { scale: 1, duration: 1.8 }, 0);
}

export function initCopyEmail() {
  const mail = $('.contact-mail');
  if (!mail || !navigator.clipboard) return;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'copy'; btn.dataset.silent = '1';
  btn.innerHTML = '<span class="copy-a">Copy</span><span class="copy-b">Copied</span>';
  btn.setAttribute('aria-label', 'Copy email address');
  mail.insertAdjacentElement('afterend', btn);
  let t;
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('muhammadtahabinrashid@gmail.com'); } catch (e) { return; }
    btn.classList.add('is-copied'); sound.chime();
    clearTimeout(t); t = setTimeout(() => btn.classList.remove('is-copied'), 1800);
  });
}

export function initSections() {
  initManifesto();
  initStack();
  initRecord();
  initAbout();
  initClock();
  initContact();
  initCopyEmail();
}
