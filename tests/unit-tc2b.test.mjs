// Programming quizzes — the Key Stage 1 picture-block unit that follows Teach Computing Year 2, Programming B
// (lessons/units/tc2b.js, 6 lessons). Every lesson is complete and carries its `tc` link; every starter opens in the real app
// with its Lesson card and its pages, and the Next lesson button walks the unit in order; for lessons 1–4 the intended answer
// (lessons/builds/tc2b/unit.mjs ANSWERS) does what the lesson promises while the bare starter does not; lessons 5 and 6 are
// checked against their success criteria (the starter fails them, the example meets them and plays). Also checks the app fix
// this unit needed: after "go to page", Stop puts every page's characters back, and a page come back to starts again.
// TC2B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc2b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc2b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC2B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc2b-1-start', 'tc2b-2-outcomes', 'tc2b-3-design', 'tc2b-4-change', 'tc2b-5-make', 'tc2b-6-improve'];
const TC_TITLES = ['ScratchJr recap', 'Outcomes', 'Using a design', 'Changing a design', 'Designing and creating a program', 'Evaluating'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id)})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['alg', 'debug1', 'predict', 'create1'];
const OTHER = /Scratch|ScratchJr|Bee-?Bot|Blue-?Bot|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [], tc = l.tc || {};
  const text = JSON.stringify(Object.assign({}, l, { tc: null }));
  ok(l.unit === `Programming quizzes · Block 1 · Lesson ${m}` && l.years === 'Year 2' && l.ks === 'ks1' && l.type === 'stage' && l.minutes === 60 && l.tool === 'Picture blocks (Stage)',
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, 60 minutes, ${l.tool}`);
  ok(tc.year === 2 && tc.unit === 'Programming B: Programming quizzes' && tc.lesson === m && tc.title === TC_TITLES[i], `${l.id}: follows Teach Computing Year 2 ${tc.unit}, lesson ${tc.lesson} “${tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 8 && l.steps.every(s => s.t && s.d && s.d.length <= 80) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) &&
    /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} short pupil steps, ${l.success.length} I can)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks1 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHER.test(text) && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s names and no emoji (outside the tc field)`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer and a build file`);
});
ok(UNIT[4] && /^Project/.test(UNIT[4].title) && T.criteria('tc2b-5-make', []).length === 5 && T.criteria('tc2b-6-improve', []).length === 4 && T.criteria('tc2b-4-change', []).length === 3,
  'lesson 5 is the design-and-make project with five success criteria; lesson 6 has four, lesson 4 three');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    page: () => stageState.pageIdx,
    // start, run n frames (fn(f) before each) and log every new speech bubble on the page showing: ["name:words"]
    run(n, fn) {
      const said = [], last = new Map(); stageStart();
      for (let f = 0; f < n; f++) {
        if (fn) fn(f); stageFrame();
        for (const s of stageState.sprites) { const t = s.say || ''; if (t !== (last.get(s) || '')) { if (t) said.push(s.name + ':' + t); last.set(s, t); } }
      }
      return said;
    },
    click: n => { const s = TT.sp(n); if (s) stageFireClick(s.x, s.y); },
    reset() { stageStop(); ks1SwitchPage(0); }
  };
};
const state = page => page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
  pages: stageState.pages.map(p => p.sprites.map(s => s.name).join('+')), at: stageState.pageIdx, ui: !!document.querySelector('#ks1-ui .ks1-strip, #ks1-ui .ks1-hint'),
  next: lessonActive && lessonsMod ? lessonNeighbours(lessonsMod.lesson(lessonActive.id)).next.map(l => l.id) : null }));
async function open(page, id, viaNext) {
  if (BUILD) await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]);
  else {
    await page.evaluate(([id, viaNext]) => { try { stageStop(); } catch (e) {} clearDirty(); window.__lsOpen = viaNext ? lessonGoNext() : lessonOpenStarter(id); }, [id, viaNext]); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(n => projectType === 'stage' && stageState && keyStage === 'ks1' && stageState.pages && stageState.pages.length === n, T.SPECS[id].pages.length, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return state(page);
}
const answer = (page, id) => page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.apply.toString(), T.answerArgs(id)]);
const snap = page => page.evaluate(`(${T.snapshot.toString()})()`);
const J = JSON.stringify;

