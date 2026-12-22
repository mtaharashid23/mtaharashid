<div align="center">

<br />

<img src="icons/icon-192x192.png" width="72" height="72" alt="" />

<br />
<br />

# MUHAMMAD TAHA BIN RASHID

**Full Stack Developer · Karachi, Pakistan**

Award-style websites and the systems behind them.<br />
React and Vue in front. Laravel and Node behind.

<br />

[**mtahabinrashid.vercel.app**](https://mtahabinrashid.vercel.app) &nbsp;·&nbsp; [GitHub](https://github.com/mtaharashid23) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/muhammad-taha-bin-rashid-719a07259) &nbsp;·&nbsp; [Email](mailto:muhammadtahabinrashid@gmail.com)

<br />

![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-0B0B0D?style=flat-square&logo=javascript&logoColor=ECE7DD)
![GSAP 3.15](https://img.shields.io/badge/GSAP_3.15-0B0B0D?style=flat-square&logo=greensock&logoColor=ECE7DD)
![Lenis](https://img.shields.io/badge/Lenis_1.3-0B0B0D?style=flat-square&logoColor=ECE7DD)
![Web Audio](https://img.shields.io/badge/Web_Audio-0B0B0D?style=flat-square&logoColor=64E0FF)
![Vercel](https://img.shields.io/badge/Vercel-0B0B0D?style=flat-square&logo=vercel&logoColor=ECE7DD)
![Available](https://img.shields.io/badge/Available_for_work-FF5A2D?style=flat-square&labelColor=0B0B0D)

<br />

</div>

---

## Signature interactions

| | Move | How it works |
|---|---|---|
| **01** | **The site builds itself** | The loader measures the hero's real elements and draws them as a blueprint (boxes, labels, dimension lines, a title block) before the navy ground wipes away and the real layout renders into its own outlines. |
| **02** | **Type that feels the cursor** | Every letter of the name is variable type: weight and width follow the pointer's distance, and width also reacts to scroll velocity. |
| **03** | **Front / Back** | Two columns held apart by a divider. Scroll fills both sides, the sides let go, the two words travel to the centre and ghost behind "One developer. The whole stack." |
| **04** | **Reactive sound** | Synthesised with the Web Audio API, no files. An ambient bed whose filter opens with scroll velocity, ticks, thuds and whooshes on the UI. Opt-in, remembered, paused when the tab hides. |

<br />

## Journey

```
Loader        the hero drafted as a blueprint, title block, "Enter with sound / Enter quietly"
Hero          name at 10.4vw with cursor-proximity weight, portrait under the type
Manifesto     pinned, words fill as you scroll
Front / Back  pinned split stage that resolves into one line
Record        five roles, 2022 → 2026, the centred year fills solid
About         portrait on the light ground
Contact       "Let's build." with proximity type, copy-to-clipboard, Karachi time and your offset
404           a sheet that was never issued
```

<br />

## Stack

| Layer | Choice | Why |
|---|---|---|
| Markup | Semantic HTML, no framework | Real `<h1>`, lists and links. Reads without JS. |
| Type | Archivo Variable (wdth 62–125), Geist, Geist Mono, Instrument Serif Italic | Self-hosted, subset, preloaded. The width axis is what the scroll bends. |
| Motion | GSAP 3.15: ScrollTrigger, SplitText, Observer, CustomEase, DrawSVG | Expo and quart curves only. |
| Scroll | Lenis 1.3 | Weighted scroll, one velocity bus shared with type, nav and sound. |
| Sound | Web Audio API | Zero assets, created inside the user's click. |
| Build | esbuild | `src/` → `js/app.js`. |
| Hosting | Vercel, static | CSP, HSTS, immutable caching for hashed assets, designed 404. |

<br />

## Structure

```
index.html              the page (JSON-LD Person)
404.html                not found, served automatically by Vercel
css/main.css            tokens, type ramp, themes, every section, responsive, reduced motion
js/app.js               built entry            <- do not edit
js/head.js              pre-paint: js class, sound preference, analytics queue
src/                    source: main, env, motion, scroll, cursor, sound, nav, hero, preloader,
                        reveals, sections
data/works.js           case content, not used by the page at the moment
img/work/               client work images, not used by the page at the moment
fonts/  img/  icons/    self-hosted type, portrait, PWA icons
tools/verify.cjs        Playwright harness: desktop, phone and reduced-motion walks with contact sheets
docs/                   brief, design document (with the research findings) and the batch plan
.vercelignore           keeps src, tools, docs and node_modules out of the deployment
```

<br />

## Run

```bash
npm install
npm run build      # esbuild → js/
npm run dev        # serve on :3000
npm run verify     # headless walk, screenshots in tools/out, console errors in tools/out/errors.txt
```

`npm run verify -- --enter=sound --csp` is the full pass: desktop, iPhone 13 and reduced motion, with the production Content Security Policy applied to every response. `--only=desktop|mobile|reduced` runs one.

**Deploy.** The repo is deployed as-is (`js/` is committed, `buildCommand` and `installCommand` are empty in `vercel.json`). After editing anything in `src/`, run `npm run build` and commit `js/`. Images, fonts and icons are cached immutable for a year, so a replaced image needs a new file name.

<br />

## Craft notes

- **Performance.** Only `transform`, `opacity` and `clip-path` animate. Fonts are subset and preloaded.
- **Accessibility.** `prefers-reduced-motion` removes the loader, the pins and the sound prompt; every word stays readable. The sound control is a pressed button with a label. Meta text clears 4.5:1 on both grounds.
- **Security.** Content Security Policy with no inline script or style, HSTS, COOP, `nosniff`, `frame-ancestors 'none'`. No forms, no third-party scripts except Vercel's own analytics.
- **SEO.** Canonical, Open Graph, JSON-LD Person, sitemap, robots, `llms.txt`.

<br />

## Palette

| Token | Dark ground | Light ground |
|---|---|---|
| Canvas | `#0B0B0D` | `#ECE8E0` |
| Ink | `#ECE7DD` | `#111113` |
| Accent | `#FF5A2D` | `#D8410F` |
| Blueprint | `#64E0FF` on `#060C16` | same |

Ember is the person. Cyan is the machine.

<br />

---

<div align="center">

**Built by Muhammad Taha Bin Rashid** · Karachi · 2026

Full-time roles and select freelance projects: [muhammadtahabinrashid@gmail.com](mailto:muhammadtahabinrashid@gmail.com)

<br />

</div>
