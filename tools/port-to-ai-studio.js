// Ports the chosen mockup (docs/chosen/) into the AI Studio project repo.
// Usage: node tools/port-to-ai-studio.js <path to project repo>
// Markup, class names, ids and copy stay exactly as built; only HTML-to-JSX renames change.
const fs = require('fs');
const path = require('path');
const out = process.argv[2];
if (!out) throw new Error('give the project repo path');
const docs = path.join(__dirname, '..', 'docs');

const pages = [
  { file: 'chosen/index.html', route: 'index.tsx', url: '/', fn: 'DryEyeCheck' },
  { file: 'chosen/results/index.html', route: 'results.tsx', url: '/results', fn: 'Results' },
  { file: 'chosen/booking/index.html', route: 'booking.tsx', url: '/booking', fn: 'Booking' },
  { file: 'chosen/preparation/index.html', route: 'preparation.tsx', url: '/preparation', fn: 'Preparation' },
];

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const ATTR = { class: 'className', for: 'htmlFor', novalidate: 'noValidate', autocomplete: 'autoComplete', fetchpriority: 'fetchPriority', tabindex: 'tabIndex', crossorigin: 'crossOrigin', maxlength: 'maxLength', readonly: 'readOnly' };
const VOID = /^(img|input|br|hr|meta|link|source)$/;

function styleObj(v) {
  const parts = v.split(';').map((x) => x.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(':'); const k = d.slice(0, i).trim(); const val = d.slice(i + 1).trim();
    return `${k.startsWith('--') ? JSON.stringify(k) : camel(k)}: ${JSON.stringify(val)}`;
  });
  return `{{ ${parts.join(', ')} }}`;
}
function tag(src) {
  // src is one opening tag, e.g. <a class="x" href="y" hidden>
  const m = /^<([a-zA-Z0-9]+)([\s\S]*?)\/?>$/.exec(src);
  const name = m[1]; let rest = m[2]; let attrs = '';
  const re = /\s+([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:="([^"]*)")?/g; let a;
  while ((a = re.exec(rest))) {
    let k = a[1]; const v = a[2];
    if (k === 'style') { attrs += ` style=${styleObj(v)}`; continue; }
    if (!/^(data|aria)-/.test(k)) k = ATTR[k] || (k.includes('-') ? camel(k) : k);
    if (v === undefined) attrs += ` ${k}`;
    else if (/^(tabIndex|aria-value(min|max|now))$/.test(k)) attrs += ` ${k}={${Number(v)}}`;
    else if (/[{}]/.test(v) || v.includes('&quot;')) attrs += ` ${k}={${JSON.stringify(v.replace(/&quot;/g, '"').replace(/&amp;/g, '&'))}}`;
    else attrs += ` ${k}="${v}"`;
  }
  return `<${name}${attrs}${VOID.test(name) || /\/>$/.test(src) ? ' />' : '>'}`;
}
function toJsx(html) {
  let s = '';
  const re = /<!--([\s\S]*?)-->|<\/[a-zA-Z0-9]+>|<[a-zA-Z][^>]*>|[^<]+/g; let m;
  while ((m = re.exec(html))) {
    const t = m[0];
    if (t.startsWith('<!--')) s += `{/*${m[1].replace(/\*\//g, '')}*/}`;
    else if (t.startsWith('</')) s += t;
    else if (t.startsWith('<')) s += tag(t);
    else {
      // text: HTML folds a line break into one space, JSX drops it. Keep the space where text touches it.
      let x = t.replace(/[{}]/g, (c) => `{'${c}'}`);
      if (!x.trim()) { s += /\n/.test(x) ? '\n' : x; continue; }
      const lead = /^\s*\n\s*/.test(x), trail = /\s*\n\s*$/.test(x);
      const sl = !lead && /^\s/.test(x), st = !trail && /\s$/.test(x);
      x = x.replace(/\s*\n\s*/g, ' ').trim();
      s += (lead ? '\n{" "}' : sl ? '{" "}' : '') + x + (trail ? '{" "}\n' : st ? '{" "}' : '');
    }
  }
  return s;
}

fs.mkdirSync(path.join(out, 'public/funnel'), { recursive: true });
for (const f of fs.readdirSync(path.join(docs, 'assets'))) fs.copyFileSync(path.join(docs, 'assets', f), path.join(out, 'public/funnel', f));

