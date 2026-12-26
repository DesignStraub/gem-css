/* ---------- space: a small WebGL2 scene in black and white, with one light and its shadow ---------- */
const VERTEX = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec2 q; layout(location=2) in vec3 b;
uniform mat4 V, L; uniform mat3 R; uniform vec3 O, S; uniform float T, A, B; uniform vec4 H; uniform bool D;
out vec3 w; out vec4 s; out float t;
void main() {
  vec3 a = R * ((p + b * B) * S) + O;
  if (q.y >= 0.) a.y += sin(T * .8 + q.y * 2.4) * A - (abs(q.y - H.x) < .02 ? H.y : 0.) + (floor(q.y + .02) == H.z && fract(q.y + .02) < .04 ? H.w : 0.);
  w = a; t = q.x; s = L * vec4(a, 1.); gl_Position = D ? s : V * vec4(a, 1.);
}`
const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 w; in vec4 s; in float t; out vec4 o;
uniform sampler2DShadow M; uniform vec3 E, U; uniform float K, F; uniform bool D;
void main() {
  if (D) { o = vec4(1.); return; }
  vec3 n = normalize(cross(dFdx(w), dFdy(w))), v = normalize(E - w);
  float d = max(dot(n, U), 0.), h = .5 + .5 * n.y, lit = 0.;
  vec3 c = s.xyz * .5 + .5; c.z -= .0022;
  for (int i = 0; i < 9; i++) lit += texture(M, c + vec3(float(i % 3 - 1), float(i / 3 - 1), 0.) * .0011);
  d *= lit / 9.;
  float g, e = pow(1. - max(dot(n, v), 0.), 3.);
  if (t > 1.5) { // polished: it mirrors a studio with black and white walls
    vec3 r = reflect(-v, n); float m = smoothstep(-.12, .12, sin(r.y * 5.2 + r.x * 4.4 + r.z * 2. + (t - 2.) * 2.6)), m2 = smoothstep(-.3, .3, sin(r.x * 7. - r.y * 3. + t * 5.));
    g = mix(.03 + K * .05 + .2 * m2 * h, .72 + .2 * m2 + .08 * h, m) + d * .06;
  } else g = t * (.4 + .24 * h + .42 * d) + (1. - t) * (.03 + .1 * d + .05 * h + e * .16 + K * .05);
  float a = F > 0. ? 1. - smoothstep(-.9, -2.5, w.y) : 1.; // the rocks dissolve into the page
  g = clamp(g, 0., 1.); o = vec4(vec3(g) * a, a);
}`
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l) }
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const times = (a, b) => { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r] * b[c * 4] + a[r + 4] * b[c * 4 + 1] + a[r + 8] * b[c * 4 + 2] + a[r + 12] * b[c * 4 + 3]); return o }
const look = (eye, to) => { const z = unit(eye.map((v, i) => v - to[i])), x = unit(cross3([0, 1, 0], z)), y = cross3(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot3(x, eye), -dot3(y, eye), -dot3(z, eye), 1] }
const spin3 = (yaw, pitch = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw), a = Math.cos(pitch), b = Math.sin(pitch); return [c, b * s, -a * s, 0, a, b, s, -b * c, a * c] }
const SUN = unit([-.55, .95, .5]), LENS = Math.tan(.29), FAR = Math.tan(.05) // the world is seen from far away, so every island has the same size and stands straight

