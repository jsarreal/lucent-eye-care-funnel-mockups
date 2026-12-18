/* Dry Eye Check drafts: one small script, no dependencies. Content is visible without it. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  function all(sel, el) { return [].slice.call((el || d).querySelectorAll(sel)); }

  /* reveal on scroll */
  if (!reduce && hasIO) {
    root.classList.add('js-motion');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    all('.rv').forEach(function (el) { io.observe(el); });
    setTimeout(function () { all('.rv:not(.in)').forEach(function (el) { el.classList.add('in'); }); }, 8000);
    var ho = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); ho.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
    all('.fx-hl').forEach(function (m) { ho.observe(m); });
  }

  function resultOf(a) {
    if ((a.urgent || [])[0] === 'yes') return 'urgent';
    var w = (a.where || [])[0];
    if (w !== 'van' && w !== 'metro') return 'homeAway';
    return (a.start || [])[0] === 'home' ? 'homeLocal' : 'assess';
  }
  function kitForm(kit, ok, err, note) {
    kit.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = kit.elements.first_name.value.trim(), email = kit.elements.email.value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.hidden = false; return; }
      err.hidden = true;
      try { sessionStorage.setItem('fxLead', JSON.stringify({ first_name: name, email: email, note: note() })); } catch (x) {}
      kit.hidden = true; ok.hidden = false;
    });
  }
  d.addEventListener('click', function (e) {
    var a = e.target;
    if (a.hasAttribute && a.hasAttribute('data-draft') && !a.closest('[data-quiz]')) {
      e.preventDefault();
      var n = a.parentNode.nextElementSibling; if (n) n.hidden = false;
    }
  });

  /* quiz */
  all('[data-quiz]').forEach(function (q) { initQuiz(q); });
  function initQuiz(box) {
    var key = 'fxq:' + box.getAttribute('data-key');
    var qs = all('.fx-q', box);
    var body = box.querySelector('.fx-quiz-body'), out = box.querySelector('.fx-quiz-out');
    var fill = box.querySelector('.fx-prog-fill'), pb = box.querySelector('.fx-prog'), num = box.querySelector('.fx-step-n');
    var back = box.querySelector('.fx-back'), next = box.querySelector('.fx-next');
    var kit = box.querySelector('.fx-kit'), kitOk = box.querySelector('.fx-kit-ok'), kitErr = box.querySelector('.fx-kit-err');
    var i = 0, done = false, sent = false, t = null;
    box.classList.add('is-js');

    function vals(q) { return all('input:checked', q).map(function (x) { return x.value; }); }
    function labels(q) { return all('input:checked', q).map(function (x) { return x.parentNode.textContent.trim(); }); }
    function answers() { var a = {}; qs.forEach(function (q) { a[q.getAttribute('data-id')] = vals(q); }); return a; }
    function save() { try { sessionStorage.setItem(key, JSON.stringify({ i: i, done: done, sent: sent, a: answers() })); } catch (e) {} }

    function show(n, focus) {
      i = n;
      qs.forEach(function (q, k) { q.classList.toggle('is-on', k === n); });
      fill.style.transform = 'scaleX(' + (n / qs.length) + ')';
      pb.setAttribute('aria-valuenow', n);
      num.textContent = n + 1;
      back.hidden = n === 0;
      next.disabled = !vals(qs[n]).length;
      next.textContent = n === qs.length - 1 ? 'See my result' : 'Next';
      if (focus) { var f = qs[n].querySelector('input'); if (f) f.focus({ preventScroll: true }); }
    }
    function result() { return resultOf(answers()); }
    function finish(focus) {
      done = true;
      var go = box.getAttribute('data-results');
      if (go && focus) { save(); try { sessionStorage.setItem(key + ':sum', labels(qs[0]).join(', ').toLowerCase()); } catch (e) {} location.href = go; return; }
      if (go) { done = false; show(0, false); return; }
      var r = result(), el = null;
      all('.fx-res', out).forEach(function (x) { x.hidden = x.getAttribute('data-res') !== r; if (!x.hidden) el = x; });
      var s = labels(qs[0]);
      el.querySelector('.fx-res-sum').textContent = (r !== 'urgent' && s.length) ? 'You told us you notice: ' + s.join(', ').toLowerCase() + '.' : '';
      kit.hidden = r === 'urgent' || sent;
      kitOk.hidden = !sent || r === 'urgent';
      fill.style.transform = 'scaleX(1)';
      body.hidden = true; out.hidden = false;
      save();
      if (focus) el.querySelector('.fx-res-h').focus({ preventScroll: true });
    }
    function advance() {
      if (!vals(qs[i]).length) return;
      if (qs[i].getAttribute('data-id') === 'urgent' && vals(qs[i])[0] === 'yes') { finish(true); return; }
      if (i === qs.length - 1) { finish(true); return; }
      show(i + 1, true); save();
    }

    box.addEventListener('change', function (e) {
      var q = e.target.closest ? e.target.closest('.fx-q') : null;
      if (!q) return;
      if (q.getAttribute('data-id') === 'tried' && e.target.checked) {
        all('input', q).forEach(function (x) {
          if (x !== e.target && (e.target.value === 'none' || x.value === 'none')) x.checked = false;
        });
      }
      if (q === qs[i]) next.disabled = !vals(q).length;
      save();
    });
    /* a mouse or touch pick on a single-answer question moves on; keyboard users press Next */
    box.addEventListener('click', function (e) {
      var inp = e.target;
      if (inp.tagName === 'INPUT' && inp.type === 'radio' && e.detail > 0 && inp.closest('.fx-q') === qs[i]) {
        clearTimeout(t); t = setTimeout(advance, 240);
      }
      if (inp.hasAttribute && inp.hasAttribute('data-draft')) {
        e.preventDefault();
        var note = inp.parentNode.nextElementSibling;
        if (note) note.hidden = false;
      }
    });
    next.addEventListener('click', advance);
    back.addEventListener('click', function () { if (i > 0) { show(i - 1, true); save(); } });
    box.querySelector('.fx-restart').addEventListener('click', function () {
      all('.fx-q input', box).forEach(function (x) { x.checked = false; });
      all('.fx-draft-note', box).forEach(function (x) { x.hidden = true; });
      done = false; sent = false; kit.reset(); kitErr.hidden = true;
      body.hidden = false; out.hidden = true;
      show(0, true);
      try { sessionStorage.removeItem(key); } catch (e) {}
      d.dispatchEvent(new CustomEvent('fx-quiz-reset'));
    });
    kit.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = kit.elements.first_name.value.trim(), email = kit.elements.email.value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { kitErr.hidden = false; return; }
      kitErr.hidden = true; sent = true;
      /* kept for the booking page so the visitor does not retype; tab-scoped, no URL parameters */
      try { sessionStorage.setItem('fxLead', JSON.stringify({ first_name: name, email: email, note: 'Dry Eye Check result: ' + result() })); } catch (err) {}
      kit.hidden = true; kitOk.hidden = false; save();
    });

    var st = null;
    try { st = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) {}
    if (st && st.a) {
      qs.forEach(function (q) {
        var v = st.a[q.getAttribute('data-id')] || [];
        all('input', q).forEach(function (x) { x.checked = v.indexOf(x.value) > -1; });
      });
      sent = !!st.sent;
      if (st.done) finish(false); else show(Math.min(st.i || 0, qs.length - 1), false);
    } else { show(0, false); }
    box.fxSync = function () { if (!done) { next.disabled = !vals(qs[i]).length; } save(); };
  }

  /* results page: show the block that matches the saved answers (or the #preview hash in drafts) */
  var rp = d.querySelector('[data-results]:not([data-quiz])');
  if (rp) {
    var rkey = 'fxq:' + rp.getAttribute('data-key');
    var paintRes = function () {
      var st = null, r = 'none', h = location.hash.slice(1);
      try { st = JSON.parse(sessionStorage.getItem(rkey) || 'null'); } catch (e) {}
      if (st && st.done && st.a) r = resultOf(st.a);
      if (['assess', 'homeLocal', 'homeAway', 'urgent'].indexOf(h) > -1) r = h;
      all('.fx-rp', rp).forEach(function (x) { x.hidden = x.getAttribute('data-res') !== r; });
      all('[data-only]', rp).forEach(function (x) { x.hidden = x.getAttribute('data-only').split(' ').indexOf(r) < 0; });
      all('[data-not]', rp).forEach(function (x) { x.hidden = x.getAttribute('data-not') === r; });
      var sum = ''; try { sum = sessionStorage.getItem(rkey + ':sum') || ''; } catch (e) {}
      all('.fx-res-sum', rp).forEach(function (x) { x.textContent = sum ? 'You told us you notice: ' + sum + '.' : ''; });
      return r;
    };
    var cur = paintRes();
    addEventListener('hashchange', function () { cur = paintRes(); scrollTo(0, 0); });
    kitForm(rp.querySelector('.fx-kit'), rp.querySelector('.fx-kit-ok'), rp.querySelector('.fx-kit-err'), function () { return 'Dry Eye Check result: ' + cur; });
  }
  /* booking page: the calendar opens once the reservation terms are accepted */
  var agree = d.getElementById('fx-agree');
  if (agree) {
    var sync = function () { d.getElementById('fx-cal-lock').hidden = agree.checked; d.getElementById('fx-cal-ph').hidden = !agree.checked; };
    agree.addEventListener('change', sync); sync();
  }

  /* variation 2: sticky bar once the hero quiz is off screen, hidden again at the final CTA */
  var bar = d.getElementById('fx-sticky'), heroQ = d.querySelector('.fx-hero2 .fx-quiz'), fin = d.getElementById('fx-final');
  if (bar && heroQ && hasIO) {
    var seen = { hero: true, fin: false };
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === heroQ ? 'hero' : 'fin'] = e.isIntersecting; });
      bar.classList.toggle('show', !seen.hero && !seen.fin);
    }, { threshold: 0 });
    sio.observe(heroQ); if (fin) sio.observe(fin);
  }

  /* variation 3: symptom tiles fill in question 1 of the check */
  var tiles = all('.fx-tile'), quizBox = d.querySelector('[data-quiz]'), count = d.querySelector('.fx-tiles-count');
  if (tiles.length && quizBox) {
    var paint = function () {
      var n = 0;
      tiles.forEach(function (b) {
        var cb = quizBox.querySelector('input[name="symptoms"][value="' + b.getAttribute('data-v') + '"]');
        var on = !!(cb && cb.checked); if (on) n++;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (count) count.textContent = n ? n + ' picked. The check starts with these.' : 'Tap any that sound like you.';
    };
    tiles.forEach(function (b) {
      b.addEventListener('click', function () {
        var cb = quizBox.querySelector('input[name="symptoms"][value="' + b.getAttribute('data-v') + '"]');
        if (!cb) return;
        cb.checked = !cb.checked; quizBox.fxSync(); paint();
      });
    });
    quizBox.addEventListener('change', paint);
    d.addEventListener('fx-quiz-reset', paint);
    paint();
  }

  /* variation 3: the 10-second prompt */
  var blink = d.querySelector('[data-blink]');
  if (blink) {
    var go = blink.querySelector('.fx-blink-go'), n = blink.querySelector('.fx-blink-n');
    var dots = all('.fx-blink-dot', blink), msg = d.querySelector('.fx-blink-msg'), timer = null;
    go.hidden = false;
    go.addEventListener('click', function () {
      if (timer) return;
      var s = 10;
      go.disabled = true; go.textContent = 'Keep going'; msg.hidden = true;
      dots.forEach(function (x) { x.classList.remove('on'); });
      n.textContent = s;
      timer = setInterval(function () {
        dots[10 - s].classList.add('on'); s--;
        if (s <= 0) {
          clearInterval(timer); timer = null;
          n.textContent = 'Done'; msg.hidden = false; go.disabled = false; go.textContent = 'Try again';
        } else { n.textContent = s; }
      }, 1000);
    });
  }

  /* variation 3: background shapes drift a little with scroll (off on phones and for reduced motion) */
  if (root.classList.contains('js-motion') && d.querySelector('.fx-geo') && innerWidth > 720) {
    var secs = all('.fx-sec'), ticking = false;
    var drift = function () {
      var vh = innerHeight;
      secs.forEach(function (s) {
        var r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
        s.style.setProperty('--p', Math.max(-1, Math.min(1, p)).toFixed(3));
      });
      ticking = false;
    };
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
    addEventListener('resize', drift); drift();
  }
})();
