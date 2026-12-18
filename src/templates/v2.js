// Variation 2: conversion-led and textured. The hero is step one of the check.
// Texture: gland lines, because the assessment shows patients a photo of the oil glands
// in their eyelids. Job: action anchors only (hero, what you get, final CTA).
// Extras: proof strip, sample result, no-pressure promise.
const p = require('../parts');
const { c, esc, img } = p;

module.exports = () => `${p.head(2, 'Question-first, built to convert')}<main>
<div class="fx-tx fx-hero2">
${p.header()}
<section>
  <div class="fx-w fx-hero2-grid">
    <div>
      <p class="fx-doc-chip"><img src="${c.img.doctor.src}" width="88" height="88" alt="">${esc(c.clinic.doctor)}, ${esc(c.clinic.role)} · ${esc(c.clinic.area)}</p>
      <p class="fx-pre">${esc(c.hero.pre)}</p>
      <h1>${esc(c.hero.h1)}</h1>
      <p class="fx-sub">${esc(c.hero.sub)}</p>
      <ul class="fx-ticks">
        <li>Your result shows on screen, no email needed</li>
        <li>From the doctor who treats dry eye herself</li>
        <li>For education only, not a diagnosis</li>
      </ul>
    </div>
    <div>
      ${p.quiz('v2')}
      <p class="fx-trust fx-center">${esc(c.hero.trust)}</p>
      <p class="fx-terms fx-center">${esc(c.hero.terms)}</p>
    </div>
  </div>
</section>
</div>

<div class="fx-band" role="region" aria-label="At a glance">
  <div class="fx-w">
    <ul>
      <li>Doctor-led care</li><li>7 questions, about 60 seconds</li><li>Result on screen right away</li><li>${esc(c.clinic.langs)}</li>
    </ul>
  </div>
</div>

<section class="fx-sec fx-base">
  <div class="fx-w fx-center">
    <h2>How it works</h2>
    <div class="fx-cards3">
      ${c.steps.map((s, i) => `<div class="fx-card rv"><p class="fx-num">${i + 1}</p><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('\n      ')}
    </div>
    <div class="fx-sec-cta">${p.cta()}</div>
  </div>
</section>

<section class="fx-sec fx-tx" style="background:var(--fx-yellow)">
  <div class="fx-w fx-get-grid">
    <div>
      <h2>What you get</h2>
      <div class="fx-get-list">
        ${c.get.map((g) => `<div class="fx-card rv"><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p></div>`).join('\n        ')}
      </div>
      <div class="fx-sec-cta" style="margin-top:32px">${p.cta()}</div>
    </div>
    <div class="fx-sample rv" aria-label="Sample result">
      <p class="fx-ph">Sample result</p>
      <h3>${esc(c.quiz.results.assess.h)}</h3>
      <p>You told us you notice: burning or stinging, tired eyes after screens.</p>
      <div class="fx-bar"></div><div class="fx-bar s"></div>
      <p>Next step: reserve a Dry Eye Assessment with Dr. Yee, or start at home.</p>
    </div>
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w">
    <div class="fx-promise rv">
      <h2>${esc(c.promise.h)}</h2>
      <ul class="fx-ticks">
        ${c.promise.items.map((x) => `<li>${esc(x)}</li>`).join('\n        ')}
      </ul>
      <div class="fx-sec-cta" style="margin-top:32px">${p.cta()}</div>
    </div>
  </div>
</section>

<section class="fx-sec fx-greyb">
  <div class="fx-w fx-center">
    <h2>What patients say</h2>
    ${p.reviews()}
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-center">
    <h2>Questions, answered</h2>
    ${p.faq()}
  </div>
</section>

<section class="fx-sec fx-dark fx-tx" id="fx-final">
  <div class="fx-w fx-center">
    <h2>${esc(c.final.h)}</h2>
    <p class="fx-lede">${esc(c.final.p)}</p>
    <div class="fx-cta"><a class="fx-btn fx-pulse" href="#check">${esc(c.hero.cta)}</a><p class="fx-terms">${esc(c.hero.terms)}</p></div>
  </div>
</section>
</main>
${p.footer()}
<div id="fx-sticky"><div class="fx-w"><p>The 60-second Dry Eye Check</p>${p.cta()}</div></div>
${p.foot()}`;
