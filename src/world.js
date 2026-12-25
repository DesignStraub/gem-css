/* gem="world": links become places on a map. The stone walks the path, then the page opens.
   A flat SVG lies tilted in space, everything on it stands upright. Without JavaScript it is a list of links. */
const TILT = 50, SVG = 'http://www.w3.org/2000/svg'
const PROPS = { // what grows beside the path: [width, height, drawing]
  pine: [44, 64, '<path class="a" d="M22 3 36 26H29L40 45H4L15 26H8z"/><path class="b" d="M22 3 36 26H29L40 45H22z"/><path d="M22 45v17" stroke-width="4"/>'],
  hill: [92, 50, '<path class="a" d="M3 49C10 14 30 3 46 3s36 11 43 46z"/><path class="b" d="M46 3c16 0 36 11 43 46H62C62 30 57 12 46 3z"/>'],
  cairn: [46, 48, '<rect class="a" x="4" y="32" width="38" height="14" rx="7"/><rect class="b" x="9" y="18" width="27" height="14" rx="7"/><rect class="a" x="15" y="6" width="16" height="12" rx="6"/>'],
  bush: [50, 32, '<path class="a" d="M4 31a10 10 0 0 1 6-17 13 13 0 0 1 24-5 11 11 0 0 1 11 22z"/><path class="b" d="M34 9a11 11 0 0 1 11 22H31c6-6 7-15 3-22z"/>'],
  cloud: [104, 44, '<path class="a" d="M16 42a13 13 0 0 1 2-26 20 20 0 0 1 37-7 15 15 0 0 1 25 9 12 12 0 0 1 8 24z"/>'],
}
const stands = (name, x, y, more = '') => { const [w, h, d] = PROPS[name]; return make(`<span class="gem-prop" data-p="${name}" aria-hidden="true" style="left:${x}px;top:${y}px;${more}"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${d}</svg></span>`) }

/* the sign in 3D: eight faces, black and white in turn */
function stone(size) {
  const el = make(`<svg viewBox="-26 -36 52 72" width="${size}" height="${size * 72 / 52}"></svg>`)
  const faces = [...Array(8)].map((_, n) => { const p = doc.createElementNS(SVG, 'polygon'); p.setAttribute('class', (n + (n > 3)) % 2 ? 'b' : 'a'); el.append(p); return p })
  el.turn = angle => faces.forEach((p, n) => {
    const a = angle + (n % 4) * Math.PI / 2, front = Math.sin(a + Math.PI / 4) > 0
    p.style.display = front ? '' : 'none'; if (!front) return
    const at = t => `${(Math.cos(t) * 22).toFixed(1)},${(Math.sin(t) * 6 - 4).toFixed(1)}`
    p.setAttribute('points', `0,${n < 4 ? -32 : 32} ${at(a)} ${at(a + Math.PI / 2)}`)
  })
  return el
}

/* leaving and arriving: the page closes to the shape of the stone, and opens again */
const shape = (x, y, r) => `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x}px ${y - r}px, ${x + r}px ${y}px, ${x}px ${y + r}px, ${x - r}px ${y}px, ${x}px ${y - r}px)`
let iris
function shutter(open, x = innerWidth / 2, y = innerHeight / 2) {
  if (!iris) { iris = make('<div class="gem-iris" aria-hidden="true"></div>'); root.append(iris) }
  const mine = iris, far = innerWidth + innerHeight, steps = [shape(x, y, far), shape(x, y, 0)]
  if (open) steps.reverse()
  mine.style.clipPath = steps[1]
  const end = () => { if (open) { mine.remove(); if (iris === mine) iris = null } }
  return mine.animate({ clipPath: steps }, { duration: ms('--moment') * (open ? 1.3 : 1.1), easing: open ? 'cubic-bezier(.5,0,.8,.6)' : 'cubic-bezier(.2,.5,.4,1)' }).finished.then(end, end)
}
const session = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v) } catch { return null } }
addEventListener('pageshow', e => { if (e.persisted && iris) { iris.remove(); iris = null } })
const comeIn = () => { const t = session('gem-iris'); if (t) { session('gem-iris', null); if (Date.now() - t < 8000 && !still()) shutter(true) } }

