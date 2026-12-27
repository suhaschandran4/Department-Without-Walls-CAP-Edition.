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
  function told(t) { return '<p class="said plain">' + E(t) + '</p>'; }   /* a description, not somebody's words */
  function card(h, b, extra) { return '<div class="card36' + (b ? ' b36' : '') + '"' + (extra || '') + '>' + h + '</div>'; }
  function tag(t) { return '<p class="tag36">' + E(t) + '</p>'; }
  function wire(box, fn) { box.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b || !box.contains(b) || stopped(b)) return; fn(b.getAttribute('data-a'), b.getAttribute('data-n'), b, e); }); }
  function picker(label, items, cur, a, col) { return '<div class="list37' + (col ? ' col37' : '') + '" role="group" aria-label="' + E(label) + '">' + items.map(function (t, i) { return btn(t, a, i, 'small', i === cur); }).join('') + '</div>'; }
  function focusTo(box, sel) { var e = box.querySelector(sel); if (!e) return; if (!e.hasAttribute('tabindex')) e.setAttribute('tabindex', '-1'); try { e.focus(); } catch (x) {} }
  function printEl(el) { if (!el) return; el.classList.add('pk-on'); document.body.classList.add('pk'); function done() { el.classList.remove('pk-on'); document.body.classList.remove('pk'); window.removeEventListener('afterprint', done); } window.addEventListener('afterprint', done); D.printPage(); setTimeout(done, 1500); }
  function me() { var m = D.store.get('me', {}) || {}; return m.role || ''; }
  function mySet() { var m = D.store.get('me', {}) || {}; return m.set || ''; }

  /* ---------- answer first: an answer opens only after the reader has written a few words, or says that they have said it aloud.
     What is typed is held in memory, shown once beside the answer, and gone when the page closes. A teacher running a room can turn this off (About, or Run it with a room). ---------- */
  var SAID = {}, REDRAW = [];
  function direct() { var u = D.store.get('ui', {}) || {}; return !!u.direct; }
  function gate(id, key, show, a, words) {
    a = a || 'show';
    if (direct()) return '<p class="small muted">Answer aloud or on paper first.</p><div class="row">' + btn(show, a, null, 'primary small') + '</div>';
    return '<div class="commit" data-gk="' + id + ':' + key + '"><label for="cm_' + id + '">' + E(words || 'Your answer, in a few words') + '</label><textarea id="cm_' + id + '" rows="2" aria-describedby="cg_' + id + '"></textarea><p class="small muted" id="cg_' + id + '" aria-live="polite">It stays on this page and is not kept. No names, no hospital numbers.</p><div class="row">' + btn(show, a, null, 'primary small') + btn('I have said it aloud', a, 'aloud') + '</div></div>';
  }
  function stopped(b) {
    var g = b.closest('.commit'); if (!g) return false;
    var t = g.querySelector('textarea'), v = (t.value || '').trim(), k = g.getAttribute('data-gk'), m = g.querySelector('[aria-live]');
    if (b.getAttribute('data-n') === 'aloud') { SAID[k] = ''; return false; }
    if (D.idCheck && D.idCheck(v)) { m.textContent = 'Take out what looks like a hospital number first.'; t.focus(); return true; }
    if (v.split(/\s+/).filter(Boolean).length < 2 && v.length < 8) { m.textContent = 'Write a few words first, or say it aloud and press the other button. It is the trying that teaches.'; g.classList.add('nudge'); t.focus(); return true; }
    SAID[k] = v; return false;
  }
  function yours(id, key) { var v = SAID[id + ':' + key]; return v ? '<p class="yours"><span>You wrote</span>' + E(v) + '</p>' : ''; }
  function forget(id, pre) { Object.keys(SAID).forEach(function (k) { if (k.indexOf(id + ':' + (pre || '')) === 0) delete SAID[k]; }); }
  D.redrawAll = function () { REDRAW.forEach(function (f) { f(); }); };

  /* ---------- one task for each level of training, and the question that closes every clinical exercise ---------- */
  var LV = '';
  function lvIndex() { var r = LV || me(); return r === 'pdf' ? 1 : r === 'dm' ? 2 : r === 'teach' ? 3 : 0; }
  function lvCard(id) {
    var L = (X.levels || {})[id]; if (!L) return '';
    var i = lvIndex();
    return '<div class="card36 lvc" data-lvc="' + id + '">' + tag('At your level') + '<div class="list37" role="group" aria-label="Level of training">' + X.levelNames.map(function (n, k) { return '<button type="button" class="small" data-lvb="' + n[0] + '" aria-pressed="' + (k === i ? 'true' : 'false') + '">' + E(n[1]) + '</button>'; }).join('') + '</div><p class="lvt">' + E(L[i]) + '</p></div>';
  }
  function tail(id, clinical) { return lvCard(id) + (clinical ? '<p class="given36 closeq">' + E(X.closeq) + '</p>' : ''); }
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
      var c = cases[S.c], h = cases.length > 1 ? picker(label, cases.map(function (x) { return x.title; }), S.c, 'pick', true) : '';
      var top = tag(c.tag || '') + '<h3 class="ct">' + E(c.title) + '</h3>' + (c.setup ? ps(c.setup) : '');
      if (c.bars) top += bars(c.bars);
      if (c.voices) top += c.voices.map(function (v) { return '<p class="who37">' + E(v.who) + '</p>' + said(v.said); }).join('');
      h += card(top, false, ' data-case');
      c.steps.forEach(function (st, i) {
        if (i > S.s) return;
        if (st.told) h += card((st.h ? tag(st.h) : '') + ps(st.told), false, ' data-told');
        h += '<p class="q36"' + (i === S.s ? ' data-cur' : '') + '>' + (i + 1) + '. ' + E(st.q) + '</p>';
        h += i < S.s ? card(yours(id, S.c + '.' + i) + ul(st.a) + (st.l ? '<p class="uses"><b>Practise this:</b> <a href="' + st.l[0] + '">' + E(st.l[1]) + '</a></p>' : ''), true, ' data-ans="' + i + '"') : gate(id, S.c + '.' + i, 'Show what to notice');
      });
      if (S.s >= c.steps.length) h += '<p class="given36" data-take><b>To keep:</b> ' + E(c.take) + '</p><div class="row">' + (S.c < cases.length - 1 ? btn(opt.next || 'Next case', 'pick', S.c + 1) : '') + btn('Start this one again', 'again') + '</div>' + tail(id, opt.clinical !== false);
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
    function draw(focusN) {
      var c = sets[S.c], low = c.labelsLower || {}; K = {}; ORD = (c.cats || DEF).map(function (x) { K[x[0]] = x[1]; return x[0]; });
      var h = picker(opt.pick || 'Scenes', sets.map(function (x) { return x.title; }), S.c, 'pick', !!opt.col) + card(tag(c.label || 'What happened') + told(c.text), false, ' data-case') + '<p class="q36">' + E(c.ask || 'For each sentence a resident might write, decide what kind of sentence it is.') + '</p>';
      c.items.forEach(function (it, i) {
        var p = S.p[i];
        h += '<div class="card36' + (p ? ' b36' : '') + '" data-it="' + i + '"><p class="said">' + E(it[0]) + '</p><div class="list37" role="group" aria-label="' + E(c.cats ? 'Your answer' : 'What kind of sentence is this?') + '">' + ORD.map(function (k) { return btn(K[k], 'say', i + ':' + k, 'small', p === k); }).join('') + '</div>' +
          (p ? '<p class="verdict" tabindex="-1"><b>' + E(p === it[1] ? (c.yes || 'Yes: ') : (c.no || 'Look again: this one is ')) + E(low[it[1]] || K[it[1]].toLowerCase()) + '.</b> ' + E(it[2]) + '</p>' : '') + '</div>';
      });
      var done = Object.keys(S.p).length >= c.items.length;
      if (done) h += '<p class="given36" data-take><b>To keep:</b> ' + E(c.keep || 'write what you saw first. Put the technical term after it, if it is needed at all, so that a reader can check you.') + '</p>' + (S.c < sets.length - 1 ? '<div class="row">' + btn('The next one', 'pick', S.c + 1) + '</div>' : '') + tail(id, true);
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
      if (S.open) h += card(yours(id, S.c) + tag(opt.pin || 'Pin down') + ul(it[1]) + tag(opt.out || 'One way it could read') + said(it[2]), true, ' data-ans') + (opt.keep ? '<p class="given36"><b>To keep:</b> ' + E(opt.keep) + '</p>' : '') + '<div class="row">' + (S.c < items.length - 1 ? btn(opt.next || 'Next phrase', 'pick', S.c + 1) : '') + '</div>' + tail(id, false);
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
    var S = { i: 0, b: 0, t: {} };
    function draw(f) {
      var it = M.items[S.i], band = M.bands[S.b], cell = it[band[0]];
      var h = '<p class="q36">A behaviour</p>' + picker('Behaviour', M.items.map(function (x) { return x.name; }), S.i, 'item', false) + '<p class="q36">An age</p>' + picker('Age', M.bands.map(function (x) { return x[1]; }), S.b, 'band', false);
      h += card('<h3 class="ct">' + E(it.name) + ', at ' + E(band[1]) + '</h3>' + tag('How it usually reads') + '<p>' + E(cell[0]) + '</p>' + tag('Ask') + '<p>' + E(cell[1]) + '</p>' + tag('Look further if') + '<p>' + E(cell[2]) + '</p>', true, ' data-case');
      h += '<p class="q36">Now change the child, not the age</p>' + M.toggles.map(function (t) { return '<label class="opt36"><input type="checkbox" data-t="' + t[0] + '"' + (S.t[t[0]] ? ' checked' : '') + '><span>' + E(t[1]) + (S.t[t[0]] ? '<br><span class="tnote">' + E(t[2]) + '</span>' : '') + '</span></label>'; }).join('');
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
        '<td><input type="checkbox" data-f="5"' + (r[5] ? ' checked' : '') + ' aria-label="In school hours, row ' + (i + 1) + '"></td><td><input type="checkbox" data-f="6"' + (r[6] ? ' checked' : '') + ' aria-label="The child attends, row ' + (i + 1) + '"></td></tr>';
    }
    box.innerHTML = '<p>' + E(B.intro) + '</p><div class="wrap36"><table class="t36" id="buT"><thead><tr><th scope="col">Part of the plan</th><th scope="col">Sessions a week</th><th scope="col">Minutes each</th><th scope="col">Travel each way, minutes</th><th scope="col">Fee, rupees</th><th scope="col">In school hours</th><th scope="col">The child attends</th></tr></thead><tbody>' + B.rows.map(rowH).join('') + '</tbody></table></div>' +
      '<div class="row">' + btn('Add a row', 'add') + btn('Start again with the invented plan', 'reset') + '</div>' +
      '<div class="f37 fam"><div><label for="buB">What the family says it can spend in a month, in rupees</label><input type="number" id="buB" min="0" step="500" value="' + B.family.budget + '"></div><div><label for="buH">Hours a week a caregiver can give</label><input type="number" id="buH" min="0" step="1" value="' + B.family.hours + '"></div><div><label for="buF">Fare for one journey, in rupees</label><input type="number" id="buF" min="0" step="10" value="' + B.family.fare + '"></div></div>' +
      '<div class="card36 b36" id="buOut" aria-live="polite"></div>' + (X.cost ? '<details class="card36" id="buCost"><summary>What might this plan cost the child?</summary>' + ul(X.cost) + '<p class="small muted">Weigh these with the family and the child. They are not reasons to leave out care a child needs.</p></details>' : '') + '<p class="q36">Now decide</p>' + ul(B.ask) + '<p class="small muted">' + E(B.note) + '</p>' + tail(id, true);
    function calc() {
      var rows = [].slice.call(box.querySelectorAll('#buT tbody tr')), W = 4.3, visits = 0, mins = 0, fees = 0, school = 0, child = 0, fare = num($('buF').value);
      rows.forEach(function (tr) { var g = function (k) { return tr.querySelector('[data-f="' + k + '"]'); }, n = num(g(1).value), m = num(g(2).value), t = num(g(3).value), f = num(g(4).value); visits += n; mins += n * (m + 2 * t); fees += n * (f + 2 * fare); if (g(5).checked) school += n; if (g(6).checked) child += n * (m + 2 * t); });
      var v = Math.round(visits * W), hrsW = mins / 60, cost = Math.round(fees * W / 10) * 10, bud = num($('buB').value), free = num($('buH').value);
      function r1(x) { return (Math.round(x * 10) / 10).toString(); }
      $('buOut').innerHTML = tag('In one month this plan asks for') + '<ul><li><b>' + v + ' appointments</b> and ' + (v * 2) + ' journeys.</li><li><b>About ' + r1(hrsW) + ' hours a week</b> of a caregiver\'s time, in sessions and travel. The family says it has ' + r1(free) + '.' + (hrsW > free ? ' <b>That is ' + r1(hrsW - free) + ' hours a week more than they have.</b>' : '') + '</li><li><b>About \u20b9' + cost.toLocaleString('en-IN') + '</b> in fees and fares. The family says it has \u20b9' + bud.toLocaleString('en-IN') + '.' + (cost > bud ? ' <b>That is \u20b9' + (cost - bud).toLocaleString('en-IN') + ' more than they have.</b>' : '') + '</li><li><b>About ' + Math.round(school * W) + ' school sessions</b> missed.</li><li>The child spends <b>about ' + r1(child / 60) + ' hours a week</b> in sessions and travel.</li></ul>';
    }
    box.addEventListener('input', calc); box.addEventListener('change', calc);
    wire(box, function (a) {
      var tb = box.querySelector('#buT tbody');
      if (a === 'add') { if (tb.rows.length >= 9) { D.toast('Nine rows is the most this table takes'); return; } tb.insertAdjacentHTML('beforeend', rowH(['', 1, 45, 30, 0, 0, 1], tb.rows.length)); tb.rows[tb.rows.length - 1].querySelector('input').focus(); calc(); }
      else if (a === 'reset') { tb.innerHTML = B.rows.map(rowH).join(''); $('buB').value = B.family.budget; $('buH').value = B.family.hours; $('buF').value = B.family.fare; calc(); }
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
      h += '<div class="f37"><div><label for="scA">Write your recommendations to the school, as you would send them</label><span class="small muted">Nothing you type here is kept. No names.</span><textarea id="scA"></textarea></div></div>';
      h += '<div class="row" id="scR1">' + btn('Send it to the teacher', 'send', null, 'primary small') + '</div><div id="scT" hidden></div>';
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) {
      var s = S0.settings[S.c], T = $('scT');
      if (a === 'pick') { S.c = +n; draw('[data-case]'); }
      else if (a === 'send') { $('scR1').hidden = true; T.hidden = false; T.innerHTML = card('<p class="who37">The teacher replies</p>' + said(s.says) + '<div class="f37"><div><label for="scB">Your two changes for this classroom</label><textarea id="scB"></textarea></div></div><div class="row">' + btn('Show two that could work here', 'two', null, 'primary small') + '</div><div id="scU" hidden></div>', true, ' data-ans'); focusTo(box, '[data-ans]'); }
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
    var S = { t: -1 };
    function draw(f) {
      var h = card(tag('Seven questions. Answer in your head, or in your own notebook without names.') + '<ol>' + Q.qs.map(function (q) { return '<li>' + E(q) + '</li>'; }).join('') + '</ol>') + '<p class="q36">What was today mostly about?</p>' + picker('Today', Q.topics.map(function (x) { return x[0]; }), S.t, 'topic', true);
      if (S.t >= 0) { var t = Q.topics[S.t]; h += card(tag('Five minutes, tonight or tomorrow') + '<p><a href="' + t[1] + '">' + E(t[2]) + '</a></p>' + tag('Ask your supervisor') + said(t[3]) + tag('Try in the next clinic') + '<p>' + E(t[4]) + '</p>', true, ' data-ans'); }
      box.innerHTML = h; if (f) focusTo(box, f);
    }
    wire(box, function (a, n) { if (a === 'topic') { S.t = +n; draw('[data-ans]'); } });
    draw();
  }

  /* ================= my posting: plan, without a unit, opportunities ================= */
  function resChecks(list, sel, name) { return list.map(function (r) { return '<label class="opt36"><input type="checkbox" name="' + name + '" value="' + r[0] + '"' + (sel[r[0]] ? ' checked' : '') + '><span>' + E(r[1]) + '</span></label>'; }).join(''); }
  function planner(id) {
    var box = boxOf(id); if (!box || !X.acts) return;
    var sv = D.store.get('plan', {}) || {}, S = { w: +sv.w || 4, r: sv.r || {} }, RN = {}; X.res.forEach(function (r) { RN[r[0]] = r[1]; });
    box.innerHTML = '<div class="f37"><div><label for="plW">How many weeks do you have?</label><input type="number" id="plW" min="1" max="52" step="1" value="' + S.w + '"></div></div><fieldset class="resf"><legend class="q36">What is there, here or within reach?</legend>' + resChecks(X.res, S.r, 'plR') + '</fieldset><div class="row">' + btn('Make my plan', 'make', null, 'primary small') + '</div><div id="plOut" tabindex="-1"></div>';
    function make(focus) {
      var w = Math.max(1, Math.min(52, parseInt($('plW').value, 10) || 1)), r = {}; [].forEach.call(box.querySelectorAll('[name=plR]:checked'), function (c) { r[c.value] = 1; });
      S = { w: w, r: r }; D.store.set('plan', S);
      var can = [], cannot = [];
      X.acts.forEach(function (a) { var okk = !a[1].length || a[1].some(function (k) { return r[k]; }); (okk ? can : cannot).push(a); });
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
    var St = D.store.get(key, {}) || {}, LVN = o.lv || X.ladderLv, P = o.pre || 'ld_', DONE = o.done || 4;
    function draw(focusId) {
      var n = LVN.map(function () { return 0; });
      var h = '<p class="small muted">' + E(o.note || '"Practised in simulation" means on this site or in role-play. It never counts as supervised clinical work.') + '</p><ul class="lad37">' + LIST.map(function (L) {
        var s = St[L[0]] || {}, v = +s.v || 0; n[v]++;
        return '<li' + (v >= DONE ? ' class="done"' : '') + '><label for="' + P + L[0] + '">' + E(L[1]) + '</label><div class="row"><select id="' + P + L[0] + '" data-ld="' + L[0] + '">' + LVN.map(function (t, k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + E(t) + '</option>'; }).join('') + '</select>' + (v && s.d ? '<span class="small muted">marked ' + E(D.fmt(D.parseD(s.d))) + '</span>' : '') + '</div></li>';
      }).join('') + '</ul>';
      h += card(tag('So far') + '<p>' + LVN.map(function (t, k) { return '<b>' + n[k] + '</b> ' + E(t.toLowerCase()); }).join(' \u00b7 ') + '</p><p class="small muted">' + E(o.so || 'A count of opportunities. It says nothing about how good you are, and the site keeps no score.') + '</p>', true) + '<p class="small muted">Everything here was marked by you. It is your own account, not a supervisor\'s signature.</p><div class="row noprint">' + btn(o.gaps || 'Copy the gaps for my supervisor', 'gaps', null, 'primary small') + '<button type="button" class="small" data-print="' + id + '">Print this record</button>' + btn('Clear my marks', 'clear') + '</div>';
      box.innerHTML = h; if (focusId) { var e = $(focusId); if (e) e.focus(); }
    }
    box.addEventListener('change', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-ld'); if (!k) return; var v = +e.target.value;
      if (v) St[k] = { v: v, d: D.iso(D.today()) }; else delete St[k];
      D.store.set(key, St); var y = window.scrollY; draw(P + k); window.scrollTo(0, y);
    });
    wire(box, function (a) {
      if (a === 'gaps') { var g = LIST.filter(function (L) { return !(St[L[0]] && St[L[0]].v >= DONE); }).map(function (L) { return '- ' + L[1] + ' (' + LVN[(St[L[0]] || {}).v || 0].toLowerCase() + ')'; }); D.copy((o.head || 'Child and adolescent psychiatry posting: what I have not yet done under supervision') + '\n\n' + (g.length ? g.join('\n') : 'Nothing outstanding.') + '\n\n' + (o.tail || 'Could we plan how I might get these, here or elsewhere?')); }
      else if (a === 'clear') D.confirmBox('Clear your marks?', 'This removes every mark on this list from this device.', 'Clear them').then(function (y) { if (y) { St = {}; D.store.set(key, St); draw(); } });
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
      h += '<div id="auSheet">' + card(tag('What this department cannot yet provide in full') + (gaps.length ? ul(gaps.map(function (L) { return L[1] + (St[L[0]] === 2 ? ' (partly)' : ''); })) : '<p>Nothing marked yet.</p>') + '<p class="small muted">For each gap: is there a local service that covers part of it, or a centre the resident could be posted to? <a href="posting.html#nounit">What each local service can teach</a></p>', true) + '</div><div class="row noprint">' + btn('Copy the list', 'copy') + btn('Print it', 'print') + '</div>';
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
      '<div class="f37"><div><label for="waG">One thing done well, in the resident\'s hearing</label><textarea id="waG"></textarea></div><div><label for="waT">One thing to try next time</label><textarea id="waT"></textarea></div></div></div>' +
      '<p class="given36">' + E(X.teachq) + '</p><p class="small muted">Nothing about the child goes on this note. It is not kept on this device: copy or print it, and give it to the resident.</p><div class="row noprint">' + btn('Copy the note', 'copy', null, 'primary small') + btn('Print it', 'print') + btn('Clear', 'clear') + '</div>';
    wire(box, function (a) {
      if (a === 'copy') {
        var L = ['Observed child interview: a teaching note', 'Resident: ' + ($('waC').value || '(not filled)') + '   Date: ' + ($('waD').value || ''), ''];
        F.rows.forEach(function (r) { var c = box.querySelector('[name=wa_' + r[1] + ']:checked'); L.push(r[0] + ': ' + (c ? F.opts[+c.value] : '(not marked)')); });
        L.push('', 'Done well: ' + ($('waG').value || '(not filled)'), 'To try next time: ' + ($('waT').value || '(not filled)'), '', 'A teaching note. It certifies nothing.'); D.copy(L.join('\n'));
      } else if (a === 'print') printEl($('waSheet'));
      else if (a === 'clear') { [].forEach.call(box.querySelectorAll('input[type=radio]'), function (r) { r.checked = false; }); ['waC', 'waG', 'waT'].forEach(function (k) { $(k).value = ''; }); $('waC').focus(); }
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
    if (lb && last && last.h && D.device() === 'own') { lb.hidden = false; lb.innerHTML = 'Continue where you left off: <a href="' + E(last.h) + '">' + E(last.p ? last.p + ': ' : '') + E(last.t) + '</a>'; }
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
      h += '<div class="f37"><div><label for="dsT">Write two or three sentences that a stranger could picture. No clinical word.</label><textarea id="dsT" rows="4"></textarea></div></div><p class="small muted">Nothing you type here is kept. It goes when you leave the page.</p>';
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
  function leap(id, chains) {
    var box = boxOf(id); if (!box || !chains) return;
    var S = { c: 0, p: -1 };
    function draw(f) {
      var L = chains[S.c], right = S.p === L.right;
      var h = picker('Chains', chains.map(function (x) { return x.title; }), S.c, 'pick', true);
      h += card(tag('Find the first leap') + '<h3 class="ct">' + E(L.title) + '</h3><p>' + E(L.lead) + '</p><div class="list37 col37" role="group" aria-label="The records, in order">' + L.recs.map(function (r, i) { return '<button type="button" class="small" data-a="leap" data-n="' + i + '" aria-pressed="' + (S.p === i ? 'true' : 'false') + '">' + E(r[0] + ' / ' + r[1] + ': "' + r[2] + '"') + '</button>'; }).join('') + '</div>' +
        (S.p < 0 ? '<p class="small muted">Choose the record where the account first says more than its source.</p>' : '<p class="verdict" tabindex="-1"><b>' + E(right ? L.fb : (S.p < L.right ? L.early : L.late)) + '</b></p>'), false, ' data-case');
      if (right) h += card(tag('One defensible handover') + said(L.hand) + tag('What it kept') + '<p>' + E(L.kept) + '</p>', true, ' data-ans') + '<p class="small muted">A spoken rehearsal. Real records belong in your hospital\'s own system.</p><div class="row">' + (S.c < chains.length - 1 ? btn('The next chain', 'pick', S.c + 1, 'primary small') : '') + '</div>' + (S.c === chains.length - 1 ? tail(id, true) : lvCard(id));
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
      h += '<div class="card36 b36"><p><b>Afternoons and evenings with nothing added: ' + free + ' of 14.</b></p>' + (list.length ? list.map(function (r) { return '<p class="part36"><span>' + E(r[1]) + '</span>' + E(r[3]) + ' <i>Gives way:</i> ' + E(r[4]) + '</p>'; }).join('') : '<p class="small muted">Turn on a recommendation to see where it lands and what gives way.</p>') + '</div>';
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
      Q.map(function (q) { return '<div class="f37"><div><label for="jl_' + q[0] + '">' + E(q[1]) + '</label><p class="small muted" id="jlh_' + q[0] + '">' + E(q[2]) + '</p><textarea id="jl_' + q[0] + '" rows="3" aria-describedby="jlh_' + q[0] + '"></textarea></div></div>'; }).join('') +
      '<div class="f37"><div><label for="jlS">What I will say at journal club, in one sentence</label><textarea id="jlS" rows="2"></textarea></div></div></div>' +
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
    D.modal('I would answer differently', '<p>Good clinicians differ. If yours is the better answer, it should be the one here.' + (mail ? ' This opens an email to <b>' + E(mail) + '</b>. The site itself sends nothing.' : '') + '</p><p class="small muted">' + E((h2 ? h2.textContent : '') + (on ? ': ' + on.textContent : '')) + '</p><label for="dfT">What would you say instead, and why? Nothing about a real child.</label><textarea id="dfT" rows="6"></textarea><label for="dfN">Your name and post, if you are willing to be named</label><input type="text" id="dfN" autocomplete="off">', acts);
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
    draw();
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
    P = P.map(function (p) { return { k: p.k, t: p.t, how: p.how, items: p.items.filter(function (i) { return !i[3] || !D.heldC(i[3]); }) }; }).filter(function (p) { return p.items.length; });
    function get() { var v = D.store.get('path', {}) || {}; return { k: v.k || '', done: v.done || {} }; }
    function cur(v) { return P.filter(function (p) { return p.k === v.k; })[0]; }
    function draw(f) {
      var v = get(), p = cur(v), h = '';
      if (!p || !mini) h += (mini ? '<p class="small">How long do you have for child psychiatry?</p>' : '<p class="q36">How long do you have?</p>') + picker('Path', P.map(function (x) { return x.t; }), p ? P.indexOf(p) : -1, 'path', false);
      if (p) {
        var left = p.items.filter(function (i) { return !v.done[i[4]]; }), n = p.items.length - left.length, nx = left[0];
        if (nx) h += '<div class="todayc" data-case><p class="tag36">' + E(p.t) + ': part ' + (n + 1) + ' of ' + p.items.length + '</p><p class="tdt"><a href="' + nx[0] + '">' + E(nx[1]) + '</a></p><p>' + E(nx[2]) + '</p><div class="row"><a class="btnl" href="' + nx[0] + '">Open it</a>' + btn('Done. Show the next one', 'done', nx[4]) + '</div></div>';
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
  var MISSED_ON = ['earlyBox', 'missingBox', 'longcaseBox', 'firstBox', 'medmapBox', 'scoreBox', 'abcBox', 'differenceBox', 'voicesBox', 'secondBox', 'detectiveBox', 'invisibleBox', 'growBox', 'archiveBox', 'quietBox', 'twoBox', 'lensesBox', 'opinionBox', 'prevdxBox', 'calibBox', 'mindBox', 'turningBox', 'clockBox', 'strengthsBox', 'agendaBox', 'mdtBox'];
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
    var ST = X.mapStatus, SG = X.mapStage, NM = X.mapNames || {}, S = { st: '', sg: '', q: '' }, t = null;
    var all = []; M.forEach(function (d, k) { d[1].forEach(function (r) { all.push({ d: k, n: r[0], t: r[1], sg: r[2], st: r[3], l: r[4], m: r[5] }); }); });
    function lab(list, k) { for (var i = 0; i < list.length; i++) if (list[i][0] === k) return list[i][1]; return ''; }
    function n(k) { return all.filter(function (r) { return r.st === k; }).length; }
    function sub(d, num) { var t = ''; (d[2] || []).forEach(function (s) { if (num >= s[0]) t = s[1]; }); return t; }
    function row(r) {
      return '<li data-n="' + r.n + '"><span class="mn">' + r.n + '</span><div><span class="mt">' + E(r.t) + '</span> <span class="mtag s-' + r.st + '">' + E(lab(ST, r.st)) + '</span><span class="mtag">' + E(lab(SG, r.sg)) + '</span></div>' +
        (r.l.length ? '<div class="ml">' + r.l.map(function (x) { return '<a href="' + x + '">' + E(NM[x] || x) + '</a>'; }).join('') + '</div>' : '') + (r.m ? '<p class="mm">' + E(r.m) + '</p>' : '') + '</li>';
    }
    function match(r) {
      if (S.st && r.st !== S.st) return false;
      if (S.sg && !(r.sg === S.sg || r.sg === 'B')) return false;
      if (S.q) { var hay = (r.t + ' ' + M[r.d][0] + ' ' + sub(M[r.d], r.n) + ' ' + r.m + ' ' + r.l.map(function (x) { return NM[x] || ''; }).join(' ')).toLowerCase(); return S.q.toLowerCase().split(/\s+/).every(function (w) { return !w || hay.indexOf(w) >= 0; }); }
      return true;
    }
    function filters() {
      $('mapF').innerHTML = '<p class="tag36" id="mapF1">Where it stands</p><div class="list37" role="group" aria-labelledby="mapF1">' + btn('All ' + all.length, 'st', '', 'small', S.st === '') + ST.map(function (x) { return btn(x[1] + ' (' + n(x[0]) + ')', 'st', x[0], 'small', S.st === x[0]); }).join('') + '</div>' +
        '<p class="tag36" id="mapF2">Stage of training</p><div class="list37" role="group" aria-labelledby="mapF2">' + btn('Any stage', 'sg', '', 'small', S.sg === '') + btn('PG posting', 'sg', 'P', 'small', S.sg === 'P') + btn('Fellowship and DM', 'sg', 'A', 'small', S.sg === 'A') + '</div>';
    }
    function list() {
      var rows = all.filter(match), h = '';
      M.forEach(function (d, k) {
        var mine = rows.filter(function (r) { return r.d === k; }); if (!mine.length) return;
        h += '<h3 class="ct">' + (k + 1) + '. ' + E(d[0]) + '</h3>';
        if (!d[2]) { h += '<ul class="map37">' + mine.map(row).join('') + '</ul>'; return; }
        var last = null, open = false;
        mine.forEach(function (r) { var s = sub(d, r.n); if (s !== last) { h += (open ? '</ul>' : '') + '<h4 class="msub">' + E(s) + '</h4><ul class="map37">'; last = s; open = true; } h += row(r); });
        if (open) h += '</ul>';
      });
      $('mapOut').innerHTML = h || '<p class="given36">Nothing matches. Try fewer words, or another filter.</p>';
      $('mapCount').textContent = 'Showing ' + rows.length + ' of ' + all.length + '.';
    }
    box.innerHTML = '<div class="card36 b36" id="mapSum"><p><b>Of ' + all.length + ' challenges:</b> ' + ST.map(function (x) { return n(x[0]) + ' ' + (X.mapSay || {})[x[0]]; }).join('; ') + '.</p><p class="small muted">The list is a planning document, not a count of how common each problem is. "Practised here" means an exercise exists. It does not mean anyone has learnt it, and none of the exercises has been checked by a teacher.</p></div>' +
      '<div id="mapF"></div><div class="f37"><div><label for="mapQ">Find a word</label><input type="search" id="mapQ" autocomplete="off"></div></div><p class="small muted" id="mapCount" aria-live="polite"></p><div id="mapOut"></div>';
    filters(); list();
    wire(box, function (a, v) {
      if (a !== 'st' && a !== 'sg') return;
      S[a] = v || ''; filters(); list();
      var b = box.querySelector('#mapF [data-a=' + a + '][aria-pressed=true]'); if (b) b.focus();
    });
    $('mapQ').addEventListener('input', function () { clearTimeout(t); var v = this.value; t = setTimeout(function () { S.q = v.trim(); list(); }, 150); });
  }

  /* ---------- a sheet with its own print button ---------- */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-print]'); if (b) printEl($(b.getAttribute('data-print'))); });

  /* ---------- draw whatever this page has ---------- */
  var CHG = { pick: 'Cases', moment: 'The case', q: 'Which finding would most weaken it?', reply: 'Findings', happens: 'What it would do', next: 'Next case', after: 'Try the others too. Then, for a child you saw this week, name the finding that would change your mind.' };
  var REP = { pick: 'Moments', q: 'What do you say?', next: 'Next moment', after: 'Try the others too. Then say your own version aloud, as you would to a child of that age.' };
  var MEET = { pick: 'The meeting, in four moments', q: 'What do you say?', next: 'The next moment', after: 'Try the others too. Then say your own version aloud.' };
  var FUT = { pick: 'Questions about the future', q: 'What do you say?', next: 'Next question', after: 'Try the others too. Then say your own version aloud, in the language you would use.' };
  paths('pathHome', X.paths, true); home('meBox'); timeBox('timeBox', X.time);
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
  planner('planBox'); nounit('nounitBox'); ladder('ladderBox'); ladder('casemixBox', X.casemix, 'casemix', X.casemixOpt); journal('journalBox', X.journal);
  /* supervision and professional development */
  mind('mindBox', X.mind); reveal('hiddenBox', X.hidden, 'Moments', { clinical: false, next: 'Next moment' }); reveal('blindBox', X.blind, 'Residents', { clinical: false, next: 'The other resident' }); deck('becomingBox', X.becoming); words('feedbackBox', X.feedback, X.feedbackOpt); branch('boundsBox', X.bounds, { pick: 'Moments', q: 'What do you do?', reply: 'What you do', happens: 'What follows', next: 'Next moment', after: 'Try the others too. Then find out what your own hospital\'s rule is.' }); reveal('reviewBox', X.review, 'Reviews', { clinical: false });
  folder('cardstBox', X.cardst, { pick: 'Teaching cards', grid: true, next: 'Next card', uses: 'To go further:' }); folder('classesBox', X.classes, { pick: 'Classes', print: 'Print this class', next: 'Next class', uses: 'Uses:' }); folder('scenesBox', X.scenes, { pick: 'Scenes', print: 'Print this scene', next: 'Next scene', uses: 'Goes with:' });
  room('roomBox'); audit('auditBox'); watch('watchBox');
  /* reference */
  folder('commonBox', X.common, X.commonOpt); terms('termsBox', X.terms);
  cmap('mapBox', X.mapd);
  stuckAll(); missedAll();
})();
