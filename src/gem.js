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
  en: { menu: 'Menu', theme: 'Switch light and dark', copy: 'Copy', copied: 'Copied', back: 'Back', next: 'Next', top: 'Back to top', begin: 'Begin', stop: 'Stop', in: 'Breathe in', out: 'Breathe out', done: 'Well done.', ready: 'Four breaths, whenever you like.', news: 'new', less: 'Less', more: 'More', show: 'Show password', remove: 'Remove', close: 'Close', search: 'Search', none: 'Nothing found', compare: 'Move the dividing line', open: 'Open', days: 'days', hours: 'hours', minutes: 'min', seconds: 'sec', month: 'Next month', before: 'Previous month' },
  de: { menu: 'Menü', theme: 'Hell und dunkel wechseln', copy: 'Kopieren', copied: 'Kopiert', back: 'Zurück', next: 'Weiter', top: 'Nach oben', begin: 'Beginnen', stop: 'Beenden', in: 'Einatmen', out: 'Ausatmen', done: 'Schön.', ready: 'Vier Atemzüge, wann du magst.', news: 'neu', less: 'Weniger', more: 'Mehr', show: 'Passwort zeigen', remove: 'Entfernen', close: 'Schließen', search: 'Suchen', none: 'Nichts gefunden', compare: 'Trennlinie verschieben', open: 'Öffnen', days: 'Tage', hours: 'Std.', minutes: 'Min.', seconds: 'Sek.', month: 'Nächster Monat', before: 'Voriger Monat' },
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
const tool = (name, label, more = '') => { const b = make(`<button type="button" gem="quiet" icon="${name}" aria-label="${say(label)}" ${more}></button>`); icon(b); return b }
const tell = el => ['input', 'change'].forEach(n => el.dispatchEvent(new Event(n, { bubbles: true })))
// "1.200", "1,200", "3,5 %" and "€ 40" are numbers, "Room 4" is not
const num = s => {
  s = s.trim(); if (!/^[^\p{L}\d]*\d[\d.,\s]*\P{N}{0,5}$/u.test(s)) return NaN
  const n = s.replace(/[^\d.,-]/g, '').replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.')
  return parseFloat(n)
}
const id = el => el.id || (el.id = 'gem-' + ++uid)
__WORLD__
const build = {
  world,
  pile: el => [...el.children].forEach((c, n) => c.style.setProperty('--n', n)),
  journey(el) { // scrolling down moves sideways
    const pin = make('<div class="gem-pin"><div class="gem-lane"></div></div>'), lane = pin.firstElementChild
    lane.append(...el.children); el.append(pin)
    const way = () => Math.max(0, lane.scrollWidth - pin.clientWidth)
    const go = () => { if (still()) return lane.style.transform = ''; const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (parseFloat(getComputedStyle(pin).top) - r.top) / (way() || 1))); lane.style.transform = `translateX(${-p * way()}px)` }
    new ResizeObserver(() => { el.style.setProperty('--way', way() + 'px'); go() }).observe(pin)
    whileNear(el, go)
    lane.addEventListener('focusin', e => { // the tab key reaches cards that are still outside
      const c = [...lane.children].find(x => x.contains(e.target)); if (!c || still()) return
      const want = Math.min(way(), Math.max(0, c.offsetLeft - (pin.clientWidth - c.offsetWidth) / 2))
      pin.scrollLeft = 0; scrollTo({ top: scrollY + el.getBoundingClientRect().top - parseFloat(getComputedStyle(pin).top) + want, behavior: 'smooth' })
    })
  },
  marquee(el) {
    const lane = make('<div class="gem-lane"><div></div></div>'), one = lane.firstElementChild
    one.append(...el.childNodes); el.append(lane)
    const twin = one.cloneNode(true); twin.inert = true; twin.setAttribute('aria-hidden', 'true')
    $$('[id]', twin).forEach(x => x.removeAttribute('id'))
    if (!still()) lane.append(twin)
    new ResizeObserver(() => { one.style.minWidth = twin.style.minWidth = el.clientWidth + 'px'; el.style.setProperty('--time', one.offsetWidth / 45 + 's') }).observe(el)
    new IntersectionObserver(l => el.toggleAttribute('data-live', l.at(-1).isIntersecting)).observe(el)
  },
  countdown(el) {
    const parts = ['days', 'hours', 'minutes', 'seconds'], cells = parts.map(() => make('<span aria-hidden="true"><b></b><i style="font-style:normal"></i></span>'))
    const end = () => new Date(el.dateTime).getTime(); if (isNaN(end())) return
    el.replaceChildren(...cells); el.setAttribute('role', 'timer')
    const tick = () => {
      const s = Math.max(0, Math.ceil((end() - Date.now()) / 1000)), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      cells.forEach((c, i) => { const t = i ? String(v[i]).padStart(2, '0') : String(v[i]); if (c.firstChild.textContent !== t) c.firstChild.textContent = t; if (c.lastChild.textContent !== say(parts[i])) c.lastChild.textContent = say(parts[i]) })
      const name = parts.slice(0, 3).map((p, i) => `${v[i]} ${say(p)}`).join(' '); if (el.getAttribute('aria-label') !== name) el.setAttribute('aria-label', name)
      if (!s) { clearInterval(timer); el.dispatchEvent(new Event('done', { bubbles: true })) } else if (!el.isConnected) clearInterval(timer)
    }
    const timer = setInterval(tick, 1000); tick()
  },
  calendar(el) {
    const input = el.querySelector('input[type=date]'); if (!input) return
    const box = make('<div class="gem-month"><div><span aria-live="polite"></span></div><div class="gem-days"></div></div>'), [head, days] = box.children, title = head.firstElementChild
    const back = tool('chevron-left', 'before'), next = tool('chevron-right', 'month'); head.prepend(back); head.append(next); el.append(box)
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const read = v => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(v); return m && new Date(m[1], m[2] - 1, m[3]) }
    let shown = read(input.value) || new Date()
    const draw = () => {
      const lang = root.lang || 'en', y = shown.getFullYear(), m = shown.getMonth(), first = lang === 'en' || /-US$/.test(lang) ? 0 : 1 // weeks start on Sunday or Monday
      const lead = (new Date(y, m, 1).getDay() - first + 7) % 7, count = new Date(y, m + 1, 0).getDate(), fmt = o => new Intl.DateTimeFormat(lang, o)
      title.textContent = fmt({ month: 'long', year: 'numeric' }).format(new Date(y, m, 1))
      days.replaceChildren(...[...Array(7)].map((_, i) => { const s = doc.createElement('small'); s.textContent = fmt({ weekday: 'short' }).format(new Date(2023, 0, 1 + first + i)); s.setAttribute('aria-hidden', 'true'); return s }),
        ...[...Array(count)].map((_, i) => {
          const d = new Date(y, m, i + 1), v = iso(d), b = make('<button type="button" class="gem-day"></button>')
          b.textContent = i + 1; b.setAttribute('aria-label', fmt({ dateStyle: 'full' }).format(d)); b.setAttribute('aria-pressed', v === input.value); b.dataset.v = v
          if (!i) b.style.gridColumnStart = lead + 1
          if (v === iso(new Date())) b.setAttribute('aria-current', 'date')
          b.disabled = !!(input.min && v < input.min) || !!(input.max && v > input.max) || input.disabled; return b
        }))
    }
    const move = n => { shown = new Date(shown.getFullYear(), shown.getMonth() + n, 1); draw() }
    back.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1))
    days.addEventListener('click', e => { const b = e.target.closest('.gem-day'); if (!b) return; input.value = b.dataset.v; tell(input); const n = $$('.gem-day', days).find(x => x.dataset.v === b.dataset.v); n && n.focus({ focusVisible: false }) })
    days.addEventListener('keydown', e => {
      const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], from = by && read(e.target.dataset.v || ''); if (!from) return
      e.preventDefault(); from.setDate(from.getDate() + by)
      if (from.getMonth() !== shown.getMonth() || from.getFullYear() !== shown.getFullYear()) { shown = from; draw() }
      const b = $$('.gem-day', days).find(x => x.dataset.v === iso(from)); b && b.focus()
    })
    input.addEventListener('input', () => { shown = read(input.value) || shown; draw() }); doc.addEventListener('gem:lang', draw); draw()
  },
  wizard(el) { // each fieldset is one step
    const steps = $$(':scope > fieldset', el); if (!steps.length) return
    const send = $$(':scope > button:not([type=button]), :scope > input[type=submit]', el)[0], way = make('<ol class="gem-way"></ol>')
    const back = make('<button type="button" gem="ghost"></button>'), next = make('<button type="button"></button>'), row = make('<div gem="row"></div>'); let at = 0
    way.append(...steps.map(() => doc.createElement('li')))
    row.append(back, next); if (send) row.append(send); el.prepend(way); el.append(row)
    const show = focus => {
      steps.forEach((s, i) => { s.hidden = i !== at; const li = way.children[i], l = s.querySelector('legend'); li.textContent = l ? l.textContent : i + 1; li.toggleAttribute('data-done', i < at); i === at ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current') })
      back.hidden = !at; next.hidden = at === steps.length - 1; if (send) send.hidden = at !== steps.length - 1
      back.textContent = say('back'); next.textContent = say('next')
      if (focus) { const f = steps[at].querySelector('input, select, textarea, button'); f && f.focus() }
    }
    const go = n => {
      if (n > at && ![...steps[at].elements].every(f => f.reportValidity())) return
      el.toggleAttribute('data-back', n < at); at = Math.max(0, Math.min(n, steps.length - 1)); show(true)
    }
    back.addEventListener('click', () => go(at - 1)); next.addEventListener('click', () => go(at + 1))
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input') && !e.isComposing && at < steps.length - 1 && !e.defaultPrevented) { e.preventDefault(); go(at + 1) } })
    el.addEventListener('reset', () => { at = 0; show() }); doc.addEventListener('gem:lang', () => setTimeout(show)); show()
  },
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
    const sign = make(`<span class="gem-stone">${svg('gem')}</span>`), text = make('<p role="status"></p>'), b = make('<button type="button" gem="ghost"></button>')
    let timer, on = false
    const stop = msg => { on = false; clearTimeout(timer); sign.removeAttribute('data-in'); el.style.setProperty('--part', .1); sign.style.rotate = ''; text.textContent = msg; b.textContent = say('begin') }
    const step = (n) => {
      if (n >= 8) return stop(say('done'))
      const into = n % 2 === 0, part = into ? .4 : .6 // the way out is longer than the way in
      el.style.setProperty('--part', part)
      sign.toggleAttribute('data-in', into); sign.style.rotate = (n + 1) * 90 + 'deg'
      text.textContent = say(into ? 'in' : 'out')
      timer = setTimeout(() => step(n + 1), ms('--breath') * part)
    }
    b.addEventListener('click', () => on ? stop(say('ready')) : (on = true, b.textContent = say('stop'), step(0)))
    el.append(sign, text, b); stop(say('ready'))
    doc.addEventListener('gem:lang', () => on || stop(say('ready')))
  },
  number(el) {
    const input = el.querySelector('input'); if (!input) return
    // the arrow keys do the same, so the buttons stay out of the tab order and out of the field's name
    const [less, more] = [['minus', 'less', 'stepDown'], ['plus', 'more', 'stepUp']].map(([name, label, step]) => {
      const b = tool(name, label, 'tabindex="-1" aria-hidden="true"')
      b.addEventListener('click', () => { input[step](); tell(input) }); el.append(b); return b
    })
    const edge = () => { const v = input.valueAsNumber; less.disabled = input.min !== '' && v <= +input.min; more.disabled = input.max !== '' && v >= +input.max }
    input.addEventListener('input', edge); edge()
  },
  rating(el) {
    const text = () => el.setAttribute('aria-valuetext', `${el.value} / ${el.max || 5}`)
    if (!el.max) { const v = el.getAttribute('value'); el.max = 5; if (v) el.value = v }
    el.style.setProperty('--n', el.max); el.addEventListener('input', text); text()
    el.addEventListener('click', e => { // the star under the finger counts, not the nearest step
      if (!e.detail) return
      const r = el.getBoundingClientRect(), v = Math.max(1, Math.ceil((e.clientX - r.left) / r.width * el.max))
      if (v !== +el.value) { el.value = v; tell(el) }
    })
  },
  drop(el) {
    const input = el.querySelector('input[type=file]'); if (!input) return
    const names = make('<span class="gem-files" aria-live="polite"></span>'); el.append(names)
    input.addEventListener('change', () => { names.textContent = [...input.files].map(f => f.name).join(', ') })
    for (const n of ['dragenter', 'dragleave', 'drop']) input.addEventListener(n, () => el.toggleAttribute('data-over', n === 'dragenter'))
  },
  code(el) { el.style.setProperty('--n', el.maxLength > 0 ? el.maxLength : 6) },
  tags(el) {
    const store = el.querySelector('input'); if (!store) return
    const entry = store.cloneNode(); let list = store.value.split(',').map(s => s.trim()).filter(Boolean)
    for (const a of ['name', 'value', 'required']) entry.removeAttribute(a)
    store.removeAttribute('id'); store.type = 'hidden'; entry.value = ''; store.after(entry)
    const draw = say => {
      $$(':scope > .gem-tag', el).forEach(b => b.remove())
      for (const text of list) {
        const b = tool('close', 'remove'); b.className = 'gem-tag'; b.setAttribute('aria-label', `${b.getAttribute('aria-label')}: ${text}`); b.append(text); icon(b); el.append(b)
        b.addEventListener('click', () => { list = list.filter(x => x !== text); draw(true); entry.focus() })
      }
      store.value = list.join(', '); if (say) tell(store)
    }
    const take = () => { const more = entry.value.split(',').map(s => s.trim()).filter(s => s && !list.includes(s)); entry.value = ''; if (more.length) { list.push(...new Set(more)); draw(true) } }
    entry.addEventListener('keydown', e => {
      if (e.isComposing) return
      if (e.key === ',' || (e.key === 'Enter' && entry.value.trim())) { e.preventDefault(); take() }
      if (e.key === 'Backspace' && !entry.value && list.length) { list.pop(); draw(true) }
    })
    entry.addEventListener('blur', take)
    el.addEventListener('click', e => e.target === el && entry.focus()); draw()
  },
  side(el) { // marks the section you are reading
    const links = () => $$('a[href^="#"]', el).map(a => [a, doc.getElementById(decodeURIComponent(a.hash.slice(1)))]).filter(x => x[1])
    let frame
    const mark = () => {
      frame = 0; const all = links(); if (!all.length) return
      const end = scrollY > 0 && scrollY + innerHeight > root.scrollHeight - 4
      let now = all[0]
      for (const x of all) if (x[1].getBoundingClientRect().top < 140) now = x
      if (end && all.at(-1)[1].getBoundingClientRect().top < innerHeight) now = all.at(-1)
      for (const [a] of all) a === now[0] ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
    }
    addEventListener('scroll', () => { frame ||= requestAnimationFrame(mark) }, { passive: true }); mark()
  },
  palette(el) {
    const found = make('<div class="gem-found"></div>'); found.append(...el.childNodes)
    const field = make(`<div gem="field" icon="search"><input type="search" autofocus autocomplete="off"></div>`), input = field.firstElementChild, none = make('<p role="status"></p>')
    icon(field)
    const name = () => { input.placeholder = say('search'); input.setAttribute('aria-label', say('search')); el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby') || el.setAttribute('aria-label', say('search')) }
    name(); doc.addEventListener('gem:lang', name)
    const items = () => $$('a, button', found), shown = () => items().filter(i => !i.hidden)
    const filter = () => {
      const wanted = input.value.toLowerCase().split(/\s+/).filter(Boolean)
      items().forEach(i => { const t = i.textContent.toLowerCase(); i.hidden = !wanted.every(w => t.includes(w)); i.removeAttribute('data-first') })
      const first = shown()[0]; none.textContent = first ? '' : say('none')
      if (first && wanted.length) first.setAttribute('data-first', '')
    }
    input.addEventListener('input', filter)
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target === input) { e.preventDefault(); const f = shown()[0]; if (f && input.value.trim()) f.click() }
      if (!/^Arrow(Up|Down)$/.test(e.key)) return
      e.preventDefault(); const all = [input, ...shown()], n = all.indexOf(doc.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)
      all[(n + all.length) % all.length].focus()
    })
    found.addEventListener('click', e => e.target.closest('a, button') && el.close())
    el.addEventListener('close', () => { input.value = ''; filter() })
    el.append(field, found, none)
  },
  banner(el) {
    const key = el.id && 'gem-closed-' + el.id
    if (key && store.get(key)) return el.hidden = true
    const b = tool('close', 'close'); el.append(b)
    b.addEventListener('click', () => { el.hidden = true; key && store.set(key, 1) })
  },
  compare(el) {
    const r = make(`<input type="range" value="50" aria-label="${say('compare')}">`)
    r.addEventListener('input', () => el.style.setProperty('--at', r.value + '%')); el.append(r)
  },
  gallery(el) {
    const shots = $$('img', el); if (!shots.length) return
    const view = make('<dialog class="gem-view"><img alt=""><p aria-live="polite"></p></dialog>'), [big, text] = view.children; let at = 0
    const show = n => { at = (n + shots.length) % shots.length; const s = shots[at], a = s.closest('a'); big.src = a ? a.href : s.currentSrc || s.src; big.alt = s.alt; text.textContent = s.alt; view.setAttribute('aria-label', s.alt) }
    const steps = [['arrow-left', 'back', () => show(at - 1)], ['arrow-right', 'next', () => show(at + 1)], ['close', 'close', () => view.close()]]
    const row = make('<div gem="row"></div>'); view.append(row)
    for (const [name, label, run] of steps) { const b = tool(name, label); b.addEventListener('click', run); row.append(b); if (shots.length < 2 && name !== 'close') b.hidden = true }
    view.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at + d) } })
    shots.forEach((s, n) => {
      let by = s.closest('a')
      if (!by || !el.contains(by)) { by = make('<button type="button" class="gem-shot"></button>'); s.replaceWith(by); by.append(s) }
      by.addEventListener('click', e => { e.preventDefault(); if (!view.isConnected) doc.body.append(view); show(n); view.showModal() })
    })
  },
  ring(el) {
    const p = el.querySelector('progress'); if (!p) return
    const text = make('<b aria-hidden="true"></b>'); p.after(text)
    const sync = () => { const v = Math.max(0, p.position); el.style.setProperty('--ring', v); text.textContent = p.position < 0 ? '…' : Math.round(v * 100) + ' %' }
    new MutationObserver(sync).observe(p, { attributes: true }); sync()
  },
  bars(el) {
    const sync = () => {
      const cells = $$('tbody tr', el).map(r => r.cells[r.cells.length - 1]).filter(Boolean), v = cells.map(c => num(c.textContent) || 0), max = Math.max(...v, 0) || 1
      cells.forEach((c, i) => c.style.setProperty('--v', v[i] / max))
    }
    new MutationObserver(sync).observe(el, { childList: true, subtree: true, characterData: true }); sync()
  },
  sort(el) {
    const heads = $$('thead th', el)
    heads.forEach((th, n) => {
      if (!th.textContent.trim()) return
      const b = make('<button type="button" class="gem-sort" icon="chevron-down"></button>'); b.append(...th.childNodes); icon(b); th.append(b)
      b.addEventListener('click', () => {
        const up = th.getAttribute('aria-sort') !== 'ascending'
        heads.forEach(h => h.removeAttribute('aria-sort')); th.setAttribute('aria-sort', up ? 'ascending' : 'descending')
        for (const body of el.tBodies) {
          const rows = [...body.rows].map(r => { const c = r.cells[n], t = c && c.querySelector('time[datetime]'); return [r, t ? t.dateTime : c ? c.textContent.trim() : ''] })
          const digits = rows.every(r => !r[1] || !isNaN(num(r[1])))
          rows.sort((a, b) => !a[1] - !b[1] || (up ? 1 : -1) * (digits ? num(a[1]) - num(b[1]) : a[1].localeCompare(b[1], root.lang || 'en', { numeric: true }))) // empty cells stay last
          body.append(...rows.map(r => r[0]))
        }
      })
    })
  },
}
doc.addEventListener('keydown', e => { // Cmd or Ctrl and K opens the first palette
  if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return
  const p = doc.querySelector('dialog[gem=palette]'); if (!p) return
  e.preventDefault(); if (p.open) p.close(); else if (!doc.querySelector('dialog:modal')) p.showModal()
})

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
  '[gem=field] > input[type=password]'(el) {
    const b = tool('eye', 'show', 'aria-pressed="false"'); el.after(b)
    b.addEventListener('click', () => { const on = el.type === 'password'; el.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on) })
  },
  'input[type=range]'(el) {
    const fill = () => { const lo = el.matches('[gem=rating]') ? 0 : +el.min || 0, hi = +(el.max || 100); el.style.setProperty('--fill', (el.value - lo) / (hi - lo) * 100 + '%') }
    el.addEventListener('input', fill); fill()
  },
}

