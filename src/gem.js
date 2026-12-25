/*! GEM CSS __VERSION__ | MIT | https://github.com/DesignStraub/gem-css */
(() => {
if (window.GEM) return
const CSS_TEXT = __CSS__
const ICONS = __ICONS__
const NAMES = __NAMES__
const doc = document, root = doc.documentElement
const $$ = (s, el = doc) => [...el.querySelectorAll(s)]
const make = (html) => { const t = doc.createElement('template'); t.innerHTML = html; return t.content.firstElementChild }

/* styles go in before the first paint, ahead of the page's own styles */
const style = doc.createElement('style')
style.textContent = CSS_TEXT
const me = doc.currentScript
me && me.parentNode === doc.head ? me.before(style) : doc.head.prepend(style)

const store = {
  get: k => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} },
}
const darkSystem = matchMedia('(prefers-color-scheme: dark)')
const saved = store.get('gem-tone')
if (saved === 'yin' || saved === 'yang') root.setAttribute('tone', saved)
if (store.get('gem-still')) root.setAttribute('motion', 'none')

const words = {
  en: { menu: 'Menu', theme: 'Switch light and dark', copy: 'Copy', copied: 'Copied', back: 'Back', next: 'Next', top: 'Back to top', begin: 'Begin', stop: 'Stop', in: 'Breathe in', out: 'Breathe out', done: 'Well done.', ready: 'Four breaths, whenever you like.', news: 'new' },
  de: { menu: 'Menü', theme: 'Hell und dunkel wechseln', copy: 'Kopieren', copied: 'Kopiert', back: 'Zurück', next: 'Weiter', top: 'Nach oben', begin: 'Beginnen', stop: 'Beenden', in: 'Einatmen', out: 'Ausatmen', done: 'Schön.', ready: 'Vier Atemzüge, wann du magst.', news: 'neu' },
}
const say = k => (words[(root.lang || 'en').slice(0, 2)] || words.en)[k] || words.en[k]
const still = () => root.getAttribute('motion') === 'none' || matchMedia('(prefers-reduced-motion: reduce)').matches
const ms = name => { // resolves the calc() durations of the rhythm
  const probe = doc.createElement('i'); probe.style.cssText = `position:absolute;transition-duration:var(${name})`
  root.append(probe); const s = parseFloat(getComputedStyle(probe).transitionDuration) || 0; probe.remove(); return s * 1000
}

/* ---------- icons ---------- */
const TRAILING = /^(arrow-(right|down)|chevron-|external)/
const svg = name => `<svg class="gem-i" data-i="${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`
function icon(el) {
  if (el.matches('[gem=tabs] > section')) return // the tab shows it, not the panel
  const name = el.getAttribute('icon')
  const old = $$(':scope > .gem-i', el)[0]
  if (!old || old.dataset.i !== name) {
    old && old.remove()
    if (!ICONS[name]) return
    const end = el.matches('a, button, summary') && TRAILING.test(name)
    el[end ? 'append' : 'prepend'](make(svg(name)))
  }
  // CSS cannot see text nodes, so icon-only controls are marked here
  if (el.matches('button, a[gem]')) el.toggleAttribute('data-solo', !ownText(el) && [...el.children].every(c => c.matches('.gem-i, .gem-b')))
}
const ownText = el => { const b = $$(':scope > .gem-b', el)[0]; return (b ? el.textContent.slice(0, el.textContent.lastIndexOf(b.textContent)) : el.textContent).trim() }

/* ---------- counters ---------- */
function badge(el) {
  if (el.matches('[gem=tabs] > section')) return
  const v = el.getAttribute('badge'), old = $$(':scope > .gem-b', el)[0]
  const text = v == null || v === '0' ? null : v > 99 ? '99+' : v
  if (old && old.textContent === text && !old.nextSibling) return
  old && old.remove()
  if (text == null) { if (el.dataset.b) { el.removeAttribute('aria-description'); delete el.dataset.b }; return }
  const b = make('<span class="gem-b" aria-hidden="true"></span>'); b.textContent = text; el.append(b)
  el.dataset.b = 1; el.setAttribute('aria-description', (text + ' ' + say('news')).trim()) // read out after the name
}

/* ---------- components ---------- */
let uid = 0
const id = el => el.id || (el.id = 'gem-' + ++uid)
const sized = new ResizeObserver(list => list.forEach(({ target: el }) => {
  const w = el.offsetWidth, h = el.offsetHeight, d = h - 13
  el.style.setProperty('--w', w); el.style.setProperty('--h', h)
  el.style.setProperty('--roll', (w - h) / (Math.PI * d) * 360 + 'deg') // true rolling, no sliding
}))

