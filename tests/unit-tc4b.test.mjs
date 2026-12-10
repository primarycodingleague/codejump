// Repetition in games — the unit that follows Teach Computing Year 4, Programming B (lessons/units/tc4b.js, 6 lessons).
// Every lesson is complete; every starter opens in the real app with its Lesson card and Next lesson walks the unit in
// order; and for lessons 1–4 the intended answer (lessons/builds/tc4b/unit.mjs ANSWERS) does what the lesson promises
// while the bare starter does not. Lessons 5 and 6 are design/make lessons: the starter does not meet the success
// criteria, the example meets them all and runs.
// TC4B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc4b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc4b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC4B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc4b-1-shapes', 'tc4b-2-dancers', 'tc4b-3-sign', 'tc4b-4-lanterns', 'tc4b-5-flyers', 'tc4b-6-game'];
const TCC = ['Using loops to create shapes', 'Different loops', 'Animate your name', 'Modifying a game', 'Designing a game', 'Creating your games'];
const UNIT = IDS.map(id => ALL.find(l => l.id === id));
ok(U.LESSONS.map(l => l.id).join() === IDS.join() && UNIT.every(Boolean), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const at = ALL.findIndex(l => l.id === IDS[0]);
ok(IDS.every((id, i) => ALL[at + i] && ALL[at + i].id === id), 'the six lessons sit together in the library, in unit order');
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [], tc: {} }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  const words = /Scratch|ScratchJr|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot|FMSLogo|Turtle Academy|MakeCode/;
  const text = JSON.stringify(Object.assign({}, l, { tc: undefined }));
  ok(l.unit === `Repetition in games · Block 1 · Lesson ${m}` && l.years === 'Year 4' && l.ks === 'ks2' && l.type === 'stage' && l.tool === 'Stage Lab blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, ${l.type}, 60 minutes`);
  ok(l.tc.year === 4 && l.tc.unit === 'Programming B: Repetition in games' && l.tc.lesson === m && l.tc.title === TCC[i], `${l.id}: follows TCC Year 4 ${l.tc.unit}, lesson ${l.tc.lesson} “${l.tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) && /^We are learning to /.test(l.objective) &&
    l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length, `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} I can)`);
  ok(l.curriculum.length && l.curriculum.every(k => ['design', 'ssr', 'reason', 'data'].includes(k)), `${l.id}: curriculum keys (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!words.test(text), `${l.id}: no other product’s names`);
  ok(!/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no emoji in the lesson text`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a starter spec, an answer and a build file`);
});
ok(UNIT[5] && /^Project/.test(UNIT[5].title) && T.criteria(IDS[5], {}).length >= 4 && T.criteria(IDS[4], {}).length >= 3, 'lessons 5 and 6 are design and make lessons with success criteria');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    answer(a) {
      for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).xml = p;
      (a.vars || []).forEach(v => { if (!stageState.vars.includes(v)) stageState.vars.push(v); });
      stageLoadSpriteScripts(stageSel);
    },
    // a real click on a sprite; if another sprite is on top of it just then, its click scripts are started directly
    click(n) {
      const s = TT.sp(n), i = stageState.sprites.indexOf(s);
      if (stageSpriteAt(s.x, s.y) === i) stageFireClick(s.x, s.y);
      else stClickHats.forEach(h => { if (h.s === s) stStartScript(h.first, h.s, null); });
    },
    progs: () => Object.fromEntries(stageState.sprites.map(s => [s.name, s.xml || '']))
  };
};
async function open(page, id) {
  if (BUILD) await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]);
  else {
    await page.evaluate(id => { clearDirty(); window.__lsOpen = lessonOpenStarter(id); }, id); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(() => projectType === 'stage' && stageState && blocklyWorkspace, null, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
    names: stageState.sprites.map(s => s.name), backdrops: stageState.backdrops.map(x => x.name),
    drawn: stageState.backdrops.every(x => x.vec && x.vec.shapes.length > 10) && stageState.sprites.every(s => s.costumes.length && s.costumes.every(c => c.builtin || (c.vec && c.vec.shapes.length > 1))) }));
}
const crit = (id, progs) => T.criteria(id, progs);

