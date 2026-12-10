// Selection in quizzes — the Stage Lab unit that follows Teach Computing Year 5, Programming B (lessons/units/tc5b.js, 6 lessons).
// Every lesson is complete and carries its `tc` link; every starter opens in the real app with its Lesson card; Next lesson
// goes through the unit in order; for lessons 1–3 the intended answer (lessons/builds/tc5b/unit.mjs ANSWERS) does what the
// lesson promises while the bare starter does not; for the design/make lessons 4–6 the starter fails the success criteria,
// the example meets them and runs.
// TC5B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc5b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc5b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC5B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc5b-1-corridors', 'tc5b-2-buzzers', 'tc5b-3-question', 'tc5b-4-design', 'tc5b-5-testing', 'tc5b-6-improve'];
const TCC = ['Exploring conditions', 'Selecting outcomes', 'Asking questions', 'Designing a quiz', 'Testing a quiz', 'Evaluating a quiz'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['design', 'ssr', 'reason', 'data'];
const OTHERS = /Scratch|ScratchJr|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
const TAKEN = /\b(Pip|Bramble|Dot|Bun|Biscuit|Bolt|Tilly|Sparky)\b/;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  const { tc, ...rest } = l, text = JSON.stringify(rest);
  ok(l.unit === `Selection in quizzes · Block 1 · Lesson ${m}` && l.years === 'Year 5' && l.ks === 'ks2' && l.type === 'stage' && l.tool === 'Stage Lab blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, ${l.tool}, 60 minutes`);
  ok(tc && tc.year === 5 && tc.unit === 'Programming B: Selection in quizzes' && tc.lesson === m && tc.title === TCC[i], `${l.id}: follows TCC Year 5 ${tc && tc.unit}, lesson ${tc && tc.lesson} “${tc && tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s))
    && /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} I can)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHERS.test(text) && !TAKEN.test(text) && !/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s names, no other unit’s characters, no emoji`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')) && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: starter + picture + build file`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id], `${l.id}: has a spec and an intended answer`);
});
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');
// the success criteria read real Blockly XML (ids, extra attributes, shadows) as well as the unit's own
{
  const real = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="st_when_flag" id="a1" x="20" y="20"><next><block type="st_say_secs" id="a2"><field name="TXT">Welcome to my quiz about &quot;frogs&quot; &amp; toads.</field><field name="SECS">2</field><next>'
    + '<block type="st_ask" id="a3"><field name="Q">Is a frog an amphibian? (yes or no)</field><next><block type="st_if_else" id="a4"><value name="COND"><block type="logic_compare" id="a5"><field name="OP">EQ</field>'
    + '<value name="A"><shadow type="math_number" id="s1"><field name="NUM">0</field></shadow><block type="st_answer" id="a6"></block></value><value name="B"><shadow type="math_number" id="s2"><field name="NUM">10</field></shadow><block type="text" id="a7"><field name="TEXT">yes</field></block></value></block></value>'
    + '<statement name="DO"><block type="st_say_secs" id="a8"><field name="TXT">Yes!</field><field name="SECS">2</field></block></statement><statement name="ELSE"><block type="st_play_sound" id="a9"><field name="SND">boing</field></block></statement></block></next></block></next></block></next></block></xml>';
  const sc = T.readXml(real);
  ok(sc.length === 1 && sc[0].length === 4 && sc[0][1].f.TXT === 'Welcome to my quiz about "frogs" & toads.' && sc[0][3].v.COND.v.A.t === 'st_answer' && sc[0][3].s.ELSE[0].f.SND === 'boing'
    && T.criteria('tc5b-4-design', { Quill: real }).every(c => c.ok), 'the criteria reader understands XML as the app saves it (ids, shadows under blocks, escaped text)');
}

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    sx: s => Math.round(s.x - CW / 2), sy: s => Math.round(CH / 2 - s.y),
    answer(a) {
      for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).xml = p;
      stageLoadSpriteScripts(stageSel);
    },
    // start, run n frames (fn(f) before each) and log every new speech bubble: [{f, n, t}]
    run(n, fn) {
      const said = [], last = {}; stageStart();
      for (let f = 0; f < n; f++) {
        if (fn) fn(f); stageFrame();
        for (const s of stageState.sprites) { const t = s.say || ''; if (t !== (last[s.name] || '')) { if (t) said.push({ f, n: s.name, t }); last[s.name] = t; } }
      }
      return said;
    },
    click: n => { const s = TT.sp(n); stageFireClick(s.x, s.y); },
    // type the next answer whenever a question is open; returns the questions asked
    typist(answers) {
      const asked = []; let k = 0;
      return { asked, tick() { if (stAsking) { asked.push(document.getElementById('stage-ask-q').textContent); document.getElementById('stage-ask-in').value = answers[Math.min(k++, answers.length - 1)]; stFinishAsk(); } } };
    },
    // play a flag-started quiz with these answers. keep = leave it running at the end (the next player presses Run without Stop)
    quiz(n, answers, keep) {
      const Q = TT.sp('Quill'), ty = TT.typist(answers), bd = () => stageState.backdrops[stageState.backdropIdx].name; let early = null;
      const said = TT.run(n, f => { ty.tick(); if (f === 30) early = { size: Q.size, bd: bd() }; });
      const out = { asked: ty.asked, said: said.filter(s => s.n === 'Quill').map(s => s.t), early, size: Q.size, bd: bd(), score: stScore, playing: stagePlaying };
      if (!keep) stageStop(); return out;
    },
    progs: () => Object.fromEntries(stageState.sprites.map(s => [s.name, s.xml || '']))
  };
};
async function open(page, id) {
  if (BUILD) { await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]); }
  else {
    await page.evaluate(id => { clearDirty(); window.__lsOpen = lessonOpenStarter(id); }, id); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(() => projectType === 'stage' && stageState && blocklyWorkspace, null, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
    names: stageState.sprites.map(s => s.name), costumes: stageState.sprites.every(s => s.costumes.length && s.costumes.every(c => c.vec && c.vec.shapes.length > 5)),
    backdrops: stageState.backdrops.map(b => b.name), blocks: blocklyWorkspace.getAllBlocks(false).length }));
}
const crit = (id, progs) => T.criteria(id, progs);
const [Q1, Q2, Q3] = T.SPACE, WELCOME = 'Welcome to my quiz about space.', BYE = 'Thank you for playing my quiz.';

