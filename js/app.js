/* The Luke Study — browser app */
(function () {
  'use strict';

  var LS = window.LS;
  var C = LS.core;
  var SESSIONS = LS.SESSIONS;
  var QUIZ = LS.QUIZ;
  var byN = {};
  SESSIONS.forEach(function (s) { byN[s.n] = s; });

  var KEYS = {
    notes: 'lukeStudy.notes.v1',
    prefs: 'lukeStudy.prefs.v1',
    last: 'lukeStudy.last.v1',
    quiz: 'lukeStudy.quiz.v1'
  };

  var els = {
    app: document.getElementById('app'),
    rail: document.getElementById('rail'),
    main: document.getElementById('main'),
    notes: document.getElementById('notes-panel'),
    toast: document.getElementById('toast')
  };

  // ---------------------------------------------------------------- utilities

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Study text: escape, then turn [[ref]] into internal links and *x* into emphasis.
  function rich(text) {
    return esc(text)
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, ref, label) {
        var r = C.parseRef(ref.replace(/&#39;/g, "'"));
        if (!r) return label || ref;
        return '<a class="ref-link" href="#/luke/' + C.plainRange(r) + '">' + (label || C.formatRange(r)) + '</a>';
      })
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }

  var EXT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 3h4v4M13 3L7.5 8.5M11 9.5V13H3V5h3.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var COPY = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M3 10.5V3.8C3 3.3 3.3 3 3.8 3h6.7" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';

  var store = {
    ok: (function () {
      try { localStorage.setItem('lukeStudy.probe', '1'); localStorage.removeItem('lukeStudy.probe'); return true; }
      catch (e) { return false; }
    })(),
    get: function (k, fallback) {
      try { var v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); return true; }
      catch (e) { return false; }
    }
  };

  function baseUrl() {
    var cfg = (LS.CONFIG && LS.CONFIG.siteUrl) || '';
    if (cfg) return cfg;
    return location.href.split('#')[0].split('?')[0];
  }

  // ?today=YYYY-MM-DD lets you preview another day of the plan (handy for testing).
  function todayStr() {
    var q = new URLSearchParams(location.search).get('today');
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return C.torontoDate();
  }

  var toastTimer;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('show'); }, 2200);
  }

  function copyText(text, btn, okMsg) {
    LS.lastCopied = text; // exposed for testing / inspection
    function done(ok) {
      if (ok) {
        toast(okMsg || 'Copied');
        if (btn) {
          var old = btn.innerHTML;
          btn.classList.add('copied');
          btn.innerHTML = 'Copied ✓';
          setTimeout(function () { btn.classList.remove('copied'); btn.innerHTML = old; }, 1800);
        }
      } else {
        toast('Copy was blocked by the browser. Select the text and press Ctrl+C.');
      }
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  // ---------------------------------------------------------------- preferences

  var prefs = store.get(KEYS.prefs, {});
  if (typeof prefs.rail !== 'boolean') prefs.rail = window.innerWidth > 820;
  if (typeof prefs.notes !== 'boolean') prefs.notes = window.innerWidth > 1180;
  var SIZES = [0.875, 1, 1.125, 1.25, 1.375, 1.5];

  function savePrefs() { store.set(KEYS.prefs, prefs); }

  function applyPrefs() {
    var theme = document.documentElement.getAttribute('data-theme') || 'light';
    if (prefs.theme) theme = prefs.theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-label').textContent = theme === 'dark' ? 'Light' : 'Dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1c1915' : '#f5efe3');
    document.documentElement.style.setProperty('--text-scale', prefs.textSize || 1);
    els.app.classList.toggle('no-rail', !prefs.rail);
    els.app.classList.toggle('no-notes', !prefs.notes);
    document.getElementById('toggle-rail').setAttribute('aria-expanded', String(prefs.rail));
    document.getElementById('toggle-notes').setAttribute('aria-expanded', String(prefs.notes));
  }

  document.getElementById('toggle-theme').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    prefs.theme = cur === 'dark' ? 'light' : 'dark';
    savePrefs(); applyPrefs();
  });
  function stepSize(d) {
    var cur = prefs.textSize || 1;
    var i = SIZES.indexOf(cur); if (i < 0) i = 1;
    i = Math.max(0, Math.min(SIZES.length - 1, i + d));
    prefs.textSize = SIZES[i];
    savePrefs(); applyPrefs();
    toast('Text size ' + Math.round(SIZES[i] * 100) + '%');
  }
  document.getElementById('text-smaller').addEventListener('click', function () { stepSize(-1); });
  document.getElementById('text-larger').addEventListener('click', function () { stepSize(1); });
  document.getElementById('toggle-rail').addEventListener('click', function () {
    prefs.rail = !prefs.rail; savePrefs(); applyPrefs();
  });
  document.getElementById('toggle-notes').addEventListener('click', function () {
    prefs.notes = !prefs.notes; savePrefs(); applyPrefs();
  });
  function openNotesPanel() {
    if (!prefs.notes) { prefs.notes = true; savePrefs(); applyPrefs(); }
  }

  // ---------------------------------------------------------------- notes store

  var notes = store.get(KEYS.notes, []);
  if (!Array.isArray(notes)) notes = [];

  function persistNotes() { return store.set(KEYS.notes, notes); }
  function findNote(id) { for (var i = 0; i < notes.length; i++) if (notes[i].id === id) return notes[i]; return null; }
  function newId() { return 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function createNote(sessionN, ref) {
    var now = Date.now();
    var n = { id: newId(), sessionN: sessionN, ref: ref || null, body: '', created: now, updated: now };
    notes.push(n);
    persistNotes();
    return n;
  }
  function pruneEmptyNotes(exceptId) {
    var before = notes.length;
    notes = notes.filter(function (n) { return n.id === exceptId || String(n.body || '').trim() !== ''; });
    if (notes.length !== before) persistNotes();
  }
  function timeLabel(ms) {
    return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  function dateTimeLabel(ms) {
    var d = new Date(ms);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + timeLabel(ms);
  }

  function noteCardHtml(n, opts) {
    opts = opts || {};
    var s = byN[n.sessionN];
    var refVal = n.ref ? C.formatRef(C.parseRef(n.ref)) : '';
    return '' +
      '<div class="note-card' + (opts.isNew ? ' is-new' : '') + '" data-note="' + esc(n.id) + '">' +
        '<div class="note-ref-row">' +
          '<label for="ref-' + esc(n.id) + '">On</label>' +
          '<input class="note-ref" id="ref-' + esc(n.id) + '" value="' + esc(refVal) + '" placeholder="Whole session (or type e.g. 10:29)" autocomplete="off" spellcheck="false" aria-label="Verse reference for this note">' +
        '</div>' +
        '<div class="ref-error" hidden></div>' +
        '<textarea class="note-body" aria-label="Note text" placeholder="Write a private note…">' + esc(n.body) + '</textarea>' +
        '<div class="note-foot">' +
          '<span class="save-status saved" aria-live="polite">' + (n.body ? 'Saved · ' + dateTimeLabel(n.updated) : 'Saves as you type') + '</span>' +
          (opts.showOpen && s ? '<a class="btn small ghost" href="#/' + (n.ref ? 'luke/' + C.plainRange(C.parseRef(n.ref)) : 'session/' + s.n) + '">Open</a>' : '') +
          '<button class="btn small ghost" type="button" data-act="share-note" title="Copy this one note to paste into Discord">' + COPY + 'Copy note</button>' +
          '<button class="btn small ghost danger" type="button" data-act="delete-note">Delete</button>' +
        '</div>' +
      '</div>';
  }

  // Pending autosaves: id -> {timer, value, status}
  var pending = {};
  function writeNote(id) {
    var p = pending[id];
    if (!p) return;
    clearTimeout(p.timer);
    delete pending[id];
    var n = findNote(id);
    if (!n) return;
    n.body = p.value;
    n.updated = Date.now();
    var ok = persistNotes();
    if (p.status && p.status.isConnected) {
      p.status.className = 'save-status ' + (ok ? 'saved' : 'error');
      p.status.textContent = ok ? 'Saved · ' + timeLabel(n.updated) : 'Not saved — this browser is blocking storage';
    }
  }
  function flushSaves() { Object.keys(pending).forEach(writeNote); }
  window.addEventListener('pagehide', flushSaves);
  window.addEventListener('beforeunload', flushSaves);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushSaves(); });

  function wireNoteEditors(container, onMoved) {
    container.addEventListener('input', function (e) {
      var card = e.target.closest('.note-card');
      if (!card || !e.target.classList.contains('note-body')) return;
      var id = card.getAttribute('data-note');
      var status = card.querySelector('.save-status');
      status.className = 'save-status saving';
      status.textContent = 'Saving…';
      if (pending[id]) clearTimeout(pending[id].timer);
      pending[id] = { value: e.target.value, status: status, timer: setTimeout(function () { writeNote(id); }, 400) };
    });

    function commitRef(input) {
      var card = input.closest('.note-card');
      var id = card.getAttribute('data-note');
      var n = findNote(id);
      if (!n) return;
      var err = card.querySelector('.ref-error');
      var raw = input.value.trim();
      if (!raw) {
        n.ref = null;
        input.classList.remove('invalid'); err.hidden = true;
      } else {
        var r = C.parseRef(raw);
        if (!r) {
          input.classList.add('invalid');
          err.hidden = false;
          err.textContent = 'Use a Luke reference like 10:29 or 10:25–37.';
          return;
        }
        input.classList.remove('invalid'); err.hidden = true;
        input.value = C.formatRef(r);
        n.ref = C.formatRef(r);
        var s = C.sessionForVerse(SESSIONS, r.start[0], r.start[1]);
        if (s && s.n !== n.sessionN) {
          n.sessionN = s.n;
          if (onMoved) onMoved(n, s);
        }
      }
      n.updated = Date.now();
      var ok = persistNotes();
      var status = card.querySelector('.save-status');
      status.className = 'save-status ' + (ok ? 'saved' : 'error');
      status.textContent = ok ? 'Saved · ' + timeLabel(n.updated) : 'Not saved';
    }
    container.addEventListener('change', function (e) {
      if (e.target.classList.contains('note-ref')) commitRef(e.target);
    });
    container.addEventListener('keydown', function (e) {
      if (e.target.classList.contains('note-ref') && e.key === 'Enter') { e.preventDefault(); e.target.blur(); }
    });

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var card = btn.closest('.note-card');
      if (!card) return;
      var id = card.getAttribute('data-note');
      var n = findNote(id);
      if (!n) return;
      if (btn.getAttribute('data-act') === 'share-note') {
        var body = card.querySelector('.note-body').value;
        if (!body.trim()) { toast('This note is empty.'); return; }
        n.body = body;
        copyText(C.noteShareText(n, byN[n.sessionN], baseUrl()), btn, 'Note copied — paste it into Discord');
      }
      if (btn.getAttribute('data-act') === 'delete-note') {
        if (n.body.trim() && !window.confirm('Delete this note? This cannot be undone.')) return;
        notes = notes.filter(function (x) { return x.id !== id; });
        persistNotes();
        card.remove();
        toast('Note deleted');
        if (container === els.notes) renderNotesPanel();
      }
    });
  }

  // ---------------------------------------------------------------- notes panel

  var currentSessionN = null;
  // Where this browser was reading at the end of its previous visit ("pick up where you left off").
  var previousVisit = store.get(KEYS.last, null);
  var panelContext = { session: null, focus: null };
  var freshNoteId = null;

  function renderNotesPanel() {
    var s = panelContext.session;
    var html = '';
    if (route && route.name === 'notes') {
      html = '<h2>My notes</h2>' + privacyHtml() +
        '<p class="empty">You’re looking at all of your notes in the main column.</p>';
      els.notes.innerHTML = html;
      return;
    }
    if (!s) {
      var count = notes.filter(function (n) { return n.body.trim(); }).length;
      html = '<h2>Notes</h2>' + privacyHtml() +
        '<p class="empty">Notes attach to a session or a verse. Open a session to write one.</p>' +
        '<a class="btn small" href="#/notes">All my notes (' + count + ')</a>';
      els.notes.innerHTML = html;
      return;
    }
    var mine = C.sortNotes(notes.filter(function (n) { return n.sessionN === s.n; }), SESSIONS);
    var focusLabel = panelContext.focus ? C.formatRef(panelContext.focus) : null;
    html = '<h2>Notes · Session ' + s.n + '</h2>' +
      '<div class="small-print">' + esc(C.formatRef(C.sessionRange(s))) + '</div>' +
      privacyHtml() +
      '<div class="actions" style="margin-top:0">' +
        (focusLabel ? '<button class="btn small primary" type="button" data-new-note="' + esc(focusLabel) + '">+ Note on ' + esc(focusLabel.replace('Luke ', '')) + '</button>' : '') +
        '<button class="btn small' + (focusLabel ? '' : ' primary') + '" type="button" data-new-note="">+ Session note</button>' +
        '<a class="btn small ghost" href="#/notes">All notes</a>' +
      '</div>' +
      '<div class="note-list">' +
        (mine.length ? mine.map(function (n) { return noteCardHtml(n, { isNew: n.id === freshNoteId }); }).join('') :
          '<p class="empty">No notes on this session yet. Use “+ Session note”, or the Note button beside any scene.</p>') +
      '</div>';
    els.notes.innerHTML = html;
  }

  function privacyHtml() {
    if (!store.ok) {
      return '<p class="privacy" style="border-color:var(--bad);color:var(--bad)">This browser is blocking local storage, so notes cannot be saved here. Try a normal (not private) window.</p>';
    }
    return '<p class="privacy"><strong>Private.</strong> Your notes are saved in this browser on this device only. Nobody else can see them, and they won’t follow you to another computer. Use Export in <a href="#/notes">My notes</a> to keep a copy.</p>';
  }

  els.notes.addEventListener('click', function (e) {
    var b = e.target.closest('[data-new-note]');
    if (!b || !panelContext.session) return;
    startNote(panelContext.session.n, b.getAttribute('data-new-note') || null);
  });
  wireNoteEditors(els.notes, function (n, s) {
    toast('Moved to Session ' + s.n + ' (' + C.formatRef(C.sessionRange(s)) + ')');
    renderNotesPanel();
  });

  function startNote(sessionN, ref) {
    openNotesPanel();
    pruneEmptyNotes();
    var n = createNote(sessionN, ref);
    freshNoteId = n.id;
    renderNotesPanel();
    var card = els.notes.querySelector('[data-note="' + n.id + '"]');
    if (card) {
      card.scrollIntoView({ block: 'nearest' });
      card.querySelector('.note-body').focus();
    }
  }

  // Keep notes in sync if another tab changes them
  window.addEventListener('storage', function (e) {
    if (e.key !== KEYS.notes) return;
    notes = store.get(KEYS.notes, []);
    var active = document.activeElement;
    if (!(active && active.closest && active.closest('.note-card'))) {
      renderNotesPanel();
      if (route && route.name === 'notes') render();
    }
  });

  // ---------------------------------------------------------------- rail

  function renderRail() {
    var today = todayStr();
    var last = previousVisit;
    var curHash = location.hash || '#/';
    var status = C.planStatus(SESSIONS, today);
    var html = '<h2>Study</h2><ul class="rail-links">' +
      link('#/', 'Today’s reading', curHash === '#/' || curHash === '#') +
      (last && byN[last.n] && last.n !== currentSessionN ? '<li><a class="continue" href="#/session/' + last.n + '">Continue · Session ' + last.n + '</a></li>' : '') +
      link('#/notes', 'My notes') +
      link('#/quiz', 'Final quiz') +
      link('#/plan', 'Reading plan') +
      link('#/about', 'About & sources') +
      '</ul>';
    html += '<h2>Sessions · Dec 4–25</h2><ul class="rail-links sess-list">';
    SESSIONS.forEach(function (s) {
      var isToday = status.status === 'during' && s.date === today;
      var current = curHash === '#/session/' + s.n || (currentSessionN === s.n && /^#\/luke\//.test(curHash));
      html += '<li><a href="#/session/' + s.n + '"' + (current ? ' aria-current="page"' : '') + (isToday ? ' class="is-today"' : '') + '>' +
        '<span class="sess-date">' + C.formatDate(s.date, { short: true }) + (isToday ? '<span class="today-dot" title="Today"></span>' : '') + '</span>' +
        '<span class="sess-ref">' + esc(C.formatRange(C.sessionRange(s))) + '</span>' +
        '<span class="sess-title">' + esc(s.title) + '</span></a></li>';
    });
    html += '</ul><h2>Jump to a chapter</h2><div class="chapter-grid">';
    for (var c = 1; c <= 24; c++) html += '<a href="#/luke/' + c + '" title="Luke ' + c + '">' + c + '</a>';
    html += '</div>';
    els.rail.innerHTML = html;

    function link(href, label, active) {
      var cur = active != null ? active : curHash === href;
      return '<li><a href="' + href + '"' + (cur ? ' aria-current="page"' : '') + '>' + label + '</a></li>';
    }
  }

  els.rail.addEventListener('click', function (e) {
    if (e.target.closest('a') && window.innerWidth <= 820) { prefs.rail = false; savePrefs(); applyPrefs(); }
  });

  // ---------------------------------------------------------------- session view

  function sceneIdFor(sc) { var r = C.parseRef(sc.ref); return 'scene-' + r.start[0] + '-' + r.start[1]; }

  function sessionView(s, opts) {
    opts = opts || {};
    var range = C.sessionRange(s);
    var refLabel = C.formatRef(range);
    var today = todayStr();
    var focus = opts.focus || null;
    var focusScene = null;
    if (focus) {
      s.scenes.forEach(function (sc) {
        var r = C.parseRef(sc.ref);
        if (!focusScene && C.contains(r, { start: focus.start, end: focus.start })) focusScene = sc;
      });
    }
    var isToday = s.date === today;
    var html = '<article class="page session" data-session="' + s.n + '">';

    if (opts.strip) html += '<div class="status-strip">' + opts.strip + '</div>';

    html += '<div class="kicker"><span>Session ' + s.n + ' of 22</span><span>' + C.formatDate(s.date, { year: true }) + '</span>' +
      (isToday ? '<span class="badge">Today</span>' : '') + '</div>' +
      '<h1>' + esc(s.title) + '</h1>' +
      '<p class="passage">' + esc(refLabel) + '</p>' +
      '<p class="intro">' + rich(s.intro) + '</p>' +
      '<div class="actions">' +
        '<a class="btn primary big" href="' + esc(C.bibleGatewayUrl(range)) + '" target="_blank" rel="noopener" data-read>' +
          'Read ' + esc(refLabel) + ' in the NRSVue ' + EXT + '</a>' +
      '</div>' +
      '<p class="small-print">Opens the New Revised Standard Version Updated Edition on Bible Gateway in a new tab. Keep this tab open for the guide and your notes.</p>';

    if (focus) {
      html += '<div class="focus-banner" id="focus-banner"><strong>' + esc(C.formatRef(focus)) + '</strong>' +
        (focusScene ? ' · in “' + esc(focusScene.title) + '”' : '') +
        '<div class="actions">' +
          '<a class="btn small primary" href="' + esc(C.bibleGatewayUrl(focus)) + '" target="_blank" rel="noopener">Read ' + esc(C.formatRange(focus)) + ' in the NRSVue ' + EXT + '</a>' +
          (focusScene ? '<a class="btn small" href="' + esc(C.bibleGatewayUrl(C.parseRef(focusScene.ref))) + '" target="_blank" rel="noopener">Whole scene (' + esc(C.formatRange(C.parseRef(focusScene.ref))) + ') ' + EXT + '</a>' : '') +
          '<button class="btn small" type="button" data-note-ref="' + esc(C.formatRef(focus)) + '">+ Note on this</button>' +
          '<button class="btn small" type="button" data-copy-link="' + esc(C.passageLink(baseUrl(), focus)) + '">' + COPY + 'Copy link</button>' +
        '</div></div>';
    }

    html += '<section class="question-card" aria-labelledby="oq-' + s.n + '">' +
      '<div class="label" id="oq-' + s.n + '">Opening question for Discord</div>' +
      '<p class="q">' + rich(s.question) + '</p>' +
      '<div class="actions" style="margin:0">' +
        '<button class="btn primary" type="button" data-copy-discord>' + COPY + 'Copy for Discord</button>' +
        '<button class="btn" type="button" data-copy-link="' + esc(C.sessionLink(baseUrl(), s)) + '">' + COPY + 'Copy link</button>' +
        '<form class="verse-jump" data-verse-jump><label for="vj-' + s.n + '">Look at verse</label>' +
          '<input id="vj-' + s.n + '" name="v" placeholder="e.g. ' + s.start[0] + ':' + (s.start[1] + 2) + '" autocomplete="off"><button class="btn small" type="submit">Go</button></form>' +
      '</div>' +
    '</section>';

    html += '<h2>Where we are</h2>' + paragraphs(s.orientation);

    html += '<h2>The scenes</h2><ol class="scenes">';
    s.scenes.forEach(function (sc) {
      var r = C.parseRef(sc.ref);
      html += '<li class="scene' + (sc === focusScene ? ' is-focus' : '') + '" id="' + sceneIdFor(sc) + '">' +
        '<div class="scene-head">' +
          '<a class="scene-ref" href="' + esc(C.bibleGatewayUrl(r)) + '" target="_blank" rel="noopener" title="Read ' + esc(C.formatRef(r)) + ' in the NRSVue (new tab)">' + esc(C.formatRange(r)) + '</a>' +
          '<span class="scene-title">' + esc(sc.title) + '</span>' +
          '<span class="scene-tools">' +
            '<button class="btn small ghost" type="button" data-note-ref="' + esc(C.formatRef(r)) + '">+ Note</button>' +
            '<button class="btn small ghost" type="button" data-copy-link="' + esc(C.passageLink(baseUrl(), r)) + '">Link</button>' +
          '</span>' +
        '</div>' +
        '<p>' + rich(sc.text) + '</p>' +
      '</li>';
    });
    html += '</ol>';

    var d = s.deeper;
    html += '<details class="deeper"' + (opts.openDeeper ? ' open' : '') + '><summary>Go deeper <span class="hint">two more questions and a study note</span></summary><div class="deeper-body">' +
      '<ol class="deeper-q">' + d.questions.map(function (q, i) { return '<li data-n="' + (i + 2) + '">' + rich(q) + '</li>'; }).join('') + '</ol>';
    if (d.note) {
      html += '<div class="study-note"><h3>' + esc(d.note.title) + '</h3>';
      d.note.parts.forEach(function (p) {
        html += '<p><span class="kind ' + (p.kind === 'history' ? 'history' : 'interp') + '">' +
          (p.kind === 'history' ? 'Historical background' : 'Interpretation') + '</span>' + rich(p.text) + '</p>';
        if (p.sources && p.sources.length) {
          html += '<ul class="sources">' + p.sources.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>';
        }
      });
      html += '</div>';
    }
    html += '</div></details>';

    html += '<h2>Connections within Luke</h2><ul class="connections">' +
      s.connections.map(function (c) {
        var r = C.parseRef(c.ref);
        return '<li><a class="ref-link" href="#/luke/' + C.plainRange(r) + '">' + esc(C.formatRef(r)) + '</a> — ' + rich(c.text) + '</li>';
      }).join('') + '</ul>';

    var prev = byN[s.n - 1], next = byN[s.n + 1];
    html += '<nav class="pager" aria-label="Sessions">' +
      (prev ? '<a href="#/session/' + prev.n + '"><span>← Session ' + prev.n + '</span>' + esc(prev.title) + '</a>' : '') +
      (next ? '<a class="next" href="#/session/' + next.n + '"><span>Session ' + next.n + ' →</span>' + esc(next.title) + '</a>' :
        '<a class="next" href="#/quiz"><span>Finished Luke →</span>Take the final quiz</a>') +
      '</nav></article>';

    els.main.innerHTML = html;
    currentSessionN = s.n;
    panelContext = { session: s, focus: focus };
    store.set(KEYS.last, { n: s.n, at: Date.now() });
    document.title = 'Session ' + s.n + ': ' + s.title + ' (' + refLabel + ') · The Luke Study';

    var focusEl = focusScene ? document.getElementById(sceneIdFor(focusScene)) : null;
    return focusEl ? document.getElementById('focus-banner') : null;
  }

  function paragraphs(text) {
    return String(text).split(/\n\s*\n/).map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('');
  }

  // Delegated actions in the main column
  els.main.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-copy-discord]'))) {
      var s = byN[currentSessionN];
      copyText(C.discordText(s, baseUrl()), t, 'Copied — paste it into Discord');
    } else if ((t = e.target.closest('[data-copy-link]'))) {
      copyText(t.getAttribute('data-copy-link'), t, 'Link copied');
    } else if ((t = e.target.closest('[data-note-ref]'))) {
      startNote(currentSessionN, t.getAttribute('data-note-ref'));
    }
  });
  els.main.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-verse-jump]');
    if (!f) return;
    e.preventDefault();
    var s = byN[currentSessionN];
    var r = resolveVerse(f.v.value, s);
    if (!r) { toast('Type a verse in this passage, like ' + s.start[0] + ':' + s.start[1] + ' or just a verse number.'); return; }
    location.hash = '#/luke/' + C.plainRange(r);
  });

  // "12" -> the first chapter of the session that has a verse 12 inside the session; "10:12" -> as typed
  function resolveVerse(input, s) {
    var v = String(input || '').trim();
    if (!v) return null;
    if (/[:.]/.test(v)) return C.parseRef(v);
    var m = v.match(/^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/);
    if (!m) return null;
    for (var c = s.start[0]; c <= s.end[0]; c++) {
      var r = C.parseRef(c + ':' + m[1] + (m[2] ? '-' + m[2] : ''));
      if (r && C.contains(C.sessionRange(s), { start: r.start, end: r.start })) return r;
    }
    return null;
  }

  // ---------------------------------------------------------------- other views

  function todayView() {
    var today = todayStr();
    var st = C.planStatus(SESSIONS, today);
    var last = previousVisit;
    var cont = last && byN[last.n] && last.n !== st.session.n
      ? '<a href="#/session/' + last.n + '">Pick up where you left off: Session ' + last.n + ' (' + esc(C.formatRange(C.sessionRange(byN[last.n]))) + ')</a>' : '';
    if (st.status === 'after') {
      var html = '<div class="page"><div class="kicker"><span>' + C.formatDate(today, { year: true }) + '</span></div>' +
        '<h1>A complete study guide to Luke</h1>' +
        '<p class="intro">The reading plan ran from December 4 to Christmas Day, 2026. Every session, note, and the final quiz are still here.</p>' +
        '<div class="actions">' +
          (last && byN[last.n] ? '<a class="btn primary big" href="#/session/' + last.n + '">Continue with Session ' + last.n + '</a>' : '') +
          '<a class="btn big' + (last ? '' : ' primary') + '" href="#/session/1">Start at Luke 1</a>' +
          '<a class="btn big" href="#/quiz">Final quiz</a></div>' +
        planTable(null) + '</div>';
      els.main.innerHTML = html;
      currentSessionN = null; panelContext = { session: null };
      document.title = 'The Luke Study';
      return;
    }
    var strip;
    if (st.status === 'before') {
      strip = '<span>The study begins <strong>' + C.formatDate(SESSIONS[0].date) + '</strong>. Here’s the first reading.</span>' + (cont ? '<span>' + cont + '</span>' : '');
    } else {
      strip = '<span><strong>Today</strong> · ' + C.formatDate(today) + '</span>' + (cont ? '<span>' + cont + '</span>' : '');
    }
    return sessionView(st.session, { strip: strip });
  }

  function planTable(today) {
    var html = '<table class="plan-table"><thead><tr><th>Date</th><th>#</th><th>Passage</th><th>Session</th><th class="num">Verses</th></tr></thead><tbody>';
    SESSIONS.forEach(function (s) {
      html += '<tr' + (today && s.date === today ? ' class="is-today"' : '') + '>' +
        '<td>' + C.formatDate(s.date) + '</td><td>' + s.n + '</td>' +
        '<td><a href="#/session/' + s.n + '">' + esc(C.formatRef(C.sessionRange(s))) + '</a></td>' +
        '<td>' + esc(s.title) + '</td><td class="num">' + C.verseCount(s) + '</td></tr>';
    });
    return html + '</tbody></table>';
  }

  function planView() {
    var cov = C.checkCoverage(SESSIONS);
    var sceneErrs = [];
    SESSIONS.forEach(function (s) { sceneErrs = sceneErrs.concat(C.checkScenes(s)); });
    var ok = cov.ok && !sceneErrs.length;
    els.main.innerHTML = '<div class="page wide"><div class="kicker"><span>December 4–25, 2026 · America/Toronto</span></div>' +
      '<h1>Reading plan</h1>' +
      '<p class="intro">The whole Gospel of Luke in 22 daily sessions, divided at natural scene breaks. Every session stays open at all times—read ahead, catch up, or come back after Christmas.</p>' +
      '<div class="check ' + (ok ? 'ok' : 'fail') + '">' +
        (ok ? '✓ Checked when this page loaded: the 22 sessions cover Luke 1:1 through 24:53, all ' + cov.verses.toLocaleString() + ' verse numbers, in order, with no gaps and no overlaps. Each session’s scene list also covers its passage exactly.'
            : 'Coverage problem: ' + esc(cov.errors.concat(sceneErrs).join('; '))) +
      '</div>' + planTable(todayStr()) +
      '<p class="small-print" style="margin-top:1rem">Verse counts use standard English versification. The NRSVue prints Luke 17:36 and 23:17 only in footnotes, because the oldest manuscripts lack them; the plan still includes those numbers.</p></div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'Reading plan · The Luke Study';
  }

  var notesSearch = '';
  function notesView() {
    pruneEmptyNotes();
    els.main.innerHTML = '<div class="page notes-page"><h1>My notes</h1>' + privacyHtml() +
      '<div class="actions"><button class="btn" type="button" id="export-md">Export as Markdown (.md)</button>' +
      '<button class="btn" type="button" id="copy-md">' + COPY + 'Copy all as Markdown</button></div>' +
      '<input class="search" type="search" id="notes-search" placeholder="Search your notes, references, and session titles" value="' + esc(notesSearch) + '" aria-label="Search notes">' +
      '<div id="notes-results"></div></div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'My notes · The Luke Study';
    var input = document.getElementById('notes-search');
    input.addEventListener('input', function () { notesSearch = input.value; renderNotesResults(); });
    document.getElementById('export-md').addEventListener('click', exportMarkdown);
    document.getElementById('copy-md').addEventListener('click', function (e) {
      if (!notes.length) { toast('No notes yet'); return; }
      copyText(C.notesToMarkdown(notes, SESSIONS, baseUrl()), e.currentTarget, 'All notes copied as Markdown');
    });
    renderNotesResults();
  }

  function renderNotesResults() {
    var box = document.getElementById('notes-results');
    if (!box) return;
    var q = notesSearch.trim().toLowerCase();
    var list = C.sortNotes(notes, SESSIONS).filter(function (n) {
      if (!q) return true;
      var s = byN[n.sessionN];
      var hay = [n.body, n.ref || '', s ? s.title : '', s ? C.formatRef(C.sessionRange(s)) : '', 'session ' + n.sessionN].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
    if (!notes.length) {
      box.innerHTML = '<p class="empty">No notes yet. Open a session and choose “+ Session note” or the Note button beside a scene.</p>';
      return;
    }
    if (!list.length) { box.innerHTML = '<p class="empty">No notes match “' + esc(notesSearch) + '”.</p>'; return; }
    var html = '<p class="small-print">' + list.length + ' of ' + notes.length + ' notes</p>', cur = null;
    list.forEach(function (n) {
      var s = byN[n.sessionN];
      if (cur !== n.sessionN) {
        cur = n.sessionN;
        html += '<div class="group-head">Session ' + s.n + ' · ' + esc(s.title) + ' · ' + esc(C.formatRef(C.sessionRange(s))) + '</div>';
      }
      html += noteCardHtml(n, { showOpen: true });
    });
    box.innerHTML = html;
  }

  function exportMarkdown() {
    if (!notes.length) { toast('No notes to export yet'); return; }
    var md = C.notesToMarkdown(notes, SESSIONS, baseUrl());
    var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'luke-study-notes-' + C.torontoDate() + '.md';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Downloaded ' + a.download);
  }

  wireNoteEditors(els.main, function () { renderNotesResults(); });

  function aboutView() {
    var sources = {};
    SESSIONS.forEach(function (s) {
      if (s.deeper.note) s.deeper.note.parts.forEach(function (p) { (p.sources || []).forEach(function (x) { sources[x] = true; }); });
    });
    var list = Object.keys(sources).sort(function (a, b) { return a.localeCompare(b); });
    els.main.innerHTML = '<div class="page"><h1>About this study</h1>' +
      '<h2>Which Bible text you’re reading</h2>' +
      '<p>This study follows the <strong>New Revised Standard Version Updated Edition (NRSVue)</strong>. The NRSVue is copyrighted, and this site has no licence to display it, so <strong>no Bible text is shown in the app</strong>. Each “Read in the NRSVue” button opens that exact passage on Bible Gateway, which is authorized to publish it, in a new tab. Everything you see in this tab—summaries, questions, notes—is study material written for this group. It describes and references the passage but does not quote it as Scripture, so always check it against the text itself.</p>' +
      '<p class="small-print">NRSVue: New Revised Standard Version, Updated Edition. Copyright © 2021 National Council of Churches of Christ in the United States of America. Bible Gateway is a third-party site with its own terms and privacy policy.</p>' +
      '<h2>How the group uses it</h2>' +
      '<p>Each session has a fixed link (for example <code>#/session/10</code>), and each passage does too (<code>#/luke/10:25-37</code>). A shared link opens the same page for everyone, whatever their own progress. “Copy for Discord” copies the session title, passage, opening question, and link as clean text. The “Look at verse” box jumps to a verse and gives you a link to share.</p>' +
      '<h2>Your notes are private</h2>' +
      '<p>Notes are saved in this browser on this device (local storage). There are no accounts, and nothing is uploaded. Others can’t see your notes. They won’t appear on another computer or browser, and clearing your browser’s site data deletes them. Export to Markdown to keep a copy. To share a single note, use its own “Copy note” button.</p>' +
      '<h2>About the study notes</h2>' +
      '<p>Historical background is labelled separately from interpretation. Historical claims name a source you can check. Interpretations are one reading among others and are offered for discussion. The group includes people of different beliefs, so the questions ask what the text says and what you make of it, not what you have to conclude.</p>' +
      '<h2>Works cited in the study notes</h2><ul class="sources" style="margin:0;font-size:.85rem">' +
      list.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'About · The Luke Study';
  }

  function notFoundView() {
    els.main.innerHTML = '<div class="page"><h1>That link doesn’t match a page</h1>' +
      '<p>Try a session link like <a href="#/session/1">#/session/1</a> or a passage like <a href="#/luke/10:25-37">#/luke/10:25-37</a>.</p>' +
      '<p><a class="btn primary" href="#/">Go to today’s reading</a></p></div>';
    currentSessionN = null; panelContext = { session: null };
  }

  // ---------------------------------------------------------------- quiz

  var LETTERS = ['A', 'B', 'C', 'D'];
  var quizState = store.get(KEYS.quiz, { answers: {}, current: 0 });
  if (!quizState || typeof quizState !== 'object' || !quizState.answers) quizState = { answers: {}, current: 0 };
  function saveQuiz() { store.set(KEYS.quiz, quizState); }

  function quizHome() {
    els.main.innerHTML = '<div class="page"><div class="kicker"><span>15 questions · the whole Gospel</span></div>' +
      '<h1>The final quiz</h1>' +
      '<p class="intro">From the birth stories to the empty tomb. Some questions are straight recall; others reward a close reading. Every answer comes from a specific passage in Luke.</p>' +
      '<div class="mode-cards">' +
        '<div class="mode-card"><h2>On your own</h2><p>Answer at your own pace. Nothing is marked until you finish. Then review every answer with a short explanation and the verse.</p>' +
          '<a class="btn primary" href="#/quiz/solo">' + (Object.keys(quizState.answers).length ? 'Continue solo quiz' : 'Start solo quiz') + '</a></div>' +
        '<div class="mode-card"><h2>Host on Discord</h2><p>For screen sharing: one question at a time in large type. Answers stay hidden until you click <em>Reveal answer</em>.</p>' +
          '<a class="btn" href="#/quiz/host">Open host mode</a></div>' +
      '</div>' +
      '<p class="small-print">Host-mode keys: <kbd>→</kbd> next · <kbd>←</kbd> back · <kbd>R</kbd> reveal · <kbd>Esc</kbd> leave.</p></div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'Final quiz · The Luke Study';
  }

  function optionsHtml(q, opts) {
    return '<ul class="options">' + q.options.map(function (o, i) {
      var cls = 'option';
      if (opts.revealed && i === q.answer) cls += ' correct';
      if (opts.revealed && opts.chosen === i && i !== q.answer) cls += ' wrong';
      var pressed = opts.chosen === i ? 'true' : 'false';
      return '<li><button type="button" class="' + cls + '" data-opt="' + i + '" aria-pressed="' + pressed + '"' + (opts.disabled ? ' tabindex="-1"' : '') + '>' +
        '<span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button></li>';
    }).join('') + '</ul>';
  }

  function quizSolo() {
    var i = Math.max(0, Math.min(QUIZ.length - 1, quizState.current || 0));
    var q = QUIZ[i];
    var answered = Object.keys(quizState.answers).length;
    var dots = QUIZ.map(function (_, k) {
      var cls = (quizState.answers[k] != null ? 'answered' : '') + (k === i ? ' current' : '');
      return '<button type="button" class="' + cls + '" data-goto="' + k + '" aria-label="Question ' + (k + 1) + '">' + (k + 1) + '</button>';
    }).join('');
    els.main.innerHTML = '<div class="page quiz-solo"><div class="kicker"><span>Solo quiz</span><span>Question ' + (i + 1) + ' of ' + QUIZ.length + '</span><span>' + esc(q.section) + '</span></div>' +
      '<div class="quiz-progress">' + dots + '</div>' +
      '<p class="quiz-q">' + esc(q.q) + '</p>' +
      optionsHtml(q, { chosen: quizState.answers[i] }) +
      '<div class="actions">' +
        '<button class="btn" type="button" data-nav="-1"' + (i === 0 ? ' disabled' : '') + '>← Previous</button>' +
        (i < QUIZ.length - 1 ? '<button class="btn primary" type="button" data-nav="1">Next →</button>' : '') +
        '<button class="btn' + (i === QUIZ.length - 1 ? ' primary' : ' ghost') + '" type="button" data-finish>Finish and review (' + answered + '/' + QUIZ.length + ' answered)</button>' +
      '</div></div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'Solo quiz · The Luke Study';
  }

  function quizReview() {
    var score = 0;
    QUIZ.forEach(function (q, i) { if (quizState.answers[i] === q.answer) score++; });
    var html = '<div class="page"><div class="kicker"><span>Solo quiz · review</span></div>' +
      '<h1><span class="score">' + score + ' / ' + QUIZ.length + '</span></h1>' +
      '<p class="intro">Here’s every question, your answer, and where Luke says it.</p>' +
      '<div class="actions"><button class="btn" type="button" data-retake>Clear my answers and retake</button><a class="btn ghost" href="#/quiz/solo">Back to questions</a></div>';
    QUIZ.forEach(function (q, i) {
      var chosen = quizState.answers[i];
      var right = chosen === q.answer;
      var r = C.parseRef(q.ref);
      html += '<div class="review-item"><div class="kicker"><span>Question ' + (i + 1) + '</span><span>' + esc(q.section) + '</span>' +
        '<span class="verdict ' + (right ? 'right' : 'wrong') + '">' + (chosen == null ? 'Not answered' : right ? 'Correct' : 'Not quite') + '</span></div>' +
        '<p class="quiz-q" style="font-size:1.2rem">' + esc(q.q) + '</p>' +
        optionsHtml(q, { chosen: chosen, revealed: true, disabled: true }) +
        '<div class="explain">' + rich(q.explain) + ' <a class="ref-link" href="#/luke/' + C.plainRange(r) + '">' + esc(C.formatRef(r)) + '</a> · ' +
        '<a href="' + esc(C.bibleGatewayUrl(r)) + '" target="_blank" rel="noopener">read it in the NRSVue ↗</a></div></div>';
    });
    els.main.innerHTML = html + '</div>';
    currentSessionN = null; panelContext = { session: null };
    document.title = 'Quiz review · The Luke Study';
  }

  els.main.addEventListener('click', function (e) {
    if (!route) return;
    var t;
    if (route.name === 'quiz-solo') {
      if ((t = e.target.closest('[data-opt]'))) {
        quizState.answers[quizState.current] = +t.getAttribute('data-opt');
        saveQuiz(); quizSolo();
      } else if ((t = e.target.closest('[data-nav]'))) {
        quizState.current = Math.max(0, Math.min(QUIZ.length - 1, (quizState.current || 0) + +t.getAttribute('data-nav')));
        saveQuiz(); quizSolo(); els.main.scrollTop = 0;
      } else if ((t = e.target.closest('[data-goto]'))) {
        quizState.current = +t.getAttribute('data-goto'); saveQuiz(); quizSolo();
      } else if (e.target.closest('[data-finish]')) {
        var missing = QUIZ.length - Object.keys(quizState.answers).length;
        if (missing && !window.confirm(missing + ' question' + (missing === 1 ? ' is' : 's are') + ' unanswered. See the answers anyway?')) return;
        location.hash = '#/quiz/review';
      }
    } else if (route.name === 'quiz-review') {
      if (e.target.closest('[data-retake]')) {
        quizState = { answers: {}, current: 0 }; saveQuiz(); location.hash = '#/quiz/solo';
      }
    } else if (route.name === 'quiz-host') {
      if (e.target.closest('[data-reveal]')) hostReveal();
    }
  });

  // Host mode
  var hostRevealed = false;
  function quizHost(qn) {
    document.body.classList.add('host-mode');
    currentSessionN = null; panelContext = { session: null };
    if (qn === 0) {
      els.main.innerHTML = '<div class="host"><div class="host-top"><span>The Luke Study · Final quiz</span><a href="#/quiz">Leave host mode</a></div>' +
        '<p class="host-q">15 questions on the whole Gospel of Luke.<br><span class="muted" style="font-size:.6em">Read each question aloud, collect guesses in Discord, then reveal.</span></p>' +
        '<div class="host-controls"><a class="btn primary" href="#/quiz/host/1">Start with question 1 →</a>' +
        '<span class="keys"><kbd>→</kbd> next · <kbd>←</kbd> back · <kbd>R</kbd> reveal · <kbd>Esc</kbd> leave</span></div></div>';
      document.title = 'Quiz host mode · The Luke Study';
      return;
    }
    if (qn === 16) {
      els.main.innerHTML = '<div class="host"><div class="host-top"><span>The Luke Study · Final quiz</span><a href="#/quiz">Leave host mode</a></div>' +
        '<p class="host-q">That’s all 15. Thanks for reading Luke together.</p>' +
        '<div class="explain" style="font-size:1.1rem"><ol style="margin:0;padding-left:1.4rem">' + QUIZ.map(function (q) {
          return '<li>' + esc(q.options[q.answer]) + ' <span class="muted">(' + esc(C.formatRef(C.parseRef(q.ref))) + ')</span></li>';
        }).join('') + '</ol></div>' +
        '<div class="host-controls"><a class="btn" href="#/quiz/host/15">← Back to question 15</a><a class="btn primary" href="#/quiz">Done</a></div></div>';
      document.title = 'Quiz complete · The Luke Study';
      return;
    }
    hostRevealed = false;
    renderHostQuestion(qn);
  }

  function renderHostQuestion(qn) {
    var q = QUIZ[qn - 1];
    var r = C.parseRef(q.ref);
    // Until revealed, nothing in the page marks the right answer.
    els.main.innerHTML = '<div class="host" data-q="' + qn + '"><div class="host-top"><span>Question ' + qn + ' of 15 · ' + esc(q.section) + '</span><a href="#/quiz">Leave host mode</a></div>' +
      '<p class="host-q">' + esc(q.q) + '</p>' +
      optionsHtml(q, { revealed: hostRevealed, disabled: true }) +
      (hostRevealed ? '<div class="explain" id="host-explain"><strong>' + LETTERS[q.answer] + '. ' + esc(q.options[q.answer]) + '</strong> — ' + rich(q.explain) + ' <span class="muted">(' + esc(C.formatRef(r)) + ')</span></div>' : '') +
      '<div class="host-controls">' +
        '<a class="btn" href="#/quiz/host/' + (qn - 1 || '') + '">← Back</a>' +
        (hostRevealed ? '' : '<button class="btn primary" type="button" data-reveal id="reveal-btn">Reveal answer</button>') +
        '<a class="btn' + (hostRevealed ? ' primary' : '') + '" href="#/quiz/host/' + (qn === 15 ? 'done' : qn + 1) + '">' + (qn === 15 ? 'Finish' : 'Next question') + ' →</a>' +
        '<span class="keys"><kbd>R</kbd> reveal · <kbd>→</kbd> next</span>' +
      '</div></div>';
    document.title = 'Question ' + qn + ' · Quiz host mode';
  }

  function hostReveal() {
    if (!route || route.name !== 'quiz-host' || route.q < 1 || route.q > 15 || hostRevealed) return;
    hostRevealed = true;
    renderHostQuestion(route.q);
  }

  document.addEventListener('keydown', function (e) {
    if (!route || route.name !== 'quiz-host') return;
    if (e.target.matches && e.target.matches('input, textarea')) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var q = route.q;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      if (q < 15) location.hash = '#/quiz/host/' + (q + 1); else if (q === 15) location.hash = '#/quiz/host/done';
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      if (q === 16) location.hash = '#/quiz/host/15'; else if (q > 1) location.hash = '#/quiz/host/' + (q - 1); else location.hash = '#/quiz/host';
    } else if (e.key === 'r' || e.key === 'R' || (e.key === ' ' && !(e.target.closest && e.target.closest('a,button')))) {
      e.preventDefault(); hostReveal();
    } else if (e.key === 'Escape') {
      location.hash = '#/quiz';
    }
  });

  // ---------------------------------------------------------------- router

  var route = null;

  function render() {
    route = C.parseRoute(location.hash);
    document.body.classList.toggle('host-mode', route.name === 'quiz-host');
    flushSaves();
    pruneEmptyNotes();
    freshNoteId = null;
    var scrollTarget = null;

    switch (route.name) {
      case 'today': scrollTarget = todayView(); break;
      case 'session': scrollTarget = sessionView(byN[route.n]); break;
      case 'passage': {
        var r = route.ref;
        var s = C.sessionForVerse(SESSIONS, r.start[0], r.start[1]);
        scrollTarget = sessionView(s, { focus: route.chapterOnly ? null : r, strip: route.chapterOnly ? chapterStrip(r.start[0], s) : null });
        break;
      }
      case 'plan': planView(); break;
      case 'notes': notesView(); break;
      case 'about': aboutView(); break;
      case 'quiz': quizHome(); break;
      case 'quiz-solo': quizSolo(); break;
      case 'quiz-review': quizReview(); break;
      case 'quiz-host': quizHost(route.q); break;
      default: notFoundView();
    }
    renderRail();
    renderNotesPanel();
    if (scrollTarget) {
      els.main.scrollTop = 0;
      setTimeout(function () { scrollTarget.scrollIntoView({ block: 'start' }); }, 30);
    } else {
      els.main.scrollTop = 0;
    }
  }

  function chapterStrip(c, s) {
    var others = SESSIONS.filter(function (x) { return x.start[0] <= c && x.end[0] >= c && x !== s; });
    return '<span><strong>Luke ' + c + '</strong> begins in this session.</span>' +
      others.map(function (o) { return '<span>Luke ' + c + ' continues in <a href="#/session/' + o.n + '">Session ' + o.n + ' (' + esc(C.formatRange(C.sessionRange(o))) + ')</a></span>'; }).join('');
  }

  window.addEventListener('hashchange', render);
  applyPrefs();
  render();
})();