for (const p of pages) {
  const html = fs.readFileSync(path.join(docs, p.file), 'utf8');
  const title = /<title>([^<]*)<\/title>/.exec(html)[1].replace(/&amp;/g, '&');
  let body = /<body[^>]*>([\s\S]*)<\/body>/.exec(html)[1].replace(/<script[\s\S]*?<\/script>/g, '');
  body = body
    .replace(/(src|href)="(?:\.\.\/)+assets\//g, '$1="/funnel/')
    .replace(/href="(?:\.\.\/)?(results|booking|preparation)\/(#[a-zA-Z]*)?"/g, 'href="/$1$2"')
    .replace(/data-results="results\/"/g, 'data-results="/results"')
    .replace(/href="(?:\.\.\/)(#[a-zA-Z]*)?"/g, 'href="/$1"')
    .replace(/href="#(assess|homeLocal|homeAway|urgent)"/g, 'href="/results#$1"');
  const tsx = `import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { initFunnel } from "../lib/funnel";

const TITLE = ${JSON.stringify(title.replace(' (draft)', ''))};
const FONT = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap";

export const Route = createFileRoute("${p.url}")({
  head: () => ({
    meta: [{ title: TITLE }, { property: "og:title", content: TITLE }],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONT },
    ],
  }),
  component: ${p.fn},
});

function ${p.fn}() {
  useEffect(() => initFunnel(), []);
  return (
    <div className="fx-page fx-v1">
${toJsx(body)}
    </div>
  );
}
`;
  fs.writeFileSync(path.join(out, 'src/routes', p.route), tsx);
  console.log('route', p.route);
}

// ---- styles: one marked block at the end of src/styles.css, scoped under .fx-page
let css = fs.readFileSync(path.join(__dirname, '..', 'src/shared.css'), 'utf8');
const a = css.indexOf('/* ---------- Variation 2'), b = css.indexOf('/* ---------- phones');
// the chosen pages reuse a few blocks first written for variation 2, so the whole sheet is carried over
css = css.replace(/\/\*[\s\S]*?\*\//g, '');
function scope(sel) {
  sel = sel.trim();
  if (sel === ':root' || sel === 'body') return '.fx-page';
  if (sel === 'html') return 'html:has(.fx-page)';
  if (/^\.fx-v\d/.test(sel)) return '.fx-page' + sel;
  if (sel.startsWith('.js-motion ')) return '.js-motion .fx-page ' + sel.slice(11);
  return '.fx-page ' + sel;
}
function walk(src) {
  let res = '', i = 0;
  while (i < src.length) {
    const o = src.indexOf('{', i); if (o < 0) { res += src.slice(i); break; }
    const head = src.slice(i, o);
    let depth = 1, j = o + 1; while (depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
    const inner = src.slice(o + 1, j - 1); const h = head.trim();
    if (h.startsWith('@media')) res += `${head}{${walk(inner)}}`;
    else if (h.startsWith('@')) res += `${head}{${inner}}`;
    else if (h === '*,*::before,*::after') res += '';
    else res += `\n${h.split(',').map(scope).join(',')}{${inner}}`;
    i = j;
  }
  return res;
}
const restore = `
/* The template's reset zeroes what browsers give these elements; the mockup was built on browser defaults. */
:where(.fx-page) :where(ul,ol){margin:1em 0;padding-left:40px}
:where(.fx-page) ul{list-style:disc}
:where(.fx-page) ol{list-style:decimal}
:where(.fx-page) figure{margin:1em 40px}
:where(.fx-page) address{font-style:italic}
:where(.fx-page) a{text-decoration:underline}
:where(.fx-page) fieldset{margin:0 2px;padding:.35em .75em .625em;border:2px groove ThreeDFace;min-width:min-content}
:where(.fx-page) legend{padding:0 2px}
:where(.fx-page) svg{display:inline;vertical-align:baseline}
:where(.fx-page) :where(button,input){font:revert;color:revert;background:revert;border:revert;padding:revert;border-radius:revert;letter-spacing:normal}
:where(.fx-page) summary{cursor:auto}
`;
const BEGIN = '/* ===== fx funnel: begin (ported from lucent-eye-care-funnel-mockups, scoped to .fx-page) ===== */';
const END = '/* ===== fx funnel: end ===== */';
const file = path.join(out, 'src/styles.css');
let cur = fs.readFileSync(file, 'utf8');
const k = cur.indexOf(BEGIN); if (k > -1) cur = cur.slice(0, k).trimEnd() + '\n';
fs.writeFileSync(file, `${cur}\n${BEGIN}\n${restore}${walk(css)}\n.fx-page{min-height:100vh}\n${END}\n`);
console.log('styles written');
