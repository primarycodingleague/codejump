// Robot algorithms — the Key Stage 1 picture-block unit that follows the Teach Computing Curriculum's Year 2 Programming A
// unit lesson by lesson (lessons/units/tc2a.js, 6 lessons). The original uses a floor robot on a paper mat; here the robot
// is Zippy, on mats drawn on the picture blocks' own grid (one road square = one step: 48 px across, 38 px up/down).
// Every lesson is complete; every starter opens in the real app with its Lesson card and Next lesson walks the unit in
// order; for lessons 1–5 the intended answer (lessons/builds/tc2a/unit.mjs ANSWERS) does what the lesson promises in the
// real engine while the bare starter does not; for the project (lesson 6) the starter fails the success criteria and the
// example meets them and drives the whole round. The paper model of the robot (unit.mjs run/drive, used for the criteria)
// is checked against the real engine in every lesson.
// TC2A_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc2a.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc2a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC2A_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc2a-1-lane', 'tc2a-2-order', 'tc2a-3-predict', 'tc2a-4-mat', 'tc2a-5-design', 'tc2a-6-round'];
const TC_TITLES = ['Giving instructions', 'Same but different', 'Making predictions', 'Mats and routes', 'Algorithm design', 'Debugging'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(U.LESSONS.map(l => l.id).join() === IDS.join() && UNIT.every(Boolean), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const at0 = ALL.findIndex(l => l.id === IDS[0]);
ok(IDS.every((id, i) => ALL[at0 + i] && ALL[at0 + i].id === id), 'the six lessons sit together in the library, in unit order');
const KEYS = ['alg', 'debug1', 'predict', 'create1'];
const OTHERS = /Scratch|ScratchJr|Bee-?Bot|Blue-?Bot|Beebot|Roamer|Pro-?Bot|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  const text = JSON.stringify(Object.assign({}, l, { tc: undefined }));
  ok(l.unit === `Robot algorithms · Block 1 · Lesson ${m}` && l.years === 'Year 2' && l.ks === 'ks1' && l.type === 'stage' && l.tool === 'Picture blocks (Stage)' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, Year 2, ks1, picture blocks, 60 minutes`);
  ok(l.tc && l.tc.year === 2 && l.tc.unit === 'Programming A: Robot algorithms' && l.tc.lesson === m && l.tc.title === TC_TITLES[i],
    `${l.id}: follows Teach Computing Year 2, Programming A, lesson ${m} “${TC_TITLES[i]}”`);
  ok(mins === 60 && l.plan.every(p => p.min > 0 && p.title && p.html) && l.steps.length >= 4 && l.steps.length <= 8 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) &&
    l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && /^We are learning to /.test(l.objective) && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} “I can”)`);
  const longest = Math.max(...l.steps.map(s => s.d.split(/\s+/).length));
  ok(longest <= 22, `${l.id}: pupil steps are short enough for 6-year-olds (the longest is ${longest} words)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks1 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHERS.test(text) && !EMOJI.test(text), `${l.id}: no other product’s names and no emoji`);
  ok(/floor robot/.test(l.need.join(' ')) && /floor robots/.test(l.support), `${l.id}: the plan says the original unit uses a floor robot and where a school that has them can use them`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an intended answer and a build file`);
});
ok(UNIT[5] && /^Project/.test(UNIT[5].title) && T.criteria('tc2a-6-round', {}).length === 5, 'lesson 6 is the design-and-make project, with five success criteria');
ok(UNIT[5] && T.criteria('tc2a-6-round', {}).every(c => JSON.stringify(UNIT[5].slides).includes(c.text)), 'the project’s success criteria are on its slides, word for word');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');
// the mats: every start and every stop is a road square, and no place or tree is drawn over a road
for (const [name, m] of Object.entries(T.MATS)) {
  const stops = Object.values(m.stops), box = (x, y, hw, hh) => m.roads.some(([c, r]) => Math.abs(T.X(c) - x) < hw + 24 && Math.abs(T.Y(r) - y) < hh + 19);
  ok(T.onRoad(name, m.start.c, m.start.r) && stops.every(p => T.onRoad(name, p[0], p[1])) && !m.places.some(p => box(p[1], p[2], 46, 36)) && !m.trees.some(p => box(p[0], p[1], 17, 17)) &&
    m.roads.every(([c, r]) => c >= 1 && c <= 18 && r >= 1 && r <= 13),
    `mat “${name}”: ${m.roads.length} road squares; the start and ${stops.length} stops are on the road, and no picture covers a road`);
}

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    // where a sprite is on the grid (column, row; fractions if it is between squares) and which way it faces
    cell: s => ({ c: +((s.x - 24) / 48).toFixed(2), r: +((s.y - 22) / 38).toFixed(2), dir: ((Math.round(s.dir) % 360) + 360) % 360 }),
    answer(a) { for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).ks1 = JSON.parse(JSON.stringify(p)); for (const [n, p] of Object.entries(a.place || {})) { TT.sp(n).x = p[0]; TT.sp(n).y = p[1]; } },
    // press GO and run until nothing has moved for a while (or n frames); logs the nearest square to Zippy at every frame (a long
    // move can step over a square) and every speech bubble
    go(n = 1500, fn) {
      const z = TT.sp('Zippy'), said = [], k0 = TT.cell(z), cells = [[k0.c, k0.r]]; let last = '', still = 0, lx = z.x, ly = z.y, ld = z.dir;
      stageStart();
      for (let f = 0; f < n && still < 90; f++) {
        if (fn) fn(f); stageFrame();
        if (z.say && z.say !== last) said.push({ text: z.say, c: Math.round(TT.cell(z).c), r: Math.round(TT.cell(z).r) }); last = z.say || ''; // the next move may start in the same frame
        const k = TT.cell(z), kc = Math.round(k.c), kr = Math.round(k.r); if (cells[cells.length - 1].join() !== kc + ',' + kr) cells.push([kc, kr]);
        still = (z.x === lx && z.y === ly && z.dir === ld) ? still + 1 : 0; lx = z.x; ly = z.y; ld = z.dir;
      }
      return { end: TT.cell(z), said, cells };
    },
    tapZippy(n = 900) { const z = TT.sp('Zippy'); stageFireClick(z.x, z.y); let still = 0, lx = z.x, ly = z.y, ld = z.dir; for (let f = 0; f < n && still < 90; f++) { stageFrame(); still = (z.x === lx && z.y === ly && z.dir === ld) ? still + 1 : 0; lx = z.x; ly = z.y; ld = z.dir; } return TT.cell(z); },
    progs: () => Object.fromEntries(stageState.sprites.map(s => [s.name, JSON.parse(JSON.stringify(s.ks1 || []))])),
    places: () => Object.fromEntries(stageState.sprites.filter(s => s.name !== 'Zippy' && s.name !== 'Guess').map(s => [s.name, [s.x, s.y]]))
  };
};
async function open(page, id) {
  if (BUILD) { await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]); }
  else {
    await page.evaluate(id => { clearDirty(); window.__lsOpen = lessonOpenStarter(id); }, id); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(() => projectType === 'stage' && stageState && keyStage === 'ks1' && document.body.classList.contains('ks1-mode'), null, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
    names: stageState.sprites.map(s => s.name), backdrops: stageState.backdrops.map(x => x.name), zippy: TT.cell(TT.sp('Zippy')),
    size: TT.sp('Zippy').size * costumeK(TT.sp('Zippy')) / 100, half: costumeHalf(TT.sp('Zippy')),
    drawn: stageState.sprites.every(s => s.costumes.every(c => c.vec && c.vec.shapes.length > 2)) && stageState.backdrops.every(x => x.vec && x.vec.shapes.length > 40) }));
}
const same = (a, b) => a.c === b.c && a.r === b.r && a.dir === b.dir;
// the squares the real engine passed are, in order, squares the paper model drives over, and both end on the same one
const follows = (seen, model) => { let i = 0; for (const p of model) if (i < seen.length && seen[i].join() === p.join()) i++; return i === seen.length && seen[seen.length - 1].join() === model[model.length - 1].join(); };
const stopOf = (mat, name) => ({ c: T.MATS[mat].stops[name][0], r: T.MATS[mat].stops[name][1] });
const onStop = (mat, name, p) => p.c === T.MATS[mat].stops[name][0] && p.r === T.MATS[mat].stops[name][1];
const flagOf = scripts => T.scriptOf(scripts, 'flag');

