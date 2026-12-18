// Variation 1: design-led. Clean and untextured, three surfaces, straight edges.
// Hero: photo-led split. Extras: fact strip, meet Dr. Yee, location and hours.
const p = require('../parts');
const { c, esc, img } = p;

module.exports = () => `${p.head(1, 'Clean and doctor-led')}${p.header()}
<main>
<section class="fx-hero1">
  <div class="fx-w fx-hero1-grid">
    <div class="fx-hero1-copy">
      <p class="fx-pre">${esc(c.hero.pre)}</p>
      <h1>${esc(c.hero.h1)}</h1>
      <p class="fx-sub">${esc(c.hero.sub)}</p>
      ${p.ctaStack('fx-hero-cta')}
    </div>
    <figure class="fx-hero1-photo">
      ${img(c.img.doctor, 'fetchpriority="high"')}
      <figcaption>${esc(c.clinic.doctor)}, ${esc(c.clinic.role)}</figcaption>
    </figure>
  </div>
</section>

<section class="fx-strip fx-tint" aria-label="At a glance">
  <div class="fx-w">
    <ul>
      <li><strong>Doctor-led</strong>Dr. Yee assesses and treats you herself</li>
      <li><strong>About 60 seconds</strong>7 questions, result on screen</li>
      <li><strong>${esc(c.clinic.area)}</strong>612 West 58th Avenue</li>
      <li><strong>Four languages</strong>${esc(c.clinic.langs)}</li>
    </ul>
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-prob-grid">
    <figure class="fx-prob-photo rv">${img(c.img.exam, 'loading="lazy"')}</figure>
    <div class="fx-prob-copy rv">
      <h2>${esc(c.problem.h)}</h2>
      <p>${esc(c.problem.p1)}</p>
      <p class="fx-pivot">${esc(c.problem.p2)}</p>
    </div>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w fx-check-grid">
    <div class="rv">
      <h2>How the Dry Eye Check works</h2>
      <ol class="fx-steps">
        ${c.steps.map((s) => `<li><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('\n        ')}
      </ol>
    </div>
    ${p.quiz('v1')}
  </div>
</section>

<section class="fx-sec fx-dark">
  <div class="fx-w">
    <p class="fx-kicker">The Dry Eye Assessment <span class="fx-temp" style="color:#C9CBD1;border-color:#C9CBD1;margin-left:8px">Wording to confirm</span></p>
    <h2>${esc(c.assess.h)}</h2>
    <p class="fx-lede">${esc(c.assess.p)}</p>
    <ol class="fx-spc">
      ${c.assess.steps.map((s) => `<li class="rv"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-meet-grid">
    <div class="rv">${p.video()}</div>
    <div class="rv">
      <p class="fx-kicker">Meet ${esc(c.clinic.doctor)}</p>
      <h2>${esc(c.meet.h)}</h2>
      <p class="fx-lede">${esc(c.meet.p)}</p>
      <ul class="fx-facts">
        ${c.meet.facts.map((f) => `<li><strong>${esc(f[0])}</strong>${esc(f[1])}</li>`).join('')}
      </ul>
      <div class="fx-sec-cta" style="margin-top:32px">${p.cta()}</div>
    </div>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w fx-center">
    <h2>What patients say</h2>
    ${p.reviews()}
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-loc-grid">
    <div class="fx-loc-photo rv">${img(c.img.store, 'loading="lazy"')}</div>
    <div class="fx-loc-copy rv">
      <h2>Find us in Marpole</h2>
      <address>${esc(c.clinic.address)}<br><a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a></address>
      ${p.hours()}
      <p style="margin-top:24px"><a class="fx-btn fx-btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=Lucent+Family+Eye+Care+612+West+58th+Avenue+Vancouver" rel="noopener">Get directions</a></p>
    </div>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w fx-center">
    <h2>Questions, answered</h2>
    ${p.faq()}
  </div>
</section>

<section class="fx-sec fx-dark" id="fx-final">
  <div class="fx-w fx-center">
    <h2>${esc(c.final.h)}</h2>
    <p class="fx-lede">${esc(c.final.p)}</p>
    <div class="fx-cta">${p.cta()}<p class="fx-terms">${esc(c.hero.terms)}</p></div>
  </div>
</section>
</main>
${p.footer()}
${p.foot()}`;
