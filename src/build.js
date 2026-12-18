// Writes the static pages into docs/. Run: node src/build.js
const fs = require('fs');
const path = require('path');
const c = require('./content');

const docs = path.join(__dirname, '..', 'docs');
const stamp = Date.now().toString(36);
const write = (rel, text) => {
  const f = path.join(docs, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  // stamp the shared files so browsers never show a page with last push's script or styles
  if (rel.endsWith('.html')) text = text.replace(/(shared\.(?:css|js))"/g, `$1?v=${stamp}"`);
  fs.writeFileSync(f, text);
  console.log('wrote', rel, text.length);
};

const variations = [
  [1, 'Clean and doctor-led', 'Design-led. Photo of Dr. Yee beside the promise, calm white and soft yellow sections, the check sits a short scroll down.'],
  [2, 'Question-first, built to convert', 'Conversion-led. The first question of the check is in the hero, with a sticky button and a sample result further down.'],
  [3, 'Creative, the 10-second prompt', 'The boldest one. A "don\'t blink for 10 seconds" prompt, tap-your-symptoms tiles that start the check, and eye-shaped section edges.'],
];
variations.forEach(([n]) => write(`variation-${n}/index.html`, require(`./templates/v${n}`)()));

const ch = require('./templates/chosen');
const fix = (html, depth) => depth === 1
  ? html.replace(/@@\//g, '')
  : html.replace(/(src|href)="\.\.\//g, '$1="../../').replace(/@@\//g, '../');
write('chosen/index.html', fix(ch.landing(), 1));
['results', 'booking', 'preparation'].forEach((k) => write(`chosen/${k}/index.html`, fix(ch[k](), 2)));

['shared.css', 'shared.js'].forEach((f) => write(f, fs.readFileSync(path.join(__dirname, f), 'utf8')));
write('.nojekyll', '');
write('robots.txt', 'User-agent: *\nDisallow: /\n');

const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap" rel="stylesheet">
<style>
body{margin:0;font-family:"Be Vietnam Pro",system-ui,sans-serif;background:#FAFAF8;color:#15171E;line-height:1.6}
main{max-width:920px;margin:0 auto;padding:48px 24px 80px}
h1{font-size:34px;line-height:1.15;letter-spacing:-.02em;margin:24px 0 8px}h2{font-size:22px;margin:40px 0 12px}
.lg{height:46px;width:auto}.muted{color:#555A64}
.card{display:block;background:#fff;border:1px solid #DCDEE3;border-radius:12px;padding:22px 24px;margin:14px 0;text-decoration:none;color:inherit}
.card:hover{border-color:#15171E}.card strong{display:block;font-size:19px}
.sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px}
.sw div{border:1px solid #DCDEE3;border-radius:10px;overflow:hidden;font-size:13px;background:#fff}.sw span{display:block;height:64px}.sw p{margin:8px 10px}
.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.ph img{width:100%;height:150px;object-fit:cover;border-radius:10px;display:block}
.ph figure{margin:0}.ph figcaption{font-size:13px;margin-top:6px}
li{margin:6px 0}
</style>
</head>
<body><main>
${body}
</main></body></html>
`;

write('index.html', page('Dry Eye Check: three drafts | Lucent Family Eye Care', `
<img class="lg" src="assets/lucent-logo.png" alt="Lucent Family Eye Care">
<h1>Dry Eye Check: three drafts</h1>
<p class="muted">Working drafts of the first page of the funnel, for review. Same facts and the same check in each; the design differs. The quiz questions and results are temporary until Dr. Yee writes hers.</p>
${variations.map(([n, name, d]) => `<a class="card" href="variation-${n}/"><strong>Variation ${n}: ${name}</strong>${d}</a>`).join('\n')}
<a class="card" href="brand-board/"><strong>Brand board</strong>Colours, type, logo, photos and the copy rules these drafts follow.</a>
<h2>The chosen design: the full funnel</h2>
<p class="muted">Variation 1 was chosen on 18-Dec. These four pages carry it through the whole funnel. Take the check on the first page to move through them.</p>
<a class="card" href="chosen/"><strong>1. Dry Eye Check</strong>The landing page. Finishing the check opens your result.</a>
<a class="card" href="chosen/results/#assess"><strong>2. Your Results</strong>Four versions, switchable from the grey bar at the bottom of the page.</a>
<a class="card" href="chosen/booking/"><strong>3. Assessment booking</strong>Reservation terms with a checkbox, then the calendar.</a>
<a class="card" href="chosen/preparation/"><strong>4. Preparation</strong>What to expect and how to prepare.</a>
<h2>Still to come</h2>
<ul><li>Dr. Yee's own questions, results and video.</li><li>Real reviews, only if her college allows them in advertising.</li></ul>
`));

const sw = [['#E3C64C', 'Lucent gold', 'Buttons only'], ['#CA9D2F', 'Deep gold', 'Button hover, stars'], ['#15171E', 'Charcoal', 'Text, dark bands'], ['#FAFAF8', 'Warm white', 'Page ground'], ['#FBF3D5', 'Light yellow', 'Tinted sections'], ['#F1F2F4', 'Light grey', 'Quiet sections']];
const ph = [['dr-yee-portrait.jpg', 'Dr. Yee (from her page on lucenteyecare.com). Please confirm.'], ['exam-room.jpg', 'Exam room'], ['storefront.jpg', 'Storefront'], ['diagnostic-room.jpg', 'Imaging room (not used yet)'], ['clinic-interior.jpg', 'Interior (not used yet)']];
write('brand-board/index.html', page('Brand board | Lucent Family Eye Care', `
<p><a href="../">Back to the drafts</a></p>
<img class="lg" src="../assets/lucent-logo.png" alt="Lucent Family Eye Care">
<h1>Brand board</h1>
<p class="muted">Colours and type come from the brand kit in the roadmap, which was pulled from lucenteyecare.com. Treat them as inferred from the site until Dr. Yee confirms.</p>
<h2>Colours</h2>
<div class="sw">${sw.map((s) => `<div><span style="background:${s[0]}"></span><p><strong>${s[1]}</strong><br>${s[0]}<br>${s[2]}</p></div>`).join('')}</div>
<h2>Type</h2>
<p style="font-weight:800;font-size:34px;letter-spacing:-.02em;line-height:1.15;margin:0">Be Vietnam Pro 800 for headings</p>
<p>Be Vietnam Pro 400 for body text. Plain, warm and easy to read.</p>
<h2>Photos</h2>
<p class="muted">Real photos from the clinic's own website only. No stock and nothing generated. Photos showing patients were left out.</p>
<div class="ph">${ph.map((x) => `<figure><img src="../assets/${x[0]}" alt=""><figcaption>${x[1]}</figcaption></figure>`).join('')}</div>
<h2>Voice and copy rules</h2>
<ul>
<li>Warm, direct, practical. Educational, not salesy. Dr. Yee's own face and expertise forward.</li>
<li>Never promise a cure and never diagnose. Always point to an assessment with Dr. Yee. Results vary.</li>
<li>No discount wording of any kind.</li>
<li>No package prices on public pages unless Dr. Yee approves it.</li>
<li>Anyone reporting eye pain or a sudden change in vision is told to be seen promptly, with no offer shown.</li>
<li>Reviews stay as marked placeholders until her college allows them in advertising.</li>
</ul>
<h2>Clinic facts used</h2>
<ul><li>${c.clinic.name}, ${c.clinic.address}</li><li>${c.clinic.phone}</li><li>${c.clinic.hours.map((h) => h.join(': ')).join('; ')}</li><li>${c.clinic.langs}</li></ul>
`));
