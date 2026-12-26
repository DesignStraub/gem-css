/* ---------- space: a small WebGL2 scene in black and white, with one light and its shadow ---------- */
const VERTEX = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in float q; layout(location=2) in vec3 b;
uniform mat4 V, L; uniform mat3 R; uniform vec3 O; uniform float B; uniform bool D;
out vec3 w; out vec4 s; out float t;
void main() {
  vec3 a = R * (p + b * B) + O;
  w = a; t = q; s = L * vec4(a, 1.); gl_Position = D ? s : V * vec4(a, 1.);
}`
const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 w; in vec4 s; in float t; out vec4 o;
uniform sampler2DShadow M; uniform vec3 E, U; uniform float K; uniform bool D;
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
  o = vec4(vec3(clamp(g, 0., 1.)), 1.);
}`
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l) }
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const times = (a, b) => { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r] * b[c * 4] + a[r + 4] * b[c * 4 + 1] + a[r + 8] * b[c * 4 + 2] + a[r + 12] * b[c * 4 + 3]); return o }
const look = (eye, to) => { const z = unit(eye.map((v, i) => v - to[i])), x = unit(cross3([0, 1, 0], z)), y = cross3(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot3(x, eye), -dot3(y, eye), -dot3(z, eye), 1] }
const spin3 = (yaw, pitch = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw), a = Math.cos(pitch), b = Math.sin(pitch); return [c, b * s, -a * s, 0, a, b, s, -b * c, a * c] }
const SUN = unit([-.55, .95, .5]), LENS = Math.tan(.29)

function space(canvas, reach) { // reach: how far the shadow has to look
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null
  let u, depth, frame; const meshes = []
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
    ;[[3, 0], [1, 12], [3, 16]].forEach(([n, at], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, at) })
  }
  canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { setup(); canvas.dispatchEvent(new Event('again')) })
  if (!setup()) return null
  return {
    mesh(data) { const m = { data }; meshes.push(m); load(m); return m },
    draw({ mesh, at, turn, burst, eye, far, dark }) {
      const asp = canvas.width / canvas.height || 1, near = Math.max(.5, far - reach * 2 - 6), end = far + reach * 2 + 14, back = reach * 2.5
      const view = times([1 / LENS / asp, 0, 0, 0, 0, 1 / LENS, 0, 0, 0, 0, -(end + near) / (end - near), -1, 0, 0, -2 * end * near / (end - near), 0], look(eye, [0, 0, 0]))
      const light = times([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -1 / back, 0, 0, 0, 0, 1], look(SUN.map(v => v * .001), [0, 0, 0]))
      gl.uniformMatrix4fv(u.V, false, view); gl.uniformMatrix4fv(u.L, false, light);
      gl.uniform3fv(u.O, at); gl.uniformMatrix3fv(u.R, false, turn); gl.uniform1f(u.B, burst); gl.bindVertexArray(mesh.vao)
      gl.uniform3fv(u.E, eye); gl.uniform3fv(u.U, SUN); gl.uniform1f(u.K, dark ? 1 : 0);
      for (const shadow of [1, 0]) {
        gl.uniform1i(u.D, shadow); gl.bindTexture(gl.TEXTURE_2D, shadow ? null : depth)
        gl.bindFramebuffer(gl.FRAMEBUFFER, shadow ? frame : null); shadow ? gl.viewport(0, 0, size, size) : gl.viewport(0, 0, canvas.width, canvas.height)
        gl.clear(gl.DEPTH_BUFFER_BIT | (shadow ? 0 : gl.COLOR_BUFFER_BIT))
        gl.drawArrays(gl.TRIANGLES, 0, mesh.data.length / 7)
      }
    },
  }
}

/* the stone is turned on a lathe: rings of [radius, height, tone] */
let seed = 1; const chance = () => (seed = seed * 16807 % 2147483647) / 2147483647
function lathe(out, rings, sides) {
  const at = rings.map(([r, h], k) => [...Array(sides)].map((_, i) => { const a = (i + k / 2) / sides * 2 * Math.PI; return [Math.cos(a) * r, h, Math.sin(a) * r] }))
  for (let k = 1; k < rings.length; k++) for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides, a = at[k - 1][i], b = at[k - 1][j], c = at[k][i], d = at[k][j]
    let t = rings[k][2]; if (Array.isArray(t)) t = t[i % t.length]
    if (rings[k - 1][0]) out.push([a, b, c, t])
    if (rings[k][0]) out.push([b, d, c, t])
  }
}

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

/* ---------- gem="stone": a cut stone to turn, throw and break ---------- */
function stone(el) {
  const canvas = make('<canvas aria-hidden="true"></canvas>'), sky = space(canvas, 3); if (!sky) return el.append(make(svg('gem')))
  el.append(canvas); if (el.hasAttribute('aria-label') && !el.hasAttribute('role')) el.setAttribute('role', 'img')
  const skin = [], data = [], put = (v, t, b) => data.push(...v, t, ...b); seed = 5
  lathe(skin, [[0, -1.12], [.5, -.52, [2, 3.2]], [1, .16, [3.3, 2.2, 2.7]], [1, .26, 2.8], [.8, .44, [2.1, 3.4]], [.55, .6, [3.3, 2.3]], [0, .6, 2.5]], 12)
  for (const [a, b, c, t] of skin) { // every facet is a splinter that reaches to the middle
    const m = unit(a.map((v, k) => v + b[k] + c[k])), k = .7 + chance() * .9, out = m.map(v => v * k), o = [0, 0, 0]
    for (const [f, s] of [[[a, b, c], t], [[a, b, o], .1], [[b, c, o], .5], [[c, a, o], .9]]) f.forEach(v => put(v, s, out))
  }
  const mesh = sky.mesh(data); let yaw = .3, pitch = 0, speed = [0, 0], burst = 0, push = 0, held, moved, lastY = scrollY
  const wake = stage(el, canvas, (dt, dark, pulse) => {
    const slow = still() ? 0 : Math.PI / pulse[1] // half a turn with every breath
    if (!held) { yaw += (slow + speed[0]) * dt; pitch += speed[1] * dt; speed = speed.map(v => v * Math.exp(-dt * 1.6)); pitch += (0 - pitch) * (1 - Math.exp(-dt * 1.4)) }
    push += (-burst * 34 - push * 5.2) * dt; burst += push * dt; if (burst < 0) { burst = 0; push = Math.abs(push) > .8 ? -push * .35 : 0 }
    const d = 5.4; sky.draw({ mesh, at: [0, .22 + Math.sin(performance.now() / 1400) * (still() ? 0 : .04), 0], turn: spin3(yaw, pitch), burst, eye: [0, d * .2, d * .98], far: d, dark })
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
