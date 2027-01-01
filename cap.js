/* Department Without Walls, Child and Adolescent Psychiatry Edition: the exercises and planning tools.
   One script draws every box on every page from the data files. Each box is drawn only if the page has it.
   Nothing typed into an exercise is kept. The planning tools keep their answers through DWW.store, which follows the device setting.
   With withhold on in config.js, a box that no teacher has checked shows only a note. */
(function () {
  'use strict';
  var D = window.DWW, X = window.DWWC_DATA || {}; if (!D) return;
  var E = D.esc;
  function $(id) { return document.getElementById(id); }
  function boxOf(id, free) { var b = $(id); if (!b) return null; b.classList.add('x36', 'x37', 'xc'); if (!free && D.heldC(id)) { b.innerHTML = D.holdNote; return null; } return b; }
  function btn(t, a, n, cls, pressed) { return '<button type="button" class="' + (cls || 'small') + '" data-a="' + a + '"' + (n != null ? ' data-n="' + n + '"' : '') + (pressed != null ? ' aria-pressed="' + (pressed ? 'true' : 'false') + '"' : '') + '>' + E(t) + '</button>'; }
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>'; }
  function ps(a) { return a.map(function (x) { return '<p>' + E(x) + '</p>'; }).join(''); }
  function said(t) { return '<p class="said">' + E(t) + '</p>'; }
  function lead1(t) { var m = /^(.+?[.?!])(\s+)([\s\S]+)$/.exec(t); return m ? '<b>' + E(m[1]) + '</b> ' + E(m[3]) : '<b>' + E(t) + '</b>'; }   /* the first sentence in bold, and the rest as it is */
  function told(t) { return '<p class="said plain">' + E(t) + '</p>'; }   /* a description, not somebody's words */
  function card(h, b, extra) { return '<div class="card36' + (b ? ' b36' : '') + '"' + (extra || '') + '>' + h + '</div>'; }
  function tag(t) { return '<p class="tag36">' + E(t) + '</p>'; }
  /* 0.9: the address follows the open case. An outside review of 0.8 found that choosing another referral left the old one in the address, so that a copied link opened the wrong case.
     KEYS holds the names of cases where an exercise has them; ADDR what is open in each part; HAS the parts that read their own address. */
  var ADDR = {}, KEYS = {}, HAS = {};
  function partOf(box) { var s = document.getElementById('tabs') && box.closest ? box.closest('section[id]') : null; return s ? s.id : ''; }
  function addr(box, n) {
    var sid = partOf(box), k; if (!sid || isNaN(n)) return;
    k = KEYS[sid] && KEYS[sid][n] != null ? KEYS[sid][n] : n; ADDR[sid] = k;
    try { if ((location.hash || '').slice(1).split(':')[0] === sid) history.replaceState(null, '', '#' + sid + ':' + k); } catch (e) {}
    keepLast(box, sid, k, n);
  }
  /* 0.17: on a device of your own the home page offers the last part you opened. It now returns to the case or the day that was open, not to the top of the part.
     Only the address and the label of the button are kept: both are the site's own words. Nothing typed is kept. */
  function keepLast(box, sid, k, n) {
    try {
      if (D.device() !== 'own') return;
      var L = D.store.get('last', null), base = location.pathname.split('/').pop() + '#' + sid, b;
      if (!L || !L.h || L.h.split(':')[0] !== base) return;
      b = box && box.querySelector('.list37 [data-a="pick"][data-n="' + n + '"]');
      L.h = base + ':' + k; L.k = b ? (b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) : ''; D.store.set('last', L);
    } catch (e) {}
  }
  function wire(box, fn) { box.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'), a, n; if (!b || !box.contains(b) || stopped(b)) return; a = b.getAttribute('data-a'); n = b.getAttribute('data-n'); fn(a, n, b, e); if (a === 'pick' && n != null && box.hasAttribute('data-box')) addr(box, +n); }); }
  function picker(label, items, cur, a, col) { return '<div class="list37' + (col ? ' col37' : '') + '" role="group" aria-label="' + E(label) + '">' + items.map(function (t, i) { return btn(t, a, i, 'small', i === cur); }).join('') + '</div>'; }
  function focusTo(box, sel) { var e = box.querySelector(sel); if (!e) return; if (!e.hasAttribute('tabindex')) e.setAttribute('tabindex', '-1'); try { e.focus(); } catch (x) {} }
  function printEl(el) {
    if (!el) return; var ft = D.printFoot ? D.printFoot(el) : null, gone = false; if (ft) el.appendChild(ft);
    var shut = [].filter.call(el.querySelectorAll('details'), function (d) { return !d.open; }); shut.forEach(function (d) { d.open = true; });   /* paper cannot be unfolded */
    var up = [], q; for (q = el.parentElement; q && q !== document.body; q = q.parentElement) { q.classList.add('pk-path'); up.push(q); }   /* everything beside the sheet is taken out of the page, so that no blank paper follows it */
    el.classList.add('pk-on'); document.body.classList.add('pk');
    function done() { if (gone) return; gone = true; up.forEach(function (x) { x.classList.remove('pk-path'); }); el.classList.remove('pk-on'); document.body.classList.remove('pk'); if (ft) ft.remove(); shut.forEach(function (d) { d.open = false; }); window.removeEventListener('afterprint', done); }
    window.addEventListener('afterprint', done); D.printPage(); setTimeout(done, 1500);
  }
  /* an address may name a case or a card: refer.html#common:4 opens the fifth. pick(n) is told the number, now and whenever the address changes */
  function byAddress(sid, len, pick, keys) {
    HAS[sid] = 1; if (keys) KEYS[sid] = keys;
    function go() {
      var m = new RegExp('^#' + sid + ':([a-z0-9]+)$').exec(location.hash || ''), n; if (!m) return false;
      n = /^\d+$/.test(m[1]) ? +m[1] : (keys || []).indexOf(m[1]);   /* 0.8: a name of its own, so that the address does not depend on its place in the list. A number still works */
      if (n >= 0 && n < len) { ADDR[sid] = keys && keys[n] != null ? keys[n] : n; pick(n); return true; } return false;
    }
    window.addEventListener('hashchange', go); return go();
  }
  /* exercises that do not read their own address are opened by pressing the button that the address names; and an address that names only the part is completed with the case that is open */
  function openByAddress() {
    var h = (location.hash || '').slice(1), m = /^([A-Za-z]\w*):(\d+)$/.exec(h), w = /^([A-Za-z]\w*):([a-z][a-z0-9]*)$/.exec(h), sec, box, b, t, d;
    /* 0.10: an address may also name a sheet inside a part, as in train.html#thesis:outline. The part's tab opens first; then the page moves to the sheet */
    if (w && !(KEYS[w[1]] && KEYS[w[1]].indexOf(w[2]) >= 0)) {
      sec = document.getElementById(w[1]); t = sec && sec.querySelector('[data-at="' + w[2] + '"]'); if (!t || t.hidden) return;
      for (d = t.closest('details'); d; d = d.parentNode && d.parentNode.closest ? d.parentNode.closest('details') : null) d.open = true;
      setTimeout(function () { try { t.scrollIntoView({ block: 'start' }); var hd = t.querySelector('h3') || t; if (!hd.hasAttribute('tabindex')) hd.setAttribute('tabindex', '-1'); hd.focus({ preventScroll: true }); } catch (e) {} }, 90);
      return;
    }
    if (m && !HAS[m[1]]) { sec = document.getElementById(m[1]); box = sec && sec.querySelector('[data-box]'); b = box && box.querySelector('.list37 [data-a="pick"][data-n="' + m[2] + '"]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); return; }
    if (h && h.indexOf(':') < 0 && ADDR[h] != null) try { history.replaceState(null, '', '#' + h + ':' + ADDR[h]); } catch (e) {}
  }
  function me() { var m = D.store.get('me', {}) || {}; return m.role || ''; }
  function mySet() { var m = D.store.get('me', {}) || {}; return m.set || ''; }

  /* ---------- answer first: an answer opens only after the reader has written a few words, or says that they have said it aloud.
     What is typed is held in memory, shown once beside the answer, and gone when the page closes. A teacher running a room can turn this off (About, or Run it with a room). ---------- */
  var SAID = {}, REDRAW = [];
  function direct() { var u = D.store.get('ui', {}) || {}; return !!u.direct; }
  function gate(id, key, show, a, words) {
    a = a || 'show';
    if (direct()) return '<p class="small muted">Answer aloud or on paper first.</p><div class="row">' + btn(show, a, null, 'primary small') + '</div>';
    return '<div class="commit" data-gk="' + id + ':' + key + '"><label for="cm_' + id + '">' + E(words || 'Your answer, in a few words') + '</label><textarea spellcheck="false" autocorrect="off" id="cm_' + id + '" rows="2" aria-describedby="cg_' + id + '"></textarea><p class="small muted" id="cg_' + id + '" aria-live="polite">It stays on this page and is not kept. No names, no hospital numbers.</p><div class="row">' + btn(show, a, null, 'primary small') + btn('I have said it aloud', a, 'aloud') + btn('I cannot answer this yet: show me', a, 'cannot', 'linkb look38') + '</div></div>';
  }
  function stopped(b) {
    var g = b.closest('.commit'); if (!g) return false;
    var t = g.querySelector('textarea'), v = (t.value || '').trim(), k = g.getAttribute('data-gk'), m = g.querySelector('[aria-live]');
    if (b.getAttribute('data-n') === 'aloud') { SAID[k] = ''; return false; }
    if (b.getAttribute('data-n') === 'cannot') { SAID[k] = CANNOT; return false; }   /* 0.8: nobody should have to type nonsense to see an answer */
    if (D.idCheck && D.idCheck(v)) { m.textContent = 'Take out what looks like a hospital number first.'; t.focus(); return true; }
    if (v.split(/\s+/).filter(Boolean).length < 2 && v.length < 8) { m.textContent = 'Write a few words first, or say it aloud and press the other button. It is the trying that teaches.'; g.classList.add('nudge'); t.focus(); return true; }
    SAID[k] = v; return false;
  }
  var CANNOT = '\u0001';
  function yours(id, key) { var v = SAID[id + ':' + key]; return v === CANNOT ? '<p class="yours"><span>You looked first</span>That is a fair thing to do. Come back to this one in a few days, and try it before you look.</p>' : v ? '<p class="yours"><span>You wrote</span>' + E(v) + '</p>' : ''; }
  function forget(id, pre) { Object.keys(SAID).forEach(function (k) { if (k.indexOf(id + ':' + (pre || '')) === 0) delete SAID[k]; }); }
  D.redrawAll = function () { REDRAW.forEach(function (f) { f(); }); };

  /* ---------- one task for each level of training, and the question that closes every clinical exercise ---------- */
  var LV = '';
  function lvIndex() { var r = LV || me(); return r === 'pdf' ? 1 : r === 'dm' ? 2 : r === 'teach' ? 3 : 0; }
  var LVOWN = {};   /* 0.19: the open case's own four tasks, where it has them (Days 3, 5 and 9 of the ten days) */
  function lvCard(id) {
    var own = LVOWN[id], L = own || (X.levels || {})[id]; if (!L) return '';
    var i = lvIndex();
    return '<div class="card36 lvc" data-lvc="' + id + '">' + tag(own ? 'At your level, today' : ((X.levelTag || {})[id] || 'At your level')) + '<div class="list37" role="group" aria-label="Level of training">' + X.levelNames.map(function (n, k) { return '<button type="button" class="small" data-lvb="' + n[0] + '" aria-pressed="' + (k === i ? 'true' : 'false') + '">' + E(n[1]) + '</button>'; }).join('') + '</div><p class="lvt">' + E(L[i]) + '</p></div>';
  }
  function tail(id, clinical) { return lvCard(id) + (clinical ? '<p class="given36 closeq">' + E(X.closeq) + '</p><p class="small muted sup12">For supervision: bring one place where you disagreed with the answer here, and what a child you saw this week did to it.</p>' : ''); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lvb]'); if (!b) return;
    LV = b.getAttribute('data-lvb'); var id = b.parentNode.parentNode.getAttribute('data-lvc');
    [].forEach.call(document.querySelectorAll('.lvc'), function (c) { var k = c.getAttribute('data-lvc'), d = document.createElement('div'); d.innerHTML = lvCard(k); c.parentNode.replaceChild(d.firstChild, c); });
    var again = document.querySelector('.lvc[data-lvc="' + id + '"] [data-lvb="' + LV + '"]'); if (again) again.focus();
  });

  /* ================= cases opened one question at a time: five voices, the second consultation, developmental detective ================= */
  function bars(B) {
    var t = [0, B.max / 2, B.max];
    return '<ul class="clock37">' + B.rows.map(function (r) {
      var l = r[1] / B.max * 100, w = Math.max((r[2] - r[1]) / B.max * 100, 2);
      return '<li><b>' + E(r[0]) + '</b><span class="ctr" aria-hidden="true"><i style="left:' + Math.min(l, 98).toFixed(1) + '%;width:' + w.toFixed(1) + '%"></i></span><span class="cn">' + E(r[3]) + '</span></li>';
    }).join('') + '<li class="cax" aria-hidden="true"><b></b><span class="ctr">' + t.map(function (v, k) { return '<em style="left:' + (k * 50) + '%">' + v + '</em>'; }).join('') + '</span><span class="cn">years</span></li></ul><p class="small muted">The bars are a sketch drawn from the description. They are not measurements.</p>';
  }
  function reveal(id, cases, label, opt) {
    opt = opt || {};
    var box = boxOf(id); if (!box || !cases) return;
    var S = { c: 0, s: 0 };
    if (opt.keep) S.s = Math.min(+((D.store.get(opt.keep, {}) || {}).s) || 0, cases[0].steps.length);
    function draw(focus) {
      var c = cases[S.c], h = cases.length > 1 ? picker(label, cases.map(function (x) { return x.pick || x.title; }), S.c, 'pick', !opt.row) : '';   /* 0.17: a short name for the list, and a row for ten days */
      var top = tag(c.tag || '') + '<h3 class="ct">' + E(c.title) + '</h3>' + (c.setup ? ps(c.setup) : '');
      if (c.brief) top += '<details class="more38 brief19"><summary>' + E(c.brief[0]) + '</summary>' + ps(c.brief.slice(1)) + '</details>';   /* 0.19: for someone sent straight to this day */
      LVOWN[id] = c.lv || null;
      if (c.bars) top += bars(c.bars);
      if (c.voices) top += c.voices.map(function (v) { return '<p class="who37">' + E(v.who) + '</p>' + said(v.said); }).join('');
      h += card(top, false, ' data-case');
      c.steps.forEach(function (st, i) {
        if (i > S.s) return;
        if (st.told) h += card((st.h ? tag(st.h) : '') + ps(st.told), false, ' data-told');
        h += '<p class="q36"' + (i === S.s ? ' data-cur' : '') + '>' + (opt.nonum ? '' : (i + 1) + '. ') + E(st.q) + '</p>';
        h += i < S.s ? card(yours(id, S.c + '.' + i) + ul(st.a) + (st.l ? '<p class="uses"><b>Practise this:</b> <a href="' + st.l[0] + '">' + E(st.l[1]) + '</a></p>' : ''), true, ' data-ans="' + i + '"') : gate(id, S.c + '.' + i, opt.show || 'Show what to notice');
      });
      if (S.s >= c.steps.length) h += '<p class="given36" data-take><b>' + E(opt.keepSay && c.steps.length ? opt.keepSay : 'To keep:') + '</b> ' + E(c.take) + '</p><div class="row">' + (S.c < cases.length - 1 ? btn(opt.next || 'Next case', 'pick', S.c + 1) : '') + (c.steps.length ? btn('Start this one again', 'again') : '') + '</div>' + tail(id, opt.clinical !== false);
      box.innerHTML = h;
      if (focus === 'case') focusTo(box, '[data-case]'); else if (focus === 'step') focusTo(box, S.s >= c.steps.length ? '[data-take]' : '[data-cur]');
    }
    wire(box, function (a, n) {
      if (a === 'pick') { S.c = +n; S.s = 0; draw('case'); }
      else if (a === 'show') { S.s++; if (opt.keep) D.store.set(opt.keep, { s: S.s }); draw('step'); }
      else if (a === 'again') { forget(id, S.c + '.'); S.s = 0; if (opt.keep) D.store.set(opt.keep, { s: 0 }); draw('case'); }
    });
    REDRAW.push(function () { draw(); }); draw();
  }

  /* ================= what did you actually observe? ================= */
  function sort(id, sets, opt) {
    opt = opt || {};
    var box = boxOf(id); if (!box || !sets) return;
    var S = { c: 0, p: {} }, K, ORD, DEF = [['obs', 'Seen or heard'], ['int', 'Concluded'], ['more', 'Not yet known']];
    function verdict(c, it, p, low) {   /* 0.19: it[1] may name two kinds, "concl|never": the first is the usual reading and the second is fair as well */
      var ks = String(it[1]).split('|'), main = ks[0], nm = function (k) { return low[k] || K[k].toLowerCase(); };
      var lead = p === main ? (c.yes || 'Yes: ') + nm(main) + '.' : ks.indexOf(p) > 0 ? (c.fair || 'A fair reading. It is also ') + nm(main) + '.' : (c.no || 'Look again: this one is ') + nm(main) + '.';
      return '<p class="verdict" tabindex="-1"><b>' + E(lead) + '</b> ' + (c.said ? '<span class="said19">' + E(c.said) + '</span> ' : '') + E(it[2]) + '</p>';
    }
    function draw(focusN) {
      var c = sets[S.c], low = c.labelsLower || {}; K = {}; ORD = (c.cats || DEF).map(function (x) { K[x[0]] = x[1]; return x[0]; });
      var h = picker(opt.pick || 'Scenes', sets.map(function (x) { return x.title; }), S.c, 'pick', !!opt.col) + card(tag(c.label || 'What happened') + told(c.text), false, ' data-case') + '<p class="q36">' + E(c.ask || 'For each sentence a resident might write, decide what kind of sentence it is.') + '</p>';
      c.items.forEach(function (it, i) {
        var p = S.p[i];
        h += '<div class="card36' + (p ? ' b36' : '') + '" data-it="' + i + '"><p class="said">' + E(it[0]) + '</p><div class="list37" role="group" aria-label="' + E(c.cats ? 'Your answer' : 'What kind of sentence is this?') + '">' + ORD.map(function (k) { return btn(K[k], 'say', i + ':' + k, 'small', p === k); }).join('') + '</div>' +
          (p ? verdict(c, it, p, low) : '') + '</div>';
      });
      var done = Object.keys(S.p).length >= c.items.length;
      if (done) h += '<p class="given36" data-take><b>To keep:</b> ' + E(c.keep || 'write what you saw first. Put the technical term after it, if it is needed at all, so that a reader can check you.') + '</p>' + (c.then ? '<p class="then19"><b>With a colleague:</b> ' + E(c.then) + '</p>' : '') + (S.c < sets.length - 1 ? '<div class="row">' + btn('The next one', 'pick', S.c + 1) + '</div>' : '') + tail(id, true);
      box.innerHTML = h;
      if (focusN != null) focusTo(box, '[data-it="' + focusN + '"] .verdict'); else if (focusN === undefined && S.moved) focusTo(box, '[data-case]');
    }
    wire(box, function (a, n) {
      if (a === 'pick') { S.c = +n; S.p = {}; S.moved = 1; draw(); }
      else if (a === 'say') { var x = n.split(':'); S.p[x[0]] = x[1]; draw(+x[0]); }
    });
    draw(null);
  }

  /* ================= writing what you saw ================= */
  function words(id, items, opt) {
    opt = opt || {};
    var box = boxOf(id); if (!box || !items) return;
    var S = { c: 0, open: false };
    function draw(f) {
      var it = items[S.c];
      var h = picker(opt.pick || 'Phrases', items.map(function (x) { return x[0]; }), S.c, 'pick', false) + card(tag(opt.tag || 'In the notes') + said(it[0]) + '<p class="q36">' + E(opt.ask || 'What would you need to write instead? Say it, then look.') + '</p>' + (S.open ? '' : gate(id, S.c, opt.show || 'Show what to pin down', 'show', opt.mine || 'What you would write')), false, ' data-case');
      if (S.open) h += card(yours(id, S.c) + tag(opt.pin || 'Pin down') + ul(it[1]) + tag(opt.out || 'One way it could read') + (opt.rows ? it[2].map(function (t, i) { return '<p class="part36"><span>' + E(opt.rows[i]) + '</span>' + E(t) + '</p>'; }).join('') : said(it[2])), true, ' data-ans') + (opt.keep ? '<p class="given36"><b>To keep:</b> ' + E(opt.keep) + '</p>' : '') + '<div class="row">' + (S.c < items.length - 1 ? btn(opt.next || 'Next phrase', 'pick', S.c + 1) : '') + '</div>' + tail(id, false);
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'pick') { S.c = +n; S.open = false; draw('[data-case]'); } else if (a === 'show') { S.open = true; draw('[data-ans]'); } });
    REDRAW.push(function () { draw(); }); draw();
  }

  /* ================= the child who grows with you ================= */
  function timeline(id, G) {
    var box = boxOf(id); if (!box || !G) return;
    var saved = D.store.get('grow', {}) || {}, S = { c: Math.min(+saved.s || 0, G.stages.length - 1), open: false, path: -1 };
    function draw(f) {
      var st = G.stages[S.c], h = '<p>' + E(G.intro) + '</p>';
      h += picker(G.name + ' at each age', G.stages.map(function (x) { return x.age; }), S.c, 'age', false);
      h += card(((X.folds || [])[S.c] || '') + '<h3 class="ct">' + E(G.name) + ' at ' + E(st.age) + '. ' + E(st.title) + '</h3>' + ps(st.told), false, ' data-case');
      h += '<details class="card36"><summary>Seven questions to ask at every age</summary><ol>' + G.standing.map(function (q) { return '<li>' + E(q) + '</li>'; }).join('') + '</ol></details>';
      h += '<p class="q36">Before you look</p>' + ul(st.ask);
      if (!S.open) h += gate(id, S.c, 'Show what to notice');
      else {
        h += card(yours(id, S.c) + tag('Worth noticing') + ul(st.notice), true, ' data-ans');
        if (st.paths) {
          h += '<p class="q36">It could have gone another way</p><p class="small muted">Nothing at this age fixed what came next. Open either.</p>' + picker('Other courses', st.paths.map(function (p) { return p.label; }), S.path, 'path', true);
          if (S.path >= 0) h += card(said(st.paths[S.path].text), true, ' data-path');
        }
        h += '<p class="given36">' + E(st.main) + '</p>';
        h += '<div class="row">' + (S.c > 0 ? btn('The age before', 'age', S.c - 1) : '') + (S.c < G.stages.length - 1 ? btn('The next age', 'age', S.c + 1, 'primary small') : '') + '</div>';
        if (S.c === G.stages.length - 1) h += tail(id, true); else h += lvCard(id);
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'age') { S.c = +n; S.open = false; S.path = -1; D.store.set('grow', { s: S.c }); draw('[data-case]'); }
      else if (a === 'show') { S.open = true; draw('[data-ans]'); }
      else if (a === 'path') { S.path = +n; draw('[data-path]'); }
    });
    REDRAW.push(function () { draw(); }); draw();
  }

  /* ================= the same symptom at different ages ================= */
  function matrix(id, M) {
    var box = boxOf(id); if (!box || !M) return;
    var S = { i: 0, b: 0, t: {} }, W = M.words || { a: 'A behaviour', b: 'An age', al: 'Behaviour', bl: 'Age', at: ', at ', c: ['How it usually reads', 'Ask', 'Look further if'], t: 'Now change the child, not the age' };
    function draw(f) {
      var it = M.items[S.i], band = M.bands[S.b], cell = it[band[0]];
      var h = '<p class="q36">' + E(W.a) + '</p>' + picker(W.al, M.items.map(function (x) { return x.name; }), S.i, 'item', false) + '<p class="q36">' + E(W.b) + '</p>' + picker(W.bl, M.bands.map(function (x) { return x[1]; }), S.b, 'band', false);
      h += card('<h3 class="ct">' + E(it.name) + E(W.at) + E(W.at === ': ' ? band[1].charAt(0).toLowerCase() + band[1].slice(1) : band[1]) + '</h3>' + W.c.map(function (t, i) { return tag(t) + '<p>' + E(cell[i]) + '</p>'; }).join(''), true, ' data-case');
      h += '<p class="q36">' + E(W.t) + '</p>' + M.toggles.map(function (t) { return '<label class="opt36"><input type="checkbox" data-t="' + t[0] + '"' + (S.t[t[0]] ? ' checked' : '') + '><span>' + E(t[1]) + (S.t[t[0]] ? '<br><span class="tnote">' + E(t[2]) + '</span>' : '') + '</span></label>'; }).join('');
      h += '<p class="given36">' + E(M.four) + '</p>' + tail(id, false);
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'item') { S.i = +n; draw('[data-case]'); } else if (a === 'band') { S.b = +n; draw('[data-case]'); } });
    box.addEventListener('change', function (e) { var t = e.target.getAttribute && e.target.getAttribute('data-t'); if (!t) return; S.t[t] = e.target.checked; draw(); var again = box.querySelector('[data-t="' + t + '"]'); if (again) again.focus(); });
    draw();
  }

  /* ================= the invisible child ================= */
  function consult(id, C) {
    var box = boxOf(id); if (!box || !C) return;
    var S;
    function reset() { S = { t: 0, got: {}, log: [], last: null, end: false, ravi: false }; }
    function draw(f) {
      var h = '';
      if (!S.end) {
        var t = C.turns[S.t];
        h += '<p>' + E(C.intro) + '</p><ol class="steps36">' + C.turns.map(function (_, i) { return '<li' + (i === S.t ? ' aria-current="step"' : '') + '>' + (i + 1) + '</li>'; }).join('') + '</ol>';
        if (S.last) h += card(tag('You asked') + '<p>' + E(S.last[1]) + '</p>' + said(S.last[2]), true);
        h += card('<p class="who37">Mother</p>' + said(t.m) + '<p class="q36">Your next question</p>' + picker('Your next question', t.o.map(function (o) { return o[1]; }), -1, 'ask', true), false, ' data-case');
      } else {
        var n = Object.keys(S.got).length;
        h += card('<h3 class="ct">You have a full history of ' + E(C.child) + '.</h3><p class="said">What have you learnt directly from ' + E(C.child) + '?</p>', false, ' data-case');
        h += '<div class="wrap36"><table class="t36"><thead><tr><th scope="col">About ' + E(C.child) + '</th><th scope="col">From him?</th></tr></thead><tbody>' + C.aspects.map(function (a) { return '<tr><th scope="row">' + E(a[1]) + '</th><td>' + (S.got[a[0]] ? 'Yes: ' + E(C.ravi[a[0]]) : (S.ravi ? '<i>' + E(C.ravi[a[0]]) + '</i>' : 'Not yet')) + '</td></tr>'; }).join('') + '</tbody></table></div>';
        h += '<p><b>' + (n === 0 ? 'Nothing yet.' : n + ' of ' + C.aspects.length + '.') + '</b> ' + (n < C.aspects.length ? 'The rest is still with him.' : 'You turned to him every time.') + '</p>';
        if (!S.ravi && n < C.aspects.length) h += '<div class="row">' + btn('Turn to ' + C.child + ' now', 'ravi', null, 'primary small') + '</div>';
        if (S.ravi || n >= C.aspects.length) {
          h += card(ps(C.close), true, ' data-ans') + '<h3 class="ct">The same consultation, from each chair</h3>' + (X.replay || []).map(function (r) { return '<p class="part36"><span>' + E(r[0]) + '</span>' + E(r[1]) + '</p>'; }).join('');
          h += '<details class="card36"><summary>If the child does not speak to you</summary>' + ul(C.quiet) + '</details>' + '<div class="row">' + btn('Run it again', 'again') + '</div>' + tail(id, true);
        }
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'ask') { var o = C.turns[S.t].o[+n]; S.last = o; if (o[0] === 'c' && o[3]) S.got[o[3]] = 1; S.t++; if (S.t >= C.turns.length) S.end = true; draw('[data-case]'); }
      else if (a === 'ravi') { S.ravi = true; draw('[data-ans]'); }
      else if (a === 'again') { reset(); draw('[data-case]'); }
    });
    reset(); draw();
  }

  /* ================= three replies and what follows: the parent who disagrees, repairing with the child, the family meeting, the future, what would change your mind ================= */
  function branch(id, items, opt) {
    opt = opt || {};
    var box = boxOf(id); if (!box || !items) return;
    var S = { c: 0, o: -1 };
    function draw(f) {
      var it = items[S.c];
      var h = picker(opt.pick || 'What the parent says', items.map(function (x) { return x.title || x.says; }), S.c, 'pick', true) + card(tag(opt.moment || 'The moment') + '<p>' + E(it.ctx) + '</p><p class="who37">' + E(it.who || opt.who || 'Parent') + '</p>' + said(it.says) + '<p class="q36">' + E(opt.q || 'What do you say?') + '</p>' + picker(opt.reply || 'Your reply', it.o.map(function (o) { return o[0]; }), S.o, 'say', true), false, ' data-case');
      if (S.o >= 0) { var o = it.o[S.o]; h += card('<p class="who37">' + E(opt.happens || 'What happens') + '</p>' + said(o[1]) + '<p>' + E(o[2]) + '</p>', true, ' data-ans') + '<p class="small muted">' + E(opt.after || 'Try the others too. Then say your own version aloud, in the language you would use.') + '</p><p class="given36"><b>To keep:</b> ' + E(it.teach) + '</p><div class="row">' + (S.c < items.length - 1 ? btn(opt.next || 'Next sentence', 'pick', S.c + 1) : '') + '</div>' + tail(id, false); }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'pick') { S.c = +n; S.o = -1; draw('[data-case]'); } else if (a === 'say') { S.o = +n; draw('[data-ans]'); } });
    draw();
  }

  /* ================= the family's treatment burden ================= */
  function burden(id, B) {
    var box = boxOf(id); if (!box || !B) return;
    function num(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? v : 0; }
    function rowH(r, i) {
      return '<tr><td><input type="text" data-f="0" value="' + E(r[0]) + '" aria-label="Part of the plan, row ' + (i + 1) + '"></td>' + [1, 2, 3, 4].map(function (k) { return '<td><input type="number" min="0" step="' + (k === 1 ? '0.25' : '5') + '" data-f="' + k + '" value="' + r[k] + '" aria-label="' + ['', 'Sessions a week', 'Minutes each', 'Minutes of travel each way', 'Fee in rupees'][k] + ', row ' + (i + 1) + '"></td>'; }).join('') +
        '<td><input type="checkbox" data-f="5"' + (r[5] ? ' checked' : '') + ' aria-label="In school hours, row ' + (i + 1) + '"></td><td><input type="checkbox" data-f="6"' + (r[6] ? ' checked' : '') + ' aria-label="The child attends, row ' + (i + 1) + '"></td><td>' + btn('Take out', 'out') + '</td></tr>';
    }
    box.innerHTML = '<p>' + E(B.intro) + '</p><div class="wrap36"><table class="t36" id="buT"><thead><tr><th scope="col">Part of the plan</th><th scope="col">Sessions a week</th><th scope="col">Minutes each</th><th scope="col">Travel each way, minutes</th><th scope="col">Fee, rupees</th><th scope="col">In school hours</th><th scope="col">The child attends</th><th scope="col">Take it out</th></tr></thead><tbody>' + B.rows.map(rowH).join('') + '</tbody></table></div><p id="buGone" aria-live="polite"></p>' +
      '<div class="row">' + btn('Add a row', 'add') + btn('Start again with the invented plan', 'reset') + '</div>' +
      '<div class="f37 fam"><div><label for="buB">What the family says it can spend in a month, in rupees</label><input type="number" id="buB" min="0" step="500" value="' + B.family.budget + '"></div><div><label for="buH">Hours a week a caregiver can give</label><input type="number" id="buH" min="0" step="1" value="' + B.family.hours + '"></div><div><label for="buF">Fare for one journey, in rupees</label><input type="number" id="buF" min="0" step="10" value="' + B.family.fare + '"></div><div><label for="buX">Exercises at home, in minutes a day</label><input type="number" id="buX" min="0" step="5" value="0"></div><div><label for="buL">Pay lost for one visit, in rupees</label><input type="number" id="buL" min="0" step="50" value="0"></div></div><div class="row noprint">' + btn('Put in what is usually left out', 'left') + '</div>' +
      '<div class="card36 b36" id="buOut" aria-live="polite"></div><p class="q36">Something changes at home</p>' + picker('Something changes at home', B.turn.map(function (x) { return x[0]; }), -1, 'turn', false) + '<div id="buTurn" aria-live="polite"></div>' + (X.cost ? '<details class="card36" id="buCost"><summary>What might this plan cost the child?</summary>' + ul(X.cost) + '<p class="small muted">Weigh these with the family and the child. They are not reasons to leave out care a child needs.</p></details>' : '') + '<p class="q36">Now decide</p>' + ul(B.ask) + '<p class="small muted">' + E(B.note) + '</p>' + tail(id, true);
    function calc() {
      var rows = [].slice.call(box.querySelectorAll('#buT tbody tr')), W = 4.3, visits = 0, mins = 0, fees = 0, school = 0, child = 0, fare = num($('buF').value);
      rows.forEach(function (tr) { var g = function (k) { return tr.querySelector('[data-f="' + k + '"]'); }, n = num(g(1).value), m = num(g(2).value), t = num(g(3).value), f = num(g(4).value); visits += n; mins += n * (m + 2 * t); fees += n * (f + 2 * fare); if (g(5).checked) school += n; if (g(6).checked) child += n * (m + 2 * t); });
      var home = num($('buX').value) * 7, lost = num($('buL').value); mins += home; child += home; fees += visits * lost;
      var v = Math.round(visits * W), hrsW = mins / 60, cost = Math.round(fees * W / 10) * 10, bud = num($('buB').value), free = num($('buH').value);
      function r1(x) { return (Math.round(x * 10) / 10).toString(); }
      $('buOut').innerHTML = tag('In one month this plan asks for') + '<ul><li><b>' + v + ' appointments</b> and ' + (v * 2) + ' journeys.</li><li><b>About ' + r1(hrsW) + ' hours a week</b> of a caregiver\'s time, in sessions' + (home ? ', travel and exercises at home' : ' and travel') + '. The family says it has ' + r1(free) + '.' + (hrsW > free ? ' <b>That is ' + r1(hrsW - free) + ' hours a week more than they have.</b>' : '') + '</li><li><b>About \u20b9' + cost.toLocaleString('en-IN') + '</b> in fees' + (lost ? ', fares and lost pay' : ' and fares') + '. The family says it has \u20b9' + bud.toLocaleString('en-IN') + '.' + (cost > bud ? ' <b>That is \u20b9' + (cost - bud).toLocaleString('en-IN') + ' more than they have.</b>' : '') + '</li><li><b>About ' + Math.round(school * W) + ' school sessions</b> missed.</li><li>The child spends <b>about ' + r1(child / 60) + ' hours a week</b> in sessions' + (home ? ', travel and exercises at home' : ' and travel') + '.</li></ul>';
    }
    var gone = [];
    function sayGone() { $('buGone').innerHTML = gone.length ? '<b>You have taken out:</b> ' + E(gone.join(', ')) + '. Who will tell the family, and the person who recommended it?' : ''; }
    box.addEventListener('input', calc); box.addEventListener('change', calc);
    function press(n) { [].forEach.call(box.querySelectorAll('[data-a=turn]'), function (x, i) { x.setAttribute('aria-pressed', i === n ? 'true' : 'false'); }); }
    wire(box, function (a, n, b) {
      var tb = box.querySelector('#buT tbody');
      if (a === 'add') { if (tb.rows.length >= 9) { D.toast('Nine rows is the most this table takes'); return; } tb.insertAdjacentHTML('beforeend', rowH(['', 1, 45, 30, 0, 0, 1], tb.rows.length)); tb.rows[tb.rows.length - 1].querySelector('input').focus(); calc(); }
      else if (a === 'reset') { tb.innerHTML = B.rows.map(rowH).join(''); $('buB').value = B.family.budget; $('buH').value = B.family.hours; $('buF').value = B.family.fare; $('buX').value = 0; $('buL').value = 0; gone = []; sayGone(); $('buTurn').innerHTML = ''; press(-1); calc(); }
      else if (a === 'left') { $('buX').value = B.left[0]; $('buL').value = B.left[1]; calc(); focusTo(box, '#buOut'); }
      else if (a === 'out') { var tr = b.closest('tr'), nm = tr.querySelector('[data-f="0"]').value, nx = tr.nextElementSibling || tr.previousElementSibling; if (nm) gone.push(nm); tr.remove(); sayGone(); calc(); var e = nx && nx.querySelector('[data-a=out]'); if (e) e.focus(); }
      else if (a === 'turn') { var t = B.turn[+n]; $('buH').value = t[1]; $('buB').value = t[2]; $('buTurn').innerHTML = card('<p>' + E(t[3]) + '</p><p class="q36">' + E(B.taken) + '</p>', false, ' data-turn'); press(+n); calc(); focusTo(box, '[data-turn]'); }
    });
    calc();
  }

  /* ================= the school in the consultation room ================= */
  function school(id, S0) {
    var box = boxOf(id); if (!box || !S0) return;
    var S = { c: 0, step: 0 };
    function draw(f) {
      var s = S0.settings[S.c];
      var h = '<p class="q36">Which school is this?</p>' + picker('School', S0.settings.map(function (x) { return x.name; }), S.c, 'pick', true) + card(tag('The child') + '<p>' + E(s.child || S0.child) + '</p>', false, ' data-case');
      h += '<div class="f37"><div><label for="scA">Write your recommendations to the school, as you would send them</label><span class="small muted">Nothing you type here is kept. No names.</span><textarea spellcheck="false" autocorrect="off" id="scA"></textarea></div></div>';
      h += '<div class="row" id="scR1">' + btn('Send it to the teacher', 'send', null, 'primary small') + '</div><div id="scT" hidden></div>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      var s = S0.settings[S.c], T = $('scT');
      if (a === 'pick') { S.c = +n; draw('[data-case]'); }
      else if (a === 'send') { $('scR1').hidden = true; T.hidden = false; T.innerHTML = card('<p class="who37">The teacher replies</p>' + said(s.says) + '<div class="f37"><div><label for="scB">Your two changes for this classroom</label><textarea spellcheck="false" autocorrect="off" id="scB"></textarea></div></div><div class="row">' + btn('Show two that could work here', 'two', null, 'primary small') + '</div><div id="scU" hidden></div>', true, ' data-ans'); focusTo(box, '[data-ans]'); }
      else if (a === 'two') { var U = $('scU'); U.hidden = false; U.innerHTML = tag('Two that could work here') + ul(s.two) + tag('And ask the school') + '<p>' + E(s.ask) + '</p><p class="given36"><b>To keep:</b> ' + E(S0.close) + '</p>' + tail(id, false); b2(); }
    });
    function b2() { var b = box.querySelector('[data-a=two]'); if (b) b.parentNode.hidden = true; focusTo(box, '#scU'); }
    draw();
  }

  /* ================= before the child comes in ================= */
  function companion(id, C) {
    var box = boxOf(id); if (!box || !C) return;
    var M = { bands: X.bands || [] }, S = { b: 1, v: 0, t: 1 };
    function draw(f) {
      var band = M.bands[S.b], v = C.visits[S.v], t = C.times[S.t];
      var h = '<p class="q36">How old is the child?</p>' + picker('Age', M.bands.map(function (x) { return x[1]; }), S.b, 'b', false) + '<p class="q36">What kind of visit?</p>' + picker('Kind of visit', C.visits.map(function (x) { return x[1]; }), S.v, 'v', false) + '<p class="q36">How long do you have?</p>' + picker('Time', C.times.map(function (x) { return x[1]; }), S.t, 't', false);
      h += '<div class="card36 b36" id="coOut" data-case><h3 class="ct">' + E(v[1]) + ', ' + E(band[1]) + ', ' + E(t[1].toLowerCase()) + '</h3>' + tag('In the first two minutes') + ul(C.ages[band[0]]) + tag('Do not leave without') + ul(v[2]) + tag('With ' + t[1].toLowerCase()) + '<p>' + E(t[2]) + '</p>' + tag('Before they leave') + ul(C.leave) + '</div>';
      h += '<p class="small muted">On this site: ' + v[3].map(function (l) { return '<a href="' + l[0] + '">' + E(l[1]) + '</a>'; }).join(' \u00b7 ') + '</p><div class="row noprint">' + btn('Print this card', 'print') + '</div>' + tail(id, false);
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    var ADOL = C.visits.map(function (x) { return x[0]; }).indexOf('adol'), TEEN = M.bands.length - 1;
    wire(box, function (a, n) {
      if (a === 'print') { printEl($('coOut')); return; }
      if (a !== 'b' && a !== 'v' && a !== 't') return;
      S[a] = +n;
      /* an adolescent's visit is always shown at the adolescent's age: choosing one moves the other */
      if (a === 'v' && S.v === ADOL) S.b = TEEN;
      if (a === 'b' && S.b !== TEEN && S.v === ADOL) S.v = 0;
      draw('[data-case]');
    });
    draw();
  }

  /* ================= end of clinic ================= */
  function debrief(id, Q) {
    var box = boxOf(id); if (!box || !Q) return;
    var S = { t: -1, w: -1 }, X1 = Q.exit;
    function draw(f) {
      var h = '';
      if (X1) {
        h += '<div class="card36 b36">' + tag('Twenty seconds') + '<p class="q36">' + E(X1.q) + '</p>' + picker(X1.q, X1.o.map(function (x) { return x[0]; }), S.w, 'who', true);
        if (S.w >= 0) { var o = X1.o[S.w], l = o[2]; h += '<div data-who>' + tag(X1.carry) + said(o[1]) + '<p class="uses"><b>' + E(X1.next) + ':</b> <a href="' + l[0] + (l[2] ? ':' + l[2] : '') + '">' + E(l[1]) + '</a></p></div>'; }
        h += '<p class="small muted">' + E(X1.keep) + '</p></div>';
      }
      h += '<details class="card36"' + (S.t >= 0 ? ' open' : '') + '><summary>If you have three minutes</summary><p class="small muted">Seven questions. Answer in your head, or in your own notebook without names.</p><ol>' + Q.qs.map(function (q) { return '<li>' + E(q) + '</li>'; }).join('') + '</ol><p class="q36">What was today mostly about?</p>' + picker('Today', Q.topics.map(function (x) { return x[0]; }), S.t, 'topic', true);
      if (S.t >= 0) { var t = Q.topics[S.t]; h += card(tag('Five minutes, tonight or tomorrow') + '<p><a href="' + t[1] + '">' + E(t[2]) + '</a></p>' + tag('Ask your supervisor') + said(t[3]) + tag('Try in the next clinic') + '<p>' + E(t[4]) + '</p>', true, ' data-ans'); }
      box.innerHTML = h + '</details>'; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'topic') { S.t = +n; draw('[data-ans]'); } else if (a === 'who') { S.w = +n; draw('[data-who]'); } });
    draw();
  }

  /* ================= my posting: plan, without a unit, opportunities ================= */
  function resChecks(list, sel, name) { return list.map(function (r) { return '<label class="opt36"><input type="checkbox" name="' + name + '" value="' + r[0] + '"' + (sel[r[0]] ? ' checked' : '') + '><span>' + E(r[1]) + '</span></label>'; }).join(''); }
  function planner(id) {
    var box = boxOf(id); if (!box || !X.acts) return;
    var sv = D.store.get('plan', {}) || {}, S = { w: +sv.w || 4, r: sv.r || {}, c: sv.c ? 1 : 0 }, RN = {}; X.res.forEach(function (r) { RN[r[0]] = r[1]; });
    box.innerHTML = '<fieldset class="optrow"><legend>How do you attend?</legend><label><input type="radio" name="plC" value="0"' + (S.c ? '' : ' checked') + '> Every day of a posting</label><label><input type="radio" name="plC" value="1"' + (S.c ? ' checked' : '') + '> One clinic a week</label></fieldset><div class="f37"><div><label for="plW" id="plWl">How many weeks do you have?</label><input type="number" id="plW" min="1" max="52" step="1" value="' + S.w + '"></div></div><fieldset class="resf"><legend class="q36">What is there, here or within reach?</legend>' + resChecks(X.res, S.r, 'plR') + '</fieldset><div class="row">' + btn('Make my plan', 'make', null, 'primary small') + '</div><div id="plOut" tabindex="-1"></div>';
    function make(focus) {
      var w = Math.max(1, Math.min(52, parseInt($('plW').value, 10) || 1)), r = {}; [].forEach.call(box.querySelectorAll('[name=plR]:checked'), function (c) { r[c.value] = 1; });
      var cl = +((box.querySelector('[name=plC]:checked') || {}).value || 0);
      S = { w: w, r: r }; if (cl) S.c = 1; D.store.set('plan', S);
      var can = [], cannot = [];
      X.acts.forEach(function (a) { var okk = !a[1].length || a[1].some(function (k) { return r[k]; }); (okk ? can : cannot).push(a); });
      if (cl) { clinics(w, can, cannot, focus); return; }
      if (w <= 2) can = can.filter(function (a) { return a[3]; });
      var weeks = [], i; for (i = 0; i < w; i++) weeks.push([]);
      var e1 = Math.max(1, Math.round(w * 0.25)), e3 = Math.max(1, Math.round(w * 0.3)), mid0 = Math.min(e1, w - 1), late0 = Math.max(w - e3, 0), cnt = [0, 0, 0];
      can.forEach(function (a) {
        var ph = a[2], lo = ph === 1 ? 0 : ph === 2 ? mid0 : late0, hi = ph === 1 ? e1 : ph === 2 ? Math.max(late0, mid0 + 1) : w;
        if (hi <= lo) { lo = 0; hi = w; } var k = lo + (cnt[ph - 1]++ % (hi - lo)); weeks[Math.min(k, w - 1)].push(a[0]);
      });
      var h = '<div id="plSheet"><h3 class="ct">A plan for ' + w + (w === 1 ? ' week' : ' weeks') + '</h3>' + (w <= 2 ? '<p class="small muted">With two weeks or less, this is only what not to leave without.</p>' : '') + weeks.map(function (L, k) { return L.length ? '<p class="q36">Week ' + (k + 1) + '</p>' + ul(L) : ''; }).join('') +
        '<p class="small muted">This is a floor, not a timetable. See children every day you can. It sets no requirement: your department and university do.</p>';
      if (cannot.length) h += '<p class="q36">Not possible with what is here</p><ul>' + cannot.map(function (a) { return '<li>' + E(a[0]) + ' <span class="small muted">Needs one of: ' + E(a[1].map(function (k) { return RN[k].charAt(0).toLowerCase() + RN[k].slice(1); }).join('; ')) + '.</span></li>'; }).join('') + '</ul><p><a href="#nounit">What each local service can teach, and what still needs a specialist</a></p>';
      h += '</div><div class="row noprint">' + btn('Copy the plan', 'copy') + btn('Print it', 'print') + '</div>';
      $('plOut').innerHTML = h; if (focus) $('plOut').focus();
    }
    /* one clinic a week: one thing for each clinic, what must not be missed first, and the rest named as what this leaves out */
    function clinics(w, can, cannot, focus) {
      var first = can.filter(function (a) { return a[3]; }), rest = can.filter(function (a) { return !a[3]; }), take = first.concat(rest).slice(0, w), left = first.concat(rest).slice(w), again = Math.max(0, w - take.length);
      take.sort(function (x, y) { return x[2] - y[2]; });
      var h = '<div id="plSheet"><h3 class="ct">One clinic a week: ' + w + (w === 1 ? ' clinic' : ' clinics') + '</h3><p class="small muted">One thing to aim for in each. Count clinics, not weeks: a holiday does not put you behind.</p><ol>' + take.map(function (a) { return '<li>' + E(a[0]) + '</li>'; }).join('') + '</ol>' + (again ? '<p>For the other ' + again + ': see a child again whom you have seen before. That is what a weekly clinic can teach and a short posting cannot.</p>' : '');
      if (left.length || cannot.length) h += '<p class="q36">What this leaves out</p><p class="small muted">Ask where else you could do these: a posting at another centre, or a few whole days here.</p>' + ul(left.concat(cannot).map(function (a) { return a[0]; }));
      $('plOut').innerHTML = h + '<p class="small muted">This is a floor, not a timetable. It sets no requirement: your department and university do.</p></div><div class="row noprint">' + btn('Copy the plan', 'copy') + btn('Print it', 'print') + '</div>'; if (focus) $('plOut').focus();
    }
    wire(box, function (a) {
      if (a === 'make') make(true);
      else if (a === 'copy') D.copy($('plSheet').innerText);
      else if (a === 'print') printEl($('plSheet'));
    });
    if (sv.w) make(false);
  }
  function nounit(id) {
    var box = boxOf(id); if (!box || !X.local) return;
    var list = X.res.filter(function (r) { return r[2] === 'local'; });
    box.innerHTML = '<fieldset class="resf"><legend class="q36">What is within reach of your college?</legend>' + resChecks(list, {}, 'nuR') + '</fieldset><div id="nuOut" aria-live="polite"></div>';
    function out() {
      var on = [].map.call(box.querySelectorAll('[name=nuR]:checked'), function (c) { return c.value; });
      var h = on.length ? on.map(function (k) { var L = X.local[k], nm = list.filter(function (r) { return r[0] === k; })[0][1]; return card('<h3 class="ct">' + E(nm) + '</h3><p>' + E(L[0]) + '</p>' + tag('You can learn here') + ul(L[1])); }).join('') : '<p class="given36">Tick what there is. With nothing ticked, the exercises on this site and a posting at another centre are where to start.</p>';
      h += card(tag('Still needs a child psychiatrist\'s supervision, here or at another centre') + ul(X.specialist) + '<p class="small muted">Nothing on this site, and no local arrangement, stands in for these.</p>', true);
      $('nuOut').innerHTML = h;
    }
    box.addEventListener('change', out); out();
  }
  function ladder(id, list, key, o) {
    var box = boxOf(id), LIST = list || X.ladder; if (!box || !LIST) return;
    o = o || {}; key = key || 'ladder';
    var St = D.store.get(key, {}) || {}, LVN = o.lv || X.ladderLv, P = o.pre || 'ld_', DONE = o.done || 4, show = false;
    /* 0.12: a row that nobody has answered is not an answer. Until this version the first step ("No opportunity yet", "Not yet") was shown from the start,
       and a note copied from an untouched record listed every row as a gap. Now a row begins as "Not answered", and the first step is kept only when it is chosen.
       A record kept by an older version cannot say whether an unmarked row was chosen or only shown. Such rows keep the step they showed, marked "to confirm",
       and they are not copied as gaps until the reader says that they are. Marks that were made are kept as they are. */
    var OLD = !St._v && LIST.some(function (L) { return St[L[0]]; });
    function row(k) { var s = St[k]; if (s && s.v != null) return { v: +s.v || 0, d: s.d, q: !!s.q }; return OLD ? { v: 0, q: true } : null; }
    function keep() { if (OLD) { LIST.forEach(function (L) { if (!St[L[0]]) St[L[0]] = { v: 0, q: 1 }; }); OLD = false; } St._v = 2; D.store.set(key, St); }
    function text() {
      var gaps = [], ans = 0, rest = 0;
      LIST.forEach(function (L) { var s = row(L[0]); if (!s || s.q) { rest++; return; } ans++; if (s.v < DONE) gaps.push('- ' + L[1] + ' (' + LVN[s.v].toLowerCase() + ')'); });
      if (!ans) return '';
      return (o.head || 'Child and adolescent psychiatry posting: what I have not yet done under supervision') + '\n\n' + (gaps.length ? gaps.join('\n') : 'Nothing outstanding among the rows I have answered.') + '\n\n' + (rest ? 'I have answered ' + ans + ' of ' + LIST.length + ' rows. The other ' + rest + ' are not listed, because I have not answered them.\n\n' : '') + (o.tail || 'Could we plan how I might get these, here or elsewhere?');
    }
    function draw(focusId) {
      var n = LVN.map(function () { return 0; }), un = 0, cf = 0;
      var h = '<p class="small muted">' + E(o.note || '"Practised in simulation" means on this site or in role-play. It never counts as supervised clinical work.') + '</p><p class="small muted">Every row begins as "Not answered". Choose a step only for what you can say something about. A row left alone is not counted as a gap.</p><ul class="lad37">' + LIST.map(function (L) {
        var s = row(L[0]), v = s ? s.v : -1; if (!s) un++; else if (s.q) cf++; else n[v]++;
        return '<li' + (s && !s.q && v >= DONE ? ' class="done"' : '') + (s ? '' : ' data-un') + '><label for="' + P + L[0] + '">' + E(L[1]) + '</label><div class="row"><select id="' + P + L[0] + '" data-ld="' + L[0] + '"><option value=""' + (s ? '' : ' selected') + '>Not answered</option>' + LVN.map(function (t, k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + E(t) + '</option>'; }).join('') + '</select>' + (s && !s.q && s.d ? '<span class="small muted">marked ' + E(D.fmt(D.parseD(s.d))) + '</span>' : '') + (s && s.q ? '<span class="small conf12">Shown by an older version, not chosen by you. ' + btn('It is my answer', 'sure', L[0], 'small') + '</span>' : '') + '</div></li>';
      }).join('') + '</ul>';
      h += card(tag('So far') + '<p><b>' + (LIST.length - un - cf) + '</b> of ' + LIST.length + ' answered' + (cf ? ' \u00b7 <b>' + cf + '</b> to confirm' : '') + (un ? ' \u00b7 <b>' + un + '</b> not answered' : '') + '</p><p>' + LVN.map(function (t, k) { return '<b>' + n[k] + '</b> ' + E(t.toLowerCase()); }).join(' \u00b7 ') + '</p><p class="small muted">' + E(o.so || 'A count of opportunities. It says nothing about how good you are, and the site keeps no score.') + '</p>', true) + '<p class="small muted">Everything here was marked by you. It is your own account, not a supervisor\'s signature.</p><div class="row noprint">' + btn(o.gaps || 'Copy the gaps for my supervisor', 'gaps', null, 'primary small') + '<button type="button" class="small" data-print="' + id + '">Print this record</button>' + btn('Clear my marks', 'clear') + '</div>';
      if (show) { var t = text(); h += '<div class="card36 prev12 noprint" data-prev tabindex="-1">' + tag('What will be copied') + (t ? '<p class="small muted">Exactly this, and nothing else. It goes to the clipboard of this device, and from there only where you paste it.</p><pre class="pre12">' + E(t) + '</pre><div class="row">' + btn('Copy this', 'copy', null, 'primary small') + btn('Close', 'shut') + '</div>' : '<p>You have not answered any row yet, so there is nothing to copy. A record that nobody has filled in is not a list of gaps.</p><div class="row">' + btn('Close', 'shut') + '</div>') + '</div>'; }
      box.innerHTML = h; if (focusId) { var e = focusId.charAt(0) === '[' ? box.querySelector(focusId) : $(focusId); if (e) e.focus(); }
    }
    box.addEventListener('change', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-ld'); if (!k) return; var v = e.target.value;
      if (OLD) keep();
      if (v === '') delete St[k]; else St[k] = { v: +v, d: D.iso(D.today()) };   /* the first step is kept when it is chosen: that is an answer */
      keep(); var y = window.scrollY; draw(P + k); window.scrollTo(0, y);
    });
    wire(box, function (a, n) {
      if (a === 'gaps') { show = true; draw('[data-prev]'); }
      else if (a === 'copy') { var t = text(); if (t) D.copy(t); }
      else if (a === 'shut') { show = false; draw(); var b = box.querySelector('[data-a="gaps"]'); if (b) b.focus(); }
      else if (a === 'sure') { if (OLD) keep(); if (St[n]) { St[n] = { v: +St[n].v || 0, d: D.iso(D.today()) }; keep(); var y = window.scrollY; draw(P + n); window.scrollTo(0, y); } }
      else if (a === 'clear') D.confirmBox('Clear your marks?', 'This removes every mark on this list from this device.', 'Clear them').then(function (y) { if (y) { St = { _v: 2 }; OLD = false; show = false; D.store.set(key, St); draw(); } });
    });
    draw();
  }

  /* ================= supervisor's room ================= */
  function room(id) {
    var box = boxOf(id); if (!box || !X.room) return;
    box.innerHTML = X.room.map(function (r) { return card('<h3 class="ct">' + E(r.t) + ' <span class="clock">' + E(r.time) + '</span></h3><ol>' + r.steps.map(function (s) { return '<li>' + E(s) + '</li>'; }).join('') + '</ol>' + tag('Listen for') + '<p>' + E(r.look) + '</p>'); }).join('') + '<p class="given36">' + E(X.teachq) + '</p>';
  }
  function audit(id) {
    var box = boxOf(id); if (!box || !X.ladder) return;
    var St = D.store.get('audit', {}) || {}, O = ['Not decided', 'Here', 'Partly', 'Not here'];
    function draw(focusId) {
      var gaps = X.ladder.filter(function (L) { return St[L[0]] === 3 || St[L[0]] === 2; });
      var h = '<ul class="lad37">' + X.ladder.map(function (L) { var v = +St[L[0]] || 0; return '<li><label for="au_' + L[0] + '">' + E(L[1]) + '</label><div class="row"><select id="au_' + L[0] + '" data-au="' + L[0] + '">' + O.map(function (t, k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div></li>'; }).join('') + '</ul>';
      h += '<div id="auSheet">' + card(tag('What this department cannot yet provide in full') + (gaps.length ? ul(gaps.map(function (L) { return L[1] + (St[L[0]] === 2 ? ' (partly)' : ''); })) : '<p>Nothing marked yet.</p>') + '<p class="small muted">For each gap: is there a local service that covers part of it, or a centre the resident could be posted to? <a href="train.html#nounit">What each local service can teach</a></p>', true) + '</div><div class="row noprint">' + btn('Copy the list', 'copy') + btn('Print it', 'print') + '</div>';
      box.innerHTML = h; if (focusId) { var e = $(focusId); if (e) e.focus(); }
    }
    box.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-au'); if (!k) return; var v = +e.target.value; if (v) St[k] = v; else delete St[k]; D.store.set('audit', St); var y = window.scrollY; draw('au_' + k); window.scrollTo(0, y); });
    wire(box, function (a) { if (a === 'copy') D.copy($('auSheet').innerText); else if (a === 'print') printEl($('auSheet')); });
    draw();
  }
  function watch(id) {
    var box = boxOf(id); if (!box || !X.form) return;
    var F = X.form;
    box.innerHTML = '<div id="waSheet"><div class="f37"><div><label for="waC">Resident: initials or a code only</label><input type="text" id="waC" maxlength="12" autocomplete="off"></div><div><label for="waD">Date</label><input type="date" id="waD" value="' + D.iso(D.today()) + '"></div></div>' +
      F.rows.map(function (r) { return '<fieldset class="optrow"><legend>' + E(r[0]) + '</legend>' + F.opts.map(function (o, k) { return '<label><input type="radio" name="wa_' + r[1] + '" value="' + k + '"> ' + E(o) + '</label>'; }).join('') + '</fieldset>'; }).join('') +
      '<div class="f37"><div><label for="waG">One thing done well, in the resident\'s hearing</label><textarea spellcheck="false" autocorrect="off" id="waG"></textarea></div><div><label for="waT">One thing to try next time</label><textarea spellcheck="false" autocorrect="off" id="waT"></textarea></div><div><label for="waH">Words you heard, exactly, for the mark that matters most</label><textarea spellcheck="false" autocorrect="off" id="waH"></textarea></div></div></div>' +
      '<p class="given36">' + E(X.teachq) + '</p><p class="small muted">Nothing about the child goes on this note. It is not kept on this device: copy or print it, and give it to the resident.</p><div class="row noprint">' + btn('Copy the note', 'copy', null, 'primary small') + btn('Print it', 'print') + btn('Clear', 'clear') + '</div>';
    wire(box, function (a) {
      if (a === 'copy') {
        var L = ['Observed child interview: a teaching note', 'Resident: ' + ($('waC').value || '(not filled)') + '   Date: ' + ($('waD').value || ''), ''];
        F.rows.forEach(function (r) { var c = box.querySelector('[name=wa_' + r[1] + ']:checked'); L.push(r[0] + ': ' + (c ? F.opts[+c.value] : '(not marked)')); });
        L.push('', 'Done well: ' + ($('waG').value || '(not filled)'), 'To try next time: ' + ($('waT').value || '(not filled)'), 'Words heard: ' + ($('waH').value || '(not filled)'), '', 'A teaching note. It certifies nothing.'); D.copy(L.join('\n'));
      } else if (a === 'print') printEl($('waSheet'));
      else if (a === 'clear') { [].forEach.call(box.querySelectorAll('input[type=radio]'), function (r) { r.checked = false; }); ['waC', 'waG', 'waT', 'waH'].forEach(function (k) { $(k).value = ''; }); $('waC').focus(); }
    });
  }

  /* ================= the home page: where are you in training? ================= */
  function home(id) {
    var box = boxOf(id, true); if (!box || !X.start) return;
    var R = [['pg', 'A psychiatry resident on a child psychiatry posting'], ['pgno', 'A resident whose college has no child psychiatry unit'], ['pdf', 'A post-doctoral fellow'], ['dm', 'A DM resident'], ['teach', 'A teacher or supervisor']];
    var ST = X.settings || [];
    function go(list) { return '<ul class="cgo">' + list.map(function (s) { return '<li><a href="' + s[0] + '"><b>' + E(s[1]) + '</b>' + (s[2] ? '<span>' + E(s[2]) + '</span>' : '') + '</a></li>'; }).join('') + '</ul>'; }
    function draw(f) {
      var cur = me(), i = R.map(function (r) { return r[0]; }).indexOf(cur), set = mySet(), k = ST.map(function (x) { return x[0]; }).indexOf(set);
      var h = picker('Where you are in training', R.map(function (r) { return r[1]; }), i, 'role', true);
      if (i >= 0) h += '<div class="card36 b36" data-ans>' + tag('Start here') + go(X.start[cur]) + '</div>';
      if (ST.length) {
        h += '<h3 class="ct" id="setH">Where do you work?</h3><p class="small muted">The exercises are the same everywhere. What changes is what your own clinic can teach you, and what to ask for elsewhere.</p>' + picker('Where you work', ST.map(function (x) { return x[1]; }), k, 'set', true);
        if (k >= 0) h += '<div class="card36 b36" data-set>' + tag('What this setting teaches well') + '<p>' + E(ST[k][2]) + '</p>' + tag('What to ask for') + '<p>' + E(ST[k][3]) + '</p>' + tag('Two places to begin') + go(ST[k][4]) + '<p class="small muted">' + E(X.settingNote) + '</p></div>';
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      var m = D.store.get('me', {}) || {};
      if (a === 'role') { m.role = R[+n][0]; D.store.set('me', m); draw('[data-ans]'); }
      else if (a === 'set') { m.set = ST[+n][0]; D.store.set('me', m); draw('[data-set]'); }
    });
    draw();
    var lb = $('lastBox'), last = D.store.get('last', null);
    if (lb && last && last.h && D.device() === 'own') { lb.hidden = false; lb.innerHTML = 'Continue where you left off: <a href="' + E(last.h) + '">' + E(last.p ? last.p + ': ' : '') + E(last.t) + (last.k ? ', ' + E(last.k) : '') + '</a>'; }
  }

  /* ================= six quiet days: better, or only quieter? (set from the prototype of 25 December 2026) ================= */
  function quiet(id, Q) {
    var box = boxOf(id); if (!box || !Q) return;
    var S;
    function reset() { S = { st: 0, a: -1, leap: -1, tries: 0, fresh: false }; }
    function draw(f) {
      var p = Q.prep, h = '<details class="card36"><summary>' + E(p.t) + '</summary><p>' + E(p.lead) + '</p>' + tag('Ask the child, in a way they can answer') + said(p.child) + tag('Ask the caregiver') + said(p.carer) + '<p class="given36">' + E(p.check) + '</p></details>';
      h += card('<p>' + E(Q.intro) + '</p>' + Q.notes.map(function (n) { return '<p class="who37">' + E(n[0]) + '</p>' + said(n[1]); }).join('') + '<p class="q36">' + E(Q.ask) + '</p>' + picker('Your first question', Q.opts, S.a, 'opt', true), false, ' data-case');
      if (S.a === 0) { var g = Q.again; h += card(tag('Think again') + '<h3 class="ct">' + E(g.t) + '</h3><p>' + E(g.lead) + '</p>' + tag('What the note actually establishes') + '<p>' + E(g.est) + '</p>' + tag('Try a more open question') + said(g.open) + '<p class="given36"><b>One distinction to keep:</b> ' + E(g.keep) + '</p>' + (S.st < 1 ? '<div class="row">' + btn('Hear what happened at lunch', 'go', 1, 'primary small') + '</div>' : ''), true, ' data-s0'); }
      if (S.st >= 1) { var n = Q.news; h += card(tag('New information: three accounts') + '<h3 class="ct">' + E(n.t) + '</h3><p>' + E(n.lead) + '</p><p class="who37">Teacher</p>' + said(n.teacher) + '<p class="who37">Nila</p><p class="said kid">' + E(n.nila) + '</p>' + '<p class="q36">' + E(n.task) + '</p>' + (S.st < 2 ? '<div class="row">' + btn('I have said it. Compare', 'go', 2, 'primary small') + '</div>' : ''), false, ' data-s1'); }
      if (S.st >= 2) { var c = Q.count; h += card(tag('Counting opportunities') + '<h3 class="ct">' + E(c.t) + '</h3><p>' + E(c.lead) + '</p><div class="wrap36"><table class="t36"><tbody>' + c.rows.map(function (r) { return '<tr><th scope="row" class="big37">' + E(r[0]) + '</th><td><b>' + E(r[1]) + '</b><br>' + E(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' + tag('A goal Nila can help evaluate') + '<p>' + E(c.goal) + '</p>' + (S.st < 3 ? '<div class="row">' + btn('See how a note can change in handover', 'go', 3, 'primary small') + '</div>' : ''), true, ' data-s2'); }
      if (S.st >= 3) {
        var L = Q.leap, right = S.leap === L.right;
        h += card(tag('Documentation: find the first leap') + '<h3 class="ct">' + E(L.t) + '</h3><p>' + E(L.lead) + '</p><div class="list37 col37" role="group" aria-label="Three records">' + L.recs.map(function (r, i) { return '<button type="button" class="small" data-a="leap" data-n="' + i + '" aria-pressed="' + (S.leap === i ? 'true' : 'false') + '">' + E(r[0] + ' / ' + r[1] + ': "' + r[2] + '"') + '</button>'; }).join('') + '</div>' +
          (S.leap < 0 ? '<p class="small muted">Choose the record where the account first says more than was observed.</p>' : '<p class="verdict" tabindex="-1"><b>' + E(right ? L.fb : (S.leap < L.right ? L.early : L.late)) + '</b></p>') +
          (right ? '<p class="q36">' + E(L.rehearse) + '</p>' + tag('One defensible handover') + said(L.hand) + tag('What you preserved') + '<p>' + E(L.kept) + '</p><p class="small muted">' + E(L.note) + '</p>' + (S.st < 4 ? '<div class="row">' + btn('Try the same skill in another case', 'go', 4, 'primary small') + '</div>' : '') : ''), false, ' data-s3');
      }
      if (S.st >= 4) {
        var F = Q.fresh;
        h += card(tag('A fresh example') + '<h3 class="ct">' + E(F.t) + '</h3><p>' + E(F.lead) + '</p><p class="who37">' + E(F.who) + '</p>' + said(F.said) + '<p class="q36">' + E(F.task) + '</p>' + (S.fresh ? '' : '<div class="row">' + btn('I have said it. Reveal the new information', 'fresh', null, 'primary small') + '</div>'), false, ' data-s4');
        if (S.fresh) h += card(tag(F.moret) + said(F.more) + tag('One defensible summary') + said(F.sum) + tag('Ask the child') + said(F.child) + '<p class="small muted">' + E(F.childn) + '</p><p class="given36">' + E(F.kept) + '</p>', true, ' data-s5') + '<p class="given36"><b>To keep:</b> ' + E(Q.take) + '</p><div class="row">' + btn('Run it again from the start', 'again') + '</div>' + tail(id, true);
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'opt') { if (S.st > 0) return; S.a = +n; if (S.a === 1) { S.st = 1; draw('[data-s1]'); } else draw('[data-s0]'); }
      else if (a === 'go') { S.st = Math.max(S.st, +n); draw('[data-s' + n + ']'); }
      else if (a === 'leap') { S.leap = +n; S.tries++; draw('[data-s3] .verdict'); }
      else if (a === 'fresh') { S.fresh = true; draw('[data-s5]'); }
      else if (a === 'again') { reset(); draw('[data-case]'); }
    });
    reset(); draw();
  }

  /* ================= the consultant's mind ================= */
  function mind(id, cases) {
    var box = boxOf(id); if (!box || !cases) return;
    var S = { c: 0, s: 0, open: false, lv: -1 };
    function lvDefault() { var r = LV || me(); return r === 'pdf' ? 1 : (r === 'dm' || r === 'teach') ? 2 : 0; }
    function draw(f) {
      var c = cases[S.c], sc = c.scenes[S.s], lv = S.lv < 0 ? lvDefault() : S.lv, ML = X.mindLv;
      var h = (cases.length > 1 ? picker('Consultations', cases.map(function (x) { return x.title; }), S.c, 'pick', true) : '') + '<p>' + E(c.who) + '</p>' + picker('Moments in the consultation', c.scenes.map(function (x, i) { return (i + 1) + '. ' + x.t; }), S.s, 'scene', false);
      h += card(tag('What happens') + '<h3 class="ct">' + E(sc.t) + '</h3>' + told(sc.see) + (S.open ? '' : gate(id, S.c + '.' + S.s, 'What might the consultant be noticing?', 'open', 'What you would note')), false, ' data-case');
      if (S.open) {
        h += card(yours(id, S.c + '.' + S.s) + tag('What the consultant may be noticing') + ul(sc.notice), true, ' data-ans');
        h += '<div class="card36">' + tag('The same moment, at three levels') + '<div class="list37" role="group" aria-label="Level of commentary">' + ML.map(function (m, k) { return btn(m[1], 'lv', k, 'small', k === lv); }).join('') + '</div><p class="who37">' + E(ML[lv][2]) + '</p><p class="mlv" tabindex="-1">' + E(sc.lv[lv]) + '</p></div>';
        h += '<div class="row">' + (S.s > 0 ? btn('The moment before', 'scene', S.s - 1) : '') + (S.s < c.scenes.length - 1 ? btn('The next moment', 'scene', S.s + 1, 'primary small') : '') + '</div>';
        if (sc.differ) h += '<details class="card36"><summary>Where two consultants might reasonably differ</summary>' + ul(sc.differ) + '</details>';
        if (S.s === c.scenes.length - 1) h += '<p class="given36"><b>To keep:</b> ' + E(c.close) + '</p><p class="given36 closeq">' + E(X.closeq) + '</p>';
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { S.c = +n; S.s = 0; S.open = false; draw('[data-case]'); }
      else if (a === 'scene') { S.s = +n; S.open = false; draw('[data-case]'); }
      else if (a === 'open') { S.open = true; draw('[data-ans]'); }
      else if (a === 'lv') { S.lv = +n; draw('.mlv'); }
    });
    REDRAW.push(function () { draw(); }); draw();
  }

  /* ================= the home page: how long do you have? ================= */
  function timeBox(id, T) {
    var box = boxOf(id, true); if (!box || !T) return;
    var R = X.remind || [], S = { t: -1, r: Math.floor(Math.random() * Math.max(R.length, 1)) };
    function draw(f) {
      var h = picker('Time you have', T.map(function (x) { return x[0]; }), S.t, 'time', false);
      if (S.t >= 0 && T[S.t][1] === 'remind') h += '<div class="card36 b36" data-ans>' + tag('One reminder') + '<p class="said" id="remindP">' + E(R[S.r % R.length]) + '</p><div class="row">' + btn('Another', 'more') + '</div></div>';
      else if (S.t >= 0) h += '<ul class="cgo" data-ans>' + T[S.t][2].map(function (s) { return '<li><a href="' + s[0] + '"><b>' + E(s[1]) + '</b><span>' + E(s[2]) + '</span></a></li>'; }).join('') + '</ul>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'time') { S.t = +n; draw('[data-ans]'); } else if (a === 'more') { S.r++; draw('[data-ans]'); } });
    draw();
  }

  /* ================= describe before you name ================= */
  function describe(id, sets) {
    var box = boxOf(id); if (!box || !sets) return;
    var S = { c: 0, open: false, txt: '' };
    function draw(f) {
      var c = sets[S.c], h = picker('Scenes', sets.map(function (x) { return x.title; }), S.c, 'pick', false) + card(tag('What happened') + told(c.text), false, ' data-case');
      h += '<div class="f37"><div><label for="dsT">Write two or three sentences that a stranger could picture. No clinical word.</label><textarea spellcheck="false" autocorrect="off" id="dsT" rows="4"></textarea></div></div><p class="small muted">Nothing you type here is kept. It goes when you leave the page.</p>';
      if (!S.open) h += '<div class="row">' + btn('I have written it. Compare', 'show', null, 'primary small') + '</div>';
      else h += card(tag('One plain description') + ul(c.model), true, ' data-ans') + '<p class="q36">Words that would have hidden it</p>' + c.hide.map(function (x) { return '<p class="part36"><span>' + E(x[0]) + '</span>' + E(x[1]) + '</p>'; }).join('') + '<p class="given36"><b>To keep:</b> describe first, in verbs. If a technical word is still needed afterwards, the reader can check it against what you saw.</p>' + (S.c < sets.length - 1 ? '<div class="row">' + btn('The next scene', 'pick', S.c + 1) + '</div>' : '') + tail(id, true);
      box.innerHTML = h; $('dsT').value = S.txt; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { S.c = +n; S.open = false; S.txt = ''; draw('[data-case]'); }
      else if (a === 'show') { S.txt = $('dsT').value; S.open = true; draw('[data-ans]'); }
    });
    draw();
  }

  /* ================= trace the handover: where did the account first say more than was observed? ================= */
  function leap(id, chains, O) {
    O = O || {};
    var box = boxOf(id); if (!box || !chains) return;
    var S = { c: 0, p: -1 };
    function draw(f) {
      var L = chains[S.c], right = S.p === L.right;
      var h = picker(O.pick || 'Chains', chains.map(function (x) { return x.title; }), S.c, 'pick', true);
      h += card(tag(O.tag || 'Find the first leap') + '<h3 class="ct">' + E(L.title) + '</h3><p>' + E(L.lead) + (O.lead ? ' ' + E(O.lead) : '') + '</p><div class="list37 col37" role="group" aria-label="' + E(O.list || 'The records, in order') + '">' + L.recs.map(function (r, i) { return '<button type="button" class="small" data-a="leap" data-n="' + i + '" aria-pressed="' + (S.p === i ? 'true' : 'false') + '">' + E(O.tag ? r[0] + '. ' + r[1] + ': ' + r[2] : r[0] + ' / ' + r[1] + ': "' + r[2] + '"') + '</button>'; }).join('') + '</div>' +
        (S.p < 0 ? '<p class="small muted">' + E(O.hint || 'Choose the record where the account first says more than its source.') + '</p>' : '<p class="verdict" tabindex="-1">' + lead1(right ? L.fb : (S.p < L.right ? L.early : L.late)) + '</p>'), false, ' data-case');
      if (right) h += card(tag(O.hand || 'One defensible handover') + (O.hand ? told(L.hand) : said(L.hand)) + tag(O.kept || 'What it kept') + '<p>' + E(L.kept) + '</p>', true, ' data-ans') + '<p class="small muted">' + E(O.foot || 'A spoken rehearsal. Real records belong in your hospital\'s own system.') + '</p><div class="row">' + (S.c < chains.length - 1 ? btn(O.next || 'The next chain', 'pick', S.c + 1, 'primary small') : '') + '</div>' + (S.c === chains.length - 1 ? tail(id, true) : lvCard(id));
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'pick') { S.c = +n; S.p = -1; draw('[data-case]'); } else if (a === 'leap') { S.p = +n; draw('.verdict'); } });
    draw();
  }

  /* ================= how sure are you? ================= */
  function calib(id, cases) {
    var box = boxOf(id); if (!box || !cases) return;
    var SC = X.calibScale || [], S = { c: 0, a: [] };
    function names(fit) { return fit.map(function (k) { return SC[k]; }).join(' or '); }
    function draw(f) {
      var c = cases[S.c], n = S.a.length, h = picker('Cases', cases.map(function (x) { return x.title; }), S.c, 'pick', false);
      h += card(tag('The claim') + '<h3 class="ct">' + E(c.title) + '</h3>' + said(c.claim) + '<p class="small muted">At each stage, say how sure you are that the claim is right. Answer before you read on.</p>', false, ' data-case');
      c.stages.forEach(function (st, i) {
        if (i > n) return;
        var done = i < n;
        h += '<div class="card36' + (done ? ' b36' : '') + '" data-st="' + i + '">' + tag('Stage ' + (i + 1) + ' of ' + c.stages.length) + '<p>' + E(st[0]) + '</p>' +
          (done ? '<p>You said: <b>' + E(SC[S.a[i]]) + '</b>.</p><p class="verdict" tabindex="-1"><b>Defensible here: ' + E(names(st[1])) + '.</b> ' + E(st[2]) + '</p>' : '<p class="q36">How sure are you that the claim is right?</p>' + picker('How sure you are', SC, -1, 'rate', false)) + '</div>';
      });
      if (n >= c.stages.length) h += '<div class="wrap36"><table class="t36"><caption>Your answers, beside what the text could support</caption><thead><tr><th scope="col">Stage</th><th scope="col">You said</th><th scope="col">Defensible</th></tr></thead><tbody>' + c.stages.map(function (st, i) { return '<tr><th scope="row">' + (i + 1) + '</th><td>' + E(SC[S.a[i]]) + '</td><td>' + E(names(st[1])) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="given36" data-take><b>To keep:</b> ' + E(c.close) + '</p><div class="row">' + (S.c < cases.length - 1 ? btn('Next case', 'pick', S.c + 1) : '') + btn('Start this one again', 'again') + '</div>' + tail(id, true);
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { S.c = +n; S.a = []; draw('[data-case]'); }
      else if (a === 'rate') { S.a.push(+n); draw('[data-st="' + (S.a.length - 1) + '"] .verdict'); }
      else if (a === 'again') { S.a = []; draw('[data-case]'); }
    });
    draw();
  }

  /* ================= the family's week ================= */
  function week(id, W) {
    var box = boxOf(id); if (!box || !W) return;
    var on = {};
    function out() {
      var used = {}, list = W.recs.filter(function (r) { return on[r[0]]; });
      list.forEach(function (r) { r[2].forEach(function (c) { var k = c[0] + '-' + c[1]; (used[k] = used[k] || []).push(r[1].split(',')[0]); }); });
      var free = 0; for (var d = 0; d < 7; d++) for (var sl = 2; sl < 4; sl++) if (!used[d + '-' + sl]) free++;
      var h = '<div class="wrap36"><table class="t36 wk37"><caption>Chetan\'s week' + (list.length ? ', with ' + list.length + ' of ' + W.recs.length + ' recommendations laid on it' : ', before anything is added') + '</caption><thead><tr><th scope="col">Day</th>' + W.slots.map(function (x) { return '<th scope="col">' + E(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        W.days.map(function (dn, d) { return '<tr><th scope="row">' + E(dn) + '</th>' + W.slots.map(function (_, sl) { var u = used[d + '-' + sl]; return '<td' + (u ? ' class="hit"' : '') + '>' + (u ? '<b>' + u.map(E).join(' + ') + '</b><s>' + E(W.base[d][sl]) + '</s>' : E(W.base[d][sl])) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      h += '<div class="card36 b36"><p><b>Afternoons and evenings with nothing added: ' + free + ' of 14.</b></p>' + (list.length ? list.map(function (r) { return '<p class="part36"><span>' + E(r[1]) + '</span>' + E(r[3]) + ' <i>Gives way:</i> ' + E(r[4]) + '</p>'; }).join('') + (W.child && on[W.child.k] ? '<p class="who37">' + E(W.child.who) + '</p>' + said(W.child.says) + '<p>' + E(W.child.ask) + '</p>' : '') : '<p class="small muted">Turn on a recommendation to see where it lands and what gives way.</p>') + '</div>';
      $('wkOut').innerHTML = h;
    }
    box.innerHTML = '<p>' + E(W.family) + '</p><fieldset class="resf"><legend class="q36">Six recommendations, each reasonable on its own</legend>' + W.recs.map(function (r) { return '<label class="opt36"><input type="checkbox" data-rec="' + r[0] + '"> <span>' + E(r[1]) + '</span></label>'; }).join('') + '</fieldset><div id="wkOut" aria-live="polite"></div>' +
      '<p class="q36">Now decide</p>' + ul(W.ask) + (X.cost ? '<details class="card36"><summary>What might this plan cost the child?</summary>' + ul(X.cost) + '<p class="small muted">Weigh these with the family and the child. They are not reasons to leave out care a child needs.</p></details>' : '') + '<p class="given36"><b>To keep:</b> ' + E(W.keep) + '</p>' + tail(id, true);
    box.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-rec'); if (k) { on[k] = e.target.checked; out(); } });
    out();
  }

  /* ================= evidence to practice: a sheet for journal club. About an article, never about a patient ================= */
  function journal(id, Q) {
    var box = boxOf(id); if (!box || !Q) return;
    var sv = D.store.get('journal', {}) || {}, t = null;
    box.innerHTML = '<div id="jlSheet"><div class="f37"><div><label for="jlA">The article: authors, journal, year</label><input type="text" id="jlA" autocomplete="off"></div></div>' +
      Q.map(function (q) { return '<div class="f37"><div><label for="jl_' + q[0] + '">' + E(q[1]) + '</label><p class="small muted" id="jlh_' + q[0] + '">' + E(q[2]) + '</p><textarea spellcheck="false" autocorrect="off" id="jl_' + q[0] + '" rows="3" aria-describedby="jlh_' + q[0] + '"></textarea></div></div>'; }).join('') +
      '<div class="f37"><div><label for="jlS">What I will say at journal club, in one sentence</label><textarea spellcheck="false" autocorrect="off" id="jlS" rows="2"></textarea></div></div></div>' +
      '<p class="small muted">Write about the article only. Nothing about a patient belongs on this sheet.</p><div class="row noprint">' + btn('Copy the sheet', 'copy', null, 'primary small') + btn('Print it', 'print') + btn('Clear', 'clear') + '</div>';
    function ids() { return ['jlA'].concat(Q.map(function (q) { return 'jl_' + q[0]; }), ['jlS']); }
    ids().forEach(function (k) { if (sv[k]) $(k).value = sv[k]; });
    function keep() { var o = {}; ids().forEach(function (k) { if ($(k).value) o[k] = $(k).value; }); D.store.set('journal', o); }
    box.addEventListener('input', function () { clearTimeout(t); t = setTimeout(keep, 400); });
    wire(box, function (a) {
      if (a === 'copy') { var L = ['Evidence to practice: ' + ($('jlA').value || '(article not named)'), '']; Q.forEach(function (q) { L.push(q[1], $('jl_' + q[0]).value || '(not answered)', ''); }); L.push('In one sentence: ' + ($('jlS').value || '(not written)')); D.copy(L.join('\n')); }
      else if (a === 'print') printEl($('jlSheet'));
      else if (a === 'clear') { ids().forEach(function (k) { $(k).value = ''; }); D.store.set('journal', {}); $('jlA').focus(); }
    });
  }

  /* ================= the consultant I am becoming: questions to think about. Nothing is typed, nothing is kept ================= */
  function deck(id, G) {
    var box = boxOf(id); if (!box || !G) return;
    var S = { g: 0, q: 0 };
    function draw(f) {
      var g = G[S.g];
      box.innerHTML = picker('Areas', G.map(function (x) { return x[0]; }), S.g, 'area', false) + card(tag(g[0] + ': question ' + (S.q + 1) + ' of ' + g[1].length) + '<p class="said" id="dkQ">' + E(g[1][S.q]) + '</p>', true, ' data-case') + '<div class="row">' + btn('Another question', 'next', null, 'primary small') + '</div>' +
        '<p class="small muted">Think about it, or talk it over with someone you trust. Nothing is typed here and nothing is kept.</p><p class="given36">If the work is weighing on you, tell a person: a mentor, a friend, your own doctor. This site offers no counselling and nobody reads what happens here.</p>';
      if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'area') { S.g = +n; S.q = 0; draw('[data-case]'); } else if (a === 'next') { S.q = (S.q + 1) % G[S.g][1].length; draw('[data-case]'); } });
    draw();
  }

  /* ================= "I would answer differently": the reader's better answer, sent by email. Nothing is sent by the site ================= */
  function differ(id) {
    var box = $(id), sec = box.closest('section'), h2 = sec && sec.querySelector('h2'), on = box.querySelector('[data-a=pick][aria-pressed=true]') || box.querySelector('[data-case] h3'), qs = box.querySelectorAll('.q36'), q = qs.length ? qs[qs.length - 1].textContent : '';
    var mail = (D.CFG.feedback || {}).email || '', head = 'Department Without Walls, Child and Adolescent Psychiatry Edition, version ' + (D.CFG.version || '') + '\nPart: ' + (h2 ? h2.textContent : id) + (on ? '\nCase: ' + on.textContent : '') + (q ? '\nAt: ' + q : '') + '\n\n';
    var acts = [];
    function text() { return head + 'What I would say instead, and why:\n' + $('dfT').value + '\n\nMy name and post, if I may be named:\n' + $('dfN').value + '\n'; }
    if (mail) acts.push({ label: 'Open in email', primary: true, fn: function () { if (D.idStop && D.idStop('sent')) return true; location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('DWW CAP Edition: I would answer differently') + '&body=' + encodeURIComponent(text()); } });
    acts.push({ label: 'Copy the text', primary: !mail, fn: function () { D.copy(text()); return true; } }, { label: 'Close' });
    D.modal('I would answer differently', '<p>Good clinicians differ. If yours is the better answer, it should be the one here.' + (mail ? ' This opens an email to <b>' + E(mail) + '</b>. The site itself sends nothing.' : '') + '</p><p class="small muted">' + E((h2 ? h2.textContent : '') + (on ? ': ' + on.textContent : '')) + '</p><label for="dfT">What would you say instead, and why? Nothing about a real child.</label><textarea spellcheck="false" autocorrect="off" id="dfT" rows="6"></textarea><label for="dfN">Your name and post, if you are willing to be named</label><input type="text" id="dfN" autocomplete="off">', acts);
  }

  /* ================= cards to look something up: common presentations, teaching cards, classes, scenes ================= */
  function folder(id, list, opt) {
    opt = opt || {};
    var box = boxOf(id); if (!box || !list) return;
    var S = { c: opt.closed ? -1 : 0 }, SH = id.replace(/Box$/, '') + 'Sheet';
    function body(x) { return typeof x === 'string' ? '<p>' + E(x) + '</p>' : (x.length && typeof x[0] !== 'string') ? x.map(function (r) { return '<p class="part36"><span>' + E(r[0]) + '</span>' + E(r[1]) + '</p>'; }).join('') : (x.length === 1 ? '<p>' + E(x[0]) + '</p>' : ul(x)); }
    function draw(f) {
      var h = (opt.note ? '<p>' + E(opt.note) + '</p>' : '') + picker(opt.pick || 'Cards', list.map(function (x) { return x.t; }), S.c, 'pick', !!opt.col);
      if (S.c >= 0) {
        var c = list[S.c];
        h += '<div id="' + SH + '" data-case>' + '<h3 class="ct">' + E(c.t) + '</h3>' + (c.says ? said(c.says) : '') + (c.sub ? '<p class="small muted">' + E(c.sub) + '</p>' : '') + (c.fact ? '<p class="factl">' + E(c.fact) + '</p>' : '');
        h += '<div class="' + (opt.grid ? 'g36' : opt.cols ? 'twoc' : '') + '">' + c.parts.map(function (p) { return card(tag(p[0]) + body(p[1]), false); }).join('') + '</div>';
        if (c.call) h += card(tag('Tell your consultant today') + ul(c.call), true, ' data-call');
        if (c.srcs) h += '<p class="read37"><b>Written from.</b> ' + c.srcs.map(function (r) { return '<a href="' + r[1] + '" target="_blank" rel="noopener">' + E(r[0]) + '</a> <span class="muted">(' + E(r[2]) + ')</span>'; }).join(' ') + '</p>';
        h += '</div>';
        if (c.l && c.l.length) h += '<p class="uses"><b>' + E(opt.uses || 'On this site:') + '</b> ' + c.l.map(function (l) { return '<a href="' + l[0] + '">' + E(l[1]) + '</a>'; }).join(' \u00b7 ') + '</p>';
        h += '<div class="row noprint">' + btn(opt.print || 'Print this card', 'print') + (S.c < list.length - 1 ? btn(opt.next || 'Next card', 'pick', S.c + 1) : '') + '</div>';
      } else if (opt.start) h += '<p class="given36">' + E(opt.start) + '</p>';
      if (opt.gone) h += '<p class="small muted">' + E(opt.gone) + '</p>';
      box.innerHTML = h; if (f) focusTo(box, '[data-case]');
    }
    wire(box, function (a, n) { if (a === 'pick') { S.c = +n; draw(1); } else if (a === 'print') printEl($(SH)); });
    if (!byAddress(id.replace(/Box$/, ''), list.length, function (n) { S.c = n; draw(); })) draw();
  }

  /* ================= words that are easily confused ================= */
  function terms(id, T) {
    var box = boxOf(id); if (!box || !T) return;
    box.innerHTML = '<div class="f37"><div><label for="tmQ">Find a word</label><input type="search" id="tmQ" autocomplete="off"></div></div><p class="small muted" id="tmN" aria-live="polite"></p><dl class="terms" id="tmOut"></dl>';
    function list(q) {
      var w = q.toLowerCase().split(/\s+/).filter(Boolean), r = T.filter(function (t) { var hay = t.join(' ').toLowerCase(); return w.every(function (x) { return hay.indexOf(x) >= 0; }); });
      $('tmN').textContent = r.length === T.length ? T.length + ' words.' : 'Showing ' + r.length + ' of ' + T.length + '.';
      $('tmOut').innerHTML = r.map(function (t) { return '<div><dt>' + E(t[0]) + '</dt><dd>' + E(t[1]) + '</dd><dd class="nt"><b>Not:</b> ' + E(t[2]) + '</dd></div>'; }).join('') || '<div><dd>Nothing found. Try a shorter word.</dd></div>';
    }
    $('tmQ').addEventListener('input', function () { list(this.value); }); list('');
  }

  /* ================= viva questions ================= */
  function viva(id, V) {
    var box = boxOf(id); if (!box || !V) return;
    var S = { g: 0, q: 0, open: false };
    function draw(f) {
      var g = V[S.g], q = g[1][S.q], last = S.q >= g[1].length - 1;
      var h = picker('Areas', V.map(function (x) { return x[0] + ' (' + x[1].length + ')'; }), S.g, 'area', false) + card(tag(g[0] + ': question ' + (S.q + 1) + ' of ' + g[1].length) + '<p class="said" id="vvQ">' + E(q[0]) + '</p>' + (S.open ? '' : gate(id, S.g + '.' + S.q, 'Compare')), false, ' data-case');
      if (S.open) h += card(yours(id, S.g + '.' + S.q) + tag('Points an examiner might listen for') + ul(q[1]), true, ' data-ans') + '<p class="small muted">You need not have said all of these. You need to have said one that they would not let you leave out, and to have said it first.</p><div class="row">' + (last ? (S.g < V.length - 1 ? btn('The next area', 'area', S.g + 1, 'primary small') : '') : btn('Next question', 'next', null, 'primary small')) + '</div>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'area') { S.g = +n; S.q = 0; S.open = false; draw('[data-case]'); } else if (a === 'next') { S.q++; S.open = false; draw('[data-case]'); } else if (a === 'show') { S.open = true; draw('[data-ans]'); } });
    REDRAW.push(function () { draw(); }); draw();
  }

  /* ================= three consultants, one child ================= */
  function three(id, T) {
    var box = boxOf(id); if (!box || !T) return;
    var S = { c: 0, o: -1 };
    function draw(f) {
      var c = T[S.c], h = picker('Children', T.map(function (x) { return x.title; }), S.c, 'pick', true) + card(tag('The child') + '<h3 class="ct">' + E(c.title) + '</h3>' + ps(c.story) + '<p class="q36">' + E(c.ask) + '</p>' + picker('What you would do first', c.opts, S.o, 'say', true) + (S.o < 0 ? '<p class="small muted">Choose before you read on. There is no wrong one here.</p>' : ''), false, ' data-case');
      if (S.o >= 0) {
        h += '<div class="g36" data-ans>' + c.views.map(function (v) { return card('<h3 class="ct">' + E(v[0]) + (v[1] === S.o ? ' <span class="mtag s-here">with you</span>' : '') + '</h3><p class="tag36">' + E(c.opts[v[1]]) + '</p>' + said(v[2]) + '<p class="small"><b>Would think again:</b> ' + E(v[3]) + '</p>'); }).join('') + '</div>';
        h += card(tag('Where all three agree') + ul(c.agree) + tag('What would settle it') + '<p>' + E(c.settle) + '</p>', true) + '<p class="given36"><b>To keep:</b> when two seniors disagree in front of you, find out whether they saw something different, or would only do something different. Then ask each what would make them change their mind.</p><div class="row">' + (S.c < T.length - 1 ? btn('Next child', 'pick', S.c + 1) : '') + '</div>' + tail(id, true);
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'pick') { S.c = +n; S.o = -1; draw('[data-case]'); } else if (a === 'say') { S.o = +n; draw('[data-ans]'); } });
    draw();
  }

  /* ================= ten minutes a day: a fixed path, one part at a time. It notes what has been opened, never how well ================= */
  function paths(id, P, mini) {
    var box = boxOf(id, mini); if (!box || !P) return;
    if (mini && D.heldC('pathsBox')) { box.innerHTML = ''; return; }
    P = P.map(function (p) { return { k: p.k, t: p.t, who: p.who, how: p.how, items: p.items.filter(function (i) { return !i[3] || !D.heldC(i[3]); }) }; }).filter(function (p) { return p.items.length; });
    function get() { var v = D.store.get('path', {}) || {}; return { k: v.k || '', done: v.done || {} }; }
    var LATER = [];   /* 0.19: parts put aside with "Not now". Kept for this visit only, and never counted as done */
    function cur(v) { return P.filter(function (p) { return p.k === v.k; })[0]; }
    function draw(f) {
      var v = get(), p = cur(v), h = '';
      if (mini && !p) h += '<p class="tdt">Ten minutes a day</p><p class="small">One part at a time. How long is your posting?</p><div class="list37" role="group" aria-label="On a posting during residency">' + P.slice(0, 3).map(function (x, i) { return btn(x.t, 'path', i, 'small', false); }).join('') + '</div><details class="more38"><summary>Other paths: one clinic a week, no unit, fellowship or DM</summary>' + (X.pathWho || []).map(function (w) {
        var L = P.map(function (x, i) { return i > 2 && x.who === w[0] ? btn(x.t, 'path', i, 'small', false) : ''; }).join('');
        return L ? '<p class="small phw">' + E(w[1]) + '</p><div class="list37" role="group" aria-label="' + E(w[1]) + ', other paths">' + L + '</div>' : '';
      }).join('') + '</details>';
      else if (!p || !mini) h += (X.pathWho || []).map(function (w) {
        return '<p class="' + (mini ? 'small phw' : 'q36') + '">' + E(w[1]) + '</p><div class="list37" role="group" aria-label="' + E(w[1]) + '">' + P.map(function (x, i) { return x.who === w[0] ? btn(x.t, 'path', i, 'small', x === p) : ''; }).join('') + '</div>';
      }).join('');
      if (p) {
        var left = p.items.filter(function (i) { return !v.done[i[4]]; }), n = p.items.length - left.length, nx = left.filter(function (i) { return LATER.indexOf(i[4]) < 0; })[0] || left[0];
        if (nx) h += '<div class="todayc" data-case><p class="tag36">' + E(p.t) + ': part ' + (n + 1) + ' of ' + p.items.length + '</p><p class="tdt"><a href="' + nx[0] + '">' + E(nx[1]) + '</a></p><p>' + E(nx[2]) + '</p><div class="row"><a class="btnl" href="' + nx[0] + '">Open it</a>' + btn('I have done this one', 'done', nx[4]) + (left.length > 1 ? btn('Not now. Show another', 'later', nx[4]) : '') + '</div></div>';
        else h += '<div class="todayc" data-case><p class="tdt">You have been through all ' + p.items.length + ' parts.</p><p>That means that you have opened them. It says nothing about how well. Take the one that was hardest to a teacher.</p></div>';
        if (mini) h += '<p class="small"><a href="train.html#paths">See the whole path, or choose another</a></p>';
        else h += '<p class="small muted">' + E(p.how) + ' Go at your own pace: nothing here counts days.</p><ol class="plist">' + p.items.map(function (i) { var d = !!v.done[i[4]]; return '<li' + (d ? ' class="dn"' : '') + '><label><input type="checkbox" data-pd="' + i[4] + '"' + (d ? ' checked' : '') + '><span class="vh">Done: ' + E(i[1]) + '</span></label><span><a href="' + i[0] + '">' + E(i[1]) + '</a><span class="pw">' + E(i[2]) + '</span></span></li>'; }).join('') + '</ol><div class="row noprint">' + btn('Clear the ticks', 'clear') + '</div>';
      } else if (!mini) h += '<p class="given36">Choose a length. You will get one part at a time, each about ten minutes.</p>';
      box.innerHTML = h; if (f) focusTo(box, '[data-case]');
    }
    wire(box, function (a, n) {
      var v = get();
      if (a === 'path') { v.k = P[+n].k; D.store.set('path', v); draw(1); }
      else if (a === 'done') { v.done[n] = 1; D.store.set('path', v); draw(1); }
      else if (a === 'later') { var at = LATER.indexOf(n); if (at >= 0) LATER.splice(at, 1); LATER.push(n); var pp = cur(v), open = pp ? pp.items.filter(function (i) { return !v.done[i[4]]; }) : []; if (open.every(function (i) { return LATER.indexOf(i[4]) >= 0; })) LATER = [n]; draw(1); }
      else if (a === 'clear') { var p = cur(v); p.items.forEach(function (i) { delete v.done[i[4]]; }); D.store.set('path', v); draw(1); }
    });
    box.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-pd'); if (!k) return; var v = get(); if (e.target.checked) v.done[k] = 1; else delete v.done[k]; D.store.set('path', v); draw(); var a = box.querySelector('[data-pd="' + k + '"]'); if (a) a.focus(); });
    draw();
  }

  /* ================= "I am stuck": help in five steps, beside every exercise ================= */
  function stuckAll() {
    var T = X.stuck || {}, L = X.stuckSteps || [];
    Object.keys(T).forEach(function (id) {
      var box = $(id); if (!box || D.heldC(id)) return;
      var t = T[id], n = 0, d = document.createElement('div'); d.className = 'x36 x37 xc stuck37 noprint'; d.setAttribute('data-stuck', id);
      function draw(move) {
        var h = '<div class="row"><button type="button" class="small" data-sk="more" aria-expanded="' + (n > 0 ? 'true' : 'false') + '"' + (n >= 5 ? ' disabled' : '') + '>' + (n === 0 ? 'I am stuck' : n >= 5 ? 'That is all the help here' : 'More help: ' + L[n].toLowerCase()) + '</button>' + (n > 0 ? '<button type="button" class="small" data-sk="hide">Hide the help</button>' : '') + '<button type="button" class="small quietb" data-sk="differ">I would answer differently</button></div><div class="skout" aria-live="polite">';
        for (var i = 0; i < n; i++) h += '<p class="part36"' + (i === n - 1 ? ' data-new tabindex="-1"' : '') + '><span>' + E(L[i]) + '</span>' + (i < 4 ? E(t[i]) : '<a href="' + t[4][0] + '">' + E(t[4][1]) + '</a>') + '</p>';
        d.innerHTML = h + '</div>';
        if (move) { var e = d.querySelector(n > 0 ? '[data-new]' : '[data-sk="more"]'); if (e) e.focus(); }
      }
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-sk]'); if (!b) return; var k = b.getAttribute('data-sk'); if (k === 'differ') { differ(id); return; } if (k === 'more') n = Math.min(n + 1, 5); else n = 0; draw(true); });
      draw(false); box.parentNode.insertBefore(d, box.nextSibling);
    });
  }

  /* ================= "What have I missed?": eleven areas to look back over, after a case ================= */
  var MISSED_ON = ['simBox', 'earlyBox', 'missingBox', 'longcaseBox', 'firstBox', 'medmapBox', 'scoreBox', 'abcBox', 'differenceBox', 'voicesBox', 'secondBox', 'detectiveBox', 'invisibleBox', 'growBox', 'archiveBox', 'quietBox', 'twoBox', 'lensesBox', 'opinionBox', 'prevdxBox', 'calibBox', 'mindBox', 'turningBox', 'clockBox', 'strengthsBox', 'agendaBox', 'mdtBox'];
  function missedAll() {
    var M = X.missed; if (!M) return;
    MISSED_ON.forEach(function (id) {
      var box = $(id); if (!box || D.heldC(id)) return;
      var d = document.createElement('details'); d.className = 'x36 x37 xc card36 missed37 noprint'; d.setAttribute('data-missed', id);
      d.innerHTML = '<summary>What have I missed?</summary><p class="small muted">Tick what you covered in this case. A question stays beside each area you did not.</p>' + M.map(function (m, i) { return '<label class="opt36"><input type="checkbox" name="ms_' + id + '_' + i + '"> <span><b>' + E(m[0]) + '</b><span class="mq">' + E(m[1]) + '</span></span></label>'; }).join('') + '<p class="given36">' + E(X.missedNote) + '</p>';
      var after = box.nextSibling && box.nextSibling.getAttribute && box.nextSibling.getAttribute('data-stuck') ? box.nextSibling : box;
      after.parentNode.insertBefore(d, after.nextSibling);
    });
  }

  /* ================= the challenges of training, and where each stands in this edition ================= */
  function cmap(id, M) {
    var box = boxOf(id); if (!box || !M) return;
    var ST = X.mapStatus, SG = X.mapStage, NM = X.mapNames || {}, KD = X.mapKinds || {}, DO = X.mapDo || [], S = { st: '', sg: '', ac: '', q: '' }, t = null;
    var all = []; M.forEach(function (d, k) { d[1].forEach(function (r) { all.push({ d: k, n: r[0], t: r[1], sg: r[2], st: r[3], l: r[4], m: r[5] }); }); });
    function lab(list, k) { for (var i = 0; i < list.length; i++) if (list[i][0] === k) return list[i][1]; return ''; }
    function n(k) { return all.filter(function (r) { return r.st === k; }).length; }
    function sub(d, num) { var t = ''; (d[2] || []).forEach(function (s) { if (num >= s[0]) t = s[1]; }); return t; }
    function row(r) {
      return '<li data-n="' + r.n + '"><span class="mn">' + r.n + '</span><div><span class="mt">' + E(r.t) + '</span> <span class="mtag s-' + r.st + '">' + E(lab(ST, r.st)) + '</span><span class="mtag">' + E(lab(SG, r.sg)) + '</span></div>' +
        (r.l.length ? '<div class="ml">' + r.l.map(function (x) { return '<a href="' + x + '">' + E(NM[x] || x) + '</a>'; }).join('') + '</div>' : '') + (r.m ? '<p class="mm">' + E(r.m) + '</p>' : '') + '</li>';
    }
    function words() { return S.q.toLowerCase().split(/\s+/).filter(Boolean); }
    function named(r) { var x = r.t.toLowerCase(); return words().every(function (w) { return x.indexOf(w) >= 0; }); }
    function match(r) {
      if (S.st && r.st !== S.st) return false;
      if (S.ac && !r.l.some(function (x) { return KD[x] === S.ac; })) return false;
      if (S.sg && !(r.sg === S.sg || r.sg === 'B')) return false;
      if (S.q) { var hay = (r.t + ' ' + M[r.d][0] + ' ' + sub(M[r.d], r.n) + ' ' + r.m + ' ' + r.l.map(function (x) { return NM[x] || ''; }).join(' ')).toLowerCase(); return words().every(function (w) { return hay.indexOf(w) >= 0; }); }
      return true;
    }
    function filters() {
      $('mapF').innerHTML = '<p class="tag36" id="mapF1">Where it stands</p><div class="list37" role="group" aria-labelledby="mapF1">' + btn('All ' + all.length, 'st', '', 'small', S.st === '') + ST.map(function (x) { return btn(x[1] + ' (' + n(x[0]) + ')', 'st', x[0], 'small', S.st === x[0]); }).join('') + '</div>' +
        '<p class="tag36" id="mapF2">Stage of training</p><div class="list37" role="group" aria-labelledby="mapF2">' + btn('Any stage', 'sg', '', 'small', S.sg === '') + btn('PG posting', 'sg', 'P', 'small', S.sg === 'P') + btn('Fellowship and DM', 'sg', 'A', 'small', S.sg === 'A') + '</div><p class="tag36" id="mapF3">What there is to do</p><div class="list37" role="group" aria-labelledby="mapF3">' + btn('Anything', 'ac', '', 'small', S.ac === '') + DO.map(function (x) { return btn(x[1], 'ac', x[0], 'small', S.ac === x[0]); }).join('') + '</div>';
    }
    function list() {
      var rows = all.filter(match), h = '', hit = [];
      if (S.q) {
        hit = rows.filter(named); var rel = rows.filter(function (r) { return hit.indexOf(r) < 0; });
        if (hit.length) h += '<h3 class="ct">Named in the challenge itself (' + hit.length + ')</h3><ul class="map37">' + hit.map(row).join('') + '</ul>';
        if (rel.length) h += '<h3 class="ct">Found in its group, its note or a linked part (' + rel.length + ')</h3><ul class="map37">' + rel.map(row).join('') + '</ul>';
      } else M.forEach(function (d, k) {
        var mine = rows.filter(function (r) { return r.d === k; }); if (!mine.length) return;
        h += '<h3 class="ct">' + (k + 1) + '. ' + E(d[0]) + '</h3>';
        if (!d[2]) { h += '<ul class="map37">' + mine.map(row).join('') + '</ul>'; return; }
        var last = null, open = false;
        mine.forEach(function (r) { var s = sub(d, r.n); if (s !== last) { h += (open ? '</ul>' : '') + '<h4 class="msub">' + E(s) + '</h4><ul class="map37">'; last = s; open = true; } h += row(r); });
        if (open) h += '</ul>';
      });
      $('mapOut').innerHTML = h || '<p class="given36">Nothing matches. Try fewer words, or another filter.</p>';
      $('mapCount').textContent = 'Showing ' + rows.length + ' of ' + all.length + '.' + (S.q && rows.length ? ' ' + hit.length + ' named in the challenge itself.' : '');
    }
    box.innerHTML = '<div class="card36 b36" id="mapSum"><p><b>Of ' + all.length + ' challenges:</b> ' + ST.map(function (x) { return n(x[0]) + ' ' + (X.mapSay || {})[x[0]]; }).join('; ') + '.</p><p class="small muted">The list is a planning document, not a count of how common each problem is. "An exercise is here" means only that one exists. It does not mean that anyone has learnt it, and none of the exercises has been checked by a teacher.</p></div>' +
      '<div class="f37"><div><label for="mapQ">Find a word</label><input type="search" id="mapQ" autocomplete="off"></div></div><details class="card36 mapfd" id="mapFd"' + (window.innerWidth > 640 ? ' open' : '') + '><summary>Choose by where it stands, by stage, or by what there is to do</summary><div id="mapF"></div></details><p class="small muted" id="mapCount" aria-live="polite"></p><div id="mapOut"></div>';
    filters(); list();
    wire(box, function (a, v) {
      if (a !== 'st' && a !== 'sg' && a !== 'ac') return;
      S[a] = v || ''; filters(); list();
      var b = box.querySelector('#mapF [data-a=' + a + '][aria-pressed=true]'); if (b) b.focus();
    });
    $('mapQ').addEventListener('input', function () { clearTimeout(t); var v = this.value; t = setTimeout(function () { S.q = v.trim(); list(); }, 150); });
  }

  /* ================= 0.6: the second encounter. One idea met three times, days apart, in three families.
     On the reader's own device it remembers which visit is next and from when. On any other device a code carries it. Nothing typed is kept, and nothing is added up ================= */
  function due(d) { return d && D.parseD(d) <= D.today(); }
  function again(id, T, O) {
    var box = boxOf(id); if (!box || !T) return;
    var S = { t: -1, v: 0, st: 0, nud: 0, ask: [], w: 0, op: -1, oth: -1, mk: {}, cl: -1, teach: 0, pr: -1, tm: {} };
    function st() { return D.store.get('again', {}) || {}; }
    function own() { return D.device() === 'own'; }
    function fresh(t, v) { var k = S.teach; S = { t: t, v: v, st: 0, nud: 0, ask: [], w: Math.floor(Math.random() * 3), op: -1, oth: -1, mk: {}, cl: -1, teach: k, pr: -1, tm: {} }; forget(id, t + '.'); }
    function finish() {   /* the visit has been worked to its end: the next one waits */
      if (!own() || S.teach) return; var a = st(), c = T[S.t].code, r = a[c] || { v: 0 }; if (S.v < r.v && r.v < 3) return;
      a[c] = { v: S.v + 1, d: S.v < 2 ? D.iso(D.addDays(D.today(), O.days[S.v])) : D.iso(D.today()) }; D.store.set('again', a);
    }
    function status(t) { var r = st()[t.code]; if (!r) return ''; if (r.v >= 3) return 'all three done'; return 'visit ' + (r.v + 1) + (due(r.d) ? ' is ready' : ' from ' + D.fmt(D.parseD(r.d))); }
    function top(t, v) { return card(tag(t.code + ' ' + (S.v + 1)) + '<h3 class="ct">' + E(v.who) + '</h3>' + told(v.told) + v.says.map(function (x) { return '<p class="who37">' + E(x[0]) + '</p>' + said(x[1]); }).join(''), false, ' data-case'); }
    function marks(t) {
      if (S.teach) return teachM(t);
      return card(tag('Look back. Three things this thread is about') + t.marks.map(function (m, i) { return '<p class="q36">' + E(m) + '</p>' + picker(m, O.self, S.mk[i] == null ? -1 : S.mk[i], 'mk' + i, false); }).join('') + '<p class="small muted">' + E(O.note) + '</p>', false, ' data-marks');
    }
    function teachM(t) {
      return '<div id="agT">' + card(tag('With a resident: what you heard') + '<ol>' + O.teach.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ol><p class="q36">Which one did you think would be left out?</p>' + picker('Your guess, before the visit', t.marks, S.pr, 'pr', true) +
        t.marks.map(function (m, i) { return '<fieldset class="optrow"><legend>' + E(m) + '</legend>' + O.seen.map(function (o, k) { return '<label><input type="radio" name="agm' + i + '" value="' + k + '"' + (S.tm['m' + i] === k ? ' checked' : '') + '> ' + E(o) + '</label>'; }).join('') + '<label class="agw" for="agw' + i + '">The words you heard</label><input type="text" id="agw' + i + '" data-w="' + i + '" value="' + E(S.tm['w' + i] || '') + '" autocomplete="off"></fieldset>'; }).join('') +
        '<div class="f37"><div><label for="agN">One thing to do again, with another family, and when</label><input type="text" id="agN" data-w="n" value="' + E(S.tm.wn || '') + '" autocomplete="off"></div></div>', false, ' data-marks') + '</div><div class="row noprint">' + btn('Copy the slip for the resident', 'slip', null, 'primary small') + btn('Print it', 'slipp') + '</div><p class="small muted">Nothing on the slip is kept here. Give it to the resident. It certifies nothing.</p>';
    }
    function after(t) {
      var h = '', nx = S.v < 2;
      if (nx) {
        var r = st()[t.code];
        h += '<div class="todayc" data-next><p class="tag36">The next visit</p><p class="tdt">' + E(t.code + ' ' + (S.v + 2)) + '</p><p>' + E(O.gap[S.v]) + '</p>' + (own() && r && !S.teach ? '<p>It is noted for <b>' + E(D.fmt(D.parseD(r.d))) + '</b>. The home page will tell you.</p>' : '<p>Write the code on your card. This device does not remember it.</p>') + '<div class="row">' + btn('Open it now anyway', 'open', S.t + ':' + (S.v + 1) + ':1') + btn('Another thread', 'list') + '</div></div>';
      } else h += card(tag('One idea, three families') + '<ul>' + t.v.map(function (v, i) { return '<li><b>' + E(v.who) + '</b> ' + E(i < 2 ? v.nudge : 'One report, and three ways for it to be true.') + '</li>'; }).join('') + '</ul>', true) + '<div class="row">' + btn('Another thread', 'list', null, 'primary small') + '</div>';
      return h;
    }
    function early(t, v) {   /* visits one and two */
      var k = S.t + '.' + S.v, h = '<p class="q36"' + (S.st === 0 ? ' data-cur' : '') + '>1. ' + E(v.ask) + '</p>';
      if (S.st === 0) return h + gate(id, k + 'a', 'See what you find out', 'go', 'Your question, in a few words') + '<div class="row">' + (S.nud ? '' : btn('Give me a nudge', 'nudge')) + '</div>' + (S.nud ? '<p class="given36" data-nudge>' + E(v.nudge) + '</p>' : '');
      h += card(yours(id, k + 'a') + (S.nud ? '' : tag('A question that opens it') + '<p>' + E(v.nudge) + '</p>') + tag('What you then find out') + ps(v.more), true, ' data-ans="0"');
      h += '<p class="q36"' + (S.st === 1 ? ' data-cur' : '') + '>2. ' + E(v.then) + '</p>';
      if (S.st === 1) return h + gate(id, k + 'b', 'Compare', 'go', 'What you would say');
      return h + card(yours(id, k + 'b') + tag('One way to think about it') + ul(v.model) + tag('It could be said like this') + said(v.say), true, ' data-ans="1"') + '<p class="given36"><b>To keep:</b> ' + E(t.carry) + '</p>' + marks(t) + after(t) + tail(id, true);
    }
    function late(t, v) {   /* visit three: the same report can be true in three ways, and the reader gets one of them */
      var W = v.ways[S.w], h = '<p class="q36" data-cur>You have time for three questions. Choose them.</p><div class="list37 col37" role="group" aria-label="Questions">' + v.asks.map(function (q, i) { return btn(q, 'ask', i, 'small', S.ask.indexOf(i) >= 0); }).join('') + '</div>';
      if (S.ask.length) h += card(S.ask.map(function (i) { return '<p class="part36"><span>' + E(v.asks[i]) + '</span>' + E(W.a[i]) + '</p>'; }).join(''), true, ' data-ans="0"');
      if (S.ask.length < 3) return h + '<p class="small muted">' + (3 - S.ask.length) + (S.ask.length === 2 ? ' question' : ' questions') + ' left.</p>';
      h += '<p class="q36" data-q2>On what you have heard, what does the report mean?</p>' + picker('Your conclusion', v.opts, S.op, 'op', true);
      if (S.op < 0) return h;
      var had = v.key.filter(function (i) { return S.ask.indexOf(i) >= 0; }), miss = v.key.filter(function (i) { return S.ask.indexOf(i) < 0; }), fb;
      if (S.op === 3) fb = had.length < 2 ? 'That is a sound answer to what you asked. One question would have told you more.' : 'You could say a little more than that. You had asked the two questions that tell the three apart.';
      else if (S.op === W.truth) fb = had.length ? 'Yes. And you asked something that could show it.' : 'You are right, and nothing that you asked could have told you so. Another day the same answers would fit something else.';
      else fb = had.length ? 'Look again. That is not what you were told.' : 'Not this time. Your three questions could not have told you, so "I cannot tell yet" was the safer answer.';
      h += card('<p class="verdict" tabindex="-1"><b>' + E(fb) + '</b></p>' + miss.map(function (i) { return '<p class="part36"><span>You did not ask: ' + E(v.asks[i]) + '</span>' + E(W.a[i]) + '</p>'; }).join('') + tag('This time: ' + v.opts[W.truth]) + '<p>' + W.why + '</p>' + tag('It could be said like this') + said(W.say), true, ' data-ans="1"');
      var O2 = [0, 1, 2].filter(function (i) { return i !== S.w; });
      h += '<p class="q36">The same report, true in two other ways</p>' + picker('The other two', O2.map(function (i) { return v.opts[v.ways[i].truth]; }), O2.indexOf(S.oth), 'oth', true);
      if (S.oth >= 0) { var P = v.ways[S.oth]; h += card(v.key.map(function (i) { return '<p class="part36"><span>' + E(v.asks[i]) + '</span>' + E(P.a[i]) + '</p>'; }).join('') + '<p>' + P.why + '</p>' + said(P.say), true, ' data-oth'); }
      return h + '<p class="given36"><b>To keep:</b> ' + E(t.carry) + '</p>' + marks(t) + after(t) + tail(id, true);
    }
    function draw(f) {
      var h;
      if (S.t < 0) {
        h = '<p>' + E(O.intro) + '</p><p class="q36" data-case>Six threads</p><ul class="cgo thr">' + T.map(function (t, i) { var r = st()[t.code], s = own() ? status(t) : ''; return '<li><button type="button" class="thrb" data-a="open" data-n="' + i + ':' + (r && own() ? Math.min(r.v, 2) : 0) + '"><b>' + E(t.code) + '</b><span>' + E(s || 'three short visits') + '</span></button></li>'; }).join('') + '</ul>';
        h += '<details class="card36"><summary>I have a code</summary><p class="small muted">Use this on a shared device, or to go back to a visit.</p>' + T.map(function (t, i) { return '<p class="who37">' + E(t.code) + '</p><div class="list37" role="group" aria-label="' + E(t.code) + '">' + [0, 1, 2].map(function (v) { return btn(t.code + ' ' + (v + 1), 'open', i + ':' + v); }).join('') + '</div>'; }).join('') + '</details>';
        h += '<label class="opt36"><input type="checkbox" data-teach' + (S.teach ? ' checked' : '') + '><span>I am doing this with a resident. Give me the teacher\'s version.</span></label>' + (own() ? '' : '<p class="small muted">On your own device this page would remember which visit comes next, and nothing else.</p>');
      } else {
        var t = T[S.t], v = t.v[S.v];
        h = '<div class="row">' + btn('All six threads', 'list') + '</div>';
        if (S.v > 0 && S.st === 0 && !S.ask.length && !S.teach) h += card('<p class="q36">' + E(O.clinic) + '</p>' + picker(O.clinic, O.clinicO, S.cl, 'cl', true) + (S.cl >= 0 ? '<p class="verdict" tabindex="-1">' + E(['Good. Did anything surprise you?', 'That counts. Next time, try to get there before the reminder.', O.after, 'Clinics do not hand out chances evenly. Ask your supervisor for a family that is back for review.'][S.cl]) + '</p>' : ''));
        if (S.teach && S.st === 0 && !S.ask.length) h += card(tag('Before you begin') + '<p>' + E(O.teach[0]) + '</p>' + ul(t.marks));
        var R = own() ? st()[t.code] : null;
        if (R && !S.teach && !S.go && R.v === S.v && S.v > 0 && !due(R.d)) h += '<div class="todayc" data-case><p class="tdt">' + E(t.code + ' ' + (S.v + 1)) + ' is for ' + E(D.fmt(D.parseD(R.d))) + '</p><p>The wait is part of the exercise. An idea that you have to find again is one that stays.</p><div class="row">' + btn('Another thread', 'list', null, 'primary small') + btn('Open it now anyway', 'now') + '</div></div>';
        else h += top(t, v) + (S.v < 2 ? early(t, v) : late(t, v));
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'open') { var x = n.split(':'); fresh(+x[0], +x[1]); if (x[2]) S.go = 1; draw('[data-case]'); }
      else if (a === 'list') { S.t = -1; draw('[data-case]'); }
      else if (a === 'now') { S.go = 1; draw('[data-case]'); }
      else if (a === 'nudge') { S.nud = 1; draw('[data-nudge]'); }
      else if (a === 'go') { S.st++; if (S.st === 2) finish(); draw(S.st === 2 ? '[data-ans="1"]' : '[data-ans="0"]'); }
      else if (a === 'ask') { var i = +n; if (S.ask.indexOf(i) >= 0 || S.ask.length >= 3) return; S.ask.push(i); draw(S.ask.length === 3 ? '[data-q2]' : null); if (S.ask.length < 3) { var b = box.querySelector('[data-a=ask][data-n="' + i + '"]'); if (b) b.focus(); } }
      else if (a === 'op') { if (S.op >= 0) return; S.op = +n; finish(); draw('.verdict'); }
      else if (a === 'oth') { S.oth = [0, 1, 2].filter(function (i) { return i !== S.w; })[+n]; draw('[data-oth]'); }
      else if (a === 'cl') { S.cl = +n; draw('.verdict'); }
      else if (a === 'pr') { S.pr = +n; draw(); var p = box.querySelector('[data-a=pr][data-n="' + n + '"]'); if (p) p.focus(); }
      else if (/^mk\d$/.test(a)) { S.mk[+a.slice(2)] = +n; draw(); var m = box.querySelector('[data-a=' + a + '][data-n="' + n + '"]'); if (m) m.focus(); }
      else if (a === 'slipp') printEl($('agT'));
      else if (a === 'slip') {
        var t = T[S.t], L = ['The second encounter: ' + t.code + ' ' + (S.v + 1), 'Date: ' + D.fmt(D.today()), ''];
        t.marks.forEach(function (m, i) { L.push(m + ': ' + (S.tm['m' + i] == null ? '(not marked)' : O.seen[S.tm['m' + i]]) + (S.tm['w' + i] ? '. Heard: "' + S.tm['w' + i] + '"' : '')); });
        L.push('', 'To do again, and when: ' + (S.tm.wn || '(not filled)'), '', 'A teaching note about an invented family. It certifies nothing.'); D.copy(L.join('\n'));
      }
    });
    box.addEventListener('change', function (e) { var x = e.target; if (x.hasAttribute('data-teach')) { S.teach = x.checked ? 1 : 0; return; } var m = /^agm(\d)$/.exec(x.name || ''); if (m) S.tm['m' + m[1]] = +x.value; });
    box.addEventListener('input', function (e) { var w = e.target.getAttribute && e.target.getAttribute('data-w'); if (w != null) S.tm['w' + w] = e.target.value; });
    function fromHash() { var m = /^#again:([A-Za-z]+)([123])$/.exec(location.hash || ''), i; if (!m) return false; for (i = 0; i < T.length; i++) if (T[i].code === m[1].toUpperCase()) { fresh(i, +m[2] - 1); draw(); return true; } return false; }
    window.addEventListener('hashchange', fromHash);
    REDRAW.push(function () { draw(); }); if (!fromHash()) draw(); if (D.onDevice) D.onDevice(function () { if (S.t < 0) draw(); });
  }
  /* the home page: is a second visit waiting? */
  function againHome(id, codes) {
    var box = $(id); if (!box || !codes || D.heldC('againBox')) return;
    function draw() {
      var a = D.device() === 'own' ? (D.store.get('again', {}) || {}) : {}, r = codes.filter(function (c) { return a[c] && a[c].v < 3 && due(a[c].d); })[0], n = codes.filter(function (c) { return a[c] && a[c].v < 3 && !due(a[c].d); }).sort(function (x, y) { return a[x].d < a[y].d ? -1 : 1; })[0];
      box.innerHTML = r ? '<b>A second encounter is ready.</b> <a href="reason.html#again:' + r + (a[r].v + 1) + '">Open ' + E(r + ' ' + (a[r].v + 1)) + '</a>' : n ? '<b>Next:</b> ' + E(n + ' ' + (a[n].v + 1)) + ', from ' + E(D.fmt(D.parseD(a[n].d))) + '.' : '<a href="reason.html#again">The second encounter</a>: one idea, three families, days apart.';
    }
    draw(); if (D.onDevice) D.onDevice(draw);
  }

  /* ================= 0.6: cases that branch. Three decisions; what follows depends on the last one; an unsafe choice has to be taken back ================= */
  function sim(id, C, O) {
    var box = boxOf(id); if (!box || !C) return;
    /* 0.12: an outside review chose the first answer twelve times and was called strong twelve times; each of those answers was also the longest.
       The choices are now shown in an order that is set in the data, one order for each decision, the same on every screen and at every reload (n.ord holds it).
       What is kept about a choice is still its own number, so an address, a taken-back choice and "what you learnt on the way" mean what they did.
       Before the choices are shown the reader is asked to answer aloud (sp marks the decisions for which that was done). Nothing is typed, and nothing is kept. */
    var S = { c: 0, on: false, p: [], back: {}, w: false, tw: false, sp: {} };
    function reset(c, sp) { S = { c: c, on: false, p: [], back: {}, w: false, tw: false, sp: sp || {} }; forget(id, c + '.'); }
    function order(n) { return n.ord && n.ord.length === n.opts.length ? n.ord : n.opts.map(function (x, j) { return j; }); }
    function g(o) { return '<span class="gr g-' + o.g + '">' + E(O.names[o.g]) + '</span>'; }
    /* 0.20: the record at the end was written for the visit in which every strong choice was made, and was shown after every path. An outside audit ended Mehul's call
       without sending anything and was shown a note saying that advice had been sent. The record now says which visit it belongs to, and after any other path it lists
       what was not done on the path taken, so that nobody practises writing down something that did not happen. */
    function note20(c) {
      var miss = []; c.n.forEach(function (n, i) { var o = n.opts[S.p[i]]; if (o && o.g !== 's') n.opts.forEach(function (x) { if (x.g === 's') miss.push(x.t); }); });
      if (!miss.length) return tag(O.note) + ul(c.note) + '<p class="small muted">These lines fit the path you took. In a real record, write only what was done and found, and the time of anything that was urgent.</p>';
      return tag('A record of a different visit: the one in which every strong choice was made') + ul(c.note) + '<p data-notdone><b>Your visit was not that one.</b> On the path you took these were not done, so your own record cannot say them:</p>' + ul(miss) + '<p class="small muted">Write what you did, what you sent and to whom, and what you did not ask. "Not asked" is an honest entry. "Nil" for something that nobody asked is not.</p>';
    }
    function draw(f) {
      var c = C[S.c], h = picker('Cases', C.map(function (x) { return x.t; }), S.c, 'pick', true), k = S.p.length, done = false;
      h += card(tag(c.tag) + '<h3 class="ct">' + E(c.t) + '</h3><p class="small muted">' + E(O.open) + '</p>' + c.open.map(function (r) { return '<p class="part36"><span>' + E(r[0]) + '</span>' + E(r[1]) + '</p>'; }).join('') + (S.on ? '' : '<div class="row">' + btn('Begin', 'on', null, 'primary small') + '</div>'), false, ' data-case');
      if (S.on) c.n.forEach(function (n, i) {
        if (i > k) return;
        var last = i > 0 ? S.p[i - 1] : -1, pre = n.pre && n.pre[last], pick = S.p[i], o = pick == null ? null : n.opts[pick];
        if (i > 0 && n.opts && c.n[i - 1].opts[S.p[i - 1]].g === 'h') return;
        h += '<div class="card36 node" data-node="' + i + '">' + tag('Decision ' + (i + 1) + ' of ' + c.n.length) + (pre ? '<p>' + E(pre) + '</p>' : '') + '<p class="q36">' + E(n.ask) + '</p>';
        if (!o && !S.sp[i]) h += '<div class="say12" data-say="' + i + '"><p><b>' + E(O.say) + '</b> ' + E(O.sayhow) + '</p><div class="row">' + btn(O.show, 'say', i, 'primary small') + '</div></div>';
        else if (!o) h += '<div class="list37 col37" role="group" aria-label="What you could do" data-opts="' + i + '">' + order(n).map(function (j) { var x = n.opts[j], b = S.back[i + ':' + j]; return '<button type="button" class="small" data-a="do" data-n="' + j + '"' + (x.id ? ' data-id="' + E(x.id) + '"' : '') + (b ? ' disabled' : '') + '>' + E(x.t) + (b ? ' <b>(taken back)</b>' : '') + '</button>'; }).join('') + '</div>';
        else h += '<p class="chose"><span>You chose</span>' + E(o.t) + '</p>' + g(o) + '<p class="said plain" data-res="' + i + '">' + E(o.what) + '</p><p>' + E(o.why) + '</p>' + (o.src ? '<p class="small muted">Leans on: ' + E(o.src) + '.</p>' : '') + (o.g === 'h' ? '<div class="row">' + btn('Take it back, and choose again', 'undo', i, 'primary small') + '</div>' : '');
        h += '</div>';
      });
      done = S.on && k === c.n.length && c.n[k - 1].opts[S.p[k - 1]].g !== 'h';
      if (done) {
        h += card(tag('The path you took') + '<ol class="pth">' + c.n.map(function (n, i) { var o = n.opts[S.p[i]], b = Object.keys(S.back).filter(function (x) { return x.split(':')[0] === String(i); }).length; return '<li>' + g(o) + ' ' + E(o.t) + (b ? ' <span class="small muted">After taking back ' + (b === 1 ? 'one choice' : b + ' choices') + '.</span>' : '') + '</li>'; }).join('') + '</ol><p class="small muted">Go back and take another path. The weaker ones are worth seeing: most real mistakes look like them.</p><div class="row">' + btn('Take another path', 'again') + '</div>', false, ' data-end');
        h += card(tag(O.turned) + c.turned.map(function (r) { return '<p class="part36"><span>' + E(r[0]) + '</span>' + E(r[1]) + '</p>'; }).join(''), true);
        h += '<p class="q36">Now write it up, in three lines.</p>' + (S.w ? card(yours(id, S.c + '.w') + note20(c), true, ' data-w') : gate(id, S.c + '.w', 'Compare', 'note', 'Your three lines, with no name'));
        h += '<p class="q36">' + E(O.twist) + '. ' + E(c.twist[0]) + '</p>' + (S.tw ? card(yours(id, S.c + '.t') + '<p>' + E(c.twist[1]) + '</p>', true, ' data-tw') : gate(id, S.c + '.t', 'See one answer', 'tw').replace(/cm_/g, 'cmt_').replace(/cg_/g, 'cgt_'));
        h += '<div class="row">' + (S.c < C.length - 1 ? btn('Next case', 'pick', S.c + 1, 'primary small') : '') + '</div>' + tail(id, true);
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'on') { S.on = true; draw('[data-node="0"]'); }
      else if (a === 'say') { S.sp[+n] = 1; draw('[data-opts="' + (+n) + '"]'); }
      else if (a === 'do') { var nd = C[S.c].n[S.p.length], j = parseInt(n, 10); if (!nd || !(j >= 0) || !nd.opts[j] || S.back[S.p.length + ':' + j]) return;   /* 0.12: a choice that this decision does not have, or one already taken back, is not accepted */ S.sp[S.p.length] = 1; S.p.push(j); draw('[data-res="' + (S.p.length - 1) + '"]'); }
      else if (a === 'undo') { var i = +n; S.back[i + ':' + S.p[i]] = 1; S.p = S.p.slice(0, i); draw('[data-node="' + i + '"]'); }
      else if (a === 'again') { var c = S.c, sp = S.sp; reset(c, sp); S.on = true; draw('[data-node="0"]'); }   /* the choices were seen already: the second time through, nobody is asked to answer aloud first */
      else if (a === 'note') { S.w = true; draw('[data-w]'); }
      else if (a === 'tw') { S.tw = true; draw('[data-tw]'); }
    });
    REDRAW.push(function () { draw(); }); if (!byAddress('sim', C.length, function (n) { reset(n); draw(); })) draw();
  }

  /* ================= 0.13: what can I leave out? A choice of eight situations. Nothing is asked about the reader, and nothing is kept ================= */
  function leave(id, L, O) {
    var box = boxOf(id); if (!box || !L) return; var S = -1;
    function draw(f) {
      var h = picker(O.pick, L.map(function (x) { return x.t; }), S, 'pick', true);
      if (S >= 0) { var c = L[S]; h += '<div class="card36 lv13" data-lv tabindex="-1"><p><b>' + E(c.say) + '</b></p><h4>' + E(O.five) + '</h4><ol>' + c.five.map(function (l) { return '<li><a href="' + l[0] + '">' + E(l[1]) + '</a></li>'; }).join('') + '</ol><h4>' + E(O.wait) + '</h4>' + ul(c.wait) + '<h4>' + E(O.done) + '</h4>' + ul(c.done) + '<h4>' + E(O.sup) + '</h4>' + ul(O.supl) + '<p class="small muted">' + E(O.foot) + '</p></div>'; }
      box.innerHTML = h; if (f) focusTo(box, '[data-lv]');
    }
    wire(box, function (a, n) { if (a === 'pick') { S = +n; draw(true); } });   /* as in every other part with a list to choose from: the address then names what is open, and a reload opens it again */
    draw();
  }

  /* ================= 0.6: three steps up. Quick ones, then a child with several problems, then a dilemma ================= */
  function steps(id, T, O) {
    var box = boxOf(id); if (!box || !T) return;
    var S = { c: 0, s: 0, a: [], two: [], shown: false, th: -1 };
    function reset(c) { S = { c: c, s: 0, a: [], two: [], shown: false, th: -1 }; }
    function c2() { return T[S.c].two; }
    function slip(t) { return '<p class="given36"><b>' + E(O.slip) + ':</b> ' + E(t) + '</p>'; }
    /* 0.20: the answers of each question stand in an order fixed for that question (the same on every visit), and no longer in the order they were written in:
       an outside audit found the second answer right in 20 of the 24 short questions and the third preferred in all eight last steps. */
    function rot(n, by) { var a = [], j; for (j = 0; j < n; j++) a.push((j + by) % n); return a; }
    function draw(f) {
      var c = T[S.c], h = picker('Topics', T.map(function (x) { return x.t; }), S.c, 'pick', false) + '<ol class="steps36" aria-label="Steps">' + O.names.map(function (n, i) { return '<li' + (i === S.s ? ' aria-current="step"' : '') + '>' + (i + 1) + '</li>'; }).join('') + '</ol><h3 class="ct" data-case>' + E(c.t) + '. ' + E(O.names[S.s]) + '</h3>';
      if (S.s === 0) {
        c.one.forEach(function (q, i) { var p = S.a[i], ok = p === q.r; h += '<div class="card36' + (p != null ? ' b36' : '') + '" data-it="' + i + '"><p class="said plain">' + E(q.told) + '</p><div class="list37" role="group" aria-label="Which is it?">' + rot(q.a.length, (S.c + i) % q.a.length).map(function (k) { return btn(q.a[k], 'one', i + ':' + k, 'small', p === k); }).join('') + '</div>' + (p != null ? '<p class="verdict" tabindex="-1"><b>' + (ok ? 'Yes. ' : 'Look again: ' + E(q.a[q.r].charAt(0).toLowerCase() + q.a[q.r].slice(1)) + '. ') + '</b>' + E(q.why) + '</p>' : '') + '</div>'; });
        if (S.a.filter(function (x) { return x != null; }).length === c.one.length) h += slip(c.slip1) + '<div class="row">' + btn('Step two', 'step', 1, 'primary small') + '</div>';
      } else if (S.s === 1) {
        h += card(told(c.two.told), false) + '<p class="q36">' + E(O.two) + '</p><div class="list37 col37" role="group" aria-label="What could be done">' + rot(c.two.o.length, (S.c * 2 + 1) % c.two.o.length).map(function (i) { return btn(c.two.o[i], 'two', i, 'small', S.two.indexOf(i) >= 0); }).join('') + '</div>';
        if (!S.shown) h += '<div class="row"><button type="button" class="primary small" data-a="cmp"' + (S.two.length === 2 ? '' : ' disabled') + '>Compare</button></div><p class="small muted" id="stN" role="status">' + (S.two.length === 2 ? 'Two chosen.' : S.two.length ? 'One more.' : 'None chosen yet.') + '</p>';
        else if ((c.two.must || []).some(function (i) { return S.two.indexOf(i) < 0; })) {
          /* 0.20: an action that cannot wait was left out. The step does not go on, and nothing says "you may be right", until the learner has looked again. On the second miss the action is named. */
          h += card('<p class="verdict" tabindex="-1"><b>Pause. Something in this case cannot wait, and it is not among your two.</b></p>' + ((S.m2 || 0) >= 2 ? '<p>It is this:</p>' + ul(c.two.must.filter(function (i) { return S.two.indexOf(i) < 0; }).map(function (i) { return c.two.o[i]; })) : '<p>Read the case again. Ask what could harm this child before anyone sees them next. Then choose again.</p>'), true, ' data-ans') + '<div class="row">' + btn('Choose again', 'again2', null, 'primary small') + '</div>';
        }
        else { var hit = S.two.filter(function (i) { return c.two.best.indexOf(i) >= 0; }).length; h += ((S.m2 || 0) > 0 ? '<p class="small muted">Chosen on a second look. Say to a teacher what you left out the first time, and why it could not wait.</p>' : '') + card('<p class="verdict" tabindex="-1"><b>' + (hit === 2 ? 'The same two that this answer puts first.' : hit === 1 ? 'One of your two is on this list.' : 'This answer begins somewhere else.') + '</b></p>' + ul(c.two.best.map(function (i) { return c.two.o[i]; })) + '<p>' + E(c.two.why) + '</p>', true, ' data-ans') + (hit < 2 ? '<p class="small muted">If you would still begin with yours, say why to a teacher. You may be right.</p>' : '') + slip(c.slip2) + '<div class="row">' + btn('Step three', 'step', 2, 'primary small') + '</div>'; }
      } else {
        h += card(told(c.three.told), false) + '<p class="q36">' + E(O.three) + '</p><div class="list37 col37" role="group" aria-label="What you could do">' + rot(c.three.o.length, (S.c + 1) % c.three.o.length).map(function (i) { return btn(c.three.o[i][0], 'th', i, 'small', i === S.th); }).join('') + '</div>';
        if (S.th >= 0) h += card('<p class="who37">What follows</p>' + '<p class="said plain">' + E(c.three.o[S.th][1]) + '</p>' + (S.th === c.three.best ? '<p>' + E(c.three.why) + '</p>' : ''), true, ' data-ans') + (S.th === c.three.best ? slip(c.slip3) + '<div class="row">' + (S.c < T.length - 1 ? btn('Next topic', 'pick', S.c + 1, 'primary small') : '') + '</div>' + tail(id, true) : '<p class="small muted">Try the others too. One of them holds up better than the rest.</p>');
      }
      if (S.s > 0) h += '<div class="row">' + btn('Back to step ' + (S.s === 1 ? 'one' : 'two'), 'step', S.s - 1) + '</div>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'one') { var x = n.split(':'); S.a[+x[0]] = +x[1]; draw('[data-it="' + x[0] + '"] .verdict'); }
      else if (a === 'step') { S.s = +n; draw('[data-case]'); }
      else if (a === 'two') { if (S.shown) return; var i = +n, k = S.two.indexOf(i); if (k >= 0) S.two.splice(k, 1); else { if (S.two.length === 2) S.two.shift(); S.two.push(i); } draw(); var b = box.querySelector('[data-a=two][data-n="' + n + '"]'); if (b) b.focus(); }
      else if (a === 'cmp') { S.shown = true; if ((c2().must || []).some(function (i) { return S.two.indexOf(i) < 0; })) S.m2 = (S.m2 || 0) + 1; draw('.verdict'); }
      else if (a === 'again2') { S.shown = false; S.two = []; draw('[data-case]'); }
      else if (a === 'th') { S.th = +n; draw('[data-ans]'); }
    });
    if (!byAddress('steps', T.length, function (n) { reset(n); draw(); })) draw();
  }

  /* ================= 0.6: five to go over. What was known comes back later, what was not comes back tomorrow. No streaks, and no count of days missed ================= */
  function five(id, P, O) {
    var box = boxOf(id); if (!box || !P) return;
    P = P.filter(function (c) { return !c.b || !D.heldC(c.b); });
    var GR = [['', 'Everything'], ['w', 'Words'], ['v', 'Viva questions'], ['s', 'Which is it?']].filter(function (g) { return !g[0] || P.some(function (c) { return c.g === g[0]; }); });
    var S = { g: '', run: null, k: 0, open: false };
    function own() { return D.device() === 'own'; }
    function st() { return D.store.get('five', {}) || {}; }
    function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function choose() {
      var L = P.filter(function (c) { return !S.g || c.g === S.g; }), a = own() ? st() : {}, t = D.iso(D.today());
      var back = mix(L.filter(function (c) { return a[c.i] && a[c.i][1] <= t; })).sort(function (x, y) { return a[x.i][1] < a[y.i][1] ? -1 : a[x.i][1] > a[y.i][1] ? 1 : 0; }), nw = mix(L.filter(function (c) { return !a[c.i]; }));
      return back.concat(nw).slice(0, O.cap);
    }
    function draw(f) {
      var h = '<p>' + E(O.note) + '</p>' + picker('What to go over', GR.map(function (g) { return g[1]; }), GR.map(function (g) { return g[0]; }).indexOf(S.g), 'g', false);
      if (!S.run) h += '<div class="row">' + btn('Begin', 'go', null, 'primary small') + '</div>' + (own() ? '' : '<p class="small muted">On this device the five are chosen at random each time, and nothing is remembered.</p>');
      else if (!S.run.length) h += '<p class="given36" data-case>Nothing is due today. That is how it should be. Come back another day, or choose another set.</p>';
      else if (S.k >= S.run.length) h += '<div class="todayc" data-case><p class="tdt">That is ' + (S.run.length === 5 ? 'five' : S.run.length) + '. Stop here.</p><p>What you did not know will come back' + (own() ? ' tomorrow' : ' if you begin again') + '. Say one of them to somebody on the ward today.</p><div class="row">' + btn('Five more, if you must', 'go') + '</div></div>';
      else {
        var c = S.run[S.k];
        h += card(tag((S.k + 1) + ' of ' + S.run.length + ': ' + { w: 'a word', v: 'a viva question', s: 'which is it?' }[c.g]) + '<p class="said plain fq">' + E(c.q) + '</p>' + (S.open ? '' : '<div class="row">' + btn('I have said it aloud. Look', 'look', null, 'primary small') + '</div>'), false, ' data-case');
        if (S.open) h += card(c.a.length === 1 ? '<p>' + E(c.a[0]) + '</p>' : ul(c.a), true, ' data-ans') + '<div class="row">' + btn('I knew it', 'yes', null, 'primary small') + btn('Not yet', 'no') + '</div><p class="uses"><a href="' + c.l + '">Where this is from</a></p>';
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    function mark(ok) {
      var c = S.run[S.k], a, b; if (own()) { a = st(); b = a[c.i] ? a[c.i][0] : -1; b = ok ? Math.min(b + 1, O.days.length - 1) : 0; a[c.i] = [ok ? b : 0, D.iso(D.addDays(D.today(), ok ? O.days[b] : 1))]; D.store.set('five', a); }
      S.k++; S.open = false; draw('[data-case]');
    }
    wire(box, function (a, n) {
      if (a === 'g') { S.g = GR[+n][0]; S.run = null; draw(); var b = box.querySelector('[data-a=g][data-n="' + n + '"]'); if (b) b.focus(); }
      else if (a === 'go') { S.run = choose(); S.k = 0; S.open = false; draw('[data-case]'); }
      else if (a === 'look') { S.open = true; draw('[data-ans]'); }
      else if (a === 'yes') mark(true); else if (a === 'no') mark(false);
    });
    draw(); if (D.onDevice) D.onDevice(function () { if (!S.run) draw(); });
  }

  /* ================= 0.6: the first hundred. A list of chances, never a score ================= */
  function hundred(id, L, O) {
    var box = boxOf(id); if (!box || !L) return;
    var St = D.store.get('hundred', {}) || {}, OP = ['Not yet', 'Seen or tried', 'Watched by a teacher', 'No chance here'], open = {}, n0 = 0, IDS = L.map(function (s) { return s[1].map(function () { return n0++; }); });
    function cnt(s, v) { return IDS[s].filter(function (i) { return (+St[i] || 0) === v; }).length; }
    function draw(fid) {
      box.querySelectorAll('details[data-hs]').forEach(function (x) { open[x.getAttribute('data-hs')] = x.open; });   /* what is open now, read from the page: a quick hand can be ahead of the event */
      var h = '<p class="small muted">' + E(O.note) + '</p>' + L.map(function (s, k) {
        var d = cnt(k, 1) + cnt(k, 2), nc = cnt(k, 3);
        return '<details class="card36 hset" data-hs="' + k + '"' + (open[k] ? ' open' : '') + '><summary>' + E(s[0]) + ' <span class="small muted">' + d + ' of ' + s[1].length + (nc ? ', no chance for ' + nc : '') + '</span></summary><ul class="lad37">' + s[1].map(function (t, j) { var i = IDS[k][j], v = +St[i] || 0; return '<li' + (v === 1 || v === 2 ? ' class="done"' : '') + '><label for="hu_' + i + '">' + E(t) + '</label><div class="row"><select id="hu_' + i + '" data-hu="' + i + '">' + OP.map(function (o, x) { return '<option value="' + x + '"' + (x === v ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></div></li>'; }).join('') + '</ul></details>';
      }).join('');
      h += '<div class="row noprint">' + btn('Copy what I have had no chance to do', 'gaps', null, 'primary small') + btn('Print all hundred', 'print') + btn('Clear my marks', 'clear') + '</div>';
      h += '<div class="ponly" id="huSheet" aria-hidden="true"><h3 class="ct">The first hundred</h3><p class="small">' + E(O.note) + '</p>' + L.map(function (s) { return '<table class="t36 hut"><thead><tr><th>' + E(s[0]) + '</th>' + O.cols.map(function (c) { return '<th>' + E(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + s[1].map(function (t) { return '<tr><td>' + E(t) + '</td><td></td><td></td><td></td></tr>'; }).join('') + '</tbody></table>'; }).join('') + '</div>';
      box.innerHTML = h; if (fid) { var e = $(fid); if (e) e.focus(); }
    }
    box.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-hu'); if (k == null) return; var v = +e.target.value; if (v) St[k] = v; else delete St[k]; D.store.set('hundred', St); var y = window.scrollY; draw('hu_' + k); window.scrollTo(0, y); });
    wire(box, function (a) {
      if (a === 'print') printEl($('huSheet'));
      else if (a === 'gaps') { var g = []; L.forEach(function (s, k) { s[1].forEach(function (t, j) { if (+St[IDS[k][j]] === 3) g.push('- ' + t); }); }); D.copy(O.ask + '\n\n' + (g.length ? g.join('\n') : '(nothing marked yet)')); }
      else if (a === 'clear') D.confirmBox('Clear your marks?', 'This removes every mark on this list from this device.', 'Clear them').then(function (y) { if (y) { St = {}; D.store.set('hundred', St); draw(); } });
    });
    draw();
  }

  /* ================= 0.6: the telephone numbers for tonight. Kept only on the reader's own device ================= */
  function numbersBox(id) {
    var box = boxOf(id, true); if (!box) return;
    var W = ['My consultant, or the senior on duty', 'The next one, if there is no answer', 'A paediatrician', 'My hospital\'s emergency number', 'The social worker, or the person for child protection'];
    function draw() {
      var v = D.store.get('nums', {}) || {}, r = v.r || [];
      box.innerHTML = '<div class="card36 b36">' + tag('Before the first night: five numbers') + '<div class="f37 fam">' + W.map(function (w, i) { return '<div><label for="nu' + i + '">' + E(w) + '</label><input type="tel" id="nu' + i + '" data-nu="' + i + '" inputmode="tel" autocomplete="off" maxlength="20" value="' + E((r[i] || [])[1] || '') + '"></div>'; }).join('') + '</div><p class="small muted">Numbers of colleagues at work only. Never a patient\'s or a family\'s. <span data-keepline></span> They then appear, ready to call, under "A child in danger now?"</p><div class="row noprint">' + btn('See how it will look', 'see') + btn('Clear them', 'clr') + '</div></div>';
      var k = box.querySelector('[data-keepline]'); if (k && D.keepText) k.textContent = D.keepText(false);
    }
    box.addEventListener('input', function (e) { if (!e.target.hasAttribute('data-nu')) return; var r = W.map(function (w, i) { return [w, ($('nu' + i).value || '').trim()]; }); D.store.set('nums', { r: r }); });
    wire(box, function (a) { if (a === 'see') D.openNow('now'); else if (a === 'clr') { D.store.set('nums', {}); draw(); $('nu0').focus(); } });
    draw(); if (D.onDevice) D.onDevice(draw);
  }

  /* ================= 0.6: will you find enough children? Rough arithmetic for a first talk with a guide ================= */
  function enough(id, C) {
    var box = boxOf(id); if (!box || !C) return;
    box.innerHTML = '<p>' + E(C.note) + '</p><div class="f37 fam">' + C.f.map(function (f) { return '<div><label for="' + f[0] + '">' + E(f[1]) + '</label><input type="number" id="' + f[0] + '" min="0" step="1" value="' + f[2] + '"></div>'; }).join('') + '</div><div class="card36 b36" id="enOut" aria-live="polite"></div>';
    function calc() {
      function v(k) { var x = parseFloat($(k).value); return isFinite(x) && x > 0 ? x : 0; }
      /* 0.20: a number that cannot be right is named, and no estimate is shown beside it */
      function rawv(k) { var el = $(k), s = el ? String(el.value).trim() : ''; return s === '' ? null : parseFloat(s); }
      var names = {}, probs = []; C.f.forEach(function (f) { names[f[0]] = f[1]; });
      C.f.forEach(function (f) { var k = f[0], x = rawv(k); if (x === null) { if (k !== 'enN' && k !== 'enL') probs.push(names[k] + ': no number yet.'); } else if (!isFinite(x) || x < 0) probs.push(names[k] + ': a number of 0 or more.'); else if ((k === 'enG' || k === 'enF') && x > 10) probs.push(names[k] + ': this is a number out of ten, so 0 to 10. You typed ' + x + '.'); });
      if (rawv('enL') !== null && rawv('enW') !== null && rawv('enL') > rawv('enW')) probs.push('More weeks are taken off than there are weeks.');
      if (probs.length) { $('enOut').innerHTML = '<p data-check20><b>Check these before reading any estimate.</b></p>' + ul(probs); return; }
      var lo = Math.min(v('enA'), v('enB')), hi = Math.max(v('enA'), v('enB')), wk = Math.max(0, v('enW') - v('enL')), ag = Math.min(v('enG'), 10) / 10, fi = Math.min(v('enF'), 10) / 10, need = Math.round(v('enN')), a = Math.floor(lo * wk * ag * fi), b = Math.floor(hi * wk * ag * fi), h;
      if (!wk) h = '<p><b>No weeks are left</b> in which to take in children. Look at the dates before you look at anything else.</p>';
      else if (!hi) h = '<p><b>No children a week.</b> Count for two weeks in your clinic before you choose this question.</p>';
      else {
        h = '<p>In ' + wk + ' working weeks you might finish with <b>' + (a === b ? a : a + ' to ' + b) + ' children</b>.</p>';
        if (need) h += a >= need ? '<p>Even poor weeks would reach ' + need + '. Leave some room all the same.</p>' : b < need ? '<p><b>Even good weeks would not reach ' + need + '.</b> Ask a smaller question, add a second place, or change what you count. Do not add weeks that you do not have.</p>' : '<p><b>It depends on luck.</b> Good weeks reach ' + need + ' and poor weeks do not. Count for two weeks before you commit yourself.</p>';
        h += '<p class="small muted">Take the lower number to your guide. Families who say no are not a failure of yours, and nobody should be pressed.</p><p class="small muted">How it is worked out: children a week, times the weeks left, times the share who agree, times the share who finish, rounded down. It says whether the study can be done in the time you have. It is not a sample size: that is a question for a statistician.</p>';
      }
      $('enOut').innerHTML = h;
    }
    box.addEventListener('input', calc); calc();
  }

  /* ================= 0.6: a line of ages above the milestones, read from the table below it ================= */
  function ageLine(id) {
    var box = $(id), t = box && document.querySelector('#miSheet table'); if (!box || !t || D.heldC('milesSec')) return;
    var R = [].map.call(t.querySelectorAll('tbody tr'), function (r) { return [].map.call(r.children, function (c) { return c.innerHTML; }); }), H = [].map.call(t.querySelectorAll('thead th'), function (c) { return c.textContent; }), S = { i: -1 };
    box.classList.add('x36', 'x37', 'xc');
    function draw(f) {
      box.innerHTML = '<p class="q36">How old is the child?</p><div class="agel" role="group" aria-label="Age">' + R.map(function (r, i) { return '<button type="button" data-a="age" data-n="' + i + '" aria-pressed="' + (i === S.i ? 'true' : 'false') + '"><i aria-hidden="true"></i><span>' + r[0] + '</span></button>'; }).join('') + '</div>' + (S.i < 0 ? '<p class="small muted">Choose the last age that the child has passed. The whole table is below.</p>' : '<div class="card36 b36" data-case><h3 class="ct">By ' + R[S.i][0] + ', most children</h3>' + R[S.i].slice(1).map(function (c, k) { return tag(H[k + 1]) + '<p>' + c + '</p>'; }).join('') + '<p class="small muted">Something missing here is a reason to look properly, not a diagnosis.</p></div>');
      var L = box.querySelector('.agel'), P = box.querySelector('.agel [aria-pressed=true]'); if (P) L.scrollLeft = P.offsetLeft - L.offsetLeft - (L.clientWidth - P.offsetWidth) / 2;   /* the chosen age stays in view on a phone */
      if (f) focusTo(box, '[data-case]');
    }
    wire(box, function (a, n) { if (a === 'age') { S.i = +n; draw(1); } }); draw();
  }

  /* ================= 0.7: look before you decide. A graph, or an app: a few questions, a decision, and what was not asked.
     A graph has three truths behind the same bars, and the reader is given one of them. Nothing is kept ================= */
  function gbar(cap, rows, top) {
    var m = top || Math.max.apply(null, rows.map(function (r) { return r[1]; })) || 1;
    return '<table class="gbar"><caption>' + E(cap) + '</caption><tbody>' + rows.map(function (r) { return '<tr><th scope="row">' + E(r[0]) + '</th><td><span class="gb"><i aria-hidden="true" style="width:' + (r[1] / m * 100).toFixed(1) + '%"></i></span><b>' + r[1] + '</b></td></tr>'; }).join('') + '</tbody></table>';
  }
  function look(id, L, O) {
    var box = boxOf(id); if (!box || !L) return;
    var S;
    function reset(c) { S = { c: c, v: Math.floor(Math.random() * L[c].v.length), a: [], d: -1, o: -1 }; }
    function qa(it, v, list) { return list.map(function (i) { return '<p class="part36"><span>' + E(it.asks[i]) + '</span>' + E(v.a[i]) + '</p>'; }).join(''); }
    function draw(f) {
      var it = L[S.c], v = it.v[S.v], left = O.n - S.a.length, all = it.asks.map(function (_, i) { return i; }), rest = all.filter(function (i) { return S.a.indexOf(i) < 0; });
      var h = picker(O.pick, L.map(function (x) { return x.title; }), S.c, 'pick', true) + card(tag(it.tag) + '<h3 class="ct">' + E(it.title) + '</h3>' + (it.shop ? '<ul class="shop37">' + it.shop.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>' : '') + ps(it.lines) + (it.bars ? gbar(it.bars.cap, it.bars.rows) : ''), false, ' data-case');
      h += '<p class="q36">' + E(O.askhead) + '</p><div class="list37 col37" role="group" aria-label="What you could ask">' + it.asks.map(function (q, i) { var b = btn(q, 'ask', i, 'small', S.a.indexOf(i) >= 0); return left <= 0 && S.a.indexOf(i) < 0 ? b.replace('<button ', '<button aria-disabled="true" ') : b; }).join('') + '</div>';   /* 0.10.1: once the allowed number is asked, the rest are marked as closed and a line says when they open */
      if (S.a.length) h += card(tag(O.gave) + qa(it, v, S.a), true, ' data-ans="0"');
      if (left > 0) h += '<p class="small muted">' + left + ' left.</p>';
      else {
        h += '<p class="small muted" role="status">You have asked ' + O.n + '. The answers to the rest open after you decide.</p><p class="q36" data-q2>' + E(O.dec) + '</p>' + picker(O.dec, it.dec, S.d, 'dec', true);
        if (S.d >= 0) {
          var ok = S.d === v.r, had = !v.k || v.k.some(function (i) { return S.a.indexOf(i) >= 0; }), t;
          if (v.w) t = '<p class="verdict" tabindex="-1">' + lead1(v.w[S.d]) + '</p>' + (ok ? '' : tag('What this answer would do') + '<p><b>' + E(it.dec[v.r]) + '.</b> ' + E(v.w[v.r]) + '</p>');
          else t = '<p class="verdict" tabindex="-1"><b>' + E(ok ? (had ? 'Yes. And you asked something that could show it.' : 'You are right, and nothing that you asked could have told you so.') : had ? 'Look again. That is not what you were told.' : 'Not this time. Nothing that you asked could have told you.') + '</b></p>' + (had ? '' : '<p>This would have: ' + E(it.asks[v.k[0]]) + '</p>') + '<p><b>' + E(it.dec[v.r]) + '.</b> ' + E(v.why) + '</p>';
          h += card(t + tag(O.say) + said(v.say), true, ' data-ans="1"') + card(tag(O.rest) + qa(it, v, rest));
          if (it.v.length > 1) {
            var P = it.v.map(function (_, i) { return i; }).filter(function (i) { return i !== S.v; });
            h += '<p class="q36">' + E(O.other) + '</p><p class="small muted">' + E(O.othernote) + '</p>' + picker(O.other, P.map(function (i) { return it.v[i].n; }), P.indexOf(S.o), 'oth', true);
            if (S.o >= 0) { var w = it.v[S.o]; h += card(tag(w.n) + qa(it, w, all) + '<p><b>' + E(it.dec[w.r]) + '.</b> ' + E(w.why) + '</p>' + said(w.say), true, ' data-oth'); }
          }
          h += '<div class="row">' + (S.c < L.length - 1 ? btn('Next', 'pick', S.c + 1, 'primary small') : '') + btn('Ask other things', 'again') + '</div>' + tail(id, O.clinical !== false);
        }
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'again') { var v = S.v; reset(S.c); S.v = v; draw('[data-case]'); }
      else if (a === 'ask') { var i = +n; if (S.a.indexOf(i) >= 0 || S.a.length >= O.n) return; S.a.push(i); draw(S.a.length === O.n ? '[data-q2]' : null); if (S.a.length < O.n) { var b = box.querySelector('[data-a=ask][data-n="' + i + '"]'); if (b) b.focus(); } }
      else if (a === 'dec') { S.d = +n; draw('.verdict'); }
      else if (a === 'oth') { S.o = L[S.c].v.map(function (_, i) { return i; }).filter(function (i) { return i !== S.v; })[+n]; draw('[data-oth]'); }
    });
    reset(0); if (!byAddress(id.replace(/Box$/, ''), L.length, function (n) { reset(n); draw(); })) draw();
  }

  /* ================= 0.7: the same referral, decided twice. One more fact changes the plan, another changes nothing, and something stays the same. Which of the two versions comes first is left to chance ================= */
  function pair(id, P, O) {
    var box = boxOf(id); if (!box || !P) return;
    var S;
    function reset(c) { S = { c: c, v: Math.random() < .5 ? 'A' : 'B', st: 0, y: -1 }; forget(id, c + '.'); }
    function xr(p, v) { return typeof p.xr === 'number' ? p.xr : p.xr[v === 'A' ? 0 : 1]; }   /* 0.9: a late fact may matter in one version and not in the other */
    function xa(p, v) { return typeof p.xa === 'string' ? p.xa : p.xa[v === 'A' ? 0 : 1]; }
    function sheet(p) {
      return '<div class="ponly" id="pairT" aria-hidden="true"><h3 class="ct">' + E(p.t) + '</h3><p class="small">Same referral, different decision. The teacher\'s sheet. ' + E(p.d) + '.</p>' + tag('Read aloud') + '<p>' + E(p.ref) + '</p>' + tag('Ask') + '<p>' + E(p.q) + '</p>' + ul(p.f) +
        '<table class="t36"><thead><tr><th scope="col">Version A, for one resident</th><th scope="col">Version B, for the other</th></tr></thead><tbody><tr><td>' + E(p.A) + '</td><td>' + E(p.B) + '</td></tr><tr><td>' + ul(p.ra) + '</td><td>' + ul(p.rb) + '</td></tr></tbody></table>' +
        tag('Then tell them this') + '<p>' + E(p.x) + '</p>' + (typeof p.xa === 'string' ? '<p><b>' + E(O.yn[xr(p, 'A')]) + '.</b> ' + E(p.xa) + '</p>' : '<p><b>' + E(O.vera) + ': ' + E(O.yn[xr(p, 'A')]) + '.</b> ' + E(xa(p, 'A')) + '</p><p><b>' + E(O.verb) + ': ' + E(O.yn[xr(p, 'B')]) + '.</b> ' + E(xa(p, 'B')) + '</p>') + tag(O.safe) + '<p>' + E(p.safe) + '</p>' + tag(O.short) + '<p>' + E(p.short) + '</p>' + tag('A week later, ask') + '<p>' + E(p.later) + '</p>' + tag(O.adv) + '<p>' + E(p.adv) + '</p></div>';
    }
    function draw(f) {
      var p = P[S.c], V = S.v, W = V === 'A' ? 'B' : 'A', k = S.c + '.', h = picker(O.pick, P.map(function (x) { return x.t; }), S.c, 'pick', true);
      h += card(tag(p.w || p.d) + '<h3 class="ct">' + E(p.t) + '</h3>' + told(p.ref), false, ' data-case') + '<p class="q36"' + (S.st === 0 ? ' data-cur' : '') + '>' + E(p.q) + '</p>';
      if (S.st === 0) h += gate(id, k + 'a', O.show, 'go', 'What you would ask or say');
      else {
        h += card(yours(id, k + 'a') + ul(p.f), true, ' data-ans="0"') + card(tag(O.now) + told(p[V]), false, ' data-ver="' + V + '"') + '<p class="q36"' + (S.st === 1 ? ' data-cur' : '') + '>' + E(O.q2) + '</p>';
        if (S.st === 1) h += gate(id, k + 'b', O.show2, 'go', 'What you would do now');
        else {
          h += card(yours(id, k + 'b') + ul(p['r' + V.toLowerCase()]), true, ' data-ans="1"') + card(tag(O.extra) + told(p.x), false, ' data-extra') + '<p class="q36">' + E(O.q3) + '</p>' + picker(O.q3, O.yn, S.y, 'yn', false);
          if (S.y >= 0) {
            h += card('<p class="verdict" tabindex="-1"><b>' + E(S.y === xr(p, V) ? 'That is right.' : 'Think again.') + '</b> ' + E(xa(p, V)) + '</p>' + (O.part ? '<p class="small late38">' + E(O.part) + '</p>' : ''), true) + card(tag(O.other) + told(p[W]), false, ' data-ver="' + W + '"');
            if (S.st === 2) h += '<p class="q36">' + E(O.q4) + '</p><div class="row">' + btn(O.show4, 'go', null, 'primary small') + '</div>';
            else h += card(ul(p['r' + W.toLowerCase()]) + (p.same ? '<p class="small"><b>' + E(O.sameNote) + '</b></p>' : ''), true, ' data-ans="2"') + card(tag(O.about) + '<p><b>' + E(p.d) + '.</b> ' + E(p.k || '') + '</p>' + tag(O.safe) + '<p>' + E(p.safe) + '</p>' + tag(O.short) + '<p>' + E(p.short) + '</p>') + card(tag(O.later) + '<p>' + E(p.later) + '</p>' + tag(O.adv) + '<p>' + E(p.adv) + '</p>' + (p.l ? '<p class="uses"><b>Practise this:</b> <a href="' + p.l[0] + '">' + E(p.l[1]) + '</a></p>' : '')) + '<p class="given36"><b>To keep:</b> ' + E(O.keep) + '</p><div class="row">' + (S.c < P.length - 1 ? btn(O.nxt, 'pick', S.c + 1, 'primary small') : '') + btn('Start this one again', 'again') + '</div>' + tail(id, true);
          }
        }
      }
      h += '<details class="card36 noprint"><summary>With two residents, or on paper</summary><p>Give version A to one and version B to the other, before anyone explains. Read the referral aloud, and let each say what they would do next. <a href="super.html#seven">Seven minutes, twice</a> sets out the round.</p><p class="small muted">The sheet has both versions, and the notes for the teacher. Reading it first spoils the exercise.</p><div class="row">' + btn('Print the teacher\'s sheet', 'tp') + '</div></details>' + sheet(p);
      box.innerHTML = h; if (f) focusTo(box, f);
      var rd = document.querySelector('#pair [data-only]'); if (rd) rd.hidden = p.key !== rd.getAttribute('data-only');   /* 0.9: the one reading belongs to one referral, and shows only with it */
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'again') { reset(S.c); draw('[data-case]'); }
      else if (a === 'go') { S.st++; draw('[data-ans="' + (S.st - 1) + '"]'); }
      else if (a === 'yn') { S.y = +n; draw('.verdict'); }
      else if (a === 'tp') printEl($('pairT'));
    });
    reset(0); REDRAW.push(function () { draw(); }); if (!byAddress('pair', P.length, function (n) { reset(n); draw(); }, P.map(function (p) { return p.key; }))) draw();
  }

  /* ================= 0.8: what they heard. One sentence said at the door, what five people did with it, and the sentence said again ================= */
  function heard(id, H, O) {
    var box = boxOf(id); if (!box || !H) return;
    var S;
    function reset(c) { S = { c: c, st: 0 }; forget(id, c + '.'); }
    function draw(f) {
      var it = H[S.c], k = S.c + '.', h = picker(O.pick, H.map(function (x) { return x.title; }), S.c, 'pick', true);
      h += card(tag(it.tag) + '<h3 class="ct">' + E(it.title) + '</h3>' + ps(it.lines) + tag(O.setting) + said(it.said), false, ' data-case') + '<p class="q36">' + E(O.q1) + '</p>';
      if (S.st === 0) h += gate(id, k + 'a', O.show1, 'go', 'What each of them might do');
      else {
        h += card(yours(id, k + 'a') + '<table class="heard38"><thead><tr><th scope="col">' + E(O.who) + '</th><th scope="col">' + E(O.heard) + '</th><th scope="col">' + E(O.did) + '</th></tr></thead><tbody>' + it.people.map(function (p) { return '<tr><th scope="row">' + E(p[0]) + '</th><td data-h="' + E(O.heard) + '">' + E(p[1]) + '</td><td data-h="' + E(O.did) + '">' + E(p[2]) + '</td></tr>'; }).join('') + '</tbody></table><p class="kid38">' + E(it.child) + '</p>', true, ' data-ans="0"') + '<p class="q36">' + E(O.q2) + '</p>';
        if (S.st === 1) h += gate(id, k + 'b', O.show2, 'go', 'The sentence, said again');
        else h += card(yours(id, k + 'b') + tag(O.model) + it.parts.map(function (p) { return '<p class="part36"><span>' + E(p[0]) + '</span>' + E(p[1]) + '</p>'; }).join(''), true, ' data-ans="1"') + '<p class="given36">' + E(O.note) + '</p><div class="row">' + (S.c < H.length - 1 ? btn(O.next, 'pick', S.c + 1, 'primary small') : '') + btn('Start this one again', 'again') + '</div>' + tail(id, true);
      }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'again') { reset(S.c); draw('[data-case]'); }
      else if (a === 'go') { S.st++; draw('[data-ans="' + (S.st - 1) + '"]'); }
    });
    reset(0); REDRAW.push(function () { draw(); }); if (!byAddress('heard', H.length, function (n) { reset(n); draw(); })) draw();
  }

  /* ================= 0.9: posted in another department. One card for each of eight postings, three lines for today, and one task to say aloud ================= */
  function posted(id, L, O) {
    var box = boxOf(id); if (!box || !L) return;
    var S, SH = 'alliedSheet';
    function reset(c) { S = { c: c, st: 0 }; forget(id, c + '.'); }
    function day() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }   /* a different line each day, the same for everybody, and nothing kept */
    function draw(f) {
      var c = L[S.c], d = day(), k = S.c + '.', h = picker(O.pick, L.map(function (x) { return x.s || x.t; }), S.c, 'pick', false);
      h += '<div id="' + SH + '" data-case><h3 class="ct">' + E(c.t) + '</h3><p>' + E(c.sub) + '</p>';
      h += '<div class="card36 b36 today38" data-today>' + tag(O.today) + '<p class="part36"><span>' + E(O.w1) + '</span>' + E(c.watch[d % c.watch.length]) + '</p><p class="part36"><span>' + E(O.a1) + '</span>' + E(c.ask[d % c.ask.length]) + '</p><p class="part36"><span>' + E(O.s1) + '</span>' + E(c.host) + '</p></div>';
      h += '<div class="g36">' + card(tag(O.watch) + ul(c.watch)) + card(tag(O.ask) + ul(c.ask)) + card(tag(O.doit) + ul(c.doit)) + card(tag(O.back) + ul(c.back)) + '</div>';
      h += card(tag(O.notyours) + '<p>' + E(c.notyours) + '</p>' + tag(O.none) + '<p>' + E(c.none) + '</p>') + '</div>';
      h += card(tag(O.task) + told(c.task), false, ' data-task') + '<p class="q36">' + E(O.q) + '</p>';
      if (S.st === 0) h += gate(id, k + 'a', O.show, 'go', 'What you would ask or say');
      else h += card(yours(id, k + 'a') + tag(O.listen) + ul(c.listen), true, ' data-ans="0"') + card(tag(O.again) + '<p>' + E(c.again) + '</p>') + '<p class="given36"><b>To keep:</b> ' + E(O.keep) + '</p>' + tail(id, false);
      if (c.l && c.l.length) h += '<p class="uses"><b>' + E(O.uses) + '</b> ' + c.l.map(function (l) { return '<a href="' + l[0] + '">' + E(l[1]) + '</a>'; }).join(' \u00b7 ') + '</p>';
      h += '<div class="row noprint">' + btn(O.print, 'print') + (S.c < L.length - 1 ? btn(O.next, 'pick', S.c + 1) : '') + '</div>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      if (a === 'pick') { reset(+n); draw('[data-case]'); }
      else if (a === 'go') { S.st = 1; draw('[data-ans="0"]'); }
      else if (a === 'print') printEl($(SH));
    });
    reset(0); REDRAW.push(function () { draw(); }); if (!byAddress('allied', L.length, function (n) { reset(n); draw(); }, L.map(function (x) { return x.key; }))) draw();
  }

  /* ================= 0.7: how many of how many? Four numbers, and one sentence that can be defended ================= */
  function howmany(id, C) {
    var box = boxOf(id); if (!box || !C) return;
    box.innerHTML = '<p>' + E(C.note) + '</p><div class="f37 fam">' + C.f.map(function (f) { return '<div><label for="' + f[0] + '">' + E(f[1]) + '</label><input type="number" id="' + f[0] + '" min="0" step="1" inputmode="numeric" value="' + f[2] + '"></div>'; }).join('') + '</div><div class="card36 b36" id="hmOut" aria-live="polite"></div><div class="row noprint">' + btn('Copy the sentence', 'cp', null, 'primary small') + '</div>';
    var line = '';
    function calc() {
      var x = C.f.map(function (f) { var n = Math.floor(parseFloat($(f[0]).value)); return isFinite(n) && n > 0 ? n : 0; }), o = x[0], s = x[1], a = x[2], b = x[3], m = s - a, h;
      function pc(p, q) { return Math.round(p / q * 100) + '%'; }
      function put(t) { return t.replace('{m}', m).replace('{a}', b).replace('{b}', b + m).split('{s}').join(s); }
      line = '';
      if (s > o || a > s || b > a || !o) h = '<p><b>' + E(C.bad) + '</b></p>';
      else {
        line = 'We offered it to ' + o + ' families. ' + s + ' began. ' + (a ? a + ' told us how it went, and ' + b + ' of those said that things were better.' : 'Nobody has told us how it went.');
        h = gbar('What happened to them', [['Offered', o], ['Began', s], ['Answered', a], ['Better', b]], o) + tag('A sentence that you could defend') + told(line);
        if (!a) h += '<p>' + E(C.none) + '</p>';
        else h += '<p>The same ' + b + ', three ways: <b>' + pc(b, a) + '</b> of those who answered, <b>' + pc(b, s) + '</b> of those who began, and <b>' + pc(b, o) + '</b> of those who were offered it. Say which one you mean.</p>' + (m > 0 ? '<p>' + E(put(C.unk)) + ' ' + E(put(C.rng)) + '</p>' : '<p>' + E(C.all) + '</p>');
        h += '<p class="small muted">' + E(C.no) + '</p>';
      }
      $('hmOut').innerHTML = h; var c = box.querySelector('[data-a=cp]'); if (c) c.disabled = !line;
    }
    wire(box, function (a) { if (a === 'cp' && line) D.copy(line + ' Nobody was compared with anybody.'); });
    box.addEventListener('input', calc); calc();
  }

  /* ---------- a sheet with its own print button ---------- */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-print]'); if (b) printEl($(b.getAttribute('data-print'))); });

  /* ---------- draw whatever this page has ---------- */
  var CHG = { pick: 'Cases', moment: 'The case', q: 'Which finding would most weaken it?', reply: 'Findings', happens: 'What it would do', next: 'Next case', after: 'Try the others too. Then, for a child you saw this week, name the finding that would change your mind.' };
  var REP = { pick: 'Moments', q: 'What do you say?', next: 'Next moment', after: 'Try the others too. Then say your own version aloud, as you would to a child of that age.' };
  var MEET = { pick: 'The meeting, in four moments', q: 'What do you say?', next: 'The next moment', after: 'Try the others too. Then say your own version aloud.' };
  var FUT = { pick: 'Questions about the future', q: 'What do you say?', next: 'Next question', after: 'Try the others too. Then say your own version aloud, in the language you would use.' };
  paths('pathHome', X.paths, true); home('meBox'); timeBox('timeBox', X.time);
  againHome('againHome', X.againCodes); numbersBox('numsBox');
  /* 0.6 */
  sim('simBox', X.sim, X.simOpt); again('againBox', X.again, X.againOpt); steps('stepsBox', X.steps, X.stepsOpt); five('fiveBox', X.fiveDeck, X.fiveOpt); hundred('hundredBox', X.hundred, X.hundredOpt); enough('enoughBox', X.enough); ageLine('agesLine');
  folder('skillsBox', X.skills, { pick: 'Skills', note: X.skillsOpt && X.skillsOpt.note, print: X.skillsOpt && X.skillsOpt.print, next: X.skillsOpt && X.skillsOpt.next, col: true });
  /* 0.7: between two visits, the same referral decided twice, apps and machines, two teachers, honest numbers */
  sort('adultsBox', X.adults, { pick: 'Children', col: true }); words('takeBox', X.take, X.takeOpt); sort('waitBox', X.wait, { pick: 'Two families', col: true }); leap('lostBox', X.lost, X.lostOpt); matrix('housesBox', X.houses); look('graphBox', X.graph, X.graphOpt); sort('editBox', X.edit, { pick: 'Children' });
  branch('nochildBox', X.nochild, X.nochildOpt); branch('nowordsBox', X.nowords, X.nowordsOpt); sort('flopBox', X.flop, { pick: 'Where the plans came from' }); pair('pairBox', X.pair, X.pairOpt);
  look('appsBox', X.apps, X.appsOpt); sort('machineBox', X.machine, X.machineOpt); sort('phoneBox', X.phone, X.phoneOpt); sort('judgesBox', X.judges, X.judgesOpt); howmany('howmanyBox', X.howmany);
  /* 0.8 */
  heard('heardBox', X.heard, X.heardOpt); look('thinkBox', X.think, X.thinkOpt);
  /* 0.9 */
  posted('alliedBox', X.allied, X.alliedOpt);
  /* clinical practice */
  companion('beforeBox', X.companion); consult('invisibleBox', X.invisible); words('wordsBox', X.reword); sort('todayBox', X.today, { pick: 'Visits' }); leap('handoverBox', X.handover); reveal('secondBox', X.second, 'Return visits'); debrief('debriefBox', X.debrief); reveal('repeatBox', X.repeat, 'Kinds of moment', { clinical: false, next: 'Another kind of moment' }); branch('roomwBox', X.roomw, { pick: 'Moments', moment: 'What is happening', q: 'What do you do?', reply: 'What you do', next: 'Next moment', after: 'Try the others too. Then act it out with a colleague, and change places.' });
  /* the developing child */
  sort('observeBox', X.observe); describe('describeBox', X.describe); reveal('clockBox', X.clock, 'Children', { next: 'Next child' }); sort('contextBox', X.context, { pick: 'Children' }); matrix('agesBox', X.matrix); reveal('turningBox', X.turning, 'Children', { next: 'Next child' }); timeline('growBox', X.grow); reveal('earlyBox', X.early, 'Small children', { next: 'Next child' }); reveal('archiveBox', X.archive, 'Children', { next: 'Next child' });
  /* clinical reasoning */
  reveal('voicesBox', X.voices, 'Children'); reveal('detectiveBox', X.detective, 'Referrals'); quiet('quietBox', X.quiet); sort('assumeBox', X.assume, { pick: 'Referrals' }); sort('negativeBox', X.negative, { pick: 'Notes' }); sort('fourpsBox', X.fourps, { pick: 'Children' }); words('questionBox', X.question, X.questionOpt); reveal('scoreBox', X.score, 'Children'); branch('changeBox', X.change, CHG);
  reveal('lensesBox', X.lenses, 'Presentations'); reveal('twoBox', X.two, 'Cases'); calib('calibBox', X.calib); reveal('prevdxBox', X.prevdx, 'Children', { next: 'Next child' }); reveal('opinionBox', X.opinion, 'Files'); sort('testdayBox', X.testday, X.testdayOpt); three('threeBox', X.three); reveal('wrongsBox', X.wrongs, 'What went wrong', { clinical: false });
  /* therapeutics */
  reveal('strengthsBox', X.strengths, 'Children', { next: 'Next child' }); reveal('agendaBox', X.agenda, 'Children', { next: 'Next child' }); burden('burdenBox', X.burden); week('weekBox', X.week); words('goalsBox', X.goals, X.goalsOpt); reveal('abcBox', X.abc, 'Children'); reveal('differenceBox', X.difference, 'Children'); branch('openingsBox', X.openings, { pick: 'Openings', q: 'What do you say?', next: 'Next opening', after: 'Try the others too. Then say your own version aloud, in the language you would use.' }); reveal('uncertainBox', X.uncertain, 'Situations', { clinical: false, next: 'Next situation' }); reveal('understoodBox', X.understood, 'Explanations', { clinical: false, next: 'Next explanation' });
  branch('disagreeBox', X.disagree); branch('repairBox', X.repair, REP); branch('meetingBox', X.meeting, MEET); reveal('carerBox', X.carer, 'Caregivers', { clinical: false, next: 'Next caregiver' }); reveal('mdtBox', X.mdt, 'Meetings');
  /* beyond the clinic */
  school('schoolBox', X.school); branch('futureBox', X.future, FUT); reveal('missingBox', X.missing, 'Children', { next: 'Next child' });
  words('referralBox', X.referral, X.referralOpt); branch('bedsideBox', X.bedside, { pick: 'Moments on the ward', q: 'What do you say or do?', next: 'Next moment', after: 'Try the others too. Then say your own version aloud, as you would on your own ward.' }); sort('wardBox', X.ward, { pick: 'Rounds' });
  /* academic training */
  sort('keepsBox', X.keeps, { pick: 'Sets' }); reveal('firstBox', X.first, 'Cases'); words('failedBox', X.failed, X.failedOpt); words('blameBox', X.blame, X.blameOpt); reveal('medmapBox', X.medmap, 'Cases'); ladder('twelveBox', X.twelve, 'twelve', X.twelveOpt);
  paths('pathsBox', X.paths); reveal('postingBox', X.posting, '', { keep: 'posting' }); words('presentBox', X.present, X.presentOpt); reveal('longcaseBox', X.longcase, 'Practice cases'); viva('vivaBox', X.viva); sort('aloneBox', X.alone, X.aloneOpt);
  /* 0.10: one child through two papers and a station; three studies beside an invented child; seven stages of a career; three sessions for a teaching meeting */
  reveal('seventeenBox', X.seventeen, ''); reveal('tendaysBox', X.tendays, 'Days', { show: 'Show the question for supervision', next: 'Next day', row: true, nonum: true, keepSay: 'Stop here for today.' }); reveal('forwhomBox', X.forwhom, 'Cases'); reveal('needdxBox', X.needdx, 'Children', { next: 'Next child' }); leave('leaveBox', X.leave, X.leaveOpt);   /* 0.13 */
  reveal('papersBox', X.papers, '', { next: 'Next child' }); reveal('evidenceBox', X.evidence, 'Studies', { next: 'Next study' }); folder('careerBox', X.career, X.careerOpt); reveal('sessionsBox', X.sessions, 'Sessions', { next: 'Next session' });
  planner('planBox'); nounit('nounitBox'); ladder('ladderBox'); ladder('casemixBox', X.casemix, 'casemix', X.casemixOpt); journal('journalBox', X.journal);
  /* supervision and professional development */
  mind('mindBox', X.mind); reveal('hiddenBox', X.hidden, 'Moments', { clinical: false, next: 'Next moment' }); reveal('blindBox', X.blind, 'Residents', { clinical: false, next: 'The other resident' }); deck('becomingBox', X.becoming); words('feedbackBox', X.feedback, X.feedbackOpt); branch('boundsBox', X.bounds, { pick: 'Moments', q: 'What do you do?', reply: 'What you do', happens: 'What follows', next: 'Next moment', after: 'Try the others too. Then find out what your own hospital\'s rule is.' }); reveal('reviewBox', X.review, 'Reviews', { clinical: false });
  folder('cardstBox', X.cardst, { pick: 'Teaching cards', grid: true, next: 'Next card', uses: 'To go further:' }); folder('classesBox', X.classes, { pick: 'Classes', print: 'Print this class', next: 'Next class', uses: 'Uses:' }); folder('scenesBox', X.scenes, { pick: 'Scenes', print: 'Print this scene', next: 'Next scene', uses: 'Goes with:' });
  room('roomBox'); audit('auditBox'); watch('watchBox');
  /* reference */
  folder('commonBox', X.common, X.commonOpt); terms('termsBox', X.terms);
  cmap('mapBox', X.mapd);
  stuckAll(); missedAll();
  openByAddress(); window.addEventListener('hashchange', openByAddress);
})();