function world(el) {
  const spots = $$(':scope > a', el); if (!spots.length) return
  const been = new Set((session('gem-been') || '').split('\n'))
  const land = make('<div class="gem-land"><div class="gem-map"></div></div>'), map = land.firstElementChild
  const hud = make('<div class="gem-hud"><b aria-hidden="true"></b></div>'), name = hud.firstElementChild
  const back = tool('arrow-left', 'back', 'tabindex="-1" aria-hidden="true"'), next = tool('arrow-right', 'next', 'tabindex="-1" aria-hidden="true"')
  const enter = make('<button type="button" tabindex="-1" aria-hidden="true"></button>')
  enter.textContent = say('open'); hud.prepend(back); hud.append(next, enter)
  const hero = make('<span class="gem-hero" aria-hidden="true"></span>'), gem = stone(40), shadow = make('<span class="gem-shadow" aria-hidden="true"></span>')
  hero.append(gem)
  const signs = spots.map(a => { const s = doc.createElement('span'); s.className = 'gem-sign'; s.append(...[...a.childNodes].filter(n => !(n.matches && n.matches('.gem-i')))); a.append(s); return s })
  map.append(...spots); el.append(land, hud)

  let at = Math.max(0, spots.findIndex(a => a.hasAttribute('aria-current'))), goal = at
  let zoom = 1, ground, path, stops = [], dots = [], pos = 0, size = [0, 0], view = [0, 0], frame, last, arrived, hop = 0

  const draw = () => {
    const w = land.clientWidth; if (!w) return
    zoom = Math.min(1, Math.max(.7, w / 700)); map.style.setProperty('--up', Math.min(1.35, 1 / zoom))
    const n = spots.length, wide = Math.max(w * .84, 540), cols = Math.max(2, Math.min(Math.floor(wide / 200), Math.ceil(n / 2))), dx = wide / cols
    const pts = spots.map((_, i) => { const r = Math.floor(i / cols), c = r % 2 ? cols - 1 - i % cols : i % cols; return [dx * (c + .5) + Math.sin(i * 2.4) * dx * .1, 150 + r * 215 + Math.sin(i * 1.9 + 1) * 44] })
    size = [wide, Math.max(...pts.map(p => p[1])) + 130]
    // one smooth line through all places
    const legs = pts.slice(1).map((p, i) => { const a = pts[i - 1] || pts[i], b = pts[i], d = pts[i + 2] || p; return `C${b[0] + (p[0] - a[0]) / 5} ${b[1] + (p[1] - a[1]) / 5} ${p[0] - (d[0] - b[0]) / 5} ${p[1] - (d[1] - b[1]) / 5} ${p[0]} ${p[1]}` })
    const start = `M${pts[0][0]} ${pts[0][1]}`, d = start + (legs.join('') || 'h.1')
    ground && ground.remove(); $$(':scope > .gem-prop, :scope > .gem-wave', map).forEach(p => p.remove())
    const coast = (cls, width, y = 0) => `<path class="${cls}" d="${d}" stroke-width="${width}" transform="translate(0 ${y})"/>`
    ground = make(`<div class="gem-ground" aria-hidden="true"><svg viewBox="0 0 ${size.join(' ')}" width="${size[0]}" height="${size[1]}">${coast('ring', 246, 16)}${coast('sea', 243, 16)}${coast('ring', 212, 14)}${coast('sea', 209, 14)}${[30, 22, 14, 7].map(y => coast('side', 166, y)).join('')}${coast('side', 166)}${coast('top', 161)}</svg></div>`)
    const picture = ground.firstElementChild; path = picture.lastElementChild
    const ruler = doc.createElementNS(SVG, 'path')
    stops = pts.map((_, i) => { if (!i) return 0; ruler.setAttribute('d', start + legs.slice(0, i).join('')); return ruler.getTotalLength() })
    dots = []
    stops.slice(1).forEach((to, i) => {
      const from = stops[i] + 50, room = to - 50 - from, count = Math.max(1, Math.round(room / 21))
      for (let k = 0; k <= count; k++) { const s = from + room * k / count, p = path.getPointAtLength(s), c = doc.createElementNS(SVG, 'circle'); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', 4.5); picture.append(c); dots.push([s, c]) }
    })
    map.style.width = size[0] + 'px'; map.style.height = size[1] + 'px'; map.prepend(ground)
    spots.forEach((a, i) => { a.style.left = pts[i][0] + 'px'; a.style.top = pts[i][1] + 'px' })
    // scenery stays clear of the path and of the places
    const clear = (x, y, gap) => pts.every(p => !(Math.abs(p[0] - x) < 66 && y > p[1] && y < p[1] + 150) && Math.hypot(p[0] - x, (p[1] - y) * 1.2) > gap) && dots.every(([, c]) => Math.hypot(c.cx.baseVal.value - x, c.cy.baseVal.value - y) > 30)
    let seed = 7; const chance = () => (seed = seed * 16807 % 2147483647) / 2147483647
    const kinds = ['pine', 'pine', 'bush', 'pine', 'cairn', 'hill'], things = [], total = stops.at(-1)
    for (let i = 0, k = 0; i < n * 14 && things.length < n * 3; i++) {
      const p = path.getPointAtLength(chance() * total), t = chance() * 6.3, r = 34 + chance() * 32, x = p.x + Math.cos(t) * r, y = p.y + Math.sin(t) * r
      if (clear(x, y, 74) && things.every(q => Math.hypot(q[0] - x, q[1] - y) > 40)) { things.push([x, y]); map.append(stands(kinds[k++ % kinds.length], x, y)) }
    }
    for (let i = 0; i < 16; i++) map.append(make(`<span class="gem-wave" aria-hidden="true" style="left:${(chance() * 1.3 - .15) * size[0]}px;top:${(i / 15 * 1.2 - .1) * size[1]}px;--n:${i}"></span>`))
    ;[[-.02, .5], [.99, .3], [.4, -.02]].forEach(([x, y], i) => map.append(stands('cloud', x * size[0], y * size[1], `--lift:${70 + i * 18}px;--n:${i}`)))
    map.append(shadow, hero)
    land.style.height = Math.round(Math.min(Math.max(size[1] * zoom * .7 + 70, 360), Math.max(360, innerHeight * .7), 600)) + 'px'
    pos = stops[at]; goal = at; arrived = null; view = null; place3d(); label()
  }
  const place3d = (time = 16) => {
    const p = path.getPointAtLength(pos), [w, h] = [land.clientWidth, land.clientHeight], mix = (a, b, t) => a + (b - a) * t
    const want = [mix(size[0] / 2, p.x, size[0] * zoom > w + 1 ? .6 : .16), mix(size[1] / 2, p.y, size[1] * zoom * .64 > h ? .85 : .25)]
    view = view ? view.map((v, i) => mix(v, want[i], 1 - Math.exp(-time / 130))) : want // the camera follows a little behind
    map.style.transform = `rotateX(${TILT}deg) scale3d(${zoom}, ${zoom}, ${zoom}) translate(${-view[0]}px, ${-view[1]}px)`
    hero.style.left = shadow.style.left = p.x + 'px'; hero.style.top = shadow.style.top = p.y + 'px'
    hero.style.setProperty('--hop', -hop + 'px'); shadow.style.scale = 1 - hop / 50
    gem.turn(pos / 38 + .5)
    for (const [s, c] of dots) c.classList.toggle('on', s <= pos)
    return Math.hypot(view[0] - want[0], view[1] - want[1]) > .5
  }
  const label = () => {
    name.textContent = signs[goal].textContent; enter.textContent = say('open')
    back.disabled = goal === 0; next.disabled = goal === spots.length - 1
    spots.forEach((a, i) => { a.toggleAttribute('data-at', i === goal); a.toggleAttribute('data-been', been.has(a.href)) })
  }
  const step = now => {
    const time = Math.min(now - (last || now), 90), to = stops[goal], left = to - pos, pace = Math.max(330, Math.abs(left) * 1.4) / ms1 // a long way goes faster
    last = now
    pos = Math.abs(left) <= pace * time ? to : pos + Math.sign(left) * pace * time
    hop = pos === to ? 0 : Math.abs(Math.sin(pos / 34)) * 15
    if (pos === to && at !== goal) at = goal
    const moving = place3d(time)
    if (pos === to && arrived) { const f = arrived; arrived = null; f() }
    if (pos !== to || moving) frame = requestAnimationFrame(step); else frame = last = 0
  }
  let ms1 = 600
  const walk = (n, then) => {
    goal = Math.max(0, Math.min(n, spots.length - 1)); arrived = then || null; label()
    if (still()) { pos = stops[goal]; at = goal; hop = 0; view = null; place3d(); then && then(); return }
    ms1 = ms('--moment') || 600; if (!frame) frame = requestAnimationFrame(step)
  }
  let pass
  const open = async () => {
    const a = spots[at], go = () => { pass = true; a.click(); pass = false }
    been.add(a.href); session('gem-been', [...been].join('\n')); label()
    if (still()) return go()
    const r = hero.getBoundingClientRect(), here = a.origin + a.pathname + a.search === location.origin + location.pathname + location.search
    await shutter(false, r.left + r.width / 2, r.top + r.height / 2)
    if (!here && a.origin === location.origin) session('gem-iris', Date.now())
    root.style.scrollBehavior = 'auto'; go()
    setTimeout(() => { root.style.scrollBehavior = ''; iris && shutter(true) }, here ? 60 : 4000) // the page may stay, for example for a download
  }
  el.addEventListener('click', e => {
    const a = e.target.closest('a'), i = spots.indexOf(a)
    if (pass || i < 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || !stops.length) return
    e.preventDefault(); walk(i, open)
  })
  back.addEventListener('click', () => walk(goal - 1)); next.addEventListener('click', () => walk(goal + 1)); enter.addEventListener('click', () => walk(goal, open))
  el.addEventListener('focusin', e => { const i = spots.indexOf(e.target); if (i >= 0 && i !== goal && e.target.matches(':focus-visible')) walk(i) })
  el.addEventListener('keydown', e => {
    const key = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]
    if (!key || !spots.includes(e.target) || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    const p = i => [parseFloat(spots[i].style.left), parseFloat(spots[i].style.top)], [x, y] = p(goal)
    const best = [goal - 1, goal + 1].filter(i => spots[i]).map(i => { const [a, b] = p(i), len = Math.hypot(a - x, b - y); return [((a - x) * key[0] + (b - y) * key[1]) / len, i] }).sort((a, b) => b[0] - a[0])[0]
    if (best && best[0] > .35) { spots[best[1]].focus({ preventScroll: true }); walk(best[1]) }
  })
  let width; new ResizeObserver(() => { if (land.clientWidth !== width) { width = land.clientWidth; draw() } }).observe(land)
  new IntersectionObserver(l => land.toggleAttribute('data-live', l.at(-1).isIntersecting)).observe(land)
  doc.addEventListener('gem:lang', () => setTimeout(label))
}
