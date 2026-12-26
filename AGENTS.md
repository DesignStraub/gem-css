# GEM CSS

**Writing a page with GEM?** Read [llms.txt](llms.txt). It holds the rules, every allowed value and complete sections.

**Changing GEM itself?**

- Build: `node build.mjs`. No dependencies, no install.
- Edit `src/` and `site/` only. `dist/`, `docs/`, `skills/` and `llms.txt` are generated and are committed after a build.
- `src/spec.mjs` is the single source for names, texts and examples. The checker, the docs and `llms.txt` are made from it. A new element needs an entry there, with a plain name in `titles`, in English and German.
- `src/gem.css` styles, `src/gem.js` behaviour, `src/icons.mjs` icons, `src/stone.js` the 3D stone.
- Durations are fractions of `--breath`. Everything stands still with reduced motion.
- Try it: `python3 -m http.server -d docs`, then `GEM.check()` in the console has to return `[]`, light and dark, wide and 375 px.
