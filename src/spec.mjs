// The one source for the checker in gem.js, docs/docs.html and llms.txt.
// what can stand on an island of gem="world"; drawn in MARKS in world.js
export const islands = ['forest', 'mountain', 'lighthouse', 'house', 'crystals', 'gate', 'grove', 'cairn']

// second words that only make sense inside another element
export const inner = { me: '[gem=chat] > *' }

// a plain name for everything: what people would call it. 'forms:0' is the first unnamed entry of a group
export const titles = {
  'buttons:0': ['Button', 'Button'], flow: ['Main button', 'Hauptbutton'], ghost: ['Second button', 'Zweiter Button'], quiet: ['Quiet button', 'Leiser Button'], 'buttons:1': ['Counter', 'Zähler'], group: ['Button group', 'Buttongruppe'], button: ['Link as button', 'Link als Button'], theme: ['Light and dark switch', 'Umschalter hell und dunkel'],
  'forms:0': ['Form', 'Formular'], switch: ['Switch', 'Schalter'], field: ['Field with icon', 'Feld mit Icon'], 'forms:1': ['Password', 'Passwort'], number: ['Amount', 'Menge'], rating: ['Stars', 'Sterne'], tags: ['Tags', 'Schlagwörter'], code: ['One-time code', 'Einmalcode'], drop: ['File upload', 'Datei-Upload'], calendar: ['Calendar', 'Kalender'], wizard: ['Form in steps', 'Formular in Schritten'], choice: ['Choice', 'Auswahl'], 'forms:2': ['Range, progress, file', 'Regler, Fortschritt, Datei'],
  grid: ['Columns', 'Spalten'], row: ['Row', 'Reihe'], stack: ['Stack', 'Stapel'], split: ['Two halves', 'Zwei Hälften'], cover: ['Opening, headline only', 'Auftakt nur mit Überschrift'], hero: ['Opening with text', 'Auftakt mit Text'],
  world: ['Map', 'Karte'], 'navigation:0': ['Map: choose the islands', 'Karte: Inseln wählen'], bar: ['Top bar', 'Kopfleiste'], tabs: ['Tabs', 'Tabs'], menu: ['Dropdown menu', 'Aufklappmenü'], 'navigation:1': ['Language menu', 'Sprachmenü'], dock: ['Bottom bar', 'Fußleiste'], side: ['Table of contents', 'Inhaltsverzeichnis'], palette: ['Search', 'Suche'], path: ['Breadcrumbs', 'Brotkrumen'], pages: ['Page numbers', 'Seitenzahlen'], top: ['Back to top', 'Nach oben'],
  card: ['Card', 'Karte mit Text'], badge: ['Label, filled', 'Marke, gefüllt'], chip: ['Label, outlined', 'Marke mit Umriss'], note: ['Note', 'Hinweis'], stat: ['Key figure', 'Kennzahl'], steps: ['Steps', 'Schritte'], avatar: ['Person', 'Person'], avatars: ['Several people', 'Mehrere Personen'], list: ['List', 'Liste'], stone: ['3D stone', '3D-Edelstein'], pile: ['Stacking cards', 'Stapelnde Karten'], marquee: ['Moving band', 'Laufband'], plans: ['Prices', 'Preise'], tree: ['Folders', 'Ordner'], countdown: ['Countdown', 'Countdown'], media: ['Video or picture', 'Video oder Bild'], timeline: ['Timeline', 'Zeitleiste'], chat: ['Chat', 'Chat'], compare: ['Before and after', 'Vorher und nachher'], gallery: ['Gallery', 'Galerie'], ring: ['Progress ring', 'Fortschrittsring'], bars: ['Bar chart', 'Balkendiagramm'], sort: ['Sortable table', 'Sortierbare Tabelle'], empty: ['Nothing here yet', 'Noch nichts da'], carousel: ['Carousel', 'Karussell'], 'content:0': ['Accordion, table, quote', 'Akkordeon, Tabelle, Zitat'],
  'layers:0': ['Dialog', 'Dialog'], drawer: ['Side panel', 'Seitenpanel'], 'layers:1': ['Tooltip and message', 'Tooltip und Meldung'], banner: ['Announcement', 'Ankündigung'], loader: ['Loading', 'Laden'],
}

