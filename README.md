# GEM CSS

A black and white web framework with one rhythm. One script, plain HTML, six attributes, 66 icons that move.

**[Docs and live examples](https://designstraub.github.io/gem-css/)** · [For your AI: llms.txt](https://designstraub.github.io/gem-css/llms.txt)

```html
<head>
  <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.1.1/dist/gem.js"></script>
</head>
<body>
  <button gem="yinyang">Balance</button>
  <button icon="heart">Like</button>
  <section tone="yin"><h2 motion="rise">A dark section</h2></section>
</body>
```

## What is different

- **Icons without SVG code.** `icon="bell"` draws the bell and lets it swing on hover. With `aria-expanded` the menu icon turns into a cross.
- **One rhythm.** Every duration is a fraction of `--breath`. Elements arrive one after another, only one keeps moving at a time, and it rests after a few breaths. Visitors who prefer reduced motion get none.
- **Two tones.** `tone="yin"` is dark, `tone="yang"` is light, on the page or any part of it.
- **Made for AIs.** One short file explains everything, and `GEM.check()` returns what is wrong and how to fix it.

GEM needs JavaScript: styles, icons and behaviour live in one file. It uses current CSS (`light-dark()`, nesting, `@layer`) and needs an up-to-date browser.

## Status

0.1.1 is an early version, names may still change. It has been checked on macOS in Chromium, Firefox 162 and WebKit, the engine of Safari 27. iPhone and Android are still untested.

## Develop

`node build.mjs` builds `dist/gem.js`, `docs/` and `llms.txt` from `src/` and `site/`. No dependencies. Edit `src/` and `site/`, never `docs/` or `dist/`. The checker, the docs and `llms.txt` all come from `src/spec.mjs`.

MIT. A project by [OneHumanity Labs](https://oneplanetonehumanity.com/).
