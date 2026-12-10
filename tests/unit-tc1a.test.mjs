// Moving a robot — the Key Stage 1 unit that follows Teach Computing Year 1, Programming A (lessons/units/tc1a.js, 6 lessons).
// Every lesson is complete and carries its `tc` link; every starter opens in the real app (picture-block editor) with its
// Lesson card and the Next lesson button walks the unit in order; and for lessons 1–5 the intended answer
// (lessons/builds/tc1a/unit.mjs ANSWERS) does what the lesson promises while the bare starter does not. Lesson 6 is the
// project: the starter fails the success criteria, the example meets them and both of its programs run to the picnic rug.
// The four floor-robot picture blocks (fwd, back, qR, qL) are checked one at a time in lesson 1.
// TC1A_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc1a.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc1a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC1A_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc1a-1-meet', 'tc1a-2-directions', 'tc1a-3-line', 'tc1a-4-turns', 'tc1a-5-plan', 'tc1a-6-routes'];
const TC_TITLES = ['Buttons', 'Directions', 'Forwards and backwards', 'Four directions', 'Getting there', 'Routes'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id)})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['alg', 'debug1', 'predict', 'create1'];
const OTHER = /Scratch|ScratchJr|Bee-?Bot|Blue-?Bot|Pro-?Bot|Roamer|Code-?a-?pillar|Cubetto|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
const words = s => String(s).split(/\s+/).filter(Boolean).length;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [], tc = l.tc || {};
  const text = JSON.stringify(Object.assign({}, l, { tc: null }));
  ok(l.unit === `Moving a robot · Block 1 · Lesson ${m}` && l.years === 'Year 1' && l.ks === 'ks1' && l.type === 'stage' && l.minutes === 60 && l.tool === 'Picture blocks (Stage)',
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, 60 minutes, ${l.tool}`);
  ok(tc.year === 1 && tc.unit === 'Programming A: Moving a robot' && tc.lesson === m && tc.title === TC_TITLES[i], `${l.id}: follows Teach Computing Year 1 ${tc.unit}, lesson ${tc.lesson} “${tc.title}”`);
  ok(mins === 60 && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) && /^We are learning to /.test(l.objective) && l.words.length >= 2 &&
    l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length, `${l.id}: complete (plan ${mins} min, ${l.success.length} I can)`);
  const longest = Math.max(...l.steps.map(s => words(s.d)));
  ok(l.steps.length >= 4 && l.steps.length <= 8 && l.steps.every(s => s.t && s.d && words(s.t) <= 4) && longest <= 22, `${l.id}: ${l.steps.length} short pupil steps for five to seven year olds (longest ${longest} words)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks1 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHER.test(text) && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s names and no emoji (outside the tc field)`);
  ok(/floor robot/.test(l.need.join(' ')) && /Teach Computing (unit|lesson)[^.]*floor robot/.test(l.need.join(' ') + l.plan.map(p => p.html).join(' ')) && /on (the )?screen/.test(text),
    `${l.id}: the plan says that Teach Computing uses a floor robot, that this lesson is on screen, and where real robots fit`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && !!T.PLACES[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer, its places and a build file`);
});
ok(UNIT[5] && /^Project/.test(UNIT[5].title) && T.criteria('tc1a-6-routes', []).length === 4 && T.criteria('tc1a-6-routes', []).every(c => !c.ok), 'lesson 6 is the design-and-make project, with four success criteria');
ok(UNIT[5] && T.criteria('tc1a-6-routes', []).every(c => (UNIT[5].slides || []).some(s => (s.b || []).includes(c.text))), 'the project’s success criteria are on its slides, word for word');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');