// complete sections, made only of the pieces below. [id, English, German, what for, wofür, html]
export const sections = [
  ['opening', 'Opening', 'Auftakt', 'One sentence, one explanation, two ways on.', 'Ein Satz, eine Erklärung, zwei Wege weiter.', `<section gem="hero">
  <h2>Bread from the wood oven</h2>
  <p>Baked every morning, delivered by bike before eight.</p>
  <div gem="row"><a gem="flow" href="/order">Order now</a><a gem="ghost" href="/bakery" icon="arrow-right">The bakery</a></div>
</section>`],
  ['offer', 'What you offer', 'Dein Angebot', 'Three cards that arrive one after another.', 'Drei Karten, die nacheinander ankommen.', `<section>
  <h2>What we bake</h2>
  <div gem="grid" motion="cascade">
    <a gem="card" href="/bread" icon="leaf"><h3>Bread</h3><p>Rye, spelt and wheat.</p></a>
    <a gem="card" href="/cake" icon="heart"><h3>Cake</h3><p>On Fridays and Saturdays.</p></a>
    <a gem="card" href="/courses" icon="user"><h3>Courses</h3><p>Bake with us, six people at most.</p></a>
  </div>
</section>`],
  ['about', 'Picture and text', 'Bild und Text', 'A story on one side, a picture on the other.', 'Eine Geschichte auf der einen, ein Bild auf der anderen Seite.', `<section>
  <div gem="split">
    <div><h2>Three generations</h2><p>The oven is from 1931. The recipes are older.</p><a href="/story" icon="arrow-right">Read the story</a></div>
    <figure gem="media" style="--ratio:4/3"><img src="view-day.svg" alt="The hills behind the bakery"></figure>
  </div>
</section>`],
  ['numbers', 'Numbers', 'Zahlen', 'What can be counted, on a dark ground.', 'Was sich zählen lässt, auf dunklem Grund.', `<section tone="yin">
  <div gem="grid" style="--min:140px">
    <div gem="stat"><b motion="count">240</b> loaves a day</div>
    <div gem="stat"><b motion="count">12</b> kinds of bread</div>
    <div gem="stat"><b motion="count">95</b> years</div>
  </div>
</section>`],
  ['process', 'How it works', 'So läuft es ab', 'Steps, and the button right after them.', 'Schritte, und direkt danach der Button.', `<section>
  <h2>How it works</h2>
  <ol gem="steps">
    <li><h3>Choose</h3><p>Before six in the evening.</p></li>
    <li><h3>We bake</h3><p>While you sleep.</p></li>
    <li><h3>It arrives</h3><p>Warm, before eight.</p></li>
  </ol>
  <a gem="button" href="/order">Order now</a>
</section>`],
  ['prices', 'Prices', 'Preise', 'Two offers, one of them recommended.', 'Zwei Angebote, eins davon empfohlen.', `<section>
  <h2>Bread every week</h2>
  <div gem="plans">
    <div><h3>Small</h3><b>€ 9 <small>a week</small></b><ul><li>One loaf</li><li>Pause any time</li></ul><button gem="ghost">Take small</button></div>
    <div aria-current="true"><h3>Family <span gem="badge">Popular</span></h3><b>€ 19 <small>a week</small></b><ul><li>Two loaves and a cake</li><li>Pause any time</li></ul><button>Take family</button></div>
  </div>
</section>`],
  ['questions', 'Questions', 'Fragen', 'Answers that open on demand, one at a time.', 'Antworten, die sich bei Bedarf öffnen, immer nur eine.', `<section>
  <h2>Questions</h2>
  <details name="bakery" open><summary>When do you deliver?</summary><p>Between six and eight, except on Sundays.</p></details>
  <details name="bakery"><summary>Can I pause?</summary><p>Yes, until noon of the day before.</p></details>
  <details name="bakery"><summary>Is there gluten-free bread?</summary><p>Not yet. Our oven is never free of flour.</p></details>
</section>`],
  ['contact', 'Contact', 'Kontakt', 'The ways to reach you, and a short form.', 'Die Wege zu dir und ein kurzes Formular.', `<section>
  <div gem="split">
    <div><h2>Write to us</h2><ul gem="list"><li icon="pin">12 Mill Lane</li><li icon="clock">Open from 6 to 13</li></ul></div>
    <form>
      <label>Email <input type="email" name="email" required></label>
      <label>Message <textarea name="message" required></textarea></label>
      <button icon="mail">Send</button>
    </form>
  </div>
</section>`],
]

