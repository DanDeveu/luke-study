/* The Luke Study — automated checks. Run with:  node tests/run-tests.js */
'use strict';
const assert = require('assert');
const path = require('path');
const C = require(path.join(__dirname, '..', 'js', 'core.js'));
const SESSIONS = require(path.join(__dirname, '..', 'js', 'data', 'sessions-a.js'))
  .concat(require(path.join(__dirname, '..', 'js', 'data', 'sessions-b.js')));
const QUIZ = require(path.join(__dirname, '..', 'js', 'data', 'quiz.js'));

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + e.message.split('\n').join('\n       ')); }
}

console.log('\nReading plan');

test('Luke has 24 chapters and 1,151 verse numbers', () => {
  assert.strictEqual(C.CHAPTER_VERSES.length, 24);
  assert.strictEqual(C.TOTAL_VERSES, 1151);
});

test('22 sessions, numbered 1–22 in order', () => {
  assert.strictEqual(SESSIONS.length, 22);
  SESSIONS.forEach((s, i) => assert.strictEqual(s.n, i + 1));
});

test('sessions run daily from 2026-12-04 to 2026-12-25 with no missing days', () => {
  SESSIONS.forEach((s, i) => {
    const d = new Date(Date.UTC(2026, 11, 4 + i)).toISOString().slice(0, 10);
    assert.strictEqual(s.date, d, 'session ' + s.n);
  });
  assert.strictEqual(SESSIONS[0].date, '2026-12-04');
  assert.strictEqual(SESSIONS[21].date, '2026-12-25');
});

test('plan covers Luke 1:1–24:53 with no gaps or overlaps', () => {
  const cov = C.checkCoverage(SESSIONS);
  assert.ok(cov.ok, cov.errors.join('; '));
  assert.strictEqual(cov.verses, 1151);
});

test('coverage checker catches a gap and an overlap (self-test)', () => {
  const gap = SESSIONS.map(s => Object.assign({}, s));
  gap[4] = Object.assign({}, gap[4], { start: [5, 18] });
  assert.ok(!C.checkCoverage(gap).ok, 'gap not detected');
  const overlap = SESSIONS.map(s => Object.assign({}, s));
  overlap[4] = Object.assign({}, overlap[4], { start: [5, 16] });
  assert.ok(!C.checkCoverage(overlap).ok, 'overlap not detected');
});

test('every session’s scene list covers exactly its passage', () => {
  const errs = [];
  SESSIONS.forEach(s => errs.push(...C.checkScenes(s)));
  assert.deepStrictEqual(errs, []);
});

console.log('\nStudy content');

const textFields = s => [s.intro, s.orientation, s.question]
  .concat(s.scenes.map(x => x.text))
  .concat(s.deeper.questions)
  .concat(s.deeper.note ? s.deeper.note.parts.map(p => p.text) : [])
  .concat(s.connections.map(c => c.text));

