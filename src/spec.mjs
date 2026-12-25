// The one source for the checker in gem.js, docs/docs.html and llms.txt.
// [name, allowed elements (selector, '' = any), English, German, example]
export const groups = [
  { id: 'buttons', en: 'Buttons', de: 'Buttons', items: [
    ['', '', 'A plain button is already finished. Add <code>icon</code> for a moving icon.', 'Ein normaler Button ist schon fertig. <code>icon</code> ergänzt ein bewegtes Icon.', `<button>Save</button>
<button icon="heart">Like</button>
<button icon="arrow-right">Continue</button>
<button icon="bell" aria-label="Notifications"></button>
<button disabled>Disabled</button>
<button aria-busy="true">Saving</button>`],
    ['yinyang', 'button, a', 'The signature button. The coin rolls across and everything behind it turns into its opposite.', 'Der Signatur-Button. Die Münze rollt hinüber, und hinter ihr wird alles zu seinem Gegenteil.', `<button gem="yinyang">Find your balance</button>
<button gem="yinyang" aria-pressed="true">Rolled</button>`],
    ['ghost', 'button, a', 'Outline only, for the second choice.', 'Nur Umriss, für die zweite Wahl.', `<button gem="ghost">Cancel</button>`],
    ['quiet', 'button, a', 'No outline, for toolbars.', 'Ohne Umriss, für Werkzeugleisten.', `<button gem="quiet" icon="edit">Edit</button>
<button gem="quiet" icon="trash" aria-label="Delete" tip="Delete"></button>`],
    ['button', 'a', 'Makes a link look like a button.', 'Lässt einen Link wie einen Button aussehen.', `<a gem="button" href="#buttons" icon="download">Download</a>`],
    ['theme', 'button', 'Switches light and dark. The choice is remembered.', 'Wechselt Hell und Dunkel. Die Wahl wird gemerkt.', `<button gem="theme"></button>`],
  ] },
  { id: 'forms', en: 'Forms', de: 'Formulare', items: [
    ['', '', 'Wrap each field in a label. Nothing else is needed.', 'Jedes Feld kommt in ein Label. Mehr braucht es nicht.', `<form>
  <label>Name <input name="name" placeholder="Ada"></label>
  <label>Email <input type="email" name="email" required> <small>Only for the reply.</small></label>
  <label>Topic <select name="topic"><option>Question</option><option>Idea</option></select></label>
  <label>Message <textarea name="message"></textarea></label>
  <label><input type="checkbox" checked> Send me a copy</label>
  <button type="button" icon="mail">Send</button>
</form>`],
    ['switch', 'input[type=checkbox]', 'A checkbox as a rolling switch.', 'Eine Checkbox als rollender Schalter.', `<label><input type="checkbox" gem="switch" checked> Quiet mode</label>`],
    ['choice', 'fieldset', 'A few options side by side.', 'Wenige Optionen nebeneinander.', `<fieldset gem="choice">
  <legend>View</legend>
  <label><input type="radio" name="view" checked> Day</label>
  <label><input type="radio" name="view"> Week</label>
  <label><input type="radio" name="view"> Month</label>
</fieldset>`],
    ['', '', 'Range, progress and file.', 'Regler, Fortschritt und Datei.', `<label>Volume <input type="range" value="40"></label>
<label>Upload <progress value="65" max="100"></progress></label>
<label>File <input type="file"></label>`],
  ] },
  { id: 'layout', en: 'Layout', de: 'Layout', items: [
    ['grid', '', 'Equal columns that wrap on their own. <code>--min</code> sets the smallest width.', 'Gleiche Spalten, die selbst umbrechen. <code>--min</code> setzt die kleinste Breite.', `<div gem="grid" style="--min:180px">
  <div gem="card">One</div>
  <div gem="card">Two</div>
  <div gem="card">Three</div>
</div>`],
    ['row', '', 'Things in a line.', 'Dinge in einer Reihe.', `<div gem="row">
  <button>Yes</button>
  <button gem="ghost">No</button>
</div>`],
    ['stack', '', 'Things below each other, evenly spaced.', 'Dinge untereinander, mit gleichem Abstand.', `<div gem="stack">
  <div gem="card">First</div>
  <div gem="card">Second</div>
</div>`],
    ['split', '', 'Two halves, stacked on phones.', 'Zwei Hälften, am Handy untereinander.', `<div gem="split">
  <div><h3>Left</h3><p>Text on one side.</p></div>
  <div gem="card">Picture on the other.</div>
</div>`],
    ['hero', '', 'The centred opening of a page.', 'Der zentrierte Anfang einer Seite.', `<div gem="hero" style="min-height:300px">
  <h2>One clear sentence</h2>
  <p>And one that explains it.</p>
  <button gem="yinyang">Begin</button>
</div>`],
  ] },
  { id: 'navigation', en: 'Navigation', de: 'Navigation', items: [
    ['bar', '', 'The top bar. On phones the links fold into a menu.', 'Die obere Leiste. Am Handy klappen die Links in ein Menü.', `<header gem="bar">
  <a href="#navigation" icon="gem">Name</a>
  <nav><a href="#navigation" aria-current="page">Work</a><a href="#navigation">About</a></nav>
  <button gem="theme"></button>
</header>`],
    ['tabs', '', 'Each section becomes a tab, titled by its <code>aria-label</code>.', 'Jede Section wird ein Tab, der Titel kommt aus <code>aria-label</code>.', `<div gem="tabs">
  <section aria-label="Morning">Tea and light.</section>
  <section aria-label="Noon">A short walk.</section>
  <section aria-label="Evening">Quiet.</section>
</div>`],
    ['menu', '[popover]', 'A dropdown. Built on the native popover.', 'Ein Aufklappmenü auf Basis des nativen Popovers.', `<button popovertarget="more" gem="ghost" icon="chevron-down">More</button>
<div popover gem="menu" id="more">
  <button icon="edit">Edit</button>
  <button icon="copy">Duplicate</button>
  <hr>
  <button icon="trash">Delete</button>
</div>`],
    ['path', 'nav', 'Where am I? Breadcrumbs.', 'Wo bin ich? Brotkrumen.', `<nav gem="path" aria-label="Breadcrumb"><ol>
  <li><a href="#navigation">Home</a></li>
  <li><a href="#navigation">Projects</a></li>
  <li aria-current="page">GEM</li>
</ol></nav>`],
    ['pages', 'nav', 'Page numbers.', 'Seitenzahlen.', `<nav gem="pages" aria-label="Pages">
  <a href="#navigation">1</a>
  <a href="#navigation" aria-current="page">2</a>
  <a href="#navigation">3</a>
</nav>`],
    ['enso', 'button', 'A circle that closes while you read. A click leads back up. It sits in the bottom right corner of this page.', 'Ein Kreis, der sich beim Lesen schließt. Ein Klick führt nach oben. Er sitzt auf dieser Seite unten rechts.', `<button gem="enso"></button>`],
  ] },
  { id: 'content', en: 'Content', de: 'Inhalt', items: [
    ['card', '', 'A surface. On a link the whole card is clickable.', 'Eine Fläche. Als Link ist die ganze Karte klickbar.', `<div gem="grid">
  <a gem="card" href="#content" icon="leaf"><h3>Grow</h3><p>The whole card is a link.</p></a>
  <div gem="card" icon="mountain"><h3>Rest</h3><p>This one just sits there.</p></div>
</div>`],
    ['chip', '', 'A small label.', 'Eine kleine Marke.', `<span gem="chip">New</span>
<span gem="chip" icon="check">Tested</span>`],
    ['note', '', 'Something worth noticing.', 'Etwas, das auffallen soll.', `<div gem="note" icon="info"><b>Good to know</b><p>Notes keep their icon on the left.</p></div>`],
    ['stat', '', 'One number, large.', 'Eine große Zahl.', `<div gem="grid" style="--min:120px">
  <div gem="stat"><b>6</b> attributes</div>
  <div gem="stat"><b>1</b> file</div>
</div>`],
    ['steps', 'ol', 'A path in order, alternating between the two tones.', 'Ein Weg der Reihe nach, im Wechsel der zwei Töne.', `<ol gem="steps">
  <li><h4>Load</h4><p>One script tag.</p></li>
  <li><h4>Write</h4><p>Plain HTML.</p></li>
  <li><h4>Check</h4><p>GEM.check() tells you what is off.</p></li>
</ol>`],
    ['avatar', '', 'A round picture, or initials.', 'Ein rundes Bild oder Initialen.', `<span gem="avatar">AL</span>`],
    ['carousel', '', 'Slides that snap. The arrows are added for you.', 'Karten, die einrasten. Die Pfeile kommen von selbst.', `<div gem="carousel" style="--min:220px">
  <div gem="card">Spring</div>
  <div gem="card">Summer</div>
  <div gem="card">Autumn</div>
  <div gem="card">Winter</div>
</div>`],
    ['', '', 'Accordion, table, quote and code are plain HTML.', 'Akkordeon, Tabelle, Zitat und Code sind normales HTML.', `<details><summary>What is GEM?</summary><p>A framework in two tones.</p></details>
<table>
  <thead><tr><th>Phase</th><th>Share of a breath</th></tr></thead>
  <tbody><tr><td>In</td><td>40 %</td></tr><tr><td>Out</td><td>60 %</td></tr></tbody>
</table>
<blockquote>Less, but on purpose.</blockquote>`],
  ] },
  { id: 'layers', en: 'Layers and feedback', de: 'Ebenen und Rückmeldung', items: [
    ['', '', 'A dialog is a native <code>&lt;dialog&gt;</code>, opened by a button without any script.', 'Ein Dialog ist ein natives <code>&lt;dialog&gt;</code>, geöffnet per Button ganz ohne Skript.', `<button commandfor="hello" command="show-modal">Open dialog</button>
<dialog id="hello" aria-labelledby="hello-title">
  <h3 id="hello-title">Hello</h3>
  <p>Esc, the button or a click outside closes me.</p>
  <button commandfor="hello" command="close">Close</button>
</dialog>`],
    ['drawer', 'dialog', 'The same dialog, sliding in from the side.', 'Derselbe Dialog, von der Seite.', `<button commandfor="side" command="show-modal" gem="ghost">Open drawer</button>
<dialog gem="drawer" id="side" aria-label="Side panel">
  <h3>Side panel</h3>
  <button commandfor="side" command="close" gem="ghost">Close</button>
</dialog>`],
    ['', '', 'Tooltip with <code>tip</code>, short message with <code>GEM.toast()</code>.', 'Tooltip mit <code>tip</code>, kurze Meldung mit <code>GEM.toast()</code>.', `<button gem="ghost" tip="I am a tooltip">Point at me</button>
<button onclick="GEM.toast('Saved', { icon: 'check' })">Show toast</button>`],
    ['loader', '', 'Waiting. For content that is still loading, put <code>aria-busy="true"</code> on it.', 'Warten. Inhalt, der noch lädt, bekommt <code>aria-busy="true"</code>.', `<span gem="loader">Loading</span>
<p aria-busy="true">This text is still loading.</p>`],
    ['breath', '', 'A pause for your visitors: four breaths, in 40 %, out 60 %.', 'Eine Pause für Besucher: vier Atemzüge, 40 % ein, 60 % aus.', `<div gem="breath"></div>`],
  ] },
]

export const motions = [
  ['rise', 'arrival', 'Comes up from below', 'Steigt von unten auf'],
  ['fade', 'arrival', 'Appears', 'Erscheint'],
  ['unfold', 'arrival', 'Opens from top to bottom', 'Öffnet sich von oben nach unten'],
  ['ink', 'arrival', 'Spreads like ink on paper', 'Breitet sich aus wie Tinte auf Papier'],
  ['words', 'arrival', 'Text arrives word by word (plain text only)', 'Text kommt Wort für Wort (nur reiner Text)'],
  ['draw', 'arrival', 'Draws the lines of an SVG inside, or of an icon', 'Zeichnet die Linien eines SVG darin oder eines Icons'],
  ['breathe', 'ambient', 'Grows and settles with the breath', 'Wird im Atemrhythmus größer und kleiner'],
  ['float', 'ambient', 'Lifts and sinks', 'Hebt und senkt sich'],
  ['turn', 'ambient', 'One slow turn', 'Eine langsame Drehung'],
  ['ripple', 'ambient', 'Sends out rings', 'Sendet Ringe aus'],
]
export const tones = [['yin', 'Dark', 'Dunkel'], ['yang', 'Light', 'Hell']]