const build = {
  yinyang: el => sized.observe(el),
  theme(el) {
    const own = el.hasAttribute('aria-label')
    const show = () => { el.setAttribute('icon', isDark() ? 'sun' : 'moon'); icon(el); own || el.setAttribute('aria-label', say('theme')) }
    show(); darkSystem.addEventListener('change', show); doc.addEventListener('gem:lang', show)
    new MutationObserver(show).observe(root, { attributes: true, attributeFilter: ['tone'] })
    el.addEventListener('click', () => theme(isDark() ? 'yang' : 'yin', el))
  },
  bar(el) {
    const nav = el.querySelector('nav'); if (!nav) return
    const b = make(`<button class="gem-menu" gem="quiet" icon="menu" aria-expanded="false" aria-controls="${id(nav)}" aria-label="${say('menu')}"></button>`)
    icon(b); el.append(b)
    const set = open => { b.setAttribute('aria-expanded', open); nav.toggleAttribute('data-open', open) }
    b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'))
    nav.addEventListener('click', e => e.target.closest('a') && set(false))
    el.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.hasAttribute('data-open')) { set(false); b.focus() } })
    doc.addEventListener('click', e => el.contains(e.target) || set(false))
  },
  tabs(el) {
    const panels = $$(':scope > section', el); if (!panels.length) return
    const list = make('<div role="tablist"></div>')
    const tabs = panels.map((p, i) => {
      const t = make(`<button type="button" role="tab" id="${id(p)}-tab" aria-controls="${id(p)}"></button>`)
      t.textContent = p.getAttribute('aria-label') || i + 1
      const sync = () => { for (const a of ['icon', 'badge']) p.hasAttribute(a) ? t.setAttribute(a, p.getAttribute(a)) : t.removeAttribute(a); if (p.hasAttribute('icon')) icon(t); badge(t) }
      sync(); new MutationObserver(sync).observe(p, { attributes: true, attributeFilter: ['icon', 'badge'] })
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id); p.tabIndex = 0
      t.addEventListener('click', () => pick(i)); list.append(t); return t
    })
    const pick = (n, focus) => tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; panels[i].hidden = i !== n
      if (i === n && focus) t.focus()
    })
    list.addEventListener('keydown', e => {
      const n = tabs.indexOf(doc.activeElement), last = tabs.length - 1
      const to = { ArrowRight: n === last ? 0 : n + 1, ArrowLeft: n ? n - 1 : last, Home: 0, End: last }[e.key]
      if (to != null) { e.preventDefault(); pick(to, true) }
    })
    el.prepend(list); pick(Math.max(0, panels.findIndex(p => '#' + p.id === location.hash)))
  },
  carousel(el) {
    const track = make('<div class="gem-track" tabindex="0" role="group"></div>')
    track.append(...el.children)
    const steer = make('<div class="gem-steer"></div>')
    for (const [dir, name, key] of [[-1, 'arrow-left', 'back'], [1, 'arrow-right', 'next']]) {
      const b = make(`<button type="button" gem="ghost" icon="${name}" aria-label="${say(key)}"></button>`)
      icon(b); steer.append(b)
      b.addEventListener('click', () => track.scrollBy({ left: dir * (track.firstElementChild.offsetWidth + 20), behavior: still() ? 'auto' : 'smooth' }))
    }
    const edge = () => {
      steer.children[0].disabled = track.scrollLeft < 4
      steer.children[1].disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4
    }
    track.addEventListener('scroll', edge, { passive: true }); new ResizeObserver(edge).observe(track)
    el.append(track, steer)
  },
  enso(el) {
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', say('top'))
    el.append(make('<svg class="gem-ring" viewBox="0 0 48 48" aria-hidden="true"><circle pathLength="1" cx="24" cy="24" r="21"/></svg>'))
    if (!el.hasAttribute('icon')) { el.setAttribute('icon', 'arrow-up'); icon(el) }
    el.addEventListener('click', () => scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }))
    const draw = () => {
      const max = root.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0
      el.style.setProperty('--p', p); el.toggleAttribute('data-on', scrollY > 240)
    }
    addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw); draw()
  },
  breath(el) {
    const coin = make('<span class="gem-coin"></span>'), text = make('<p role="status"></p>'), b = make('<button type="button" gem="ghost"></button>')
    let timer, on = false
    const stop = msg => { on = false; clearTimeout(timer); coin.removeAttribute('data-in'); el.style.setProperty('--part', .1); coin.style.rotate = ''; text.textContent = msg; b.textContent = say('begin') }
    const step = (n) => {
      if (n >= 8) return stop(say('done'))
      const into = n % 2 === 0, part = into ? .4 : .6 // the way out is longer than the way in
      el.style.setProperty('--part', part)
      coin.toggleAttribute('data-in', into); coin.style.rotate = (n + 1) * 180 + 'deg'
      text.textContent = say(into ? 'in' : 'out')
      timer = setTimeout(() => step(n + 1), ms('--breath') * part)
    }
    b.addEventListener('click', () => on ? stop(say('ready')) : (on = true, b.textContent = say('stop'), step(0)))
    el.append(coin, text, b); stop(say('ready'))
    doc.addEventListener('gem:lang', () => on || stop(say('ready')))
  },
}