test('every session has full study material', () => {
  SESSIONS.forEach(s => {
    const id = 'session ' + s.n;
    assert.ok(s.title && s.title.length > 3, id + ' title');
    assert.ok(s.intro.length > 40, id + ' intro');
    assert.ok(s.orientation.length > 200, id + ' orientation');
    assert.ok(s.scenes.length >= 4, id + ' scenes');
    s.scenes.forEach(sc => assert.ok(sc.title && sc.text.length > 40, id + ' scene ' + sc.ref));
    assert.ok(s.question.length > 120, id + ' opening question');
    assert.ok(/\[\[/.test(s.question), id + ' opening question should point to a verse');
    assert.strictEqual(s.deeper.questions.length, 2, id + ' go-deeper questions');
    assert.ok(s.deeper.note && s.deeper.note.parts.length >= 2, id + ' note');
    assert.ok(s.connections.length >= 3, id + ' connections');
  });
});

test('intros are a single sentence', () => {
  SESSIONS.forEach(s => {
    const ends = (s.intro.match(/[.!?](\s|$)/g) || []).length;
    assert.strictEqual(ends, 1, 'session ' + s.n + ': ' + s.intro);
  });
});

test('note parts are labelled history or interpretation; historical claims cite sources', () => {
  SESSIONS.forEach(s => s.deeper.note.parts.forEach(p => {
    assert.ok(p.kind === 'history' || p.kind === 'interp', 'session ' + s.n + ' kind ' + p.kind);
    if (p.kind === 'history') assert.ok(p.sources && p.sources.length, 'session ' + s.n + ' historical part without source');
  }));
  const kinds = new Set();
  SESSIONS.forEach(s => s.deeper.note.parts.forEach(p => kinds.add(p.kind)));
  assert.ok(kinds.has('history') && kinds.has('interp'));
});

test('every [[reference]] in the study text is a real verse in Luke', () => {
  const bad = [];
  SESSIONS.forEach(s => textFields(s).forEach(t => C.refsIn(t).forEach(r => { if (!r.ref) bad.push('session ' + s.n + ': ' + r.raw); })));
  assert.deepStrictEqual(bad, []);
});

test('every connection points to a real passage outside the session itself', () => {
  SESSIONS.forEach(s => s.connections.forEach(c => {
    const r = C.parseRef(c.ref);
    assert.ok(r, 'session ' + s.n + ' bad connection ref ' + c.ref);
    assert.ok(!C.contains(C.sessionRange(s), r), 'session ' + s.n + ' connection ' + c.ref + ' is inside the session');
  }));
});

test('opening-question references fall inside the session’s own passage or point elsewhere deliberately', () => {
  // At least one reference in each opening question must be inside that session.
  SESSIONS.forEach(s => {
    const refs = C.refsIn(s.question).map(r => r.ref);
    assert.ok(refs.some(r => C.contains(C.sessionRange(s), r)), 'session ' + s.n);
  });
});

console.log('\nReferences & links');

test('parseRef handles the forms people type', () => {
  assert.deepStrictEqual(C.parseRef('Luke 10:25-37'), { start: [10, 25], end: [10, 37] });
  assert.deepStrictEqual(C.parseRef('10:25–37'), { start: [10, 25], end: [10, 37] });
  assert.deepStrictEqual(C.parseRef('lk 10:29'), { start: [10, 29], end: [10, 29] });
  assert.deepStrictEqual(C.parseRef('10:1-11:13'), { start: [10, 1], end: [11, 13] });
  assert.deepStrictEqual(C.parseRef('4'), { start: [4, 1], end: [4, 44] });
  assert.deepStrictEqual(C.parseRef(' Luke  24 : 53 '), { start: [24, 53], end: [24, 53] });
  assert.strictEqual(C.parseRef('10:43'), null);
  assert.strictEqual(C.parseRef('25:1'), null);
  assert.strictEqual(C.parseRef('10:30-25'), null);
  assert.strictEqual(C.parseRef('John 3:16'), null);
});

test('formatRef uses an en dash and drops repeated chapter numbers', () => {
  assert.strictEqual(C.formatRef(C.parseRef('10:25-37')), 'Luke 10:25–37');
  assert.strictEqual(C.formatRef(C.parseRef('10:1-11:13')), 'Luke 10:1–11:13');
  assert.strictEqual(C.formatRef(C.parseRef('22:61')), 'Luke 22:61');
});

test('NRSVue link opens the exact passage on Bible Gateway', () => {
  assert.strictEqual(C.bibleGatewayUrl(C.parseRef('10:25-37')),
    'https://www.biblegateway.com/passage/?search=Luke%2010%3A25-37&version=NRSVUE');
  assert.strictEqual(C.bibleGatewayUrl(C.parseRef('3:1-4:13')),
    'https://www.biblegateway.com/passage/?search=Luke%203%3A1-4%3A13&version=NRSVUE');
});

test('a verse always resolves to the one session that contains it', () => {
  assert.strictEqual(C.sessionForVerse(SESSIONS, 1, 1).n, 1);
  assert.strictEqual(C.sessionForVerse(SESSIONS, 4, 13).n, 3);
  assert.strictEqual(C.sessionForVerse(SESSIONS, 4, 14).n, 4);
  assert.strictEqual(C.sessionForVerse(SESSIONS, 10, 29).n, 10);
  assert.strictEqual(C.sessionForVerse(SESSIONS, 24, 53).n, 22);
  assert.strictEqual(C.sessionForVerse(SESSIONS, 1, 81), null);
  for (let c = 1; c <= 24; c++) for (let v = 1; v <= C.CHAPTER_VERSES[c - 1]; v++) {
    const hits = SESSIONS.filter(s => C.contains(C.sessionRange(s), { start: [c, v], end: [c, v] }));
    assert.strictEqual(hits.length, 1, `Luke ${c}:${v} is in ${hits.length} sessions`);
  }
});

test('direct-link routes parse to the same page for everyone', () => {
  assert.deepStrictEqual(C.parseRoute(''), { name: 'today' });
  assert.deepStrictEqual(C.parseRoute('#/'), { name: 'today' });
  assert.deepStrictEqual(C.parseRoute('#/session/10'), { name: 'session', n: 10 });
  assert.deepStrictEqual(C.parseRoute('#/session/22'), { name: 'session', n: 22 });
  assert.strictEqual(C.parseRoute('#/session/23').name, 'notfound');
  assert.strictEqual(C.parseRoute('#/session/abc').name, 'notfound');
  const p = C.parseRoute('#/luke/10:25-37');
  assert.strictEqual(p.name, 'passage');
  assert.deepStrictEqual(p.ref, { start: [10, 25], end: [10, 37] });
  assert.strictEqual(p.chapterOnly, false);
  assert.strictEqual(C.parseRoute('#/luke/4').chapterOnly, true);
  assert.strictEqual(C.parseRoute('#/luke/10%3A12').ref.start[1], 12);
  assert.deepStrictEqual(C.parseRoute('#/quiz/host/3'), { name: 'quiz-host', q: 3 });
  assert.deepStrictEqual(C.parseRoute('#/quiz/host/done'), { name: 'quiz-host', q: 16 });
  assert.strictEqual(C.parseRoute('#/quiz/host/16').name, 'notfound');
  ['plan', 'notes', 'about', 'quiz'].forEach(n => assert.strictEqual(C.parseRoute('#/' + n).name, n));
});

console.log('\nDates (America/Toronto)');

test('Toronto date rolls over at local midnight, not UTC midnight', () => {
  assert.strictEqual(C.torontoDate(new Date('2026-12-05T04:59:00Z')), '2026-12-04'); // 11:59 pm EST
  assert.strictEqual(C.torontoDate(new Date('2026-12-05T05:00:00Z')), '2026-12-05'); // midnight EST
  assert.strictEqual(C.torontoDate(new Date('2026-12-25T17:00:00Z')), '2026-12-25');
});

test('today’s session is found for before, during, and after the plan', () => {
  assert.deepStrictEqual(Object.assign({}, C.planStatus(SESSIONS, '2026-12-01'), { session: undefined }), { status: 'before', session: undefined });
  assert.strictEqual(C.planStatus(SESSIONS, '2026-12-01').session.n, 1);
  assert.strictEqual(C.planStatus(SESSIONS, '2026-12-04').session.n, 1);
  assert.strictEqual(C.planStatus(SESSIONS, '2026-12-13').session.n, 10);
  assert.strictEqual(C.planStatus(SESSIONS, '2026-12-25').session.n, 22);
  assert.strictEqual(C.planStatus(SESSIONS, '2026-12-26').status, 'after');
  assert.strictEqual(C.planStatus(SESSIONS, '2027-03-01').status, 'after');
});

test('calendar dates format with the correct weekday', () => {
  assert.strictEqual(C.formatDate('2026-12-04'), 'Friday, December 4');
  assert.strictEqual(C.formatDate('2026-12-13'), 'Sunday, December 13');
  assert.strictEqual(C.formatDate('2026-12-25', { year: true }), 'Friday, December 25, 2026');
  assert.strictEqual(C.formatDate('2026-12-25', { short: true }), 'Dec 25');
});

console.log('\nDiscord sharing & notes');

const BASE = 'https://example.org/luke-study/';

test('Copy for Discord produces clean text with title, passage, question, and link', () => {
  const s10 = SESSIONS[9];
  const text = C.discordText(s10, BASE);
  const lines = text.split('\n');
  assert.strictEqual(lines[0], '**The Luke Study — Session 10: The Neighbour Question**');
  assert.strictEqual(lines[1], 'Luke 10:1–11:13 · Sunday, December 13');
  assert.strictEqual(lines[2], '');
  assert.ok(lines[3].startsWith('Opening question: The lawyer asks Jesus who his neighbour is (10:29).'), lines[3]);
  assert.strictEqual(lines[5], 'https://example.org/luke-study/#/session/10');
  assert.ok(!/\[\[|\]\]|\*[a-z]/i.test(text.replace(/^\*\*.*\*\*$/m, '')), 'markup leaked into Discord text');
  assert.ok(!/<[a-z]/i.test(text), 'HTML leaked into Discord text');
});

test('Discord text for every session is free of markup and under Discord’s 2,000-character limit', () => {
  SESSIONS.forEach(s => {
    const t = C.discordText(s, BASE);
    assert.ok(t.length < 2000, 'session ' + s.n + ' length ' + t.length);
    assert.ok(!/\[\[/.test(t) && !/\]\]/.test(t), 'session ' + s.n);
    assert.ok(t.endsWith('#/session/' + s.n));
  });
});

test('a single note copies with its reference and a link to that verse', () => {
  const s10 = SESSIONS[9];
  const note = { id: 'x', sessionN: 10, ref: 'Luke 10:29', body: 'He wants a boundary.\nJesus removes it.', created: 1, updated: 1 };
  assert.strictEqual(C.noteShareText(note, s10, BASE),
    'My note on Luke 10:29 (The Luke Study, Session 10)\n> He wants a boundary.\n> Jesus removes it.\nhttps://example.org/luke-study/#/luke/10:29');
  const sessionNote = { id: 'y', sessionN: 10, ref: null, body: 'Whole-session thought', created: 1, updated: 1 };
  assert.ok(C.noteShareText(sessionNote, s10, BASE).endsWith('#/session/10'));
});

test('Markdown export keeps references, groups by session, and sorts in Luke order', () => {
  const notes = [
    { id: 'b', sessionN: 22, ref: 'Luke 24:41', body: 'Joy and disbelief', created: 3, updated: Date.UTC(2026, 11, 25, 15, 0) },
    { id: 'a', sessionN: 10, ref: 'Luke 10:36', body: 'Became a neighbour', created: 2, updated: Date.UTC(2026, 11, 13, 20, 0) },
    { id: 'c', sessionN: 10, ref: null, body: 'Session-wide thought', created: 1, updated: Date.UTC(2026, 11, 13, 19, 0) }
  ];
  const md = C.notesToMarkdown(notes, SESSIONS, BASE, Date.UTC(2026, 11, 26));
  assert.ok(md.startsWith('# The Luke Study — My notes'));
  assert.ok(md.includes('3 notes'));
  const i10 = md.indexOf('## Session 10: The Neighbour Question (Luke 10:1–11:13)');
  const i22 = md.indexOf('## Session 22:');
  assert.ok(i10 > 0 && i22 > i10, 'sessions out of order');
  assert.ok(md.indexOf('### Session note') < md.indexOf('### Luke 10:36'), 'session note should precede verse notes');
  assert.ok(md.includes('### Luke 24:41'));
  assert.ok(md.includes(BASE + '#/luke/10:36'));
});

test('plainText strips study markup', () => {
  assert.strictEqual(C.plainText('See [[10:25-37]] and [[2:7|the lodging]], *really*.'), 'See 10:25–37 and the lodging, really.');
});

console.log('\nFinal quiz');

test('15 complete questions, four options each, one valid answer', () => {
  assert.strictEqual(QUIZ.length, 15);
  QUIZ.forEach((q, i) => {
    assert.strictEqual(q.options.length, 4, 'q' + (i + 1));
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'q' + (i + 1));
    assert.strictEqual(new Set(q.options).size, 4, 'duplicate options in q' + (i + 1));
    assert.ok(q.q.length > 20 && q.explain.length > 40, 'q' + (i + 1));
  });
});

test('every answer is tied to a real passage in Luke', () => {
  QUIZ.forEach((q, i) => {
    assert.ok(C.parseRef(q.ref), 'q' + (i + 1) + ' ref ' + q.ref);
    C.refsIn(q.explain).forEach(r => assert.ok(r.ref, 'q' + (i + 1) + ' explain ref ' + r.raw));
  });
});

test('quiz spans the whole Gospel: birth, ministry, parables, journey, crucifixion, resurrection', () => {
  const sections = new Set(QUIZ.map(q => q.section));
  ['Birth narratives', 'Ministry in Galilee', 'Parables', 'Journey to Jerusalem', 'The trial and crucifixion', 'Resurrection']
    .forEach(s => assert.ok(sections.has(s), 'missing ' + s));
  const chapters = new Set(QUIZ.map(q => C.parseRef(q.ref).start[0]));
  assert.ok(chapters.has(1) && chapters.has(2) && chapters.has(23) && chapters.has(24));
});

test('correct answers are spread across A–D', () => {
  const counts = [0, 0, 0, 0];
  QUIZ.forEach(q => counts[q.answer]++);
  counts.forEach((c, i) => assert.ok(c >= 2 && c <= 6, 'letter ' + 'ABCD'[i] + ' used ' + c + ' times'));
});

console.log('\n' + passed + ' passed, ' + failed + ' failed\n');
process.exit(failed ? 1 : 0);