function space(canvas, reach) { // reach: how far the shadow has to look
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null
  let u, depth, frame, meshes = []
  const size = 2048
  const setup = () => {
    const prog = gl.createProgram()
    for (const [kind, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(prog, s) }
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.warn('GEM: ' + gl.getProgramInfoLog(prog)); return false }
    gl.useProgram(prog); u = new Proxy({}, { get: (o, k) => k in o ? o[k] : o[k] = gl.getUniformLocation(prog, k) })
    depth = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, depth); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null)
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    frame = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE)
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); meshes.forEach(load); return true
  }
  const load = m => {
    m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.data), gl.STATIC_DRAW)
    ;[[3, 0], [2, 12], [3, 20]].forEach(([n, at], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, at) })
  }
  canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { setup(); canvas.dispatchEvent(new Event('again')) })
  if (!setup()) return null
  return {
    mesh(data) { const m = { data }; meshes.push(m); load(m); return m },
    clear() { meshes = [] },
    view(eye, to, far, shift = 0, lens = LENS) {
      const asp = canvas.width / canvas.height || 1, near = Math.max(.5, far - reach * 2 - 6), end = far + reach * 2 + 14
      return times([1 / lens / asp, 0, 0, 0, 0, 1 / lens, 0, 0, 0, shift, -(end + near) / (end - near), -1, 0, 0, -2 * end * near / (end - near), 0], look(eye, to))
    },
    // things: [{ mesh, at, scale, turn, burst }]
    draw({ things, eye, to, far, time = 0, sway = 0, touch = [-9, 0, -9, 0], dark, fade, shift = 0, lens = LENS, middle = [0, 0, 0] }) {
      const view = this.view(eye, to, far, shift, lens), back = reach * 2.5
      const light = times([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -1 / back, 0, 0, 0, 0, 1], look(middle.map((v, i) => v + SUN[i] * .001), middle))
      gl.uniformMatrix4fv(u.V, false, view); gl.uniformMatrix4fv(u.L, false, light); gl.uniform1f(u.T, time); gl.uniform1f(u.A, sway); gl.uniform4fv(u.H, touch)
      gl.uniform3fv(u.E, eye); gl.uniform3fv(u.U, SUN); gl.uniform1f(u.K, dark ? 1 : 0); gl.uniform1f(u.F, fade ? 1 : 0)
      for (const shadow of [1, 0]) {
        gl.uniform1i(u.D, shadow); gl.bindTexture(gl.TEXTURE_2D, shadow ? null : depth)
        gl.bindFramebuffer(gl.FRAMEBUFFER, shadow ? frame : null); shadow ? gl.viewport(0, 0, size, size) : gl.viewport(0, 0, canvas.width, canvas.height)
        gl.clear(gl.DEPTH_BUFFER_BIT | (shadow ? 0 : gl.COLOR_BUFFER_BIT))
        for (const { mesh, at = [0, 0, 0], scale = [1, 1, 1], turn = [1, 0, 0, 0, 1, 0, 0, 0, 1], burst = 0 } of things) {
          gl.uniform3fv(u.O, at); gl.uniform3fv(u.S, scale); gl.uniformMatrix3fv(u.R, false, turn); gl.uniform1f(u.B, burst)
          gl.bindVertexArray(mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, mesh.data.length / 8)
        }
      }
      return view
    },
  }
}

/* everything is turned on one lathe: rings of [radius, height, tone] */
let seed = 1; const chance = () => (seed = seed * 16807 % 2147483647) / 2147483647
function lathe(out, x, y, z, rings, { sides = 8, rot = 0, rough = 0, id = -1, wide = 1, deep = 1, twist = 0 } = {}) {
  const wobble = [...Array(sides)].map(() => 1 + (chance() - .5) * rough)
  const at = rings.map(([r, h], k) => [...Array(sides)].map((_, i) => {
    const a = rot + (i + twist * k / 2) / sides * 2 * Math.PI, m = r * wobble[i] * (1 + (chance() - .5) * rough * .7)
    return [x + Math.cos(a) * m * wide, y + h + (k && r ? (chance() - .5) * rough * .3 : 0), z + Math.sin(a) * m * deep]
  }))
  const put = (v, t) => out.push(...v, t, id, 0, 0, 0)
  for (let k = 1; k < rings.length; k++) for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides, a = at[k - 1][i], b = at[k - 1][j], c = at[k][i], d = at[k][j]
    let t = rings[k][2]; if (Array.isArray(t)) t = t[i % t.length]
    if (rings[k - 1][0]) [a, b, c].forEach(v => put(v, t))
    if (rings[k][0]) [b, d, c].forEach(v => put(v, t))
  }
}
const CUT = [[0, 0], [.4, .5, [2, 3.4]], [.42, .58, 2.7], [.25, .78, [3.4, 2]], [0, .78, 2.4]]

