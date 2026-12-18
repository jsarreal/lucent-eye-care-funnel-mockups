// Variation 3: creative. Its own section formats, eye-themed outline shapes in deep gold,
// one signature edge (an eyelid arc) at the two strongest colour shifts, three brush strokes.
// Extras: the 10-second prompt, symptom tiles that start the check, loop-versus-path explainer.
const p = require('../parts');
const { c, esc, img } = p;

// One icon family: iris, eye outline, tear drop. Outline only, one stroke weight.
const iris = (style, cls = 'd', op = 0.3) => `<svg class="${cls}" style="${style}" viewBox="0 0 240 240"><g class="fx-sc s" opacity="${op}"><circle cx="120" cy="120" r="116"/><circle cx="120" cy="120" r="70"/><circle cx="120" cy="120" r="28"/>${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI; const x = (r) => (120 + r * Math.cos(a)).toFixed(1); const y = (r) => (120 + r * Math.sin(a)).toFixed(1); return `<path d="M${x(78)} ${y(78)}L${x(108)} ${y(108)}"/>`; }).join('')}</g></svg>`;
const eye = (style, op = 0.3) => `<svg class="d" style="${style}" viewBox="0 0 300 150"><g class="fx-sc" opacity="${op}"><path d="M6 75Q150 -45 294 75Q150 195 6 75Z"/><circle cx="150" cy="75" r="44"/></g></svg>`;
const drop = (style, op = 0.3) => `<svg class="d" style="${style}" viewBox="0 0 100 140"><path class="fx-sc" opacity="${op}" d="M50 6C50 6 8 62 8 92a42 42 0 0 0 84 0C92 62 50 6 50 6Z"/></svg>`;
const geo = (...s) => `<div class="fx-geo" aria-hidden="true">${s.join('')}</div>`;
// Edge: eyelid arc. One curve, so the path is static (nothing is randomised at load).
const arc = (next) => `<div class="fx-sep" style="--nx:${next}" aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path class="nx" d="M0 100V74Q720 -34 1440 74V100Z"/><path class="edge" d="M0 74Q720 -34 1440 74"/></svg></div>`;

const dots = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI - Math.PI / 2; return `<circle class="fx-blink-dot" cx="${(100 + 92 * Math.cos(a)).toFixed(1)}" cy="${(100 + 92 * Math.sin(a)).toFixed(1)}" r="5"/>`; }).join('');
const tiles = c.quiz.questions[0].options;

