# GEM CSS 0.9.0

> GEM CSS is a black and white CSS framework for web pages: one script tag, plain HTML, seven attributes, moving icons, light and dark by itself. No build step, no class names.

Good for landing pages, portfolios, docs, project pages and small tools. Not for brand palettes in many colours, old browsers, or pages that must be styled without JavaScript.

- [Docs with live examples](https://designstraub.github.io/gem-css/docs.html): every element with its code
- [Source on GitHub](https://github.com/DesignStraub/gem-css): MIT

## Rules
1. Put this first in <head>, without defer or async: <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.9.0/dist/gem.js"></script>
2. Write semantic HTML. button, input, table, details, dialog, blockquote and so on are styled without any attribute.
3. Use only these seven attributes: gem, icon, badge, motion, tone, tip, and the native aria-* states. Do not invent class names or values.
4. Page skeleton: <body><header gem="bar">…</header><main><section>…</section></main><footer>…</footer></body>. Sections run full width and centre their content; do not add wrapper divs.
5. No colours of your own. Use the variables --paper, --surface, --ink, --ink-2, --line. For contrast use tone="yin" (dark) or tone="yang" (light) on a section.
6. Icons come only from the list under icon="…". Never paste SVG for them. An icon-only button needs aria-label.
7. Use motion sparingly: at most one ambient and one scroll motion per section. GEM queues arrivals and stops ambient motion after a few breaths. For a grid use motion="cascade" on the grid instead of motion on every card.
8. When done, run GEM.check() in the console. It returns [{ problem, fix, html }]. Fix until it returns [].

## Good to know
- Everything, tables and forms included, adapts to tone and to dark mode by itself.
- <dialog> and popover menus may sit anywhere in <body>; next to the button that opens them is fine.
- A form in a dialog: <form method="dialog"> closes the dialog on submit without sending anything. To send, use a normal action and method. A <button> inside a form submits; other buttons in it need type="button".
- gem="flow" is the signature: at most one per page, on the most important action. All other buttons are plain, ghost or quiet. Do not combine it with badge.
- One element carries one gem value. To combine two, nest them.
- Everything inside gem="…" that GEM adds itself (plus and minus, stars, search field, arrows, close buttons) must not be written by you.
- In your own scripts listen to the native events: number, rating, tags and drop fire input and change on the <input>.
- Dates and suggestions need nothing special: <input type="date">, <input list="…"> with <datalist>.
- Footer: plain text and links. For columns use <div gem="grid"> inside it.
- Headings go outside gem="tabs", which contains only <section aria-label="Tab title">. The aria-label is what visitors see on the tab.

## Skeleton
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Title</title>
  <script src="https://cdn.jsdelivr.net/gh/DesignStraub/gem-css@0.9.0/dist/gem.js"></script>
</head>
<body>
  <header gem="bar"><a href="/" icon="gem">Name</a><nav><a href="#work">Work</a></nav><button gem="theme"></button></header>
  <main>
    <section gem="hero"><h1 motion="words">One clear sentence</h1><p>One that explains it.</p><a gem="flow" href="#work">See the work</a></section>
    <section id="work"><h2>Work</h2><div gem="grid" motion="cascade"><a gem="card" href="/a" icon="leaf"><h3>Project</h3><p>Text</p></a></div></section>
    <section tone="yin"><h2>A dark section</h2></section>
  </main>
  <footer>© Name</footer>
</body>
</html>
```


## icon="…"
On button, a, summary, headings, p, li, card, chip, note, field, drop, or an empty <span icon="…">. Moves on hover and focus; on phones when tapped, and once when it comes into view.
arrow-right, arrow-left, arrow-up, arrow-down, chevron-right, chevron-left, chevron-down, external, refresh, menu, plus, minus, close, check, search, edit, trash, copy, download, upload, share, link, logout, filter, play, image, camera, mic, sound, heart, star, bookmark, spark, info, warning, home, user, users, mail, bell, calendar, clock, settings, eye, lock, phone, pin, file, folder, code, terminal, globe, chat, cart, cube, robot, flag, tag, gift, chart, grid, more, sun, moon, leaf, lotus, wind, drop, mountain, coffee, enso, map, book, layers, gem, send, reply, attach, undo, redo, save, login, expand, sort, list, history, cut, pause, next, previous, music, video, headphones, laptop, mobile, screen, keyboard, printer, wifi, battery, plug, chip, database, server, bug, branch, bulb, wrench, hammer, ruler, palette, brush, package, smile, like, question, briefcase, building, school, key, shield, trophy, target, trend, bag, store, card, percent, compass, rocket, car, bike, plane, train, truck, cloud, rain, snow, bolt, fire, tree, flower, food, bed, health, pulse
Flags in real colours: flag-de, flag-at, flag-ch, flag-gb, flag-us, flag-fr, flag-it, flag-es, flag-pt, flag-nl, flag-be, flag-pl, flag-ua, flag-ie, flag-dk, flag-se, flag-no, flag-fi, flag-tr, flag-jp, flag-eu
States: aria-pressed="true" or aria-expanded="true" on the button turns menu into a cross, play into pause, sun into moon, opens lock, fills heart, star and bookmark.

## badge="…"
A counter or dot on button, a, avatar, card, li, heading or a tab <section>. badge="3" shows 3, badge="" shows a dot, badge="0" hides it, above 99 it shows 99+. Set the attribute again to update it. For a word such as New use <span gem="badge">.

## motion="…"
arrival: once, when it comes into view. scroll: follows the scroll position. ambient: keeps moving for three breaths.
- rise (arrival): Comes up from below
- fade (arrival): Appears
- unfold (arrival): Opens from top to bottom
- ink (arrival): Spreads like ink on paper
- words (arrival): Text arrives word by word (plain text only)
- draw (arrival): Draws the lines of an SVG inside, or of an icon
- left (arrival): Comes in from the left
- right (arrival): Comes in from the right
- pop (arrival): Grows out of nothing, a little too far, then settles
- focus (arrival): From blurred to sharp
- flip (arrival): Folds down in space, hung at its upper edge
- count (arrival): The first number in the text counts up
- cascade (arrival): On a grid, row or list: its children arrive one after another
- parallax (scroll): Moves at a different speed than the page. `--far` sets the distance
- drift (scroll): Slides sideways while you scroll, for large words. `--far` sets the distance
- zoom (scroll): Grows to full size as it comes up
- tilt (scroll): Lies flat in space and stands up as you scroll
- roll (scroll): Turns with the scroll
- read (scroll): Text lights up word by word as you scroll (plain text only)
- breathe (ambient): Grows and settles with the breath
- float (ambient): Lifts and sinks
- turn (ambient): One slow turn
- ripple (ambient): Sends out rings
- none: on <html>, stops everything

## tone="…"
- yin: dark. yang: light. On <html> or any element. Without it the page follows the system, so do not set tone on <html>.

## tip="…"
A tooltip with this text. It does not replace aria-label.

## Complete sections
Made only of the pieces below. Start from these, change the content, leave out what you do not need. Put them into <main> one after another.
### Opening
One sentence, one explanation, two ways on.
```html
<section gem="hero">
  <h2>Bread from the wood oven</h2>
  <p>Baked every morning, delivered by bike before eight.</p>
  <div gem="row"><a gem="flow" href="/order">Order now</a><a gem="ghost" href="/bakery" icon="arrow-right">The bakery</a></div>
</section>
```

### What you offer
Three cards that arrive one after another.
```html
<section>
  <h2>What we bake</h2>
  <div gem="grid" motion="cascade">
    <a gem="card" href="/bread" icon="leaf"><h3>Bread</h3><p>Rye, spelt and wheat.</p></a>
    <a gem="card" href="/cake" icon="heart"><h3>Cake</h3><p>On Fridays and Saturdays.</p></a>
    <a gem="card" href="/courses" icon="user"><h3>Courses</h3><p>Bake with us, six people at most.</p></a>
  </div>
</section>
```

### Picture and text
A story on one side, a picture on the other.
```html
<section>
  <div gem="split">
    <div><h2>Three generations</h2><p>The oven is from 1931. The recipes are older.</p><a href="/story" icon="arrow-right">Read the story</a></div>
    <figure gem="media" style="--ratio:4/3"><img src="view-day.svg" alt="The hills behind the bakery"></figure>
  </div>
</section>
```

### Numbers
What can be counted, on a dark ground.
```html
<section tone="yin">
  <div gem="grid" style="--min:140px">
    <div gem="stat"><b motion="count">240</b> loaves a day</div>
    <div gem="stat"><b motion="count">12</b> kinds of bread</div>
    <div gem="stat"><b motion="count">95</b> years</div>
  </div>
</section>
```

### How it works
Steps, and the button right after them.
```html
<section>
  <h2>How it works</h2>
  <ol gem="steps">
    <li><h3>Choose</h3><p>Before six in the evening.</p></li>
    <li><h3>We bake</h3><p>While you sleep.</p></li>
    <li><h3>It arrives</h3><p>Warm, before eight.</p></li>
  </ol>
  <a gem="button" href="/order">Order now</a>
</section>
```

### Prices
Two offers, one of them recommended.
```html
<section>
  <h2>Bread every week</h2>
  <div gem="plans">
    <div><h3>Small</h3><b>€ 9 <small>a week</small></b><ul><li>One loaf</li><li>Pause any time</li></ul><button gem="ghost">Take small</button></div>
    <div aria-current="true"><h3>Family <span gem="badge">Popular</span></h3><b>€ 19 <small>a week</small></b><ul><li>Two loaves and a cake</li><li>Pause any time</li></ul><button>Take family</button></div>
  </div>
</section>
```

### Questions
Answers that open on demand, one at a time.
```html
<section>
  <h2>Questions</h2>
  <details name="bakery" open><summary>When do you deliver?</summary><p>Between six and eight, except on Sundays.</p></details>
  <details name="bakery"><summary>Can I pause?</summary><p>Yes, until noon of the day before.</p></details>
  <details name="bakery"><summary>Is there gluten-free bread?</summary><p>Not yet. Our oven is never free of flour.</p></details>
</section>
```

### Contact
The ways to reach you, and a short form.
```html
<section>
  <div gem="split">
    <div><h2>Write to us</h2><ul gem="list"><li icon="pin">12 Mill Lane</li><li icon="clock">Open from 6 to 13</li></ul></div>
    <form>
      <label>Email <input type="email" name="email" required></label>
      <label>Message <textarea name="message" required></textarea></label>
      <button icon="mail">Send</button>
    </form>
  </div>
</section>
```

## gem="…"
### Buttons
Button: A plain button is already finished: on hover or tap the opposite tone flows in behind the text. Add `icon` for a moving icon.
```html
<button>Save</button>
<button icon="heart">Like</button>
<button icon="arrow-right">Continue</button>
<button icon="bell" aria-label="Notifications"></button>
<button disabled>Disabled</button>
<button aria-busy="true">Saving</button>
```

Main button, gem="flow" (only on button, a): The signature button. Both tones at once, divided by a wave, and the text is always the opposite of what lies behind it. Use it once per page, for the one thing that matters most.
```html
<button gem="flow">Find your balance</button>
<button gem="flow" aria-pressed="true">Filled</button>
```

Second button, gem="ghost" (only on button, a): Outline only, for the second choice.
```html
<button gem="ghost">Cancel</button>
```

Quiet button, gem="quiet" (only on button, a): No outline, for toolbars.
```html
<button gem="quiet" icon="edit">Edit</button>
<button gem="quiet" icon="trash" aria-label="Delete" tip="Delete"></button>
```

Counter: A counter on a button: `badge="3"`. Empty for a plain dot. Change the attribute and it updates, `0` hides it.
```html
<button icon="bell" badge="3" aria-label="Notifications"></button>
<button gem="ghost" icon="mail" badge="128">Inbox</button>
<button gem="quiet" icon="chat" badge="" aria-label="Chat"></button>
```

Button group, gem="group": Buttons that belong together.
```html
<div gem="group" role="group" aria-label="Zoom">
  <button gem="ghost" icon="minus" aria-label="Smaller"></button>
  <button gem="ghost">100 %</button>
  <button gem="ghost" icon="plus" aria-label="Larger"></button>
</div>
```

Link as button, gem="button" (only on a): Makes a link look like a button.
```html
<a gem="button" href="#buttons" icon="download">Download</a>
```

Light and dark switch, gem="theme" (only on button): Light and dark follow the system on their own. This button lets visitors switch; switching back follows the system again.
```html
<button gem="theme"></button>
```

### Forms
Form: Wrap each field in a label. Nothing else is needed.
```html
<form>
  <label>Name <input name="name" placeholder="Ada"></label>
  <label>Email <input type="email" name="email" required> <small>Only for the reply.</small></label>
  <label>Topic <select name="topic"><option>Question</option><option>Idea</option></select></label>
  <label>Message <textarea name="message"></textarea></label>
  <label><input type="checkbox" checked> Send me a copy</label>
  <button type="button" icon="mail">Send</button>
</form>
```

Switch, gem="switch" (only on input[type=checkbox]): A checkbox as a switch.
```html
<label><input type="checkbox" gem="switch" checked> Quiet mode</label>
```

Field with icon, gem="field": An icon inside a field, and a button if you need one.
```html
<label>Search <span gem="field" icon="search"><input type="search" name="q"></span></label>
<div gem="field" icon="mail"><input type="email" aria-label="Email" placeholder="you@example.com"><button type="button">Join</button></div>
```

Password: A password in a `field` gets an eye to show it.
```html
<label>Password <span gem="field" icon="lock"><input type="password" name="password" autocomplete="current-password"></span></label>
```

Amount, gem="number": An amount with minus and plus. Respects `min`, `max` and `step`.
```html
<label>Guests <span gem="number"><input type="number" name="guests" value="2" min="1" max="8"></span></label>
```

Stars, gem="rating" (only on input[type=range]): Stars. `max` sets how many. With `disabled` they only show a value, halves included.
```html
<label>Your rating <input type="range" gem="rating" name="rating" max="5" value="4"></label>
<label>Average <input type="range" gem="rating" max="5" step="0.1" value="3.5" disabled></label>
```

Tags, gem="tags": Several words in one field. Enter or a comma adds one. The form sends them as `Tea, Light`.
```html
<label>Topics <span gem="tags"><input name="topics" value="Tea, Light" placeholder="Add a topic"></span></label>
```

One-time code, gem="code" (only on input): A one-time code. `maxlength` sets the number of cells, pasting works.
```html
<label>Code from the email <input gem="code" name="code" maxlength="6" inputmode="numeric" autocomplete="one-time-code"></label>
```

File upload, gem="drop" (only on label): Drop files here, or click. The names appear below.
```html
<label gem="drop" icon="upload">Drop your pictures here <input type="file" name="files" accept="image/*" multiple></label>
```

Calendar, gem="calendar": A month to pick a day from, below a date field. Respects `min` and `max`, arrow keys work.
```html
<div gem="calendar"><label>Arrival <input type="date" name="arrival" value="2027-03-20"></label></div>
```

Form in steps, gem="wizard" (only on form): A long form in steps. Each `fieldset` is one step, its `legend` the title. Back and Next are added, and a step has to be valid before the next one opens.
```html
<form gem="wizard" onsubmit="event.preventDefault(); GEM.toast('Sent', { icon: 'check' })">
  <fieldset><legend>You</legend><label>Name <input name="name" required></label></fieldset>
  <fieldset><legend>Trip</legend><label>Where to? <input name="place" required></label></fieldset>
  <fieldset><legend>Finish</legend><label><input type="checkbox" name="news"> Keep me posted</label></fieldset>
  <button>Send</button>
</form>
```

Choice, gem="choice" (only on fieldset): A few options side by side.
```html
<fieldset gem="choice">
  <legend>View</legend>
  <label><input type="radio" name="view" checked> Day</label>
  <label><input type="radio" name="view"> Week</label>
  <label><input type="radio" name="view"> Month</label>
</fieldset>
```

Range, progress, file: A value to drag, how far something has come, and a plain file field.
```html
<label>Volume <input type="range" value="40"></label>
<label>Upload <progress value="65" max="100"></progress></label>
<label>File <input type="file"></label>
```

### Layout
Columns, gem="grid": Equal columns that wrap on their own. `--min` sets the smallest width.
```html
<div gem="grid" style="--min:180px">
  <div gem="card">One</div>
  <div gem="card">Two</div>
  <div gem="card">Three</div>
</div>
```

Row, gem="row": Things in a line, for example two buttons. They wrap when there is no room.
```html
<div gem="row">
  <button>Yes</button>
  <button gem="ghost">No</button>
</div>
```

Stack, gem="stack": Things below each other, evenly spaced.
```html
<div gem="stack">
  <div gem="card">First</div>
  <div gem="card">Second</div>
</div>
```

Two halves, gem="split": Two halves, stacked on phones.
```html
<div gem="split">
  <div><h3>Left</h3><p>Text on one side.</p></div>
  <div gem="card">Picture on the other.</div>
</div>
```

Opening, headline only, gem="cover": The start of a page when the headline alone should speak. A cut gem sways behind it. Keep it to two to five words.
```html
<div gem="cover" style="--tall:460px"><h2>Two tones, one rhythm.</h2></div>
```

Opening with text, gem="hero": The start of a page: one sentence, one explanation, one button. Everything is centred.
```html
<div gem="hero" style="min-height:300px">
  <h2>One clear sentence</h2>
  <p>And one that explains it.</p>
  <button gem="flow">Begin</button>
</div>
```

### Navigation
Top bar, gem="bar": The top bar. On phones the links fold into a menu.
```html
<header gem="bar">
  <a href="#navigation" icon="gem">Name</a>
  <nav><a href="#navigation" aria-current="page">Work</a><a href="#navigation">About</a></nav>
  <button gem="theme"></button>
</header>
```

Tabs, gem="tabs": Each section becomes a tab, titled by its `aria-label`. `icon` and `badge` on the section show up on the tab.
```html
<div gem="tabs">
  <section aria-label="Inbox" icon="mail" badge="4">Four new messages.</section>
  <section aria-label="Calendar" icon="calendar" badge="">Something is due today.</section>
  <section aria-label="Notes">Nothing new here.</section>
</div>
```

Dropdown menu, gem="menu" (only on [popover]): A dropdown. Built on the native popover.
```html
<button popovertarget="more" gem="ghost" icon="chevron-down">More</button>
<div popover gem="menu" id="more">
  <button icon="edit">Edit</button>
  <button icon="copy">Duplicate</button>
  <hr>
  <button icon="trash">Delete</button>
</div>
```

Language menu: A language menu with flags. There are 21, all named `flag-` plus country code.
```html
<button popovertarget="language" gem="ghost" icon="flag-gb">English</button>
<div popover gem="menu" id="language">
  <button icon="flag-gb">English</button>
  <button icon="flag-de">Deutsch</button>
  <button icon="flag-fr">Français</button>
</div>
```

Bottom bar, gem="dock" (only on nav): A bar at the bottom edge, like in an app. Three to five links.
```html
<nav gem="dock" aria-label="Main">
  <a href="#gem-dock" icon="home" aria-current="page">Home</a>
  <a href="#gem-dock" icon="chat" badge="2">Chat</a>
  <a href="#gem-dock" icon="user">Me</a>
</nav>
```

Table of contents, gem="side" (only on nav): Links down the side. With links to sections it marks the one being read, like the one on this page.
```html
<nav gem="side" aria-label="On this page">
  <a href="#layout">Layout</a>
  <a href="#navigation">Navigation</a>
  <a href="#content">Content</a>
</nav>
```

Search, gem="palette" (only on dialog): A search over links and actions. The search field is added for you, <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd> opens it.
```html
<button commandfor="go" command="show-modal" gem="ghost" icon="search">Find</button>
<dialog gem="palette" id="go">
  <a href="#forms" icon="edit">Forms <small>Fields and switches</small></a>
  <a href="#motion" icon="wind">Motion</a>
  <button icon="moon" onclick="GEM.theme('yin')">Dark mode</button>
</dialog>
```

Breadcrumbs, gem="path" (only on nav): Shows where a page lies and leads back up.
```html
<nav gem="path" aria-label="Breadcrumb"><ol>
  <li><a href="#navigation">Home</a></li>
  <li><a href="#navigation">Projects</a></li>
  <li aria-current="page">GEM</li>
</ol></nav>
```

Page numbers, gem="pages" (only on nav): For lists that go on over several pages. `aria-current="page"` marks the open one.
```html
<nav gem="pages" aria-label="Pages">
  <a href="#navigation">1</a>
  <a href="#navigation" aria-current="page">2</a>
  <a href="#navigation">3</a>
</nav>
```

Back to top, gem="top" (only on button): Back to the top. The circle around the arrow closes while you read. It sits in the bottom right corner of this page.
```html
<button gem="top"></button>
```

### Content
Card, gem="card": One thing with a title and a text. Put it on a link and the whole card is clickable.
```html
<div gem="grid">
  <a gem="card" href="#content" icon="leaf"><h3>Grow</h3><p>The whole card is a link.</p></a>
  <div gem="card" icon="mountain"><h3>Rest</h3><p>This one just sits there.</p></div>
</div>
```

Label, filled, gem="badge": A solid label, for example next to a heading. For numbers on buttons use the `badge` attribute.
```html
<h3>Pro plan <span gem="badge">New</span> <span gem="badge" icon="star">Top</span></h3>
```

Label, outlined, gem="chip": The quieter label, for example for a state.
```html
<span gem="chip">New</span>
<span gem="chip" icon="check">Tested</span>
```

Note, gem="note": A hint inside a text that readers should not miss.
```html
<div gem="note" icon="info"><b>Good to know</b><p>Notes keep their icon on the left.</p></div>
```

Key figure, gem="stat": One number, large.
```html
<div gem="grid" style="--min:120px">
  <div gem="stat"><b>7</b> attributes</div>
  <div gem="stat"><b>1</b> file</div>
</div>
```

Steps, gem="steps" (only on ol): How something works, one step after another.
```html
<ol gem="steps">
  <li><h4>Load</h4><p>One script tag.</p></li>
  <li><h4>Write</h4><p>Plain HTML.</p></li>
  <li><h4>Check</h4><p>GEM.check() tells you what is off.</p></li>
</ol>
```

Person, gem="avatar": A round picture, or initials.
```html
<span gem="avatar">AL</span>
```

Several people, gem="avatars": Several people, overlapping.
```html
<div gem="avatars"><span gem="avatar">AL</span><span gem="avatar">BK</span><span gem="avatar">CM</span></div>
<span gem="avatar" badge="">DS</span>
```

List, gem="list" (only on ul, ol): Rows with an icon in front and something at the end.
```html
<ul gem="list">
  <li icon="bell">Notifications <input type="checkbox" gem="switch" aria-label="Notifications" checked></li>
  <li icon="lock">Privacy <button gem="quiet" icon="chevron-right" aria-label="Open privacy"></button></li>
  <li icon="mail" badge="5">Messages</li>
</ul>
```

3D stone, gem="stone": A decoration in real 3D, for next to a text. Drag to spin it, tap to break it, and it pulls itself together again. `--size` sets its width.
```html
<div gem="stone" aria-label="A cut stone"></div>
```

Stacking cards, gem="pile": Cards that lie down on each other while you scroll, for three to five points of one story.
```html
<div gem="pile">
  <div gem="card"><h3>First</h3><p>Keep scrolling.</p></div>
  <div gem="card" tone="yin"><h3>Second</h3><p>It slides over the first.</p></div>
  <div gem="card"><h3>Third</h3><p>And this one on top.</p></div>
</div>
```

Moving band, gem="marquee": A band that passes by. It pauses when you point at it and rests after three rounds.
```html
<div gem="marquee"><span>Plain HTML</span><span>One script</span><span>Two tones</span><span>One rhythm</span></div>
```

Prices, gem="plans": Prices side by side. `aria-current="true"` lifts one out.
```html
<div gem="plans">
  <div><h3>Seed</h3><b>€ 0</b><ul><li>One project</li><li>Help from others</li></ul><button gem="ghost">Start</button></div>
  <div aria-current="true"><h3>Tree <span gem="badge">Popular</span></h3><b>€ 9 <small>a month</small></b><ul><li>Ten projects</li><li>Answers in a day</li></ul><button>Choose Tree</button></div>
</div>
```

Folders, gem="tree" (only on ul): Folders in folders, with plain `<details>`.
```html
<ul gem="tree">
  <li><details open><summary icon="folder">Garden</summary><ul>
    <li><a href="#gem-tree" icon="file">Plan</a></li>
    <li><details><summary icon="folder">Photos</summary><ul><li><a href="#gem-tree" icon="image">Spring</a></li></ul></details></li>
  </ul></details></li>
  <li><a href="#gem-tree" icon="file" aria-current="page">Notes</a></li>
</ul>
```

Countdown, gem="countdown" (only on time): Days, hours, minutes and seconds until `datetime`. Fires the event `done` at zero.
```html
<time gem="countdown" datetime="2028-01-01T00:00">New Year 2028</time>
```

Video or picture, gem="media": Video, embed or picture in a fixed shape. `--ratio` changes it.
```html
<figure gem="media" style="--ratio:21/9"><img src="view-sea.svg" alt="The sea, very calm"></figure>
```

Timeline, gem="timeline" (only on ol, ul): What happened when. `aria-current="true"` fills the point for today.
```html
<ol gem="timeline">
  <li><time datetime="2025">2025</time><h4>The idea</h4><p>Two tones are enough.</p></li>
  <li aria-current="true"><time datetime="2026">2026</time><h4>The first version</h4><p>One file, plain HTML.</p></li>
</ol>
```

Chat, gem="chat": A conversation. Your own messages carry `gem="me"`.
```html
<div gem="chat">
  <time>Today, 9:41</time>
  <p>Tea at four?</p>
  <p gem="me">Yes. I will bring the lemon cake.</p>
  <p>Perfect.</p>
</div>
```

Before and after, gem="compare": Before and after. Two pictures or two blocks, and a line to drag.
```html
<div gem="compare">
  <img src="view-day.svg" alt="Mountains by day">
  <img src="view-night.svg" alt="The same mountains at night">
</div>
```

Gallery, gem="gallery": Pictures that open large. Arrow keys leaf through them, the `alt` text becomes the caption.
```html
<div gem="gallery">
  <img src="view-day.svg" alt="Mountains by day">
  <img src="view-night.svg" alt="Mountains at night">
  <img src="view-sea.svg" alt="The sea, very calm">
</div>
```

Progress ring, gem="ring": Progress as a circle. Change `value` and it follows.
```html
<label gem="ring"><progress value="65" max="100"></progress> Storage</label>
<label gem="ring"><progress value="3" max="4"></progress> Chapters</label>
```

Bar chart, gem="bars" (only on table): A chart from a plain table. The last column holds the numbers.
```html
<table gem="bars">
  <thead><tr><th>Day</th><th>Minutes</th></tr></thead>
  <tbody><tr><td>Monday</td><td>12</td></tr><tr><td>Tuesday</td><td>20</td></tr><tr><td>Wednesday</td><td>8</td></tr></tbody>
</table>
```

Sortable table, gem="sort" (only on table): A table that sorts when you click a heading. It knows numbers, words and `<time datetime>`.
```html
<table gem="sort">
  <thead><tr><th>Tea</th><th>Minutes</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Sencha</td><td>2</td><td>€ 9.50</td></tr>
    <tr><td>Assam</td><td>4</td><td>€ 7.00</td></tr>
    <tr><td>Camomile</td><td>10</td><td>€ 12.00</td></tr>
  </tbody>
</table>
```

Nothing here yet, gem="empty": When there is nothing to show yet.
```html
<div gem="empty" icon="folder">
  <h3>No files yet</h3>
  <p>Add the first one to get started.</p>
  <button icon="plus">Add file</button>
</div>
```

Carousel, gem="carousel": More cards than fit side by side. Swipe or use the arrows, which are added for you.
```html
<div gem="carousel" style="--min:220px">
  <div gem="card">Spring</div>
  <div gem="card">Summer</div>
  <div gem="card">Autumn</div>
  <div gem="card">Winter</div>
</div>
```

Accordion, table, quote: Accordion, table, quote and code are plain HTML. Give several `details` the same `name` and only one stays open.
```html
<details name="faq"><summary>What is GEM?</summary><p>A framework in two tones.</p></details>
<details name="faq"><summary>Does it need a build step?</summary><p>No, one script tag.</p></details>
<table>
  <thead><tr><th>Phase</th><th>Share of a breath</th></tr></thead>
  <tbody><tr><td>In</td><td>40 %</td></tr><tr><td>Out</td><td>60 %</td></tr></tbody>
</table>
<blockquote>Less, but on purpose.</blockquote>
```

### Layers and feedback
Dialog: A dialog is a native `<dialog>`, opened by a button without any script.
```html
<button commandfor="hello" command="show-modal">Open dialog</button>
<dialog id="hello" aria-labelledby="hello-title">
  <h3 id="hello-title">Hello</h3>
  <p>Esc, the button or a click outside closes me.</p>
  <button commandfor="hello" command="close">Close</button>
</dialog>
```

Side panel, gem="drawer" (only on dialog): The same dialog, sliding in from the side.
```html
<button commandfor="side" command="show-modal" gem="ghost">Open drawer</button>
<dialog gem="drawer" id="side" aria-label="Side panel">
  <h3>Side panel</h3>
  <button commandfor="side" command="close" gem="ghost">Close</button>
</dialog>
```

Tooltip and message: Tooltip with `tip`, short message with `GEM.toast()`.
```html
<button gem="ghost" tip="I am a tooltip">Point at me</button>
<button onclick="GEM.toast('Saved', { icon: 'check' })">Show toast</button>
```

Announcement, gem="banner": A line at the very top of the page, before the `bar`. Visitors can close it. With an `id` it stays closed.
```html
<div gem="banner" icon="spark"><p>A new version is here. <a href="#content">See what has changed</a></p></div>
```

Loading, gem="loader": Waiting. For content that is still loading, put `aria-busy="true"` on it.
```html
<span gem="loader">Loading</span>
<p aria-busy="true">This text is still loading.</p>
```

## Adjust
:root { --breath: 8s; --r: 14px; --width: 1120px; --font: …; --ink: …; --paper: … }
--r-lg, --r-sm and --r-xs follow --r; pills such as buttons stay round. All durations are fractions of --breath. GEM sits in @layer gem, so any normal CSS rule of yours wins.

## JavaScript
GEM.toast(text, { icon, time }), GEM.theme('yin' | 'yang' | 'auto'), GEM.still(true | false), GEM.check(), GEM.icons, GEM.svg(name)