const CHECKS = {
  // 1 a count-controlled loop draws the shape: 3 sides in the starter; 4 sides, then 6 on the space key, in the answer
  'tc4b-1-shapes': async (page, a) => {
    const r = await page.evaluate(a => {
      const g = TT.sp('Glim');
      const draw = () => {
        stageStart(); const x0 = g.x, y0 = g.y, flag = [], space = []; let px = g.x, py = g.y, closedFlag = false, ink = 0;
        for (let f = 0; f < 420; f++) {
          keys.Space = f >= 160 && f < 166; stageFrame();
          if (g.penDown && Math.hypot(g.x - px, g.y - py) > 0.5) (f < 160 ? flag : space).push(Math.round(Math.hypot(g.x - px, g.y - py)));
          px = g.x; py = g.y;
          if (f === 159) { closedFlag = Math.hypot(g.x - x0, g.y - y0) < 1; ink = stPenCanvas.getContext('2d').getImageData(480, 168, 1, 1).data[3]; } // the middle of the first side
        }
        keys.Space = false;
        const out = { flag, space, closedFlag, closedSpace: Math.hypot(g.x - x0, g.y - y0) < 1, ink }; stageStop(); return out;
      };
      const before = draw(); TT.answer(a); return { before, after: draw() };
    }, a);
    ok(r.before.flag.join() === '160,160,160' && r.before.closedFlag && r.before.ink > 200 && !r.before.space.length, 'Shapes of light: the starter’s repeat 3 draws a closed triangle of three 160-step sides, and the space key does nothing ' + JSON.stringify(r.before));
    ok(r.after.flag.join() === '160,160,160,160' && r.after.closedFlag && r.after.ink > 200, 'Shapes of light: with repeat 4 and a turn of 90 Glim draws a closed square ' + JSON.stringify(r.after.flag));
    ok(r.after.space.join() === '100,100,100,100,100,100' && r.after.closedSpace, 'Shapes of light: the space key script (repeat 6, turn 60) draws a closed hexagon ' + JSON.stringify(r.after.space));
  },
  // 2 infinite and count-controlled loops side by side
  'tc4b-2-dancers': async (page, a) => {
    const r = await page.evaluate(a => {
      const J = TT.sp('Jive'), R = TT.sp('Rumba'), C = TT.sp('Cog');
      const go = () => {
        stageState.backdropIdx = 0; stageStart(); const y0 = J.y;
        let hops = 0, up = false, lights = 0, bd = 0, rumbaEarly = 0, rumbaLate = 0, cogLate = 0, jiveLate = 0, rd = R.dir, cc = C.costumeIdx, jy = J.y;
        for (let f = 0; f < 900; f++) {
          stageFrame();
          const isUp = J.y < y0 - 20; if (isUp && !up) hops++; up = isUp;
          if (stageState.backdropIdx !== bd) { lights++; bd = stageState.backdropIdx; }
          if (R.dir !== rd) (f < 600 ? rumbaEarly++ : rumbaLate++);
          if (f >= 600 && C.costumeIdx !== cc) cogLate++;
          if (f >= 600 && J.y !== jy) jiveLate++;
          rd = R.dir; cc = C.costumeIdx; jy = J.y;
        }
        const out = { hops, lights, endBackdrop: stageState.backdropIdx, rumbaEarly, rumbaLate, cogLate, jiveLate }; stageStop(); stageState.backdropIdx = 0; return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.hops === 4 && r.before.rumbaEarly === 2 && r.before.rumbaLate === 0 && r.before.cogLate > 5 && r.before.jiveLate === 0 && r.before.lights === 0,
      'Dance all night: in the starter Rumba sways once, Jive hops 4 times and stops, and only Cog (forever) is still dancing 10 seconds in ' + JSON.stringify(r.before));
    ok(r.after.hops === 8 && r.after.jiveLate === 0, 'Dance all night: repeat 8 makes Jive hop exactly 8 times, then stop ' + JSON.stringify(r.after));
    ok(r.after.rumbaLate > 5 && r.after.cogLate > 5, 'Dance all night: Rumba’s forever loop keeps him swaying, at the same time as Cog');
    ok(r.after.lights === 6 && r.after.endBackdrop === 0, 'Dance all night: Cog’s second script changes the lights exactly 6 times while his dance loop carries on');
  },
  // 3 a loop for each letter, all running at the same time
  'tc4b-3-sign': async (page, a) => {
    const r = await page.evaluate(a => {
      const L = ['F', 'A', 'I', 'R'].map(TT.sp), key = s => [s.costumeIdx, s.size, Math.round(s.y), Math.round(s.dir)].join();
      const go = () => {
        stageStart(); const home = L.map(key), last = L.map(key), early = [0, 0, 0, 0], late = [0, 0, 0, 0], first = [-1, -1, -1, -1], back = [0, 0, 0, 0];
        for (let f = 0; f < 360; f++) {
          stageFrame();
          L.forEach((s, i) => { const k = key(s); if (k !== last[i]) { (f < 180 ? early : late)[i]++; if (first[i] < 0) first[i] = f; if (k === home[i]) back[i]++; } last[i] = k; });
        }
        stageStop(); return { early, late, first, back };
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.late[0] > 2 && r.before.early.slice(1).join() === '0,0,0' && r.before.late.slice(1).join() === '0,0,0', 'Light up the sign: in the starter only the F flashes ' + JSON.stringify(r.before.late));
    ok(r.after.early.every(n => n > 2) && r.after.late.every(n => n > 2), 'Light up the sign: with the answer every letter has its own loop that never stops ' + JSON.stringify(r.after.late));
    ok(r.after.first.every(f => f >= 0 && f < 40) && r.after.back.every(n => n >= 2), 'Light up the sign: the four loops run at the same time, and each letter comes back to where it started ' + JSON.stringify({ first: r.after.first, back: r.after.back }));
  },
  // 4 modifying the infinite loops of a game, and re-using code on a new sprite
  'tc4b-4-lanterns': async (page, a) => {
    const r = await page.evaluate(a => {
      const names = ['Red lantern', 'Gold lantern', 'Blue lantern'], S = names.map(TT.sp);
      const play = () => {
        stageStart(); const pos = S.map(s => [s.x, s.y]), speed = [0, 0, 0]; const d0 = S[2].dir; let turned = false, bounces = 0, rdx = 0;
        for (let f = 0; f < 600; f++) {
          stageFrame();
          S.forEach((s, i) => { const d = Math.hypot(s.x - pos[i][0], s.y - pos[i][1]); if (f > 0) speed[i] = Math.max(speed[i], Math.round(d * 10) / 10); if (i === 0) { const dx = Math.sign(s.x - pos[0][0]); if (dx && rdx && dx !== rdx) bounces++; if (dx) rdx = dx; } pos[i] = [s.x, s.y]; });
          if (S[2].dir !== d0) turned = true;
        }
        const size = S[1].size, points = [];
        names.forEach(n => { const s0 = stVars.score; TT.click(n); stageFrame(); stageFrame(); points.push(stVars.score - s0); });
        const jumped = S.map((s, i) => Math.hypot(s.x - pos[i][0], s.y - pos[i][1]) > 20), mid = stVars.time;
        let f = 602; while (stagePlaying && f < 2400) { stageFrame(); f++; }
        const out = { speed, size, turned, bounces, points, jumped, score: stVars.score, mid, end: stVars.time, stoppedAt: stagePlaying ? -1 : f, shown: !!(stVarShown.score && stVarShown.time), said: TT.sp('Cog').say };
        stageStop(); return out;
      };
      const before = play(); TT.answer(a); return { before, after: play() };
    }, a);
    const B = r.before, A = r.after;
    ok(B.speed.join() === '4,4,0' && B.size === 100 && B.points.join() === '1,1,0' && B.bounces >= 2, 'Catch the lanterns: the starter game plays (Red floats, bounces and scores), but Gold is a plain copy of Red and Blue has no code ' + JSON.stringify(B));
    ok(B.mid > 15 && B.mid < 25 && B.end === 0 && B.stoppedAt > 1900 && B.shown, 'Catch the lanterns: Cog’s repeat 30 counts the time down to 0 and then stops the game ' + JSON.stringify({ mid: B.mid, end: B.end, stoppedAt: B.stoppedAt }));
    ok(A.speed[1] === 8 && A.size === 60 && A.speed[0] === 4, 'Catch the lanterns: changing the loop makes Gold faster (8 steps) and “set size to 60 %” makes it smaller, as the design says ' + JSON.stringify(A.speed));
    ok(A.speed[2] === 6 && A.turned && A.points.join() === '1,1,2' && A.jumped.every(Boolean) && A.score === 4 && A.end === 0, 'Catch the lanterns: Blue re-uses Red’s code with its own loop (6 steps, turning) and is worth 2 points ' + JSON.stringify(A));
  },
  // 5 the model project, and a try-out of one design idea on the Owl
  'tc4b-5-flyers': async (page, a) => {
    const start = crit('tc4b-5-flyers', await page.evaluate(() => TT.progs()));
    const r = await page.evaluate(a => {
      const names = ['Rocket', 'Balloon', 'Kite', 'Owl'], S = names.map(TT.sp);
      const go = () => {
        stageStart(); const pos = S.map(s => [s.x, s.y]), late = [0, 0, 0, 0]; let flaps = 0, cc = S[3].costumeIdx, turns = 0, rdx = 0, laps = 0, kiteLo = 1e9, kiteHi = -1e9;
        for (let f = 0; f < 900; f++) {
          stageFrame();
          S.forEach((s, i) => { const moved = Math.hypot(s.x - pos[i][0], s.y - pos[i][1]) > 0.1; if (f >= 600 && moved) late[i]++; if (i === 0) { const dx = Math.sign(s.x - pos[0][0]); if (dx && rdx && dx !== rdx) turns++; if (dx) rdx = dx; } if (i === 3 && s.x < pos[3][0] - 200) laps++; pos[i] = [s.x, s.y]; });
          if (S[3].costumeIdx !== cc) { flaps++; cc = S[3].costumeIdx; }
          kiteLo = Math.min(kiteLo, S[2].y); kiteHi = Math.max(kiteHi, S[2].y);
        }
        stageStop(); return { late, flaps, turns, laps, kite: Math.round(kiteHi - kiteLo) };
      };
      const before = go(); TT.answer(a); return { before, after: go(), progs: TT.progs() };
    }, a);
    const end = crit('tc4b-5-flyers', r.progs);
    ok(r.before.late.slice(0, 3).every(n => n > 20) && r.before.late[3] === 0 && r.before.turns >= 2 && r.before.kite === 120, 'Design a night flyers game: in the model the Rocket (bouncing), the Balloon and the Kite (up and down 120) fly for ever; the Owl does not move ' + JSON.stringify(r.before));
    ok(start.every(c => !c.ok) && end.every(c => c.ok), 'Design a night flyers game: the starter’s Owl meets none of the try-out criteria, the example meets them all ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.after.late[3] > 20 && r.after.flaps > 50 && r.after.laps >= 1 && r.after.late.slice(0, 3).every(n => n > 20), 'Design a night flyers game: the example Owl flaps across the sky again and again while the others fly ' + JSON.stringify(r.after));
  },
  // 6 the project: an example game that meets the success criteria
  'tc4b-6-game': async (page, a) => {
    const start = crit('tc4b-6-game', await page.evaluate(() => TT.progs()));
    const r = await page.evaluate(a => {
      TT.answer(a);
      const O = TT.sp('Owl'), L = TT.sp('Lantern'), C = TT.sp('Cog'); stageStart();
      let both = 0, ox = O.x, lx = L.x, f = 0; const said = []; let last = '';
      while (stagePlaying && f < 2400) {
        if (f === 200) TT.click('Owl'); if (f === 300) TT.click('Balloon'); if (f === 400) TT.click('Lantern');
        stageFrame(); f++;
        if (O.x !== ox && L.x !== lx) both++; ox = O.x; lx = L.x;
        if (C.say !== last) { if (C.say) said.push(C.say); last = C.say; }
      }
      const out = { score: stVars.score, both, said, stoppedAt: stagePlaying ? -1 : f, shown: !!stVarShown.score, progs: TT.progs() }; stageStop(); return out;
    }, a);
    const end = crit('tc4b-6-game', r.progs);
    ok(start.every(c => !c.ok) && end.length >= 4 && end.every(c => c.ok), 'Project: the empty starter meets none of the success criteria, the example game meets them all ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.score === 4 && r.shown && r.both > 100 && r.said.join('|') === 'Catch the night flyers!|Time is up!' && r.stoppedAt > 1300 && r.stoppedAt < 1700,
      'Project: the example game plays (two flyers move at the same time, three catches score 4, and Cog’s repeat 20 ends the game) ' + JSON.stringify({ score: r.score, both: r.both, said: r.said, stoppedAt: r.stoppedAt }));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (const id of IDS) {
    const l = ALL.find(q => q.id === id);
    if (!l) continue;
    const o = await open(page, id);
    ok(o.ks === 'ks2' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the blocks editor with its Lesson card (${o.names.join(', ')})`);
    ok(o.names.join() === T.SPECS[id].sprites.map(s => s.name).join() && o.backdrops.join() === T.SPECS[id].backdrops.map(s => s.name).join() && o.drawn, `${id}: the starter has its sprites and backdrops, drawn as editable pictures (${o.backdrops.join(', ')})`);
    await CHECKS[id](page, T.ANSWERS[id]);
  }
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)).next; return n.length ? n[0].id : ''; }), IDS);
  ok(chain.slice(0, 5).join() === IDS.slice(1).join() && !IDS.includes(chain[5]), 'Next lesson goes through the unit in order: ' + [IDS[0], ...chain.slice(0, 5)].join(' → ') + (chain[5] ? ' (then ' + chain[5] + ')' : ' (end of the unit)'));
} catch (e) { ok(false, 'unit-tc4b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