/* ---------- gem="world": links become islands ---------- */
const pine = (o, x, z, s, id) => { lathe(o, x, 0, z, [[.05 * s, 0], [.04 * s, .3 * s, .1]], { sides: 5, id }); [[.36, .2, .62], [.29, .46, .9], [.2, .74, 1.2]].forEach(([r, a, b], k) => lathe(o, x, 0, z, [[0, a * s], [r * s, a * s, .06], [0, b * s, k > 1 ? .95 : .08]], { sides: 7, rot: k, rough: .16, id })) }
const rock = (o, x, z, s, id, t = .14) => lathe(o, x, -.03, z, [[s, 0], [s * .8, s * .55, t], [0, s * .8, t + .1]], { sides: 6, rot: chance() * 6, rough: .4, id })
const MARKS = { // the landmarks by name: <a gem="lighthouse">. Each stands behind the landing place
  forest: (o, x, z, id) => { [[-.62, -.55, 1.15], [.08, -.92, 1.5], [.78, -.5, 1], [-1.12, -.02, .62]].forEach(([a, b, s]) => pine(o, x + a, z + b, s, id)) },
  mountain: (o, x, z, id) => { lathe(o, x, -.02, z - .5, [[.98, 0], [.72, .5, .12], [.44, 1.05, .14], [.3, 1.3, 1], [0, 1.8, 1]], { sides: 8, rough: .3, id }); pine(o, x + .95, z + .25, .7, id) },
  lighthouse: (o, x, z, id) => { const w = [.3, .24, .2]; lathe(o, x - .3, 0, z - .6, [[.36, 0], [.34, .06, .2], ...[0, 1, 2, 3, 4].map(k => [.3 - k * .024, .06 + (k + 1) * .3, k % 2 ? .06 : 1]), [.3, 1.56, .1], [.3, 1.62, .1], [.14, 1.62, .1], [.14, 1.88, 1], [.25, 1.88, .1], [0, 2.18, .08]], { sides: 12, id }); rock(o, x + .7, z - .45, .3, id); rock(o, x + .95, z - .1, .18, id) },
  house: (o, x, z, id) => { const r = Math.PI / 4; lathe(o, x - .1, 0, z - .6, [[.62, 0], [.62, .5, .96], [.8, .5, .1], [0, 1.12, .07]], { sides: 4, rot: r, id, wide: 1.15 }); lathe(o, x + .32, .5, z - .66, [[.1, 0], [.1, .55, .9], [0, .55, .2]], { sides: 4, rot: r, id }); lathe(o, x - .1, 0, z - .16, [[.13, 0], [.13, .32, .06], [0, .32, .06]], { sides: 4, rot: r, id, deep: .3 }); pine(o, x - 1, z - .2, .85, id); lathe(o, x + .9, 0, z - .1, [[.22, 0], [.26, .16, .95], [0, .34, 1]], { sides: 7, rough: .2, id }) },
  crystals: (o, x, z, id) => { [[-.1, -.62, 1.5, .24], [.32, -.42, 1, .2], [-.52, -.4, .85, .2], [.1, -.98, .95, .2], [.7, -.62, .5, .15], [-.88, -.6, .45, .14]].forEach(([a, b, h, r]) => lathe(o, x + a, -.02, z + b, [[r * .7, 0], [r, h * .68, [2, 3.3]], [0, h, [3.3, 2]]], { sides: 6, rot: a * 5, id })) },
  gate: (o, x, z, id) => { const r = Math.PI / 4; [-.55, .55].forEach(a => lathe(o, x + a, 0, z - .6, [[.17, 0], [.14, 1.15, .1], [0, 1.15, .1]], { sides: 4, rot: r, id })); lathe(o, x, .82, z - .6, [[0, 0], [.1, 0, .12], [.1, .12, .12], [0, .12, .12]], { sides: 4, rot: r, id, wide: 7 }); lathe(o, x, 1.15, z - .6, [[0, 0], [.17, 0, .08], [.19, .15, .08], [0, .19, .98]], { sides: 4, rot: r, id, wide: 6.2 }); rock(o, x - 1, z - .1, .2, id, .9); rock(o, x + 1, z - .3, .26, id) },
  grove: (o, x, z, id) => { [[-.5, -.5, 1.05, .97], [.2, -.8, 1.4, .1], [.8, -.35, .85, .97]].forEach(([a, b, s, t]) => { lathe(o, x + a, 0, z + b, [[.06 * s, 0], [.045 * s, .5 * s, .1]], { sides: 5, id }); lathe(o, x + a, .3 * s, z + b, [[0, 0], [.32 * s, .16 * s, t], [.4 * s, .44 * s, t], [.26 * s, .74 * s, t], [0, .84 * s, t]], { sides: 8, rough: .14, id }) }) },
  cairn: (o, x, z, id) => { [[.44, .2], [.34, .18], [.26, .16], [.17, .15], [.1, .11]].reduce((y, [r, h], k) => (lathe(o, x + (k % 2 ? .05 : -.04), y, z - .6, [[0, 0], [r, h * .3, k % 2 ? .97 : .1], [r * .95, h * .75, k % 2 ? .97 : .1], [0, h, k % 2 ? .97 : .1]], { sides: 11, wide: 1.2, rough: .06, id }), y + h), 0); pine(o, x + .9, z - .35, .8, id); rock(o, x - .9, z - .3, .24, id) },
}
const LAND = .62 // the landing place lies in front of the landmark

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

