/*! GEM CSS 0.6.0 | MIT | https://github.com/DesignStraub/gem-css */
(() => {
if (window.GEM) return
const CSS_TEXT = "@property --ink-spread{syntax: \"<percentage>\";inherits: false;initial-value: 160%}@property --ring{syntax: \"<number>\";inherits: true;initial-value: 0}@layer gem{:root{color-scheme: light dark;--paper: light-dark(#fff, #000);--surface: light-dark(#f5f5f7, #161617);--surface-2: light-dark(#e8e8ed, #232325);--ink: light-dark(#1d1d1f, #f5f5f7);--ink-2: light-dark(#515154, #a1a1a6);--ink-3: light-dark(#6e6e73, #8e8e93);--line: light-dark(rgb(0 0 0/.1), rgb(255 255 255/.14));--line-2: light-dark(rgb(0 0 0/.45), rgb(255 255 255/.45));--pure: light-dark(#000, #fff);--pure-2: light-dark(#fff, #000);--shade: 0 20px 60px light-dark(rgb(0 0 0/.12), rgb(0 0 0/.6));--breath: 8s;--moment: calc(var(--breath) / 13);--blink: calc(var(--breath) / 36);--ease: cubic-bezier(.3, .7, .2, 1);--calm: cubic-bezier(.45, 0, .35, 1);--curve: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0H160C162 26 156 40 150 50S138 74 140 100H0z'/%3E%3C/svg%3E\");--r: 14px;--r-lg: 22px;--space: 20px;--gutter: clamp(16px, 4vw, 32px);--width: 1120px;--measure: 66ch;--font: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", Inter, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace}[tone=yin]{color-scheme: dark}[tone=yang]{color-scheme: light}[tone]:not(html){background: var(--paper);color: var(--ink)}*, ::before, ::after{box-sizing: border-box}html{scroll-behavior: smooth;scroll-padding-top: 90px;-webkit-text-size-adjust: 100%;background: var(--paper)}body{margin: 0;min-height: 100vh;font: 17px/1.6 var(--font);color: var(--ink);background: var(--paper);-webkit-font-smoothing: antialiased;overflow-x: clip}h1, h2, h3, h4{margin: 0 0 .5em;font-weight: 640;line-height: 1.12;letter-spacing: -.022em;text-wrap: balance;overflow-wrap: break-word}h1{font-size: clamp(36px, 6vw, 72px);line-height: 1.04;letter-spacing: -.032em}h2{font-size: clamp(27px, 3.6vw, 44px)}h3{font-size: 21px;letter-spacing: -.012em}h4{font-size: 17px}p, ul, ol, dl, blockquote, figure, pre, table{margin: 0 0 1.1em}p, li, blockquote{max-width: var(--measure);text-wrap: pretty}ul, ol{padding-left: 1.2em}li{margin-bottom: .35em}li::marker{color: var(--ink-3)}:is(p, ul, ol, dl, blockquote, figure, pre, table, h1, h2, h3, h4):last-child{margin-bottom: 0}small{font-size: 14px;color: var(--ink-2)}img, video, svg{max-width: 100%;height: auto}img, video{display: block;border-radius: var(--r)}figcaption{margin-top: 10px;font-size: 14px;color: var(--ink-2)}::selection{background: var(--ink);color: var(--paper)}:focus-visible{outline: 2px solid var(--ink);outline-offset: 3px}[hidden]{display: none !important}a{color: inherit;text-decoration: underline 1px var(--line-2);text-underline-offset: .22em;transition: text-decoration-color var(--blink)}a:hover{text-decoration-color: var(--ink)}hr{height: 1px;margin: 48px 0;border: 0;background: var(--line)}blockquote{padding: 0;font-size: clamp(20px, 2.2vw, 28px);line-height: 1.4;letter-spacing: -.015em}blockquote cite{display: block;margin-top: 12px;font: 14px var(--font);color: var(--ink-2);letter-spacing: 0}mark{background: var(--ink);color: var(--paper);padding: .05em .35em;border-radius: 5px}kbd{padding: .15em .5em;border: 1px solid var(--line-2);border-bottom-width: 2px;border-radius: 7px;font: .82em var(--mono)}code{font: .9em var(--mono);background: var(--surface);padding: .12em .4em;border-radius: 6px}pre{position: relative;background: var(--surface);border-radius: var(--r)}pre code{display: block;padding: 18px 60px 18px 20px;background: none;overflow-x: auto;font-size: 14px;line-height: 1.65;tab-size: 2}pre > button.gem-copy{position: absolute;top: 6px;right: 0;min-height: 40px;width: auto;padding: 0 16px 0 10px;border-radius: 0 var(--r) var(--r) 0;background: var(--surface);color: var(--ink-2);border-color: transparent}dt{font-weight: 640}dd{margin: 0 0 .8em;color: var(--ink-2)}table{width: 100%;border-collapse: collapse;font-size: 15px;font-variant-numeric: tabular-nums}caption{text-align: left;padding-bottom: 10px;color: var(--ink-2)}th, td{padding: 12px 14px 12px 0;text-align: left;vertical-align: top;border-bottom: 1px solid var(--line)}th{font-weight: 600;color: var(--ink-2);font-size: 14px}tbody tr{transition: background var(--blink)}tbody tr:hover{background: var(--surface)}@media (max-width: 640px){table{display: block;overflow-x: auto}}body > main{overflow-x: clip}body > main > *, body > footer{padding-inline: max(var(--gutter), (100% - var(--width)) / 2)}body > main > section{padding-block: clamp(52px, 7vw, 100px)}body > main > section + section:not([tone]){border-top: 1px solid var(--line)}body > footer{padding-block: 36px;border-top: 1px solid var(--line);font-size: 14px;color: var(--ink-2)}.gem-i{width: 1.35em;height: 1.35em;flex: none;vertical-align: -.3em;fill: none;stroke: currentColor;stroke-width: 1.5;stroke-linecap: round;stroke-linejoin: round;overflow: visible}.gem-i .f{fill: currentColor;stroke: none}.gem-i .p{fill: var(--paper)}.gem-i .p0{fill: var(--paper);stroke: none}.gem-i .edge{stroke: var(--line-2);stroke-width: .7}.gem-i .fill{transition: fill var(--moment)}.gem-i .k{transform-origin: var(--o, 12px 12px)}.gem-i .on{display: none}[icon]:not(a, button, summary, label, [gem], h1, h2, h3, h4, p, li){display: inline-block;line-height: 1}:is(h1, h2, h3, h4, p, li, a:not([gem]))[icon] > .gem-i{margin-inline-end: .4em}a:not([gem])[icon] > .gem-i:last-child:not(:only-child){margin-inline: .25em 0}:is([aria-pressed=true], [aria-expanded=true], details[open] > summary) > .gem-i .on{display: initial}:is([aria-pressed=true], [aria-expanded=true], details[open] > summary) > .gem-i .off{display: none}[aria-pressed=true] > .gem-i .fill{fill: currentColor}.gem-i :is(.bar-a, .bar-b, .bar-c, .bar-v, .turn-on, .shackle){transition: transform var(--moment) var(--ease), opacity var(--blink);transform-origin: 12px 12px}:is([aria-pressed=true], [aria-expanded=true], details[open] > summary) > .gem-i{.bar-a{transform: translateY(5px) rotate(45deg)}.bar-b{opacity: 0}.bar-c{transform: translateY(-5px) rotate(-45deg)}.bar-v{transform: rotate(90deg)}.turn-on{transform: rotate(180deg)}.shackle{transform: translateY(-2.5px) rotate(-14deg)}}@keyframes k-go{45%{transform: translate(var(--x), var(--y))}}@keyframes k-swing{20%{transform: rotate(14deg)}45%{transform: rotate(-10deg)}70%{transform: rotate(5deg)}}@keyframes k-spin{to{transform: rotate(var(--a, 360deg))}}@keyframes k-beat{30%{transform: scale(1.16)}60%{transform: scale(.95)}}@keyframes k-blink{45%{transform: scaleY(.08)}}@keyframes k-flip{50%{transform: scaleX(-1)}}@keyframes k-draw{from{stroke-dasharray: 1;stroke-dashoffset: 1}to{stroke-dasharray: 1;stroke-dashoffset: 0}}:is(a, button, summary, label, [gem], [icon], [aria-pressed]):is(:hover:where(:not([data-touch] *)), :focus-visible, [data-play]) > .gem-i{.k{animation: calc(var(--moment) * 1.2) var(--calm)}.go{animation-name: k-go}.swing{animation-name: k-swing}.spin{animation-name: k-spin}.beat{animation-name: k-beat}.blink{animation-name: k-blink}.flip{animation-name: k-flip}.draw{animation: none}.draw > *{animation: k-draw calc(var(--moment) * 1.4) var(--calm)}}button, a[gem=button], a[gem=flow], a[gem=ghost], a[gem=quiet], input:is([type=submit], [type=button], [type=reset]), ::file-selector-button{display: inline-flex;align-items: center;justify-content: center;gap: 9px;min-height: 46px;padding: 0 22px;border: 1.5px solid var(--ink);border-radius: 999px;background: var(--ink);color: var(--paper);font: 600 16px/1.2 var(--font);text-decoration: none;cursor: pointer;user-select: none;transition: background var(--blink), color var(--blink), border-color var(--blink), transform var(--blink) var(--ease)}button:active, a:is([gem=button], [gem=flow], [gem=ghost], [gem=quiet]):active{transform: scale(.97)}button:disabled{opacity: .4;cursor: not-allowed}:is(button, a)[gem=ghost]{background: transparent;color: var(--ink);border-color: var(--line-2)}button[gem=ghost]:hover, a[gem=ghost]:hover{background: transparent;border-color: var(--ink)}:is(button, a):is([gem=quiet], [gem=theme]){background: transparent;color: var(--ink);border-color: transparent}button:is([gem=quiet], [gem=theme]):hover, a[gem=quiet]:hover{background: var(--surface-2)}:is(button, a)[data-solo]{padding: 0;width: 46px}button:not([gem], [role=tab], [class^=gem-], [aria-busy=true], :disabled, [gem=menu] > *, .gem-found > *), a[gem=button], :is(button, a)[gem=ghost]:not(:disabled){position: relative;isolation: isolate;&::after{content: \"\";position: absolute;z-index: -1;inset: 0;border-radius: inherit;background: var(--wave, var(--paper));pointer-events: none;mask: var(--curve) 100% 0/300% 100% no-repeat;transition: mask-position calc(var(--moment) * 1.1) var(--calm)}&:is(:hover:where(:not([data-touch] *)), [data-play=tap]){color: var(--wave-ink, var(--ink));&::after{mask-position: 0 0}}}:is(button, a)[gem=ghost]{--wave: var(--ink);--wave-ink: var(--paper)}button, a[gem=button], :is(button, a)[gem=ghost]{transition: background var(--blink), color calc(var(--moment) * .7) var(--calm), border-color var(--blink), transform var(--blink) var(--ease)}:is(button, a)[gem=flow]{position: relative;isolation: isolate;overflow: hidden;min-height: 50px;padding: 0 30px;background: var(--pure-2);color: var(--pure);border-color: var(--pure);&::after{content: \"\";position: absolute;z-index: 1;inset: 0;background: #fff;mix-blend-mode: difference;pointer-events: none;mask: var(--curve) 50% 0/300% 100% no-repeat;transition: mask-position calc(var(--moment) * 1.3) var(--calm)}&:hover{background: var(--pure-2)}&:is(:hover:where(:not([data-touch] *)), :focus-visible, [aria-pressed=true], [data-play])::after{mask-position: 0 0}}form{display: grid;grid-template-columns: minmax(0, 1fr);gap: var(--space);justify-items: start}label{display: grid;grid-template-columns: minmax(0, 1fr);gap: 7px;width: 100%;font-weight: 600;font-size: 15px}label small{font-weight: 400}fieldset{margin: 0;padding: 0;border: 0;min-width: 0;display: grid;gap: 10px}legend{padding: 0;margin-bottom: 10px;font-weight: 600;font-size: 15px}input:not([type=checkbox], [type=radio], [type=range], [type=submit], [type=button], [type=reset], [type=file], [type=color]), textarea, select{width: 100%;min-height: 48px;padding: 11px 15px;border: 1px solid var(--line-2);border-radius: var(--r);background: var(--paper);color: var(--ink);font: 400 17px/1.4 var(--font);transition: border-color var(--blink), box-shadow var(--blink)}:is(input, textarea, select):focus-visible{outline: 0;border-color: var(--ink);box-shadow: 0 0 0 1px var(--ink), 0 0 0 5px var(--line)}textarea{min-height: 120px;resize: vertical;field-sizing: content}::placeholder{color: var(--ink-3);opacity: 1}select{appearance: none;padding-right: 44px;background-image: linear-gradient(45deg, transparent 50%, var(--ink) 50%), linear-gradient(-45deg, transparent 50%, var(--ink) 50%);background-size: 6px 6px;background-position: right 22px center, right 16px center;background-repeat: no-repeat}:is(input, textarea, select):user-invalid{border: 2px dashed var(--ink)}input[type=color]{width: 48px;height: 48px;padding: 4px;border: 1px solid var(--line-2);border-radius: var(--r);background: none}::file-selector-button{margin-right: 14px;min-height: 40px;background: transparent;color: var(--ink);border-color: var(--line-2)}label:has(> :is([type=checkbox], [type=radio])){display: flex;align-items: center;gap: 11px;font-weight: 400;font-size: 17px;cursor: pointer;width: fit-content}input:is([type=checkbox], [type=radio]){appearance: none;flex: none;margin: 0;width: 24px;height: 24px;border: 1.5px solid var(--line-2);border-radius: 8px;background: var(--paper);cursor: pointer;display: grid;place-items: center;transition: background var(--blink), border-color var(--blink)}input[type=radio]{border-radius: 50%}input[type=checkbox]:not([gem])::before{content: \"\";width: 12px;height: 6px;border: solid var(--paper);border-width: 0 0 2px 2px;transform: translateY(-1px) rotate(-45deg);clip-path: inset(0 100% 0 0);transition: clip-path var(--moment) var(--ease)}input[type=radio]::before{content: \"\";width: 10px;height: 10px;border-radius: 50%;background: var(--paper);transform: scale(0);transition: transform var(--moment) var(--ease)}input:is([type=checkbox], [type=radio]):checked{background: var(--ink);border-color: var(--ink)}input[type=checkbox]:not([gem]):checked::before{clip-path: inset(0 0 0 0)}input[type=radio]:checked::before{transform: none}input:is([type=checkbox], [type=radio]):focus-visible{outline: 2px solid var(--ink);outline-offset: 3px;box-shadow: none}input[gem=switch]{width: 58px;height: 32px;border-radius: 99px;display: block;place-items: normal;background: var(--surface-2)}input[gem=switch]::before{content: \"\";display: block;width: 22px;height: 22px;margin: 3.5px;border-radius: 50%;background: var(--paper);box-shadow: 0 0 0 1px var(--line-2);transition: transform var(--moment) var(--calm)}input[gem=switch]:checked{background: var(--ink)}input[gem=switch]:checked::before{transform: translateX(26px)}input[type=range]{appearance: none;width: 100%;height: 28px;margin: 0;background: linear-gradient(90deg, var(--ink) var(--fill, 50%), var(--line-2) 0) center/100% 2px no-repeat;cursor: pointer}input[type=range]::-webkit-slider-thumb{appearance: none;width: 24px;height: 24px;border-radius: 50%;border: 1.5px solid var(--pure);background: var(--paper)}input[type=range]::-moz-range-thumb{width: 21px;height: 21px;border-radius: 50%;border: 1.5px solid var(--pure);background: var(--paper)}input[type=range]:focus-visible{box-shadow: none;outline: 2px solid var(--ink);border-radius: 99px}progress, meter{appearance: none;display: block;width: 100%;height: 8px;border: 0;border-radius: 99px;overflow: hidden;background: var(--surface-2)}progress::-webkit-progress-bar, meter::-webkit-meter-bar{background: var(--surface-2);border: 0;border-radius: 99px;height: 8px}progress::-webkit-progress-value{background: var(--ink);border-radius: 99px;transition: width var(--moment) var(--ease)}progress::-moz-progress-bar{background: var(--ink);border-radius: 99px}meter::-webkit-meter-optimum-value, meter::-webkit-meter-suboptimum-value, meter::-webkit-meter-even-less-good-value{background: var(--ink)}[gem=field]{position: relative;display: flex;align-items: center;width: 100%;font-weight: 400}[gem=field] > .gem-i{position: absolute;left: 15px;width: 21px;height: 21px;color: var(--ink-2);pointer-events: none}[gem=field][icon] > :is(input, select):not([type=checkbox], [type=radio]){padding-left: 46px}[gem=field] > button{position: absolute;right: 5px;min-height: 38px;padding: 0 14px;border-radius: calc(var(--r) - 4px);font-size: 14px}[gem=field] > button[data-solo]{width: 38px}[gem=field] > button[aria-pressed=true]{background: var(--surface-2)}[gem=field]:has(> button[data-solo]) > input{padding-right: 52px}[gem=number]{display: flex;align-items: center;width: fit-content;padding: 4px;border: 1px solid var(--line-2);border-radius: 99px;background: var(--paper)}[gem=number] > input{order: 1;width: 4.2em;min-height: 38px;padding: 0;border: 0;background: none;text-align: center;font-weight: 600;font-variant-numeric: tabular-nums;appearance: textfield;-moz-appearance: textfield}[gem=number] > input::-webkit-inner-spin-button{display: none}[gem=number] > input:focus-visible{box-shadow: none}[gem=number]:has(:focus-visible){border-color: var(--ink);box-shadow: 0 0 0 1px var(--ink), 0 0 0 5px var(--line)}[gem=number] > button{min-height: 38px;width: 38px}[gem=number] > button:last-child{order: 2}input[gem=rating]{--star: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath stroke='%23000' stroke-width='1.5' stroke-linejoin='round' d='M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8z'/%3E%3C/svg%3E\");width: calc(var(--n, 5) * 36px);max-width: 100%;height: 44px;border-radius: 0;background: linear-gradient(90deg, var(--ink) var(--fill, 0%), var(--line-2) 0);mask: var(--star) 0 50%/calc(100% / var(--n, 5)) 32px repeat-x}input[gem=rating]::-webkit-slider-thumb{opacity: 0}input[gem=rating]::-moz-range-thumb{opacity: 0}input[gem=rating]:focus-visible{outline: 0;box-shadow: inset 0 -2px var(--ink);mask: var(--star) 0 50%/calc(100% / var(--n, 5)) 32px repeat-x, linear-gradient(#000 0 0) 0 100%/100% 2px no-repeat}input[gem=rating]:disabled{cursor: default}label[gem=drop]{position: relative;justify-items: center;gap: 8px;padding: 34px 24px;border: 1.5px dashed var(--line-2);border-radius: var(--r-lg);text-align: center;transition: background var(--blink), border-color var(--blink)}[gem=drop] > .gem-i{width: 32px;height: 32px;stroke-width: 1.3}[gem=drop] > input{position: absolute;inset: 0;width: 100%;height: 100%;opacity: 0;cursor: pointer}[gem=drop]:is(:hover, [data-over]){background: var(--surface);border-color: var(--ink)}[gem=drop]:has(:focus-visible){outline: 2px solid var(--ink);outline-offset: 3px}.gem-files{font-weight: 400;color: var(--ink-2);overflow-wrap: anywhere}.gem-files:empty{display: none}input[gem=code]{--cell: min(50px, (100vw - 2 * var(--gutter) - 70px) / var(--n, 6));--all: calc(var(--n, 6) * var(--cell));width: calc(var(--all) + 18px);height: 58px;padding: 0 0 0 calc((var(--cell) - 8px - 1ch) / 2);border: 0;border-radius: 0;font: 600 24px var(--mono);letter-spacing: calc(var(--cell) - 1ch);clip-path: inset(0 26px 0 0);background: linear-gradient(90deg, var(--line-2) calc(100% - 8px), transparent 0) 0 100%/var(--cell) 2px repeat-x, linear-gradient(90deg, var(--surface) calc(100% - 8px), transparent 0) 0 0/var(--cell) 100% repeat-x}input[gem=code]:focus-visible{box-shadow: none;background-image: linear-gradient(90deg, var(--ink) calc(100% - 8px), transparent 0), linear-gradient(90deg, var(--surface) calc(100% - 8px), transparent 0)}[gem=tags]{display: flex;flex-wrap: wrap;align-items: center;gap: 6px;width: 100%;min-height: 48px;padding: 6px 8px;border: 1px solid var(--line-2);border-radius: var(--r);background: var(--paper);cursor: text}[gem=tags]:has(input:focus-visible){border-color: var(--ink);box-shadow: 0 0 0 1px var(--ink), 0 0 0 5px var(--line)}[gem=tags] > input{order: 1;flex: 1 1 120px;width: 0;min-height: 34px;padding: 0 7px;border: 0;background: none}[gem=tags] > input:focus-visible{box-shadow: none}button.gem-tag{min-height: 34px;padding: 0 9px 0 13px;border: 0;gap: 6px;background: var(--surface-2);color: var(--ink);font-size: 14px}button.gem-tag:hover{background: var(--ink);color: var(--paper)}.gem-tag > .gem-i{order: 1;width: 16px;height: 16px}[gem=choice]{display: flow-root;width: fit-content;padding: 2px;border-radius: 26px;background: var(--surface-2)}[gem=choice] > legend{float: left;padding: 6px 14px 4px;margin: 0}[gem=choice] > legend + label{clear: both}[gem=choice] > label{float: left;margin: 2px;position: relative;padding: 8px 18px;border-radius: 99px;font-size: 15px;font-weight: 600;transition: background var(--blink), color var(--blink)}[gem=choice] input{position: absolute;inset: 0;width: 100%;height: 100%;opacity: 0}[gem=choice] > label:has(:checked){background: var(--ink);color: var(--paper)}[gem=choice] > label:has(:focus-visible){outline: 2px solid var(--ink);outline-offset: 2px}@keyframes g-pop{from{scale: 0}60%{scale: 1.2}}.gem-b{flex: none;display: inline-grid;place-items: center;min-width: 20px;height: 20px;padding: 0 6px;border-radius: 99px;background: var(--ink);color: var(--paper);font: 650 12px/1 var(--font);font-variant-numeric: tabular-nums;letter-spacing: 0;animation: g-pop var(--moment) var(--ease) backwards}.gem-b:empty{min-width: 9px;width: 9px;height: 9px;padding: 0}:is(a, h1, h2, h3, h4, li) > .gem-b{margin-left: .45em;vertical-align: .12em}:is(button:not([role=tab]), [gem=button], [gem=ghost], [gem=quiet], [gem=avatar], [gem=card], [gem=dock] > a)[badge]{position: relative}:is(button:not([role=tab]), [gem=button], [gem=ghost], [gem=quiet], [gem=card]) > .gem-b{position: absolute;top: -10px;right: -7px;margin: 0;box-shadow: 0 0 0 2px var(--paper)}[gem=menu] > :is(a, button) > .gem-b{position: static;margin-left: auto;box-shadow: none}[gem=quiet] > .gem-b{top: 2px;right: 1px}[gem=quiet] > .gem-b:empty{top: 10px;right: 10px}[gem=avatar] > .gem-b{position: absolute;top: -4px;right: -4px;box-shadow: 0 0 0 2px var(--paper)}[gem=avatar] > .gem-b:empty{inset: auto 1px 1px auto;width: 12px;height: 12px;min-width: 0}[gem=dock] > a > .gem-b{position: absolute;top: 3px;left: calc(50% + 5px);margin: 0;box-shadow: 0 0 0 2px var(--paper)}[gem=group]{display: inline-flex;max-width: 100%}[gem=group] > *{border-radius: 0}[gem=group] > * + *{margin-left: -1.5px}[gem=group] > :not([gem]) + :not([gem]){border-left-color: var(--paper)}[gem=group] > :first-child{border-radius: 99px 0 0 99px}[gem=group] > :last-child{border-radius: 0 99px 99px 0}[gem=group] > :is(:hover, :focus-visible){z-index: 1}[gem=group] > :active{transform: none}[gem=group] > [aria-pressed=true]{background: var(--ink);color: var(--paper);border-color: var(--ink)}[gem=stack]{display: grid;grid-template-columns: minmax(0, 1fr);gap: var(--space)}[gem=row]{display: flex;flex-wrap: wrap;align-items: center;gap: 12px}[gem=grid]{display: grid;gap: var(--space);grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--min, 260px)), 1fr))}[gem=split]{display: grid;gap: clamp(28px, 5vw, 72px);align-items: center;grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr))}:is([gem=stack], [gem=grid], [gem=split], [gem=row]) > *{margin: 0;min-width: 0}[gem=hero]{display: grid;grid-template-columns: minmax(0, 1fr);justify-items: center;align-content: center;gap: 22px;text-align: center;min-height: min(78vh, 760px)}[gem=hero] > *{margin: 0}[gem=hero] p{font-size: clamp(17px, 1.6vw, 21px);color: var(--ink-2);max-width: 56ch}[gem=bar]{position: sticky;top: 12px;z-index: 50;display: flex;align-items: center;gap: 6px;width: min(var(--width), 100% - 24px);min-height: 58px;margin: 12px auto;padding: 5px 6px 5px 20px;border: 1px solid var(--line);border-radius: 30px;background: color-mix(in srgb, var(--paper) 80%, transparent);backdrop-filter: blur(22px);-webkit-backdrop-filter: blur(22px)}[gem=bar] > a:first-child{margin-right: auto;font-weight: 640;text-decoration: none;white-space: nowrap;display: inline-flex;align-items: center}[gem=bar] nav{display: flex;gap: 2px}[gem=bar] nav a{padding: 9px 14px;border-radius: 99px;font-size: 15px;text-decoration: none;transition: background var(--blink)}[gem=bar] nav a:is(:hover, [aria-current]){background: var(--surface-2)}[gem=bar] > .gem-menu{display: none}@media (max-width: 760px){[gem=bar] > .gem-menu{display: inline-flex}[gem=bar] nav{position: absolute;top: calc(100% + 8px);inset-inline: 0;display: grid;padding: 10px;border: 1px solid var(--line);border-radius: var(--r-lg);background: var(--paper);box-shadow: var(--shade);visibility: hidden;opacity: 0;transform: translateY(-8px);transition: opacity var(--blink), transform var(--blink) var(--ease), visibility var(--blink)}[gem=bar] nav[data-open]{visibility: visible;opacity: 1;transform: none}[gem=bar] nav a{padding: 13px 16px;font-size: 17px}}[gem=dock]{position: fixed;z-index: 45;inset: auto 0 max(14px, env(safe-area-inset-bottom));margin: auto;width: fit-content;max-width: calc(100% - 24px);display: flex;gap: 2px;padding: 6px;border: 1px solid var(--line);border-radius: 26px;background: var(--paper);box-shadow: var(--shade)}[gem=dock] > a{display: grid;justify-items: center;gap: 3px;min-width: 68px;padding: 8px 10px;border-radius: 20px;color: var(--ink-2);font-size: 12px;font-weight: 600;text-decoration: none}[gem=dock] > a > .gem-i{margin: 0 !important;width: 24px;height: 24px}[gem=dock] > a:hover{color: var(--ink)}[gem=dock] > a[aria-current]{background: var(--ink);color: var(--paper)}body:has(> [gem=dock]){padding-bottom: 96px}body:has(> [gem=dock]) > [gem=enso]{bottom: 100px}[gem=path] :is(ol, ul){display: flex;flex-wrap: wrap;margin: 0;padding: 0;list-style: none;font-size: 14px;color: var(--ink-2)}[gem=path] li{margin: 0}[gem=path] li + li::before{content: \"/\";margin: 0 9px;color: var(--ink-3)}[gem=pages]{display: flex;flex-wrap: wrap;gap: 4px}[gem=pages] a{min-width: 44px;height: 44px;padding: 0 12px;display: grid;place-items: center;border-radius: 99px;text-decoration: none;font-variant-numeric: tabular-nums}[gem=pages] a:hover{background: var(--surface-2)}[gem=pages] a[aria-current]{background: var(--ink);color: var(--paper)}[gem=side]{display: grid;font-size: 15px;border-left: 1px solid var(--line)}[gem=side] a{display: flex;align-items: center;margin-left: -1px;padding: 8px 16px;border-left: 2px solid transparent;color: var(--ink-2);text-decoration: none;transition: border-color var(--moment), color var(--blink)}[gem=side] a:hover{color: var(--ink)}[gem=side] a[aria-current]{border-color: var(--ink);color: var(--ink);font-weight: 600}[gem=banner]{display: flex;align-items: center;justify-content: center;gap: 10px;min-height: 48px;padding: 6px 52px;position: relative;background: var(--ink);color: var(--paper);font-size: 15px;line-height: 1.4;text-align: center}[gem=banner] > p{margin: 0}[gem=banner] > .gem-i{margin: 0}[gem=banner] a{text-decoration-color: currentColor}[gem=banner] > button[data-solo]{position: absolute;right: 5px;top: calc(50% - 19px);width: 38px;min-height: 38px;color: inherit}[gem=banner] > button[data-solo]:hover{background: color-mix(in srgb, var(--paper) 18%, transparent)}[gem=card]{display: block;padding: 26px;border-radius: var(--r-lg);background: var(--surface);color: inherit;text-decoration: none;transition: background var(--blink), transform var(--moment) var(--ease)}[gem=card] > .gem-i{display: block;width: 30px;height: 30px;margin-bottom: 18px;stroke-width: 1.3}[gem=card] > img:first-child{width: calc(100% + 52px);max-width: none;margin: -26px -26px 22px;border-radius: var(--r-lg) var(--r-lg) 0 0}[gem=card] p{color: var(--ink-2)}button[gem=card]{border: 0;width: 100%;text-align: left;font-weight: 400}:is(a, button)[gem=card]:hover{background: var(--surface-2);transform: translateY(-3px)}[gem=chip]{display: inline-flex;align-items: center;gap: 6px;padding: 4px 12px;border: 1px solid var(--line-2);border-radius: 99px;font-size: 13px;font-weight: 600;line-height: 1.5}[gem=badge]{display: inline-flex;align-items: center;gap: 5px;padding: 3px 9px;border-radius: 7px;background: var(--ink);color: var(--paper);font-size: 12px;font-weight: 650;line-height: 1.5;vertical-align: .15em;letter-spacing: 0}:is(h1, h2, h3, h4) > [gem=badge]{margin-left: .4em;vertical-align: middle}[gem=note]{display: grid;grid-template-columns: auto 1fr;gap: 4px 14px;padding: 18px 20px;border-radius: var(--r);background: var(--surface)}[gem=note] > *{grid-column: 2;margin: 0}[gem=note] > .gem-i{grid-column: 1;grid-row: 1;width: 24px;height: 24px}[gem=avatar]{width: var(--size, 52px);height: var(--size, 52px);border-radius: 50%;object-fit: cover;display: inline-grid;place-items: center;background: var(--ink);color: var(--paper);font-weight: 640}[gem=avatars]{display: flex}[gem=avatars] > *{flex: none;border: 2px solid var(--paper);box-sizing: content-box}[gem=avatars] > * + *{margin-left: -14px}[gem=avatars] > :nth-child(even){background: var(--surface-2);color: var(--ink)}[gem=list]{list-style: none;padding: 0}[gem=list] > li{display: flex;align-items: center;gap: 14px;max-width: none;min-height: 60px;margin: 0;padding: 10px 0;border-bottom: 1px solid var(--line)}[gem=list] > li > .gem-i{margin: 0;width: 24px;height: 24px}[gem=list] > li > :last-child:not(.gem-i, :only-child){margin-left: auto}[gem=empty]{display: grid;justify-items: center;gap: 10px;padding: 48px 24px;border: 1.5px dashed var(--line-2);border-radius: var(--r-lg);text-align: center;color: var(--ink-2)}[gem=empty] > *{margin: 0}[gem=empty] > :is(h2, h3, h4){color: var(--ink)}[gem=empty] > .gem-i{width: 40px;height: 40px;stroke-width: 1.2}[gem=stat]{font-size: 15px;color: var(--ink-2)}[gem=stat] > b{display: block;font-size: clamp(38px, 5vw, 60px);line-height: 1.1;letter-spacing: -.03em;font-weight: 640;color: var(--ink);font-variant-numeric: tabular-nums}[gem=steps]{list-style: none;padding: 0;counter-reset: s}[gem=steps] > li{counter-increment: s;position: relative;margin: 0;padding: 4px 0 28px 58px}[gem=steps] > li::before{content: counter(s);position: absolute;left: 0;top: 0;width: 36px;height: 36px;display: grid;place-items: center;border: 1.5px solid var(--ink);border-radius: 50%;font-weight: 640;font-size: 15px;background: var(--paper);z-index: 1}[gem=steps] > li:nth-child(even)::before{background: var(--ink);color: var(--paper)}[gem=steps] > li:not(:last-child)::after{content: \"\";position: absolute;left: 17.5px;top: 36px;bottom: 0;width: 1px;background: var(--line-2)}[gem=timeline]{list-style: none;padding: 0 0 0 6px}[gem=timeline] > li{position: relative;margin: 0;padding: 0 0 30px 28px}[gem=timeline] > li:last-child{padding-bottom: 0}[gem=timeline] > li:not(:last-child)::after{content: \"\";position: absolute;left: -1px;top: 18px;bottom: -6px;width: 1px;background: var(--line-2)}[gem=timeline] > li::before{content: \"\";position: absolute;left: -6.5px;top: 6px;width: 12px;height: 12px;border: 1.5px solid var(--ink);border-radius: 50%;background: var(--paper)}[gem=timeline] > li[aria-current]::before{background: var(--ink)}[gem=timeline] time{display: block;margin-bottom: 4px;font-size: 14px;color: var(--ink-2)}[gem=chat]{display: flex;flex-direction: column;align-items: flex-start;gap: 6px;list-style: none;padding: 0}[gem=chat] > *{max-width: min(80%, 46ch);margin: 0;padding: 10px 16px;border-radius: 20px 20px 20px 6px;background: var(--surface-2);overflow-wrap: anywhere}[gem=chat] > [gem=me]{align-self: flex-end;border-radius: 20px 20px 6px 20px;background: var(--ink);color: var(--paper)}[gem=chat] > time{background: none;align-self: center;padding: 8px 0;font-size: 13px;color: var(--ink-2)}[gem=compare]{position: relative;display: grid;grid-template-columns: minmax(0, 1fr);border-radius: var(--r-lg);overflow: hidden}[gem=compare] > :not(input){grid-area: 1/1;margin: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 0}[gem=compare] > :nth-child(2){clip-path: inset(0 0 0 var(--at, 50%))}[gem=compare]::before{content: \"\";position: absolute;z-index: 2;inset: 0 auto 0 calc(var(--at, 50%) - 1px);width: 2px;background: #fff;mix-blend-mode: difference;pointer-events: none}[gem=compare]::after{content: \"‹ ›\";position: absolute;z-index: 2;left: calc(var(--at, 50%) - 20px);top: calc(50% - 20px);width: 40px;height: 40px;border-radius: 50%;border: 1.5px solid var(--pure);background: var(--pure-2);color: var(--pure);font: 600 18px/34px var(--font);text-align: center;pointer-events: none}[gem=compare] > input[type=range]{position: absolute;z-index: 1;inset: 0;height: 100%;opacity: 0;cursor: ew-resize}[gem=compare]:has(:focus-visible)::after{box-shadow: 0 0 0 3px var(--pure-2), 0 0 0 5px var(--pure)}[gem=gallery]{display: grid;gap: 10px;grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--min, 150px)), 1fr))}[gem=gallery] > *{margin: 0}button.gem-shot, [gem=gallery] a:has(> img){display: block;width: 100%;min-height: 0;padding: 0;border: 0;border-radius: var(--r);overflow: hidden;background: var(--surface);cursor: zoom-in}[gem=gallery] img{width: 100%;aspect-ratio: 4/3;object-fit: cover;border-radius: 0;transition: scale var(--moment) var(--ease)}[gem=gallery] :is(a, button):hover > img{scale: 1.04}dialog.gem-view{width: min(1080px, 100% - 24px);padding: 12px}.gem-view > img{width: 100%;max-height: calc(100dvh - 170px);object-fit: contain;margin: auto}.gem-view > p{margin: 12px auto 8px;text-align: center;color: var(--ink-2);font-size: 15px}.gem-view > [gem=row]{justify-content: center}[gem=ring]{display: inline-grid;justify-items: center;gap: 10px;width: fit-content;font-size: 15px;transition: --ring var(--moment) var(--ease)}[gem=ring]::before{content: \"\";grid-area: 1/1;width: var(--size, 96px);height: var(--size, 96px);border-radius: 50%;background: conic-gradient(var(--ink) calc(var(--ring) * 360deg), var(--surface-2) 0);mask: radial-gradient(closest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))}[gem=ring] > b{grid-area: 1/1;align-self: center;font-size: 19px;font-variant-numeric: tabular-nums}[gem=ring] > progress{position: absolute;width: 1px;height: 1px;opacity: 0}table[gem=bars]{display: table}[gem=bars] :is(th, td):last-child{width: 72%;padding-right: 0}[gem=bars] tbody td:last-child::before{content: \"\";display: inline-block;width: calc(var(--v, 0) * (100% - 6.5em));height: 12px;margin-right: 10px;border-radius: 0 99px 99px 0;background: var(--ink);transition: width var(--moment) var(--ease)}[gem=bars] tbody td{vertical-align: middle}[gem=bars] tbody td:last-child{white-space: nowrap}button.gem-sort{min-height: 32px;padding: 0;border: 0;border-radius: 6px;gap: 4px;background: none;color: inherit;font: inherit}button.gem-sort:hover{background: none;color: var(--ink)}.gem-sort > .gem-i{width: 16px;height: 16px;opacity: .35;transition: rotate var(--moment) var(--ease)}[aria-sort] > .gem-sort{color: var(--ink)}[aria-sort] > .gem-sort > .gem-i{opacity: 1}[aria-sort=ascending] > .gem-sort > .gem-i{rotate: 180deg}details{border-bottom: 1px solid var(--line);interpolate-size: allow-keywords}summary{display: flex;align-items: center;justify-content: space-between;gap: 14px;min-height: 58px;padding: 12px 0;font-weight: 600;cursor: pointer;list-style: none}summary::-webkit-details-marker{display: none}summary > .gem-i{order: 9}details::details-content{height: 0;overflow: clip;opacity: 0;transition: height var(--moment) var(--ease), opacity var(--moment), content-visibility var(--moment) allow-discrete}details[open]::details-content{height: auto;opacity: 1}details > :last-child{padding-bottom: 20px;color: var(--ink-2)}[gem=tabs] > [role=tablist]{display: flex;gap: 4px;margin-bottom: 20px;overflow-x: auto;border-bottom: 1px solid var(--line)}[gem=tabs] [role=tab]{flex: none;padding: 0 16px;border: 0;border-radius: 0;background: linear-gradient(var(--ink), var(--ink)) bottom/0 2px no-repeat;color: var(--ink-2);transition: background-size var(--moment) var(--ease), color var(--blink)}[gem=tabs] [role=tab][aria-selected=false] > .gem-i{color: inherit}[gem=tabs] [role=tab]:hover{color: var(--ink)}[gem=tabs] [role=tab][aria-selected=true]{color: var(--ink);background-size: 100% 2px}[gem=tabs] [role=tab]:focus-visible{outline-offset: -3px}[gem=tabs] > [role=tabpanel]{animation: g-fade var(--moment) var(--ease)}[gem=carousel]{position: relative}.gem-track{display: flex;gap: var(--space);overflow-x: auto;scroll-snap-type: x mandatory;scrollbar-width: none}.gem-track > *{flex: 0 0 min(100%, var(--min, 320px));scroll-snap-align: start;margin: 0}.gem-steer{display: flex;justify-content: flex-end;gap: 8px;margin-top: 14px}dialog{margin: auto;width: min(520px, 100% - 32px);max-height: calc(100dvh - 48px);padding: 30px;border: 1px solid var(--line);border-radius: var(--r-lg);background: var(--paper);color: var(--ink);box-shadow: var(--shade);opacity: 0;transform: scale(.96);transition: opacity var(--blink), transform var(--moment) var(--ease), overlay var(--moment) allow-discrete, display var(--moment) allow-discrete}dialog[open]{opacity: 1;transform: none}dialog::backdrop{background: rgb(0 0 0/.5);opacity: 0;transition: opacity var(--moment), overlay var(--moment) allow-discrete, display var(--moment) allow-discrete}dialog[open]::backdrop{opacity: 1}dialog[gem=drawer]{margin: 0 0 0 auto;width: min(420px, 100% - 40px);height: 100dvh;max-height: none;border-radius: var(--r-lg) 0 0 var(--r-lg);transform: translateX(100%)}dialog[gem=drawer][open]{transform: none}@starting-style{dialog[open]{opacity: 0;transform: scale(.96)}dialog[gem=drawer][open]{transform: translateX(100%)}dialog[open]::backdrop{opacity: 0}}dialog[gem=palette]{margin-top: 12vh;padding: 10px}.gem-found{display: grid;max-height: min(52vh, 440px);margin-top: 8px;overflow-y: auto;overscroll-behavior: contain}.gem-found > :is(a, button){display: flex;align-items: center;justify-content: flex-start;gap: 10px;min-height: 46px;padding: 6px 14px;border: 0;border-radius: 12px;background: none;color: inherit;font: 500 16px/1.3 var(--font);text-align: left;text-decoration: none}.gem-found > a > .gem-i{margin: 0}.gem-found small{margin-left: auto;text-align: right;font-weight: 400}.gem-found > :is(a, button):is(:hover, :focus-visible, [data-first]){background: var(--surface-2);outline: 0;transform: none}[gem=palette] > p{margin: 14px;color: var(--ink-2)}[gem=palette] > p:empty{display: none}[gem=menu]{position: fixed;inset: auto;margin: 0;min-width: 210px;padding: 6px;border: 1px solid var(--line);border-radius: 18px;background: var(--paper);color: var(--ink);box-shadow: var(--shade);opacity: 0;transform: translateY(-6px);transition: opacity var(--blink), transform var(--blink) var(--ease), overlay var(--blink) allow-discrete, display var(--blink) allow-discrete}[gem=menu]:popover-open{opacity: 1;transform: none}@starting-style{[gem=menu]:popover-open{opacity: 0;transform: translateY(-6px)}}[gem=menu] > :is(a, button){display: flex;justify-content: flex-start;gap: 10px;width: 100%;min-height: 44px;padding: 0 14px;border: 0;border-radius: 12px;background: none;color: inherit;font: 500 15px var(--font);text-decoration: none;align-items: center}[gem=menu] > a > .gem-i{margin: 0}[gem=menu] > :is(a, button):is(:hover, :focus-visible){background: var(--surface-2);outline: 0}[gem=menu] > hr{margin: 6px 0}.gem-tip{position: fixed;inset: auto;margin: 0;max-width: 260px;padding: 7px 12px;border: 0;border-radius: 10px;background: var(--ink);color: var(--paper);font: 500 14px/1.4 var(--font);pointer-events: none;animation: g-fade var(--blink)}.gem-toasts{position: fixed;inset: auto 0 20px;margin: auto;width: fit-content;max-width: calc(100% - 32px);padding: 0;border: 0;background: none;display: grid;justify-items: center;gap: 8px;overflow: visible;pointer-events: none}.gem-toast{display: flex;align-items: center;gap: 10px;padding: 13px 20px;border-radius: 99px;background: var(--ink);color: var(--paper);font: 600 15px/1.3 var(--font);animation: g-rise var(--moment) var(--ease);transition: opacity var(--moment)}[gem=pile]{display: grid;gap: 28px}[gem=pile] > *{position: sticky;top: calc(92px + var(--n, 0) * 16px);margin: 0;min-height: var(--min, 260px);box-shadow: 0 0 0 1px var(--line), 0 -8px 30px rgb(0 0 0/.08)}[gem=pile] > [gem=card]{background: var(--surface)}[gem=journey]{height: calc(var(--tall, 70svh) + var(--way, 0px))}.gem-pin{position: sticky;top: calc((100svh - var(--tall, 70svh)) / 2);height: var(--tall, 70svh);display: grid;align-items: center;overflow: clip}.gem-lane{display: flex;gap: var(--space);width: max-content}.gem-lane > *{width: min(var(--min, 340px), 80vw);margin: 0;flex: none}:is([motion=none], [motion=none] *)[gem=journey]{height: auto}[motion=none] .gem-pin{position: static;height: auto;overflow-x: auto}@media (prefers-reduced-motion: reduce){[gem=journey]{height: auto}.gem-pin{position: static;height: auto;overflow-x: auto}}@keyframes g-pass{to{transform: translateX(-50%)}}[gem=marquee]{display: block;overflow: clip;mask-image: linear-gradient(90deg, transparent, #000 8% 92%, transparent)}[gem=marquee] > .gem-lane{gap: 0;animation: g-pass var(--time, 30s) linear 3 paused}[gem=marquee] .gem-lane > *{display: flex;align-items: center;gap: 48px;width: auto;padding-right: 48px;white-space: nowrap}[gem=marquee][data-live] > .gem-lane{animation-play-state: running}[gem=marquee]:is(:hover, :focus-within) > .gem-lane{animation-play-state: paused}[motion=none] [gem=marquee]{overflow-x: auto;mask: none}[gem=plans]{display: grid;gap: var(--space);grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--min, 230px)), 1fr))}[gem=plans] > *{display: flex;flex-direction: column;gap: 14px;margin: 0;padding: 28px 26px;border: 1px solid var(--line-2);border-radius: var(--r-lg);background: var(--paper)}[gem=plans] > * > *{margin: 0}[gem=plans] > * > b{font-size: 40px;line-height: 1.1;letter-spacing: -.03em}[gem=plans] b small{letter-spacing: 0;font-weight: 400}[gem=plans] ul{flex: 1;padding: 0;list-style: none;font-size: 15px}[gem=plans] li{margin: 0;padding: 9px 0;border-top: 1px solid var(--line)}[gem=plans] > [aria-current]{border: 2px solid var(--ink);padding: 27px 25px;box-shadow: var(--shade)}[gem=wizard] > .gem-way{display: flex;gap: 6px;width: 100%;margin: 0;padding: 0;list-style: none}.gem-way > li{flex: 1;margin: 0;padding-top: 10px;border-top: 3px solid var(--line);font-size: 13px;color: var(--ink-2);transition: border-color var(--moment)}.gem-way > li:is([data-done], [aria-current]){border-color: var(--ink)}.gem-way > li[aria-current]{color: var(--ink);font-weight: 640}[gem=wizard] > fieldset{width: 100%;animation: g-right-soft var(--moment) var(--ease)}[gem=wizard][data-back] > fieldset{animation-name: g-left-soft}@keyframes g-right-soft{from{opacity: 0;transform: translateX(24px)}}@keyframes g-left-soft{from{opacity: 0;transform: translateX(-24px)}}.gem-month{width: min(100%, 340px);margin-top: 14px;padding: 12px;border: 1px solid var(--line);border-radius: var(--r-lg)}.gem-month > div:first-child{display: flex;align-items: center;justify-content: space-between;font-weight: 640}.gem-days{display: grid;grid-template-columns: repeat(7, 1fr);gap: 2px;text-align: center}.gem-days > small{padding: 8px 0;font-size: 12px;color: var(--ink-3)}button.gem-day{min-height: 0;aspect-ratio: 1;padding: 0;border: 1.5px solid transparent;background: none;color: var(--ink);font-weight: 500;font-size: 15px;font-variant-numeric: tabular-nums}button.gem-day:hover{background: var(--surface-2)}button.gem-day[aria-current]{border-color: var(--line-2)}button.gem-day[aria-pressed=true]{background: var(--ink);color: var(--paper)}[gem=tree], [gem=tree] ul{margin: 0;padding: 0;list-style: none}[gem=tree] ul{margin-left: 15px;padding-left: 14px;border-left: 1px solid var(--line-2)}[gem=tree] li{margin: 0}[gem=tree] :is(summary, li > a, li > span){display: flex;align-items: center;justify-content: flex-start;gap: 9px;min-height: 40px;padding: 4px 10px;border: 0;border-radius: 10px;font: 500 16px/1.3 var(--font);text-decoration: none}[gem=tree] details{border: 0}[gem=tree] :is(summary, li > a):hover{background: var(--surface-2)}[gem=tree] a[aria-current]{background: var(--ink);color: var(--paper)}[gem=tree] .gem-i{margin: 0 !important;order: -1}[gem=tree] details > :not(summary){padding-block: 0}[gem=countdown]{display: inline-flex;gap: 10px}[gem=countdown] > span{display: grid;justify-items: center;min-width: 72px;padding: 12px 8px 10px;border-radius: var(--r);background: var(--surface);font-size: 13px;color: var(--ink-2)}[gem=countdown] b{font-size: 32px;line-height: 1.1;color: var(--ink);font-variant-numeric: tabular-nums;letter-spacing: -.02em}@media (max-width: 420px){[gem=countdown]{gap: 6px}[gem=countdown] > span{min-width: 64px}}[gem=media]{position: relative;display: block;margin: 0}[gem=media] > :is(iframe, video, img){display: block;width: 100%;height: auto;aspect-ratio: var(--ratio, 16/9);border: 0;border-radius: var(--r-lg);object-fit: cover;background: var(--surface-2)}[gem=world]{position: relative;display: block;height: var(--tall, clamp(480px, 72svh, 680px));overflow: clip;text-align: center;isolation: isolate}[gem=world]:has(h1){--tall: clamp(600px, 100svh - 82px, 940px)}[gem=world] > :is(h1, h2, p, [gem=row]){position: relative;z-index: 2;margin-inline: auto;pointer-events: none}[gem=world] > :is(h1, h2){padding-top: clamp(20px, 4.5vh, 56px);margin-bottom: 14px;max-width: 16ch}[gem=world] > p{color: var(--ink-2);font-size: clamp(17px, 1.5vw, 20px);max-width: 46ch}[gem=world] > [gem=row]{justify-content: center;margin-top: 18px}[gem=world] > [gem=row] > *{pointer-events: auto}.gem-sky{position: absolute;inset: 0;width: 100%;height: 100%;z-index: -1;touch-action: manipulation}[gem=world][data-ready] a[data-out]{visibility: hidden}[gem=world][data-ready] :is(nav a, > a):not([gem=button], [gem=ghost], [gem=quiet], [gem=flow]){position: absolute;left: 0;top: 0;z-index: 1;display: inline-flex;align-items: center;gap: 7px;padding: 8px 15px 8px 13px;border-radius: 99px;background: color-mix(in srgb, var(--paper) 86%, transparent);color: var(--ink);box-shadow: 0 0 0 1px var(--line), 0 6px 20px rgb(0 0 0/.1);backdrop-filter: blur(10px);-webkit-backdrop-filter: blur(10px);font: 600 15px/1.2 var(--font);text-decoration: none;white-space: nowrap;transition: background var(--blink), color var(--blink)}[gem=world] a > .gem-i{margin: 0 !important;width: 1.2em;height: 1.2em}[gem=world][data-ready] :is(nav a, > a):is([data-at], :hover){background: var(--ink);color: var(--paper)}[gem=world][data-flat]{height: auto;padding-block: 40px}[gem=world][data-flat] a:not([gem=button], [gem=ghost], [gem=quiet], [gem=flow]){display: inline-flex;margin: 6px;padding: 10px 18px;border: 1.5px solid var(--line-2);border-radius: 99px;text-decoration: none}.gem-walk{position: absolute;inset: auto 0 14px;z-index: 2;display: flex;justify-content: center;gap: 8px;pointer-events: none}.gem-walk > button{pointer-events: auto;background: var(--paper);border-color: var(--line-2)}main > [gem=world], main > [gem=cover]{border: 0 !important}main > [gem=world]{padding-block: 0 !important}[gem=stone]{display: block;width: min(100%, var(--size, 380px));aspect-ratio: 1;margin-inline: auto}[gem=stone] > canvas{display: block;width: 100%;height: 100%;cursor: grab;touch-action: pan-y}[gem=stone] > canvas:active{cursor: grabbing}[gem=stone] > .gem-i{width: 100%;height: 100%;stroke-width: .3}[gem=cover]{position: relative;display: grid;grid-template-columns: minmax(0, 1fr);place-items: center;min-height: var(--tall, min(86svh, 820px));padding-block: 20px 60px !important;text-align: center;isolation: isolate;background: var(--pure-2);overflow: clip}[gem=cover] > .gem-sign{grid-area: 1/1;width: min(92%, 720px, var(--tall, min(86svh, 820px)) * .88);aspect-ratio: 1;color: var(--pure)}@keyframes g-sway{25%{rotate: -9deg}75%{rotate: 9deg}}.gem-sign > .gem-i{display: block;animation: g-sway calc(var(--breath) * 1.5) var(--calm) 6;width: 100%;height: 100%;stroke-width: .12}[gem=cover] > :is(h1, h2){grid-area: 1/1;z-index: 1;margin: 0;max-width: 11ch;color: #fff;mix-blend-mode: difference;font-size: clamp(42px, 9.2vw, 124px)}.gem-iris{position: fixed;inset: 0;z-index: 2147483647;background: var(--pure)}@keyframes g-turn{to{rotate: 360deg}}@keyframes g-breathe{40%{scale: 1.05}}[gem=loader]{display: inline-flex;align-items: center;gap: 12px;color: var(--ink-2)}[gem=loader]::before, button[aria-busy=true]::before{content: \"\";flex: none;border: 2px solid currentColor;border-top-color: transparent;border-radius: 50%}[gem=loader]::before{width: 24px;height: 24px;animation: g-turn calc(var(--breath) / 4) linear infinite}button[aria-busy=true]{pointer-events: none}button[aria-busy=true]::before{width: 17px;height: 17px;animation: g-turn calc(var(--breath) / 4) linear infinite}@keyframes g-wait{50%{opacity: .45}}[aria-busy=true]:not(button){color: transparent !important;border-radius: var(--r);background: var(--surface-2);animation: g-wait calc(var(--breath) / 3) var(--calm) infinite;user-select: none}[aria-busy=true]:not(button) > *{visibility: hidden}[gem=enso]{position: fixed;right: 20px;bottom: 20px;z-index: 40;width: 52px;min-height: 52px;padding: 0;background: var(--paper);color: var(--ink);border-color: transparent;opacity: 0;visibility: hidden;transition: opacity var(--moment), visibility var(--moment)}button[gem=enso]:hover{background: var(--surface-2)}[gem=enso][data-on]{opacity: 1;visibility: visible}[gem=enso] > .gem-ring{position: absolute;inset: 2px;width: auto;height: auto;max-width: none;fill: none;stroke: currentColor;stroke-width: 2.4;stroke-linecap: round;rotate: -80deg;stroke-dasharray: 1;stroke-dashoffset: calc((1 - var(--p, 0) * .94) * 1px)}@keyframes g-fade{from{opacity: 0}}@keyframes g-rise{from{opacity: 0;transform: translateY(26px)}}@keyframes g-unfold{from{clip-path: inset(0 0 100% 0);opacity: 0}to{clip-path: inset(0 0 0 0)}}@keyframes g-ink{from{--ink-spread: 0%}to{--ink-spread: 160%}}@keyframes g-float{40%{translate: 0 -9px}}@keyframes g-ripple{from{box-shadow: 0 0 0 0 var(--line-2)}70%, to{box-shadow: 0 0 0 26px transparent}}:is([motion=rise], [motion=fade], [motion=unfold], [motion=ink], [motion=draw]):not([data-here]){opacity: 0}[motion=words]:not([data-here]){opacity: 0}[motion=fade][data-here]{animation: g-fade calc(var(--moment) * 2) var(--calm) backwards}[motion=rise][data-here]{animation: g-rise calc(var(--moment) * 1.6) var(--ease) backwards}[motion=unfold][data-here]{animation: g-unfold calc(var(--moment) * 1.8) var(--calm) backwards}[motion=ink][data-here]{animation: g-ink calc(var(--moment) * 3) var(--calm) backwards;mask-image: radial-gradient(circle farthest-corner at 30% 40%, #000 calc(var(--ink-spread) - 14%), transparent var(--ink-spread))}[motion=draw][data-here] [pathLength]{animation: k-draw calc(var(--moment) * 3) var(--calm) backwards}[motion=words] > .gem-w{display: inline-block}[motion=words][data-here] > .gem-w{animation: g-rise calc(var(--moment) * 1.4) var(--ease) backwards;animation-delay: calc(var(--n) * var(--moment) / 7)}@keyframes g-left{from{opacity: 0;transform: translateX(-60px)}}@keyframes g-right{from{opacity: 0;transform: translateX(60px)}}@keyframes g-popin{from{opacity: 0;transform: scale(.6)}60%{opacity: 1;transform: scale(1.05)}}@keyframes g-focus{from{opacity: 0;filter: blur(16px)}}@keyframes g-over{from{opacity: 0;transform: perspective(900px) rotateX(-80deg)}}:is([motion=left], [motion=right], [motion=pop], [motion=focus], [motion=flip], [motion=count]):not([data-here]), [motion=cascade]:not([data-here]) > *{opacity: 0}[motion=left][data-here]{animation: g-left calc(var(--moment) * 1.6) var(--ease) backwards}[motion=right][data-here]{animation: g-right calc(var(--moment) * 1.6) var(--ease) backwards}[motion=pop][data-here]{animation: g-popin calc(var(--moment) * 1.2) var(--calm) backwards}[motion=focus][data-here]{animation: g-focus calc(var(--moment) * 2) var(--calm) backwards}[motion=flip][data-here]{animation: g-over calc(var(--moment) * 1.8) var(--ease) backwards;transform-origin: 50% 0}[motion=count][data-here]{animation: g-fade var(--moment) var(--calm) backwards;font-variant-numeric: tabular-nums}[motion=cascade][data-here] > *{animation: g-rise calc(var(--moment) * 1.5) var(--ease) backwards;animation-delay: calc(var(--n, 0) * var(--moment) / 5)}[motion=parallax]{translate: 0 calc((.5 - var(--s, .5)) * var(--far, 120px))}[motion=drift]{translate: calc((.5 - var(--s, .5)) * var(--far, 30%)) 0}[motion=zoom]{scale: calc(.76 + .24 * var(--in, 1));opacity: calc(.2 + .8 * var(--in, 1))}[motion=tilt]{transform: perspective(1100px) rotateX(calc((1 - var(--in, 1)) * 46deg)) scale(calc(.88 + .12 * var(--in, 1)));transform-origin: 50% 100%}[motion=roll]{rotate: calc(var(--s, 0) * 360deg)}[motion=read] > .gem-w{opacity: clamp(.16, calc(var(--in, 1) * (var(--of) + 3) - var(--n)), 1)}:is([motion=breathe], [motion=float], [motion=turn], [motion=ripple]){animation: g-breathe var(--breath) var(--calm) 3 paused}[motion=float]{animation-name: g-float}[motion=turn]{animation-name: g-turn;animation-duration: calc(var(--breath) * 3);animation-timing-function: linear;animation-iteration-count: 1}[motion=ripple]{animation-name: g-ripple;animation-duration: calc(var(--breath) / 2);animation-iteration-count: 6}[motion][data-now], [motion]:hover{animation-play-state: running}::view-transition-old(root), ::view-transition-new(root){animation: none;mix-blend-mode: normal}[motion=none] :is([motion=parallax], [motion=drift], [motion=roll], [motion=zoom], [motion=tilt]){translate: none;rotate: none;scale: none;transform: none;opacity: 1}[motion=none] :is(*, ::before, ::after), [motion=none] *::details-content{animation: none !important;transition: none !important;scroll-behavior: auto !important}@media (prefers-reduced-motion: reduce){*, ::before, ::after, ::details-content, ::backdrop{animation: none !important;transition: none !important;scroll-behavior: auto !important}}@media (prefers-reduced-motion: reduce){:is([motion=parallax], [motion=drift], [motion=roll], [motion=zoom], [motion=tilt]){translate: none;rotate: none;scale: none;transform: none;opacity: 1}}@media print{[motion], [motion] > *{opacity: 1 !important;animation: none !important;translate: none !important;transform: none !important}[gem=bar], [gem=dock], [gem=banner], [gem=enso], .gem-copy{display: none !important}}}"
const ICONS = {"arrow-right":"<g class=\"k go\" style=\"--x:3px;--y:0px\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></g>","arrow-left":"<g class=\"k go\" style=\"--x:-3px;--y:0px\"><path d=\"M19 12H5M11 6l-6 6 6 6\"/></g>","arrow-up":"<g class=\"k go\" style=\"--x:0px;--y:-3px\"><path d=\"M12 19V5M6 11l6-6 6 6\"/></g>","arrow-down":"<g class=\"k go\" style=\"--x:0px;--y:3px\"><path d=\"M12 5v14M6 13l6 6 6-6\"/></g>","chevron-right":"<g class=\"k go\" style=\"--x:3px;--y:0px\"><path d=\"M9 5l7 7-7 7\"/></g>","chevron-left":"<g class=\"k go\" style=\"--x:-3px;--y:0px\"><path d=\"M15 5l-7 7 7 7\"/></g>","chevron-down":"<g class=\"turn-on\"><g class=\"k go\" style=\"--x:0px;--y:3px\"><path d=\"M5 9l7 7 7-7\"/></g></g>","external":"<path d=\"M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4\"/><g class=\"k go\" style=\"--x:2px;--y:-2px\"><path d=\"M14 4h6v6M20 4l-9 9\"/></g>","refresh":"<g class=\"k spin\"><path d=\"M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5\"/></g>","menu":"<path class=\"bar-a\" d=\"M4 7h16\"/><path class=\"bar-b\" d=\"M4 12h16\"/><path class=\"bar-c\" d=\"M4 17h16\"/>","plus":"<path d=\"M5 12h14\"/><path class=\"bar-v\" d=\"M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","close":"<g class=\"k spin\" style=\"--a:90deg;--o:12px 12px\"><path d=\"M6 6l12 12M18 6L6 18\"/></g>","check":"<g class=\"k draw\"><path pathLength=\"1\" d=\"M5 12.5l4.5 4.5L19 7.5\"/></g>","search":"<g class=\"k swing\" style=\"--o:11px 11px\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></g>","edit":"<g class=\"k swing\" style=\"--o:4px 20px\"><path d=\"M15.5 4.5l4 4L8.5 19.5 4 20l.5-4.5zM13 7l4 4\"/></g>","trash":"<g class=\"k swing\" style=\"--o:4px 7px\"><path d=\"M4 7h16M9.5 7V4.5h5V7\"/></g><path d=\"M6 7l1 13h10l1-13M10 11v5M14 11v5\"/>","copy":"<path d=\"M15 5.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v8.5A1.5 1.5 0 0 0 5 15h.5\"/><g class=\"k go\" style=\"--x:-2px;--y:-2px\"><rect x=\"9\" y=\"9\" width=\"11.5\" height=\"11.5\" rx=\"1.5\"/></g>","download":"<path d=\"M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16\"/><g class=\"k go\" style=\"--x:0px;--y:3px\"><path d=\"M12 4v11M7.5 10.5L12 15l4.5-4.5\"/></g>","upload":"<path d=\"M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16\"/><g class=\"k go\" style=\"--x:0px;--y:-3px\"><path d=\"M12 15V4M7.5 8.5L12 4l4.5 4.5\"/></g>","share":"<g class=\"k draw\"><path pathLength=\"1\" d=\"M8.3 10.8l7.4-4.1\"/><path pathLength=\"1\" d=\"M8.3 13.2l7.4 4.1\"/></g><circle cx=\"6\" cy=\"12\" r=\"2.6\"/><circle cx=\"18\" cy=\"5.5\" r=\"2.6\"/><circle cx=\"18\" cy=\"18.5\" r=\"2.6\"/>","link":"<g class=\"k go\" style=\"--x:1.5px;--y:-1.5px\"><path d=\"M11 7l1.5-1.5a4.2 4.2 0 0 1 6 6L17 13\"/></g><g class=\"k go\" style=\"--x:-1.5px;--y:1.5px\"><path d=\"M13 17l-1.5 1.5a4.2 4.2 0 0 1-6-6L7 11\"/></g><path d=\"M9.5 14.5l5-5\"/>","logout":"<path d=\"M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4\"/><g class=\"k go\" style=\"--x:3px;--y:0px\"><path d=\"M9 12h11M16 8l4 4-4 4\"/></g>","filter":"<path d=\"M4 7h16M4 17h16\"/><g class=\"k go\" style=\"--x:7px;--y:0px\"><circle class=\"p\" cx=\"8\" cy=\"7\" r=\"2.2\"/></g><g class=\"k go\" style=\"--x:-7px;--y:0px\"><circle class=\"p\" cx=\"16\" cy=\"17\" r=\"2.2\"/></g>","play":"<g class=\"off\"><g class=\"k go\" style=\"--x:2px;--y:0px\"><path d=\"M7.5 4.5v15l12-7.5z\"/></g></g><g class=\"on\"><path d=\"M8 5v14M16 5v14\"/></g>","image":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M4 17l5-5.5 4 4 2.5-2.5 4.5 4.5\"/></g><g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><circle cx=\"15.5\" cy=\"9\" r=\"1.4\"/></g>","camera":"<path d=\"M4 8h3.5L9 5.5h6L16.5 8H20a.8.8 0 0 1 .8.8V18a1.2 1.2 0 0 1-1.2 1.2H4.4A1.2 1.2 0 0 1 3.2 18V8.8A.8.8 0 0 1 4 8z\"/><g class=\"k blink\" style=\"--o:12px 13.3px\"><circle cx=\"12\" cy=\"13.3\" r=\"3.4\"/></g>","mic":"<g class=\"k beat\" style=\"--o:12px 9px\"><rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/></g><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3\"/>","sound":"<path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M15.5 9a4.2 4.2 0 0 1 0 6\"/><path pathLength=\"1\" d=\"M18 6.5a7.8 7.8 0 0 1 0 11\"/></g>","heart":"<g class=\"k beat\"><path d=\"M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 20 9.2C20 15 12 20 12 20z\" class=\"fill\"/></g>","star":"<g class=\"k spin\" style=\"--a:72deg\"><path d=\"M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8z\" class=\"fill\"/></g>","bookmark":"<g class=\"k go\" style=\"--x:0px;--y:-2px\"><path d=\"M6.5 4h11v16L12 16l-5.5 4z\" class=\"fill\"/></g>","spark":"<g class=\"k beat\"><path d=\"M12 3c.7 5.6 3.4 8.3 9 9-5.6.7-8.3 3.4-9 9-.7-5.6-3.4-8.3-9-9 5.6-.7 8.3-3.4 9-9z\"/></g>","info":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11.5V16\"/><g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><circle cx=\"12\" cy=\"8.2\" r=\"1\" class=\"f\"/></g>","warning":"<path d=\"M12 4l9 15.5H3z\"/><g class=\"k beat\" style=\"--o:12px 14px\"><path d=\"M12 10v4.5\"/><circle cx=\"12\" cy=\"17\" r=\"1\" class=\"f\"/></g>","home":"<path d=\"M5.5 10v9.5h13V10\"/><g class=\"k go\" style=\"--x:0px;--y:-2px\"><path d=\"M3.5 11.5L12 4l8.5 7.5\"/></g><path d=\"M10 19.5V14h4v5.5\"/>","user":"<g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><circle cx=\"12\" cy=\"8\" r=\"3.8\"/></g><path d=\"M4.5 20a7.5 7.5 0 0 1 15 0\"/>","users":"<g class=\"k go\" style=\"--x:-1.5px;--y:0px\"><circle cx=\"9\" cy=\"8.5\" r=\"3.3\"/><path d=\"M2.8 19.5a6.2 6.2 0 0 1 12.4 0\"/></g><g class=\"k go\" style=\"--x:1.5px;--y:0px\"><path d=\"M15.5 5.5a3.3 3.3 0 0 1 0 6M18 14.2a6.2 6.2 0 0 1 3.2 5.3\"/></g>","mail":"<rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M4 7.5l8 6 8-6\"/></g>","bell":"<g class=\"k swing\" style=\"--o:12px 4px\"><path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2.2 2.2 0 0 0 4 0\"/></g>","calendar":"<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14.5\" rx=\"2\"/><path d=\"M4 10h16M8.5 3.5v4M15.5 3.5v4\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M9 15l2.2 2 3.8-4\"/></g>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><g class=\"k spin\"><path d=\"M12 12V7\"/></g><path d=\"M12 12l3 2\"/>","settings":"<g class=\"k spin\" style=\"--a:90deg\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M18 6l-2.1 2.1M8.1 15.9L6 18\"/></g>","eye":"<g class=\"k blink\"><path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></g>","lock":"<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><g class=\"shackle\"><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/></g><g class=\"k go\" style=\"--x:0px;--y:1px\"><circle cx=\"12\" cy=\"15.5\" r=\"1.3\" class=\"f\"/></g>","phone":"<g class=\"k swing\"><path d=\"M5 4h3.5l1.8 4.5-2.3 1.7a12 12 0 0 0 5.8 5.8l1.7-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z\"/></g>","pin":"<g class=\"k go\" style=\"--x:0px;--y:-3px\"><path d=\"M12 20.5S5.5 15 5.5 10a6.5 6.5 0 0 1 13 0c0 5-6.5 10.5-6.5 10.5z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/></g>","file":"<path d=\"M6 3.5h8l4.5 4.5v12.5H6z M14 3.5V8h4.5\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M9 13h6\"/><path pathLength=\"1\" d=\"M9 16.5h4\"/></g>","folder":"<path d=\"M3.5 18V6a1 1 0 0 1 1-1h5l2 2.5h8a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z\"/><g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><path d=\"M3.5 11.5h17\"/></g>","code":"<g class=\"k go\" style=\"--x:-2px;--y:0px\"><path d=\"M8 7l-5 5 5 5\"/></g><g class=\"k go\" style=\"--x:2px;--y:0px\"><path d=\"M16 7l5 5-5 5\"/></g><path d=\"M13.5 5.5l-3 13\"/>","terminal":"<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"15\" rx=\"2\"/><g class=\"k go\" style=\"--x:1.5px;--y:0px\"><path d=\"M7 9.5l3 2.7L7 15\"/></g><g class=\"k blink\" style=\"--o:12px 15px\"><path d=\"M12.5 15H17\"/></g>","globe":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M3.5 12h17\"/><g class=\"k flip\"><path d=\"M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17z\"/></g>","chat":"<g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><path d=\"M4 5.5h16v11h-9L7 20v-3.5H4z\"/></g><g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><circle cx=\"8.5\" cy=\"11\" r=\"1\" class=\"f\"/><circle cx=\"12\" cy=\"11\" r=\"1\" class=\"f\"/><circle cx=\"15.5\" cy=\"11\" r=\"1\" class=\"f\"/></g>","cart":"<g class=\"k go\" style=\"--x:2px;--y:0px\"><path d=\"M3 4.5h2.5l2.3 10.5h9.7l2-7.5H6.2\"/><circle cx=\"9\" cy=\"19\" r=\"1.4\"/><circle cx=\"16.5\" cy=\"19\" r=\"1.4\"/></g>","cube":"<g class=\"k go\" style=\"--x:0px;--y:-1.5px\"><path d=\"M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7z\"/></g><g class=\"k draw\"><path pathLength=\"1\" d=\"M4.5 7.7L12 12l7.5-4.3\"/><path pathLength=\"1\" d=\"M12 12v8.5\"/></g>","robot":"<rect x=\"4.5\" y=\"8\" width=\"15\" height=\"11\" rx=\"3\"/><path d=\"M9.5 16h5\"/><g class=\"k blink\" style=\"--o:12px 12.3px\"><circle cx=\"9\" cy=\"12.3\" r=\"1.2\" class=\"f\"/><circle cx=\"15\" cy=\"12.3\" r=\"1.2\" class=\"f\"/></g><g class=\"k swing\" style=\"--o:12px 8px\"><path d=\"M12 8V5\"/><circle cx=\"12\" cy=\"4\" r=\"1.2\" class=\"f\"/></g>","flag":"<path d=\"M5 21V4\"/><g class=\"k swing\" style=\"--o:5px 9px\"><path d=\"M5 4.5h13l-3 4.2 3 4.3H5\"/></g>","tag":"<g class=\"k swing\" style=\"--o:4px 4px\"><path d=\"M4 4h7.5l8.5 8.5-7.5 7.5L4 11.5z\"/><circle cx=\"8\" cy=\"8\" r=\"1.3\" class=\"f\"/></g>","gift":"<rect x=\"4\" y=\"11\" width=\"16\" height=\"9\" rx=\"1\"/><path d=\"M12 8v12\"/><g class=\"k go\" style=\"--x:0px;--y:-2px\"><path d=\"M3 8h18v3H3zM12 8C8 8 7 3.5 9.5 3.5S12 8 12 8zM12 8c4 0 5-4.5 2.5-4.5S12 8 12 8z\"/></g>","chart":"<path d=\"M4 4v16h16\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M8 16v-4\"/><path pathLength=\"1\" d=\"M12.5 16V8\"/><path pathLength=\"1\" d=\"M17 16v-6\"/></g>","grid":"<g class=\"k beat\"><rect x=\"4\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"4\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/></g>","more":"<g class=\"k go\" style=\"--x:0px;--y:-2px\"><circle cx=\"5\" cy=\"12\" r=\"1.5\" class=\"f\"/></g><g class=\"k beat\"><circle cx=\"12\" cy=\"12\" r=\"1.5\" class=\"f\"/></g><g class=\"k go\" style=\"--x:0px;--y:2px\"><circle cx=\"19\" cy=\"12\" r=\"1.5\" class=\"f\"/></g>","sun":"<g class=\"off\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><g class=\"k spin\" style=\"--a:90deg\"><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7\"/></g></g><g class=\"on\"><path d=\"M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z\"/></g>","moon":"<g class=\"k swing\"><path d=\"M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z\"/></g>","leaf":"<g class=\"k swing\" style=\"--o:5px 19px\"><path d=\"M5 19C4 10 9 4.5 19.5 4.5 19.5 15 14 20 5 19zM5 19l8-8\"/></g>","lotus":"<g class=\"k beat\" style=\"--o:12px 18px\"><path d=\"M12 5c3 3 3 9 0 13-3-4-3-10 0-13z\"/></g><g class=\"k go\" style=\"--x:-1px;--y:0px\"><path d=\"M8.9 10.5C7 9 5.5 8.7 4 8.7c0 5 3 9.3 8 9.3\"/></g><g class=\"k go\" style=\"--x:1px;--y:0px\"><path d=\"M15.1 10.5C17 9 18.5 8.7 20 8.7c0 5-3 9.3-8 9.3\"/></g><path d=\"M6 20.5h12\"/>","wind":"<g class=\"k draw\"><path pathLength=\"1\" d=\"M3 9h10.5a2.7 2.7 0 1 0-2.7-2.7\"/><path pathLength=\"1\" d=\"M3 13h15a2.7 2.7 0 1 1-2.7 2.7\"/><path pathLength=\"1\" d=\"M3 17h7.5a2 2 0 1 1-2 2\"/></g>","drop":"<g class=\"k go\" style=\"--x:0px;--y:2px\"><path d=\"M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z\"/></g>","mountain":"<path d=\"M2.5 19L9 8l4 6.5 2.5-3.5 6 8z\"/><g class=\"k go\" style=\"--x:0px;--y:-2px\"><circle cx=\"17\" cy=\"6\" r=\"1.8\"/></g>","coffee":"<path d=\"M5 9.5h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.5a2.5 2.5 0 0 1 0 5H16\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M8.5 6.5c-1-1.3 1-2 0-3.3\"/><path pathLength=\"1\" d=\"M12.5 6.5c-1-1.3 1-2 0-3.3\"/></g>","enso":"<g class=\"k draw\"><path pathLength=\"1\" d=\"M16.5 4.7a8.5 8.5 0 1 0 3.7 5\"/></g>","map":"<path d=\"M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5z\"/><g class=\"k draw\"><path pathLength=\"1\" d=\"M9 4v13.5\"/><path pathLength=\"1\" d=\"M15 6.5v13.5\"/></g>","book":"<path d=\"M12 6.5C10 4.8 7 4.5 3.5 4.5v13.5c3.5 0 6.5.3 8.5 2 2-1.7 5-2 8.5-2V4.5c-3.5 0-6.5.3-8.5 2z\"/><g class=\"k flip\" style=\"--o:12px 12px\"><path d=\"M12 6.5V20\"/></g>","layers":"<g class=\"k go\" style=\"--x:0px;--y:-2px\"><path d=\"M12 3.5l8.5 4.5-8.5 4.5L3.5 8z\"/></g><path d=\"M3.5 12l8.5 4.5 8.5-4.5\"/><g class=\"k go\" style=\"--x:0px;--y:2px\"><path d=\"M3.5 16l8.5 4.5 8.5-4.5\"/></g>","gem":"<g class=\"k spin\" style=\"--a:180deg\"><path d=\"M12 2.5C16.5 7 16.8 10.4 12 12S7.5 17 12 21.5l9.5-9.5z\" class=\"f\"/><path d=\"M12 2.5l9.5 9.5-9.5 9.5L2.5 12z\"/></g>","flag-de":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"4.67\" fill=\"#000\"/><rect x=\"2\" y=\"9.67\" width=\"20\" height=\"4.67\" fill=\"#d00\"/><rect x=\"2\" y=\"14.33\" width=\"20\" height=\"4.67\" fill=\"#ffce00\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-at":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"4.67\" fill=\"#c8102e\"/><rect x=\"2\" y=\"9.67\" width=\"20\" height=\"4.67\" fill=\"#fff\"/><rect x=\"2\" y=\"14.33\" width=\"20\" height=\"4.67\" fill=\"#c8102e\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-ch":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#d52b1e\"/><rect x=\"10.6\" y=\"7.5\" width=\"2.8\" height=\"9\" fill=\"#fff\"/><rect x=\"7.5\" y=\"10.6\" width=\"9\" height=\"2.8\" fill=\"#fff\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-gb":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#012169\"/><path d=\"M2 5l20 14M22 5L2 19\" stroke=\"#fff\" stroke-width=\"2.8\" stroke-linecap=\"butt\"/><path d=\"M2 5l20 14M22 5L2 19\" stroke=\"#c8102e\" stroke-width=\"1\" stroke-linecap=\"butt\"/><rect x=\"9.7\" y=\"5\" width=\"4.6\" height=\"14\" fill=\"#fff\"/><rect x=\"2\" y=\"9.7\" width=\"20\" height=\"4.6\" fill=\"#fff\"/><rect x=\"10.6\" y=\"5\" width=\"2.8\" height=\"14\" fill=\"#c8102e\"/><rect x=\"2\" y=\"10.6\" width=\"20\" height=\"2.8\" fill=\"#c8102e\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-us":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#fff\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"2\" fill=\"#b22234\"/><rect x=\"2\" y=\"9\" width=\"20\" height=\"2\" fill=\"#b22234\"/><rect x=\"2\" y=\"13\" width=\"20\" height=\"2\" fill=\"#b22234\"/><rect x=\"2\" y=\"17\" width=\"20\" height=\"2\" fill=\"#b22234\"/><rect x=\"2\" y=\"5\" width=\"9\" height=\"8\" fill=\"#3c3b6e\"/><circle cx=\"3.9\" cy=\"6.6\" r=\".55\" fill=\"#fff\"/><circle cx=\"6.5\" cy=\"6.6\" r=\".55\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"6.6\" r=\".55\" fill=\"#fff\"/><circle cx=\"3.9\" cy=\"9\" r=\".55\" fill=\"#fff\"/><circle cx=\"6.5\" cy=\"9\" r=\".55\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"9\" r=\".55\" fill=\"#fff\"/><circle cx=\"3.9\" cy=\"11.399999999999999\" r=\".55\" fill=\"#fff\"/><circle cx=\"6.5\" cy=\"11.399999999999999\" r=\".55\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"11.399999999999999\" r=\".55\" fill=\"#fff\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-fr":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#002654\"/><rect x=\"8.67\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#fff\"/><rect x=\"15.33\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#ce1126\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-it":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#009246\"/><rect x=\"8.67\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#fff\"/><rect x=\"15.33\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#ce2b37\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-es":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#aa151b\"/><rect x=\"2\" y=\"8.5\" width=\"20\" height=\"7\" fill=\"#f1bf00\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-pt":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#d00\"/><rect x=\"2\" y=\"5\" width=\"8\" height=\"14\" fill=\"#060\"/><circle cx=\"10\" cy=\"12\" r=\"3\" fill=\"#ff0\"/><circle cx=\"10\" cy=\"12\" r=\"1.7\" fill=\"#d00\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-nl":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"4.67\" fill=\"#ae1c28\"/><rect x=\"2\" y=\"9.67\" width=\"20\" height=\"4.67\" fill=\"#fff\"/><rect x=\"2\" y=\"14.33\" width=\"20\" height=\"4.67\" fill=\"#21468b\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-be":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#000\"/><rect x=\"8.67\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#fdda24\"/><rect x=\"15.33\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#ef3340\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-pl":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"7\" fill=\"#fff\"/><rect x=\"2\" y=\"12\" width=\"20\" height=\"7\" fill=\"#dc143c\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-ua":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"7\" fill=\"#0057b7\"/><rect x=\"2\" y=\"12\" width=\"20\" height=\"7\" fill=\"#ffd700\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-ie":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#169b62\"/><rect x=\"8.67\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#fff\"/><rect x=\"15.33\" y=\"5\" width=\"6.67\" height=\"14\" fill=\"#ff883e\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-dk":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#c8102e\"/><rect x=\"7.5\" y=\"5\" width=\"3.6\" height=\"14\" fill=\"#fff\"/><rect x=\"2\" y=\"10.2\" width=\"20\" height=\"3.6\" fill=\"#fff\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-se":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#006aa7\"/><rect x=\"7.5\" y=\"5\" width=\"3.6\" height=\"14\" fill=\"#fecc02\"/><rect x=\"2\" y=\"10.2\" width=\"20\" height=\"3.6\" fill=\"#fecc02\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-no":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#ba0c2f\"/><rect x=\"7.5\" y=\"5\" width=\"3.6\" height=\"14\" fill=\"#fff\"/><rect x=\"2\" y=\"10.2\" width=\"20\" height=\"3.6\" fill=\"#fff\"/><rect x=\"8.4\" y=\"5\" width=\"1.8\" height=\"14\" fill=\"#00205b\"/><rect x=\"2\" y=\"11.1\" width=\"20\" height=\"1.8\" fill=\"#00205b\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-fi":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#fff\"/><rect x=\"7.5\" y=\"5\" width=\"3.6\" height=\"14\" fill=\"#002f6c\"/><rect x=\"2\" y=\"10.2\" width=\"20\" height=\"3.6\" fill=\"#002f6c\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-tr":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#e30a17\"/><circle cx=\"9.5\" cy=\"12\" r=\"3.5\" fill=\"#fff\"/><circle cx=\"10.4\" cy=\"12\" r=\"2.8\" fill=\"#e30a17\"/><path d=\"M15.7 12l-2.9.95.02-3.05 1.8 2.47-2.9.95 2.9.95-1.8 2.47-.02-3.05z\" fill=\"#fff\" transform=\"translate(0 -.75)\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-jp":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#fff\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#bc002d\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>","flag-eu":"<g class=\"k swing\" style=\"--o:2px 19px\"><g stroke=\"none\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" fill=\"#039\"/><circle cx=\"12.00\" cy=\"7.60\" r=\".62\" fill=\"#fc0\"/><circle cx=\"14.20\" cy=\"8.19\" r=\".62\" fill=\"#fc0\"/><circle cx=\"15.81\" cy=\"9.80\" r=\".62\" fill=\"#fc0\"/><circle cx=\"16.40\" cy=\"12.00\" r=\".62\" fill=\"#fc0\"/><circle cx=\"15.81\" cy=\"14.20\" r=\".62\" fill=\"#fc0\"/><circle cx=\"14.20\" cy=\"15.81\" r=\".62\" fill=\"#fc0\"/><circle cx=\"12.00\" cy=\"16.40\" r=\".62\" fill=\"#fc0\"/><circle cx=\"9.80\" cy=\"15.81\" r=\".62\" fill=\"#fc0\"/><circle cx=\"8.19\" cy=\"14.20\" r=\".62\" fill=\"#fc0\"/><circle cx=\"7.60\" cy=\"12.00\" r=\".62\" fill=\"#fc0\"/><circle cx=\"8.19\" cy=\"9.80\" r=\".62\" fill=\"#fc0\"/><circle cx=\"9.80\" cy=\"8.19\" r=\".62\" fill=\"#fc0\"/></g><rect class=\"edge\" x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\".6\"/></g>"}
const NAMES = {"gem":{"flow":"button, a","ghost":"button, a","quiet":"button, a","group":"","button":"a","theme":"button","switch":"input[type=checkbox]","field":"","number":"","rating":"input[type=range]","tags":"","code":"input","drop":"label","calendar":"","wizard":"form","choice":"fieldset","grid":"","row":"","stack":"","split":"","cover":"","hero":"","world":"","bar":"","tabs":"","menu":"[popover]","dock":"nav","side":"nav","palette":"dialog","path":"nav","pages":"nav","enso":"button","card":"","badge":"","chip":"","note":"","stat":"","steps":"ol","avatar":"","avatars":"","list":"ul, ol","stone":"","pile":"","journey":"","marquee":"","plans":"","tree":"ul","countdown":"time","media":"","timeline":"ol, ul","chat":"","me":"","compare":"","gallery":"","ring":"","bars":"table","sort":"table","empty":"","carousel":"","drawer":"dialog","banner":"","loader":"","forest":"[gem=world] a","mountain":"[gem=world] a","lighthouse":"[gem=world] a","house":"[gem=world] a","crystals":"[gem=world] a","gate":"[gem=world] a","grove":"[gem=world] a","cairn":"[gem=world] a"},"motion":["rise","fade","unfold","ink","words","draw","left","right","pop","focus","flip","count","cascade","parallax","drift","zoom","tilt","roll","read","breathe","float","turn","ripple","none"],"tone":["yin","yang"]}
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
  en: { menu: 'Menu', theme: 'Switch light and dark', copy: 'Copy', copied: 'Copied', back: 'Back', next: 'Next', top: 'Back to top', news: 'new', less: 'Less', more: 'More', show: 'Show password', remove: 'Remove', close: 'Close', search: 'Search', none: 'Nothing found', compare: 'Move the dividing line', days: 'days', hours: 'hours', minutes: 'min', seconds: 'sec', month: 'Next month', before: 'Previous month' },
  de: { menu: 'Menü', theme: 'Hell und dunkel wechseln', copy: 'Kopieren', copied: 'Kopiert', back: 'Zurück', next: 'Weiter', top: 'Nach oben', news: 'neu', less: 'Weniger', more: 'Mehr', show: 'Passwort zeigen', remove: 'Entfernen', close: 'Schließen', search: 'Suchen', none: 'Nichts gefunden', compare: 'Trennlinie verschieben', days: 'Tage', hours: 'Std.', minutes: 'Min.', seconds: 'Sek.', month: 'Nächster Monat', before: 'Voriger Monat' },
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
const SUN = unit([-.55, .95, .5]), LENS = Math.tan(.29)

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
    view(eye, to, far, shift = 0) {
      const asp = canvas.width / canvas.height || 1, near = Math.max(.5, far - reach * 2 - 6), end = far + reach * 2 + 14
      return times([1 / LENS / asp, 0, 0, 0, 0, 1 / LENS, 0, 0, 0, shift, -(end + near) / (end - near), -1, 0, 0, -2 * end * near / (end - near), 0], look(eye, to))
    },
    // things: [{ mesh, at, scale, turn, burst }]
    draw({ things, eye, to, far, time = 0, sway = 0, touch = [-9, 0, -9, 0], dark, fade, shift = 0, middle = [0, 0, 0] }) {
      const view = this.view(eye, to, far, shift), back = reach * 2.5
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
    const [w, h] = size, tall = w / h < 1.05, cols = tall ? 2 : Math.max(3, Math.min(5, Math.round(w / h * 2.1))), rows = Math.ceil(n / cols); seed = 11
    isles = spots.map((_, i) => {
      if (tall) return [(i % 2 ? 1 : -1) * 1.75, (chance() - .5) * .3, -i * 2.75]
      const r = Math.floor(i / cols), k = r % 2 ? cols - 1 - i % cols : i % cols, last = Math.min(cols, n - r * cols), slip = r && last < cols ? (r % 2 ? -1 : 1) * (cols - last) * .5 : 0
      return [(k - (cols - 1) / 2 + (r === 0 && n < cols ? (cols - n) / 2 : 0) + slip * 0) * 4.3 + (rows > 1 ? (r % 2 ? .5 : -.5) : 0), (chance() - .5) * .5, (rows > 1 ? r * 5.5 : 0) + (k % 2 ? -.75 : .75)]
    })
    // a link names its landmark; the others get those nobody asked for, so nothing repeats before it has to
    const all = Object.keys(MARKS), own = spots.map(a => all.find(m => m === a.getAttribute('gem'))), free = all.filter(m => !own.includes(m)), rest = free.length ? free : all; let taken = 0
    const marks = own.map(m => m || rest[taken++ % rest.length])
    const out = []
    isles.forEach(([x, y, z], i) => {
      const R = 1.5 + chance() * .14, id = i, from = out.length
      lathe(out, x, 0, z, [[0, .02], [R * .55, .02, .98], [R * .9, 0, .98], [R, -.1, .9], [R * .95, -.34, .12], [R * .74, -.95, .1], [R * .42, -1.75, .1], [0, -2.7, .1]], { sides: 15, rough: .13, rot: chance() * 6, id })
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
      const v = sky.view(stand(mid, d), mid, d), all = isles.flatMap(([x, y, z]) => [ndc(v, [x - 1.65, y, z]), ndc(v, [x + 1.65, y, z]), ndc(v, [x, y + 2, z - .7]), ndc(v, [x, y - 1.2, z + 1.65])])
      const [l, r] = span(all.map(p => p[0])), [b, t] = span(all.map(p => p[1])), low = b - 44 / size[1]
      shift = (low + t) / 2 + head; return Math.max(-l, r) < 1 - side * .3 && (tall || t - low < 2 * room - .06)
    }
    follow = false; for (dist = 9; dist < 70 && !fits(dist); dist *= 1.03);
    if (size[0] / size[1] < 1.05) { // on a phone the camera walks along instead of stepping far back
      const all = dist; mid[2] = 0; for (dist = 11; dist < 70; dist += .5) { const [x] = ndc(sky.view(stand([mid[0], .3, -1], dist), [mid[0], .3, -1], dist), [mid[0] + 1.75 + 1.6, 0, 0]); if (x < .98) break }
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
    const want = follow ? [mid[0] + (pos[0] - mid[0]) * .25, .35, pos[2] - 1.1] : [mid[0] + (pos[0] - mid[0]) * .08, 0, mid[2] + (pos[2] - mid[2]) * .12]
    cam = cam ? cam.map((v, i) => v + (want[i] - v) * ease(3.2)) : want
    const eye = stand(cam, dist, lean[0] * .13, PITCH + lean[1] * .06)
    view = sky.draw({
      things: [{ mesh: land }, { mesh: gem, at: [pos[0], pos[1] - (moving ? 0 : dip), pos[2]], scale: [1 - squash * .5, 1 + squash, 1 - squash * .5].map(v => v * 1.4), turn: spin3(turn) }],
      eye, to: cam, far: dist, time, sway: sway(), touch: [route[cur][3], moving ? 0 : dip, over, lift], dark, fade: true, shift, middle: follow ? [mid[0], 0, pos[2] - 2] : mid,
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
  const under = e => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, d = 1.45 / (LENS * dist) * size[1] / 2; pads.forEach((p, i) => { const k = Math.hypot(p[0] - x, (p[1] - y) * 1.3); if (k < d) { d = k; best = i } }); return best }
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

const build = {
  world, stone,
  cover(el) { el.prepend(make(`<span class="gem-sign" aria-hidden="true">${svg('gem')}</span>`)) },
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
  for (const [k, inner] of Object.entries({ field: 'input, select, textarea', number: 'input[type=number]', tags: 'input', drop: 'input[type=file]', ring: 'progress', gallery: 'img', palette: 'a, .gem-found button', world: 'a', cover: 'h1, h2', calendar: 'input[type=date]', wizard: 'fieldset', journey: '.gem-lane > *', pile: ':scope > *', plans: ':scope > *', bars: 'tbody td', sort: 'thead th' })) {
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
  version: '0.6.0', icons: Object.keys(ICONS), names: NAMES, words,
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
