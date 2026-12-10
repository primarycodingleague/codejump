// Repetition in shapes — the Turtle Lab unit that follows Teach Computing Year 4, Programming A: Repetition in shapes
// (lessons/units/tc4a.js, 6 lessons). Every lesson is complete and carries its tc field; every starter opens in the real app
// with its Lesson card; and for every lesson that isn't the project, the intended answer (lessons/builds/tc4a/unit.mjs ANSWERS)
// does what the lesson promises while the bare starter does not — proven by running the Logo in the real Turtle Lab and
// reading back every line the turtle drew and every move it made. The project: an example meets every success criterion and
// the bare starter doesn't.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc4a.js')).href);
const B = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc4a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { STARTERS, ANSWERS, IDS, criteria } = B;
const ONLY_CODE = process.env.TC_CODE === '1'; // just the Logo checks (for working on the unit)

// ───────── the unit's data ─────────
const NAME = 'Repetition in shapes';
const TCC = ['Programming a screen turtle', 'Programming letters', 'Patterns and repeats', 'Using loops to create shapes', 'Breaking things down', 'Creating a program'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
if (!ONLY_CODE) {
  ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${UNIT.filter(Boolean).length})`);
  ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
  const words = /Scratch|ScratchJr|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot|Turtle Academy|TurtleAcademy|FMSLogo|FMS Logo|J2Logo|Tilly|Driftwood/;
  UNIT.forEach((l, i) => {
    if (!l) return;
    l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
    const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
    ok(l.id.startsWith(`tc4a-${m}-`) && l.unit === `${NAME} · Block 1 · Lesson ${m}` && l.years === 'Year 4' && l.ks === 'ks2' && l.type === 'turtle' && l.tool === 'Turtle Lab (typed Logo)' && l.minutes === 60,
      `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, ${l.tool}, 60 minutes`);
    ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s))
      && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && /^We are learning to /.test(l.objective) && l.summary && l.need.length && l.title,
      `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps)`);
    ok(l.curriculum.length && l.curriculum.every(k => ['design', 'ssr', 'reason', 'data'].includes(k)), `${l.id}: Key Stage 2 curriculum keys (${l.curriculum})`);
    ok(l.tc && l.tc.year === 4 && l.tc.unit === 'Programming A: Repetition in shapes' && l.tc.lesson === m && l.tc.title === TCC[i], `${l.id}: follows Year 4 ${l.tc && l.tc.unit}, lesson ${m}: ${l.tc && l.tc.title}`);
    ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
    const { tc, ...rest } = l;
    ok(!words.test(JSON.stringify(rest)) && !words.test(STARTERS[l.id]) && !/[\u{1F000}-\u{1FFFF}☀-➿]/u.test(JSON.stringify(rest)), `${l.id}: no other product’s names and no emoji`);
    ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
    ok(STARTERS[l.id] && ANSWERS[l.id] && ANSWERS[l.id] !== STARTERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: starter program, answer and build file`);
  });
  const last = UNIT[5] || {}, slideCrit = ((last.slides || []).find(s => s.t === 'Success criteria') || {}).b || [];
  ok(/^Project/.test(last.title || '') && criteria.length === 4 && slideCrit.join('|') === criteria.join('|') && criteria.every(c => STARTERS[IDS[5]].includes(';   ' + c[0].toLowerCase() + c.slice(1))),
    'lesson 6 is a design-and-make project, with the same success criteria on its slide and in its starter');
}