const CHECKS = {
  // 1 Exploring conditions
  'tc5b-1-corridors': async (page, a) => {
    // a route through the corridors that touches no wall and no ink, in block coordinates
    const path = [[-420, 155], [-20, 155], [-20, 225], [340, 225], [340, -45], [-340, -45], [-340, -220], [380, -220]];
    const probe = () => page.evaluate(([START, path]) => {
      const P = TT.sp('Pogo'), home = () => TT.sx(P) === START[0] && TT.sy(P) === START[1];
      const conditions = (new DOMParser().parseFromString(P.xml, 'text/xml')).querySelectorAll('block[type="st_key_pressed"], block[type="st_touching_color"]').length;
      // put Pogo down at a stage pixel and see what his conditions make of it
      const drop = (x, y) => { let said = ''; TT.run(40, f => { if (f === 5) { P.x = x; P.y = y; } if (f > 5 && P.say) said = P.say; }); const out = { home: home(), said }; stageStop(); return out; };
      const wall = drop(300, 190), door = drop(850, 505), ink = drop(480, 242), floor = drop(200, 280);
      // then steer him along the route with the arrow keys
      let i = 0, found = false, sentBack = 0;
      const K = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'];
      TT.run(900, f => {
        K.forEach(k => keys[k] = false); if (f < 5 || found) return;
        if (P.say === 'You found quiz club!') { found = true; return; }
        if (i > 0 && home()) sentBack++;
        if (i >= path.length) return;
        const [tx, ty] = path[i], x = TT.sx(P), y = TT.sy(P);
        if (x < tx) keys.ArrowRight = true; else if (x > tx) keys.ArrowLeft = true; else if (y < ty) keys.ArrowUp = true; else if (y > ty) keys.ArrowDown = true; else i++;
      });
      K.forEach(k => keys[k] = false); const end = [TT.sx(P), TT.sy(P)]; stageStop();
      return { conditions, wall, door, ink, floor, steer: { legs: i, found, sentBack, end } };
    }, [T.START, path]);
    const b1 = await probe(); await page.evaluate(a => TT.answer(a), a); const a1 = await probe();
    ok(b1.conditions === 6 && b1.wall.said === 'You found quiz club!' && !b1.wall.home && b1.door.home && !b1.door.said && !b1.ink.home && !b1.floor.home && !b1.floor.said,
      'Find the quiz club: the starter has six conditions, but a wall cheers, the door sends Pogo back and the ink does nothing ' + JSON.stringify(b1));
    ok(a1.conditions === 7 && a1.wall.home && !a1.wall.said && a1.door.said === 'You found quiz club!' && !a1.door.home && a1.ink.home && !a1.floor.home && !a1.floor.said,
      'Find the quiz club: with the conditions swapped and the ink condition added, walls and ink send Pogo back and the door cheers ' + JSON.stringify({ wall: a1.wall, door: a1.door, ink: a1.ink, floor: a1.floor }));
    ok(a1.steer.found && a1.steer.sentBack === 0, 'Find the quiz club: the arrow keys can steer Pogo all the way to the gold door ' + JSON.stringify(a1.steer));
  },
  // 2 Selecting outcomes
  'tc5b-2-buzzers': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        const N = TT.sp('Nettle'), P = TT.sp('Pogo'), log = {};
        TT.run(200, f => { keys.KeyA = f >= 60 && f < 100; keys.KeyL = f >= 120 && f < 160; if ([50, 80, 110, 140, 180].includes(f)) log[f] = [N.say, N.say ? !!N.thinking : false, P.size]; });
        keys.KeyA = keys.KeyL = false; stageStop(); return log;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    const j = JSON.stringify;
    ok(Object.values(r.before).every(v => j(v) === j(['', false, 100])), 'Fingers on buzzers: in the starter the condition is checked once, so holding A (or L) does nothing ' + j(r.before));
    ok(j(r.after[50]) === j(['Hmm…', true, 100]) && j(r.after[80]) === j(['Buzz!', false, 100]) && j(r.after[110]) === j(['Hmm…', true, 100]) && r.after[140][2] === 130 && r.after[180][2] === 100,
      'Fingers on buzzers: if then else in a forever loop gives two outcomes — Nettle says Buzz! while A is held and thinks Hmm… when it is not; Pogo is 130% while L is held, else 100% ' + j(r.after));
  },
  // 3 Asking questions
  'tc5b-3-question': async (page, a) => {
    const click = (who, word) => page.evaluate(([who, word]) => {
      const S = TT.sp(who), y0 = S.y, ty = TT.typist([word]); let jumped = false;
      const said = TT.run(330, f => { if (f === 20) TT.click(who); ty.tick(); if (S.y < y0 - 30) jumped = true; });
      stageStop(); return { asked: ty.asked.join(), jumped, said: said.filter(s => s.n === who).map(s => s.t).join(' | ') };
    }, [who, word]);
    const n1 = await click('Nettle', 'yes'), n2 = await click('Nettle', 'no'), b1 = await click('Quill', 'no'), b2 = await click('Quill', 'yes');
    ok(n1.asked === 'Shall I jump? (yes or no)' && n1.jumped && !n1.said && !n2.jumped && n2.said === 'OK, I will keep still.', 'Quill asks a question: Nettle’s example branches — yes makes her jump, no makes her say she will keep still ' + JSON.stringify({ n1, n2 }));
    ok(b1.asked === 'Is a spider an insect? (yes or no)' && b1.said === 'Thank you for your answer.' && b2.said === b1.said, 'Quill asks a question: in the starter Quill gives the same reply to no and to yes ' + JSON.stringify({ b1, b2 }));
    await page.evaluate(a => TT.answer(a), a);
    const a1 = await click('Quill', 'no'), a2 = await click('Quill', 'yes'), a3 = await click('Quill', 'No');
    ok(a1.said === 'Correct! A spider has eight legs.' && /^Not this time/.test(a2.said) && a3.said === a2.said, 'Quill asks a question: the answer now directs the flow — no takes the then branch, yes (and No) take the else branch, never both ' + JSON.stringify({ a1, a2, a3 }));
  },
  // 4 Designing a quiz (design lesson: criteria)
  'tc5b-4-design': async (page, a) => {
    const start = crit('tc5b-4-design', await page.evaluate(() => TT.progs()));
    const s1 = await page.evaluate(() => TT.quiz(300, ['yes']));
    const r = await page.evaluate(a => { TT.answer(a); return { yes: TT.quiz(400, ['yes']), no: TT.quiz(400, ['no']), progs: TT.progs() }; }, a);
    const end = crit('tc5b-4-design', r.progs);
    ok(!start.some(c => c.ok) && s1.asked.join() === '…' && s1.said.join() === 'Welcome to my quiz about …', 'Plan your quiz: the frame meets none of the success criteria and has no outcomes yet ' + JSON.stringify({ start: start.map(c => c.ok), s1: s1.said }));
    ok(end.length === 4 && end.every(c => c.ok), 'Plan your quiz: the example (question 1 of the space quiz) meets every criterion ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.yes.asked.join() === Q1[0] && r.yes.said.join('|') === [WELCOME, Q1[2]].join('|') && r.no.said.join('|') === [WELCOME, Q1[3]].join('|'), 'Plan your quiz: the example runs — yes gets the right-answer outcome, no gets the other ' + JSON.stringify({ yes: r.yes.said, no: r.no.said }));
  },
  // 5 Testing a quiz (make lesson: criteria + the planted bug)
  'tc5b-5-testing': async (page, a) => {
    const start = crit('tc5b-5-testing', await page.evaluate(() => TT.progs()));
    const s = await page.evaluate(() => ({ yes: TT.quiz(400, ['yes']), no: TT.quiz(400, ['no']) }));
    ok(!start.every(c => c.ok) && !start[0].ok && s.yes.said.includes(Q1[3]) && s.no.said.includes(Q1[2]) && s.yes.asked.length === 1,
      'Build and test your quiz: the starter has one question, and testing shows its outcomes are the wrong way round ' + JSON.stringify({ start: start.map(c => c.ok), yes: s.yes.said, no: s.no.said }));
    const r = await page.evaluate(a => { TT.answer(a); return { right: TT.quiz(900, ['yes', 'no', 'yes']), wrong: TT.quiz(900, ['no', 'yes', 'maybe']), progs: TT.progs() }; }, a);
    const end = crit('tc5b-5-testing', r.progs);
    ok(end.length === 4 && end.every(c => c.ok), 'Build and test your quiz: the example quiz meets every criterion ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.right.asked.join('|') === [Q1[0], Q2[0], Q3[0]].join('|') && r.right.said.join('|') === [WELCOME, Q1[2], Q2[2], Q3[2], BYE].join('|') && r.wrong.said.join('|') === [WELCOME, Q1[3], Q2[3], Q3[3], BYE].join('|'),
      'Build and test your quiz: the example asks three questions; right answers and wrong answers each get their own outcome ' + JSON.stringify({ right: r.right.said, wrong: r.wrong.said }));
  },
  // 6 Evaluating a quiz (make lesson: criteria + the improvements)
  'tc5b-6-improve': async (page, a) => {
    const start = crit('tc5b-6-improve', await page.evaluate(() => TT.progs()));
    // two players, one after the other, without pressing Stop in between; the second types capital letters
    const twice = () => page.evaluate(() => {
      const first = TT.quiz(1000, ['no', 'yes', 'no'], true), second = TT.quiz(1000, ['Yes', 'No', 'Yes']);
      TT.sp('Quill').size = 100; stageState.backdropIdx = 0; return { first, second };
    });
    const s = await twice();
    ok(!start.every(c => c.ok) && start[3].ok && !start[0].ok && !start[1].ok && !start[2].ok, 'Make your quiz better: the starter is a whole quiz but has no setup, no or and no score ' + JSON.stringify(start.map(c => c.ok)));
    ok(s.first.size === 40 && s.first.bd === 'Quiz over' && s.second.early.size === 40 && s.second.early.bd === 'Quiz over' && s.second.said.join('|') === [WELCOME, Q1[3], Q2[3], Q3[3], BYE].join('|'),
      'Make your quiz better: in the starter the second player starts with a small Quill on the Quiz over backdrop, and Yes / No with capitals are marked wrong ' + JSON.stringify({ first: [s.first.size, s.first.bd], second: s.second.early, said: s.second.said }));
    const progs = await page.evaluate(a => { TT.answer(a); return TT.progs(); }, a);
    const end = crit('tc5b-6-improve', progs), e = await twice();
    ok(end.length === 4 && end.every(c => c.ok), 'Make your quiz better: the improved quiz meets every criterion ' + JSON.stringify(end.map(c => c.ok)));
    ok(e.first.size === 40 && e.first.score === 0 && e.second.early.size === 100 && e.second.early.bd === 'Quiz hall' && e.second.said.join('|') === [WELCOME, Q1[2], Q2[2], Q3[2], BYE].join('|') && e.second.score === 3 && e.second.size === 100,
      'Make your quiz better: setup code gives the second player a fresh quiz, or accepts Yes as well as yes, and the score counts 3 right answers ' + JSON.stringify({ first: [e.first.size, e.first.bd, e.first.score], second: e.second.early, said: e.second.said, score: e.second.score }));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (const l of UNIT) {
    if (!l) continue;
    const id = l.id, o = await open(page, id), spec = T.SPECS[id];
    ok(o.ks === 'ks2' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the Stage Lab blocks editor with its Lesson card (${o.names.join(', ')})`);
    ok(o.names.join() === spec.sprites.map(s => s.name).join() && o.backdrops.join() === spec.backdrops.map(b => b.name).join() && o.costumes && o.blocks > 0,
      `${id}: the starter has its sprites (drawn costumes), backdrops (${o.backdrops.join(', ')}) and a program on the workspace (${o.blocks} blocks)`);
    if (CHECKS[id]) await CHECKS[id](page, T.ANSWERS[id]);
    else ok(false, `${id}: has a check`);
  }
  await page.waitForFunction(() => typeof lessonsMod !== 'undefined' && lessonsMod && lessonsMod.lesson);
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)); return [n.prev.length ? n.prev[0].id : '', n.next.length ? n.next[0].id : ''].join('>'); }), IDS);
  ok(chain.map(c => c.split('>')[1]).join() === IDS.slice(1).concat('').join() && chain.map(c => c.split('>')[0]).join() === [''].concat(IDS.slice(0, -1)).join(), 'Next lesson goes through the unit in order and stops after lesson 6: ' + chain.map(c => c.split('>')[1] || 'end').join(' → '));
  // the black the pupils are told to pick for the ink is on the block's colour chooser, where the Lesson card says
  const pal = await page.evaluate(() => { const c = (Blockly.FieldColour && (Blockly.FieldColour.COLOURS || (Blockly.FieldColour.prototype && Blockly.FieldColour.prototype.colours_))) || null; const cols = (Blockly.FieldColour && Blockly.FieldColour.COLUMNS) || 7; return c ? { n: c.length, cols, black: c.indexOf('#000000') } : null; });
  ok(pal && pal.black === pal.cols - 1, 'the colour chooser on “touching colour ?” has black as the last square of its top row ' + JSON.stringify(pal));
} catch (e) { ok(false, 'unit-tc5b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