export const groups = [ // [name, allowed elements (selector, '' = any), English, German, example]
  { id: 'buttons', en: 'Buttons', de: 'Buttons', items: [
    ['', '', 'A plain button is already finished: on hover or tap the opposite tone flows in behind the text. Add <code>icon</code> for a moving icon.', 'Ein normaler Button ist schon fertig: Bei Berührung fließt der Gegenton im Hintergrund herein. <code>icon</code> ergänzt ein bewegtes Icon.', `<button>Save</button>
<button icon="heart">Like</button>
<button icon="arrow-right">Continue</button>
<button icon="bell" aria-label="Notifications"></button>
<button disabled>Disabled</button>
<button aria-busy="true">Saving</button>`],
    ['flow', 'button, a', 'The signature button. Both tones at once, divided by the wave of the sign, and the text is always the opposite of what lies behind it. Use it once per page, for the one thing that matters most.', 'Der Signatur-Button. Beide Töne zugleich, geteilt durch die Welle des Zeichens, und der Text ist immer das Gegenteil von dem, was hinter ihm liegt. Einmal pro Seite, für das Wichtigste.', `<button gem="flow">Find your balance</button>
<button gem="flow" aria-pressed="true">Filled</button>`],
    ['ghost', 'button, a', 'Outline only, for the second choice.', 'Nur Umriss, für die zweite Wahl.', `<button gem="ghost">Cancel</button>`],
    ['quiet', 'button, a', 'No outline, for toolbars.', 'Ohne Umriss, für Werkzeugleisten.', `<button gem="quiet" icon="edit">Edit</button>
<button gem="quiet" icon="trash" aria-label="Delete" tip="Delete"></button>`],
    ['', '', 'A counter on a button: <code>badge="3"</code>. Empty for a plain dot. Change the attribute and it updates, <code>0</code> hides it.', 'Ein Zähler am Button: <code>badge="3"</code>. Leer ergibt nur einen Punkt. Ändert sich das Attribut, ändert er sich mit, <code>0</code> blendet ihn aus.', `<button icon="bell" badge="3" aria-label="Notifications"></button>
<button gem="ghost" icon="mail" badge="128">Inbox</button>
<button gem="quiet" icon="chat" badge="" aria-label="Chat"></button>`],
    ['group', '', 'Buttons that belong together.', 'Buttons, die zusammengehören.', `<div gem="group" role="group" aria-label="Zoom">
  <button gem="ghost" icon="minus" aria-label="Smaller"></button>
  <button gem="ghost">100 %</button>
  <button gem="ghost" icon="plus" aria-label="Larger"></button>
</div>`],
    ['button', 'a', 'Makes a link look like a button.', 'Lässt einen Link wie einen Button aussehen.', `<a gem="button" href="#buttons" icon="download">Download</a>`],
    ['theme', 'button', 'Light and dark follow the system on their own. This button lets visitors switch; switching back follows the system again.', 'Hell und Dunkel folgen von selbst dem System. Mit diesem Button schalten Besucher um; wer zurückschaltet, folgt wieder dem System.', `<button gem="theme"></button>`],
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
    ['switch', 'input[type=checkbox]', 'A checkbox as a switch.', 'Eine Checkbox als Schalter.', `<label><input type="checkbox" gem="switch" checked> Quiet mode</label>`],
    ['field', '', 'An icon inside a field, and a button if you need one.', 'Ein Icon im Feld, bei Bedarf mit Button.', `<label>Search <span gem="field" icon="search"><input type="search" name="q"></span></label>
<div gem="field" icon="mail"><input type="email" aria-label="Email" placeholder="you@example.com"><button type="button">Join</button></div>`],
    ['', '', 'A password in a <code>field</code> gets an eye to show it.', 'Ein Passwort in einem <code>field</code> bekommt ein Auge zum Anzeigen.', `<label>Password <span gem="field" icon="lock"><input type="password" name="password" autocomplete="current-password"></span></label>`],
    ['number', '', 'An amount with minus and plus. Respects <code>min</code>, <code>max</code> and <code>step</code>.', 'Eine Menge mit Minus und Plus. Beachtet <code>min</code>, <code>max</code> und <code>step</code>.', `<label>Guests <span gem="number"><input type="number" name="guests" value="2" min="1" max="8"></span></label>`],
    ['rating', 'input[type=range]', 'Stars. <code>max</code> sets how many. With <code>disabled</code> they only show a value, halves included.', 'Sterne. <code>max</code> legt die Anzahl fest. Mit <code>disabled</code> zeigen sie nur einen Wert, auch halbe.', `<label>Your rating <input type="range" gem="rating" name="rating" max="5" value="4"></label>
<label>Average <input type="range" gem="rating" max="5" step="0.1" value="3.5" disabled></label>`],
    ['tags', '', 'Several words in one field. Enter or a comma adds one. The form sends them as <code>Tea, Light</code>.', 'Mehrere Wörter in einem Feld. Enter oder Komma fügt eins hinzu. Das Formular sendet sie als <code>Tea, Light</code>.', `<label>Topics <span gem="tags"><input name="topics" value="Tea, Light" placeholder="Add a topic"></span></label>`],
    ['code', 'input', 'A one-time code. <code>maxlength</code> sets the number of cells, pasting works.', 'Ein Einmalcode. <code>maxlength</code> legt die Anzahl der Zellen fest, Einfügen klappt.', `<label>Code from the email <input gem="code" name="code" maxlength="6" inputmode="numeric" autocomplete="one-time-code"></label>`],
    ['drop', 'label', 'Drop files here, or click. The names appear below.', 'Dateien hierher ziehen oder klicken. Die Namen erscheinen darunter.', `<label gem="drop" icon="upload">Drop your pictures here <input type="file" name="files" accept="image/*" multiple></label>`],
    ['calendar', '', 'A month to pick a day from, below a date field. Respects <code>min</code> and <code>max</code>, arrow keys work.', 'Ein Monat zum Auswählen unter einem Datumsfeld. Beachtet <code>min</code> und <code>max</code>, Pfeiltasten funktionieren.', `<div gem="calendar"><label>Arrival <input type="date" name="arrival" value="2027-03-20"></label></div>`],
    ['wizard', 'form', 'A long form in steps. Each <code>fieldset</code> is one step, its <code>legend</code> the title. Back and Next are added, and a step has to be valid before the next one opens.', 'Ein langes Formular in Schritten. Jedes <code>fieldset</code> ist ein Schritt, die <code>legend</code> sein Titel. Zurück und Weiter kommen von selbst, und es geht erst weiter, wenn der Schritt stimmt.', `<form gem="wizard" onsubmit="event.preventDefault(); GEM.toast('Sent', { icon: 'check' })">
  <fieldset><legend>You</legend><label>Name <input name="name" required></label></fieldset>
  <fieldset><legend>Trip</legend><label>Where to? <input name="place" required></label></fieldset>
  <fieldset><legend>Finish</legend><label><input type="checkbox" name="news"> Keep me posted</label></fieldset>
  <button>Send</button>
</form>`],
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
    ['row', '', 'Things in a line, for example two buttons. They wrap when there is no room.', 'Dinge in einer Reihe, zum Beispiel zwei Buttons. Sie brechen um, wenn der Platz fehlt.', `<div gem="row">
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
    ['cover', '', 'The start of a page when the headline alone should speak. The sign turns behind it. Keep it to two to five words.', 'Der Anfang einer Seite, wenn nur die Überschrift sprechen soll. Dahinter steht das Zeichen. Zwei bis fünf Wörter genügen.', `<div gem="cover" style="--tall:460px"><h2>Two tones, one rhythm.</h2></div>`],
    ['hero', '', 'The start of a page: one sentence, one explanation, one button. Everything is centred.', 'Der Anfang einer Seite: ein Satz, eine Erklärung, ein Button. Alles steht in der Mitte.', `<div gem="hero" style="min-height:300px">
  <h2>One clear sentence</h2>
  <p>And one that explains it.</p>
  <button gem="flow">Begin</button>
</div>`],
  ] },
  { id: 'navigation', en: 'Navigation', de: 'Navigation', items: [
    ['world', '', 'Links as islands. Every link in the <code>nav</code> is one, and a stone walks to the one you choose before the link opens. With a heading it is a complete page head. Use it for three to eight main areas. <code>--tall</code> sets the height. To stay on the page instead, call <code>preventDefault()</code> on the event <code>arrive</code>.', 'Links als Inseln. Jeder Link im <code>nav</code> ist eine, und ein Stein läuft zur gewählten, bevor der Link öffnet. Mit Überschrift ist es ein fertiger Seitenkopf. Gut für drei bis acht Hauptbereiche. <code>--tall</code> setzt die Höhe. Soll die Seite bleiben, rufst du beim Ereignis <code>arrive</code> <code>preventDefault()</code> auf.', `<header gem="world" style="--tall:460px">
  <h2>Where to?</h2>
  <nav aria-label="Main">
    <a href="/work" icon="grid">Work</a>
    <a href="/about" icon="user">About</a>
    <a href="/shop" icon="cart">Shop</a>
    <a href="/contact" icon="mail">Contact</a>
  </nav>
</header>`],
    ['', '', 'What stands on an island is up to <code>gem</code> on its link: <code>forest</code>, <code>mountain</code>, <code>lighthouse</code>, <code>house</code>, <code>crystals</code>, <code>gate</code>, <code>grove</code>, <code>cairn</code>. It is optional: links without it get the landmarks that are still free, in this order.', 'Was auf einer Insel steht, wählst du mit <code>gem</code> am Link: <code>forest</code>, <code>mountain</code>, <code>lighthouse</code>, <code>house</code>, <code>crystals</code>, <code>gate</code>, <code>grove</code>, <code>cairn</code>. Das ist freiwillig: Links ohne Angabe bekommen der Reihe nach die Motive, die noch frei sind.', `
<nav gem="world" aria-label="Islands">
  <a gem="forest" href="/">Forest</a>
  <a gem="mountain" href="/">Mountain</a>
  <a gem="lighthouse" href="/">Lighthouse</a>
  <a gem="house" href="/">House</a>
  <a gem="crystals" href="/">Crystals</a>
  <a gem="gate" href="/">Gate</a>
  <a gem="grove" href="/">Grove</a>
  <a gem="cairn" href="/">Cairn</a>
</nav>`],
    ['bar', '', 'The top bar. On phones the links fold into a menu.', 'Die obere Leiste. Am Handy klappen die Links in ein Menü.', `<header gem="bar">
  <a href="#navigation" icon="gem">Name</a>
  <nav><a href="#navigation" aria-current="page">Work</a><a href="#navigation">About</a></nav>
  <button gem="theme"></button>
</header>`],
    ['tabs', '', 'Each section becomes a tab, titled by its <code>aria-label</code>. <code>icon</code> and <code>badge</code> on the section show up on the tab.', 'Jede Section wird ein Tab, der Titel kommt aus <code>aria-label</code>. <code>icon</code> und <code>badge</code> an der Section erscheinen auf dem Tab.', `<div gem="tabs">
  <section aria-label="Inbox" icon="mail" badge="4">Four new messages.</section>
  <section aria-label="Calendar" icon="calendar" badge="">Something is due today.</section>
  <section aria-label="Notes">Nothing new here.</section>
</div>`],
    ['menu', '[popover]', 'A dropdown. Built on the native popover.', 'Ein Aufklappmenü auf Basis des nativen Popovers.', `<button popovertarget="more" gem="ghost" icon="chevron-down">More</button>
<div popover gem="menu" id="more">
  <button icon="edit">Edit</button>
  <button icon="copy">Duplicate</button>
  <hr>
  <button icon="trash">Delete</button>
</div>`],
    ['', '', 'A language menu with flags. There are {{FLAGS}}, all named <code>flag-</code> plus country code.', 'Ein Sprachmenü mit Flaggen. Es gibt {{FLAGS}}, alle heißen <code>flag-</code> plus Länderkürzel.', `<button popovertarget="language" gem="ghost" icon="flag-gb">English</button>
<div popover gem="menu" id="language">
  <button icon="flag-gb">English</button>
  <button icon="flag-de">Deutsch</button>
  <button icon="flag-fr">Français</button>
</div>`],
    ['dock', 'nav', 'A bar at the bottom edge, like in an app. Three to five links.', 'Eine Leiste am unteren Rand, wie in einer App. Drei bis fünf Links.', `<nav gem="dock" aria-label="Main">
  <a href="#gem-dock" icon="home" aria-current="page">Home</a>
  <a href="#gem-dock" icon="chat" badge="2">Chat</a>
  <a href="#gem-dock" icon="user">Me</a>
</nav>`],
    ['side', 'nav', 'Links down the side. With links to sections it marks the one being read, like the one on this page.', 'Links an der Seite. Führen sie zu Abschnitten, ist der markiert, der gerade gelesen wird, so wie auf dieser Seite.', `<nav gem="side" aria-label="On this page">
  <a href="#layout">Layout</a>
  <a href="#navigation">Navigation</a>
  <a href="#content">Content</a>
</nav>`],
    ['palette', 'dialog', 'A search over links and actions. The search field is added for you, <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd> opens it.', 'Eine Suche über Links und Aktionen. Das Suchfeld kommt von selbst, <kbd>⌘K</kbd> oder <kbd>Strg K</kbd> öffnet sie.', `<button commandfor="go" command="show-modal" gem="ghost" icon="search">Find</button>
<dialog gem="palette" id="go">
  <a href="#forms" icon="edit">Forms <small>Fields and switches</small></a>
  <a href="#motion" icon="wind">Motion</a>
  <button icon="moon" onclick="GEM.theme('yin')">Dark mode</button>
</dialog>`],
    ['path', 'nav', 'Shows where a page lies and leads back up.', 'Zeigt, wo eine Seite liegt, und führt zurück nach oben.', `<nav gem="path" aria-label="Breadcrumb"><ol>
  <li><a href="#navigation">Home</a></li>
  <li><a href="#navigation">Projects</a></li>
  <li aria-current="page">GEM</li>
</ol></nav>`],
    ['pages', 'nav', 'Page numbers.', 'Seitenzahlen.', `<nav gem="pages" aria-label="Pages">
  <a href="#navigation">1</a>
  <a href="#navigation" aria-current="page">2</a>
  <a href="#navigation">3</a>
</nav>`],
    ['top', 'button', 'Back to the top. The circle around the arrow closes while you read. It sits in the bottom right corner of this page.', 'Zurück nach oben. Der Kreis um den Pfeil schließt sich beim Lesen. Er sitzt auf dieser Seite unten rechts.', `<button gem="top"></button>`],
  ] },
  { id: 'content', en: 'Content', de: 'Inhalt', items: [
    ['card', '', 'One thing with a title and a text. Put it on a link and the whole card is clickable.', 'Eine Sache mit Titel und Text. Auf einem Link ist die ganze Karte klickbar.', `<div gem="grid">
  <a gem="card" href="#content" icon="leaf"><h3>Grow</h3><p>The whole card is a link.</p></a>
  <div gem="card" icon="mountain"><h3>Rest</h3><p>This one just sits there.</p></div>
</div>`],
    ['badge', '', 'A solid label, for example next to a heading. For numbers on buttons use the <code>badge</code> attribute.', 'Eine gefüllte Marke, zum Beispiel neben einer Überschrift. Für Zahlen an Buttons gibt es das Attribut <code>badge</code>.', `<h3>Pro plan <span gem="badge">New</span></h3>
<span gem="badge" icon="star">Top</span>`],
    ['chip', '', 'A small outlined label.', 'Eine kleine Marke mit Umriss.', `<span gem="chip">New</span>
<span gem="chip" icon="check">Tested</span>`],
    ['note', '', 'A hint inside a text that readers should not miss.', 'Ein Hinweis im Text, den man nicht übersehen soll.', `<div gem="note" icon="info"><b>Good to know</b><p>Notes keep their icon on the left.</p></div>`],
    ['stat', '', 'One number, large.', 'Eine große Zahl.', `<div gem="grid" style="--min:120px">
  <div gem="stat"><b>7</b> attributes</div>
  <div gem="stat"><b>1</b> file</div>
</div>`],
    ['steps', 'ol', 'How something works, one step after another.', 'Wie etwas abläuft, Schritt für Schritt.', `<ol gem="steps">
  <li><h4>Load</h4><p>One script tag.</p></li>
  <li><h4>Write</h4><p>Plain HTML.</p></li>
  <li><h4>Check</h4><p>GEM.check() tells you what is off.</p></li>
</ol>`],
    ['avatar', '', 'A round picture, or initials.', 'Ein rundes Bild oder Initialen.', `<span gem="avatar">AL</span>`],
    ['avatars', '', 'Several people, overlapping.', 'Mehrere Personen, überlappend.', `<div gem="avatars"><span gem="avatar">AL</span><span gem="avatar">BK</span><span gem="avatar">CM</span></div>
<span gem="avatar" badge="">DS</span>`],
    ['list', 'ul, ol', 'Rows with an icon in front and something at the end.', 'Zeilen mit Icon vorn und etwas am Ende.', `<ul gem="list">
  <li icon="bell">Notifications <input type="checkbox" gem="switch" aria-label="Notifications" checked></li>
  <li icon="lock">Privacy <button gem="quiet" icon="chevron-right" aria-label="Open privacy"></button></li>
  <li icon="mail">Messages <span gem="badge">5</span></li>
</ul>`],
    ['stone', '', 'A decoration in real 3D, for next to a text. Drag to spin it, tap to break it, and it pulls itself together again. <code>--size</code> sets its width.', 'Ein Schmuckstück in echtem 3D, für neben einen Text. Ziehen dreht es, Antippen lässt es zerspringen, dann fügt es sich wieder zusammen. <code>--size</code> setzt die Breite.', `<div gem="stone" aria-label="A cut stone"></div>`],
    ['pile', '', 'Cards that lie down on each other while you scroll, for three to five points of one story.', 'Karten, die sich beim Scrollen übereinanderlegen, für drei bis fünf Punkte einer Geschichte.', `<div gem="pile">
  <div gem="card"><h3>First</h3><p>Keep scrolling.</p></div>
  <div gem="card" tone="yin"><h3>Second</h3><p>It slides over the first.</p></div>
  <div gem="card"><h3>Third</h3><p>And this one on top.</p></div>
</div>`],
    ['marquee', '', 'A band that passes by. It pauses when you point at it and rests after three rounds.', 'Ein Band, das vorbeizieht. Es hält an, wenn man darauf zeigt, und ruht nach drei Runden.', `<div gem="marquee"><span>Plain HTML</span><span>One script</span><span>Two tones</span><span>One rhythm</span></div>`],
    ['plans', '', 'Prices side by side. <code>aria-current="true"</code> lifts one out.', 'Preise nebeneinander. <code>aria-current="true"</code> hebt einen hervor.', `<div gem="plans">
  <div><h3>Seed</h3><b>€ 0</b><ul><li>One project</li><li>Help from others</li></ul><button gem="ghost">Start</button></div>
  <div aria-current="true"><h3>Tree <span gem="badge">Popular</span></h3><b>€ 9 <small>a month</small></b><ul><li>Ten projects</li><li>Answers in a day</li></ul><button>Choose Tree</button></div>
</div>`],
    ['tree', 'ul', 'Folders in folders, with plain <code>&lt;details&gt;</code>.', 'Ordner in Ordnern, mit normalem <code>&lt;details&gt;</code>.', `<ul gem="tree">
  <li><details open><summary icon="folder">Garden</summary><ul>
    <li><a href="#gem-tree" icon="file">Plan</a></li>
    <li><details><summary icon="folder">Photos</summary><ul><li><a href="#gem-tree" icon="image">Spring</a></li></ul></details></li>
  </ul></details></li>
  <li><a href="#gem-tree" icon="file" aria-current="page">Notes</a></li>
</ul>`],
    ['countdown', 'time', 'Days, hours, minutes and seconds until <code>datetime</code>. Fires the event <code>done</code> at zero.', 'Tage, Stunden, Minuten und Sekunden bis <code>datetime</code>. Bei null kommt das Ereignis <code>done</code>.', `<time gem="countdown" datetime="2028-01-01T00:00">New Year 2028</time>`],
    ['media', '', 'Video, embed or picture in a fixed shape. <code>--ratio</code> changes it.', 'Video, Einbettung oder Bild in festem Format. <code>--ratio</code> ändert es.', `<figure gem="media" style="--ratio:21/9"><img src="view-sea.svg" alt="The sea, very calm"></figure>`],
    ['timeline', 'ol, ul', 'What happened when. <code>aria-current="true"</code> fills the point for today.', 'Was wann geschah. <code>aria-current="true"</code> füllt den Punkt für heute.', `<ol gem="timeline">
  <li><time datetime="2025">2025</time><h4>The idea</h4><p>Two tones are enough.</p></li>
  <li aria-current="true"><time datetime="2026">2026</time><h4>The first version</h4><p>One file, plain HTML.</p></li>
</ol>`],
    ['chat', '', 'A conversation. Your own messages carry <code>gem="me"</code>.', 'Ein Gespräch. Eigene Nachrichten tragen <code>gem="me"</code>.', `<div gem="chat">
  <time>Today, 9:41</time>
  <p>Tea at four?</p>
  <p gem="me">Yes. I will bring the lemon cake.</p>
  <p>Perfect.</p>
</div>`],
    ['compare', '', 'Before and after. Two pictures or two blocks, and a line to drag.', 'Vorher und nachher. Zwei Bilder oder zwei Blöcke und eine Linie zum Ziehen.', `<div gem="compare">
  <img src="view-day.svg" alt="Mountains by day">
  <img src="view-night.svg" alt="The same mountains at night">
</div>`],
    ['gallery', '', 'Pictures that open large. Arrow keys leaf through them, the <code>alt</code> text becomes the caption.', 'Bilder, die sich groß öffnen. Mit den Pfeiltasten blättert man, der <code>alt</code>-Text wird zur Bildunterschrift.', `<div gem="gallery">
  <img src="view-day.svg" alt="Mountains by day">
  <img src="view-night.svg" alt="Mountains at night">
  <img src="view-sea.svg" alt="The sea, very calm">
</div>`],
    ['ring', '', 'Progress as a circle. Change <code>value</code> and it follows.', 'Fortschritt als Kreis. Ändert sich <code>value</code>, zieht er mit.', `<label gem="ring"><progress value="65" max="100"></progress> Storage</label>
<label gem="ring"><progress value="3" max="4"></progress> Chapters</label>`],
    ['bars', 'table', 'A chart from a plain table. The last column holds the numbers.', 'Ein Diagramm aus einer normalen Tabelle. In der letzten Spalte stehen die Zahlen.', `<table gem="bars">
  <thead><tr><th>Day</th><th>Minutes</th></tr></thead>
  <tbody><tr><td>Monday</td><td>12</td></tr><tr><td>Tuesday</td><td>20</td></tr><tr><td>Wednesday</td><td>8</td></tr></tbody>
</table>`],
    ['sort', 'table', 'A table that sorts when you click a heading. It knows numbers, words and <code>&lt;time datetime&gt;</code>.', 'Eine Tabelle, die sich per Klick auf die Überschrift sortiert. Sie erkennt Zahlen, Wörter und <code>&lt;time datetime&gt;</code>.', `<table gem="sort">
  <thead><tr><th>Tea</th><th>Minutes</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Sencha</td><td>2</td><td>€ 9.50</td></tr>
    <tr><td>Assam</td><td>4</td><td>€ 7.00</td></tr>
    <tr><td>Camomile</td><td>10</td><td>€ 12.00</td></tr>
  </tbody>
</table>`],
    ['empty', '', 'When there is nothing to show yet.', 'Wenn es noch nichts zu zeigen gibt.', `<div gem="empty" icon="folder">
  <h3>No files yet</h3>
  <p>Add the first one to get started.</p>
  <button icon="plus">Add file</button>
</div>`],
    ['carousel', '', 'More cards than fit side by side. Swipe or use the arrows, which are added for you.', 'Mehr Karten, als nebeneinander passen. Wischen oder die Pfeile nehmen, die von selbst kommen.', `<div gem="carousel" style="--min:220px">
  <div gem="card">Spring</div>
  <div gem="card">Summer</div>
  <div gem="card">Autumn</div>
  <div gem="card">Winter</div>
</div>`],
    ['', '', 'Accordion, table, quote and code are plain HTML. Give several <code>details</code> the same <code>name</code> and only one stays open.', 'Akkordeon, Tabelle, Zitat und Code sind normales HTML. Bekommen mehrere <code>details</code> denselben <code>name</code>, bleibt nur eins offen.', `<details name="faq"><summary>What is GEM?</summary><p>A framework in two tones.</p></details>
<details name="faq"><summary>Does it need a build step?</summary><p>No, one script tag.</p></details>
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
    ['banner', '', 'A line at the very top of the page, before the <code>bar</code>. Visitors can close it. With an <code>id</code> it stays closed.', 'Eine Zeile ganz oben, noch vor der <code>bar</code>. Besucher können sie schließen. Mit einer <code>id</code> bleibt sie zu.', `<div gem="banner" icon="spark"><p>Version 0.7 is here. <a href="#content">See what is new</a></p></div>`],
    ['loader', '', 'Waiting. For content that is still loading, put <code>aria-busy="true"</code> on it.', 'Warten. Inhalt, der noch lädt, bekommt <code>aria-busy="true"</code>.', `<span gem="loader">Loading</span>
<p aria-busy="true">This text is still loading.</p>`],
  ] },
]

export const motions = [
  ['rise', 'arrival', 'Comes up from below', 'Steigt von unten auf'],
  ['fade', 'arrival', 'Appears', 'Erscheint'],
  ['unfold', 'arrival', 'Opens from top to bottom', 'Öffnet sich von oben nach unten'],
  ['ink', 'arrival', 'Spreads like ink on paper', 'Breitet sich aus wie Tinte auf Papier'],
  ['words', 'arrival', 'Text arrives word by word (plain text only)', 'Text kommt Wort für Wort (nur reiner Text)'],
  ['draw', 'arrival', 'Draws the lines of an SVG inside, or of an icon', 'Zeichnet die Linien eines SVG darin oder eines Icons'],
  ['left', 'arrival', 'Comes in from the left', 'Kommt von links herein'],
  ['right', 'arrival', 'Comes in from the right', 'Kommt von rechts herein'],
  ['pop', 'arrival', 'Grows out of nothing, a little too far, then settles', 'Wächst aus dem Nichts, etwas zu weit, und setzt sich'],
  ['focus', 'arrival', 'From blurred to sharp', 'Von unscharf zu scharf'],
  ['flip', 'arrival', 'Folds down in space, hung at its upper edge', 'Klappt räumlich herunter, an der Oberkante aufgehängt'],
  ['count', 'arrival', 'The first number in the text counts up', 'Die erste Zahl im Text zählt hoch'],
  ['cascade', 'arrival', 'On a grid, row or list: its children arrive one after another', 'Auf grid, row oder Liste: die Kinder kommen nacheinander an'],
  ['parallax', 'scroll', 'Moves at a different speed than the page. <code>--far</code> sets the distance', 'Bewegt sich anders schnell als die Seite. <code>--far</code> setzt die Strecke'],
  ['drift', 'scroll', 'Slides sideways while you scroll, for large words. <code>--far</code> sets the distance', 'Gleitet beim Scrollen zur Seite, für große Wörter. <code>--far</code> setzt die Strecke'],
  ['zoom', 'scroll', 'Grows to full size as it comes up', 'Wächst beim Hochkommen auf volle Größe'],
  ['tilt', 'scroll', 'Lies flat in space and stands up as you scroll', 'Liegt flach im Raum und richtet sich beim Scrollen auf'],
  ['roll', 'scroll', 'Turns with the scroll', 'Dreht sich mit dem Scrollen'],
  ['read', 'scroll', 'Text lights up word by word as you scroll (plain text only)', 'Text wird beim Scrollen Wort für Wort hell (nur reiner Text)'],
  ['breathe', 'ambient', 'Grows and settles with the breath', 'Wird im Atemrhythmus größer und kleiner'],
  ['float', 'ambient', 'Lifts and sinks', 'Hebt und senkt sich'],
  ['turn', 'ambient', 'One slow turn', 'Eine langsame Drehung'],
  ['ripple', 'ambient', 'Sends out rings', 'Sendet Ringe aus'],
]
export const tones = [['yin', 'Dark', 'Dunkel'], ['yang', 'Light', 'Hell']]