/* ---------- the conductor: arrivals one after another, ambient motion one at a time ---------- */
const ARRIVE = '[motion=rise],[motion=fade],[motion=unfold],[motion=ink],[motion=draw],[motion=words],[motion=left],[motion=right],[motion=pop],[motion=focus],[motion=flip],[motion=count],[motion=cascade]'
const LINKED = '[motion=parallax],[motion=drift],[motion=zoom],[motion=tilt],[motion=roll],[motion=read]'
const AMBIENT = '[motion=breathe],[motion=float],[motion=turn],[motion=ripple]'
const queue = [], near = new Set(); let conducting = 0
const arrive = el => { el.setAttribute('data-here', ''); if (el.matches('[motion=count]')) count(el) }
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
/* counts up to the first number in the text and keeps its separators */
function count(el) {
  const node = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.data)); if (!node || still() || navigator.webdriver) return
  const full = node.data, m = /\d[\d.,]*\d|\d/.exec(full), digits = m[0].replace(/\D/g, ''), goal = +digits, time = ms('--moment') * 2.4, start = performance.now()
  const write = v => { let d = String(Math.round(v)).padStart(digits.length, '0'), i = 0; const s = m[0].replace(/\d/g, () => d[i++]); return full.slice(0, m.index) + s.replace(/^[0.,]+(?=\d{1,3}([.,]|$))/, '') + full.slice(m.index + m[0].length) }
  let shown = node.data = write(0)
  const step = now => { if (node.data !== shown) return; const t = Math.min(1, Math.max(0, now - start) / time); shown = node.data = t < 1 ? write(goal * (1 - (1 - t) ** 3)) : full; if (t < 1) requestAnimationFrame(step) }
  requestAnimationFrame(step)
}

