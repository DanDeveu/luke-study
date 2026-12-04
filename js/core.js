/*
 * The Luke Study — core logic (no DOM).
 * Shared by the browser app and the Node test suite.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.LS = root.LS || {}; root.LS.core = api; }
})(this, function () {
  'use strict';

  // Verses per chapter of Luke (standard English versification, as used by the NRSVue).
  // 17:36 and 23:17 are numbers the NRSVue relegates to footnotes; the numbering still runs through them.
  var CHAPTER_VERSES = [80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48, 47, 38, 71, 56, 53];
  var TOTAL_VERSES = CHAPTER_VERSES.reduce(function (a, b) { return a + b; }, 0); // 1151
  var TIME_ZONE = 'America/Toronto';
  var TRANSLATION = 'NRSVUE';
  var EN_DASH = '–';

  function isValid(c, v) {
    return Number.isInteger(c) && Number.isInteger(v) && c >= 1 && c <= 24 && v >= 1 && v <= CHAPTER_VERSES[c - 1];
  }

  // 1-based absolute position of a verse within Luke (1:1 -> 1, 24:53 -> 1151)
  function verseIndex(c, v) {
    if (!isValid(c, v)) throw new Error('Invalid verse Luke ' + c + ':' + v);
    var n = 0;
    for (var i = 0; i < c - 1; i++) n += CHAPTER_VERSES[i];
    return n + v;
  }

  function cmp(a, b) { return verseIndex(a[0], a[1]) - verseIndex(b[0], b[1]); }

  /*
   * parseRef accepts: "Luke 10:25", "Lk 10:25", "10:25", "10:25-37", "10:25–37",
   * "10:1-11:13", "10" (whole chapter), "10-11" (chapters). Returns {start:[c,v], end:[c,v]} or null.
   */
  function parseRef(input) {
    if (input == null) return null;
    var s = String(input).trim()
      .replace(/^(luke|lk\.?|luk\.?)\s*/i, '')
      .replace(/[‒–—−]/g, '-')
      .replace(/\s+/g, '')
      .replace(/\./g, ':');
    if (!s) return null;
    var m;
    // c:v-c:v
    if ((m = s.match(/^(\d{1,2}):(\d{1,3})-(\d{1,2}):(\d{1,3})$/))) {
      return build(+m[1], +m[2], +m[3], +m[4]);
    }
    // c:v-v
    if ((m = s.match(/^(\d{1,2}):(\d{1,3})-(\d{1,3})$/))) {
      return build(+m[1], +m[2], +m[1], +m[3]);
    }
    // c:v
    if ((m = s.match(/^(\d{1,2}):(\d{1,3})$/))) {
      return build(+m[1], +m[2], +m[1], +m[2]);
    }
    // c-c
    if ((m = s.match(/^(\d{1,2})-(\d{1,2})$/))) {
      var c1 = +m[1], c2 = +m[2];
      if (c1 < 1 || c2 > 24) return null;
      return build(c1, 1, c2, CHAPTER_VERSES[c2 - 1]);
    }
    // c
    if ((m = s.match(/^(\d{1,2})$/))) {
      var c = +m[1];
      if (c < 1 || c > 24) return null;
      return build(c, 1, c, CHAPTER_VERSES[c - 1]);
    }
    return null;

    function build(a, b, c, d) {
      if (!isValid(a, b) || !isValid(c, d)) return null;
      var r = { start: [a, b], end: [c, d] };
      if (cmp(r.start, r.end) > 0) return null;
      return r;
    }
  }

  function isSingleVerse(r) { return r.start[0] === r.end[0] && r.start[1] === r.end[1]; }

  // "10:25–37", "10:1–11:13", "10:25"
  function formatRange(r) {
    var a = r.start, b = r.end;
    if (isSingleVerse(r)) return a[0] + ':' + a[1];
    if (a[0] === b[0]) return a[0] + ':' + a[1] + EN_DASH + b[1];
    return a[0] + ':' + a[1] + EN_DASH + b[0] + ':' + b[1];
  }
  function formatRef(r) { return 'Luke ' + formatRange(r); }

  // Plain-hyphen version for URLs and hash routes
  function plainRange(r) { return formatRange(r).replace(EN_DASH, '-'); }

  function bibleGatewayUrl(r) {
    return 'https://www.biblegateway.com/passage/?search=' +
      encodeURIComponent('Luke ' + plainRange(r)) + '&version=' + TRANSLATION;
  }

  function contains(outer, inner) {
    return cmp(outer.start, inner.start) <= 0 && cmp(inner.end, outer.end) <= 0;
  }
  function overlaps(a, b) {
    return cmp(a.start, b.end) <= 0 && cmp(b.start, a.end) <= 0;
  }

  function sessionRange(s) { return { start: s.start, end: s.end }; }

  function sessionForVerse(sessions, c, v) {
    if (!isValid(c, v)) return null;
    for (var i = 0; i < sessions.length; i++) {
      if (contains(sessionRange(sessions[i]), { start: [c, v], end: [c, v] })) return sessions[i];
    }
    return null;
  }

  /*
   * Verify that a list of ranges tiles a target range exactly: in order, no gaps, no overlaps.
   * Returns a list of human-readable problems (empty = OK).
   */
  function checkTiling(ranges, target, label) {
    var errors = [];
    if (!ranges.length) return [label + ': no ranges'];
    var expected = verseIndex(target.start[0], target.start[1]);
    ranges.forEach(function (r, i) {
      if (!isValid(r.start[0], r.start[1]) || !isValid(r.end[0], r.end[1])) {
        errors.push(label + ' #' + (i + 1) + ': invalid verse in ' + JSON.stringify(r));
        return;
      }
      var s = verseIndex(r.start[0], r.start[1]);
      var e = verseIndex(r.end[0], r.end[1]);
      if (e < s) errors.push(label + ' #' + (i + 1) + ' (' + formatRef(r) + ') ends before it starts');
      if (s > expected) errors.push(label + ': gap before ' + formatRef(r));
      if (s < expected) errors.push(label + ': overlap at ' + formatRef(r));
      expected = e + 1;
    });
    var targetEnd = verseIndex(target.end[0], target.end[1]);
    if (expected - 1 !== targetEnd) errors.push(label + ': ends at verse #' + (expected - 1) + ', expected #' + targetEnd);
    return errors;
  }

  function checkCoverage(sessions) {
    var whole = { start: [1, 1], end: [24, 53] };
    var errors = checkTiling(sessions.map(sessionRange), whole, 'Reading plan');
    var verses = 0;
    sessions.forEach(function (s) {
      verses += verseIndex(s.end[0], s.end[1]) - verseIndex(s.start[0], s.start[1]) + 1;
    });
    if (verses !== TOTAL_VERSES) errors.push('Verse total ' + verses + ' != ' + TOTAL_VERSES);
    return { ok: errors.length === 0, errors: errors, verses: verses, sessions: sessions.length };
  }

  function checkScenes(session) {
    var ranges = session.scenes.map(function (sc) {
      var r = parseRef(sc.ref);
      return r || { start: [0, 0], end: [0, 0] };
    });
    return checkTiling(ranges, sessionRange(session), 'Session ' + session.n + ' scenes');
  }

  function verseCount(s) {
    return verseIndex(s.end[0], s.end[1]) - verseIndex(s.start[0], s.start[1]) + 1;
  }

  // ---------- Dates (America/Toronto) ----------

  // Today's calendar date in Toronto as YYYY-MM-DD
  function torontoDate(now) {
    var d = now || new Date();
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(d);
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    return get('year') + '-' + get('month') + '-' + get('day');
  }

  // Locate today's place in the plan. status: before | during | after
  function planStatus(sessions, dateStr) {
    var first = sessions[0], last = sessions[sessions.length - 1];
    if (dateStr < first.date) return { status: 'before', session: first };
    if (dateStr > last.date) return { status: 'after', session: last };
    for (var i = 0; i < sessions.length; i++) {
      if (sessions[i].date === dateStr) return { status: 'during', session: sessions[i] };
    }
    return { status: 'during', session: first };
  }

  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Pure calendar formatting of a YYYY-MM-DD string (no time zone drift)
  function formatDate(dateStr, opts) {
    var p = dateStr.split('-').map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    var wd = WEEKDAYS[d.getUTCDay()];
    var md = MONTHS[p[1] - 1] + ' ' + p[2];
    if (opts && opts.short) return MONTHS[p[1] - 1].slice(0, 3) + ' ' + p[2];
    if (opts && opts.year) return wd + ', ' + md + ', ' + p[0];
    return wd + ', ' + md;
  }

  // ---------- Light inline markup used in the study text ----------
  // [[10:25-37]] -> a reference link; [[10:25-37|label]] -> link with custom label; *text* -> emphasis.
  var REF_MARK = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

  function plainText(text) {
    return String(text || '')
      .replace(REF_MARK, function (_, ref, label) {
        if (label) return label;
        var r = parseRef(ref);
        return r ? formatRange(r) : ref;
      })
      .replace(/\*([^*]+)\*/g, '$1');
  }

  // Every [[ref]] in a string, parsed (used by tests to validate content)
  function refsIn(text) {
    var out = [], m;
    REF_MARK.lastIndex = 0;
    while ((m = REF_MARK.exec(String(text || '')))) out.push({ raw: m[1], ref: parseRef(m[1]) });
    return out;
  }

  // ---------- Links & sharing ----------

  function sessionLink(base, s) { return base + '#/session/' + s.n; }
  function passageLink(base, r) { return base + '#/luke/' + plainRange(r); }

  function discordText(session, base) {
    return [
      '**The Luke Study — Session ' + session.n + ': ' + session.title + '**',
      formatRef(sessionRange(session)) + ' · ' + formatDate(session.date),
      '',
      'Opening question: ' + plainText(session.question),
      '',
      sessionLink(base, session)
    ].join('\n');
  }

  function noteShareText(note, session, base) {
    var r = note.ref ? parseRef(note.ref) : null;
    var head = r
      ? 'My note on ' + formatRef(r) + ' (The Luke Study, Session ' + session.n + ')'
      : 'My note on Session ' + session.n + ': ' + session.title + ' (' + formatRef(sessionRange(session)) + ')';
    var body = String(note.body || '').trim().split(/\r?\n/).map(function (l) { return '> ' + l; }).join('\n');
    var link = r ? passageLink(base, r) : sessionLink(base, session);
    return head + '\n' + body + '\n' + link;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(ms) {
    var d = new Date(ms);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function noteSortKey(note, sessionsByN) {
    var r = note.ref ? parseRef(note.ref) : null;
    var s = sessionsByN[note.sessionN];
    var pos = r ? verseIndex(r.start[0], r.start[1]) : (s ? verseIndex(s.start[0], s.start[1]) - 0.5 : 0);
    return pos;
  }

  function sortNotes(notes, sessions) {
    var byN = {};
    sessions.forEach(function (s) { byN[s.n] = s; });
    return notes.slice().sort(function (a, b) {
      return (a.sessionN - b.sessionN) || (noteSortKey(a, byN) - noteSortKey(b, byN)) || (a.created - b.created);
    });
  }

  function notesToMarkdown(notes, sessions, base, exportedAt) {
    var byN = {};
    sessions.forEach(function (s) { byN[s.n] = s; });
    var sorted = sortNotes(notes, sessions);
    var out = ['# The Luke Study — My notes', '',
      'Exported ' + stamp(exportedAt || Date.now()) + ' · ' + sorted.length + (sorted.length === 1 ? ' note' : ' notes'), ''];
    var current = null;
    sorted.forEach(function (n) {
      var s = byN[n.sessionN];
      if (!s) return;
      if (current !== s.n) {
        current = s.n;
        out.push('## Session ' + s.n + ': ' + s.title + ' (' + formatRef(sessionRange(s)) + ')', '');
      }
      var r = n.ref ? parseRef(n.ref) : null;
      out.push('### ' + (r ? formatRef(r) : 'Session note'), '');
      out.push(String(n.body || '').trim() || '_(empty)_', '');
      out.push('_Last edited ' + stamp(n.updated) + '_ · ' + (r ? passageLink(base, r) : sessionLink(base, s)), '');
    });
    return out.join('\n');
  }

  // ---------- Routing ----------

  function parseRoute(hash) {
    var h = String(hash || '').replace(/^#/, '').replace(/^\/+/, '').replace(/\/+$/, '');
    if (!h) return { name: 'today' };
    var parts = h.split('/');
    var head = parts[0].toLowerCase();
    if (head === 'session' || head === 'day') {
      var n = parseInt(parts[1], 10);
      if (n >= 1 && n <= 22 && String(n) === parts[1]) return { name: 'session', n: n };
      return { name: 'notfound' };
    }
    if (head === 'luke') {
      var r = parseRef(decodeURIComponent(parts.slice(1).join('/')));
      if (r) return { name: 'passage', ref: r, chapterOnly: !/:/.test(decodeURIComponent(parts[1] || '')) };
      return { name: 'notfound' };
    }
    if (head === 'plan') return { name: 'plan' };
    if (head === 'notes') return { name: 'notes' };
    if (head === 'about') return { name: 'about' };
    if (head === 'quiz') {
      if (!parts[1]) return { name: 'quiz' };
      if (parts[1] === 'solo') return { name: 'quiz-solo' };
      if (parts[1] === 'review') return { name: 'quiz-review' };
      if (parts[1] === 'host') {
        if (!parts[2]) return { name: 'quiz-host', q: 0 };
        if (parts[2] === 'done') return { name: 'quiz-host', q: 16 };
        var q = parseInt(parts[2], 10);
        if (q >= 1 && q <= 15) return { name: 'quiz-host', q: q };
      }
      return { name: 'notfound' };
    }
    return { name: 'notfound' };
  }

  return {
    CHAPTER_VERSES: CHAPTER_VERSES, TOTAL_VERSES: TOTAL_VERSES, TIME_ZONE: TIME_ZONE, TRANSLATION: TRANSLATION,
    isValid: isValid, verseIndex: verseIndex, parseRef: parseRef, formatRef: formatRef, formatRange: formatRange,
    plainRange: plainRange, bibleGatewayUrl: bibleGatewayUrl, contains: contains, overlaps: overlaps,
    sessionRange: sessionRange, sessionForVerse: sessionForVerse, checkTiling: checkTiling,
    checkCoverage: checkCoverage, checkScenes: checkScenes, verseCount: verseCount,
    torontoDate: torontoDate, planStatus: planStatus, formatDate: formatDate,
    plainText: plainText, refsIn: refsIn, REF_MARK: REF_MARK,
    sessionLink: sessionLink, passageLink: passageLink, discordText: discordText, noteShareText: noteShareText,
    sortNotes: sortNotes, notesToMarkdown: notesToMarkdown, stamp: stamp, parseRoute: parseRoute
  };
});
