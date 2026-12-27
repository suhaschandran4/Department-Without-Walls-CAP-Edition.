/* Department Without Walls, Child and Adolescent Psychiatry Edition: the page frame.
   Written new for this edition on 25 December 2026, so that it carries nothing from the other two. It follows their rules:
   work is kept only on a device the reader says is their own, nothing is fetched from another site, and unchecked content says so. */
(function () {
  'use strict';
  var D = window.DWW, CFG = window.DWW_CONFIG || {}, HTML = document.documentElement; if (!D) return;
  D.CFG = CFG;
  var E = D.esc, REV = CFG.reviewed || {};
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var HOLD = '<div class="note" data-heldc="1"><p><b>Held back.</b> This part has not yet been checked by a teacher, and this copy of the toolkit holds it back until one has. <a href="about.html#check">What that means</a></p></div>';
  /* a part is held back when it is named under hold, when only the first list is being shown and it is not on it, or when withhold is on and nobody has checked it */
  var HOLDL = CFG.hold || [], ONLY = CFG.onlyFirst ? (CFG.first || []) : null;
  D.outC = function (id) { return HOLDL.indexOf(id) >= 0 || !!(ONLY && ONLY.indexOf(id) < 0); };
  D.heldC = function (id) { return D.outC(id) || (!!CFG.withhold && !REV[id]); };
  D.holdNote = HOLD;

  /* ---------- what a page says about keeping your work follows this device ---------- */
  function keepText(long) {
    var m = D.device();
    if (m === 'own') return long ? 'What you enter in the planning tools is kept on this device, and nowhere else.' : 'What you enter is kept on this device.';
    if (m === 'shared') return long ? 'This is a shared device, so nothing you enter is kept after you close this tab.' : 'On this shared device it lasts only until you close this tab.';
    return long ? 'Until you say this is your own device, nothing you enter is kept after you close this tab.' : 'Until you say this is your own device, it lasts only until you close this tab.';
  }
  function keepLines() {
    $$('[data-keepline]').forEach(function (e) { e.textContent = keepText(false); });
    $$('[data-keeppara]').forEach(function (e) { e.textContent = keepText(true); });
  }
  D.keepText = keepText;

  /* ---------- the foot of the page and the question about this device ---------- */
  var footCol = $('.foot .wrap > div:last-child');
  function footMode() {
    if (!footCol) return;
    var first = footCol.firstChild, m = D.device();
    if (first && first.nodeType === 3) first.textContent = m === 'own' ? 'Everything you enter stays on this device.' : (m === 'shared' ? 'Shared device: nothing you enter is kept after you close this tab.' : 'Nothing you enter is kept until you say this is your own device.');
  }
  function devBar() {
    var old = $('.devbar'); if (old) old.remove(); document.body.classList.remove('hasdev');
    if (D.device() !== '') return;
    var db = document.createElement('div'); db.className = 'devbar noprint'; db.setAttribute('role', 'region'); db.setAttribute('aria-label', 'Saving on this device');
    db.innerHTML = '<p><b>Is this your own phone or computer?</b> <span class="lng">Until you answer, nothing you type is kept after you close this tab.</span><span class="sht">Until you answer, nothing is kept after this tab closes.</span></p><div class="row"><button type="button" class="primary small" data-dev="own">Yes, save my work here</button><button type="button" class="small" data-dev="shared">No, it is shared</button></div>';
    document.body.appendChild(db); document.body.classList.add('hasdev');
  }
  function devAll() { footMode(); keepLines(); devBar(); }
  devAll();
  if (D.onDevice) D.onDevice(devAll);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.devbar [data-dev]'); if (!b) return;
    var v = b.getAttribute('data-dev');
    if (v === 'own' && !D.setDevice('own')) { D.toast('This browser will not keep data. Use the backup file instead.'); return; }
    if (v === 'shared') D.setDevice('shared');
    D.toast(v === 'own' ? 'Your work will be kept on this device' : 'Nothing will be kept after you close this tab');
    devAll();
  });
  window.addEventListener('pageshow', devAll);

  /* ---------- the line under each heading: checked or not, and by whom ---------- */
  $$('[data-label]').forEach(function (p) {
    var r = REV[p.getAttribute('data-label')]; if (!r || !r.by) return;
    var k = p.getAttribute('data-kind'); p.textContent = (k === 'fict' || k === 'draft' ? 'Invented, and written for teaching. ' : '') + 'Checked by ' + r.by + (r.on ? ' on ' + r.on : '') + '.';
    p.setAttribute('data-checked', '1');
  });
  $$('[data-hold]').forEach(function (d) { if (D.heldC(d.getAttribute('data-hold'))) d.innerHTML = HOLD; });
  $$('[data-with]').forEach(function (d) { if (D.heldC(d.getAttribute('data-with'))) d.hidden = true; });
  (function () { var nav = document.querySelector('.top .nav'), cur = nav && nav.querySelector('a[aria-current]'); if (cur && nav.scrollWidth > nav.clientWidth + 2) nav.scrollLeft = Math.max(0, cur.offsetLeft - nav.offsetLeft - 16); })();   /* on a phone the menu scrolls too: keep this page's link in view */

  /* ---------- tabs. A part that is held back by name, or left out of the first release, loses its tab ---------- */
  var tabsNav = document.getElementById('tabs');
  if (tabsNav) {
    $$('[data-label]').forEach(function (p) { if (!D.outC(p.getAttribute('data-label'))) return; var sec = p.closest('section[id]'), a = sec && $('#tabs a[href="#' + sec.id + '"]'); if (a) a.hidden = true; });
    if (!location.hash) { var t0 = $('#tabs a'), t1 = $('#tabs a:not([hidden])'); if (t0 && t0.hidden && t1) try { history.replaceState(null, '', t1.getAttribute('href')); } catch (e) {} }
  }
  if (tabsNav) D.tabs(tabsNav, function (h) {
    try {
      var a = $('#tabs a[href="#' + h + '"]'), t = a ? a.textContent : '';
      if (a && tabsNav.scrollWidth > tabsNav.clientWidth + 2) tabsNav.scrollLeft = Math.max(0, a.offsetLeft - tabsNav.offsetLeft - 16);   /* on a phone the row of tabs scrolls: keep the open one in view */
      if (t && D.device() === 'own') D.store.set('last', { h: location.pathname.split('/').pop() + '#' + h, t: t, p: (document.querySelector('h1') || {}).textContent || '' });
    } catch (e) {}
  });

  /* ---------- search ---------- */
  function score(it, words) {
    var t = it[0].toLowerCase(), k = (it[3] || '').toLowerCase(), s = 0, i, w;
    for (i = 0; i < words.length; i++) { w = words[i]; if (t.indexOf(w) >= 0) s += t.indexOf(w) === 0 ? 6 : 4; else if (k.indexOf(w) >= 0) s += 2; else return 0; }
    return s;
  }
  function openSearch() {
    D.modal('Search this edition', '<label for="csq" class="small muted">Type a word: a task, a behaviour, an age, a kind of visit</label><input type="search" id="csq" autocomplete="off" spellcheck="false"><ul class="factlist" id="csres" aria-live="polite"></ul>', [{ label: 'Close' }]);
    var q = document.getElementById('csq'), res = document.getElementById('csres');
    function show() {
      var IDX = window.DWWC_INDEX || [];   /* read when needed: the list may load after this script */
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), list;
      list = words.length ? IDX.map(function (it) { return [score(it, words), it]; }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; }) : IDX.slice(0, 8);
      res.innerHTML = list.length ? list.slice(0, 12).map(function (it) { return '<li><a href="' + E(it[1]) + '"><b>' + E(it[0]) + '</b></a> <span class="small muted">' + E(it[2]) + '</span></li>'; }).join('') : '<li>Nothing found for that. Try one plain word.</li>';
    }
    q.addEventListener('input', show); show();
    res.addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; D.closeModal(); var h = a.getAttribute('href'); if (h.split('#')[0] === location.pathname.split('/').pop()) { e.preventDefault(); location.hash = h.split('#')[1] || ''; } });
    q.focus();
  }
  D.openSearch = openSearch;
  var top = $('.top .wrap');
  if (top) {
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'srch'; sb.setAttribute('aria-label', 'Search this edition');
    sb.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Search</span>';
    sb.addEventListener('click', openSearch); top.appendChild(sb);
    document.addEventListener('keydown', function (e) { if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); openSearch(); } });
  }
  /* the search button never sits on a row of its own: when the top row is full, the links take the second row */
  var rowT = 0;
  function topRow() {
    var W = $('.top .wrap'), s = W && $('.srch', W), b = W && $('.brand', W), n = W && $('.nav', W); if (!s || !b || !n) return;
    HTML.classList.remove('nav2');
    if (!s.getClientRects().length || !n.getClientRects().length) return;
    if (s.getBoundingClientRect().top > b.getBoundingClientRect().bottom - 4) HTML.classList.add('nav2');
  }
  topRow(); window.addEventListener('load', topRow);
  window.addEventListener('resize', function () { clearTimeout(rowT); rowT = setTimeout(topRow, 120); });
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(topRow); } catch (e) {}


  /* ---------- colours and type. The edition opens in the skin named in config.js; a reader's own choice is a setting, kept like any other ---------- */
  var SKINS = [['terra', 'Terracotta and sand'], ['plum', 'Aubergine and apricot'], ['navy', 'Navy and gold'], ['', 'The family look']];
  var BAR = { terra: '#8A3A24', navy: '#27286B', plum: '#3B2A5E', '': '#14524f' };
  function curSkin() { var u = D.store.get('ui', {}) || {}; return typeof u.skin === 'string' ? u.skin : (CFG.skin || ''); }
  function paintSkin() {
    var v = curSkin(); if (!BAR.hasOwnProperty(v)) v = '';
    if (v) HTML.setAttribute('data-skin', v); else HTML.removeAttribute('data-skin');
    var m = $('meta[name=theme-color]'); if (m) m.setAttribute('content', BAR[v]);
    $$('[data-skins]').forEach(function (el) { el.innerHTML = SKINS.map(function (l) { return '<button type="button" class="small" data-skin-set="' + l[0] + '" aria-pressed="' + (v === l[0] ? 'true' : 'false') + '">' + l[1] + '</button>'; }).join(''); });
  }
  D.setSkin = function (v) { var u = D.store.get('ui', {}) || {}; u.skin = v; D.store.set('ui', u); paintSkin(); try { topRow(); } catch (e) {} };
  D.skin = curSkin;
  paintSkin();
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-skin-set]'); if (!b) return;
    var v = b.getAttribute('data-skin-set'), host = b.parentNode; D.setSkin(v);
    var again = host.querySelector('[data-skin-set="' + v + '"]'); if (again) again.focus();
  });
  if (D.onDevice) D.onDevice(paintSkin);

  /* ---------- how answers open: after the reader has answered, or at once for a teacher with a room ---------- */
  function paintDirect() { var u = D.store.get('ui', {}) || {}; $$('[data-direct]').forEach(function (el) { el.innerHTML = '<label class="opt36"><input type="checkbox" data-direct-set' + (u.direct ? ' checked' : '') + '><span>Open answers at once, without asking for mine first. For a teacher running an exercise with a room.</span></label>'; }); }
  paintDirect(); if (D.onDevice) D.onDevice(paintDirect);
  document.addEventListener('change', function (e) {
    if (!e.target.hasAttribute || !e.target.hasAttribute('data-direct-set')) return;
    var u = D.store.get('ui', {}) || {}, h = e.target.closest('[data-direct]'); if (e.target.checked) u.direct = 1; else delete u.direct;
    D.store.set('ui', u); paintDirect(); if (D.redrawAll) D.redrawAll(); var c = h && h.querySelector('input'); if (c) c.focus();
  });

  /* ---------- a table too wide for its place scrolls inside its frame. The frame must then be reachable from the keyboard ---------- */
  var wideT = null;
  function wide() {
    $$('.wrap36').forEach(function (w) {
      if (!w.offsetParent) return;
      var need = w.scrollWidth > w.clientWidth + 1;
      if (need && !w.hasAttribute('data-wide')) { var c = w.querySelector('caption'); w.setAttribute('data-wide', '1'); w.setAttribute('tabindex', '0'); w.setAttribute('role', 'group'); w.setAttribute('aria-label', (c ? c.textContent + '. ' : '') + 'This table scrolls sideways.'); }
      else if (!need && w.hasAttribute('data-wide')) { ['data-wide', 'tabindex', 'role', 'aria-label'].forEach(function (k) { w.removeAttribute(k); }); }
    });
  }
  function wideSoon() { clearTimeout(wideT); wideT = setTimeout(wide, 80); }
  wide(); window.addEventListener('load', wide); window.addEventListener('resize', wideSoon); window.addEventListener('hashchange', wideSoon);
  try { var mainEl = $('main'); if (mainEl && window.MutationObserver) new MutationObserver(wideSoon).observe(mainEl, { childList: true, subtree: true }); } catch (e) {}
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(wide); } catch (e) {}
  D.wide = wide;

  /* ---------- reporting an error ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-report]'); if (!a) return; e.preventDefault();
    var where = (document.querySelector('h1') || {}).textContent + ' ' + location.hash, mail = (CFG.feedback || {}).email || '';
    var text = 'Department Without Walls, Child and Adolescent Psychiatry Edition, version ' + (CFG.version || '') + '\nWhere: ' + where + '\n\nWhat is wrong:\n\nWhat it should say:\n\nYour name and post, if you are willing to be named as a reviewer:\n';
    if (mail) D.modal('Report an error', '<p>Send this to <b>' + E(mail) + '</b>. Do not include anything about a real child.</p><textarea readonly id="mText"></textarea>', [{ label: 'Copy the text', primary: true, fn: function () { D.copy(text); return true; } }, { label: 'Open in email', fn: function () { location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('DWW CAP Edition: an error') + '&body=' + encodeURIComponent(text); } }, { label: 'Close' }]);
    else D.showText('Report an error', text, 'Copy this and send it to the toolkit team.');
    var ta = document.getElementById('mText'); if (ta) ta.value = text;
  });

  /* ---------- the About page: what was read, and your data ---------- */
  var fb = document.getElementById('factsBox');
  if (fb) fb.innerHTML = (CFG.facts || []).map(function (f) { return '<li><b>' + E(f.t) + '</b><br><span>' + E(f.src) + '</span><br><span class="small muted">Read ' + E(f.d) + '. ' + E(f.how) + '</span></li>'; }).join('') || '<li>Nothing yet.</li>';
  function on(id, fn) { var b = document.getElementById(id); if (b) b.addEventListener('click', fn); }
  on('bkSave', function () { D.saveFile('Department Without Walls CAP backup.json', D.backupText(), 'application/json'); });
  on('bkLoad', function () { var f = document.getElementById('bkFile'); if (f) f.click(); });
  var bf = document.getElementById('bkFile');
  if (bf) bf.addEventListener('change', function () {
    var f = bf.files && bf.files[0]; if (!f) return;
    D.readFile(bf).then(function (t) { bf.value = ''; try { D.restoreText(t); D.toast('Restored'); setTimeout(function () { location.reload(); }, 600); } catch (e) { D.modal('That file could not be used', '<p>' + E(e.message || 'It is not a backup from this edition.') + '</p>', [{ label: 'Close' }]); } });
  });
  on('bkClear', function () {
    D.confirmBox('Clear everything?', 'This removes everything this edition has kept on this device. It cannot be undone.', 'Clear it').then(function (y) {
      if (!y) return;
      try { [localStorage, sessionStorage].forEach(function (s) { var ks = [], i; for (i = 0; i < s.length; i++) if ((s.key(i) || '').indexOf('dwwc') === 0) ks.push(s.key(i)); ks.forEach(function (k) { s.removeItem(k); }); }); } catch (e) {}
      location.reload();
    });
  });
  on('bkDev', function () {
    D.modal('Whose device is this?', '<p>On your own device your work is kept here. On a shared one nothing is kept after the tab closes.</p>', [{ label: 'It is my own', primary: true, fn: function () { if (!D.setDevice('own')) D.toast('This browser will not keep data.'); devAll(); } }, { label: 'It is shared', fn: function () { D.setDevice('shared'); devAll(); } }, { label: 'Cancel' }]);
  });

  /* ---------- offline use, outside Claude ---------- */
  try {
    if ('serviceWorker' in navigator && location.protocol === 'https:' && !D.inClaude && !/claude/i.test(location.hostname)) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  } catch (e) {}
})();