module.exports = () => `${p.head(3, 'Creative, the 10-second prompt')}${p.header()}
<main>
<section class="fx-sec fx-hero3">
  ${geo(drop('--d:-30px;left:2%;bottom:120px;width:70px;height:98px'), eye('--d:40px;right:-60px;top:-30px;width:300px;height:150px', 0.26))}
  <div class="fx-w fx-hero3-grid">
    <div>
      <p class="fx-pre">${esc(c.hero.pre)}</p>
      <h1>Find your next step for dry eyes in <mark class="fx-hl">60 seconds.</mark></h1>
      <p class="fx-sub">${esc(c.hero.sub)}</p>
      ${p.ctaStack('fx-hero-cta')}
    </div>
    <div>
      <div class="fx-blink" data-blink>
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="fx-sc" cx="100" cy="100" r="78" opacity=".55"/>${dots}</svg>
        <div class="fx-blink-in">
          <p class="fx-blink-k">Try it: 10 seconds</p>
          <p class="fx-blink-n">Don't blink</p>
          <button type="button" class="fx-blink-go" hidden>Start</button>
        </div>
      </div>
      <p class="fx-blink-msg" role="status" hidden>Wanted to blink before the end? Plenty of people with dry eyes do. It is only a prompt, not a test.</p>
    </div>
  </div>
  ${arc('var(--fx-ink)')}
</section>

<section class="fx-sec fx-dark">
  ${geo(iris('--d:50px;right:-70px;top:40px;width:260px;height:260px', 'd', 0.3))}
  <div class="fx-w">
    <h2>Sound familiar?</h2>
    <p class="fx-lede">Tap what you notice most days. The check starts with your picks.</p>
    <div class="fx-tiles">
      ${tiles.map((t) => `<button type="button" class="fx-tile" data-v="${t[0]}" aria-pressed="false">${esc(t[1])}</button>`).join('\n      ')}
    </div>
    <div class="fx-tiles-cta">${p.cta('Check these in 60 seconds')}<p class="fx-tiles-count" aria-live="polite">Tap any that sound like you.</p></div>
  </div>
</section>

<section class="fx-sec fx-warmb">
  ${geo(drop('--d:40px;right:4%;top:70px;width:80px;height:112px'))}
  <div class="fx-w">
    <h2>Step off the loop and <mark class="fx-hl">see what is going on.</mark></h2>
    <p class="fx-lede">${esc(c.problem.p2)}</p>
    <div class="fx-lp">
      <div class="fx-loop rv" role="img" aria-label="The usual loop: drops, relief for a while, dry again, more drops">
        <span>Drops</span><span>Relief for a while</span><span>Dry again</span><span>More drops</span><em>The usual<br>loop</em>
      </div>
      <div class="rv">
        <p class="fx-kicker">A different path <span class="fx-temp" style="margin-left:8px">Wording to confirm</span></p>
        <ol class="fx-path">
          ${c.assess.steps.map((s) => `<li><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-center">
    <h2>Seven questions. Your result, right away.</h2>
    <p class="fx-lede">No email needed to see it.</p>
    <div class="fx-quiz3">${p.quiz('v3')}</div>
  </div>
</section>

<section class="fx-sec" style="background:var(--fx-yellow)">
  ${geo(eye('--d:-40px;left:-80px;top:30px;width:280px;height:140px', 0.28))}
  <div class="fx-w">
    <h2>Who you will see</h2>
    <div class="fx-bento">
      <div class="fx-bt fx-bt-photo rv">${img(c.img.doctor, 'loading="lazy"')}<p>${esc(c.clinic.doctor)}, ${esc(c.clinic.role)}</p></div>
      <div class="fx-bt fx-bt-say rv"><h3>${esc(c.meet.h)}</h3><p>${esc(c.meet.p)}</p></div>
      <div class="fx-bt fx-bt-lang rv"><small>We speak</small><strong>${esc(c.clinic.langs)}</strong></div>
      <div class="fx-bt fx-bt-where rv">${img(c.img.store, 'loading="lazy"')}<p>${esc(c.clinic.address)}</p></div>
      <div class="fx-bt fx-bt-video rv">${p.video()}</div>
      <div class="fx-bt fx-bt-hours rv"><small>Hours</small>${p.hours()}</div>
    </div>
  </div>
</section>

<section class="fx-sec fx-greyb">
  <div class="fx-w">
    <h2>What patients say</h2>
    ${p.reviews()}
  </div>
</section>

<section class="fx-sec fx-warmb fx-has-sep">
  ${geo(drop('--d:30px;left:3%;bottom:150px;width:64px;height:90px'))}
  <div class="fx-w">
    <h2>Questions, answered</h2>
    ${p.faq()}
    <p class="fx-still fx-center">Still wondering? The check takes about a minute.</p>
  </div>
  ${arc('var(--fx-ink)')}
</section>

<section class="fx-sec fx-dark" id="fx-final">
  ${geo(iris('--d:-40px;left:-90px;bottom:-60px;width:280px;height:280px', 'd', 0.3))}
  <div class="fx-w fx-center">
    <h2>Find out <mark class="fx-hl">where you stand.</mark></h2>
    <ol class="fx-stepper"><li>Answer 7 questions</li><li>See your result</li><li>Choose how to start</li></ol>
    <div class="fx-cta">${p.cta()}<p class="fx-terms">${esc(c.hero.terms)}</p></div>
  </div>
</section>
</main>
${p.footer()}
${p.foot()}`;