// ───────── geometry on what the turtle drew ─────────
const near = (s, x, y) => { const dx = s.x2 - s.x1, dy = s.y2 - s.y1, L = dx * dx + dy * dy; let t = L ? ((x - s.x1) * dx + (y - s.y1) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(s.x1 + t * dx - x, s.y1 + t * dy - y); };
const inked = (segs, x, y, d = 2.5) => segs.some(s => near(s, x, y) <= d);
const pts = (x1, y1, x2, y2, step = 3) => { const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / step)), a = []; for (let i = 0; i <= n; i++) a.push([x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n]); return a; };
const covers = (segs, x1, y1, x2, y2) => pts(x1, y1, x2, y2).every(([x, y]) => inked(segs, x, y));
const rect = (segs, x, y, w, h) => covers(segs, x, y, x + w, y) && covers(segs, x + w, y, x + w, y + h) && covers(segs, x + w, y + h, x, y + h) && covers(segs, x, y + h, x, y);
const inkIn = (segs, x1, y1, x2, y2) => segs.some(s => pts(s.x1, s.y1, s.x2, s.y2, 1).some(([x, y]) => x > x1 && x < x2 && y > y1 && y < y2));
const col = (r, c) => r.segs.filter(s => s.c === c);
const C = { red: '#e53935', blue: '#1e88e5', gold: '#c9a227', brown: '#6d4c41', purple: '#8e24aa', black: '#000000' };
const done1 = r => /Done/.test(r.status);
const pieces = segs => { let n = 0, p = null; for (const s of segs) { if (!p || Math.hypot(s.x1 - p.x2, s.y1 - p.y2) > 0.5 || s.c !== p.c) n++; p = s; } return n; };
const plain = code => code.replace(/;[^\n]*/g, '');
const count = (code, re) => (plain(code).match(re) || []).length;

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const { ctx, page } = await openApp(b, site.url, { errors });
await page.evaluate(() => {
  // Run a Logo program in the real Turtle Lab and record every line drawn and every move (pen up or down).
  window.LOGO = async code => {
    const segs = [], moves = [], oLine = turtleDrawLine, oMove = turtleMove;
    turtleDrawLine = function (x1, y1, x2, y2) { segs.push({ x1, y1, x2, y2, c: turtle.color, w: turtle.size }); return oLine.apply(this, arguments); };
    turtleMove = function* (d) { moves.push({ d, h: ((turtle.h % 360) + 360) % 360, x: turtle.x, y: turtle.y, c: turtle.color, pen: turtle.pen }); yield* oMove(d); };
    try {
      const ta = document.getElementById('turtle-code'); ta.value = code; turtleSpeed = 10; turtleRun();
      for (let i = 0; i < 1500 && turtleRunning; i++) await new Promise(r => setTimeout(r, 20));
    } finally { turtleDrawLine = oLine; turtleMove = oMove; }
    const r = v => Math.round(v * 1000) / 1000;
    return { status: document.getElementById('turtle-status').textContent.trim(), x: r(turtle.x), y: r(turtle.y), h: r(((turtle.h % 360) + 360) % 360), segs, moves };
  };
});
await page.evaluate(() => startNewTurtle('ks2'));
const run = code => page.evaluate(c => LOGO(c), code);
const both = async id => [await run(STARTERS[id]), await run(ANSWERS[id])];
const sum = r => JSON.stringify({ status: r.status, x: r.x, y: r.y, h: r.h, segs: r.segs.length });

