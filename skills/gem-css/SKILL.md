---
name: gem-css
description: Build or edit web pages with GEM CSS, a black and white CSS framework that needs one script tag and plain HTML. Use when a page loads gem.js or has gem="…" attributes, when the user mentions GEM CSS, or when they want a calm, minimal, monochrome landing page, portfolio, docs or project page without a build step.
license: MIT
metadata:
  version: "0.9.0"
  homepage: https://designstraub.github.io/gem-css/
---

# GEM CSS

GEM CSS is a black and white CSS framework for web pages: one script tag, plain HTML, seven attributes, moving icons, light and dark by itself. No build step, no class names.

Read [references/reference.md](references/reference.md) before you write HTML. It lists every allowed value for gem, icon, motion and tone with an example, and complete sections to copy. Values that are not in it do not exist.

If the project already uses another CSS framework, ask before adding GEM next to it.

## Rules
1. Put this first in <head>, without defer or async: <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.9.0/dist/gem.js"></script>
2. Write semantic HTML. button, input, table, details, dialog, blockquote and so on are styled without any attribute.
3. Use only these seven attributes: gem, icon, badge, motion, tone, tip, and the native aria-* states. Do not invent class names or values.
4. Page skeleton: <body><header gem="bar">…</header><main><section>…</section></main><footer>…</footer></body>. Sections run full width and centre their content; do not add wrapper divs.
5. No colours of your own. Use the variables --paper, --surface, --ink, --ink-2, --line. For contrast use tone="yin" (dark) or tone="yang" (light) on a section.
6. Icons come only from the list under icon="…". Never paste SVG for them. An icon-only button needs aria-label.
7. Use motion sparingly: at most one ambient and one scroll motion per section. GEM queues arrivals and stops ambient motion after a few breaths. For a grid use motion="cascade" on the grid instead of motion on every card.
8. When done, run GEM.check() in the console. It returns [{ problem, fix, html }]. Fix until it returns [].

## Good to know
- Everything, tables and forms included, adapts to tone and to dark mode by itself.
- <dialog> and popover menus may sit anywhere in <body>; next to the button that opens them is fine.
- A form in a dialog: <form method="dialog"> closes the dialog on submit without sending anything. To send, use a normal action and method. A <button> inside a form submits; other buttons in it need type="button".
- gem="flow" is the signature: at most one per page, on the most important action. All other buttons are plain, ghost or quiet. Do not combine it with badge.
- One element carries one gem value. To combine two, nest them.
- Everything inside gem="…" that GEM adds itself (plus and minus, stars, search field, arrows, close buttons) must not be written by you.
- In your own scripts listen to the native events: number, rating, tags and drop fire input and change on the <input>.
- Dates and suggestions need nothing special: <input type="date">, <input list="…"> with <datalist>.
- Footer: plain text and links. For columns use <div gem="grid"> inside it.
- Headings go outside gem="tabs", which contains only <section aria-label="Tab title">. The aria-label is what visitors see on the tab.

## Skeleton
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Title</title>
  <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.9.0/dist/gem.js"></script>
</head>
<body>
  <header gem="bar"><a href="/" icon="gem">Name</a><nav><a href="#work">Work</a></nav><button gem="theme"></button></header>
  <main>
    <section gem="hero"><h1 motion="words">One clear sentence</h1><p>One that explains it.</p><a gem="flow" href="#work">See the work</a></section>
    <section id="work"><h2>Work</h2><div gem="grid" motion="cascade"><a gem="card" href="/a" icon="leaf"><h3>Project</h3><p>Text</p></a></div></section>
    <section tone="yin"><h2>A dark section</h2></section>
  </main>
  <footer>© Name</footer>
</body>
</html>
```

