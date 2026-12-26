// The one source for the checker in gem.js, docs/docs.html and llms.txt.
// [name, allowed elements (selector, '' = any), English, German, example]
// what can stand on an island of gem="world"; drawn in MARKS in world.js
export const islands = ['forest', 'mountain', 'lighthouse', 'house', 'crystals', 'gate', 'grove', 'cairn']

export const groups = [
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
    ['cover', '', 'The large opening with the sign. The headline is always the opposite of what lies behind it. Keep it to two to five words.', 'Der große Auftakt mit dem Zeichen. Die Überschrift ist immer das Gegenteil von dem, was hinter ihr liegt. Zwei bis fünf Wörter genügen.', `<div gem="cover" style="--tall:460px"><h2>Two tones, one rhythm.</h2></div>`],
    ['hero', '', 'The centred opening of a page.', 'Der zentrierte Anfang einer Seite.', `<div gem="hero" style="min-height:300px">
  <h2>One clear sentence</h2>
  <p>And one that explains it.</p>
  <button gem="flow">Begin</button>
</div>`],
  ] },
  { id: 'navigation', en: 'Navigation', de: 'Navigation', items: [
    ['world', '', 'A small world as navigation, and a complete head for a page. Every link in the <code>nav</code> becomes an island, the stone hops across, then the page closes and opens like a gate. Click an island or use the arrow keys. A heading and a paragraph on top are optional. Three to ten links; <code>aria-current</code> sets where the walk begins, <code>--tall</code> the height.', 'Eine kleine Welt als Navigation und ein fertiger Seitenkopf. Jeder Link im <code>nav</code> wird eine Insel, der Stein hüpft hinüber, dann schließt und öffnet sich die Seite wie ein Tor. Klick eine Insel an oder nimm die Pfeiltasten. Überschrift und Absatz darüber sind freiwillig. Drei bis zehn Links; <code>aria-current</code> setzt den Startpunkt, <code>--tall</code> die Höhe.', `<header gem="world" style="--tall:640px">
  <h2>Where to?</h2>
  <p>Pick an island.</p>
  <nav aria-label="World">
    <a href="#buttons" icon="play">Buttons</a>
    <a href="#forms" icon="edit">Forms</a>
    <a href="#content" icon="book">Content</a>
    <a href="#motion" icon="wind">Motion</a>
    <a href="#icons" icon="star">Icons</a>
  </nav>
</header>`],
    ['', '', 'Choose what stands on an island with <code>gem</code> on its link: <code>forest</code>, <code>mountain</code>, <code>lighthouse</code>, <code>house</code>, <code>crystals</code>, <code>gate</code>, <code>grove</code>, <code>cairn</code>. It is optional: links without it get the landmarks that are still free, in this order.', 'Was auf einer Insel steht, wählst du mit <code>gem</code> am Link: <code>forest</code>, <code>mountain</code>, <code>lighthouse</code>, <code>house</code>, <code>crystals</code>, <code>gate</code>, <code>grove</code>, <code>cairn</code>. Das ist freiwillig: Links ohne Angabe bekommen der Reihe nach die Motive, die noch frei sind.', `
<nav gem="world" aria-label="Islands">
  <a gem="forest" href="#gem-world">Forest</a>
  <a gem="mountain" href="#gem-world">Mountain</a>
  <a gem="lighthouse" href="#gem-world">Lighthouse</a>
  <a gem="house" href="#gem-world">House</a>
  <a gem="crystals" href="#gem-world">Crystals</a>
  <a gem="gate" href="#gem-world">Gate</a>
  <a gem="grove" href="#gem-world">Grove</a>
  <a gem="cairn" href="#gem-world">Cairn</a>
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
    ['badge', '', 'A solid label, for example next to a heading. For numbers on buttons use the <code>badge</code> attribute.', 'Eine gefüllte Marke, zum Beispiel neben einer Überschrift. Für Zahlen an Buttons gibt es das Attribut <code>badge</code>.', `<h3>Pro plan <span gem="badge">New</span></h3>
<span gem="badge" icon="star">Top</span>`],
    ['chip', '', 'A small outlined label.', 'Eine kleine Marke mit Umriss.', `<span gem="chip">New</span>
<span gem="chip" icon="check">Tested</span>`],
    ['note', '', 'Something worth noticing.', 'Etwas, das auffallen soll.', `<div gem="note" icon="info"><b>Good to know</b><p>Notes keep their icon on the left.</p></div>`],
    ['stat', '', 'One number, large.', 'Eine große Zahl.', `<div gem="grid" style="--min:120px">
  <div gem="stat"><b>7</b> attributes</div>
  <div gem="stat"><b>1</b> file</div>
</div>`],
    ['steps', 'ol', 'A path in order, alternating between the two tones.', 'Ein Weg der Reihe nach, im Wechsel der zwei Töne.', `<ol gem="steps">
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
    ['stone', '', 'A cut stone in real 3D. Drag to spin it, tap to break it, and it pulls itself together again. It also turns with the scroll. <code>--size</code> sets its width.', 'Ein geschliffener Stein in echtem 3D. Ziehen dreht ihn, Antippen lässt ihn zerspringen, dann fügt er sich wieder zusammen. Auch beim Scrollen dreht er sich. <code>--size</code> setzt die Breite.', `<div gem="stone" aria-label="A cut stone"></div>`],
    ['pile', '', 'Cards that stack up on each other while you scroll.', 'Karten, die sich beim Scrollen übereinanderlegen.', `<div gem="pile">
  <div gem="card"><h3>First</h3><p>Keep scrolling.</p></div>
  <div gem="card" tone="yin"><h3>Second</h3><p>It slides over the first.</p></div>
  <div gem="card"><h3>Third</h3><p>And this one on top.</p></div>
</div>`],
    ['journey', '', 'Scrolling down moves sideways, from card to card. <code>--tall</code> sets the height.', 'Nach unten scrollen bewegt zur Seite, von Karte zu Karte. <code>--tall</code> setzt die Höhe.', `<div gem="journey" style="--tall:320px">
  <div gem="card" icon="sun"><h3>Morning</h3><p>Tea and light.</p></div>
  <div gem="card" icon="mountain"><h3>Noon</h3><p>Up the hill.</p></div>
  <div gem="card" icon="leaf"><h3>Afternoon</h3><p>Shade and rest.</p></div>
  <div gem="card" icon="moon"><h3>Night</h3><p>Everything is quiet.</p></div>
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
    ['me', '', 'Your own message inside <code>chat</code>.', 'Die eigene Nachricht in <code>chat</code>.', `<div gem="chat"><p gem="me">See you there.</p></div>`],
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
    ['carousel', '', 'Slides that snap. The arrows are added for you.', 'Karten, die einrasten. Die Pfeile kommen von selbst.', `<div gem="carousel" style="--min:220px">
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
    ['banner', '', 'A line at the very top of the page, before the <code>bar</code>. Visitors can close it. With an <code>id</code> it stays closed.', 'Eine Zeile ganz oben, noch vor der <code>bar</code>. Besucher können sie schließen. Mit einer <code>id</code> bleibt sie zu.', `<div gem="banner" icon="spark"><p>Version 0.6 is here. <a href="#content">See what is new</a></p></div>`],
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