/* draws while it is in view, and rests some breaths after the last touch */
function stage(el, canvas, paint) {
  let live, id, last = 0, until = 0, frames = 0, dark, pulse = [.6, 8] // one moment and one breath, in seconds; measuring them every frame would cost layout
  const tint = () => { const c = getComputedStyle(el).color.match(/[\d.]+/g); dark = c ? +c[0] > 128 : isDark(); pulse = ['--moment', '--breath'].map(k => ms(k) / 1000 || .6) }
  const loop = now => { id = 0; const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; if (!(frames++ % 20)) tint(); const busy = paint(dt, dark, pulse); if (live && !still() && (busy || now < until)) id = requestAnimationFrame(loop); else last = 0 }
  const wake = () => { until = performance.now() + ms('--breath') * 4; if (live && !id) { frames = 0; id = requestAnimationFrame(loop) } }
  new IntersectionObserver(l => { live = l.at(-1).isIntersecting; live && wake() }).observe(el)
  canvas.addEventListener('again', wake); darkSystem.addEventListener('change', () => setTimeout(wake)); new MutationObserver(wake).observe(root, { attributes: true, attributeFilter: ['tone', 'motion'] })
  el.addEventListener('pointermove', () => { if (performance.now() > until - 8000) wake(); else if (!id) wake() }, { passive: true })
  return wake
}
const fitCanvas = (c, w, h) => { const d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d) }

