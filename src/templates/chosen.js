// The chosen design (Variation 1) carried across the whole funnel:
// landing (the check) -> results -> booking -> preparation.
// Pages are written with "../" paths and "@@/" links between funnel pages; build.js fixes both per depth.
const p = require('../parts');
const v1 = require('./v1');
const { c, esc, img } = p;
const r = c.quiz.results;

const top = (title) => p.head(1, 'x').replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | Lucent Family Eye Care (draft)</title>`) + p.header();
const end = () => `${p.footer()}\n${p.foot()}`;

const landing = () => v1()
  .replace(/<title>[^<]*<\/title>/, '<title>The 60-second Dry Eye Check | Lucent Family Eye Care (draft)</title>')
  .replace('data-key="v1"', 'data-key="chosen" data-results="@@/results/"');

const spc = () => `<ol class="fx-spc fx-spc-light">
      ${c.assess.steps.map((s) => `<li><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('\n      ')}
    </ol>`;

const products = (lead) => `<div class="fx-prod">
      <p class="fx-lede">${esc(lead)}</p>
      <div class="fx-cards3">
        ${[1, 2, 3].map((n) => `<div class="fx-card"><p class="fx-ph">Placeholder</p><h3>[At-home bundle ${n}]</h3><p>[Name, what is in it and who it suits, from the online shop.]</p><p style="margin-top:16px"><a class="fx-btn fx-btn-ghost" href="#" data-draft>See this bundle</a></p><p class="fx-draft-note" hidden>Draft: links to the online shop once the bundles are set up.</p></div>`).join('\n        ')}
      </div>
    </div>`;

const results = () => `${top('Your Dry Eye Check result')}
<main data-results data-key="chosen">
<section class="fx-sec fx-res-hero">
  <div class="fx-w fx-narrow">
    <p class="fx-kicker">Your Dry Eye Check result</p>

    <div class="fx-rp" data-res="none">
      <h1>Take the check to see your result.</h1>
      <p class="fx-sub">It is 7 questions and takes about a minute.</p>
      <div class="fx-cta"><a class="fx-btn" href="@@/#check">${esc(c.hero.cta)}</a></div>
    </div>

    <div class="fx-rp" data-res="urgent" hidden>
      <h1>${esc(r.urgent.h)}</h1>
      <p class="fx-sub">${esc(r.urgent.p)}</p>
      <div class="fx-cta"><a class="fx-btn" href="tel:${c.clinic.tel}">Call ${esc(c.clinic.phone)}</a></div>
    </div>

    <div class="fx-rp" data-res="assess" hidden>
      <h1>${esc(r.assess.h)}</h1>
      <p class="fx-res-sum"></p>
      <p class="fx-sub">${esc(r.assess.p)}</p>
      <div class="fx-cta"><a class="fx-btn" href="@@/booking/">${esc(r.assess.cta)}</a>
      <p class="fx-terms">Reserved with a fee equal to our adult eye exam fee, credited toward any package.</p></div>
    </div>

    <div class="fx-rp" data-res="homeLocal" hidden>
      <h1>${esc(r.homeLocal.h)}</h1>
      <p class="fx-res-sum"></p>
      <p class="fx-sub">${esc(r.homeLocal.p)}</p>
    </div>

    <div class="fx-rp" data-res="homeAway" hidden>
      <h1>${esc(r.homeAway.h)}</h1>
      <p class="fx-res-sum"></p>
      <p class="fx-sub">${esc(r.homeAway.p)}</p>
    </div>
    <p class="fx-res-disc" data-not="none">This is not a diagnosis. Only an eye exam can tell you what is causing your symptoms. Results vary.</p>
  </div>
</section>

<section class="fx-sec fx-tint" data-only="assess" hidden>
  <div class="fx-w">
    <h2>What happens at your assessment</h2>
    ${spc()}
    <div class="fx-plan">
      <p class="fx-kicker">A plan to ask about <span class="fx-temp" style="margin-left:8px">Wording to confirm</span></p>
      <h3>Comprehensive Dry Eye Relief</h3>
      <p>Dr. Yee's most complete plan, combining in-clinic sessions with care at home. Whether it suits you is something she works out with you at the assessment, once she has seen your eyes.</p>
    </div>
    <div class="fx-sec-cta"><a class="fx-btn" href="@@/booking/">${esc(r.assess.cta)}</a></div>
  </div>
</section>

<section class="fx-sec fx-tint" data-only="homeLocal homeAway" hidden>
  <div class="fx-w">
    <h2>At-home dry eye care</h2>
    ${products('Product bundles Dr. Yee recommends, from our online shop.')}
  </div>
</section>

<section class="fx-sec fx-base" data-only="homeLocal" hidden>
  <div class="fx-w fx-narrow">
    <h2>Nearby? You can also see it for yourself.</h2>
    <p class="fx-lede">At a Dry Eye Assessment, Dr. Yee photographs the oil glands in your eyelids and shows you what she sees.</p>
    <div class="fx-sec-cta" style="margin-top:28px"><a class="fx-btn fx-btn-ghost" href="@@/booking/">${esc(r.assess.cta)}</a></div>
  </div>
</section>

<section class="fx-sec fx-base" data-only="assess" hidden>
  <div class="fx-w fx-narrow">
    <h2>Prefer to start at home?</h2>
    <p class="fx-lede">That is fine too. A simple daily routine with the right products is a sensible place to begin.</p>
    <p style="margin-top:24px"><a class="fx-btn fx-btn-ghost" href="#" data-draft>See at-home dry eye products</a></p>
    <p class="fx-draft-note" hidden>Draft: links to the online shop once the bundles are set up.</p>
  </div>
</section>

<section class="fx-sec fx-dark" data-only="assess homeLocal homeAway" hidden>
  <div class="fx-w fx-narrow">
    <form class="fx-kit fx-kit-page" novalidate>
      <h2>${esc(c.quiz.kit.h)}</h2>
      <p class="fx-lede">${esc(c.quiz.kit.p)}</p>
      <div class="fx-kit-row">
        <label><span>First name</span><input type="text" name="first_name" autocomplete="given-name" required></label>
        <label><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
      </div>
      <p class="fx-kit-err" role="alert" hidden>Please add your first name and a valid email address.</p>
      <button type="submit" class="fx-btn">${esc(c.quiz.kit.cta)}</button>
      <p class="fx-kit-consent">${esc(c.quiz.kit.consent)}</p>
    </form>
    <p class="fx-kit-ok" role="status" hidden>${esc(c.quiz.kit.ok)} <span class="fx-draft-inline">Draft: nothing is sent yet.</span></p>
  </div>
</section>

<p class="fx-preview">Draft preview of each result:
  <a href="#assess">nearby, in person</a> · <a href="#homeLocal">nearby, at home</a> · <a href="#homeAway">outside the area</a> · <a href="#urgent">pain or vision change</a></p>
</main>
${end()}`;

const booking = () => `${top('Reserve your Dry Eye Assessment')}
<main>
<section class="fx-hero1">
  <div class="fx-w fx-hero1-grid">
    <div class="fx-hero1-copy">
      <p class="fx-pre">Dry Eye Assessment with ${esc(c.clinic.doctor)} · 30 minutes</p>
      <h1>${esc(c.assess.h)}</h1>
      <p class="fx-sub">Reserve your assessment. Dr. Yee photographs the oil glands in your eyelids, shows you what she sees and walks you through your options.</p>
      <div class="fx-cta"><a class="fx-btn" href="#reserve">Choose a time</a>
      <p class="fx-trust">${esc(c.meet.h)}</p></div>
    </div>
    <figure class="fx-hero1-photo">
      ${img(c.img.doctor, 'fetchpriority="high"')}
      <figcaption>${esc(c.clinic.doctor)}, ${esc(c.clinic.role)}</figcaption>
    </figure>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w">
    <h2>Three steps <span class="fx-temp" style="margin-left:8px;vertical-align:middle">Wording to confirm</span></h2>
    ${spc()}
  </div>
</section>

<section class="fx-sec fx-base" id="reserve">
  <div class="fx-w fx-book-grid">
    <div class="fx-termsbox">
      <h2>Your reservation</h2>
      <p class="fx-fee"><strong>$175</strong> reservation fee <span class="fx-temp">Amount to confirm</span></p>
      <ul class="fx-ticks">
        <li>The fee equals our adult eye exam fee and is credited toward any package you choose.</li>
        <li>Reschedule at no charge with 48 hours' notice.</li>
        <li>Cancellations, no-shows and changes made with less than 48 hours' notice keep the fee.</li>
      </ul>
      <label class="fx-agree"><input type="checkbox" id="fx-agree"><span>I have read and agree to the reservation terms.</span></label>
    </div>
    <div class="fx-cal" id="fx-cal">
      <div class="fx-cal-lock" id="fx-cal-lock"><p><strong>Tick the box to choose a time.</strong><br>The calendar opens once you agree to the reservation terms.</p></div>
      <div class="fx-cal-ph" id="fx-cal-ph" hidden>
        <p class="fx-ph">Calendar placeholder</p>
        <p><strong>The HighLevel calendar goes here.</strong><br>"Dry Eye Assessment with Dr. Yee", 30 minutes, with the reservation fee taken at checkout. Name and email carry over from the check.</p>
        <p style="margin-top:20px"><a class="fx-btn" href="@@/preparation/">Draft: skip to the next page</a></p>
      </div>
    </div>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w fx-loc-grid">
    <div class="fx-loc-photo">${img(c.img.store, 'loading="lazy"')}</div>
    <div class="fx-loc-copy">
      <h2>Find us in Marpole</h2>
      <address>${esc(c.clinic.address)}<br><a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a></address>
      ${p.hours()}
    </div>
  </div>
</section>
</main>
${end()}`;

const preparation = () => `${top('You are booked: how to prepare')}
<main>
<section class="fx-sec fx-res-hero">
  <div class="fx-w fx-narrow">
    <p class="fx-kicker">You are booked</p>
    <h1>Here is how to prepare for your Dry Eye Assessment.</h1>
    <p class="fx-sub">We have emailed your confirmation. Your visit is with ${esc(c.clinic.doctor)} and takes about 30 minutes.</p>
  </div>
</section>

<section class="fx-sec fx-tint">
  <div class="fx-w fx-check-grid" style="align-items:start">
    <div>
      <h2>Before you come</h2>
      <ul class="fx-ticks fx-ticks-lg">
        <li>Please come with no eye makeup.</li>
        <li>[Contact lens instructions, to confirm with Dr. Yee.]</li>
        <li>[Anything to bring, such as the drops you use now, to confirm with Dr. Yee.]</li>
      </ul>
    </div>
    <div>
      <h2>What to expect</h2>
      <ol class="fx-steps">
        ${c.assess.steps.map((s) => `<li><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<section class="fx-sec fx-base">
  <div class="fx-w fx-loc-grid">
    <div class="fx-loc-photo">${img(c.img.store, 'loading="lazy"')}</div>
    <div class="fx-loc-copy">
      <h2>Where to find us</h2>
      <address>${esc(c.clinic.address)}<br><a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a></address>
      ${p.hours()}
      <p style="margin-top:24px"><a class="fx-btn fx-btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=Lucent+Family+Eye+Care+612+West+58th+Avenue+Vancouver" rel="noopener">Get directions</a></p>
    </div>
  </div>
</section>

<section class="fx-sec fx-dark">
  <div class="fx-w fx-narrow">
    <h2>Need to change your time?</h2>
    <p class="fx-lede">You can reschedule at no charge with 48 hours' notice. Call or text us at <a href="tel:${c.clinic.tel}">${esc(c.clinic.phone)}</a>.</p>
    <p class="fx-lede">If you develop eye pain or a sudden change in vision before your visit, please do not wait. Call us, or go to your nearest emergency department.</p>
  </div>
</section>
</main>
${end()}`;

module.exports = { landing, results, booking, preparation };