// reading a program without running it (the project's criteria use this)
{
  const P = T.PLACES['tc1a-6-routes'], f = (t, n) => ({ t, n }), flag = { t: 'flag' };
  const c = pages => T.criteria('tc1a-6-routes', pages).map(x => x.ok).join();
  const A = [flag, f('fwd', 4), f('qR', 1), f('fwd', 4)], B = [flag, f('qR', 1), f('fwd', 4), f('qL', 1), f('fwd', 4)];
  const wet = [flag, f('fwd', 2), f('qR', 1), f('fwd', 4), f('qL', 1), f('fwd', 2)], arrows = [flag, f('right', 4), f('up', 4)];
  const loop = [flag, { t: 'repeat', n: 2, body: [f('fwd', 2)] }, f('qR', 1), { t: 'repeat', n: 4, body: [f('fwd', 1)] }];
  ok(T.trace([A], P.start).end.join() === P.rug.join() && T.trace([B], P.start).end.join() === P.rug.join() && T.trace([B], P.start).turns === 0 && T.trace([A], P.start).turns === 1,
    'reading a program: both example routes end on the picnic rug square');
  ok(c([{ Digby: [A] }, { Digby: [B] }]) === 'true,true,true,true' && c([{ Digby: [A] }, { Digby: [A] }]) === 'true,true,false,true' && c([{ Digby: [A] }, { Digby: [[flag]] }]) === 'true,false,false,false',
    'project criteria: two different dry routes pass; the same route twice is not “different ways”; an empty page 2 fails');
  ok(c([{ Digby: [A] }, { Digby: [wet] }]) === 'true,true,true,false' && c([{ Digby: [loop] }, { Digby: [arrows] }]) === 'true,true,true,true',
    'project criteria: a route through the pond is spotted; a route with a repeat and one with arrow blocks count too');
}

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    answer(a) { for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).ks1 = JSON.parse(JSON.stringify(p)); },
    // set Digby's program, press GO, let it finish, read where he is and every square he drove over, then press STOP
    drive(scripts, frames) {
      const d = TT.sp('Digby'); if (scripts) d.ks1 = JSON.parse(JSON.stringify(scripts));
      const sq = s => Math.round((s.x - 24) / 48) + ',' + Math.round((s.y - 19) / 38), seen = [sq(d)];
      stageStart();
      for (let f = 0; f < (frames || 240); f++) { stageFrame(); if (seen[seen.length - 1] !== sq(d)) seen.push(sq(d)); }
      const out = { x: d.x, y: d.y, dir: ((d.dir % 360) + 360) % 360, sq: sq(d), seen, exact: Math.abs(d.x - Math.round(d.x)) < 1e-6 && (d.x - 24) % 48 === 0 && (d.y - 19) % 38 === 0, busy: stFibers.length };
      stageStop();
      out.home = d.x + ',' + d.y + ',' + d.dir;
      return out;
    }
  };
};
const state = page => page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
  names: stageState.sprites.map(s => s.name), pages: (stageState.pages || []).length, ui: document.body.classList.contains('ks1-mode'),
  d: (s => ({ x: s.x, y: s.y, dir: s.dir, vec: !!(s.costumes[0] && s.costumes[0].vec), ks1: s.ks1 }))(stageState.sprites[0]),
  bd: (stageState.backdrops || []).map(b => b.name + (b.vec ? '' : '?')).join(),
  blocks: ['fwd', 'back', 'qR', 'qL'].every(t => KS1_BLOCKS[t] && KS1_BLOCKS[t].cat === 'motion'),
  next: lessonActive && lessonsMod ? lessonNeighbours(lessonsMod.lesson(lessonActive.id)).next.map(l => l.id) : null }));
