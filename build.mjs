// node build.mjs  → dist/gem.js, docs/ (GitHub Pages), skills/ and llms.txt. No dependencies.
import { readFileSync as read, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import icons from './src/icons.mjs'
import * as spec from './src/spec.mjs'

const { motions, tones, sections, inner, titles } = spec
const flags = Object.keys(icons).filter(n => n.startsWith('flag-')), signs = Object.keys(icons).filter(n => !n.startsWith('flag-'))
const groups = spec.groups.map(g => { // every entry gets its plain name as [5] and [6]
  let plainOnes = 0
  return { ...g, items: g.items.map(i => { const key = i[0] || `${g.id}:${plainOnes++}`; if (!titles[key]) throw Error('no title for ' + key); return [...i.map(s => s.replace('{{FLAGS}}', flags.length)), ...titles[key]] }) }
})
const { version } = JSON.parse(read('package.json', 'utf8'))
const CDN = `https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@${version}/dist/gem.js`
const TAG = `<script src="${CDN}"></script>`
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const items = groups.flatMap(g => g.items)

// ---------- gem.js
const css = read('src/gem.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};])\s*/g, '$1').replace(/;}/g, '}').trim()
const names = { gem: Object.fromEntries([...items.filter(i => i[0]).map(i => [i[0], i[1]]), ...Object.entries(inner)]), motion: [...motions.map(m => m[0]), 'none'], tone: tones.map(t => t[0]) }
const fill = { __CSS__: JSON.stringify(css), __ICONS__: JSON.stringify(icons), __NAMES__: JSON.stringify(names), __VERSION__: version }
const js = read('src/gem.js', 'utf8').replace('__STONE__', () => read('src/stone.js', 'utf8')).replace(/__(CSS|ICONS|NAMES|VERSION)__/g, m => fill[m])
mkdirSync('dist', { recursive: true }); mkdirSync('docs', { recursive: true })
writeFileSync('dist/gem.js', js); writeFileSync('docs/gem.js', js)
const size = Math.round(gzipSync(js).length / 1024)

// ---------- llms.txt
const plain = s => s.replace(/<\/?code>/g, '`').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const HOME = 'https://designstraub.github.io/gem-css/', ABOUT = 'GEM CSS is a black and white CSS framework for web pages: one script tag, plain HTML, seven attributes, moving icons, light and dark by itself. No build step, no class names.'
const rules = `## Rules
1. Put this first in <head>, without defer or async: ${TAG}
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
\`\`\`html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Title</title>
  ${TAG}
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
\`\`\`

`
const llms = `# GEM CSS ${version}

> ${ABOUT}

Good for landing pages, portfolios, docs, project pages and small tools. Not for brand palettes in many colours, old browsers, or pages that must be styled without JavaScript.

- [Docs with live examples](${HOME}docs.html): every element with its code
- [Source on GitHub](https://github.com/DesignStraub/gem-css): MIT

${rules}
## icon="…"
On button, a, summary, headings, p, li, card, chip, note, field, drop, or an empty <span icon="…">. Moves on hover and focus; on phones when tapped, and once when it comes into view.
${signs.join(', ')}
Flags in real colours: ${flags.join(', ')}
States: aria-pressed="true" or aria-expanded="true" on the button turns menu into a cross, play into pause, sun into moon, opens lock, fills heart, star and bookmark.

## badge="…"
A counter or dot on button, a, avatar, card, li, heading or a tab <section>. badge="3" shows 3, badge="" shows a dot, badge="0" hides it, above 99 it shows 99+. Set the attribute again to update it. For a word such as New use <span gem="badge">.

## motion="…"
arrival: once, when it comes into view. scroll: follows the scroll position. ambient: keeps moving for three breaths.
${motions.map(m => `- ${m[0]} (${m[1]}): ${plain(m[2])}`).join('\n')}
- none: on <html>, stops everything

## tone="…"
- yin: dark. yang: light. On <html> or any element. Without it the page follows the system, so do not set tone on <html>.

## tip="…"
A tooltip with this text. It does not replace aria-label.

## Complete sections
Made only of the pieces below. Start from these, change the content, leave out what you do not need. Put them into <main> one after another.
${sections.map(s => `### ${s[1]}\n${s[3]}\n\`\`\`html\n${s[5]}\n\`\`\``).join('\n\n')}

## gem="…"
${groups.map(g => `### ${g.en}\n${g.items.map(i => `${i[5]}${i[0] ? `, gem="${i[0]}"${i[1] ? ` (only on ${i[1]})` : ''}` : ''}: ${plain(i[2])}\n\`\`\`html\n${i[4]}\n\`\`\``).join('\n\n')}`).join('\n\n')}

## Adjust
:root { --breath: 8s; --r: 14px; --width: 1120px; --font: …; --ink: …; --paper: … }
--r-lg, --r-sm and --r-xs follow --r; pills such as buttons stay round. All durations are fractions of --breath. GEM sits in @layer gem, so any normal CSS rule of yours wins.

## JavaScript
GEM.toast(text, { icon, time }), GEM.theme('yin' | 'yang' | 'auto'), GEM.still(true | false), GEM.check(), GEM.icons, GEM.svg(name)
`
writeFileSync('llms.txt', llms); writeFileSync('docs/llms.txt', llms)

// ---------- skill for coding agents: the rules at once, the full list when needed
mkdirSync('skills/gem-css/references', { recursive: true })
writeFileSync('skills/gem-css/references/reference.md', llms)
writeFileSync('skills/gem-css/SKILL.md', `---
name: gem-css
description: Build or edit web pages with GEM CSS, a black and white CSS framework that needs one script tag and plain HTML. Use when a page loads gem.js or has gem="…" attributes, when the user mentions GEM CSS, or when they want a calm, minimal, monochrome landing page, portfolio, docs or project page without a build step.
license: MIT
metadata:
  version: "${version}"
  homepage: ${HOME}
---

# GEM CSS

${ABOUT}

Read [references/reference.md](references/reference.md) before you write HTML. It lists every allowed value for gem, icon, motion and tone with an example, and complete sections to copy. Values that are not in it do not exist.

If the project already uses another CSS framework, ask before adding GEM next to it.

${rules}`)
for (const f of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) { // same version everywhere
  const j = JSON.parse(read(f, 'utf8')); if (j.version) j.version = version
  writeFileSync(f, JSON.stringify(j, null, 2) + '\n')
}

// ---------- docs
const t = (en, de, tag = 'span', more = '') => `<${tag}${more} data-de="${attr(de)}">${en}</${tag}>`
const example = i => `<article class="ex"${i[0] ? ` id="gem-${i[0]}"` : ''}>
<div><h3>${t(i[5], i[6])}${i[0] ? ` <code>gem="${i[0]}"</code>` : ''}</h3>${t(i[2], i[3], 'p')}</div>
<div class="demo">${i[0] === 'top' ? '' : i[4]}</div>
<pre><code>${esc(i[4])}</code></pre></article>`
const whole = s => `<article class="ex whole" id="section-${s[0]}">
<div><h3>${t(s[1], s[2])}</h3>${t(s[3], s[4], 'p')}</div>
<div class="demo">${s[5]}</div>
<details><summary>${t('Show the code', 'Code zeigen')}</summary><pre><code>${esc(s[5])}</code></pre></details></article>`
const parts = {
  SECTIONS: sections.map(whole).join('\n'),
  ABOUT, LD: JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: 'GEM CSS', alternateName: 'gem-css', description: ABOUT, url: HOME, codeRepository: 'https://github.com/DesignStraub/gem-css', license: 'https://opensource.org/license/mit', programmingLanguage: ['CSS', 'JavaScript', 'HTML'], version, author: { '@type': 'Organization', name: 'OneHumanity Labs', url: 'https://oneplanetonehumanity.com/' } }),
  TAG: esc(TAG), VERSION: version, SIZE: size, COUNT: signs.length, FLAGS: flags.length,
  NAV: [...groups.map(g => [g.id, g.en, g.de]), ['motion', 'Motion', 'Bewegung'], ['icons', 'Icons', 'Icons'], ['adjust', 'Adjust', 'Anpassen']].map(g => `<a href="#${g[0]}" data-de="${g[2]}">${g[1]}</a>`).join(''),
  GROUPS: groups.map(g => `<section id="${g.id}">${t(g.en, g.de, 'h2')}${g.items.map(example).join('\n')}</section>`).join('\n'),
  FIND: [...groups.flatMap(g => g.items.filter(i => i[0]).map(i => [`gem-${i[0]}`, `${i[5]} · ${i[0]}`, g.en, g.de, `${i[6]} · ${i[0]}`])), ...sections.map(s => [`section-${s[0]}`, s[1], 'Sections', 'Abschnitte', s[2]]), ['modes', 'Light and dark', 'Page', 'Seite', 'Hell und Dunkel'], ['motion', 'Motion', 'Page', 'Seite', 'Bewegung'], ['icons', 'Icons', 'Page', 'Seite'], ['adjust', 'Adjust', 'Page', 'Seite', 'Anpassen']].map(f => `<a href="#${f[0]}">${f[4] ? t(f[1], f[4]) : f[1]} ${t(f[2], f[3], 'small')}</a>`).join(''),
  LINKED: motions.filter(m => m[1] === 'scroll').map(m => `<article class="sc"><div><h3><code>motion="${m[0]}"</code></h3>${t(m[2], m[3], 'p')}</div><div class="stage big">${m[0] === 'read' ? '<p class="huge" motion="read">Slow down, look around, and every word finds its light.</p>' : m[0] === 'drift' ? '<p class="huge line" motion="drift">two tones one rhythm</p>' : m[0] === 'roll' ? '<span class="gemma" icon="gem" motion="roll"></span>' : `<img src="view-${m[0] === 'parallax' ? 'night' : m[0] === 'zoom' ? 'sea' : 'day'}.svg" alt="" motion="${m[0]}">`}</div></article>`).join(''),
  MOTIONS: motions.filter(m => m[1] !== 'scroll').map(m => `<button gem="card" class="mo" data-motion="${m[0]}"><span class="stage">${m[0] === 'draw' ? '<span icon="enso"></span>' : m[0] === 'words' ? '<span>one by one</span>' : m[0] === 'count' ? '<span class="num">1,280</span>' : m[0] === 'cascade' ? '<span class="trio"><i></i><i></i><i></i></span>' : '<span class="blob"></span>'}</span><b>${m[0]}</b>${t(m[2], m[3], 'small')}</button>`).join(''),
  ICONS: Object.keys(icons).map(n => `<button gem="quiet" class="ic" data-name="${n}" icon="${n}"><span>${n}</span></button>`).join(''),
}
for (const f of readdirSync('site')) {
  if (!f.endsWith('.html')) { copyFileSync(`site/${f}`, `docs/${f}`); continue }
  writeFileSync(`docs/${f}`, read(`site/${f}`, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in parts)) throw Error('unknown ' + k); return parts[k] }))
}
writeFileSync('docs/.nojekyll', '')
writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', 'docs.html', 'llms.txt'].map(p => `  <url><loc>${HOME}${p}</loc></url>`).join('\n')}
</urlset>
`)
console.log(`gem.js ${version}: ${Math.round(js.length / 1024)} KB, ${size} KB gzip, ${Object.keys(icons).length} icons, ${Object.keys(names.gem).length} gem values`)