function world(el) {
  const spots = $$('a', el.matches('nav') ? el : el.querySelector('nav') || el).filter(a => a.closest('nav, [gem=world]').matches('nav, [gem=world]')); if (!spots.length) return
  const canvas = make('<canvas class="gem-sky" aria-hidden="true"></canvas>'), sky = space(canvas, 14)
  if (!sky) return el.setAttribute('data-flat', '') // no WebGL: the links stay a row of buttons
  el.prepend(canvas); const n = spots.length, gems = []
  lathe(gems, 0, 0, 0, CUT, { sides: 8, twist: 0 }); let gem = sky.mesh(gems), land
  const back = tool('arrow-left', 'back', 'tabindex="-1" aria-hidden="true"'), next = tool('arrow-right', 'next', 'tabindex="-1" aria-hidden="true"'), steer = make('<div class="gem-walk"></div>')
  steer.append(back, next); el.append(steer)

  let at = Math.max(0, spots.findIndex(a => a.hasAttribute('aria-current'))), goal = at, isles = [], route = [], cur = 0, hop = 0, arrived, time = 0, turn = .4, squash = 0, dip = 0
  let cam, size = [0, 0], head = 0, follow = false, dist = 20, wide, lift = 0, over = -9, aim = [0, 0], lean = [0, 0], view
  const STONES = 3, stop = i => i * (STONES + 1), sway = () => still() ? 0 : .06
  const bob = id => Math.sin(time * .8 + id * 2.4) * sway()

  const build = () => {
    const [w, h] = size, tall = w / h < 1.05, most = Math.max(3, Math.min(5, Math.round(w / h * 2.4))), rows = Math.ceil(n / most), cols = tall ? 2 : Math.ceil(n / rows); seed = 11
    isles = spots.map((_, i) => {
      if (tall) return [(i % 2 ? 1 : -1) * 1.8, 0, -i * 3.5]
      const r = Math.floor(i / cols), k = r % 2 ? cols - 1 - i % cols : i % cols, last = Math.min(cols, n - r * cols)
      return [(k - (cols - 1) / 2 + (last < cols ? (cols - last) / 2 * (r % 2 ? -1 : 1) : 0)) * 4.7, 0, r * 7 + (rows > 1 ? 0 : k % 2 ? -.8 : .8)]
    })
    // a link names its landmark; the others get those nobody asked for, so nothing repeats before it has to
    const all = Object.keys(MARKS), own = spots.map(a => all.find(m => m === a.getAttribute('gem'))), free = all.filter(m => !own.includes(m)), rest = free.length ? free : all; let taken = 0
    const marks = own.map(m => m || rest[taken++ % rest.length])
    const out = []
    isles.forEach(([x, y, z], i) => {
      const R = 1.5 + chance() * .14, id = i, from = out.length
      lathe(out, x, 0, z, [[0, .02], [R * .55, .02, .98], [R * .9, 0, .98], [R, -.1, .9], [R * .96, -.3, .12], [R * .7, -.72, .1], [R * .34, -1.15, .1], [0, -1.5, .1]], { sides: 15, rough: .13, rot: chance() * 6, id })
      MARKS[marks[i]](out, x, z, id)
      lathe(out, x, .0, z + LAND, [[.44, 0], [.44, .1, .06], [.36, .1, .06], [.33, .1, 1], [0, .1, 1]], { sides: 24, id })
      for (let k = from; k < out.length; k += 8) out[k + 1] += y
    })
    // the way: landing place, stepping stones, landing place
    route = []
    isles.forEach((a, i) => {
      route.push([a[0], a[1] + .1, a[2] + LAND, i]); const b = isles[i + 1]; if (!b) return
      const d = Math.hypot(b[0] - a[0], b[2] - a[2]), ux = (b[0] - a[0]) / d, uz = (b[2] - a[2]) / d
      for (let k = 1; k <= STONES; k++) {
        const f = (1.5 + (d - 3) * (k - .5) / STONES) / d, bow = Math.sin((k - .5) / STONES * Math.PI), x = a[0] + (b[0] - a[0]) * f - uz * bow * .3, z = a[2] + (b[2] - a[2]) * f + ux * bow * .3 + LAND * .5, y = a[1] + (b[1] - a[1]) * f + bow * .22, id = i + k * .2
        lathe(out, x, y, z, [[0, 0], [.2, 0, 1], [.25, -.05, .95], [.2, -.16, .12], [0, -.42, .1]], { sides: 9, rough: .12, id }); route.push([x, y, z, id])
      }
    })
    sky.clear(); land = sky.mesh(out); gem = sky.mesh(gems); cur = stop(at); goal = at; hop = 0; arrived = null
  }
  const measure = () => {
    const box = el.getBoundingClientRect(), text = $$(':scope > :not(canvas, nav, .gem-walk, a)', el), w = el.clientWidth, h = el.clientHeight; if (!w || !h) return
    head = text.length ? Math.max(0, Math.max(...text.map(t => t.getBoundingClientRect().bottom)) - box.top) / h : 0
    const shapeNow = w / h < 1.05; if (wide !== shapeNow + ':' + Math.round(w / h * 2.1)) { size = [w, h]; wide = shapeNow + ':' + Math.round(w / h * 2.1); build() }
    size = [w, h]; fitCanvas(canvas, w, h); cam = null; frameUp()
    canvas.style.maskImage = follow && head ? `linear-gradient(transparent ${(head * 100).toFixed(1)}%, #000 ${(head * 100 + 14).toFixed(1)}%)` : ''
  }
  const PITCH = .64, stand = (to, d, yaw = 0, pitch = PITCH) => [to[0] + Math.sin(yaw) * Math.cos(pitch) * d, to[1] + Math.sin(pitch) * d, to[2] + Math.cos(yaw) * Math.cos(pitch) * d]
  let mid = [0, 0, 0], shift = 0
  const frameUp = () => { // steps back until every island, its landmark and its sign fit below the heading
    const xs = isles.map(p => p[0]), zs = isles.map(p => p[2]), room = Math.max(.4, 1 - head), span = a => [Math.min(...a), Math.max(...a)], side = 52 / size[0]; mid = [(Math.max(...xs) + Math.min(...xs)) / 2, 0, (Math.max(...zs) + Math.min(...zs)) / 2]
    const ndc = (v, p) => { const w = v[3] * p[0] + v[7] * p[1] + v[11] * p[2] + v[15]; return [0, 1].map(i => (v[i] * p[0] + v[i + 4] * p[1] + v[i + 8] * p[2] + v[i + 12]) / w) }
    const fits = (d, tall) => {
      const v = sky.view(stand(mid, d), mid, d, 0, FAR), all = isles.flatMap(([x, y, z]) => [ndc(v, [x - 1.65, y, z]), ndc(v, [x + 1.65, y, z]), ndc(v, [x, y + 2, z - .7]), ndc(v, [x, y - 1.2, z + 1.65])])
      const [l, r] = span(all.map(p => p[0])), [b, t] = span(all.map(p => p[1])), low = b - 44 / size[1]
      shift = (low + t) / 2 + head; return Math.max(-l, r) < 1 - side * .9 && (tall || t - low < 2 * room - .06)
    }
    follow = false; for (dist = 50; dist < 480 && !fits(dist); dist *= 1.03);
    if (size[0] / size[1] < 1.05) { // on a phone the camera walks along instead of stepping far back
      const all = dist; mid[2] = 0; for (dist = 60; dist < 480; dist += 2.5) { const [x] = ndc(sky.view(stand([mid[0], .3, -1], dist), [mid[0], .3, -1], dist, 0, FAR), [mid[0] + 1.8 + 1.95, 0, 0]); if (x < .98) break }
      follow = all > dist * 1.25; if (follow) shift = head + .05; else { dist = all; mid[2] = (Math.max(...zs) + Math.min(...zs)) / 2; fits(dist) }
    }
  }
  const place = p => { const v = view, c = [0, 1, 3].map(i => v[i] * p[0] + v[i + 4] * p[1] + v[i + 8] * p[2] + v[i + 12]); return [(c[0] / c[2] * .5 + .5) * size[0], (.5 - c[1] / c[2] * .5) * size[1]] }
  const pads = []
  const paint = (dt, dark, pulse = [.6, 8]) => {
    if (!land) return false
    const calm = still(); time += calm ? 0 : dt; const ease = k => calm ? 1 : 1 - Math.exp(-dt * k)
    // hopping
    const to = stop(goal), way = Math.abs(to - cur); let moving = cur !== to, a = route[cur], pos = [a[0], a[1] + bob(a[3]), a[2]]
    if (moving) {
      const dir = Math.sign(to - cur), b = route[cur + dir], pace = pulse[0] * Math.max(.17, Math.min(.42, 2.4 / way)); hop += dt / pace
      const f = Math.min(1, hop), up = 4 * f * (1 - f) * .62; pos = [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * f); pos[1] += up + bob(a[3]) * (1 - f) + bob(b[3]) * f; turn += dt * 9; squash = f < .12 ? -.12 : .14 * Math.sin(f * Math.PI)
      if (hop >= 1) { hop = 0; cur += dir; dip = .13; squash = -.3; if (cur === to) { at = goal; label() } }
    } else { turn += calm ? 0 : dt * .5; squash += (0 - squash) * ease(9) }
    dip += (0 - dip) * ease(7); lift += ((over >= 0 ? .16 : 0) - lift) * ease(8); lean = lean.map((v, i) => v + (aim[i] - v) * ease(3))
    // camera
    const want = follow ? [mid[0] + (pos[0] - mid[0]) * .25, .35, pos[2] - 1.1] : [mid[0] + (pos[0] - mid[0]) * .015, 0, mid[2] + (pos[2] - mid[2]) * .02]
    cam = cam ? cam.map((v, i) => v + (want[i] - v) * ease(3.2)) : want
    const eye = stand(cam, dist, lean[0] * .13, PITCH + lean[1] * .06)
    view = sky.draw({
      things: [{ mesh: land }, { mesh: gem, at: [pos[0], pos[1] - (moving ? 0 : dip), pos[2]], scale: [1 - squash * .5, 1 + squash, 1 - squash * .5].map(v => v * 1.15), turn: spin3(turn) }],
      eye, to: cam, far: dist, time, sway: sway(), touch: [route[cur][3], moving ? 0 : dip, over, lift], dark, fade: true, shift, lens: FAR, middle: follow ? [mid[0], 0, pos[2] - 2] : mid,
    })
    isles.forEach((p, i) => { const s = place([p[0], p[1] + bob(i) - .2, p[2] + 1.62]); pads[i] = place([p[0], p[1] + .1, p[2]]); spots[i].style.transform = `translate(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px) translateX(-50%)`; spots[i].toggleAttribute('data-out', s[0] < 0 || s[0] > size[0] || s[1] < size[1] * (head + (follow ? .07 : -.02)) || s[1] > size[1] - 20) })
    if (!moving && arrived) { const f = arrived; arrived = null; f(place(pos)) }
    return moving || Math.abs(cam[2] - want[2]) + Math.abs(cam[0] - want[0]) > .02
  }
  const label = () => { spots.forEach((a, i) => a.toggleAttribute('data-at', i === goal)); back.disabled = goal === 0; next.disabled = goal === n - 1; steer.hidden = !follow }
  const wake = stage(el, canvas, paint)
  const walk = (i, then) => { goal = Math.max(0, Math.min(i, n - 1)); arrived = then || null; if (still()) { cur = stop(goal); at = goal; cam = null } label(); wake() }

  let pass
  const open = async ([x, y]) => {
    const a = spots[at], go = () => { pass = true; a.click(); pass = false }
    if (!a.dispatchEvent(new CustomEvent('arrive', { bubbles: true, cancelable: true }))) return // the page wants to stay and do something of its own
    if (still()) return go()
    const r = el.getBoundingClientRect(), here = a.origin + a.pathname + a.search === location.origin + location.pathname + location.search
    await shutter(false, r.left + x, r.top + y - 14)
    if (!here && a.origin === location.origin) session('gem-iris', Date.now())
    root.style.scrollBehavior = 'auto'; go()
    setTimeout(() => { root.style.scrollBehavior = ''; iris && shutter(true) }, here ? 60 : 4000) // the page may stay, for example for a download
  }
  el.addEventListener('click', e => {
    const a = e.target.closest('a'), i = spots.indexOf(a)
    if (pass || i < 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || !route.length) return
    e.preventDefault(); walk(i, open)
  })
  const under = e => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, d = 1.45 / (FAR * dist) * size[1] / 2; pads.forEach((p, i) => { const k = Math.hypot(p[0] - x, (p[1] - y) * 1.3); if (k < d) { d = k; best = i } }); return best }
  canvas.addEventListener('click', e => { const i = under(e); i >= 0 && spots[i].click() }) // the island itself is a target too
  el.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect(), i = e.target === canvas ? under(e) : spots.indexOf(e.target.closest && e.target.closest('a')); aim = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; if (i >= 0) over = i; else over = -9; canvas.style.cursor = i >= 0 ? 'pointer' : ''
  }, { passive: true })
  el.addEventListener('pointerleave', () => { aim = [0, 0]; over = -9; wake() })
  back.addEventListener('click', () => walk(goal - 1)); next.addEventListener('click', () => walk(goal + 1))
  el.addEventListener('focusin', e => { const i = spots.indexOf(e.target); if (i >= 0 && i !== goal && e.target.matches(':focus-visible')) walk(i) })
  el.addEventListener('keydown', e => {
    const key = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]
    if (!key || !spots.includes(e.target) || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault(); const p = isles[goal]
    const best = [goal - 1, goal + 1].filter(i => isles[i]).map(i => { const q = isles[i], len = Math.hypot(q[0] - p[0], q[2] - p[2]); return [((q[0] - p[0]) * key[0] + (q[2] - p[2]) * key[1]) / len, i] }).sort((a, b) => b[0] - a[0])[0]
    if (best && best[0] > .35) { spots[best[1]].focus({ preventScroll: true }); walk(best[1]) }
  })
  el.setAttribute('data-ready', ''); new ResizeObserver(() => { measure(); if (land) { paint(0, isDark()); label(); wake() } }).observe(el)
  new MutationObserver(list => { if (land && list.some(m => spots.includes(m.target))) { build(); label(); paint(0, isDark()); wake() } }).observe(el, { subtree: true, attributes: true, attributeFilter: ['gem'] })
  doc.addEventListener('gem:lang', () => setTimeout(() => { measure(); wake() }))
}