/* tied to the scroll: only what is near the window is measured, once per frame */
const linked = new Map(); let drawing
const redraw = () => { drawing ||= requestAnimationFrame(() => { drawing = 0; for (const [el, x] of linked) if (x.near) x.run(el) }) }
const nearby = new IntersectionObserver(l => { for (const e of l) { const x = linked.get(e.target); if (x) { x.near = e.isIntersecting; x.run(e.target) } } }, { rootMargin: '40% 60%' })
function whileNear(el, run) { linked.set(el, { run }); nearby.observe(el); run(el) }
addEventListener('scroll', redraw, { passive: true }); addEventListener('resize', redraw)
function travel(el) {
  if (!el.isConnected) { nearby.unobserve(el); return linked.delete(el) }
  let top = 0; for (let n = el; n; n = n.offsetParent) top += n.offsetTop // the layout place, untouched by the motion itself
  const h = el.offsetHeight, view = innerHeight, y = top - scrollY, end = Math.max(0, root.scrollHeight - view)
  const room = Math.max(1, Math.min(view * .6, view - (top - end))), clamp = v => Math.min(1, Math.max(0, v)).toFixed(4)
  el.style.setProperty('--s', clamp((view - y) / (view + h))); el.style.setProperty('--in', clamp((view - y) / room))
}

