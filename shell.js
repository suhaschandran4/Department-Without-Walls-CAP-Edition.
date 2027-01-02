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
  var HOLD = '<div class="note" data-heldc="1"><p><b>Held back.</b> This part has not yet been checked by a teacher, and this copy of the toolkit holds it back until one has. If you have an older printed copy of it, do not use it. <a href="about.html#check">What that means</a></p></div>';
  /* a part is held back when it is named under hold, when only the first list is being shown and it is not on it, or when withhold is on and nobody has checked it */
  var HOLDL = CFG.hold || [], ONLY = CFG.onlyFirst ? (CFG.first || []) : null;
  D.outC = function (id) { return HOLDL.indexOf(id) >= 0 || !!(ONLY && ONLY.indexOf(id) < 0); };
  D.heldC = function (id) { return D.outC(id) || (!!CFG.withhold && !REV[id]); };
  D.holdNote = HOLD;

  /* ---------- what a page says about keeping your work follows this device ---------- */
  function keepText(long) {
    var m = D.device();
    if (m === 'own') return long ? 'What you enter in the planning tools is kept on this device, and nowhere else.' : 'What you enter is kept on this device.';
    if (m === 'shared') return long ? 'This is a shared device, so what you enter is held in this tab only, and is not kept on the device.' : 'On this shared device it is held in this tab only.';
    return long ? 'Until you say this is your own device, nothing you enter is kept after you close this tab.' : 'Until you say this is your own device, it lasts only until you close this tab.';
  }
  function keepLines() {
    $$('[data-keepline]').forEach(function (e) { e.textContent = keepText(false); });
    $$('[data-keeppara]').forEach(function (e) { e.textContent = keepText(true); });
  }
  D.keepText = keepText;

  /* ---------- dialogs. While one is open the page behind it cannot be reached; when it closes, the reader is put back where they were ---------- */
  (function () {
    var last = null, off = [], seen = null;
    document.addEventListener('focusin', function (e) { if (!(e.target.closest && e.target.closest('.modal'))) last = e.target; });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button, a[href], summary, input'); if (b && !b.closest('.modal')) last = b; }, true);   /* some phones do not move the focus to a button that is pressed */
    function check() {
      var m = $('.modal'); if (!m) return; var open = m.classList.contains('open');
      if (open && !off.length) { off = [].filter.call(document.body.children, function (c) { return c !== m && !c.classList.contains('toast') && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(c.tagName) && !c.hasAttribute('inert'); }); off.forEach(function (c) { c.setAttribute('inert', ''); }); }
      else if (!open && off.length) { off.forEach(function (c) { c.removeAttribute('inert'); }); off = []; if (last && last.isConnected && (document.activeElement === document.body || (document.activeElement && document.activeElement.closest && document.activeElement.closest('.modal')))) try { last.focus({ preventScroll: true }); } catch (e) {} }
    }
    function attach() { var m = $('.modal'); if (!m || m === seen) return; seen = m; new MutationObserver(check).observe(m, { attributes: true, attributeFilter: ['class'] }); check(); }
    try { new MutationObserver(attach).observe(document.body, { childList: true }); attach(); } catch (e) {}
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return; var m = $('.modal.open'); if (!m) return;
      var f = [].filter.call(m.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea, select, summary, [tabindex="0"]'), function (x) { return x.getClientRects().length; }); if (!f.length) return;
      var a = document.activeElement, i = f.indexOf(a);
      if (i < 0) { e.preventDefault(); f[0].focus(); } else if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
  })();

  /* ---------- a link to something inside a closed fold opens the fold ---------- */
  function unfold() {
    var id = decodeURIComponent((location.hash || '').slice(1)), t = id && document.getElementById(id), d, any = false; if (!t) return;
    for (d = t.closest('details'); d; d = d.parentNode && d.parentNode.closest ? d.parentNode.closest('details') : null) if (!d.open) { d.open = true; any = true; }
    if (any) setTimeout(function () { try { t.scrollIntoView(); } catch (e) {} }, 0);
  }
  window.addEventListener('hashchange', unfold); setTimeout(unfold, 0);

  /* ---------- the line at the foot of every printed sheet: which version, what day, and whether anyone has checked it ---------- */
  D.printFoot = function (el) {
    /* 0.20: a sheet that is a part of its own inside a larger part (the night-call sheet, for one) printed the review of the part around it. It now prints its own: a teacher who has read the larger part has not thereby read the sheet. */
    var own = el.closest('[data-with]'), sec = el.closest('section[id]'), lb = own ? null : sec && sec.querySelector('[data-label]'), r = REV[own ? own.getAttribute('data-with') : lb ? lb.getAttribute('data-label') : ''];
    var p = document.createElement('p'); p.className = 'pfoot37';
    p.textContent = 'Department Without Walls, Child and Adolescent Psychiatry Edition, version ' + (CFG.version || '') + '. Printed on ' + D.fmt(D.today()) + '. ' + (r && r.by ? 'Checked by ' + r.by + (r.on ? ' on ' + r.on : '') + '.' : 'Not yet checked by a teacher.') + ' Look for a newer version before you use it again.';
    return p;
  };

  /* ---------- the foot of the page and the question about this device ---------- */
  var footCol = $('.foot .wrap > div:last-child');
  function footMode() {
    if (!footCol) return;
    var first = footCol.firstChild, m = D.device();
    if (first && first.nodeType === 3) first.textContent = m === 'own' ? 'What you enter is kept in this browser. Anyone who can open this browser can read it.' : (m === 'shared' ? 'Shared device: what you enter is held in this tab only, not kept on the device.' : 'Nothing you enter is kept until you say this is your own device.');
  }
  var ENT = 'dwwc.entered';
  function entered() { try { return sessionStorage.getItem(ENT) === '1'; } catch (e) { return false; } }
  function onData() { return /about\.html$/.test(location.pathname) && location.hash === '#data'; }
  function devBar() {
    var old = $('.devbar'); if (old) old.remove(); document.body.classList.remove('hasdev');
    if (D.device() !== '') return;
    if (!entered() && !onData()) return;   /* 0.8: asked when it first matters, and on the page about your data. Until then nothing is kept after the tab closes */
    var db = document.createElement('div'); db.className = 'devbar noprint'; db.setAttribute('role', 'region'); db.setAttribute('aria-label', 'Saving on this device');
    db.innerHTML = '<p><b>Is this your own phone or computer?</b> <span class="lng">Until you answer, nothing you type is kept after you close this tab.</span><span class="sht">Until you answer, nothing is kept after this tab closes.</span></p><div class="row"><button type="button" class="primary small" data-dev="own">Yes, save my work here</button><button type="button" class="small" data-dev="shared">No, it is shared</button></div>';
    document.body.appendChild(db); document.body.classList.add('hasdev');
  }
  function devAll() { footMode(); keepLines(); devBar(); }
  (function () {
    var set0 = D.store.set, QUIET = { ui: 1, meta: 1, last: 1 };
    D.store.set = function (k, v) {
      var r = set0.apply(D.store, arguments);
      if (!QUIET[k] && D.device() === '' && !entered()) { try { sessionStorage.setItem(ENT, '1'); } catch (e) {} devBar(); }
      return r;
    };
  })();
  window.addEventListener('hashchange', function () { if (D.device() === '') devBar(); });
  devAll();
  if (D.onDevice) D.onDevice(devAll);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.devbar [data-dev]'); if (!b) return;
    var v = b.getAttribute('data-dev');
    if (v === 'own' && !D.setDevice('own')) { D.toast('This browser will not keep data. Use the backup file instead.'); return; }
    if (v === 'shared') D.setDevice('shared');
    D.toast(v === 'own' ? 'Your work will be kept on this device' : 'What you type stays in this tab only. End session, at the foot of the page, removes it.');
    devAll();
  });
  window.addEventListener('pageshow', devAll);

  /* ---------- the line under each heading: checked or not, and by whom ---------- */
  $$('[data-label], [data-sub]').forEach(function (p) {   /* 0.10: a sheet inside a part carries data-sub, and is checked and held back under its own name */
    var r = REV[p.getAttribute('data-label') || p.getAttribute('data-sub')]; if (!r || !r.by) return;
    var k = p.getAttribute('data-kind'); p.textContent = (k === 'fict' || k === 'draft' ? 'Invented, and written for teaching. ' : '') + 'Checked by ' + r.by + (r.on ? ' on ' + r.on : '') + '.';
    p.setAttribute('data-checked', '1');
  });
  $$('[data-hold]').forEach(function (d) { if (D.heldC(d.getAttribute('data-hold'))) d.innerHTML = HOLD; });
  setTimeout(function () { $$('section [data-box]').forEach(function (d) { if (!d.firstChild) d.innerHTML = '<p class="small">This exercise did not open. Reload the page. If it still does not open, <a href="index.html#all">every part is listed here</a>, and the sheets can be printed without it.</p>'; }); }, 8000);   /* 0.9 */
  $$('[data-with]').forEach(function (d) { if (D.heldC(d.getAttribute('data-with'))) d.hidden = true; });
  /* 0.12: a name in the settings of this copy that is the name of no part is said on the page about checking, so that a slip of the hand does not pass for a review or for a part held back */
  (function () { var P = window.DWWC_PARTS, sec = document.getElementById('check'); if (!P || !sec) return; var bad = Object.keys(REV).concat(HOLDL, CFG.first || []).filter(function (id, i, a) { return P.indexOf(id) < 0 && a.indexOf(id) === i; }); if (!bad.length) return;
    var d = document.createElement('div'); d.className = 'note'; d.setAttribute('role', 'note'); d.setAttribute('data-badids', bad.length); d.innerHTML = '<p><b>In the settings of this copy, ' + (bad.length === 1 ? 'one name is' : bad.length + ' names are') + ' not the name of any part:</b> ' + bad.map(E).join(', ') + '. Nothing is shown, and nothing is held back, for a name that is no part. The README lists the names.</p>'; sec.appendChild(d); })();
  (function () { var nav = document.querySelector('.top .nav'), cur = nav && nav.querySelector('a[aria-current]'); if (cur && nav.scrollWidth > nav.clientWidth + 2) nav.scrollLeft = Math.max(0, cur.offsetLeft - nav.offsetLeft - 16); })();   /* on a phone the menu scrolls too: keep this page's link in view */

  /* ---------- tabs. A part that is held back by name, or left out of the first release, loses its tab ---------- */
  var tabsNav = document.getElementById('tabs');
  if (tabsNav) {
    $$('[data-label]').forEach(function (p) { if (!D.outC(p.getAttribute('data-label'))) return; var sec = p.closest('section[id]'), a = sec && $('#tabs a[href="#' + sec.id + '"]'); if (a) a.hidden = true; });
    if (!location.hash) { var t0 = $('#tabs a'), t1 = $('#tabs a:not([hidden])'); if (t0 && t0.hidden && t1) try { history.replaceState(null, '', t1.getAttribute('href')); } catch (e) {} }
  }
  var TITLE0 = document.title;   /* 0.17: the title of the tab names the open part */
  if (tabsNav) D.tabs(tabsNav, function (h) {
    try {
      var a = $('#tabs a[href="#' + h + '"]'), t = a ? a.textContent : '', cp = document.getElementById('crumbPart');
      try { var sc = document.getElementById(h), h2 = sc && sc.querySelector('h2'), nm = ((h2 && h2.textContent) || t || '').replace(/\s+/g, ' ').trim(); document.title = nm ? nm + ' | ' + TITLE0 : TITLE0; } catch (e2) {}
      if (cp) cp.innerHTML = t ? '<i aria-hidden="true">\u203a</i><b>' + E(t) + '</b>' : '';
      if (a && tabsNav.scrollWidth > tabsNav.clientWidth + 2) tabsNav.scrollLeft = Math.max(0, a.offsetLeft - tabsNav.offsetLeft - 16);   /* on a phone the row of tabs scrolls: keep the open one in view */
      if (t && D.device() === 'own') D.store.set('last', { h: location.pathname.split('/').pop() + '#' + h, t: t, p: (document.querySelector('h1') || {}).textContent || '' });
    } catch (e) {}
  });

  /* ---------- if a child may be in danger now. These words are looked for before the search list, so they work even if the list has not loaded.
     The page does not judge anyone and does not send anything: it says whom to call. Set from an outside review of 0.5, in which "suicide" and "abuse" found nothing. ---------- */
  var CONTACTS = CFG.contacts || [];
  var DANGER = {
    now: ['suicid*', 'self harm*', 'selfharm*', 'harming himself', 'harming herself', 'hurt himself', 'hurt herself', 'hurting himself', 'hurting herself', 'cut himself', 'cut herself', 'cuts himself', 'cuts herself', 'overdos*', 'poison*', 'pesticide*', 'hanging', 'kill*', 'die', 'dying', 'dead', 'wants to end', 'end his life', 'end her life', 'end my life', 'unsafe', 'not safe', 'danger*', 'emergency', 'emergencies', 'urgent*', 'not breathing', 'stopped breathing', 'stops breathing', 'stop breathing', 'choking', 'whole strip', 'strip of tablets', 'strip of pills', 'took tablet*', 'ate tablet*', 'had tablet*', 'took pill*', 'ate pill*', 'took medicine*', 'ate medicine*', 'drank medicine*', 'too many tablets', 'too many pills', 'swallow*', 'consumed', 'od', 'hanged', 'hang himself', 'hang herself', 'jumped'],
    protect: ['abus*', 'pocso', 'molest*', 'rape*', 'touched', 'touches', 'touching', 'beat', 'beats', 'beaten', 'beating', 'hit at home', 'hits him', 'hits her', 'hit him', 'hit her', 'hit by', 'slapped', 'neglect*', 'disclos*', 'child marriage', 'married off', 'traffick*', 'exploit*', 'bruis*', 'burns', 'injur*', 'child protection', 'safeguard*', 'violence at home', 'domestic violence', 'afraid of his', 'afraid of her', 'afraid of the', 'assault*', 'feel safe', 'feels safe', 'harass*', 'bad touch', 'wrong touch', 'touched badly', 'touched wrongly'],
    change: ['agitat*', 'aggressi*', 'violent', 'violence', 'confus*', 'unconscious', 'fainted', 'fainting', 'fit', 'fits', 'seizure*', 'convuls*', 'epilep*', 'regress*', 'sudden*', 'not eating', 'wont eat', 'stopped eating', 'not drinking', 'drows*', 'deliri*', 'cataton*', 'stiff', 'lost words', 'lost skills', 'lost speech', 'losing words', 'losing skills', 'stopped speaking', 'stopped talking', 'stopped walking', 'cannot walk', 'wont wake', 'fever', 'cannot wake', 'cant wake', 'can not wake', 'not waking', 'unable to wake', 'unresponsive', 'not responding', 'collaps*', 'not arousable', 'unarousable', 'cannot be roused', 'cannot be woken', 'cant be woken']
  };
  /* 0.17: words for something that has just happened. Beside these the search offers no exercise at all, only the panel and the two or three places it always offers: a part that merely shares a word ("tablets" as a device, "cannot" as in what we cannot provide) is worse than nothing */
  var EVENT = ['took tablet*', 'ate tablet*', 'had tablet*', 'took pill*', 'ate pill*', 'took medicine*', 'ate medicine*', 'drank medicine*', 'too many tablets', 'too many pills', 'swallow*', 'consumed', 'od', 'hanged', 'hang himself', 'hang herself', 'jumped', 'not breathing', 'choking', 'unconscious', 'cannot wake', 'cant wake', 'can not wake', 'not waking', 'unable to wake', 'wont wake', 'unresponsive', 'not responding', 'collaps*', 'rape*', 'molest*', 'assault*', 'stopped breathing', 'stops breathing', 'stop breathing', 'whole strip', 'strip of tablets', 'strip of pills', 'not arousable', 'unarousable', 'cannot be roused', 'cannot be woken', 'cant be woken'];
  var AFTER = { now: ['refer.html#flags', 'about.html#later'], protect: ['beyond.html#law', 'refer.html#flags'], change: ['refer.html#flags'] };   /* what is offered under the panel when nothing else should be */
  function norm(t) { return String(t || '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  /* 0.19: an outside audit of 0.17 typed "took 10 tablets", "will not wake up", "teacher hit me" and "cut her wrist", and got a study page each time. The lists above hold fixed words,
     and people put other words in between. These patterns allow up to four words between the verb and the thing. They are matched on the same cleaned text (small letters, no apostrophes).
     The last group is a few words of Hindi and Urdu in English letters, as a resident might type them. No teacher has checked any of these lists. A list can never be complete: the button for a child in danger does not depend on it. */
  var THING = '(tablets?|pills?|capsules?|strips?|medicines?|medications?|syrup|sleeping pills?|poison\\w*|pesticides?|insecticides?|phenyl|phenol|acid|bleach|kerosene|rat kill\\w*|toilet cleaner|floor cleaner|harpic|lizol|dettol|sanitiser|sanitizer|naphthalene|moth ?balls?)';
  var RX = {
    now: [new RegExp('\\b(took|taken|ate|eaten|consumed|swallow\\w*|drank|drunk|ingested|overdosed on)\\b(?: \\w+){0,4} ' + THING + '\\b'),
          /\b(cut|cuts|cutting|slit|slits|slitting|slashed|slashes|slashing) (?:\w+ ){0,2}(wrists?|arms?|forearms?|hands?|veins?|thighs?|legs?|skin)\b/, /\b(cuts?|cut marks?|scars?) on (his|her|their|the|my|both) /,
          /\bcutting\b(?! (?:a |an |the |some |up |her |his |their )?(paper|papers|chart|charts|card|cards|cardboard|screen|screens|tv|television|phone|sugar|salt|sweets|ribbons?|thread|with|shapes?|out|nails?|hair|teeth|tooth|food|vegetables?|fruits?|cloth|class|classes|school|lines?|skills?|activity|activities|practice|scissors?|and pasting|cake|corners?|down|back|costs?|edge))/,
          /\b(goli\w*|dawa\w*|dava\w*|tablets?) (kha|khaa|pi|pee) (li|liya|liye|lee|gaya|gayi|gaye)\b/, /\b(zeher|zehar|zahar|jahar|zahr)\b/, /\b(phansi|phaansi|fansi|faansi)\b/, /\b(nas|naas|haath|hath|kalai) kaat\w*/, /\b(khudkushi|khudkhushi|aatmahatya|atmahatya|atma hatya)\b/, /\b(marna|mar jana) chaht\w+/],
    protect: [/\b(hit|hits|hitting|beat|beats|beating|slap|slaps|slapped|slapping|kick|kicks|kicked|kicking|punch|punches|punched|caned|canes|caning|thrash\w*|maarta|maarti|marta|marti|maara|mara) (me|us|him|her|them|the child|the boy|the girl|a child|the students?|students?|the children|children|hai|tha|thi)\b/],
    change: [/\b(will not|wont|would not|wouldnt|does not|doesnt|did not|didnt|is not|isnt|not|cannot|cant|can not|could not|couldnt|unable to|hard to|difficult to|impossible to) (be )?(wake|wakes|waking|woken|waken|rouse|roused)\b/, /\b(behosh|behoshi)\b/, /\buth nahi? (raha|rahi|rahe|pa raha|pa rahi)\b/]
  };
  /* a medicine taken as it should be is not an emergency: "takes tablets daily", "forgot to take tablets", "refuses tablets" */
  var NOTTOOK = /\b(not|never|didnt|did not|doesnt|does not|forgot|forgets|forgetting|stopped|refus\w+|wont|will not)(?: to| the| her| his| their)? (take|takes|took|taken|taking|eat|eats|ate|eating|swallow\w*)\b|\b(regular\w*|daily|every day|as prescribed|as advised|on time|properly)\b|\bfor (\d+|a|one|two|three|four|six|many|several) (days?|weeks?|months?|years?)\b/;
  var RXEVENT = ['now', 'change'];   /* a pattern in these two groups names something that has just happened: no exercise is offered beside it */
  function rxIn(q) {
    var n = norm(q), hit = '';
    ((window.DWWC_SAYS || {}).calm || []).forEach(function (p) { n = (' ' + n + ' ').split(' ' + p + ' ').join(' ').trim(); });
    ['now', 'protect', 'change'].forEach(function (k) {
      if (hit) return;
      RX[k].forEach(function (r, i) { if (hit) return; if (r.test(n) && !(k === 'now' && i === 0 && NOTTOOK.test(n))) hit = k; });
    });
    return hit;
  }
  function dangerIn(q) {
    var n = ' ' + norm(q) + ' ', hit = '';
    ((window.DWWC_SAYS || {}).calm || []).forEach(function (p) { n = n.split(' ' + p + ' ').join(' '); });   /* 0.12: "substance abuse" is not a report of abuse. The list is short and is in the search data; the button for a child in danger stays where it is */
    ['now', 'protect', 'change'].forEach(function (k) {
      if (hit) return;
      DANGER[k].forEach(function (w) { if (hit) return; var star = w.slice(-1) === '*', x = star ? w.slice(0, -1) : w; if (n.indexOf(' ' + x + (star ? '' : ' ')) >= 0) hit = k; });
    });
    return hit || rxIn(q);
  }
  /* 0.20: every group the words belong to, and not only the first in the order of the lists. "Abuse and not waking" showed the panel for protection alone, and "overdose and child abuse"
     the panel for danger alone: an outside audit of 0.19 found both. The order here is the order on the screen: what a doctor must look at now comes first. */
  function dangersIn(q) {
    var n = ' ' + norm(q) + ' ', out = [], r1 = norm(q);
    ((window.DWWC_SAYS || {}).calm || []).forEach(function (p) { n = n.split(' ' + p + ' ').join(' '); r1 = (' ' + r1 + ' ').split(' ' + p + ' ').join(' ').trim(); });
    ['now', 'change', 'protect'].forEach(function (k) {
      var hit = DANGER[k].some(function (w) { var star = w.slice(-1) === '*', x = star ? w.slice(0, -1) : w; return n.indexOf(' ' + x + (star ? '' : ' ')) >= 0; });
      if (!hit) hit = RX[k].some(function (r, i) { return r.test(r1) && !(k === 'now' && i === 0 && NOTTOOK.test(r1)); });
      if (hit) out.push(k);
    });
    return out;
  }
  D.dangersIn = dangersIn;
  function eventIn(q) { var n = ' ' + norm(q) + ' ', rk = rxIn(q); ((window.DWWC_SAYS || {}).calm || []).forEach(function (p) { n = n.split(' ' + p + ' ').join(' '); });   /* 0.22: "the unconscious mind" and "unresponsive to treatment" are the words of a lecture */
    return RXEVENT.indexOf(rk) >= 0 || EVENT.some(function (w) { var star = w.slice(-1) === '*', x = star ? w.slice(0, -1) : w; return n.indexOf(' ' + x + (star ? '' : ' ')) >= 0; }); }
  D.dangerIn = dangerIn; D.eventIn = eventIn;
  function mine() { var v = D.store.get('nums', {}) || {}, out = []; CONTACTS.forEach(function (c) { if (c && c.tel) out.push([c.who || '', c.tel]); }); (v.r || []).forEach(function (r) { if (r && r[1]) out.push(r); }); return out; }
  var SHORT = { '112': 1, '1098': 1, '14416': 1, '100': 1, '108': 1, '102': 1 };
  function tel(who, t) {   /* 0.17: an extension such as 4021 was made into a link that a mobile would try to dial. Only a full number, or a national short number, is a link now */
    /* 0.20: 9123456789 is a full number that happens to begin with 91. The old rule took 91 off any number and called what was left an extension. A country code is taken off only where
       it can be nothing else (+91 and ten digits, or 91 and ten digits), a leading 0 only from eleven digits, and a number written with an extension is never joined into one long number. */
    var raw20 = String(t), ext20 = /(^|[^a-z])(ext|extn|extension|x)\.?\s*\d+/i.test(raw20), d = raw20.replace(/[^\d+]/g, ''), g = d.replace(/^\+/, ''), plus = d.charAt(0) === '+';
    var n = ext20 ? '' : (g.length === 12 && g.indexOf('91') === 0) ? g.slice(2) : (!plus && g.length === 11 && g.charAt(0) === '0') ? g.slice(1) : (!plus && g.length === 10) ? g : (plus && g.indexOf('91') !== 0 && g.length >= 10) ? g : '';
    if (ext20) return '<li><span class="telb telx"><b>' + E(t) + '</b><span>' + E(who) + '. A number with an extension: dial the main number from a telephone and ask for the extension.</span></span></li>';
    /* 0.21: "91234/56789" was joined into one ten-digit number. Where digits are parted by a stroke, a comma, a semicolon or "or", it may be two numbers: it is shown as written and never dialled from here */
    if (/\d\s*[\/,;|]\s*\d/.test(raw20) || /\d\s+(or|and)\s+\d/i.test(raw20)) return '<li><span class="telb telx"><b>' + E(t) + '</b><span>' + E(who) + '. This may be more than one number, or a number written in parts: dial it yourself from a telephone.</span></span></li>';
    if (SHORT[d] || n.length >= 10) return '<li><a class="telb" href="tel:' + E(d) + '"><b>' + E(t) + '</b><span>' + E(who) + '</span></a></li>';
    return '<li><span class="telb telx"><b>' + E(t) + '</b><span>' + E(who) + '. An extension or a short number: dial it from a hospital telephone, or ask the switchboard.</span></span></li>';
  }
  function numbers(k, ks) {
    var m = mine(), child = (ks || [k]).some(function (x) { return x !== 'change'; });
    return '<ul class="tels">' + m.map(function (r) { return tel(r[0], r[1]); }).join('') + tel('National emergency number', '112') + (child ? tel('Child Helpline, day and night', '1098') : '') + '</ul>' + (m.length ? '' : '<p class="small muted">Your consultant\'s number is not here. <a href="train.html#firstday">Put your own numbers in now</a>, before you need them.</p>');
  }
  var SAY = {
    now: ['If this is about a real child, now', ['Stop here. Stay with the child, or see that somebody does.', '<b>Tell your consultant, or the senior on duty, now.</b> By telephone, not by message. If there is no answer, the next one.', 'Use your hospital\'s emergency number. Do not send the family home to come back tomorrow.'], 'Nobody reads what you type here, and nobody will call you. <b>If this is about you and not a patient,</b> tell someone near you now, or call Tele MANAS on <a href="tel:14416">14416</a>. It is free, day and night.'],
    protect: ['If this is about a real child, now', ['<b>Safety and the body come first.</b> If the child is hurt, or is not safe to go home, treat it as an emergency.', 'Listen. Thank the child for telling you. Do not ask to hear it twice, and do not promise to keep it secret.', '<b>Tell your consultant, or the senior on duty, now.</b> By telephone, not by message. If there is no answer, the next senior, and the duty doctor.', 'If it may be a sexual offence, <b>a report goes to the Special Juvenile Police Unit or the local police</b> (POCSO Act, section 19). Telling a senior is not that report. It is made without waiting: not at the end of the day, and not tomorrow. The Act puts the duty on any person who knows that such an offence has happened, or who fears that one is likely to. It names no one whose leave is needed.', 'Your hospital\'s written procedure says who sends it. Follow it, and do not let it wait. Write the child\'s own words and the time in the hospital\'s record. Never write them on this website.'], 'This website cannot receive a report, and nobody reads what you type here. If somebody tells you that it can wait until tomorrow, say that it cannot, and tell your consultant. <a href="beyond.html#law">Where it is written</a>'],
    change: ['If the change is sudden, or the child looks ill', ['It is a medical question first. A doctor examines the child now.', '<b>Drowsy, confused, a fit, cannot be woken, not drinking: the emergency department.</b>', 'Then tell your consultant, today.'], 'If someone in the room may be hurt: fewer people, more space, and call for help early.']
  };
  function panel(k) { var s = SAY[k]; return '<div class="nowp" data-now="' + k + '" role="group" aria-label="' + E(s[0]) + '"><p class="nowt">' + s[0] + '</p><ol>' + s[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' + numbers(k) + '<p class="small">' + s[2] + '</p></div>'; }
  /* 0.20: two or three matters at once. The first panel carries the numbers; each one after it says that it is also needed, and gives its own steps. */
  function panels(ks) {
    if (ks.length < 2) return ks.length ? panel(ks[0]) : '';
    return ks.map(function (k, i) { var s = SAY[k]; return '<div class="nowp" data-now="' + k + '" role="group" aria-label="' + E(s[0]) + '"><p class="nowt">' + (i ? 'And, for the same child: ' + (k === 'protect' ? 'protection' : k === 'change' ? 'a sudden change' : 'danger now') : s[0]) + '</p><ol>' + s[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' + (i ? '' : numbers(k, ks)) + (i === ks.length - 1 ? '<p class="small">' + s[2] + '</p>' : '') + '</div>'; }).join('');
  }
  $$('[data-nowhere]').forEach(function (d) { var k = d.getAttribute('data-nowhere'); if (SAY[k]) d.innerHTML = panel(k); });   /* 0.8: the same words stand on the page about law, so that there is one wording and not two */
  D.openNow = function (k) { D.modal('If a child is in danger now', panel(SAY[k] ? k : 'now') + '<p class="small"><a href="refer.html#flags">What to tell a consultant the same day, topic by topic</a></p>', [{ label: 'Close' }]); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-opennow]'); if (b) { e.preventDefault(); D.openNow(b.getAttribute('data-opennow')); return; }
    var s = e.target.closest && e.target.closest('[data-search]'); if (s) { e.preventDefault(); openSearch(s.getAttribute('data-search') || ''); return; }
    var l = e.target.closest && e.target.closest('.modal a[href]'); if (l && l.getAttribute('href').indexOf('.html') > 0) D.closeModal();   /* a link inside a dialog that leads to a part of this same page closes the dialog */
  });

  /* ---------- search. What is typed is not kept and not sent ---------- */
  var STOP = { am: 1, are: 1, me: 1, a: 1, an: 1, the: 1, to: 1, of: 1, 'in': 1, 'for': 1, and: 1, is: 1, my: 1, i: 1, on: 1, with: 1, at: 1, it: 1, how: 1, 'do': 1, does: 1, what: 1, when: 1, who: 1, not: 1, child: 1, children: 1, kid: 1, boy: 1, girl: 1, he: 1, she: 1, his: 1, her: 1 };
  var LIST = null, VOC = null;
  function index() {
    if (LIST) return LIST;
    if (!window.DWWC_INDEX) return null;   /* the list may load after this script, or not at all */
    VOC = {};
    LIST = window.DWWC_INDEX.map(function (it) { var o = { it: it, t: norm(it[0]).split(' '), x: (norm(it[3]) + ' ' + norm(it[5])).trim().split(' '), p: norm(it[5]).split(' ') }; o.t.concat(o.x).forEach(function (w) { if (w.length > 3) VOC[w] = 1; }); return o; });
    return LIST;
  }
  function best(words, w, eq, pre, mid) { var s = 0; for (var i = 0; i < words.length; i++) { var v = words[i]; if (v === w) return eq; if (v.indexOf(w) === 0) s = Math.max(s, pre); else if (w.length > 3 && v.length > 3 && w.indexOf(v) === 0 && v.length * 2 > w.length) s = Math.max(s, mid);   /* 0.12: the entry's word must be more than half of the word that was typed: "seizures" finds "seizure" and "adulthood" finds "adult", but "overdose" does not find "over" */ else if (w.length > 4 && v.indexOf(w) > 0) s = Math.max(s, mid); } return s; }
  function heldIt(it) { return !!(D.heldName && D.heldName(it[1])) || !!it[4] && it[4].split('+').some(function (id) { return D.heldC(id); }); }   /* 0.10: a sheet inside a part is held when either is */
  /* 0.19: "will not wake up" was offered "Three steps up", and "took many tablets" was offered "How many of how many?". A part that shares only an everyday word, or only a number, is no longer offered as the nearest.
     The fourth item of each row counts the words that are not of that kind. A part that has every word typed is still shown, whatever the words are. */
  var WEAK = {};
  'up down out over off all many much more most some any extra new old one two three four five six seven eight nine ten first second third last next time times minute minutes hour hours day days week weeks month months year years take takes took taken taking give gives gave given get gets got make makes made go goes went gone come comes came will would wont can cant cannot could should have has had want wants wanted need needs tell tells told say says said ask asks asked other others something nothing anything everything today now then after before again still also very too about from into without that this these those there here why which where him them they their your you our we us was were be been being if or but so as by no yes just only really always never often sometimes thing things way ways lot bit little big small good bad'.split(' ').forEach(function (w) { WEAK[w] = 1; });
  function weak(w) { return !!WEAK[w] || /^\d+$/.test(w); }
  function look(ws) {
    return index().map(function (o) { var s = 0, got = 0, strong = 0; ws.forEach(function (w) { var k = Math.max(best(o.t, w, 10, 7, 4), best(o.x, w, 6, 4, 2)); if (k) { got++; if (!weak(w)) strong++; s += k + best(o.p, w, 2, 1, 0); } }); if (ws.length > 1 && norm(o.it[0]).indexOf(ws.join(' ')) >= 0) s += 6; return [s, got, o.it, strong]; }).filter(function (r) { return r[1] > 0 && !heldIt(r[2]); }).sort(function (a, b) { return b[1] - a[1] || b[0] - a[0]; });
  }
  function near(a, b) {   /* one slip of the finger apart: a letter changed, missing, added, or two that changed places */
    var d = a.length - b.length, i = 0, j; if (d > 1 || d < -1) return false;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    if (d === 0) { if (a.slice(i + 1) === b.slice(i + 1)) return true; return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); }
    j = d > 0 ? [a, b] : [b, a]; return j[0].slice(i + 1) === j[1].slice(i);
  }
  function mend(ws) {
    var done = false, out = ws.map(function (w) {
      if (w.length < 4 || notHere(w) || (SAYS.keep || []).indexOf(w) >= 0) return w; var k, c = [];   /* 0.15: the short name of a study is not a spelling mistake */
      for (k in VOC) { if (k.indexOf(w) === 0) return w; }
      for (k in VOC) if (near(w, k)) c.push(k);
      if (!c.length) return w; done = true; return c.sort(function (x, y) { return (y[0] === w[0]) - (x[0] === w[0]) || y.length - x.length; })[0];
    });
    return done ? out : null;
  }
  /* 0.9: what this site does not hold is said before anything near it is offered, and a word with two meanings leads with the one a resident more often wants.
     Set from two outside reviews of 0.8, in which "medication monitoring" led to a medication history and "exam" to the physical examination. */
  var SAYS = window.DWWC_SAYS || { first: {}, nothere: [] };
  function notHereRow(q) {
    var n = ' ' + norm(q) + ' ', out = null;
    SAYS.nothere.forEach(function (r) { if (out) return; r[0].forEach(function (w) { if (out) return; var star = w.slice(-1) === '*', x = star ? w.slice(0, -1) : w; if (n.indexOf(' ' + x + (star ? '' : ' ')) >= 0) out = r; }); });
    return out;
  }
  function notHere(q) { var r = notHereRow(q); return r ? r[1] : ''; }
  /* 0.12: two ways of typing one thing are looked up as one: "selfharm" as "self harm", "fit" as "seizure". Only the list of results is affected: what is typed is still what the danger words are looked for in. */
  function same(raw) {
    var M = SAYS.same || {}, n = ' ' + raw + ' ', k;
    for (k in M) if (k.indexOf(' ') > 0) n = n.split(' ' + k + ' ').join(' ' + M[k] + ' ');
    return n.trim().split(' ').map(function (w) { return M[w] || w; }).join(' ');
  }
  function openSearch(q0) {
    q0 = typeof q0 === 'string' ? q0 : '';
    D.modal('Search this edition', '<p class="nowline"><button type="button" class="small" data-opennow="now">A child in danger now? What to do</button></p><label for="csq" class="small muted">A symptom, a task or an abbreviation</label><input type="search" id="csq" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80"><div id="csnow"></div><div id="csnote" class="nothere38" role="note" hidden></div><p class="small muted" id="cscount" role="status"></p><ul class="factlist" id="csres"></ul><p class="small muted">What you type here is not kept and not sent. Never type a child\'s name.</p>', [{ label: 'Close' }]);
    var q = document.getElementById('csq'), res = document.getElementById('csres'), cnt = document.getElementById('cscount'), nowEl = document.getElementById('csnow'), noteEl = document.getElementById('csnote'), exact = false, lastK = null, lastN = null;
    function row(it) {
      var r = it[4] && REV[it[4].split('+')[0]], st = it[4] ? (r && r.by ? 'checked by a teacher' : 'not yet checked by a teacher') : '';
      return '<li><a href="' + E(it[1]) + '"><b>' + E(it[0]) + '</b></a>' + (it[5] ? '<span class="srp">' + E(it[5]) + '</span>' : '') + '<span class="small muted srk">' + E(it[2]) + (st ? ', ' + st : '') + '</span></li>';
    }
    function show() {
      var typed = norm(q.value), raw = same(typed), ks = dangersIn(q.value), k = ks[0] || '', kk = ks.join('+'), only = !!k && eventIn(q.value), h = '', all, ws, full, part, fixed = null;
      if (kk !== lastK) { var nl = document.querySelector('.modal .nowline'); if (nl) nl.hidden = !!k; nowEl.innerHTML = k ? panels(ks) + '<p class="nowafter"><b>On this site, for learning later</b></p>' : ''; lastK = kk; }
      var nhr = k ? null : notHereRow(q.value), nh = nhr ? nhr[1] : '', sk = /stuck|hint|clue/.test(raw) && document.querySelector('section[id]:not([hidden]) [data-sk="more"]');
      if (nh !== lastN) { noteEl.hidden = !nh; noteEl.innerHTML = nh ? '<p>' + E(nh) + '</p>' + (sk ? '<button type="button" class="small" data-tostuck>Go to the help on this page</button>' : '') : ''; lastN = nh; }
      if (!index()) { cnt.textContent = ''; res.innerHTML = '<li>The search list did not load. <a href="index.html#all">See everything on one page</a></li>'; return; }
      function after() { var seen20 = {}; return ks.reduce(function (acc, x) { return acc.concat(AFTER[x] || []); }, []).filter(function (a) { if (seen20[a]) return false; seen20[a] = 1; return true; }).map(function (a) { var o = index().filter(function (x) { return x.it[1] === a; })[0]; return o && !heldIt(o.it) ? row(o.it) : ''; }).join(''); }
      if (only) { cnt.textContent = 'What to do now is above. The search offers no exercise for these words.'; res.innerHTML = after(); return; }   /* 0.17 */
      if (!raw && /[^\u0000-\u024F\u2000-\u206F]/.test(q.value) && !k) {   /* 0.20: a line in Devanagari, Kannada or any other script left nothing to look for, and the list of places to begin was shown as if nothing had been typed */
        cnt.textContent = 'This search reads words written in English letters only.'; res.innerHTML = '<li class="small muted" data-script20>Nothing could be read from what you typed, so nothing was looked for. If a real child may be in danger, use the button at the top of this box: it does not depend on these words.</li><li><a href="index.html#all">See everything on one page</a></li>'; return; }
      if (!raw) { cnt.textContent = 'Some places to begin'; res.innerHTML = ['reason.html#sim', 'refer.html#common', 'practice.html#before', 'refer.html#flags', 'train.html#paths', 'super.html#cardst'].map(function (a) { return LIST.filter(function (o) { return o.it[1] === a; })[0]; }).filter(Boolean).map(function (o) { return row(o.it); }).join(''); return; }
      if (nhr && nhr[2]) {   /* 0.12: no part that merely shares a word is offered beside it */
        var ls = nhr[2].filter(function (l) { var o = index().filter(function (x) { return x.it[1] === l[1]; })[0]; return !o || !heldIt(o.it); });   /* a part that this copy holds back is not offered */
        cnt.textContent = ls.length ? 'What this site does have:' : 'Nothing on this site matches those words.';
        res.innerHTML = ls.map(function (l) { return '<li><a href="' + E(l[1]) + '"><b>' + E(l[0]) + '</b></a>' + (l[2] ? '<span class="small muted srk">' + E(l[2]) + '</span>' : '') + '</li>'; }).join('') + (ls.some(function (l) { return l[1] === 'about.html#later'; }) ? '' : '<li><a href="about.html#later">What is not here yet</a></li>');
        return;
      }
      all = raw.split(' '); ws = all.filter(function (w) { return !STOP[w]; }); if (!ws.length) ws = all;
      var L = look(ws), lead = ws.length === 1 && SAYS.first[ws[0]], ph = (SAYS.phrase || {})[ws.join(' ')] || (SAYS.phrase || {})[raw] || (SAYS.phrase || {})[typed];
      if (lead) L = L.slice().sort(function (a, b) { var i = lead.indexOf(a[2][1]), j = lead.indexOf(b[2][1]); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); });   /* the sort keeps the order of the rest */
      full = L.filter(function (r) { return r[1] === ws.length; });
      /* 0.10: two words that together mean one thing lead with that thing, whatever else shares a word with them: "written exam" is not "where the law is written" */
      if (ph) { var top = []; ph.forEach(function (a) { index().forEach(function (o) { if (o.it[1] === a && !heldIt(o.it) && !top.some(function (r) { return r[2] === o.it; })) top.push([99, ws.length, o.it]); }); }); if (top.length) full = top.concat(full.filter(function (r) { return ph.indexOf(r[2][1]) < 0; })); }
      var kid = !k && ((SAYS.child || {})[ws.join(' ')] || (SAYS.child || {})[typed]);   /* 0.17: the name of an invented child opens that child, and not only the part the child is in */
      if (kid) { var ko = index().filter(function (x) { return x.it[1] === kid[2]; })[0]; if (ko && !heldIt(ko.it)) full = [[100, ws.length, [kid[0], kid[1], ko.it[2], '', ko.it[4], 'In: ' + ko.it[0]]]].concat(full.filter(function (r) { return r[2][1] !== kid[2]; })); }
      if (!exact && !k) { var m = mend(ws); if (m) { var L2 = look(m), f2 = L2.filter(function (r) { return r[1] === m.length; }); if (f2.length || (!full.length && !L.length)) {   /* 0.11: a word that is in no entry, and is one slip from a word that is, is mended even when a shorter word inside it found something */ fixed = m.join(' '); L = L2; full = f2; var ld = m.length === 1 && SAYS.first[m[0]]; if (ld) { L = L.slice().sort(function (a, b) { var i = ld.indexOf(a[2][1]), j = ld.indexOf(b[2][1]); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); full = L.filter(function (r) { return r[1] === m.length; }); } } } }   /* 0.11: a mended word leads where the right spelling leads */
      part = full.length || nh || (k && kk !== 'change') ? [] : L.filter(function (r) { return r[3] > 0; });   /* 0.19: see WEAK above */   /* 0.17: beside the panel for self-harm or for protection, nothing is offered that only shares a word. Beside a sudden change in a child (a fit, a fever, lost words) the nearest parts are still offered, because those are also things to learn about. No spelling is guessed beside any of the three */   /* 0.9: beside a note that the thing is not here, parts that only share a word are not offered: "monitoring" is not "history" */
      if (fixed) h += '<li class="fixd">Showing <b>' + E(fixed) + '</b>. <button type="button" class="small" data-exact>Search for "' + E(q.value.trim()) + '" instead</button></li>';
      if (full.length) { cnt.textContent = full.length > 12 ? 'The 12 nearest of ' + full.length : full.length + (full.length === 1 ? ' result' : ' results'); h += full.slice(0, 12).map(function (r) { return row(r[2]); }).join(''); }
      else if (part.length) { cnt.textContent = nh ? 'Nothing has all of those words. Near them, for learning:' : 'Nothing has all of those words. The nearest:'; h += part.slice(0, 6).map(function (r) { return row(r[2]); }).join(''); }
      else { cnt.textContent = k ? 'There is no exercise on this here yet. What to do now is above.' : nh ? 'Nothing on this site matches those words.' : 'No exact match. Try a symptom, a task or an abbreviation.'; h += k ? after() : '<li><button type="button" class="small" data-clr52>Clear the search</button></li><li><a href="index.html#all">See everything on one page</a></li><li><a href="practice.html#before">Before the child comes in</a></li><li><a href="reason.html#sim">Cases that branch</a></li><li><a href="super.html#cardst">Teach in five minutes</a></li><li><a href="about.html#later">What is not here yet</a></li><li class="small muted" data-nomatch20>Finding nothing here says nothing about a child. If a real child may be in danger, use the button at the top of this box: it does not depend on these words.</li>'; }
      res.innerHTML = h;
    }
    q.addEventListener('input', function () { exact = false; show(); });
    noteEl.addEventListener('click', function (e) { if (!e.target.closest('[data-tostuck]')) return; var b = document.querySelector('section[id]:not([hidden]) [data-sk="more"]'); D.closeModal(); if (b) setTimeout(function () { try { b.scrollIntoView({ block: 'center' }); b.focus(); } catch (x) {} }, 60); });
    function links() { return [].slice.call(res.querySelectorAll('a')); }
    res.addEventListener('click', function (e) { if (!e.target.closest('[data-clr52]')) return; q.value = ''; exact = false; show(); q.focus(); });
    q.addEventListener('keydown', function (e) { var a = links(); if (e.key === 'ArrowDown' && a[0]) { e.preventDefault(); a[0].focus(); } else if (e.key === 'Enter' && a[0] && norm(q.value) && !dangerIn(q.value) && !res.querySelector('[data-nomatch20]')) { e.preventDefault(); a[0].click(); } });
    res.addEventListener('keydown', function (e) { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; var a = links(), i = a.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); if (e.key === 'ArrowUp' && i === 0) q.focus(); else (a[i + (e.key === 'ArrowDown' ? 1 : -1)] || a[i]).focus(); });
    res.addEventListener('click', function (e) {
      if (e.target.closest('[data-exact]')) { exact = true; show(); q.focus(); return; }
      var a = e.target.closest('a'); if (!a) return; D.closeModal(); var h = a.getAttribute('href'), here = location.pathname.split('/').pop() || 'index.html'; if (h.split('#')[0] === here) { e.preventDefault(); location.hash = h.split('#')[1] || ''; }
    });
    q.value = q0; show(); q.focus();
  }
  D.openSearch = openSearch;
  /* 0.9: the A to Z on the home page can be narrowed. Nothing typed here is kept */
  (function () {
    var qz = document.getElementById('azq'), bx = document.getElementById('az'), n = document.getElementById('azn'); if (!qz || !bx) return;
    qz.addEventListener('input', function () {
      var w = norm(qz.value), shown = 0;
      [].forEach.call(bx.querySelectorAll('li[data-az]'), function (li) { var ok = !w || (' ' + norm(li.textContent)).indexOf(' ' + w) >= 0; li.hidden = !ok; if (ok) shown++; });
      [].forEach.call(bx.querySelectorAll('[data-azg]'), function (g) { g.hidden = !g.querySelector('li[data-az]:not([hidden])'); });
      n.textContent = w ? (shown ? shown + (shown === 1 ? ' part' : ' parts') : 'Nothing by that name. Try the search at the top of the page.') : '';
    });
  })();
  var top = $('.top .wrap');
  if (top) {
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'srch'; sb.setAttribute('aria-label', 'Search this edition');
    sb.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Search</span>';
    sb.addEventListener('click', function () { openSearch(); }); top.appendChild(sb);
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

  /* ---------- a link to the part that is open: the address only, never anything that was typed (0.17) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-copylink]'); if (!a) return; e.preventDefault();
    var u = location.href.split('?')[0]; if (u.indexOf('#') < 0) { var sec = a.closest('section[id]'); if (sec) u += '#' + sec.id; }
    D.copy(u);
  });

  /* ---------- reporting an error ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-report]'); if (!a) return; e.preventDefault();
    var where = (document.querySelector('h1') || {}).textContent + ' ' + location.hash, mail = (CFG.feedback || {}).email || '';
    var text = 'Department Without Walls, Child and Adolescent Psychiatry Edition, version ' + (CFG.version || '') + '\nWhere: ' + where + '\n\nPlease write nothing here about a real child, a real family or a real resident.\n\nWhat is wrong:\n\nWhat it should say:\n\nYour name and post, if you are willing to be named as a reviewer:\n';
    if (mail) D.modal('Report an error', '<p>Send this to <b>' + E(mail) + '</b>, with no name, no hospital number, no photograph and nothing else about a real child or family, even if you typed it into an exercise.</p><textarea readonly id="mText"></textarea>', [{ label: 'Copy the text', primary: true, fn: function () { D.copy(text); return true; } }, { label: 'Open in email', fn: function () { location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('DWW CAP Edition: an error') + '&body=' + encodeURIComponent(text); } }, { label: 'Close' }]);
    else D.showText('Report an error', text, 'Copy this and send it to the toolkit team.');
    var ta = document.getElementById('mText'); if (ta) ta.value = text;
  });

  /* ---------- the About page: what was read, and your data ---------- */
  var fb = document.getElementById('factsBox');
  if (fb) fb.innerHTML = (CFG.facts || []).map(function (f) { return '<li><b>' + E(f.t) + '</b><br><span>' + E(f.src) + '</span><br><span class="small muted">Read ' + E(f.d) + '. ' + E(f.how) + '</span></li>'; }).join('') || '<li>Nothing yet.</li>';
  function on(id, fn) { var b = document.getElementById(id); if (b) b.addEventListener('click', fn); }
  on('bkSave', function () { D.saveFile('Department Without Walls CAP backup.json', D.backupText(), 'application/json'); });
  var KEYN = { me: 'Where you are in training, and where you work', ui: 'Colours, and how answers open', last: 'The part you opened last', path: 'The path you chose, and the parts you ticked', plan: 'Your posting plan', ladder: 'My opportunities', casemix: 'My liaison work', twelve: 'Twelve advanced activities', audit: 'What your department cannot provide', journal: 'Your journal club sheet', grow: 'The age you reached with Ananya', posting: 'The week you reached with Mallika', again: 'The second encounter: which visit is next, and when', five: 'Five to go over: which cards, and when', hundred: 'The first hundred: your ticks', nums: 'Your telephone numbers for tonight' };
  on('bkSee', function () {
    var a = D.store.all(), ks = Object.keys(a);
    D.modal('What a backup would hold', ks.length ? '<ul>' + ks.map(function (k) { return '<li>' + E(KEYN[k] || k) + '</li>'; }).join('') + '</ul><p>This is all of it, exactly as it would be written to the file. Nothing you wrote in an exercise is in it.</p>' + (a.nums ? '<p data-nums20><b>Your duty telephone numbers are in it.</b> Anyone who opens the file can read them. Clear them on the first-day page before you save a copy for someone else.</p>' : '') + '<p hidden></p><textarea readonly id="mText" aria-label="The contents of the backup file"></textarea>' : '<p>Nothing. This edition has kept nothing on this device.</p>', [{ label: 'Close' }]);
    var t = document.getElementById('mText'); if (t) t.value = D.backupText();
  });
  on('bkLoad', function () { var f = document.getElementById('bkFile'); if (f) f.click(); });
  var bf = document.getElementById('bkFile');
  if (bf) bf.addEventListener('change', function () {
    var f = bf.files && bf.files[0]; if (!f) return;
    D.readFile(bf).then(function (t) {
      bf.value = '';
      /* 0.20: the file is looked at before anything is written. The shared routine took a file that named no edition, an empty one, one of another version and one holding a list. */
      var o = null, why = '', app20 = '';
      try { o = JSON.parse(t); } catch (e) { why = 'It is not a backup file: it could not be read.'; }
      try { app20 = JSON.parse(D.backupText()).app; } catch (e2) {}
      if (!why) {
        if (!o || typeof o !== 'object' || Array.isArray(o)) why = 'It is not a backup file.';
        else if (o.app !== app20) why = o.app ? 'It is a backup from something else (' + String(o.app).slice(0, 60) + '), and not from this edition.' : 'It does not say which edition it came from, so it is not used.';
        else if (o.version !== 1) why = 'It was made by a form of the backup that this edition does not read.';
        else if (!o.data || typeof o.data !== 'object' || Array.isArray(o.data)) why = 'What it holds is not in the form that this edition keeps.';
        else if (!Object.keys(o.data).length) why = 'It is empty: there is nothing in it to restore.';
      }
      if (why) { D.modal('That file could not be used', '<p data-refused20>' + E(why) + ' Nothing on this device was changed.</p>', [{ label: 'Close' }]); return; }
      var ks = Object.keys(o.data), have = D.store.all(), over = ks.filter(function (k) { return have[k] != null; });
      D.confirmBox('Restore from this file?', 'The file holds: ' + ks.map(function (k) { return KEYN[k] || k; }).join('; ') + '. ' + (over.length ? 'It will replace what this device now holds for: ' + over.map(function (k) { return KEYN[k] || k; }).join('; ') + '.' : 'Nothing now on this device will be replaced.') + ' Anything the file does not hold is left as it is.', 'Restore').then(function (y) {
        if (!y) return;
        try { D.restoreText(t); D.toast('Restored'); setTimeout(function () { location.reload(); }, 600); } catch (e) { D.modal('That file could not be used', '<p>' + E(e.message || 'It is not a backup from this edition.') + '</p>', [{ label: 'Close' }]); }
      });
    });
  });
  on('bkClear', function () {
    D.confirmBox('Clear my training work?', 'This removes everything this edition has kept on this device, except My notebook, which is cleared from the notebook itself. It cannot be undone.', 'Clear it').then(function (y) {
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
window.DWW_UP = 1;   /* 0.21: the page says that its scripts arrived */