/* ---------- gem="stone": a cut stone to turn, throw and break ---------- */
function stone(el) {
  const canvas = make('<canvas aria-hidden="true"></canvas>'), sky = space(canvas, 3); if (!sky) return el.append(make(svg('gem')))
  el.append(canvas); if (el.hasAttribute('aria-label') && !el.hasAttribute('role')) el.setAttribute('role', 'img')
  const skin = [], data = [], put = (v, t, b) => data.push(...v, t, -1, ...b); seed = 5
  lathe(skin, 0, 0, 0, [[0, -1.12], [.5, -.52, [2, 3.2]], [1, .16, [3.3, 2.2, 2.7]], [1, .26, 2.8], [.8, .44, [2.1, 3.4]], [.55, .6, [3.3, 2.3]], [0, .6, 2.5]], { sides: 12, twist: 1 })
  for (let i = 0; i < skin.length; i += 24) { // every facet is a splinter that reaches to the middle
    const [a, b, c] = [0, 8, 16].map(k => skin.slice(i + k, i + k + 3)), t = skin[i + 3], m = unit(a.map((v, k) => v + b[k] + c[k])), k = .7 + chance() * .9, out = m.map(v => v * k), o = [0, 0, 0]
    for (const [f, s] of [[[a, b, c], t], [[a, b, o], .1], [[b, c, o], .5], [[c, a, o], .9]]) f.forEach(v => put(v, s, out))
  }
  const mesh = sky.mesh(data); let yaw = .3, pitch = 0, speed = [0, 0], burst = 0, push = 0, held, moved, lastY = scrollY
  const wake = stage(el, canvas, (dt, dark, pulse) => {
    const slow = still() ? 0 : Math.PI / pulse[1] // half a turn with every breath
    if (!held) { yaw += (slow + speed[0]) * dt; pitch += speed[1] * dt; speed = speed.map(v => v * Math.exp(-dt * 1.6)); pitch += (0 - pitch) * (1 - Math.exp(-dt * 1.4)) }
    push += (-burst * 34 - push * 5.2) * dt; burst += push * dt; if (burst < 0) { burst = 0; push = Math.abs(push) > .8 ? -push * .35 : 0 }
    const d = 5.4; sky.draw({ things: [{ mesh, at: [0, .22 + Math.sin(performance.now() / 1400) * (still() ? 0 : .04), 0], turn: spin3(yaw, pitch), burst }], eye: [0, d * .2, d * .98], to: [0, 0, 0], far: d, dark })
    return held || burst > .001 || Math.abs(speed[0]) > .05
  })
  const crack = () => { if (!still()) { push = 4.6; speed[0] += 3; wake() } }
  canvas.addEventListener('pointerdown', e => { if (e.button) return; held = [e.clientX, e.clientY, performance.now()]; moved = 0; speed = [0, 0]; canvas.setPointerCapture(e.pointerId); wake() })
  canvas.addEventListener('pointermove', e => {
    if (!held) return
    const x = e.clientX - held[0], y = e.clientY - held[1], t = Math.max(8, performance.now() - held[2]) / 1000; moved += Math.abs(x) + Math.abs(y); held = [e.clientX, e.clientY, performance.now()]
    yaw += x * .011; pitch = Math.max(-1.2, Math.min(1.2, pitch + y * .008)); speed = [Math.max(-14, Math.min(14, speed[0] * .5 + x * .011 / t * .5)), 0]
  })
  canvas.addEventListener('pointerup', () => { if (held && moved < 6) crack(); held = null; wake() }); canvas.addEventListener('pointercancel', () => { held = null })
  addEventListener('scroll', () => { const d = scrollY - lastY; lastY = scrollY; if (!still()) speed[0] = Math.max(-9, Math.min(9, speed[0] + d * .012)) }, { passive: true })
  new ResizeObserver(() => { fitCanvas(canvas, el.clientWidth, el.clientHeight); wake() }).observe(el)
}