let ticking
addEventListener('scroll', () => { if (!ticking) ticking = setTimeout(() => { ticking = 0; focus() }, 150) }, { passive: true })

function split(el) {
  if (el.children.length) return
  let n = 0
  el.replaceChildren(...el.textContent.trim().split(/(\s+)/).map(w => {
    if (!w.trim()) return ' '
    const s = doc.createElement('span'); s.className = 'gem-w'; s.style.setProperty('--n', n++); s.textContent = w; return s
  })); el.style.setProperty('--of', n)
}
doc.addEventListener('gem:lang', () => $$('[motion=words], [motion=read]').forEach(split))
function motion(el) {
  const m = el.getAttribute('motion')
  if (el === root || m === 'none') return
  if (m === 'cascade') [...el.children].forEach((c, n) => c.style.setProperty('--n', n))
  if (m === 'words' || m === 'read') split(el)
  if (m === 'draw') $$('path,circle,line,polyline,rect,ellipse', el).forEach(s => s.setAttribute('pathLength', 1))
  if (el.matches(LINKED)) whileNear(el, travel)
  else if (el.matches(AMBIENT)) around.observe(el)
  else if (el.matches(ARRIVE)) navigator.webdriver ? arrive(el) : seen.observe(el) // automated screenshots see everything
}
/* fingers do not hover: there, things move when tapped, and once when they come into view */
const touch = matchMedia('(hover: none)').matches
root.toggleAttribute('data-touch', touch)
const LIVELY = '[icon]:not(.gem-copy, [gem=enso]), [gem=flow]:not([aria-pressed=true])'
const WAVES = 'button:not([gem]), a[gem=button], [gem=ghost]'
function play(el, how = '') {
  if (el.hasAttribute('data-play') || still()) return
  el.setAttribute('data-play', how)
  setTimeout(() => el.removeAttribute('data-play'), ms('--moment') * (el.matches('[gem=flow]') ? 2.2 : 1.6)) // then the wave flows back
}
doc.addEventListener('pointerup', e => { const el = e.pointerType !== 'mouse' && e.target.closest && e.target.closest(`${LIVELY}, ${WAVES}`); el && play(el, 'tap') }) // scrolling ends in pointercancel, not here
const parade = []; let parading
const march = () => { const el = parade.shift(); parading = el && setTimeout(march, parade.length > 8 ? 50 : 160); el && play(el) }
const greet = touch && new IntersectionObserver(list => {
  for (const e of list) if (e.isIntersecting) { greet.unobserve(e.target); parade.push(e.target) }
  if (!parading) march()
}, { rootMargin: '-8% 0px -14% 0px', threshold: .6 })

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
  all('[gem=yinyang]').forEach(el => el.setAttribute('gem', 'flow')) // its name before 0.4
  all('[icon]').forEach(icon)
  all('[badge]').forEach(badge)
  if (!ready) return
  all('[gem]').forEach(el => { const k = el.getAttribute('gem'); build[k] && once(el, k, build[k]) })
  for (const s in base) all(s).forEach(el => once(el, s, base[s]))
  if (greet) all(LIVELY).forEach(el => once(el, 'greet', x => greet.observe(x)))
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
  for (const [k, inner] of Object.entries({ field: 'input, select, textarea', number: 'input[type=number]', tags: 'input', drop: 'input[type=file]', ring: 'progress', gallery: 'img', palette: 'a, .gem-found button', world: 'a', calendar: 'input[type=date]', wizard: 'fieldset', journey: '.gem-lane > *', pile: ':scope > *', plans: ':scope > *', bars: 'tbody td', sort: 'thead th' })) {
    $$(`[gem=${k}]`, scope).forEach(el => el.querySelector(inner) || add(el, `gem="${k}" is missing its content`, `Put this inside: ${inner}`))
  }
  $$('[gem=compare]', scope).forEach(el => el.children.length === 3 || add(el, 'gem="compare" needs exactly two children', 'Put two images or two blocks inside'))
  $$('[gem=flow][badge], input[badge], img[badge]', scope).forEach(el => add(el, 'badge does not work here', 'Use it on a button, link, tab section, avatar, card, list item or heading'))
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
  ready = true; upgrade(doc); comeIn()
  if (/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname) || /[?&]gem-check/.test(location.search)) setTimeout(() => {
    const found = check()
    found.forEach(f => console.warn(`GEM: ${f.problem}. ${f.fix}\n  ${f.html}`))
    if (!found.length) console.info('GEM: nothing to fix.')
  }, 400)
}
doc.readyState === 'loading' ? doc.addEventListener('DOMContentLoaded', start) : start()
})()