const base = {
  'pre:has(> code)'(el) {
    const b = make(`<button type="button" class="gem-copy" icon="copy" aria-label="${say('copy')}"></button>`)
    icon(b); el.append(b)
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(el.querySelector('code').textContent) } catch { return }
      b.setAttribute('icon', 'check'); icon(b); b.setAttribute('data-play', ''); toast(say('copied'))
      setTimeout(() => { b.setAttribute('icon', 'copy'); b.removeAttribute('data-play'); icon(b) }, 1600)
    })
  },
  'summary:not([icon])'(el) { el.setAttribute('icon', 'plus'); icon(el) },
  'input[type=range]'(el) {
    const fill = () => { const lo = +el.min || 0, hi = +(el.max || 100); el.style.setProperty('--fill', (el.value - lo) / (hi - lo) * 100 + '%') }
    el.addEventListener('input', fill); fill()
  },
}

/* ---------- the conductor: arrivals one after another, ambient motion one at a time ---------- */
const ARRIVE = '[motion=rise],[motion=fade],[motion=unfold],[motion=ink],[motion=draw],[motion=words]'
const AMBIENT = '[motion=breathe],[motion=float],[motion=turn],[motion=ripple]'
const queue = [], near = new Set(); let conducting = 0
const arrive = el => el.setAttribute('data-here', '')
function conduct() {
  const el = queue.shift()
  if (!el) return conducting = 0
  arrive(el)
  conducting = setTimeout(conduct, queue.length > 8 ? 40 : 110)
}
const seen = new IntersectionObserver(list => {
  for (const e of list) if (e.isIntersecting) { seen.unobserve(e.target); queue.push(e.target) }
  queue.sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1)
  if (!conducting) conduct()
}, { rootMargin: '0px 0px -8% 0px' })
const around = new IntersectionObserver(list => {
  for (const { target: el, isIntersecting: yes } of list) {
    if (yes) { near.add(el); el.getAnimations().forEach(a => a.currentTime = 0) } else { near.delete(el); el.removeAttribute('data-now') }
  }
  focus()
})
function focus() {
  let best, dist = Infinity
  for (const el of near) {
    if (!el.isConnected) { near.delete(el); continue }
    const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2)
    if (d < dist) { best = el; dist = d }
  }
  for (const el of near) el.toggleAttribute('data-now', el === best)
}
let ticking
addEventListener('scroll', () => { if (!ticking) ticking = setTimeout(() => { ticking = 0; focus() }, 150) }, { passive: true })

function motion(el) {
  const m = el.getAttribute('motion')
  if (el === root || m === 'none') return
  if (m === 'words' && !el.children.length) {
    let n = 0
    el.replaceChildren(...el.textContent.trim().split(/(\s+)/).map(w => {
      if (!w.trim()) return ' '
      const s = doc.createElement('span'); s.className = 'gem-w'; s.style.setProperty('--n', n++); s.textContent = w; return s
    }))
  }
  if (m === 'draw') $$('path,circle,line,polyline,rect,ellipse', el).forEach(s => s.setAttribute('pathLength', 1))
  if (el.matches(AMBIENT)) around.observe(el)
  else if (el.matches(ARRIVE)) navigator.webdriver ? arrive(el) : seen.observe(el) // automated screenshots see everything
}
addEventListener('beforeprint', () => $$(ARRIVE).forEach(arrive))

