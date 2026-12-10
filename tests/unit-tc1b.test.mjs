// Programming animations — the Key Stage 1 picture-block unit that follows Teach Computing Year 1, Programming B
// (lessons/units/tc1b.js, 6 lessons). Every lesson is complete and carries its `tc` link; every starter opens in the real
// app (the picture-block Stage editor) with its Lesson card and the Next lesson button walks the unit in order; and for
// lessons 1–4 the intended answer (lessons/builds/tc1b/unit.mjs ANSWERS) does what the lesson promises while the bare
// starter does not. Lessons 5 and 6 are the design-and-make project: the starter fails the success criteria, the example
// meets them and runs.
// TC1B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc1b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc1b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC1B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc1b-1-compare', 'tc1b-2-join', 'tc1b-3-change', 'tc1b-4-sprites', 'tc1b-5-design', 'tc1b-6-build'];
const TC_TITLES = ['Comparing tools', 'Joining blocks', 'Make a change', 'Adding sprites', 'Project design', 'Following my design'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id)})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['alg', 'debug1', 'predict', 'create1'];
const OTHER = /Scratch|ScratchJr|Bee-?Bot|Blue-?Bot|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
const TAKEN = /\b(Pip|Bramble|Dot|Bun|Biscuit|Bolt|Tilly|Sparky)\b/;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [], tc = l.tc || {};
  const text = JSON.stringify(Object.assign({}, l, { tc: null }));
  ok(l.unit === `Programming animations · Block 1 · Lesson ${m}` && l.years === 'Year 1' && l.ks === 'ks1' && l.type === 'stage' && l.minutes === 60 && l.tool === 'Picture blocks (Stage)',
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, 60 minutes, ${l.tool}`);
  ok(tc.year === 1 && tc.unit === 'Programming B: Programming animations' && tc.lesson === m && tc.title === TC_TITLES[i], `${l.id}: follows Teach Computing Year 1 ${tc.unit}, lesson ${tc.lesson} “${tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 8 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) &&
    /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} I can)`);
  const longest = Math.max(...l.steps.map(s => s.d.split(/\s+/).length));
  ok(longest <= 22, `${l.id}: pupil steps are short enough for five to seven year olds (longest ${longest} words)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks1 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHER.test(text) && !TAKEN.test(text) && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s names, no other unit’s characters and no emoji (outside the tc field)`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer and a build file`);
});
ok(UNIT[4] && UNIT[5] && /^Project/.test(UNIT[4].title) && /^Project/.test(UNIT[5].title) && T.criteria('tc1b-5-design', []).length === 4 && T.criteria('tc1b-6-build', []).length === 4,
  'lessons 5 and 6 are the design-and-make project, each with four success criteria');
ok([4, 5].every(i => UNIT[i] && T.criteria(IDS[i], []).every(c => JSON.stringify(UNIT[i].slides).includes(c.text))), 'the success criteria on the slides are the ones the test checks');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    // put an answer in: programs, characters deleted (as the cross on a character's card does) and characters dragged to a new place
    answer(a) {
      (a.remove || []).forEach(n => { const i = stageState.sprites.findIndex(s => s.name === n); if (i >= 0) stageState.sprites.splice(i, 1); });
      for (const [n, p] of Object.entries(a.place || {})) { const s = TT.sp(n); s.x = p[0]; s.y = p[1]; }
      for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).ks1 = JSON.parse(JSON.stringify(p));
      stageSel = 0; ks1RenderSprites(); ks1RenderScripts();
    },
    // press GO, run n frames (fn(f) before each) and report where everyone ended up and what was said, then stop
    run(n, fn) {
      const said = [], last = {}; stageStart();
      for (let f = 0; f < n; f++) {
        if (fn) fn(f); stageFrame();
        for (const s of stageState.sprites) { const t = s.say || ''; if (t !== (last[s.name] || '')) { if (t) said.push(s.name + ':' + t); last[s.name] = t; } }
      }
      const at = Object.fromEntries(stageState.sprites.map(s => [s.name, [Math.round(s.x), Math.round(s.y), Math.round(((s.dir % 360) + 360) % 360), s.visible ? 1 : 0]]));
      stageStop();
      return { at, said };
    },
    where: () => Object.fromEntries(stageState.sprites.map(s => [s.name, [Math.round(s.x), Math.round(s.y)]])),
    scene: () => stageState.sprites.map(s => ({ name: s.name, x: s.x, y: s.y, ks1: JSON.parse(JSON.stringify(s.ks1 || [])) }))
  };
};
const state = page => page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
  names: stageState.sprites.map(s => s.name), sel: stageState.sprites[stageSel] && stageState.sprites[stageSel].name, ui: document.body.classList.contains('ks1-mode'),
  next: lessonActive && lessonsMod ? lessonNeighbours(lessonsMod.lesson(lessonActive.id)).next.map(l => l.id) : null }));