const CHECKS = {
  // 1 Giving instructions: the first instruction alone stops at the corner; the five-instruction sequence reaches the bakery
  'tc2a-1-lane': async (page, a) => {
    const r = await page.evaluate(a => { const before = TT.go(); stageStop(); TT.answer(a); const after = TT.go(); const back = (stageStop(), TT.cell(TT.sp('Zippy'))); return { before, after, back }; }, a);
    const sb = T.drive('lane', flagOf(T.SPECS['tc2a-1-lane'].sprites[0].ks1)), sa = T.drive('lane', flagOf(a.sprites.Zippy));
    ok(!onStop('lane', 'bakery', r.before.end) && r.before.end.c === 8 && r.before.end.r === 11, 'Parcel Lane: the starter’s one instruction (forwards 5) stops at the corner, not at the bakery ' + JSON.stringify(r.before.end));
    ok(onStop('lane', 'bakery', r.after.end) && r.after.end.dir === 90 && r.after.cells.every(p => T.onRoad('lane', p[0], p[1])) && r.after.cells.length >= 10,
      'Parcel Lane: forwards 5, quarter turn left, forwards 4, quarter turn right, forwards 3 drives along the lane to the pink square by the bakery ' + JSON.stringify(r.after.end));
    ok(same(r.before.end, sb) && same(r.after.end, sa) && sa.at === 'bakery' && sa.cells.length === 13 && follows(r.after.cells, sa.cells), 'Parcel Lane: the paper model of the robot agrees with the real engine along the whole route');
    ok(same(r.back, { c: 3, r: 11, dir: 90 }), 'Parcel Lane: STOP sends Zippy back to the yellow start square, facing along the road ' + JSON.stringify(r.back));
    // the challenge on the card, and the stretch
    const pond = T.drive('lane', [{ t: 'flag' }, { t: 'fwd', n: 10 }]), school = T.drive('lane', [{ t: 'flag' }, { t: 'fwd', n: 5 }, { t: 'qL', n: 1 }, { t: 'fwd', n: 7 }]);
    ok(pond.road && pond.c === 13 && school.road && school.r === 4, 'Parcel Lane: the lane also leads to the pond and to the school (the challenge and the stretch)');
  },
  // 2 Same but different: the same three blocks in four orders end at four different places
  'tc2a-2-order': async (page, a) => {
    const r = await page.evaluate(([a, orders]) => {
      const out = { before: TT.go().end, start: TT.progs().Zippy }; stageStop(); TT.answer(a); out.after = TT.go().end; stageStop(); out.all = {};
      for (const k in orders) { TT.sp('Zippy').ks1 = [[{ t: 'flag' }, ...orders[k]]]; const g = TT.go(); out.all[k] = g.end; stageStop(); }
      return out;
    }, [a, T.ORDERS]);
    const bag = sc => sc.slice(1).map(b => b.t + (b.n || '')).sort().join();
    ok(onStop('comb', 'bakery', r.before) && !onStop('comb', 'school', r.before), 'Same blocks, new order: the starter’s order (forwards 6, turn, forwards 3) ends at the bakery ' + JSON.stringify(r.before));
    ok(onStop('comb', 'school', r.after) && bag(a.sprites.Zippy[0]) === bag(r.start[0]) && JSON.stringify(a.sprites.Zippy[0]) !== JSON.stringify(r.start[0]),
      'Same blocks, new order: the same three blocks in a new order (forwards 3, turn, forwards 6) end at the school ' + JSON.stringify(r.after));
    const ends = Object.keys(T.ORDERS).map(k => r.all[k].c + ',' + r.all[k].r);
    ok(Object.keys(T.ORDERS).every(k => onStop('comb', k, r.all[k]) && bag([0, ...T.ORDERS[k]]) === bag(r.start[0])) && new Set(ends).size === 4,
      'Same blocks, new order: four orders of the same blocks reach four different places (bakery, school, farm, pond) ' + ends.join(' · '));
    ok(Object.keys(T.ORDERS).every(k => { const d = T.drive('comb', [{ t: 'flag' }, ...T.ORDERS[k]]); return d.road && d.at === k && same(d, r.all[k]); }), 'Same blocks, new order: every order stays on the road, and the paper model agrees with the real engine');
  },
  // 3 Making predictions: program 1 ends at the farm; program 2 (tap) should go on to the school but stops two squares short
  'tc2a-3-predict': async (page, a) => {
    const r = await page.evaluate(a => {
      const one = () => { const p1 = TT.go().end, p2 = TT.tapZippy(); stageStop(); return { p1, p2 }; };
      const g = TT.sp('Guess'), guess = [g.x, g.y, (g.ks1 || []).length];
      const before = one(); TT.answer(a); return { before, after: one(), guess };
    }, a);
    const s = T.SPECS['tc2a-3-predict'].sprites[0].ks1, m1 = T.drive('town', flagOf(s)), m2 = T.drive('town', T.scriptOf(s, 'tap'), m1), m3 = T.drive('town', T.scriptOf(a.sprites.Zippy, 'tap'), m1);
    ok(onStop('town', 'farm', r.before.p1) && onStop('town', 'farm', r.after.p1) && same(r.before.p1, m1) && m1.road, 'Where will Zippy stop?: program 1 (the green flag) ends on the red square by the farm, as the slide says ' + JSON.stringify(r.before.p1));
    ok(!onStop('town', 'school', r.before.p2) && r.before.p2.c === 11 && r.before.p2.r === 7 && same(r.before.p2, m2), 'Where will Zippy stop?: in the starter, program 2 (tap Zippy) stops two squares short of the school ' + JSON.stringify(r.before.p2));
    ok(onStop('town', 'school', r.after.p2) && same(r.after.p2, m3) && m3.road, 'Where will Zippy stop?: with the last number reasoned out (3), program 2 carries on from the farm to the school ' + JSON.stringify(r.after.p2));
    ok(r.guess[2] === 0 && r.guess[1] > 500 && JSON.stringify(a.sprites.Zippy[0]) === JSON.stringify(s[0]) && JSON.stringify(a.sprites.Zippy[1].slice(0, -1)) === JSON.stringify(s[1].slice(0, -1)),
      'Where will Zippy stop?: the Guess pin waits in the corner with no code, and the answer changes one number only');
  },
  // 4 Mats and routes: the places start on the sand (not a usable mat); placed on the grass they make a mat with two routes to the bakery
  'tc2a-4-mat': async (page, a) => {
    const r = await page.evaluate(([a, routes]) => {
      const out = { start: TT.places(), before: TT.go(200).end }; stageStop(); TT.answer(a); out.placed = TT.places();
      out.runs = routes.map(sc => { TT.sp('Zippy').ks1 = [sc]; const g = TT.go(); stageStop(); return g; });
      out.top = stageState.sprites.map(s => s.name).join();
      return out;
    }, [a, T.ROUTES4]);
    const c0 = T.matCheck(r.start), c1 = T.matCheck(r.placed), doors = T.doorsteps(T.MAT4.Bakery).map(p => p.join());
    ok(Object.keys(r.start).join() === T.SHELF.join() && !c0[0].ok && !c0[3].ok && same(r.before, { c: 2, r: 7, dir: 90 }), 'Make a town mat: in the starter the five places wait on the sand and Zippy has no route yet ' + JSON.stringify(c0.map(c => c.ok)));
    ok(c1.every(c => c.ok), 'Make a town mat: with the places dragged onto the grass the mat is usable (on the mat, off the roads, apart, beside a road) ' + JSON.stringify(c1.map(c => c.ok)));
    ok(r.runs.length === 2 && r.runs.every(g => doors.includes(g.end.c + ',' + g.end.r) && g.cells.every(p => T.onRoad('blank', p[0], p[1]))) && JSON.stringify(r.runs[0].cells) !== JSON.stringify(r.runs[1].cells),
      'Make a town mat: two different routes drive Zippy from the depot to the road beside the bakery, on the road all the way ' + r.runs.map(g => g.cells.length + ' squares').join(' · '));
    // a mat with a place on a road, or two places on top of each other, is not usable
    const bad1 = T.matCheck({ ...T.MAT4, Pond: [504, 288] }), bad2 = T.matCheck({ ...T.MAT4, Pond: [380, 215] });
    ok(!bad1[1].ok && bad1[0].ok && !bad2[2].ok && bad2[1].ok, 'Make a town mat: a pond on a road, or a pond on top of the bakery, fails the check');
  },
  // 5 Algorithm design: the empty program stays at the depot; either designed algorithm reaches the post office
  'tc2a-5-design': async (page, a) => {
    const r = await page.evaluate(([a, routes]) => {
      const out = { before: TT.go(200).end }; stageStop(); TT.answer(a); out.after = TT.go(); stageStop();
      TT.sp('Zippy').ks1 = [routes[1]]; out.other = TT.go(); stageStop(); return out;
    }, [a, T.ROUTES5]);
    const m = T.ROUTES5.map(sc => T.drive('town', sc));
    ok(same(r.before, { c: 2, r: 7, dir: 90 }), 'Plan the post round: the starter has only the green flag, so Zippy stays at the depot');
    ok(onStop('town', 'post', r.after.end) && r.after.cells.every(p => T.onRoad('town', p[0], p[1])) && r.after.said.length === 1 && onStop('town', 'post', r.after.said[0]) && same(r.after.end, m[0]),
      'Plan the post round: forwards 2, turn left, forwards 4, turn right, forwards 6 reaches the purple square by the post office and says “Post for you!” there ' + JSON.stringify(r.after.end));
    ok(onStop('town', 'post', r.other.end) && r.other.cells.every(p => T.onRoad('town', p[0], p[1])) && same(r.other.end, m[1]) && JSON.stringify(r.other.cells) !== JSON.stringify(r.after.cells),
      'Plan the post round: a different algorithm (forwards 8, turn left, forwards 4) does the same task by another route ' + JSON.stringify(r.other.end));
  },
  // 6 Debugging (the project): the criteria, the starter's two bugs, and the example driven round the town
  'tc2a-6-round': async (page, a) => {
    const start = T.criteria('tc2a-6-round', await page.evaluate(() => TT.progs()));
    const r = await page.evaluate(a => { const before = TT.go(); stageStop(); TT.answer(a); const after = TT.go(3000); stageStop(); return { before, after, progs: TT.progs() }; }, a);
    const end = T.criteria('tc2a-6-round', r.progs), model = T.drive('town', flagOf(a.sprites.Zippy));
    ok(start.length === 5 && !start.some(c => c.ok) && end.every(c => c.ok), 'Project: the delivery round — the starter meets none of the success criteria, the example meets them all ' + JSON.stringify(end.map(c => c.ok)));
    ok(!onStop('town', 'post', r.before.end) && !T.onRoad('town', r.before.end.c, r.before.end.r) && r.before.cells.some(p => p.join() === '4,4'),
      'Project: the delivery round — in the starter Zippy turns a square too soon and the wrong way, and ends on the grass ' + JSON.stringify(r.before.end));
    // debugging part 1 only: the first two criteria are met, the other parts are still to do
    const s = JSON.parse(JSON.stringify(T.SPECS['tc2a-6-round'].sprites[0].ks1)); s[0][3].n = 4; s[0][4].t = 'qR';
    const part1 = T.criteria('tc2a-6-round', { Zippy: s });
    ok(part1.map(c => c.ok).join() === 'true,true,false,false,true', 'Project: the delivery round — fixing the two bugs (forwards 4, quarter turn right) completes part 1 only ' + JSON.stringify(part1.map(c => c.ok)));
    const order = ['post', 'farm', 'school'].map(k => r.after.cells.findIndex(p => p.join() === T.MATS.town.stops[k].join()));
    ok(order.every(i => i >= 0) && order[0] < order[1] && order[1] < order[2] && r.after.cells.every(p => T.onRoad('town', p[0], p[1])) && onStop('town', 'school', r.after.end),
      'Project: the delivery round — the example drives to the post office, then the farm, then the school, on the road all the way ' + JSON.stringify(r.after.end));
    ok(r.after.said.map(x => x.text).join() === 'Post!,Hay!,Books!' && ['post', 'farm', 'school'].every((k, i) => onStop('town', k, r.after.said[i])) && same(r.after.end, model) && follows(r.after.cells, model.cells),
      'Project: the delivery round — Zippy speaks at each stop, and the paper model used for the criteria agrees with the real engine ' + JSON.stringify(r.after.said.map(x => x.text)));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (const id of IDS) {
    const l = ALL.find(q => q.id === id);
    if (!l) continue;
    const o = await open(page, id), sp = T.SPECS[id], m = T.MATS[{ 'tc2a-1-lane': 'lane', 'tc2a-2-order': 'comb', 'tc2a-4-mat': 'blank' }[id] || 'town'];
    ok(o.ks === 'ks1' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the picture-block editor with its Lesson card (${o.names.join(', ')})`);
    ok(o.names.join() === sp.sprites.map(s => s.name).join() && o.backdrops.join() === sp.backdrops.map(s => s.name).join() && o.drawn, `${id}: the starter has its characters and its mat, all drawn as editable pictures (${o.backdrops.join(', ')})`);
    ok(same(o.zippy, m.start) && Math.abs(o.size - 1) < 0.01 && o.half.hw <= 24 && o.half.hh <= 19, `${id}: Zippy sits on the yellow start square, facing along the road, and fits inside one square (${JSON.stringify(o.zippy)})`);
    await CHECKS[id](page, T.ANSWERS[id]);
  }
  // GO pressed twice without STOP starts again from the start square (the fix this unit needed in stageStart)
  await open(page, 'tc2a-1-lane');
  const twice = await page.evaluate(() => { const z = TT.sp('Zippy'); TT.go(); const first = TT.cell(z); TT.go(); const second = TT.cell(z); stageStop(); return { first, second, back: TT.cell(z) }; });
  ok(twice.first.c === 8 && twice.second.c === 8 && twice.back.c === 3 && twice.back.r === 11, 'pressing GO twice without STOP runs the program from the start square again, and STOP still returns Zippy to it ' + JSON.stringify(twice));
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)).next; return n.length ? n[0].id : ''; }), IDS);
  ok(chain.slice(0, 5).join() === IDS.slice(1).join() && !IDS.includes(chain[5]), 'Next lesson goes through the unit in order: ' + [IDS[0], ...chain.slice(0, 5)].join(' → ') + (chain[5] ? ' (then ' + chain[5] + ')' : ' (end of the unit)'));
} catch (e) { ok(false, 'unit-tc2a test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