/* ---------- upgrade what is there and whatever arrives later ---------- */
const done = new WeakMap()
const once = (el, key, fn) => {
  let set = done.get(el); if (!set) done.set(el, set = new Set())
  if (!set.has(key)) { set.add(key); fn(el) }
}
let ready = false
function upgrade(scope) {
  const all = s => (scope.matches && scope.matches(s) ? [scope] : []).concat($$(s, scope))
  all('[icon]').forEach(icon)
  all('[badge]').forEach(badge)
  if (!ready) return
  all('[gem]').forEach(el => { const k = el.getAttribute('gem'); build[k] && once(el, k, build[k]) })
  for (const s in base) all(s).forEach(el => once(el, s, base[s]))
  all('[motion]').forEach(el => once(el, 'motion', motion))
}
new MutationObserver(list => {
  const todo = new Set()
  for (const m of list) {
    if (m.type === 'attributes') { todo.add(m.target); if (m.attributeName === 'badge' && !m.target.hasAttribute('badge')) badge(m.target) }
    else {
      m.addedNodes.forEach(n => n.nodeType === 1 && !n.matches('.gem-i, .gem-b') && todo.add(n))
      if (m.target.nodeType === 1 && m.target.matches('[icon], [badge]')) todo.add(m.target) // a framework replaced the text
    }
  }
  todo.forEach(el => el.isConnected && upgrade(el))
}).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['icon', 'gem', 'badge'] })

/* ---------- layers: native popover and dialog, plus placement and a fallback ---------- */
let opener
doc.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('button[commandfor], button[popovertarget]')
  opener = b || opener
  if (!b || !b.hasAttribute('commandfor') || 'commandForElement' in b) return
  const t = doc.getElementById(b.getAttribute('commandfor')), c = b.getAttribute('command')
  if (t && c === 'show-modal') t.showModal()
  if (t && c === 'close') t.close()
}, true)
doc.addEventListener('click', e => { // a click on the backdrop closes
  const d = e.target
  if (d.nodeName !== 'DIALOG' || !d.open || d.getAttribute('closedby') === 'none') return
  const r = d.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close()
})
function place(el, by, gap = 8, center) {
  const r = by.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight
  const x = center ? r.left + r.width / 2 - w / 2 : r.left
  const above = r.top - h - gap, below = r.bottom + gap
  const y = center ? (above > 8 ? above : below) : (below + h > innerHeight - 8 && above > 8 ? above : below)
  el.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px'; el.style.top = y + 'px'
}
let menuFor
addEventListener('scroll', () => { const m = menuFor && doc.querySelector('[gem=menu]:popover-open'); m && place(m, menuFor) }, { passive: true, capture: true })
doc.addEventListener('toggle', e => {
  const m = e.target
  if (!m.matches || !m.matches('[gem=menu][popover]')) return
  const b = doc.querySelector(`[popovertarget="${CSS.escape(m.id)}"]`)
  const open = e.newState === 'open'
  if (b) b.setAttribute('aria-expanded', open)
  if (open) { menuFor = opener || b; place(m, menuFor); const first = m.querySelector('a, button'); first && first.focus({ focusVisible: false }) }
}, true)
doc.addEventListener('keydown', e => {
  const m = e.target.closest && e.target.closest('[gem=menu]')
  if (!m || !/^Arrow(Up|Down)$/.test(e.key)) return
  e.preventDefault()
  const items = $$('a, button', m), n = items.indexOf(doc.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)
  items[(n + items.length) % items.length].focus()
})
doc.addEventListener('click', e => {
  const m = e.target.closest && e.target.closest('[gem=menu] > :is(a, button)')
  m && m.parentNode.hidePopover && m.parentNode.hidePopover()
})

let tip, tipFor
const untip = () => { if (tip) { tip.remove(); tipFor.removeAttribute('aria-describedby'); tip = null } }
const showTip = e => {
  const el = e.target.closest && e.target.closest('[tip]')
  if (el === tipFor && tip) return
  untip(); if (!el) return
  tipFor = el; tip = make('<div class="gem-tip" popover="manual" role="tooltip" id="gem-tip"></div>')
  tip.textContent = el.getAttribute('tip'); doc.body.append(tip); tip.showPopover && tip.showPopover()
  place(tip, el, 8, true); el.setAttribute('aria-describedby', 'gem-tip')
}
doc.addEventListener('pointerover', showTip); doc.addEventListener('focusin', showTip)
doc.addEventListener('focusout', untip); addEventListener('scroll', untip, true)
doc.addEventListener('keydown', e => e.key === 'Escape' && untip())

