// Sensing movement — the Stage Lab unit that follows the Teach Computing Curriculum's Year 6 "Programming B: Sensing
// movement" (lessons/units/tc6b.js, 6 lessons), taught on the on-screen micro:bit. Every lesson is complete; every starter
// opens in the real app with its Lesson card and Next lesson walks the unit in order; and for lessons 1–4 the intended
// answer (lessons/builds/tc6b/unit.mjs ANSWERS) does what the lesson promises while the bare starter does not. Lessons 5
// and 6 are projects: the starter fails the success criteria, the example meets them all and works.
// The micro:bit is driven the way a pupil drives it: real pointer presses on buttons A and B and the Shake chip
// (mbPointerDown / mbPointerUp) and a drag of the Compass slider in the sensors panel, with the real engine.
// It also covers what this unit added to the app: "show number" takes a value (old projects still load), a button press
// counts once however long it is held, and the eight arrows are drawn correctly.
// TC6B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc6b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc6b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const BUILD = process.env.TC6B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc6b-1-hello', 'tc6b-2-path', 'tc6b-3-tally', 'tc6b-4-compass', 'tc6b-5-design', 'tc6b-6-steps'];
const TCC = ['The micro:bit', 'Go with the flow', 'Sensing inputs', 'Finding your way', 'Designing a step counter', 'Making a step counter'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(U.LESSONS.map(l => l.id).join() === IDS.join() && UNIT.every(Boolean), `6 lessons in unit order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const at = ALL.findIndex(l => l.id === IDS[0]);
ok(ALL.slice(at, at + 6).map(l => l.id).join() === IDS.join(), 'the six lessons sit together in the library, in order');
const KEYS = ['design', 'ssr', 'reason', 'data'];
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  // "micro:bit" is the device's own name and is allowed in this unit; every other product name is still kept out
  const others = /Scratch|ScratchJr|MakeCode|Microsoft|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Crumble|Flock|Flip Computing|Code\.org|Barefoot/;
  const text = JSON.stringify(Object.assign({}, l, { tc: undefined }));
  ok(l.unit === `Sensing movement · Block 1 · Lesson ${m}` && l.years === 'Year 6' && l.ks === 'ks2' && l.type === 'stage' && l.tool === 'Stage Lab micro:bit blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, ${l.tool}, 60 minutes`);
  ok(l.tc && l.tc.year === 6 && l.tc.unit === 'Programming B: Sensing movement' && l.tc.lesson === m && l.tc.title === TCC[i], `${l.id}: follows TCC Year 6 ${l.tc && l.tc.unit}, lesson ${m} “${l.tc && l.tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s))
    && /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} “I can”)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!others.test(text), `${l.id}: no other product’s names (micro:bit, the device, is allowed)`);
  ok(!/official|endorsed|approved by/i.test(text), `${l.id}: does not call itself official or endorsed`);
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text) && (text.match(/—/g) || []).length === 0, `${l.id}: no emoji and no em dashes in the lesson text`);
  const need = l.need.join(' ');
  ok(/works entirely on the on-screen micro:bit/.test(need) && /Teach Computing unit uses real micro:bits/.test(need) && /micro:bit button above the sprite list/.test(need) && /\.hex file/.test(need),
    `${l.id}: “need” says the lesson works on the on-screen micro:bit and how a school with real ones can use them`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer and a build wrapper`);
});
ok(UNIT.slice(4).every(l => l && /^Project/.test(l.title)) && T.criteria('tc6b-5-design', {}).length === 5 && T.criteria('tc6b-6-steps', {}).length === 5, 'lessons 5 and 6 are projects with five success criteria each');
const CAST = /\b(Pip|Bramble|Dot|Bun|Biscuit|Bolt|Tilly|Sparky|Hattie|Fitz|Skip|Quill|Skitter|Doodle)\b/;
ok(!CAST.test(JSON.stringify(UNIT)) && !CAST.test(JSON.stringify(T.SPECS)), 'the unit has its own cast (Rowan and the micro:bit), none borrowed from other units');

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    mb: () => TT.sp('micro:bit'),
    answer(a) {
      for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).xml = p;
      (a.vars || []).forEach(v => { if (!stageState.vars.includes(v)) stageState.vars.push(v); });
      stageLoadSpriteScripts(stageSel);
    },
    fresh() { stVars = {}; stVarShown = {}; },
    start(n = 5) { TT.fresh(); stageStart(); TT.step(n); },
    step(n) { for (let i = 0; i < n && stagePlaying; i++) stageFrame(); },
    // the 25 lights as a string of 0s and 1s, and the same for a named icon, an arrow, a "show leds" picture and a digit
    bits: p => String(p).padEnd(25, '.').slice(0, 25).replace(/[#1-9]/g, '1').replace(/[^1]/g, '0'),
    leds: () => mbState(TT.mb()).leds.map(v => (v ? 1 : 0)).join(''),
    icon: n => TT.bits(MB_ICONS[n]), arrow: n => TT.bits(mbArrow(n)),
    glyph: ch => { const o = {}; mbSetGlyph(o, String(ch)); return o.leds.map(v => (v ? 1 : 0)).join(''); },
    // where a control of the on-screen micro:bit is on the stage: A, B, AB, SHAKE or LOGO
    at(id) { const s = TT.mb(), h = mbControls().find(c => c.id === id), sc = (s.size || 100) / 100; return { x: s.x + h.cx * sc, y: s.y + h.cy * sc }; },
    // a real press: pointer down on the control, held for some frames, then up
    press(id, hold = 6, after = 12) { const hit = mbPointerDown(TT.at(id)); TT.step(hold); mbPointerUp(); TT.step(after); return hit; },
    shake(after = 6) { const hit = mbPointerDown(TT.at('SHAKE')); mbPointerUp(); TT.step(after); return hit; },
    // drag the Compass slider of the sensors panel to a heading
    compass(deg, after = 4) { const L = mbPanelLayout(); mbPointerDown({ x: L.tx0 + (L.tx1 - L.tx0) * deg / 359, y: L.y + MB_PANEL.padTop + MB_PANEL.rowH / 2 }); mbPointerUp(); TT.step(after); return stMbSensors.compass; },
    randomly(seq, fn) { const real = Math.random; let k = 0; Math.random = () => seq[k++ % seq.length]; try { return fn(); } finally { Math.random = real; } },
    progs: () => Object.fromEntries(stageState.sprites.map(s => [s.name, s.xml || ''])),
    // the program as the app would send it to a real micro:bit
    python() { stageSel = stageState.sprites.indexOf(TT.mb()); stageLoadSpriteScripts(stageSel); return mbToPython(); }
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
  await page.evaluate(() => { try { stageStop(); } catch (e) {} TT.fresh(); });
  return page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
    names: stageState.sprites.map(s => s.name), vars: stageState.vars.slice(), board: stageState.sprites[0].costumes[0].builtin, sel: stageSel, backdrop: !!(stageState.backdrops[0] && stageState.backdrops[0].vec),
    send: getComputedStyle(document.getElementById('sp-mbsend')).display !== 'none' }));
}
const J = JSON.stringify;
const realBoard = py => /^from microbit import \*/m.test(py) && !/is not available on a real micro:bit/.test(py);

