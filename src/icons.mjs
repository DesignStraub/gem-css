// GEM icon set. 24×24, stroke 1.5, currentColor.
// Every moving part is a <g class="k GESTURE">. Gestures live in gem.css.
//   go     moves by --x/--y and returns      swing  rotates like a bell
//   spin   turns by --a (default 360deg)     beat   grows and settles
//   draw   draws its line                    blink  closes and opens
//   pop    appears from nothing
// style="--o:12px 4px" sets the pivot. class="f" is filled, not stroked.
// .on / .off parts swap when the host is aria-pressed / aria-expanded / checked.
const go = (x, y, d) => `<g class="k go" style="--x:${x}px;--y:${y}px">${d}</g>`
const g = (k, d, o) => `<g class="k ${k}"${o ? ` style="--o:${o}"` : ''}>${d}</g>`
const p = (d, a = '') => `<path d="${d}"${a ? ' ' + a : ''}/>`
const l = d => `<path pathLength="1" d="${d}"/>`
const c = (x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}"${a ? ' ' + a : ''}/>`
const dot = (x, y, r = 1) => c(x, y, r, 'class="f"')

// Flags keep their real colours. 20×14, thin outline, sways like cloth.
const rect = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`
const flag = d => `<g class="k swing" style="--o:2px 19px"><g stroke="none">${d}</g><rect class="edge" x="2" y="5" width="20" height="14" rx=".6"/></g>`
const rows = (...f) => flag(f.map((c, n) => rect(2, +(5 + n * 14 / f.length).toFixed(2), 20, +(14 / f.length).toFixed(2), c)).join(''))
const cols = (...f) => flag(f.map((c, n) => rect(+(2 + n * 20 / f.length).toFixed(2), 5, +(20 / f.length).toFixed(2), 14, c)).join(''))
const nordic = (base, cross, inner) => flag(rect(2, 5, 20, 14, base) + rect(7.5, 5, 3.6, 14, cross) + rect(2, 10.2, 20, 3.6, cross) + (inner ? rect(8.4, 5, 1.8, 14, inner) + rect(2, 11.1, 20, 1.8, inner) : ''))
const stars = [...Array(12)].map((_, n) => `<circle cx="${(12 + 4.4 * Math.sin(n * Math.PI / 6)).toFixed(2)}" cy="${(12 - 4.4 * Math.cos(n * Math.PI / 6)).toFixed(2)}" r=".62" fill="#fc0"/>`).join('')

export default {
  // direction
  'arrow-right': go(3, 0, p('M5 12h14M13 6l6 6-6 6')),
  'arrow-left': go(-3, 0, p('M19 12H5M11 6l-6 6 6 6')),
  'arrow-up': go(0, -3, p('M12 19V5M6 11l6-6 6 6')),
  'arrow-down': go(0, 3, p('M12 5v14M6 13l6 6 6-6')),
  'chevron-right': go(3, 0, p('M9 5l7 7-7 7')),
  'chevron-left': go(-3, 0, p('M15 5l-7 7 7 7')),
  'chevron-down': `<g class="turn-on">${go(0, 3, p('M5 9l7 7 7-7'))}</g>`,
  external: p('M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4') + go(2, -2, p('M14 4h6v6M20 4l-9 9')),
  refresh: g('spin', p('M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5')),

  // actions
  menu: '<path class="bar-a" d="M4 7h16"/><path class="bar-b" d="M4 12h16"/><path class="bar-c" d="M4 17h16"/>',
  plus: `<path d="M5 12h14"/><path class="bar-v" d="M12 5v14"/>`,
  minus: p('M5 12h14'),
  close: g('spin', p('M6 6l12 12M18 6L6 18'), '12px 12px').replace('style="', 'style="--a:90deg;'),
  check: g('draw', l('M5 12.5l4.5 4.5L19 7.5')),
  search: g('swing', c(11, 11, 6.5) + p('M16 16l4.5 4.5'), '11px 11px'),
  edit: g('swing', p('M15.5 4.5l4 4L8.5 19.5 4 20l.5-4.5zM13 7l4 4'), '4px 20px'),
  trash: g('swing', p('M4 7h16M9.5 7V4.5h5V7'), '4px 7px') + p('M6 7l1 13h10l1-13M10 11v5M14 11v5'),
  copy: p('M15 5.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v8.5A1.5 1.5 0 0 0 5 15h.5') + go(-2, -2, '<rect x="9" y="9" width="11.5" height="11.5" rx="1.5"/>'),
  download: p('M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16') + go(0, 3, p('M12 4v11M7.5 10.5L12 15l4.5-4.5')),
  upload: p('M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16') + go(0, -3, p('M12 15V4M7.5 8.5L12 4l4.5 4.5')),
  share: g('draw', '<path pathLength="1" d="M8.3 10.8l7.4-4.1"/><path pathLength="1" d="M8.3 13.2l7.4 4.1"/>') + c(6, 12, 2.6) + c(18, 5.5, 2.6) + c(18, 18.5, 2.6),
  link: go(-1.5, 1.5, p('M11 7l1.5-1.5a4.2 4.2 0 0 1 6 6L17 13')) .replace('-1.5px;--y:1.5px', '1.5px;--y:-1.5px') + go(-1.5, 1.5, p('M13 17l-1.5 1.5a4.2 4.2 0 0 1-6-6L7 11')) + p('M9.5 14.5l5-5'),
  logout: p('M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4') + go(3, 0, p('M9 12h11M16 8l4 4-4 4')),
  filter: `${p('M4 7h16M4 17h16')}<g class="k go" style="--x:7px;--y:0px"><circle class="p" cx="8" cy="7" r="2.2"/></g><g class="k go" style="--x:-7px;--y:0px"><circle class="p" cx="16" cy="17" r="2.2"/></g>`,

  // media
  play: `<g class="off">${go(2, 0, p('M7.5 4.5v15l12-7.5z'))}</g><g class="on">${p('M8 5v14M16 5v14')}</g>`,
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/>' + g('draw', l('M4 17l5-5.5 4 4 2.5-2.5 4.5 4.5')) + go(0, -1.5, c(15.5, 9, 1.4)),
  camera: p('M4 8h3.5L9 5.5h6L16.5 8H20a.8.8 0 0 1 .8.8V18a1.2 1.2 0 0 1-1.2 1.2H4.4A1.2 1.2 0 0 1 3.2 18V8.8A.8.8 0 0 1 4 8z') + g('blink', c(12, 13.3, 3.4), '12px 13.3px'),
  mic: g('beat', '<rect x="9" y="3.5" width="6" height="11" rx="3"/>', '12px 9px') + p('M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3'),
  sound: p('M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z') + g('draw', l('M15.5 9a4.2 4.2 0 0 1 0 6') + l('M18 6.5a7.8 7.8 0 0 1 0 11')),

  // feelings and marks
  heart: g('beat', p('M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 20 9.2C20 15 12 20 12 20z', 'class="fill"')),
  star: g('spin', p('M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8z', 'class="fill"')).replace('class="k spin"', 'class="k spin" style="--a:72deg"'),
  bookmark: go(0, -2, p('M6.5 4h11v16L12 16l-5.5 4z', 'class="fill"')),
  spark: g('beat', p('M12 3c.7 5.6 3.4 8.3 9 9-5.6.7-8.3 3.4-9 9-.7-5.6-3.4-8.3-9-9 5.6-.7 8.3-3.4 9-9z')),
  info: c(12, 12, 8.5) + p('M12 11.5V16') + go(0, -1.5, dot(12, 8.2)),
  warning: p('M12 4l9 15.5H3z') + g('beat', p('M12 10v4.5') + dot(12, 17), '12px 14px'),

  // things
  home: p('M5.5 10v9.5h13V10') + go(0, -2, p('M3.5 11.5L12 4l8.5 7.5')) + p('M10 19.5V14h4v5.5'),
  user: go(0, -1.5, c(12, 8, 3.8)) + p('M4.5 20a7.5 7.5 0 0 1 15 0'),
  users: go(-1.5, 0, c(9, 8.5, 3.3) + p('M2.8 19.5a6.2 6.2 0 0 1 12.4 0')) + go(1.5, 0, p('M15.5 5.5a3.3 3.3 0 0 1 0 6M18 14.2a6.2 6.2 0 0 1 3.2 5.3')),
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/>' + g('draw', l('M4 7.5l8 6 8-6')),
  bell: g('swing', p('M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2.2 2.2 0 0 0 4 0'), '12px 4px'),
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/>' + p('M4 10h16M8.5 3.5v4M15.5 3.5v4') + g('draw', l('M9 15l2.2 2 3.8-4')),
  clock: c(12, 12, 8.5) + g('spin', p('M12 12V7')) + p('M12 12l3 2'),
  settings: g('spin', c(12, 12, 3) + p('M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M18 6l-2.1 2.1M8.1 15.9L6 18')).replace('class="k spin"', 'class="k spin" style="--a:90deg"'),
  eye: g('blink', p('M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z') + c(12, 12, 2.8)),
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><g class="shackle"><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></g>' + go(0, 1, dot(12, 15.5, 1.3)),
  phone: g('swing', p('M5 4h3.5l1.8 4.5-2.3 1.7a12 12 0 0 0 5.8 5.8l1.7-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z')),
  pin: go(0, -3, p('M12 20.5S5.5 15 5.5 10a6.5 6.5 0 0 1 13 0c0 5-6.5 10.5-6.5 10.5z') + c(12, 10, 2.3)),
  file: p('M6 3.5h8l4.5 4.5v12.5H6z M14 3.5V8h4.5') + g('draw', l('M9 13h6') + l('M9 16.5h4')),
  folder: p('M3.5 18V6a1 1 0 0 1 1-1h5l2 2.5h8a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z') + go(0, -1.5, p('M3.5 11.5h17')),
  code: go(-2, 0, p('M8 7l-5 5 5 5')) + go(2, 0, p('M16 7l5 5-5 5')) + p('M13.5 5.5l-3 13'),
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2"/>' + go(1.5, 0, p('M7 9.5l3 2.7L7 15')) + g('blink', p('M12.5 15H17'), '12px 15px'),
  globe: c(12, 12, 8.5) + p('M3.5 12h17') + g('flip', p('M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17z')),
  chat: go(0, -1.5, p('M4 5.5h16v11h-9L7 20v-3.5H4z')) + go(0, -1.5, dot(8.5, 11) + dot(12, 11) + dot(15.5, 11)),
  cart: go(2, 0, p('M3 4.5h2.5l2.3 10.5h9.7l2-7.5H6.2') + c(9, 19, 1.4) + c(16.5, 19, 1.4)),
  cube: go(0, -1.5, p('M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7z')) + g('draw', l('M4.5 7.7L12 12l7.5-4.3') + l('M12 12v8.5')),
  robot: '<rect x="4.5" y="8" width="15" height="11" rx="3"/>' + p('M9.5 16h5') + g('blink', dot(9, 12.3, 1.2) + dot(15, 12.3, 1.2), '12px 12.3px') + g('swing', p('M12 8V5') + dot(12, 4, 1.2), '12px 8px'),

  flag: p('M5 21V4') + g('swing', p('M5 4.5h13l-3 4.2 3 4.3H5'), '5px 9px'),
  tag: g('swing', p('M4 4h7.5l8.5 8.5-7.5 7.5L4 11.5z') + dot(8, 8, 1.3), '4px 4px'),
  gift: '<rect x="4" y="11" width="16" height="9" rx="1"/>' + p('M12 8v12') + go(0, -2, p('M3 8h18v3H3zM12 8C8 8 7 3.5 9.5 3.5S12 8 12 8zM12 8c4 0 5-4.5 2.5-4.5S12 8 12 8z')),
  chart: p('M4 4v16h16') + g('draw', l('M8 16v-4') + l('M12.5 16V8') + l('M17 16v-6')),
  grid: g('beat', '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
  more: go(0, -2, dot(5, 12, 1.5)) + g('beat', dot(12, 12, 1.5)) + go(0, 2, dot(19, 12, 1.5)),

  // stillness
  sun: `<g class="off">${c(12, 12, 4) + g('spin', p('M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7')).replace('class="k spin"', 'class="k spin" style="--a:90deg"')}</g><g class="on">${p('M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z')}</g>`,
  moon: g('swing', p('M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z')),
  leaf: g('swing', p('M5 19C4 10 9 4.5 19.5 4.5 19.5 15 14 20 5 19zM5 19l8-8'), '5px 19px'),
  lotus: g('beat', p('M12 5c3 3 3 9 0 13-3-4-3-10 0-13z'), '12px 18px') + go(-1, 0, p('M8.9 10.5C7 9 5.5 8.7 4 8.7c0 5 3 9.3 8 9.3')) + go(1, 0, p('M15.1 10.5C17 9 18.5 8.7 20 8.7c0 5-3 9.3-8 9.3')) + p('M6 20.5h12'),
  wind: g('draw', l('M3 9h10.5a2.7 2.7 0 1 0-2.7-2.7') + l('M3 13h15a2.7 2.7 0 1 1-2.7 2.7') + l('M3 17h7.5a2 2 0 1 1-2 2')),
  drop: go(0, 2, p('M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z')),
  mountain: p('M2.5 19L9 8l4 6.5 2.5-3.5 6 8z') + go(0, -2, c(17, 6, 1.8)),
  coffee: p('M5 9.5h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.5a2.5 2.5 0 0 1 0 5H16') + g('draw', l('M8.5 6.5c-1-1.3 1-2 0-3.3') + l('M12.5 6.5c-1-1.3 1-2 0-3.3')),
  enso: g('draw', l('M16.5 4.7a8.5 8.5 0 1 0 3.7 5')),
  map: p('M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5z') + g('draw', l('M9 4v13.5')+ l('M15 6.5v13.5')),
  book: p('M12 6.5C10 4.8 7 4.5 3.5 4.5v13.5c3.5 0 6.5.3 8.5 2 2-1.7 5-2 8.5-2V4.5c-3.5 0-6.5.3-8.5 2z') + g('flip', p('M12 6.5V20'), '12px 12px'),
  layers: go(0, -2, p('M12 3.5l8.5 4.5-8.5 4.5L3.5 8z')) + p('M3.5 12l8.5 4.5 8.5-4.5') + go(0, 2, p('M3.5 16l8.5 4.5 8.5-4.5')),
  gem: g('spin', p('M12 2.5C16.5 7 16.8 10.4 12 12S7.5 17 12 21.5l9.5-9.5z', 'class="f"') + p('M12 2.5l9.5 9.5-9.5 9.5L2.5 12z')).replace('class="k spin"', 'class="k spin" style="--a:180deg"'),

  // more actions
  send: go(2, -2, p('M20.5 3.5L3.5 10.2l6.8 3.5 3.5 6.8zM20.5 3.5L10.3 13.7')),
  reply: go(-2, 0, p('M9 6l-5.5 5.5L9 17M3.5 11.5H14a6 6 0 0 1 6 6V19')),
  attach: go(0, -2, p('M19.5 11.5l-7.6 7.6a4.6 4.6 0 0 1-6.5-6.5l8-8a3.1 3.1 0 0 1 4.4 4.4l-8 8a1.5 1.5 0 0 1-2.1-2.1l7.1-7.1')),
  undo: go(-2, 0, p('M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10H9')),
  redo: go(2, 0, p('M16 5l4 4-4 4M20 9H10a5 5 0 0 0 0 10h5')),
  save: p('M5 4h11.5L20 7.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z') + p('M8 4v4.5h7V4') + go(0, -1.5, p('M7.5 20v-6h9v6')),
  login: p('M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4') + go(3, 0, p('M3.5 12h11M10.5 8l4 4-4 4')),
  expand: go(2, -2, p('M14.5 4H20v5.5M20 4l-6 6')) + go(-2, 2, p('M9.5 20H4v-5.5M4 20l6-6')),
  sort: go(0, -2, p('M8 19V5M4.5 8.5L8 5l3.5 3.5')) + go(0, 2, p('M16 5v14M12.5 15.5L16 19l3.5-3.5')),
  list: g('draw', l('M9 6.5h11') + l('M9 12h11') + l('M9 17.5h11')) + dot(4.8, 6.5) + dot(4.8, 12) + dot(4.8, 17.5),
  history: g('spin', p('M4 12a8 8 0 1 0 2.6-5.9M4 3.5V8h4.5')).replace('class="k spin"', 'class="k spin" style="--a:-360deg"') + p('M12 8v4.3l3 1.7'),
  cut: g('swing', c(6, 6.5, 2.5) + p('M8.1 7.9L20 17'), '12px 11px') + c(6, 17.5, 2.5) + p('M8.1 16.1L20 7'),

  // more media
  pause: g('beat', p('M8.5 5v14M15.5 5v14')),
  next: go(2, 0, p('M5.5 5v14l10-7z')) + p('M18.5 5v14'),
  previous: go(-2, 0, p('M18.5 5v14l-10-7z')) + p('M5.5 5v14'),
  music: g('swing', c(7, 17.5, 2.7) + c(17, 15.5, 2.7) + p('M9.7 17.5V6.5l10-2v11'), '14px 5px'),
  video: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/>' + go(2, 0, p('M15.5 11l5-3v8l-5-3')),
  headphones: p('M4 15v-3a8 8 0 0 1 16 0v3') + g('beat', '<rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>', '12px 17px'),

  // devices and technology
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/>' + p('M2.5 18.5h19') + g('blink', p('M9.5 10h5'), '12px 10px'),
  mobile: g('swing', '<rect x="7" y="3" width="10" height="18" rx="2.2"/>' + p('M11 18h2'), '12px 21px'),
  screen: '<rect x="3" y="4.5" width="18" height="12" rx="1.5"/>' + p('M12 16.5v3.5M8 20h8') + g('draw', l('M7 12.5l3-3 2.5 2 4-4')),
  keyboard: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/>' + g('blink', dot(6.5, 10.2) + dot(10.2, 10.2) + dot(13.8, 10.2) + dot(17.5, 10.2), '12px 10px') + p('M8 14h8'),
  printer: p('M7 9V4h10v5M7 17H4.5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H17') + go(0, 2, p('M7 14h10v6.5H7z')),
  wifi: dot(12, 18.5, 1.2) + g('draw', l('M8.6 15a4.8 4.8 0 0 1 6.8 0') + l('M5.6 11.7a9 9 0 0 1 12.8 0') + l('M2.7 8.4a13.2 13.2 0 0 1 18.6 0')),
  battery: '<rect x="2.5" y="7.5" width="16" height="9" rx="2"/>' + p('M21.5 10.5v3') + g('draw', l('M6.5 10.5v3') + l('M10.5 10.5v3') + l('M14.5 10.5v3')),
  plug: p('M12 16v5') + go(0, 2, p('M8.5 3.5V8M15.5 3.5V8M6 8h12v2.5a6 6 0 0 1-12 0z')),
  chip: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>' + g('beat', '<rect x="10" y="10" width="4" height="4" rx=".5"/>') + p('M9.5 6.5v-3M14.5 6.5v-3M9.5 20.5v-3M14.5 20.5v-3M6.5 9.5h-3M6.5 14.5h-3M20.5 9.5h-3M20.5 14.5h-3'),
  database: go(0, -1.5, '<ellipse cx="12" cy="6" rx="7.5" ry="2.7"/>') + p('M4.5 6v12c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7V6M4.5 12c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7'),
  server: '<rect x="3.5" y="4" width="17" height="7" rx="1.5"/><rect x="3.5" y="13" width="17" height="7" rx="1.5"/>' + g('blink', dot(7, 7.5), '7px 7.5px') + g('blink', dot(7, 16.5), '7px 16.5px') + p('M11 7.5h6M11 16.5h6'),
  bug: g('swing', '<rect x="8" y="8" width="8" height="11.5" rx="4"/>' + p('M9 8.5a3 3 0 0 1 6 0M12 12v7.5M8 12L4.5 9.5M16 12l3.5-2.5M8 14.5H4M16 14.5h4M8.5 17.5l-3 2.5M15.5 17.5l3 2.5')),
  branch: c(6.5, 5.5, 2.2) + c(6.5, 18.5, 2.2) + c(17.5, 8, 2.2) + g('draw', l('M6.5 16.3V7.7') + l('M17.5 10.2c0 4-5 3.8-10 6.6')),
  bulb: p('M9 17.5c0-2.5-3-3.8-3-7.5a6 6 0 0 1 12 0c0 3.7-3 5-3 7.5zM10 20.5h4') + g('beat', p('M12 17.5v-5M10 10.5l2 2 2-2'), '12px 13px'),

  // making
  wrench: g('swing', p('M20 7.5a4.8 4.8 0 0 1-6.6 5.4L7 19.3a1.9 1.9 0 0 1-2.8-2.7l6.5-6.4A4.8 4.8 0 0 1 16.3 4l-2.8 2.9.6 2.9 2.9.6z'), '6px 18px'),
  hammer: g('swing', p('M12.5 8.5l-8.7 8.7a1.8 1.8 0 0 0 2.6 2.6l8.7-8.7M10 6l3.5-2.5 7 7-3 3z'), '5px 19px'),
  ruler: g('draw', l('M8 8v3') + l('M12 8v4.5') + l('M16 8v3')) + '<rect x="2.5" y="8" width="19" height="8" rx="1.2"/>',
  palette: p('M12 3.5a8.5 8.5 0 1 0 0 17c1.6 0 2-1 1.6-2.2-.5-1.6.4-2.8 2-2.8h2.2c1.8 0 2.7-1.2 2.7-3.2 0-5-3.8-8.8-8.5-8.8z') + g('beat', dot(7.6, 12.5, 1.2) + dot(9.5, 8.3, 1.2) + dot(14.5, 8, 1.2), '10px 10px'),
  brush: g('swing', p('M20 4c-4 1.5-8 5-10 8.5l2 2C15.5 12.5 18.7 8 20 4zM9.3 13.7c-2.5 0-3.3 1.8-3.5 3.3-.1 1.3-.9 2.2-2.3 2.5 3.3 1.7 8.2.7 8-3.5'), '5px 19px'),
  package: p('M4 8.5h16V20H4z') + go(0, -2, p('M4 8.5L6.5 4h11L20 8.5zM12 4v4.5')) + p('M10 12.5h4'),

  // people and work
  smile: c(12, 12, 8.5) + g('blink', dot(9, 10, 1.1) + dot(15, 10, 1.1), '12px 10px') + g('draw', l('M8 14.5c2 2.7 6 2.7 8 0')),
  like: g('swing', p('M8 11l3.5-7c1.7 0 2.5 1.2 2.3 2.7L13.3 10h5a1.7 1.7 0 0 1 1.7 2l-1.2 6.5A1.8 1.8 0 0 1 17 20H8z'), '8px 20px') + p('M8 11H4.5v9H8'),
  question: c(12, 12, 8.5) + g('swing', p('M9.5 9.7a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8')) + dot(12, 16.6),
  briefcase: go(0, -1.5, p('M9 7.5V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.5')) + '<rect x="3.5" y="7.5" width="17" height="12" rx="1.8"/>' + p('M3.5 12.5c5 2.3 12 2.3 17 0'),
  building: p('M5.5 20.5V4.5h9v16M14.5 10h4v10.5M3.5 20.5h17') + g('blink', dot(8.5, 8.5) + dot(11.5, 8.5) + dot(8.5, 12.5) + dot(11.5, 12.5) + dot(8.5, 16.5) + dot(11.5, 16.5), '10px 12px'),
  school: go(0, -1.5, p('M12 4.5L2.5 9.2 12 14l9.5-4.8z')) + p('M6.5 11.5v5c3 2.5 8 2.5 11 0v-5') + g('swing', p('M21.5 9.5v5.5'), '21.5px 9.5px'),
  key: g('swing', c(7.5, 15.5, 4) + p('M10.3 12.7L19.5 3.5M15.5 7.5l3 3M13 10l2 2'), '7.5px 15.5px'),
  shield: p('M12 3.5l7.5 2.7v5.3c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.5V6.2z') + g('draw', l('M8.5 12l2.5 2.5 4.5-5')),
  trophy: g('beat', p('M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0zM7.5 5.5H4c0 3.5 1.3 5 3.8 5.3M16.5 5.5H20c0 3.5-1.3 5-3.8 5.3'), '12px 14px') + p('M12 14v3.5M8 20.5c0-2 1.5-3 4-3s4 1 4 3z'),
  target: c(12, 12, 8.5) + g('beat', c(12, 12, 4.5)) + dot(12, 12, 1.3),
  trend: p('M3.5 20.5h17') + g('draw', l('M3.5 15.5l5.5-5.5 4 3.5 7-8') + l('M15 5.5h5v5')),

  // shopping
  bag: p('M5.5 8h13l1 12.5h-15z') + go(0, -1.5, p('M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5')),
  store: p('M5 11v9.5h14V11M9.5 20.5V15h5v5.5') + g('swing', p('M4.5 4h15L21 9c0 3-4 3-4.5.3C16 12 12.5 12 12 9.3 11.5 12 8 12 7.5 9.3 7 12 3 12 3 9z'), '12px 4px'),
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/>' + p('M3 9.7h18') + g('draw', l('M6.5 14.7h4')),
  percent: g('spin', p('M18 6L6 18') + c(7.5, 7.5, 2.3) + c(16.5, 16.5, 2.3)).replace('class="k spin"', 'class="k spin" style="--a:180deg"'),

  // on the way
  compass: c(12, 12, 8.5) + g('spin', p('M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z')),
  rocket: go(2, -2, p('M9 15c-.5-5.5 4-11 11-11 0 7-5.5 11.5-11 11zM9.2 13.2L5 12.5l2.5-3.7 3.2-.3M10.8 14.8l.7 4.2 3.7-2.5.3-3.2') + c(14.8, 9.2, 1.5)) + p('M6.5 16c-1.7.5-2.5 2-2.5 4 2 0 3.5-.8 4-2.5'),
  car: go(2, 0, p('M3.5 16.5v-4l2-5.5a1.5 1.5 0 0 1 1.4-1h10.2a1.5 1.5 0 0 1 1.4 1l2 5.5v4zM4 12h16M5 16.5v2.3M19 16.5v2.3') + dot(7.3, 14.3) + dot(16.7, 14.3)),
  bike: g('spin', c(6, 16, 3.7) + p('M6 16v-3.7'), '6px 16px') + g('spin', c(18, 16, 3.7) + p('M18 16v-3.7'), '18px 16px') + p('M6 16l3.5-7H15l3 7M9.5 9l3 7L15 9M8 6.5h3M15 9l-.8-3H17'),
  plane: go(2, -2, p('M20.3 3.7c-1.2-1.2-2.7-.7-3.7.3l-3.4 3.4-8.7-2-1.5 1.5 7.2 3.5-3.3 3.4-2.7-.4L3 14.6l4.3 2.1 2.1 4.3 1.2-1.2-.4-2.7 3.4-3.3 3.5 7.2 1.5-1.5-2-8.7L20 7.4c1-1 1.5-2.5.3-3.7z')),
  train: '<rect x="5.5" y="3.5" width="13" height="13" rx="3"/>' + p('M5.5 10.5h13M12 3.5v7M8.5 16.5l-2.5 4M15.5 16.5l2.5 4') + g('blink', dot(9, 13.5) + dot(15, 13.5), '12px 13.5px'),
  truck: go(2, 0, p('M5 16.5H2.5v-10h11v10H9M13.5 10h4l3.5 3.5v3h-1.5M15.5 16.5h-2') + c(7, 17, 1.9) + c(17.5, 17, 1.9)),

  // outside
  cloud: go(2, 0, p('M7 18.5a4 4 0 0 1-.4-8 5.8 5.8 0 0 1 11.2 1.3 3.4 3.4 0 0 1-.3 6.7z')),
  rain: p('M7 14.5a4 4 0 0 1-.4-8 5.8 5.8 0 0 1 11.2 1.3 3.4 3.4 0 0 1-.3 6.7z') + go(-1, 3, p('M8.5 17.5l-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5')),
  snow: g('spin', p('M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5')).replace('class="k spin"', 'class="k spin" style="--a:60deg"'),
  bolt: g('beat', p('M13.5 3L5 13.5h6.5L10.5 21 19 10.5h-6.5z', 'class="fill"')),
  fire: g('beat', p('M12 21c-4 0-6.5-2.7-6.5-6.3C5.5 10.5 9 9 9.5 3.5c3 1.5 4.5 4 4.5 6.5 1-.5 1.5-1.3 1.7-2.3 1.8 1.8 2.8 4 2.8 6.8C18.5 18.3 16 21 12 21z') + p('M12 21c-1.7 0-2.8-1.2-2.8-2.8 0-2 2.3-2.7 2.8-5.2 1.8 1.5 2.8 3.2 2.8 5.2 0 1.6-1.1 2.8-2.8 2.8z'), '12px 21px'),
  tree: p('M12 21v-7') + g('swing', p('M12 3l4.5 6H14l4.5 6.5h-13L10 9H7.5z'), '12px 21px'),
  flower: g('spin', c(12, 5.7, 2.5) + c(15.6, 8.3, 2.5) + c(14.2, 12.5, 2.5) + c(9.8, 12.5, 2.5) + c(8.4, 8.3, 2.5), '12px 9.5px').replace('style="', 'style="--a:72deg;') + p('M12 15v6M12 20c-3 0-4.5-1-5-3M12 20c3 0 4.5-1 5-3'),

  // daily life
  food: go(-1, -1.5, p('M7.5 3.5v17M4.5 3.5v4a3 3 0 0 0 6 0v-4')) + go(1, -1.5, p('M16.5 20.5V3.5c-2.5 1.5-3 5-3 9h3')),
  bed: p('M3.5 19v-13M3.5 16.5h17V19M20.5 16.5v-3a3 3 0 0 0-3-3H11v6') + go(0, -1.5, c(7.2, 12.2, 1.9)),
  health: c(12, 12, 8.5) + g('beat', p('M12 8v8M8 12h8')),
  pulse: g('draw', l('M2.5 12.5H7l2.5-7 4.5 13 2.5-6h5')),

  // flags
  'flag-de': rows('#000', '#d00', '#ffce00'),
  'flag-at': rows('#c8102e', '#fff', '#c8102e'),
  'flag-ch': flag(rect(2, 5, 20, 14, '#d52b1e') + rect(10.6, 7.5, 2.8, 9, '#fff') + rect(7.5, 10.6, 9, 2.8, '#fff')),
  'flag-gb': flag(rect(2, 5, 20, 14, '#012169') + '<path d="M2 5l20 14M22 5L2 19" stroke="#fff" stroke-width="2.8" stroke-linecap="butt"/><path d="M2 5l20 14M22 5L2 19" stroke="#c8102e" stroke-width="1" stroke-linecap="butt"/>' + rect(9.7, 5, 4.6, 14, '#fff') + rect(2, 9.7, 20, 4.6, '#fff') + rect(10.6, 5, 2.8, 14, '#c8102e') + rect(2, 10.6, 20, 2.8, '#c8102e')),
  'flag-us': flag(rect(2, 5, 20, 14, '#fff') + [0, 1, 2, 3].map(n => rect(2, 5 + n * 4, 20, 2, '#b22234')).join('') + rect(2, 5, 9, 8, '#3c3b6e') + [0, 1, 2].flatMap(y => [0, 1, 2].map(x => `<circle cx="${3.9 + x * 2.6}" cy="${6.6 + y * 2.4}" r=".55" fill="#fff"/>`)).join('')),
  'flag-fr': cols('#002654', '#fff', '#ce1126'),
  'flag-it': cols('#009246', '#fff', '#ce2b37'),
  'flag-es': flag(rect(2, 5, 20, 14, '#aa151b') + rect(2, 8.5, 20, 7, '#f1bf00')),
  'flag-pt': flag(rect(2, 5, 20, 14, '#d00') + rect(2, 5, 8, 14, '#060') + '<circle cx="10" cy="12" r="3" fill="#ff0"/><circle cx="10" cy="12" r="1.7" fill="#d00"/>'),
  'flag-nl': rows('#ae1c28', '#fff', '#21468b'),
  'flag-be': cols('#000', '#fdda24', '#ef3340'),
  'flag-pl': rows('#fff', '#dc143c'),
  'flag-ua': rows('#0057b7', '#ffd700'),
  'flag-ie': cols('#169b62', '#fff', '#ff883e'),
  'flag-dk': nordic('#c8102e', '#fff'),
  'flag-se': nordic('#006aa7', '#fecc02'),
  'flag-no': nordic('#ba0c2f', '#fff', '#00205b'),
  'flag-fi': nordic('#fff', '#002f6c'),
  'flag-tr': flag(rect(2, 5, 20, 14, '#e30a17') + '<circle cx="9.5" cy="12" r="3.5" fill="#fff"/><circle cx="10.4" cy="12" r="2.8" fill="#e30a17"/><path d="M15.7 12l-2.9.95.02-3.05 1.8 2.47-2.9.95 2.9.95-1.8 2.47-.02-3.05z" fill="#fff" transform="translate(0 -.75)"/>'),
  'flag-jp': flag(rect(2, 5, 20, 14, '#fff') + '<circle cx="12" cy="12" r="4" fill="#bc002d"/>'),
  'flag-eu': flag(rect(2, 5, 20, 14, '#039') + stars),
}