// open a lesson: the first from the library, each later one with the Lesson card's Next lesson button (viaNext)
async function open(page, id, viaNext) {
  if (BUILD) await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]);
  else {
    await page.evaluate(([id, viaNext]) => { try { stageStop(); } catch (e) {} clearDirty(); window.__lsOpen = viaNext ? lessonGoNext() : lessonOpenStarter(id); }, [id, viaNext]); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(n => projectType === 'stage' && stageState && keyStage === 'ks1' && stageState.pages && stageState.pages.length === n && stageState.sprites.length === 1, T.SPECS[id].pages || 1, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return state(page);
}
const sq = p => p.join(), pxOf = p => T.cell(p[0], p[1]).join();
const drive = (page, scripts, frames) => page.evaluate(([s, f]) => TT.drive(s, f), [scripts || null, frames || 0]);

const CHECKS = {
  // 1 · one command at a time: each of the four blocks does its own job, and STOP sends Digby back to the start
  'tc1a-1-meet': async (page, a) => {
    const P = T.PLACES['tc1a-1-meet'], home = pxOf(P.start) + ',0';
    const bare = await drive(page);
    ok(bare.sq === sq(P.start) && bare.dir === 0 && bare.seen.length === 1, 'Meet Digby: in the starter the program is only a flag, so GO moves nothing ' + JSON.stringify(bare.sq));
    const r = {};
    for (const t of Object.keys(T.COMMANDS)) r[t] = await drive(page, [[{ t: 'flag' }, { t, n: 1 }]]);
    const want = t => sq([P.start[0] + T.COMMANDS[t].dc, P.start[1] + T.COMMANDS[t].dr]) + '/' + ((T.COMMANDS[t].turn * 90 + 360) % 360);
    ok(Object.keys(r).every(t => r[t].sq + '/' + r[t].dir === want(t) && r[t].exact && !r[t].busy), 'Meet Digby: forwards = one square ahead, backwards = one square behind (still facing the same way), quarter turn right and left turn on the spot ' +
      JSON.stringify(Object.fromEntries(Object.entries(r).map(([t, v]) => [t, v.sq + '/' + v.dir]))));
    ok(Object.values(r).every(v => v.home === home), 'Meet Digby: STOP sends Digby back to his start square, facing up, after every command');
    const ans = await drive(page, a.sprites.Digby), back1 = await drive(page, [[{ t: 'flag' }, { t: 'back', n: 1 }]]);
    ok(ans.sq === sq(P.yellow) && back1.sq === sq(P.blue), 'Meet Digby: the forwards block puts Digby on the yellow square (and backwards on the blue one) ' + JSON.stringify([ans.sq, back1.sq]));
    const two = await drive(page, [[{ t: 'flag' }, { t: 'fwd', n: 2 }]]), spin = await drive(page, [[{ t: 'flag' }, { t: 'qR', n: 4 }, { t: 'fwd', n: 1 }]]);
    ok(two.sq === sq([P.start[0], P.start[1] - 2]) && spin.sq === sq(P.yellow) && spin.dir === 0 && spin.exact, 'Meet Digby: the number on a block is how many squares; four quarter turns face the front again ' + JSON.stringify([two.sq, spin.sq, spin.dir]));
  },
  // 2 · directions: the starter stops at the corner facing the rug; one more direction reaches it
  'tc1a-2-directions': async (page, a) => {
    const P = T.PLACES['tc1a-2-directions'], before = await drive(page), after = await drive(page, a.sprites.Digby);
    ok(before.sq === sq(P.corner) && before.dir === 90, 'Follow my directions: the starter (forwards 2, quarter turn right) stops two squares up, facing the picnic rug ' + JSON.stringify([before.sq, before.dir]));
    ok(after.sq === sq(P.rug) && after.exact && after.seen.join(' ') === '7,10 7,9 7,8 8,8 9,8 10,8', 'Follow my directions: one more direction, forwards 3, takes Digby to the red square by the rug ' + JSON.stringify(after.seen));
  },
  // 3 · forwards and backwards: to the apple tree and back past the start to the shed; every run starts from the same square
  'tc1a-3-line': async (page, a) => {
    const P = T.PLACES['tc1a-3-line'], before = await drive(page), after = await drive(page, a.sprites.Digby);
    ok(before.sq === sq([P.start[0], P.start[1] - 2]) && !before.seen.includes(sq(P.tree)), 'Forwards and backwards: the starter goes forwards 2 and stops short of the tree ' + JSON.stringify(before.sq));
    ok(after.seen.includes(sq(P.tree)) && after.sq === sq(P.shed) && after.dir === 0 && after.exact && after.seen.indexOf(sq(P.tree)) === 4, 'Forwards and backwards: forwards 4 reaches the apple tree, then backwards 6 ends at the shed, still facing up ' + JSON.stringify(after.seen));
    const again = await page.evaluate(([s, home]) => {
      const d = TT.sp('Digby'); d.ks1 = s; const at = () => Math.round((d.y - 19) / 38);
      stageStart(); for (let f = 0; f < 60; f++) stageFrame(); const one = at();
      stageStart(); for (let f = 0; f < 60; f++) stageFrame(); const twice = at(); // GO again without STOP: he still sets off from the start square
      stageStop(); stageStop(); const stopped = at();
      d.x = home[0]; d.y = home[1]; d.dir = 0;
      stageStart(); for (let f = 0; f < 60; f++) stageFrame(); const fresh = at(); stageStop();
      return { one, twice, stopped, fresh, home: at() };
    }, [[[{ t: 'flag' }, { t: 'fwd', n: 2 }]], T.cell(...P.start)]);
    ok(again.one === P.start[1] - 2 && again.twice === P.start[1] - 2 && again.stopped === P.start[1] && again.fresh === P.start[1] - 2 && again.home === P.start[1],
      'Forwards and backwards: every run starts from the start square, even GO twice without STOP, so the same program always ends in the same place ' + JSON.stringify(again));
  },
  // 4 · turns: the answer reaches the pond; the program pupils predict ends at the shed; the stretch route reaches the house
  'tc1a-4-turns': async (page, a) => {
    const P = T.PLACES['tc1a-4-turns'], Q = T.PREDICT['tc1a-4-turns'], before = await drive(page);
    const turn = await drive(page, [[{ t: 'flag' }, { t: 'fwd', n: 2 }, { t: 'qR', n: 1 }]]), short = await drive(page, [[{ t: 'flag' }, { t: 'fwd', n: 2 }, { t: 'qR', n: 1 }, { t: 'fwd', n: 1 }]]);
    const after = await drive(page, a.sprites.Digby), shed = await drive(page, Q.shed), house = await drive(page, Q.house);
    ok(before.sq === sq([P.start[0], P.start[1] - 2]) && turn.sq === before.sq && turn.dir === 90 && short.sq !== sq(P.pond), 'Turn and go: the starter goes forwards 2; a quarter turn right changes the way Digby faces, not his square; forwards 1 stops short of the pond ' + JSON.stringify([before.sq, turn.dir, short.sq]));
    ok(after.sq === sq(P.pond) && after.dir === 90 && after.exact, 'Turn and go: forwards 2, quarter turn right, forwards 3 reaches the blue square by the pond ' + JSON.stringify(after.seen));
    ok(shed.sq === sq(P.shed) && shed.dir === 270 && house.sq === sq(P.house), 'Turn and go: the program to predict (forwards 2, quarter turn left, forwards 2) ends at the shed; the stretch route reaches the house ' + JSON.stringify([shed.sq, shed.dir, house.sq]));
    ok([Q.shed, Q.house, a.sprites.Digby].every(s => s[0].length - 1 <= 4), 'Turn and go: every program in the lesson has at most four commands');
  },
  // 5 · plan: a route to every place on the town mat; the empty starter goes nowhere
  'tc1a-5-plan': async (page, a) => {
    const P = T.PLACES['tc1a-5-plan'], R = T.ROUTES['tc1a-5-plan'], before = await drive(page), got = {};
    for (const place of Object.keys(R)) { const r = await drive(page, R[place]); got[place] = r.sq + (r.exact ? '' : '?') + (T.trace(R[place], P.start).end.join() === r.sq ? '' : ' (read differently)'); }
    const after = await drive(page, a.sprites.Digby), bug = await drive(page, [[{ t: 'flag' }, { t: 'fwd', n: 2 }, { t: 'qL', n: 1 }, { t: 'fwd', n: 3 }]]);
    ok(before.sq === sq(P.start) && before.seen.length === 1, 'Plan it, then drive it: the starter has no commands yet, so Digby stays on the start square');
    ok(Object.keys(R).length === 4 && Object.keys(R).every(p => got[p] === sq(P[p])), 'Plan it, then drive it: the planned route to each place (shop, tree, house, pond) stops on its coloured square ' + JSON.stringify(got));
    ok(after.sq === sq(P.house) && bug.sq !== sq(P.tree), 'Plan it, then drive it: the example program reaches the house; the teacher’s wrong-turn program misses the tree and needs debugging ' + JSON.stringify([after.sq, bug.sq]));
  },
  // 6 · the project: two pages, two different programs, the same place
  'tc1a-6-routes': async (page, a) => {
    const P = T.PLACES['tc1a-6-routes'];
    const progs = () => page.evaluate(() => stageState.pages.map(p => Object.fromEntries(p.sprites.map(s => [s.name, s.ks1 || []]))));
    const start = T.criteria('tc1a-6-routes', await progs());
    const same = await page.evaluate(() => stageState.pages.map(p => p.sprites.map(s => s.name + '@' + s.x + ',' + s.y + ',' + s.dir).join()).join(' | '));
    ok(same === `Digby@${pxOf(P.start)},0 | Digby@${pxOf(P.start)},0`, 'Project: two ways to the picnic — both pages have the same mat and their own Digby on the start square ' + same);
    const runs = [];
    for (let i = 0; i < 2; i++) {
      runs.push(await page.evaluate(([i, s]) => { ks1SwitchPage(i); const r = TT.drive(s); r.page = stageState.pageIdx; r.shown = document.querySelectorAll('#ks1-pages .ks1-page.sel .ks1-pnum')[0]?.textContent; return r; }, [i, a.pages[i].Digby]));
    }
    const end = T.criteria('tc1a-6-routes', await progs()), wet = new Set(P.water.map(sq));
    ok(!start.some(c => c.ok) && end.every(c => c.ok), 'Project: two ways to the picnic — the starter meets none of the success criteria, the example meets them all ' + JSON.stringify({ start: start.map(c => c.ok), end: end.map(c => c.ok) }));
    ok(runs.every((r, i) => r.page === i && r.shown === String(i + 1) && r.sq === sq(P.rug) && r.exact && !r.seen.some(q => wet.has(q))) && runs[0].seen.join(' ') !== runs[1].seen.join(' '),
      'Project: two ways to the picnic — in the real engine the two programs drive two different dry routes to the red square by the rug ' + JSON.stringify(runs.map(r => r.seen.join(' '))));
    ok(runs.every((r, i) => T.trace(a.pages[i].Digby, P.start).cells.map(sq).join(' ') === r.seen.join(' ')), 'Project: two ways to the picnic — reading the programs gives the same squares as running them');
    const through = await page.evaluate(s => { ks1SwitchPage(0); return TT.drive(s); }, [[{ t: 'flag' }, { t: 'fwd', n: 2 }, { t: 'qR', n: 1 }, { t: 'fwd', n: 4 }, { t: 'qL', n: 1 }, { t: 'fwd', n: 2 }]]);
    ok(through.sq === sq(P.rug) && through.seen.some(q => wet.has(q)), 'Project: two ways to the picnic — a short cut across the middle really does cross the pond squares ' + JSON.stringify(through.seen));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (let i = 0; i < IDS.length; i++) {
    const id = IDS[i], l = UNIT[i], S = T.SPECS[id];
    if (!l) continue;
    const o = await open(page, id, i > 0);
    ok(o.ks === 'ks1' && o.ui && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the picture-block editor with its Lesson card${i > 0 && !BUILD ? ', by Next lesson' : ''} (${o.names.join(', ')})`);
    ok(o.names.join() === 'Digby' && o.pages === (S.pages || 1) && o.d.vec && o.bd === S.backdrops.map(x => x.name).join() && o.blocks,
      `${id}: the starter has Digby (our own drawing), its mat (${o.bd}) and ${o.pages} page${o.pages > 1 ? 's' : ''}; the four robot blocks are in the Move tab`);
    ok(o.d.x + ',' + o.d.y === pxOf(T.PLACES[id].start) && o.d.dir === 0 && JSON.stringify(o.d.ks1) === JSON.stringify(S.sprites[0].ks1), `${id}: Digby is on his start square facing up the screen, with the starter program (${o.d.ks1[0].map(x => x.t + (x.n || '')).join(' ')})`);
    if (!BUILD) ok((o.next || []).join() === (IDS[i + 1] || ''), `${id}: Next lesson leads to ${IDS[i + 1] || 'nothing (the end of the unit)'}`);
    await CHECKS[id](page, T.ANSWERS[id]);
  }
  // the pupil's way in: tapping blocks in the Move tab builds the same program (lesson 1's last step)
  await open(page, 'tc1a-1-meet', false);
  const centre = sel => page.evaluate(sel => { const e = typeof sel === 'string' ? document.querySelector(sel) : null; if (!e) return null; const r = (e.closest('#ks1-palette > *') || e).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const tab = await page.evaluate(() => { const e = [...document.querySelectorAll('#ks1-cats *')].find(e => /^\s*Move\s*$/.test(e.textContent) && e.children.length <= 2); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  if (tab) await page.mouse.click(tab[0], tab[1]);
  await page.waitForTimeout(150);
  const has = await page.evaluate(() => ['#i-fwd', '#i-bwd', '#i-q-r', '#i-q-l'].every(h => document.querySelector('#ks1-palette use[href="' + h + '"]')));
  const blockAt = await centre('#ks1-palette use[href="#i-fwd"]');
  if (blockAt) await page.mouse.click(blockAt[0], blockAt[1]);
  await page.waitForTimeout(150);
  const tapped = { tab: !!tab, has, prog: await page.evaluate(() => stageState.sprites[0].ks1.map(s => s.map(x => x.t + (x.n || '')).join(' ')).join(' / ')) };
  const viaTap = await drive(page);
  ok(tapped.tab && tapped.has && tapped.prog === 'flag fwd1' && viaTap.sq === sq(T.PLACES['tc1a-1-meet'].yellow), 'Meet Digby: tapping the Move tab and the forwards block adds it after the flag, and GO drives Digby onto the yellow square ' + JSON.stringify(tapped));
} catch (e) { ok(false, 'unit-tc1a test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