const CHECKS = {
  'tc6b-1-hello': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        TT.start(); const o = { start: TT.leds() }, seen = new Set();
        o.hitA = mbPointerDown(TT.at('A')); for (let f = 0; f < 150; f++) { if (f === 6) mbPointerUp(); TT.step(1); seen.add(TT.leds()); }
        o.scrolled = seen.size; o.afterA = TT.leds(); o.hitB = TT.press('B'); o.afterB = TT.leds(); o.rowan = TT.sp('Rowan').say || ''; stageStop(); return o;
      };
      const pat = { heart: TT.icon('heart'), happy: TT.icon('happy') };
      const before = go(); TT.answer(a); const after = go(); return { before, after, pat, py: TT.python() };
    }, a);
    ok(r.before.start === r.pat.heart && r.before.hitA && r.before.scrolled === 1 && r.before.afterB === r.pat.heart, 'Hello, micro:bit: the starter shows a heart on start and the buttons do nothing ' + J(r.before));
    ok(r.after.start === r.pat.happy && r.after.scrolled > 20 && r.after.afterA === '0'.repeat(25) && r.after.afterB === T.PEAK,
      'Hello, micro:bit: a new picture on start, button A scrolls a word across the lights and button B shows the pupil’s own picture ' + J(r.after));
    ok(realBoard(r.py) && /display\.scroll\(str\("Hello"\)\)/.test(r.py) && /button_a\.was_pressed\(\)/.test(r.py) && /button_b\.was_pressed\(\)/.test(r.py), 'Hello, micro:bit: the micro:bit button turns the answer into a program for a real board');
  },
  'tc6b-2-path': async (page, a) => {
    const r = await page.evaluate(a => {
      const one = v => TT.randomly([v], () => { TT.start(); const o = { start: TT.leds() }; o.hit = TT.shake(); o.path = stVars.path; o.leds = TT.leds(); stageStop(); return o; });
      const go = () => ({ lo: one(0.1), hi: one(0.9) });
      const pat = { west: TT.arrow('West'), east: TT.arrow('East'), small: TT.icon('small'), one: TT.glyph(1), two: TT.glyph(2) };
      const before = go(); TT.answer(a); const after = go(); return { before, after, pat, py: TT.python() };
    }, a);
    ok(r.before.lo.path === 1 && r.before.hi.path === 2 && r.before.lo.leds === r.pat.one && r.before.hi.leds === r.pat.two && r.before.lo.hit,
      'Which path?: the starter makes a random 1 or 2 on a shake and only shows the number ' + J(r.before));
    ok(r.after.lo.start === r.pat.small && r.after.lo.path === 1 && r.after.lo.leds === r.pat.west && r.after.hi.path === 2 && r.after.hi.leds === r.pat.east && r.pat.west !== r.pat.east,
      'Which path?: if path = 1 the program shows the arrow West, else the arrow East ' + J(r.after));
    ok(realBoard(r.py) && /random\.randint\(1, 2\)/.test(r.py) && /if \(path == 1\):[\s\S]*else:/.test(r.py) && /was_gesture\('shake'\)/.test(r.py), 'Which path?: the answer can be sent to a real board (shake, random, if and else)');
  },
  'tc6b-3-tally': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        TT.start(); const o = { start: [stVars.tally, TT.leds() === TT.glyph(0)] };
        for (let k = 0; k < 3; k++) TT.press('A'); o.a3 = [stVars.tally, TT.leds() === TT.glyph(3)];
        TT.press('B'); o.b1 = [stVars.tally, TT.leds() === TT.glyph(2)];
        for (let k = 0; k < 4; k++) TT.press('B'); o.floor = [stVars.tally, TT.leds() === TT.glyph(0)];
        TT.press('A', 60); o.held = stVars.tally; // one long press is still one press
        TT.press('A'); o.two = stVars.tally; TT.shake(); o.shaken = [stVars.tally, TT.leds() === TT.glyph(0)];
        keys.KeyA = true; TT.step(8); keys.KeyA = false; TT.step(8); o.keyboard = stVars.tally; stageStop(); return o;
      };
      const before = go(); TT.answer(a); const after = go(); return { before, after, py: TT.python() };
    }, a);
    ok(J(r.before.start) === '[0,true]' && r.before.a3[0] === 0 && r.before.floor[0] === 0 && r.before.two === 0 && r.before.keyboard === 0, 'The bird tally: in the starter the tally is 0 and no input changes it ' + J(r.before));
    ok(J(r.after.start) === '[0,true]' && J(r.after.a3) === '[3,true]' && J(r.after.b1) === '[2,true]', 'The bird tally: button A adds one and button B takes one away, and the lights show the new value ' + J(r.after));
    ok(J(r.after.floor) === '[0,true]' && r.after.held === 1 && r.after.two === 2 && J(r.after.shaken) === '[0,true]' && r.after.keyboard === 1,
      'The bird tally: the condition stops the tally going below 0, a long press counts once, and a shake starts the count again ' + J(r.after));
    ok(realBoard(r.py) && /if \(tally > 0\):/.test(r.py) && /tally = tally \+ -1/.test(r.py) && /display\.show\(tally\)/.test(r.py), 'The bird tally: the answer can be sent to a real board (show number takes the variable)');
  },
  'tc6b-4-compass': async (page, a) => {
    const HEADS = [20, 90, 180, 270, 350, 44, 45, 134, 135, 224, 225, 314, 315];
    const r = await page.evaluate(([a, HEADS]) => {
      const name = { [TT.arrow('North')]: 'N', [TT.arrow('East')]: 'E', [TT.arrow('South')]: 'S', [TT.arrow('West')]: 'W', ['0'.repeat(25)]: '-' };
      const go = () => { TT.start(); const o = { panel: mbPanelRows().map(x => x.store).join(), set: [], shows: '' }; for (const d of HEADS) { o.set.push(TT.compass(d)); o.shows += (stVars.heading === d ? name[TT.leds()] || '?' : '!'); } stageStop(); return o; };
      const before = go(); TT.answer(a); const after = go(); return { before, after, py: TT.python() };
    }, [a, HEADS]);
    ok(r.before.panel === 'compass' && r.before.set.join() === HEADS.join() && r.before.shows === 'N----N-------', 'Which way is north?: the starter shows North below 45 degrees and nothing for any other heading, even 350 ' + J(r.before.shows));
    ok(r.after.set.join() === HEADS.join() && r.after.shows === 'NESWNNEESSWWN', 'Which way is north?: the heading is compared with 45, 135, 225 and 315 in order: N, E, S, W and North again from 315 ' + J(r.after.shows));
    ok(realBoard(r.py) && /heading = compass\.heading\(\)/.test(r.py) && (r.py.match(/if \(heading < \d+\):/g) || []).length === 4, 'Which way is north?: the answer can be sent to a real board (compass heading, four comparisons)');
  },
  'tc6b-5-design': async (page, a) => {
    const s0 = await page.evaluate(() => ({ progs: TT.progs(), vars: stageState.vars.slice() }));
    const start = T.criteria('tc6b-5-design', s0.progs, s0.vars);
    const r = await page.evaluate(a => {
      const go = () => { TT.start(); const o = { start: [stVars.steps, TT.leds()] }; for (let k = 0; k < 3; k++) TT.shake(); o.three = [stVars.steps, TT.leds() === TT.glyph(3)]; stageStop(); return o; };
      const before = go(); TT.answer(a); const after = go(); return { before, after, yes: TT.icon('yes'), progs: TT.progs(), vars: stageState.vars.slice(), py: TT.python() };
    }, a);
    const end = T.criteria('tc6b-5-design', r.progs, r.vars);
    ok(!start.some(c => c.ok) && r.before.three[0] === undefined && r.before.start[1] === '0'.repeat(25), 'Project: design a step counter: the blank micro:bit meets none of the criteria ' + J(start.map(c => c.ok)));
    ok(end.every(c => c.ok), 'Project: design a step counter: the example prototype meets all five criteria ' + J(end.map(c => c.ok)));
    ok(r.after.start[0] === 0 && r.after.start[1] === r.yes && J(r.after.three) === '[3,true]' && realBoard(r.py), 'Project: design a step counter: the prototype shows it is ready, counts three shakes and shows 3 ' + J(r.after));
    const bad = T.criteria('tc6b-5-design', { 'micro:bit': r.progs['micro:bit'].replace(/>steps</g, '>x<') }, ['x']);
    const noShow = T.criteria('tc6b-5-design', { 'micro:bit': r.progs['micro:bit'].replace(/<block type="mb_show_number"[^>]*>[\s\S]*?<\/block><\/value><\/block>/, '') }, r.vars);
    ok(!bad[0].ok && !bad[1].ok && bad[3].ok && bad[4].ok && noShow[0].ok && !noShow[3].ok, 'Project: design a step counter: a variable called x, or a count that is never shown, does not pass ' + J([bad.map(c => c.ok), noShow.map(c => c.ok)]));
  },
  'tc6b-6-steps': async (page, a) => {
    const s0 = await page.evaluate(() => ({ progs: TT.progs(), vars: stageState.vars.slice() }));
    const start = T.criteria('tc6b-6-steps', s0.progs, s0.vars);
    const r = await page.evaluate(a => {
      const go = () => {
        TT.start(); const yes = TT.icon('yes'), happy = TT.icon('happy'), o = { start: [stVars.steps, stVars.goal, TT.leds() === yes] };
        for (let k = 0; k < 4; k++) TT.shake(); o.four = [stVars.steps, TT.leds() === yes];
        TT.press('A'); o.shown = [stVars.steps, TT.leds() === TT.glyph(4)];
        TT.press('B'); o.reset = [stVars.steps, TT.leds() === yes];
        for (let k = 0; k < 9; k++) TT.shake(); o.nine = [stVars.steps, TT.leds() === happy];
        TT.shake(); o.ten = [stVars.steps, TT.leds() === happy]; TT.shake(); o.eleven = [stVars.steps, TT.leds() === happy];
        TT.press('A', 6, 80); o.checked = stVars.steps; stageStop(); return o;
      };
      const before = go(); TT.answer(a); const after = go(); return { before, after, progs: TT.progs(), vars: stageState.vars.slice(), py: TT.python() };
    }, a);
    const end = T.criteria('tc6b-6-steps', r.progs, r.vars);
    ok(J(start.map(c => c.ok)) === '[true,false,false,false,false]' && r.before.four[0] === 4 && r.before.reset[0] === 4 && r.before.start[1] === undefined && !r.before.ten[1],
      'Project: make a step counter: the starter is the prototype (it counts), with no buttons and no goal, and meets one criterion only ' + J(start.map(c => c.ok)));
    ok(end.every(c => c.ok), 'Project: make a step counter: the example meets all five criteria ' + J(end.map(c => c.ok)));
    ok(J(r.after.start) === '[0,10,true]' && J(r.after.four) === '[4,true]' && J(r.after.shown) === '[4,true]' && J(r.after.reset) === '[0,true]',
      'Project: make a step counter: the example counts shakes, button A shows the steps and button B sets them back to 0 ' + J(r.after));
    ok(J(r.after.nine) === '[9,false]' && J(r.after.ten) === '[10,true]' && J(r.after.eleven) === '[11,true]' && r.after.checked === 11,
      'Project: make a step counter: the walker is told when steps reach the goal, and checking steps does not change it ' + J(r.after));
    ok(realBoard(r.py) && /if \(steps >= goal\):/.test(r.py) && /display\.show\(steps\)/.test(r.py), 'Project: make a step counter: the example can be sent to a real board');
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (const [i, id] of IDS.entries()) {
    const l = ALL.find(q => q.id === id);
    const o = await open(page, id);
    ok(o.ks === 'ks2' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the blocks editor with its Lesson card (${o.names.join(', ')})`);
    ok(o.names.join() === 'micro:bit,Rowan' && o.board === 'microbit' && o.sel === 0 && o.vars.join() === (T.SPECS[id].vars || []).join() && o.backdrop && o.send,
      `${id}: the starter has the on-screen micro:bit (selected), Rowan, its variables (${o.vars.join(', ') || 'none'}), our own drawn backdrop and the micro:bit button`);
    if (!BUILD) {
      const nb = await page.evaluate(id => { const n = lessonNeighbours(lessonsMod.lesson(id)); return { next: n.next.map(x => x.id), prev: (n.prev || []).map(x => x.id) }; }, id);
      ok(i === 5 ? !nb.next.includes(IDS[0]) && nb.next[0] !== IDS[4] : nb.next[0] === IDS[i + 1], `${id}: Next lesson is ${i === 5 ? 'not another lesson of this unit' : IDS[i + 1]} (${nb.next[0] || 'none'})`);
    }
    await CHECKS[id](page, T.ANSWERS[id]);
  }

  // ───────── what this unit added to the app ─────────
  const app = await page.evaluate(() => {
    const o = {};
    // 1 · "show number" takes a value; a project saved with the old number field still loads and shows its number
    const m = TT.mb(), V = '<variables><variable id="v_n">n</variable></variables>';
    const X = body => '<xml xmlns="https://developers.google.com/blockly/xml">' + body + '</xml>';
    m.xml = X('<block type="mb_on_start" x="20" y="20"><next><block type="mb_show_number"><field name="N">7</field></block></next></block>');
    stageLoadSpriteScripts(stageSel); TT.start(); o.old = TT.leds() === TT.glyph(7); stageStop();
    o.upgraded = /<block type="mb_show_number"[^>]*><value name="NUM"><shadow type="math_number"[^>]*><field name="NUM">7<\/field>/.test(Blockly.Xml.domToText(Blockly.Xml.workspaceToDom(blocklyWorkspace)));
    if (!stageState.vars.includes('n')) stageState.vars.push('n');
    m.xml = X(V + '<block type="mb_on_start" x="20" y="20"><next><block type="variables_set"><field name="VAR" id="v_n">n</field><value name="VALUE"><shadow type="math_number"><field name="NUM">4</field></shadow></value><next><block type="mb_show_number"><value name="NUM"><shadow type="math_number"><field name="NUM">0</field></shadow><block type="math_arithmetic"><field name="OP">ADD</field><value name="A"><block type="variables_get"><field name="VAR" id="v_n">n</field></block></value><value name="B"><shadow type="math_number"><field name="NUM">5</field></shadow></value></block></value></block></next></block></next></block>');
    stageLoadSpriteScripts(stageSel); TT.start(); o.sum = TT.leds() === TT.glyph(9); stageStop(); o.py = mbToPython();
    const basic = stageToolbox().contents.find(c => c.name === 'micro:bit').contents.find(c => c.name === 'Basic').contents.find(c => c.type === 'mb_show_number');
    o.toolbox = !!(basic && basic.inputs && basic.inputs.NUM && basic.inputs.NUM.shadow);
    // 2 · the eight arrows: 25 lights each, all different, and each one the mirror image of its opposite
    const D = ['North', 'NorthEast', 'East', 'SouthEast', 'South', 'SouthWest', 'West', 'NorthWest'], A = Object.fromEntries(D.map(d => [d, MB_ARROWS[d]]));
    const rows = p => p.match(/.{5}/g), flipH = p => rows(p).map(r => r.split('').reverse().join('')).join(''), flipV = p => rows(p).reverse().join('');
    o.arrows = D.every(d => A[d].length === 25 && /^[.#]+$/.test(A[d])) && new Set(Object.values(A)).size === 8 && flipH(A.East) === A.West && flipV(A.North) === A.South
      && flipH(A.NorthEast) === A.NorthWest && flipV(A.NorthEast) === A.SouthEast && flipH(A.SouthEast) === A.SouthWest && A.East.slice(10, 15) === '#####' && A.North[2] === '#' && A.East[14] === '#' && A.NorthEast[4] === '#';
    return o;
  });
  ok(app.old && app.upgraded, 'app: a project saved with the old “show number 7” still loads (the number moves into the new slot) and shows 7 ' + J([app.old, app.upgraded]));
  ok(app.sum && app.toolbox && /display\.show\(\(n \+ 5\)\)/.test(app.py), 'app: “show number” takes a variable or a sum (n + 5 shows 9), comes with a number in the toolbox, and is sent to a real board as display.show(…)');
  ok(app.arrows, 'app: the eight “show arrow” pictures are 25 lights each, all different, and opposite arrows mirror each other');

  // the Lesson card's Next lesson button, pressed for real, walks the whole unit in order
  if (!BUILD) {
    await page.evaluate(id => { clearDirty(); window.__lsOpen = lessonOpenStarter(id); }, IDS[0]);
    await page.waitForFunction(id => lessonActive && lessonActive.id === id && lessonActive.step === 0, IDS[0], { timeout: 60000 });
    const walked = [IDS[0]];
    for (let i = 1; i < 6; i++) {
      await page.evaluate(() => { try { stageStop(); } catch (e) {} lessonActive.step = lessonsMod.lesson(lessonActive.id).steps.length - 1; lessonGuideRender(); });
      await page.click('#lg-next'); // Finish
      await page.evaluate(() => clearDirty());
      await page.click('#lg-go');
      await page.waitForFunction(id => lessonActive && lessonActive.id === id && lessonActive.step === 0 && !lessonActive.done, IDS[i], { timeout: 60000 }).catch(() => {});
      walked.push(await page.evaluate(() => lessonActive.id));
    }
    ok(walked.join() === IDS.join(), 'pressing Next lesson on the Lesson card goes through the unit in order: ' + walked.join(' → '));
  }
} catch (e) { ok(false, 'unit-tc6b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