// One game of a one-question quiz: tap the wrong answer, then the right one. Returns what was said and where the quiz was.
const play = (page, wrong, right) => page.evaluate(([wrong, right]) => {
  const o = {}, W = TT.sp(wrong), R = TT.sp(right);
  o.said = TT.run(330, f => {
    if (f === 20) TT.click(wrong); if (f === 26) o.wrongSay = W ? W.say : null; if (f === 70) { o.pageAfterWrong = TT.page(); o.wrongBack = W ? Math.round(W.x - W._sx) : null; TT.click(right); }
    if (f === 76) o.rightSay = R ? R.say : null; if (f === 110) o.pageSoon = TT.page();
  });
  o.page = TT.page(); o.bd = stageState.backdrops[stageState.backdropIdx].name; TT.reset(); return o;
}, [wrong, right]);

const CHECKS = {
  // 1 · a sequence has a start: the flag starts the rocket, a tap starts the buggy
  'tc2b-1-start': async (page, id) => {
    const go = () => page.evaluate(() => {
      const R = TT.sp('Rocket'), B = TT.sp('Buggy'), S = TT.sp('Twinkle'), y0 = R.y, x0 = B.x, o = {};
      o.said = TT.run(260, f => { if (f === 100) { o.up = Math.round(y0 - R.y); o.buggyBeforeTap = Math.round(B.x - x0); TT.click('Buggy'); TT.click('Twinkle'); } if (f === 110) o.star = S.size; });
      o.buggy = Math.round(B.x - x0); o.gy = KS1_GY; o.step = KS1_STEP; TT.reset(); return o;
    });
    const s = await go(); await answer(page, id); const a = await go();
    ok(s.up === 0 && s.buggy === 0 && s.said.join() === 'Zib:Hello! I am Zib.' && s.star === 130,
      'Ready, steady, start: in the starter the flag starts Zib and a tap starts Twinkle; the rocket and the buggy have no start, so they do nothing ' + J(s));
    ok(a.up === 5 * a.gy && a.said.includes('Rocket:Lift off!') && a.buggyBeforeTap === 0 && a.buggy === 4 * a.step,
      'Ready, steady, start: with a flag start the rocket lifts off on GO; with a tap start the buggy waits until it is tapped ' + J(a));
  },
  // 2 · a sequence has an outcome: two sequences match, a third does not, and the buggy's new sequence reaches the pad
  'tc2b-2-outcomes': async (page, id) => {
    const go = () => page.evaluate(x0 => {
      const sq = n => Math.round((TT.sp(n).x - x0) / KS1_STEP * 10) / 10, o = {};
      TT.run(220, f => { if (f === 100) { o.rocketBeforeTap = sq('Rocket'); TT.click('Rocket'); } });
      Object.assign(o, { zib: sq('Zib'), tock: sq('Tock'), rocket: sq('Rocket'), buggy: sq('Buggy') }); TT.reset(); return o;
    }, T.LANE_X0);
    const s = await go(); await answer(page, id); const a = await go();
    ok(s.zib === 8 && s.tock === 8 && s.rocketBeforeTap === 0 && s.rocket === 7 && s.buggy === 3,
      'What will happen?: in the starter Zib (4 + 4) and Tock (8) have the same outcome, the rocket (10 − 3, on a tap) does not, and the buggy stops 9 squares short of the pad ' + J(s));
    ok(a.zib === 8 && a.tock === 8 && a.buggy === T.PAD, 'What will happen?: a changed sequence gives a new outcome: the buggy stops on the pad, 12 squares along ' + J(a));
  },
  // 3 · build the quiz from the design
  'tc2b-3-design': async (page, id) => {
    const s = await play(page, 'Sun', 'Moon'); await answer(page, id); const a = await play(page, 'Sun', 'Moon');
    ok(s.said.join() === 'Zib:' + T.Q1 && s.page === 0 && !s.wrongSay && !s.rightSay, 'Zib’s quiz question: in the starter Zib asks the question but tapping the Moon or the Sun does nothing ' + J(s));
    ok(a.said.join() === ['Zib:' + T.Q1, 'Sun:' + T.NO, 'Moon:' + T.YES, 'Zib:' + T.WELL].join() && a.pageAfterWrong === 0 && a.wrongBack === 0 && a.pageSoon === 0 && a.page === 1 && a.bd === 'Well done',
      'Zib’s quiz question: built from the design, the Sun says try again and wobbles back; the Moon says yes, waits, then the quiz goes to page 2 where Zib says well done ' + J(a));
  },
  // 4 · change the design: new question, new pictures, and the program still works
  'tc2b-4-change': async (page, id) => {
    const s = await play(page, 'Sun', 'Moon'), sc = T.criteria(id, await snap(page));
    await answer(page, id);
    const ac = T.criteria(id, await snap(page)), first = await page.evaluate(() => stageState.backdrops[stageState.backdropIdx].name), a = await play(page, 'Dog', 'Robot');
    ok(s.page === 1 && sc.map(c => c.ok).join() === 'false,false,true', 'A new question: the starter is the working Moon quiz: nothing in the design has changed yet ' + J({ s: s.said, sc: sc.map(c => c.ok) }));
    ok(ac.every(c => c.ok) && first === 'Deep space' && a.said.join() === ['Zib:' + T.Q4, 'Dog:' + T.NO, 'Robot:' + T.YES, 'Zib:' + T.WELL].join() && a.pageAfterWrong === 0 && a.page === 1,
      'A new question: the example asks about the robot, with a robot and a dog on a new backdrop, and the quiz still works ' + J({ a, ac: ac.map(c => c.ok) }));
  },
  // 5 · the project
  'tc2b-5-make': async (page, id) => {
    const s = await play(page, 'Dog', 'Bird'), sc = T.criteria(id, await snap(page));
    await answer(page, id);
    const ac = T.criteria(id, await snap(page)), a = await play(page, 'Dog', 'Bird');
    ok(!sc.some(c => c.ok) && !s.said.length && s.page === 0, 'Project: my own quiz — the starter meets none of the success criteria and does nothing yet ' + J(sc.map(c => c.ok)));
    ok(ac.every(c => c.ok), 'Project: my own quiz — the example meets all five success criteria ' + J(ac.map(c => c.ok)));
    ok(a.said.join() === ['Zib:' + T.Q5, 'Dog:Not me!', 'Bird:Yes! I can fly.', 'Zib:You did it!'].join() && a.pageAfterWrong === 0 && a.page === 1,
      'Project: my own quiz — the example plays: the dog says no, the bird says yes and the quiz goes to the last page ' + J(a));
  },
  // 6 · evaluate: two bugs, then a second question and a new feature
  'tc2b-6-improve': async (page, id) => {
    const bugs = await page.evaluate(() => {
      const o = {}; TT.run(140, f => { if (f === 20) TT.click('Rocket'); }); o.afterRocket = TT.page(); TT.reset();
      TT.run(140, f => { if (f === 20) TT.click('Planet'); }); o.afterPlanet = TT.page(); TT.reset(); return o;
    });
    const sc = T.criteria(id, await snap(page));
    await answer(page, id);
    const ac = T.criteria(id, await snap(page));
    const a = await page.evaluate(() => {
      const o = {};
      o.said = TT.run(520, f => {
        if (f === 20) TT.click('Planet'); if (f === 100) { o.afterPlanet = TT.page(); TT.click('Rocket'); }
        if (f === 200) { o.afterRocket = TT.page(); TT.click('Moon'); } if (f === 290) { o.afterMoon = TT.page(); TT.click('Sun'); }
      });
      o.page = TT.page(); o.bd = stageState.backdrops[stageState.backdropIdx].name; TT.reset(); return o;
    });
    ok(bugs.afterRocket === 0 && bugs.afterPlanet === 1 && !sc.some(c => c.ok),
      'Make it better: the starter has both bugs (the rocket starts page 1 again, the planet moves the quiz on) and meets none of the criteria ' + J({ bugs, sc: sc.map(c => c.ok) }));
    ok(ac.every(c => c.ok), 'Make it better: the example meets all four criteria ' + J(ac.map(c => c.ok)));
    ok(a.afterPlanet === 0 && a.afterRocket === 1 && a.afterMoon === 1 && a.page === 2 && a.bd === 'Well done' &&
      a.said.join() === ['Zib:Which one is the rocket?', 'Planet:' + T.NO, 'Rocket:' + T.YES, 'Zib:' + T.Q6, 'Moon:' + T.NO, 'Sun:Yes! Very hot!', 'Zib:' + T.WELL].join(),
      'Make it better: debugged and improved, the quiz asks two questions and only the right answers move on, to the Well done page ' + J(a));
    // the app fix: a character changed before "go to page" is put back by Stop, on every page; a page come back to starts again
    const fix = await page.evaluate(() => {
      const p = stageState.pages, P = p[0].sprites.find(s => s.name === 'Planet'), R = p[0].sprites.find(s => s.name === 'Rocket'), M = p[1].sprites.find(s => s.name === 'Moon');
      const keep = [P.ks1, R.ks1], x0 = P.x, y0 = R.y, o = {};
      M.size = 70;
      P.ks1 = [[{ t: 'tap' }, { t: 'right', n: 3 }, { t: 'grow', n: 2 }, { t: 'hide' }]]; R.ks1 = [[{ t: 'tap' }, { t: 'up', n: 2 }, { t: 'go_page', n: 2 }]];
      TT.run(120, f => { if (f === 10) TT.click('Planet'); if (f === 50) { o.hidden = !P.visible && P.size === 130 && Math.round(P.x - x0) === 144; R.visible && stageFireClick(R.x, R.y); } });
      o.page = TT.page(); stageStop();
      o.back = P.visible && P.size === 100 && Math.round(P.x - x0) === 0 && Math.round(R.y - y0) === 0; o.moon = M.size; o.stays = TT.page();
      ks1SwitchPage(0);
      P.ks1 = [[{ t: 'tap' }, { t: 'right', n: 3 }]]; R.ks1 = [[{ t: 'tap' }, { t: 'go_page', n: 1 }]];
      TT.run(120, f => { if (f === 10) TT.click('Planet'); if (f === 50) { o.moved = Math.round(P.x - x0); TT.click('Rocket'); } });
      o.again = Math.round(P.x - x0); o.page2 = TT.page(); TT.reset();
      M.size = 100; P.ks1 = keep[0]; R.ks1 = keep[1]; return o;
    });
    ok(fix.hidden && fix.page === 1 && fix.back && fix.moon === 70 && fix.stays === 1,
      'go to page: Stop puts the characters of the page that was left back (shown, their size, their place) and keeps the size of the ones on the new page ' + J(fix));
    ok(fix.moved === 144 && fix.again === 0 && fix.page2 === 0, 'go to page: a page that is opened again in the same run starts as it was at the flag ' + J(fix));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (let i = 0; i < IDS.length; i++) {
    const id = IDS[i], l = UNIT[i];
    if (!l) continue;
    const o = await open(page, id, i > 0);
    ok(o.ks === 'ks1' && o.ui && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the picture-block editor with its Lesson card${i > 0 && !BUILD ? ', by Next lesson' : ''}`);
    ok(o.at === 0 && o.pages.join(' | ') === T.SPECS[id].pages.map(p => p.sprites.map(s => s.name).join('+')).join(' | '), `${id}: the starter has its pages and characters (${o.pages.join(' | ')})`);
    if (!BUILD) ok((o.next || []).join() === (IDS[i + 1] || ''), `${id}: Next lesson leads to ${IDS[i + 1] || 'nothing (the end of the unit)'}`);
    await CHECKS[id](page, id);
  }
} catch (e) { ok(false, 'unit-tc2b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
