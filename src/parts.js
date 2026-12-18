// Shared HTML blocks used by every variation.
const c = require('./content');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (i, attrs = '') => `<img src="${i.src}" width="${i.w}" height="${i.h}" alt="${esc(i.alt)}" ${attrs}>`;

const head = (n, name) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Variation ${n}: ${esc(name)} | Dry Eye Check draft</title>
<link rel="icon" href="../assets/lucent-logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../shared.css">
</head>
<body class="fx-v${n}">
`;

const foot = () => `<script src="../shared.js" defer></script>
</body>
</html>
`;

const header = () => `<header class="fx-head">
  <div class="fx-w fx-head-in">
    ${img(c.img.logo, 'class="fx-logo" fetchpriority="high"')}
    <p class="fx-head-loc">${esc(c.clinic.area)}</p>
  </div>
</header>`;

const cta = (label = c.hero.cta, id = '') => `<a class="fx-btn" href="#check"${id ? ` id="${id}"` : ''}>${esc(label)}</a>`;

const ctaStack = (id = '') => `<div class="fx-cta">
  ${cta(c.hero.cta, id)}
  <p class="fx-trust">${esc(c.hero.trust)}</p>
  <p class="fx-terms">${esc(c.hero.terms)}</p>
</div>`;

const opt = (q, o) => {
  const type = q.type === 'multi' ? 'checkbox' : 'radio';
  return `<label class="fx-opt"><input type="${type}" name="${q.id}" value="${o[0]}"><span>${esc(o[1])}</span></label>`;
};

const quiz = (key) => {
  const qs = c.quiz.questions;
  const r = c.quiz.results;
  const res = (k, x) => `<div class="fx-res" data-res="${k}" hidden>
        <h3 class="fx-res-h" tabindex="-1">${esc(x.h)}</h3>
        <p class="fx-res-sum"></p>
        <p>${esc(x.p)}</p>
        ${x.note ? `<p class="fx-res-note">${esc(x.note)}</p>` : ''}
        ${x.cta ? `<p class="fx-res-cta"><a class="fx-btn" href="#" data-draft>${esc(x.cta)}</a></p>
        <p class="fx-draft-note" hidden>${esc(x.draft)}</p>` : `<p class="fx-res-cta"><a class="fx-btn" href="tel:${c.clinic.tel}">Call ${esc(c.clinic.phone)}</a></p>`}
      </div>`;
  return `<div class="fx-quiz" id="check" data-quiz data-key="${key}">
    <div class="fx-quiz-top">
      <p class="fx-quiz-title">${esc(c.quiz.title)}</p>
      <p class="fx-temp">Temporary</p>
    </div>
    <div class="fx-quiz-body">
      <div class="fx-prog" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="0"><span class="fx-prog-fill"></span></div>
      <p class="fx-step">Question <span class="fx-step-n">1</span> of ${qs.length}</p>
      <form class="fx-quiz-form" novalidate>
      ${qs.map((q, i) => `<fieldset class="fx-q${i === 0 ? ' is-on' : ''}" data-type="${q.type}" data-id="${q.id}">
        <legend>${esc(q.q)}</legend>
        ${q.hint ? `<p class="fx-hint">${esc(q.hint)}</p>` : ''}
        <div class="fx-opts">${q.options.map((o) => opt(q, o)).join('')}</div>
      </fieldset>`).join('\n      ')}
      </form>
      <div class="fx-quiz-nav">
        <button type="button" class="fx-back" hidden>Back</button>
        <button type="button" class="fx-btn fx-next" disabled>Next</button>
      </div>
      <noscript><p class="fx-noscript">The check needs JavaScript. You can also call or text the clinic at <a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a>.</p></noscript>
    </div>
    <div class="fx-quiz-out" aria-live="polite" hidden>
      <p class="fx-res-kicker">Your result</p>
      ${res('urgent', r.urgent)}
      ${res('assess', r.assess)}
      ${res('homeLocal', r.homeLocal)}
      ${res('homeAway', r.homeAway)}
      <p class="fx-res-disc">This is not a diagnosis. Only an eye exam can tell you what is causing your symptoms. Results vary.</p>
      <form class="fx-kit" novalidate>
        <h4>${esc(c.quiz.kit.h)}</h4>
        <p>${esc(c.quiz.kit.p)}</p>
        <div class="fx-kit-row">
          <label><span>First name</span><input type="text" name="first_name" autocomplete="given-name" required></label>
          <label><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
        </div>
        <p class="fx-kit-err" role="alert" hidden>Please add your first name and a valid email address.</p>
        <button type="submit" class="fx-btn fx-btn-ghost">${esc(c.quiz.kit.cta)}</button>
        <p class="fx-kit-consent">${esc(c.quiz.kit.consent)}</p>
      </form>
      <p class="fx-kit-ok" role="status" hidden>${esc(c.quiz.kit.ok)} <span class="fx-draft-inline">Draft: nothing is sent yet.</span></p>
      <p><button type="button" class="fx-restart">Start over</button></p>
    </div>
  </div>`;
};

const sil = '<span class="fx-avatar-sil" aria-hidden="true"><svg viewBox="0 0 44 44" focusable="false"><circle cx="22" cy="17" r="8"/><path d="M5 44c0-9.9 7.6-17 17-17s17 7.1 17 17z"/></svg></span>';
const stars = '<span class="fx-stars" aria-label="Five stars">★★★★★</span>';
const reviewText = [
  'Paste a real, cleared patient review here. Ideally it mentions how long they had lived with dry eyes, what the assessment showed them and how they felt about the visit with Dr. Yee.',
  'Paste a real, cleared patient review here. Ideally from someone who had only been told to use drops, and what it was like to see the images of their own eyelid glands.',
  'Paste a real, cleared patient review here. Ideally it mentions the clinic, the staff and that Dr. Yee explained each option in plain language before any decision.',
];
const reviews = () => `<!-- Placeholder reviews. Nothing here is real. Do not invent a reviewer, a name, a rating, a count or quote text.
     Replace each card with a real, cleared review (name, role, source) once the client's college allows reviews in advertising. -->