/* ---------- api ---------- */
let toasts
function toast(text, { icon: name, time = 3500 } = {}) {
  if (!toasts || !toasts.isConnected) { toasts = make('<div class="gem-toasts" popover="manual" role="status"></div>'); doc.body.append(toasts) }
  if (toasts.showPopover) { if (toasts.matches(':popover-open')) toasts.hidePopover(); toasts.showPopover() }
  const t = make('<div class="gem-toast"></div>'); t.textContent = text
  if (ICONS[name]) { t.setAttribute('icon', name); t.setAttribute('data-play', ''); icon(t) }
  toasts.append(t)
  setTimeout(() => { t.style.opacity = 0; setTimeout(() => t.remove(), still() ? 0 : 600) }, time)
}
const isDark = () => { const t = root.getAttribute('tone'); return t ? t === 'yin' : darkSystem.matches }
function theme(tone, from) {
  if (tone === (darkSystem.matches ? 'yin' : 'yang')) tone = 'auto' // same as the system: follow it again
  store.set('gem-tone', tone === 'auto' ? null : tone)
  const set = () => tone === 'auto' ? root.removeAttribute('tone') : root.setAttribute('tone', tone)
  if (!doc.startViewTransition || still()) return set()
  const r = from ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }
  const x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const time = ms('--moment') * 1.3
  doc.startViewTransition(set).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
    { duration: time, easing: 'cubic-bezier(.45,0,.35,1)', pseudoElement: '::view-transition-new(root)' }), () => {})
}

/* ---------- the check: tells people and AIs what to fix, in words they can act on ---------- */
function closest(word, list) {
  const cost = (a, b) => {
    let row = [...Array(b.length + 1).keys()]
    for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next }
    return row[b.length]
  }
  return list.map(w => [cost(word, w), w]).sort((a, b) => a[0] - b[0])[0][1]
}
function check(scope = doc) {
  const out = [], add = (el, problem, fix) => out.push({ problem, fix, html: el.cloneNode(false).outerHTML.slice(0, 160), element: el })
  for (const [attr, list] of Object.entries({ gem: Object.keys(NAMES.gem), icon: Object.keys(ICONS), motion: NAMES.motion, tone: NAMES.tone })) {
    for (const el of $$(`[${attr}]`, scope)) {
      const v = el.getAttribute(attr)
      if (!list.includes(v)) add(el, `${attr}="${v}" does not exist`, `Did you mean ${attr}="${closest(v, list)}"? All values: ${list.join(', ')}`)
      else if (attr === 'gem' && NAMES.gem[v] && !el.matches(NAMES.gem[v])) add(el, `gem="${v}" is on <${el.localName}>`, `Use it on: ${NAMES.gem[v]}`)
      if (attr === 'icon' && el.matches('input, img, textarea, select')) add(el, `<${el.localName}> cannot hold an icon`, 'Wrap it: <span gem="field" icon="search"><input></span>')
    }
  }
  $$('[gem=yinyang][badge], input[badge], img[badge]', scope).forEach(el => add(el, 'badge does not work here', 'Use it on a button, link, tab section, avatar, card, list item or heading'))
  const named = el => ownText(el) || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title || el.querySelector('img[alt]:not([alt=""])')
  $$('button, a[href]', scope).forEach(el => named(el) || add(el, 'This control has no name', 'Add text or aria-label="…"'))
  $$('img:not([alt])', scope).forEach(el => add(el, 'Image without alt', 'Add alt="…", or alt="" if it is decoration'))
  $$('input:not([type=hidden], [type=submit], [type=button], [type=reset]), select, textarea', scope).forEach(el => (el.labels && el.labels.length) || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || add(el, 'Field without label', 'Wrap it: <label>Name <input></label>'))
  $$('[gem=tabs] > section:not([aria-label])', scope).forEach(el => add(el, 'Tab without title', 'Add aria-label="Title" to the <section>'))
  for (const a of ['commandfor', 'popovertarget']) $$(`[${a}]`, scope).forEach(el => doc.getElementById(el.getAttribute(a)) || add(el, `${a}="${el.getAttribute(a)}" points to nothing`, 'Create an element with this id'))
  if (!doc.querySelector('meta[name=viewport]')) add(doc.head, 'No viewport meta tag', '<meta name="viewport" content="width=device-width, initial-scale=1">')
  return out
}

window.GEM = {
  version: '__VERSION__', icons: Object.keys(ICONS), names: NAMES, words,
  toast, theme, check, svg: name => ICONS[name] ? svg(name) : '',
  still(on = true) { on ? root.setAttribute('motion', 'none') : root.removeAttribute('motion'); store.set('gem-still', on ? 1 : null) },
}

const start = () => {
  ready = true; upgrade(doc)
  if (/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname) || /[?&]gem-check/.test(location.search)) setTimeout(() => {
    const found = check()
    found.forEach(f => console.warn(`GEM: ${f.problem}. ${f.fix}\n  ${f.html}`))
    if (!found.length) console.info('GEM: nothing to fix.')
  }, 400)
}
doc.readyState === 'loading' ? doc.addEventListener('DOMContentLoaded', start) : start()
})()
