// language switch: English lives in the HTML, German in data-de
const set = lang => {
  document.documentElement.lang = lang
  for (const el of document.querySelectorAll('[data-de]')) {
    el.dataset.en ??= el.innerHTML
    el.innerHTML = lang === 'de' ? el.dataset.de : el.dataset.en
  }
  const b = document.querySelector('.lang')
  b.textContent = lang === 'de' ? 'EN' : 'DE'
  b.setAttribute('aria-label', lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten')
  document.dispatchEvent(new Event('gem:lang'))
}
document.querySelector('.lang').addEventListener('click', () => {
  const lang = document.documentElement.lang === 'de' ? 'en' : 'de'
  try { localStorage.setItem('gem-lang', lang) } catch {}
  set(lang)
})
let lang = new URLSearchParams(location.search).get('lang')
try { lang ||= localStorage.getItem('gem-lang') } catch {}
if (lang === 'de') set('de')

const copy = async (text, note) => {
  try { await navigator.clipboard.writeText(text); GEM.toast(note, { icon: 'check' }) }
  catch { GEM.toast(text, { time: 8000 }) }
}
const de = () => document.documentElement.lang === 'de'
document.addEventListener('click', e => {
  const icon = e.target.closest('.ic')
  if (icon) copy(`icon="${icon.dataset.name}"`, `icon="${icon.dataset.name}" ${de() ? 'kopiert' : 'copied'}`)
  if (e.target.closest('#prompt')) copy(document.querySelector('#prompt-text').textContent, de() ? 'Kopiert. Ab in den Chat damit.' : 'Copied. Paste it into your chat.')
  if (e.target.closest('#calm')) { const on = document.documentElement.getAttribute('motion') !== 'none'; GEM.still(on); e.target.closest('#calm').setAttribute('aria-pressed', on) }
  const mo = e.target.closest('.mo')
  if (mo) { // play a motion again: a fresh element starts from the beginning
    const old = mo.querySelector('.stage > *'), el = old.cloneNode(true)
    el.removeAttribute('data-here'); el.setAttribute('motion', mo.dataset.motion)
    if (mo.dataset.motion === 'count') el.textContent = '1,280'
    if (mo.dataset.motion === 'words') el.textContent = 'one by one'
    old.replaceWith(el)
    if (/breathe|float|turn|ripple/.test(mo.dataset.motion)) requestAnimationFrame(() => el.setAttribute('data-now', ''))
  }
})
document.querySelector('#calm')?.setAttribute('aria-pressed', document.documentElement.getAttribute('motion') === 'none')
document.querySelector('#rhythm')?.addEventListener('input', e => {
  document.documentElement.style.setProperty('--breath', e.target.value + 's')
  document.querySelector('#rhythm-out').textContent = e.target.value + ' s'
})

// the examples in the docs stay where they are: no link leads away, no form is sent
const only = (en, d) => GEM.toast(de() ? d : en, { icon: 'info' })
document.addEventListener('click', e => {
  const a = e.target.closest('.demo a[href]'); if (!a || e.defaultPrevented) return
  e.preventDefault(); only('Only an example, you stay here', 'Nur ein Beispiel, du bleibst hier')
})
document.addEventListener('submit', e => {
  if (!e.target.closest('.demo') || e.target.method === 'dialog' || e.defaultPrevented) return
  e.preventDefault(); only('Only an example, nothing was sent', 'Nur ein Beispiel, nichts wurde gesendet')
})
document.addEventListener('arrive', e => {
  if (e.target.closest('.demo')) return e.preventDefault()
  const text = document.querySelector('#map-text'), a = e.target; if (!text || !a.dataset.about) return
  e.preventDefault() // the map on the start page tells what an island holds, the link below leads there
  const more = (words, link) => `${words} <a href="${a.getAttribute('href')}">${link}</a>`
  text.dataset.en = more(a.dataset.about, 'See it in the docs'); text.dataset.de = more(a.dataset.aboutDe, 'In der Doku ansehen')
  text.innerHTML = de() ? text.dataset.de : text.dataset.en
})