<div class="fx-reviews">
  ${reviewText.map((t) => `<article class="fx-review">
    <p class="fx-ph">PLACEHOLDER</p>
    ${stars}
    <div class="fx-review-who">${sil}<div><p class="fx-review-name">[Reviewer name]</p><p class="fx-review-role">[Patient, area] · [time ago]</p></div></div>
    <p class="fx-review-text">${t}</p>
  </article>`).join('\n  ')}
</div>
<p class="fx-ph-note">Names, ratings and text above are placeholders, not real reviews. Real reviews go here only if Dr. Yee's college allows them in advertising.</p>`;

const faq = () => `<div class="fx-faqs">
  ${c.faq.map((f) => `<details class="fx-faq"><summary>${esc(f[0])}</summary><div class="fx-faq-a"><div><p>${esc(f[1])}</p></div></div></details>`).join('\n  ')}
</div>`;

const video = () => `<div class="fx-video" role="img" aria-label="Placeholder for a short video from Dr. Yee">
  <span class="fx-video-play" aria-hidden="true"></span>
  <p><strong>Video from Dr. Yee goes here</strong><br>Not recorded yet. A short clip of her explaining dry eye and the assessment.</p>
</div>`;

const hours = () => `<dl class="fx-hours">${c.clinic.hours.map((h) => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>`;

const footer = () => `<footer class="fx-foot">
  <div class="fx-w fx-foot-in">
    <div>
      <p class="fx-foot-name">${esc(c.clinic.name)}</p>
      <p>${esc(c.clinic.address)}</p>
      <p><a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a></p>
    </div>
    <p class="fx-foot-disc">This page and the Dry Eye Check are for education only and do not replace an eye exam or personal medical advice. Results vary. If you have eye pain or a sudden change in vision, seek care promptly.</p>
  </div>
</footer>`;

module.exports = { c, esc, img, head, foot, header, cta, ctaStack, quiz, reviews, faq, video, hours, footer };
