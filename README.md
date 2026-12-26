# GEM CSS

A black and white web framework with one rhythm. One script, plain HTML, seven attributes, 75 icons that move and 21 flags.

**[Docs and live examples](https://designstraub.github.io/gem-css/)** · [For your AI: llms.txt](https://designstraub.github.io/gem-css/llms.txt)

```html
<head>
  <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.7.0/dist/gem.js"></script>
</head>
<body>
  <button gem="flow">Balance</button>
  <button icon="heart">Like</button>
  <button icon="bell" badge="3" aria-label="Notifications"></button>
  <section tone="yin"><h2 motion="rise">A dark section</h2></section>
</body>
```

## What is different

- **Icons without SVG code.** `icon="bell"` draws the bell and lets it swing on hover. On phones it swings when tapped, and once as it comes into view. With `aria-expanded` the menu icon turns into a cross.
- **A map as navigation.** `gem="world"` turns links into floating islands in real 3D, as navigation or as the whole head of a page. A stone walks to the island you choose, then the link opens. `gem="lighthouse"` on a link chooses what stands on its island.
- **Complete sections.** Opening, offer, prices, questions, contact: ready to copy, made of the same pieces that also work alone.
- **Moves with the scroll.** `motion="tilt"`, `parallax`, `read` and others follow the scroll position in every browser, no extra library.
- **One rhythm.** Every duration is a fraction of `--breath`. Elements arrive one after another, only one keeps moving at a time, and it rests after a few breaths. Visitors who prefer reduced motion get none.
- **Two tones.** The page follows the system, light or dark. `tone="yin"` (dark) and `tone="yang"` (light) set single sections.
- **Made for AIs.** One short file explains everything, and `GEM.check()` returns what is wrong and how to fix it.

GEM needs JavaScript: styles, icons and behaviour live in one file. It uses current CSS (`light-dark()`, nesting, `@layer`) and needs an up-to-date browser.

## Status

0.7.0 is an early version, names may still change. It has been checked on macOS in Chromium, Firefox 162 and WebKit, the engine of Safari 27. iPhone and Android are still untested.

## Develop

`node build.mjs` builds `dist/gem.js`, `docs/` and `llms.txt` from `src/` and `site/`. No dependencies. Edit `src/` and `site/`, never `docs/` or `dist/`. The checker, the docs and `llms.txt` all come from `src/spec.mjs`.

MIT. A project by [OneHumanity Labs](https://oneplanetonehumanity.com/).