{ // 1 First commands: fd 150, rt 90, fd 200 passes through the gold square and stops on the purple one; accuracy matters
  const id = IDS[0], [s, a] = await both(id);
  const good = r => { const red = col(r, C.red); return done1(r) && covers(red, 0, 0, 0, 150) && covers(red, 0, 150, 200, 150) && Math.hypot(r.x - 200, r.y - 150) < 8; };
  const gold = r => inkIn(col(r, C.red), -10, 140, 10, 160);
  const noSpace = await run(ANSWERS[id].replace('fd 150', 'fd150')), typo = await run(ANSWERS[id].replace('\nrt 90\nfd 200', '\nrihgt 90\nfd 200')), nine = await run(ANSWERS[id].replace('\nrt 90\nfd 200', '\nrt 9\nfd 200'));
  const longWords = await run(ANSWERS[id].replace('fd 150\nrt 90\nfd 200', 'forward 150\nright 90\nforward 200'));
  ok(good(a) && gold(a) && !good(s) && !gold(s) && Math.abs(s.y - 100) < 1e-6, 'First commands: the answer’s red line goes through the gold square and stops on the purple one; the starter stops two squares up ' + sum(a) + sum(s));
  ok(/understand/.test(noSpace.status) && /fd150/.test(noSpace.status) && /understand/.test(typo.status) && /rihgt/.test(typo.status) && !good(nine) && done1(nine) && good(longWords),
    `First commands: fd150 and a misspelt command each stop with a message (“${noSpace.status}”), rt 9 misses the purple square, and the full words forward and right work too`);
  const back = await run(ANSWERS[id] + 'bk 200\nlt 90\n');
  ok(done1(back) && Math.hypot(back.x, back.y - 150) < 1e-6 && back.h === 0, 'First commands: bk 200 and lt 90 take the turtle back to the gold square, facing up again');
}
{ // 2 Letters: L, then pen up to move along, then T from its algorithm; without pu a line joins the letters
  const id = IDS[1], [s, a] = await both(id);
  const L = r => covers(col(r, C.blue), -150, 100, -150, -100) && covers(col(r, C.blue), -150, -100, -50, -100);
  const Tt = r => covers(col(r, C.blue), 100, -100, 100, 100) && covers(col(r, C.blue), 50, 100, 150, 100);
  const gap = r => inkIn(r.segs, -45, -120, 45, 120);
  const noPu = await run(ANSWERS[id].replace('pu\nfd 150\nlt 90\npd\n', 'fd 150\nlt 90\n'));
  const noPd = await run(ANSWERS[id].replace('lt 90\npd\n', 'lt 90\n'));
  ok(done1(a) && L(a) && Tt(a) && !gap(a) && pieces(a.segs) === 2 && L(s) && !Tt(s) && done1(s), 'Letters: the answer draws the L and the T as two separate letters; the starter has only the L ' + sum(a));
  ok(L(noPu) && Tt(noPu) && gap(noPu) && L(noPd) && !Tt(noPd), 'Letters: without pu a line joins the two letters, and without pd the T is never drawn');
  ok(count(ANSWERS[id], /\b(setxy|repeat)\b/g) === 1 && count(STARTERS[id], /\bsetxy\b/g) === 1, 'Letters: the pupil’s part uses only fd, bk, lt, rt, pu and pd');
}
{ // 3 The long way and the short way: one repeat line draws the same square; repeat 6 finishes the staircase
  const id = IDS[2], [s, a] = await both(id);
  const square = r => rect(col(r, C.blue), -250, -60, 120, 120) && col(r, C.blue).every(q => Math.max(q.x1, q.x2) < -129 && Math.min(q.x1, q.x2) > -251);
  const steps = r => { let n = 0; for (let k = 0; k < 10; k++) { const x = -50 + 40 * k, y = -150 + 40 * k; if (covers(col(r, C.red), x, y, x, y + 40) && covers(col(r, C.red), x, y + 40, x + 40, y + 40)) n++; } return n; };
  const len = code => plain(code).split('\n').filter(x => x.trim()).length;
  ok(done1(a) && done1(s) && square(a) && square(s) && JSON.stringify(col(a, C.blue)) === JSON.stringify(col(s, C.blue)), 'The long way and the short way: repeat 4 [fd 120 rt 90] draws exactly the same square as the starter’s eight lines');
  ok(steps(a) === 6 && steps(s) === 2 && Math.hypot(a.x - 190, a.y - 90) < 1e-6, `The long way and the short way: the loop draws a staircase of 6 steps; the starter draws 2 — ${steps(a)} steps`);
  ok(count(STARTERS[id], /\brepeat\b/g) === 0 && count(ANSWERS[id], /\brepeat\b/g) === 2 && len(ANSWERS[id]) === len(STARTERS[id]) - 14, `The long way and the short way: the answer is 14 lines shorter (${len(STARTERS[id])} → ${len(ANSWERS[id])})`);
  const three = await run(ANSWERS[id].replace('repeat 6 [', 'repeat 3 [')), eight = await run(ANSWERS[id].replace('repeat 4 [', 'repeat 8 ['));
  ok(steps(three) === 3 && square(eight) && col(eight, C.blue).length === 2 * col(a, C.blue).length, 'The long way and the short way: changing the count to 3 draws 3 steps; repeat 8 draws the square twice over, with nothing new to see');
}
{ // 4 Loops for shapes: the right count and turn close a triangle, a hexagon and an octagon
  const id = IDS[3], [s, a] = await both(id);
  // a regular closed shape of n sides in that colour: n equal pen-down moves that end where they began, after one full turn
  const shape = (r, c, n) => { const m = r.moves.filter(q => q.c === c && q.pen); if (m.length !== n) return false; const z = m[n - 1], t = z.h * Math.PI / 180;
    const turn = m.slice(1).reduce((sum, q, i) => sum + ((q.h - m[i].h + 360) % 360), 0) * n / (n - 1); // n − 1 turns between n sides
    return m.every(q => Math.abs(q.d - m[0].d) < 1e-9) && Math.hypot(z.x + z.d * Math.sin(t) - m[0].x, z.y + z.d * Math.cos(t) - m[0].y) < 0.01 && Math.abs(turn - 360) < 0.01; };
  const three = r => [shape(r, C.red, 3), shape(r, C.blue, 6), shape(r, C.purple, 8)];
  ok(done1(a) && three(a).every(Boolean) && done1(s) && three(s).every(x => !x), 'Loops for shapes: the answer draws a closed triangle, hexagon and octagon; none of the starter’s three loops does — ' + three(a) + ' / ' + three(s));
  const A = ANSWERS[id];
  const t1 = await run(A.replace('repeat 3 [fd 100 rt 120]', 'repeat 3 [fd 100 rt 90]')), t2 = await run(A.replace('repeat 6 [', 'repeat 4 [')), t3 = await run(A.replace('repeat 8 [fd 50 rt 45]', 'repeat 8 [fd 50 rt 90]'));
  ok(three(t1).join() === 'false,true,true' && three(t2).join() === 'true,false,true' && three(t3).join() === 'true,true,false', 'Loops for shapes: each shape needs its own fix (the turn, the count, both) — leaving one bug in breaks only that shape');
  const more = async (n, t) => { const r = await run(`setpencolor "red repeat ${n} [fd 30 rt ${t}]`); return shape(r, C.red, n); };
  ok(await more(5, 72) && await more(10, 36) && await more(36, 10) && !(await more(5, 60)), 'Loops for shapes: the rule turn = 360 ÷ sides closes a pentagon (72), a decagon (36) and a 36-sided shape (10); a turn of 60 does not close a pentagon');
  ok(plain(STARTERS[id]).split('\n').filter((x, i) => x !== plain(A).split('\n')[i]).length === 3, 'Loops for shapes: the answer changes only the three loop lines');
}
{ // 5 Parts with names: triangle and house procedures, and house called four times in a loop
  const id = IDS[4], [s, a] = await both(id);
  const house = (r, x) => rect(r.segs, x, -100, 80, 80) && inked(r.segs, x + 40, -20 + 69.28) && inked(r.segs, x + 20, -20 + 34.64) && inked(r.segs, x + 60, -20 + 34.64);
  const houses = r => [0, 1, 2, 3, 4].filter(k => house(r, -250 + 120 * k)).length;
  const A = plain(ANSWERS[id]), body = n => (A.match(new RegExp('\\bto\\s+' + n + '\\b([\\s\\S]*?)\\bend\\b')) || [])[1] || '';
  ok(done1(a) && houses(a) === 4 && done1(s) && houses(s) === 0 && rect(s.segs, -250, -100, 80, 80) && pieces(s.segs) === 1, `Parts with names: the answer draws a street of 4 houses, each a square with a triangle roof; the starter draws one square — ${houses(a)} houses`);
  ok(count(STARTERS[id], /\bto\b/g) === 1 && count(A, /\bto\b/g) === 3 && /\bsquare\b/.test(body('house')) && /\btriangle\b/.test(body('house')) && /repeat\s+4\s*\[\s*house\b/.test(A) && count(A, /\bhouse\b/g) === 2,
    'Parts with names: the answer names three parts (square, triangle, house), house calls the other two, and a loop calls house 4 times');
  const sides = a.moves.filter(q => q.pen && q.d === 80).length; // each house: 4 for the square, 1 up the wall, 3 for the roof
  const lost = await run(ANSWERS[id].replace('  lt 30 bk 80\n', '')), noEnd = await run(ANSWERS[id].replace('  repeat 3 [fd 80 rt 120]\nend\n', '  repeat 3 [fd 80 rt 120]\n'));
  ok(sides === 4 * 8 && houses(lost) < 4 && !done1(noEnd), `Parts with names: the computer calls square and triangle 4 times each (${sides} lines of 80); a house that does not go back to its start spoils the street; a missing end gives a message (“${noEnd.status}”)`);
}
{ // 6 Project: wrapping paper — an example meets every success criterion, the bare starter doesn't
  const id = IDS[5], [s, a] = await both(id);
  const crit = (code, r) => { const c = plain(code.split('Your wrapping paper starts here')[1] || ''), mine = r.segs.filter(q => q.c !== C.black);
    const counts = new Set((c.match(/\brepeat\s+\d+/g) || []).map(x => x.replace(/\D+/, '')));
    return [done1(r) && count(c, /\brepeat\b/g) >= 2 && counts.size >= 2, pieces(mine) >= 8, new Set(mine.map(q => q.c)).size >= 2,
      mine.length > 0 && mine.every(q => [q.x1, q.x2, q.y1, q.y2].every(v => Math.abs(v) <= 280))]; };
  const ca = crit(ANSWERS[id], a), cs = crit(STARTERS[id], s);
  ok(ca.every(Boolean) && cs.every(x => !x) && done1(s) && rect(col(s, C.black), -280, -280, 560, 560), `Project — wrapping paper: an example meets all four success criteria (${ca}); the bare starter (just the edge of the paper) meets none (${cs})`);
  const mine = a.segs.filter(q => q.c !== C.black), sq = k => rect(col(a, C.red), -240 + 120 * (k % 4), 180 - 110 * Math.floor(k / 4), 40, 40);
  ok(pieces(mine) === 32 && Array.from({ length: 16 }, (_, k) => sq(k)).every(Boolean) && col(a, C.blue).length > 0, 'Project — wrapping paper: the example is 4 rows of 4 red squares and 4 blue triangles (32 shapes)');
  const off = await run(ANSWERS[id].replace('repeat 4 [\n    setpencolor', 'repeat 6 [\n    setpencolor')), one = await run(STARTERS[id] + 'setpencolor "red\nrepeat 4 [fd 40 rt 90]\n');
  ok(!crit(ANSWERS[id], off)[3] && crit(ANSWERS[id], off)[1] && !crit(STARTERS[id] + 'setpencolor "red\nrepeat 4 [fd 40 rt 90]\n', one).slice(0, 3).some(Boolean), 'Project — wrapping paper: rows that are too long run off the paper, and one square alone is not yet a pattern');
}
// ── every starter opens in the real app with its Lesson card, and Next lesson follows the unit ──
if (!ONLY_CODE) {
  for (const l of UNIT) {
    if (!l) continue;
    await page.evaluate(id => { clearDirty(); lessonOpenStarter(id); }, l.id); // not returned: a big starter’s promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id && projectType === 'turtle', l.id, { timeout: 30000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 10000 }).catch(() => {});
    const st = await page.evaluate(() => ({ card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.querySelector('#lesson-guide')?.textContent || '',
      code: document.getElementById('turtle-code').value }));
    ok(st.card && st.title.includes(l.title) && st.code === STARTERS[l.id], `${l.id}: the starter opens in the Turtle Lab with its Lesson card and the unit’s program`);
    const r = await run(st.code);
    ok(done1(r), `${l.id}: the starter runs without an error (${r.status})`);
  }
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)).next; return n.length ? n[0].id : ''; }), UNIT.map(l => l.id));
  ok(chain.slice(0, -1).join() === IDS.slice(1).join(), 'Next lesson goes through the unit in order: ' + chain.slice(0, 5).join(' → '));
}
await ctx.close(); await b.close(); site.close();
ok(!errors.length, 'no page errors: ' + errors.join(' | '));
done();