// open a lesson: the first from the library, each later one with the Lesson card's Next lesson button (viaNext)
async function open(page, id, viaNext) {
  if (BUILD) await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]);
  else {
    await page.evaluate(([id, viaNext]) => { try { stageStop(); } catch (e) {} clearDirty(); window.__lsOpen = viaNext ? lessonGoNext() : lessonOpenStarter(id); }, [id, viaNext]); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(([n, first]) => projectType === 'stage' && stageState && keyStage === 'ks1' && stageState.sprites.length === n && stageState.sprites[0].name === first,
    [T.SPECS[id].sprites.length, T.SPECS[id].sprites[0].name], { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return state(page);
}
const near = (p, q, d = 4) => Math.abs(p[0] - q[0]) < d && Math.abs(p[1] - q[1]) < d;
const sprite = (id, n) => T.SPECS[id].sprites.find(s => s.name === n);

const CHECKS = {
  // 1 · choose a command: with only the start block Squelch stays put; forwards 4 reaches the lily; backwards 2 reaches the log
  'tc1b-1-compare': async (page, a) => {
    const r = await page.evaluate(a => {
      const before = TT.run(200); TT.answer(a); const after = TT.run(200);
      TT.sp('Squelch').ks1 = [[{ t: 'flag' }, { t: 'back', n: 2 }]]; const back = TT.run(200);
      TT.sp('Squelch').ks1 = [[{ t: 'flag' }, { t: 'fwd', n: 2 }]]; const short = TT.run(200);
      return { before: before.at.Squelch, after: after.at.Squelch, back: back.at.Squelch, short: short.at.Squelch, lily: after.at.Lily, log: after.at.Log };
    }, a);
    const start = sprite('tc1b-1-compare', 'Squelch');
    ok(near(r.before, [start.x, start.y], 1) && !near(r.before, r.lily, 40), 'Squelch and the lily: with only the start block Squelch stays where it is ' + JSON.stringify(r.before));
    ok(near(r.after, r.lily) && r.after[2] === 90 && !near(r.short, r.lily, 40), 'Squelch and the lily: move forwards 4 lands on the lily (forwards 2 stops short) ' + JSON.stringify({ after: r.after, lily: r.lily, short: r.short }));
    ok(r.back[0] === r.log[0] && r.back[2] === 90, 'Squelch and the lily: move backwards 2 goes back to the log without turning round ' + JSON.stringify({ back: r.back, log: r.log }));
  },
  // 2 · join blocks: no blocks, nothing happens; blocks without a start block do not run; the whole algorithm lands on the lily
  'tc1b-2-join': async (page, a) => {
    const r = await page.evaluate(a => {
      const before = TT.run(300), blocks = a.sprites.Zizz[0];
      TT.sp('Zizz').ks1 = [blocks.slice(1)]; const noStart = TT.run(300);
      TT.sp('Zizz').ks1 = [blocks.slice(0, 2)]; const one = TT.run(300);
      TT.sp('Zizz').ks1 = [[blocks[0], blocks[1], blocks[3], blocks[2]]]; const swapped = TT.run(300);
      TT.answer(a); const after = TT.run(300);
      return { before: before.at.Zizz, noStart: noStart.at.Zizz, one: one.at.Zizz, swapped: swapped.at.Zizz, after: after.at.Zizz, lily: after.at.Lily };
    }, a);
    const start = sprite('tc1b-2-join', 'Zizz');
    ok(near(r.before, [start.x, start.y], 1) && near(r.noStart, [start.x, start.y], 1), 'Zizz flies home: with no blocks, or with blocks but no start block, Zizz does not move ' + JSON.stringify({ before: r.before, noStart: r.noStart }));
    ok(!near(r.one, r.lily, 40) && !near(r.swapped, r.lily, 40), 'Zizz flies home: one block is not enough, and the blocks in another order miss the lily ' + JSON.stringify({ one: r.one, swapped: r.swapped }));
    ok(near(r.after, r.lily) && r.after[2] === 0, 'Zizz flies home: start, forwards 3, quarter turn left, forwards 2 lands on the lily, facing up ' + JSON.stringify({ after: r.after, lily: r.lily }));
  },
  // 3 · change a value: forwards 1 + hop 1 goes one pad and misses the fly; forwards 5 + hop 3 reaches the last pad and catches it
  'tc1b-3-change': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = prog => {
        const S = TT.sp('Squelch'), F = TT.sp('Fly'); if (prog) S.ks1 = prog;
        let top = S.y, caught = false; stageStart();
        for (let f = 0; f < 300; f++) { stageFrame(); top = Math.min(top, S.y); if (!F.visible) caught = true; }
        const out = { x: Math.round(S.x), y: Math.round(S.y), top: Math.round(top), caught }; stageStop(); out.flyBack = F.visible; return out;
      };
      const k = (f, h) => [[{ t: 'flag' }, { t: 'fwd', n: f }, { t: 'hop', n: h }]];
      return { before: go(), far: go(k(5, 1)), high: go(k(1, 3)), low: go(k(5, 2)), after: go(a.sprites.Squelch), fly: [TT.sp('Fly').x, TT.sp('Fly').y] };
    }, a);
    const s = sprite('tc1b-3-change', 'Squelch');
    ok(r.before.x === s.x + T.SX && r.before.top === s.y - T.SY && !r.before.caught, 'Squelch and the fly: the starter goes one pad and does a low hop; the fly gets away ' + JSON.stringify(r.before));
    ok(r.far.x === r.fly[0] && !r.far.caught && r.high.top === s.y - 3 * T.SY && !r.high.caught && !r.low.caught,
      'Squelch and the fly: changing one number is not enough (forwards 5 + hop 1, forwards 1 + hop 3 and forwards 5 + hop 2 all miss) ' + JSON.stringify({ far: r.far, high: r.high, low: r.low }));
    ok(r.after.x === r.fly[0] && r.after.top === s.y - 3 * T.SY && r.after.caught && r.after.flyBack, 'Squelch and the fly: forwards 5 and hop 3 reach the last pad and catch the fly (it is back for the next GO) ' + JSON.stringify(r.after));
  },
  // 4 · each character has its own program: only Squelch acts in the starter; then each acts in its own way; delete and add work
  'tc1b-4-sprites': async (page, a) => {
    const r = await page.evaluate(async a => {
      const start = TT.where(), before = TT.run(300);
      // choosing another character shows that character's own (empty) row of blocks
      document.querySelectorAll('#ks1-sprites .ks1-sprite')[1].click();
      const chosen = stageState.sprites[stageSel].name, shown = document.querySelectorAll('#ks1-scripts .ks1-strip').length;
      document.querySelectorAll('#ks1-sprites .ks1-sprite')[0].click();
      const shown0 = document.querySelectorAll('#ks1-scripts .ks1-strip').length;
      // the cross on the boot's card, then Delete in the box that asks
      const cards = document.querySelectorAll('#ks1-sprites .ks1-sprite'), n0 = stageState.sprites.length;
      cards[cards.length - 1].querySelector('.ks1-sdel').click();
      await new Promise(res => setTimeout(res, 300));
      const btn = [...document.querySelectorAll('button')].find(b => b.offsetParent && b.textContent.trim() === 'Delete'); if (btn) btn.click();
      await new Promise(res => setTimeout(res, 300));
      const afterDelete = stageState.sprites.map(s => s.name);
      TT.answer(a);
      // the + at the end of the list adds a character, which gets a program of its own too
      document.querySelector('#ks1-sprites .ks1-addsprite').click();
      const added = stageState.sprites[stageState.sprites.length - 1]; added.x = 720; added.y = 420;
      added.ks1 = [[{ t: 'flag' }, { t: 'back', n: 2 }]];
      const startAfter = TT.where(), after = TT.run(300);
      return { start, before, chosen, shown, shown0, n0, afterDelete, startAfter, after, addedName: added.name, selected: stageState.sprites[stageSel].name };
    }, a);
    const moved = (run, st, n) => run.at[n][0] - st[n][0];
    ok(r.before.said.join() === 'Squelch:Ribbit!' && moved(r.before, r.start, 'Paddle') === 0 && moved(r.before, r.start, 'Bubbles') === 0,
      'Friends at the pond: in the starter only Squelch has a program (Squelch says Ribbit!, Paddle and Bubbles stay still) ' + JSON.stringify(r.before.said));
    ok(r.chosen === 'Paddle' && r.shown === 0 && r.shown0 === 1, 'Friends at the pond: tapping Paddle shows Paddle’s own empty space; tapping Squelch shows Squelch’s blocks again ' + JSON.stringify([r.chosen, r.shown, r.shown0]));
    ok(r.n0 === 4 && r.afterDelete.join() === 'Squelch,Paddle,Bubbles', 'Friends at the pond: the cross on the boot’s card and Delete take the boot away ' + JSON.stringify(r.afterDelete));
    ok(r.after.said.includes('Squelch:Ribbit!') && r.after.said.includes('Paddle:Quack!') && moved(r.after, r.startAfter, 'Paddle') === 4 * T.SX && moved(r.after, r.startAfter, 'Bubbles') === 2 * T.SX && moved(r.after, r.startAfter, 'Squelch') === 0,
      'Friends at the pond: with the answer each character follows its own program (Paddle swims 4 and quacks, Bubbles swims 2, Squelch hops on the spot) ' + JSON.stringify(r.after));
    ok(r.afterDelete.length + 1 === Object.keys(r.after.at).length && r.selected === r.addedName && moved(r.after, r.startAfter, r.addedName) === -2 * T.SX,
      'Friends at the pond: + adds a new character, it is the one chosen, and it runs a program of its own ' + JSON.stringify({ added: r.addedName, at: r.after.at[r.addedName] }));
  },
  // 5 · design: the friends wait on the bank with no blocks; the example design has three of them in place, each with a start block
  'tc1b-5-design': async (page, a) => {
    const s = await page.evaluate(() => ({ scene: TT.scene(), run: TT.run(60) }));
    const start = T.criteria('tc1b-5-design', s.scene);
    const e = await page.evaluate(a => { TT.answer(a); const scene = TT.scene(), where = TT.where(); return { scene, where, run: TT.run(120) }; }, a);
    const end = T.criteria('tc1b-5-design', e.scene);
    ok(s.scene.every(c => c.y < T.BANK_Y && !c.ks1.length) && start.filter(c => c.ok).length === 2 && !start[1].ok && !start[3].ok,
      'Project design: in the starter the four friends wait on the bank with no blocks, so the design criteria are not met ' + JSON.stringify(start.map(c => c.ok)));
    ok(end.every(c => c.ok) && e.scene.length === 3, 'Project design: the example design (three friends, each at its own start with a start block) meets every criterion ' + JSON.stringify(end.map(c => c.ok)));
    ok(Object.keys(e.where).every(n => near(e.run.at[n], e.where[n], 1)) && !e.run.said.length, 'Project design: the example runs, and nobody moves yet (the programs are built next lesson) ' + JSON.stringify(e.run.at));
    const piled = e.scene.map(c => Object.assign({}, c, { x: 300, y: 300 }));
    ok(!T.criteria('tc1b-5-design', piled)[2].ok && !T.criteria('tc1b-5-design', e.scene.slice(0, 1))[0].ok, 'Project design: characters piled on one spot, or only one character, do not meet the criteria');
  },
  // 6 · build: the starter has no programs; the example animation meets every criterion and each character does its own thing
  'tc1b-6-build': async (page, a) => {
    const s = await page.evaluate(() => ({ scene: TT.scene(), where: TT.where(), run: TT.run(120) }));
    const start = T.criteria('tc1b-6-build', s.scene);
    const e = await page.evaluate(a => { TT.answer(a); return { scene: TT.scene(), where: TT.where(), run: TT.run(500) }; }, a);
    const end = T.criteria('tc1b-6-build', e.scene), d = n => [e.run.at[n][0] - e.where[n][0], e.run.at[n][1] - e.where[n][1]];
    ok(!start.some(c => c.ok) && Object.keys(s.where).every(n => near(s.run.at[n], s.where[n], 1)), 'Project build: the starter meets none of the success criteria and nobody moves ' + JSON.stringify(start.map(c => c.ok)));
    ok(end.every(c => c.ok), 'Project build: the example animation meets every success criterion ' + JSON.stringify(end.map(c => c.ok)));
    ok(d('Squelch').join() === [3 * T.SX, 0].join() && d('Paddle').join() === [5 * T.SX, 0].join() && d('Bubbles').join() === [4 * T.SX, 0].join() && d('Zizz').join() === [-6 * T.SX, -2 * T.SY].join() &&
      e.run.said.includes('Squelch:Ribbit!') && e.run.said.includes('Paddle:Quack!'),
      'Project build: the example runs (Squelch hops along and says Ribbit!, Paddle swims across and quacks, Bubbles swims, Zizz turns round, flies back and up) ' + JSON.stringify({ at: e.run.at, said: e.run.said }));
    const same = e.scene.map(c => Object.assign({}, c, { ks1: e.scene[0].ks1 })), ones = e.scene.map(c => Object.assign({}, c, { ks1: [[{ t: 'flag' }, { t: 'fwd', n: 1 }]] }));
    ok(!T.criteria('tc1b-6-build', same)[3].ok && !T.criteria('tc1b-6-build', ones)[1].ok && !T.criteria('tc1b-6-build', ones)[2].ok,
      'Project build: the same program on every character, a single block after the start, or no number changed do not meet the criteria');
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (let i = 0; i < IDS.length; i++) {
    const id = IDS[i], l = UNIT[i];
    if (!l) continue;
    const o = await open(page, id, i > 0);
    ok(o.ks === 'ks1' && o.ui && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the picture-block editor with its Lesson card${i > 0 && !BUILD ? ', by Next lesson' : ''} (${o.names.join(', ')})`);
    ok(o.names.join() === T.SPECS[id].sprites.map(s => s.name).join() && o.sel === o.names[0], `${id}: the starter has its characters, with ${o.names[0]} chosen`);
    if (!BUILD) ok((o.next || []).join() === (IDS[i + 1] || ''), `${id}: Next lesson leads to ${IDS[i + 1] || 'nothing (the end of the unit)'}`);
    await CHECKS[id](page, T.ANSWERS[id]);
  }
} catch (e) { ok(false, 'unit-tc1b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
