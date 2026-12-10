// Selection in physical computing — the Brick Lab unit that follows Teach Computing Year 5, Programming A (lessons/units/tc5a.js,
// 6 lessons). Every lesson is complete and carries its `tc` link. In Node, with the real runner (brick/brick-run.js) and the
// pretend hub (brick/drivers/sim.js): for lessons 1–4 the intended answer (lessons/builds/tc5a/unit.mjs ANSWERS) does what the
// lesson promises (motor, light, reactions to the sensor) while the bare starter does not; for the design/make lessons 5–6 the
// starter fails the success criteria, the example meets them and runs. In the real app: every starter opens with its Lesson
// card and the pretend hub already on, the card covers neither the code nor the hub panel, answers work through the real
// Run button, tilt pad and distance slider, and Next lesson goes through the unit in order.
import { existsSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done, sleep } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc5a.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc5a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const { SimHub } = await import(pathToFileURL(join(ROOT, 'brick', 'drivers', 'sim.js')).href);
const RUN = await import(pathToFileURL(join(ROOT, 'brick', 'brick-run.js')).href);

// ───────── the unit's data ─────────
const IDS = ['tc5a-1-light', 'tc5a-2-spin', 'tc5a-3-until', 'tc5a-4-check', 'tc5a-5-design', 'tc5a-6-build'];
const TCC = ['Connecting Crumbles', 'Combining output components', 'Controlling with conditions', 'Starting with selection', 'Drawing designs', 'Writing and testing algorithms'];
const PROJECTS = ['tc5a-5-design', 'tc5a-6-build'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join() && T.IDS.join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['design', 'ssr', 'reason', 'data'];
const OTHERS = /Scratch|ScratchJr|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot|LEGO|Lego|Crumble|Redfern|micro:bit|Sparkle|Bee-?Bot|Raspberry/i;
const TAKEN = /\b(Pip|Bramble|Dot|Bun|Biscuit|Bolt|Tilly|Sparky)\b/;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  const { tc, ...rest } = l, text = JSON.stringify(rest);
  ok(l.unit === `Selection in physical computing · Block 1 · Lesson ${m}` && l.years === 'Year 5' && l.ks === 'ks2' && l.type === 'bricklab' && l.tool === 'Brick Lab blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks} (the Brick Lab is not offered to Key Stage 1), ${l.tool}, 60 minutes`);
  ok(tc && tc.year === 5 && tc.unit === 'Programming A: Selection in physical computing' && tc.lesson === m && tc.title === TCC[i], `${l.id}: follows TCC Year 5 ${tc && tc.unit}, lesson ${tc && tc.lesson} “${tc && tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s))
    && /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} I can)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHERS.test(text) && !TAKEN.test(text) && !/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s or kit’s names, no other unit’s characters, no emoji`);
  ok(/pretend hub/.test(l.need.join(' ')) && /Teach Computing unit/.test(l.need.join(' ')) && /real/.test(l.need.join(' ')) && /controller kits/.test(l.support),
    `${l.id}: the plan says the Teach Computing unit uses a physical kit, that this version is on screen, and where real kit fits`);
  const pic = join(ROOT, 'lessons', 'pics', l.id + '.jpg');
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(pic) && statSync(pic).size > 15000 && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: starter + picture + build file`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id], `${l.id}: has a spec and an intended answer`);
});
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');
// the saved starters are the specs, and ask for the pretend hub
for (const id of IDS) {
  const p = JSON.parse(readFileSync(join(ROOT, 'lessons', 'starters', id + '.json'), 'utf8')), types = b => (JSON.stringify(b).match(/"type":"[\w]+"/g) || []).sort().join();
  ok(p.projectType === 'bricklab' && p.keyStage === 'ks2' && p.bricklab && p.bricklab.pretend === true && JSON.stringify(p.bricklab.sim) === JSON.stringify(T.SPECS[id].sim) && types(p.bricklab.blocks) === types(T.SPECS[id].blocks) && !p.lesson,
    `${id}: the saved starter is a Key Stage 2 Brick Lab project with the spec’s blocks, ports (${Object.values(T.SPECS[id].sim).join(' + ')}) and the pretend hub switched on`);
}

// ───────── Node: the real runner on the pretend hub ─────────
const RED = '255,0,0', GREEN = '51,204,0', BLUE = '51,51,255', YELLOW = '255,255,0', PURPLE = '102,0,204', OFF = '0,0,0';
async function rig(p) { const h = new SimHub(p.sim); await h.connect(); const r = RUN.createRunner(h); r.start(p.blocks); return { h, r, lights: () => h.log.filter(e => e[0] === 'light').map(e => e.slice(1).join()), spins: () => h.log.filter(e => e[0] === 'motor' && e[2] !== 0).map(e => e[2]), now: () => [h.motors.A, h.colour.join()].join(' ') }; }
const PROMISE = {
  // the light shows three colours in turn, goes off, and the pattern starts again (an infinite loop)
  'tc5a-1-light': async p => { const k = await rig(p); await sleep(4500); const l = k.lights(); k.r.stop();
    return { ok: l.slice(0, 5).join(' ') === [RED, GREEN, BLUE, OFF, RED].join(' '), note: l.join(' → ') }; },
  // light on, motor for a second, light off: exactly three times, at power 50, then it stops by itself
  'tc5a-2-spin': async p => { const k = await rig(p); await sleep(5200); const s = k.spins(), l = k.lights(), end = k.now(); k.r.stop();
    return { ok: s.join() === '50,50,50' && l.filter(c => c === YELLOW).length === 3 && end === '0 ' + OFF, note: `spins ${s.join()} · yellow ${l.filter(c => c === YELLOW).length} times · ends ${end}` }; },
  // the ride keeps flashing past three until the sensor is tilted, then the motor stops and the light is red
  'tc5a-3-until': async p => { const k = await rig(p); await sleep(3800); const flashes = k.lights().filter(c => c === PURPLE).length, before = k.h.motors.A;
    k.h.setTilt(0, -30); await sleep(1300); const end = k.now(); k.r.stop();
    return { ok: before === 100 && flashes >= 4 && end === '0 ' + RED, note: `after 3.8 s: motor ${before}, ${flashes} flashes · after tilting: ${end}` }; },
  // tilted: green and the motor on; level: red and off; again and again
  'tc5a-4-check': async p => { const k = await rig(p), seen = []; await sleep(300); seen.push(k.now());
    for (const y of [-30, 0, -30, 0]) { k.h.setTilt(0, y); await sleep(300); seen.push(k.now()); } k.r.stop();
    return { ok: seen.join(' | ') === ['0 ' + RED, '100 ' + GREEN, '0 ' + RED, '100 ' + GREEN, '0 ' + RED].join(' | '), note: seen.join(' | ') }; },
  // the light shows whether something is close
  'tc5a-5-design': async p => { const k = await rig(p), seen = []; await sleep(300); seen.push(k.h.colour.join());
    for (const d of [20, 90, 39, 40]) { k.h.setDistance(d); await sleep(250); seen.push(k.h.colour.join()); } k.r.stop();
    return { ok: seen.join(' ') === [GREEN, RED, GREEN, RED, GREEN].join(' '), note: seen.join(' → ') }; },
  // the fair machine: turning (power 60, green) until someone is too close, then stopped and red, then off again
  'tc5a-6-build': async p => { const k = await rig(p), seen = []; await sleep(300); seen.push(k.now());
    for (const d of [20, 90, 10]) { k.h.setDistance(d); await sleep(250); seen.push(k.now()); } k.r.stop();
    return { ok: seen.join(' | ') === ['60 ' + GREEN, '0 ' + RED, '60 ' + GREEN, '0 ' + RED].join(' | '), note: seen.join(' | ') }; }
};
{
  const res = await Promise.all(IDS.flatMap(id => [PROMISE[id](T.answerProject(id)), PROMISE[id](T.starterProject(id))]));
  IDS.forEach((id, i) => {
    const a = res[2 * i], s = res[2 * i + 1], l = UNIT[i] || { title: id };
    if (!PROJECTS.includes(id)) {
      ok(a.ok, `${id} “${l.title}”: the intended answer does what the lesson promises on the pretend hub (${a.note})`);
      ok(!s.ok, `${id}: the bare starter does not (${s.note})`);
    } else {
      const cs = T.criteria(id, T.starterProject(id).blocks), ca = T.criteria(id, T.answerProject(id).blocks);
      ok(ca.length >= 3 && ca.every(c => c.ok) && a.ok, `${id} “${l.title}”: the example meets all ${ca.length} success criteria and runs (${a.note})`);
      ok(cs.some(c => !c.ok) && cs.filter(c => c.ok).length <= 1 && !s.ok, `${id}: the bare starter fails the criteria (${cs.filter(c => !c.ok).length} of ${cs.length} not met) and does nothing with the sensor (${s.note})`);
    }
  });
  // the criteria are not fooled by half-built machines
  const half = T.program(T.whenRun(T.power(60), T.forever(T.ifElse(T.closer(40), [T.motorOn(), T.light(T.GREEN)], [T.motorOn(), T.light(T.GREEN)]))));
  const noLoop = T.program(T.whenRun(T.power(60), T.ifElse(T.tilted(), [T.motorOn(), T.light(T.GREEN)], [T.motorOff(), T.light(T.RED)])));
  const noSensor = T.program(T.whenRun(T.light(T.BLUE), T.forever(T.ifElse({ type: 'logic_compare', fields: { OP: 'LT' }, inputs: { A: T.N(0), B: T.N(40) } }, [T.motorOff(), T.light(T.RED)], [T.motorOn(), T.light(T.GREEN)]))));
  const tilt = T.program(T.whenRun(T.light(T.BLUE), T.forever(T.ifElse(T.tilted(), [T.motorOn(), T.light(T.GREEN)], [T.motorOff(), T.lightOff()]))));
  const f = (p, id = 'tc5a-6-build') => T.criteria(id, p).map(c => (c.ok ? 1 : 0)).join('');
  ok(f(half) === '11001' && f(noLoop) === '00000' && f(noSensor) === '10001' && f(tilt) === '11111' && f(tilt, 'tc5a-5-design') === '111',
    `criteria: same outcome twice, no loop and “0 < 40” (no sensor dropped in) are caught; a tilt-switch machine passes (${[f(half), f(noLoop), f(noSensor), f(tilt)].join(' ')})`);
}

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
async function open(page, id) {
  await page.evaluate(id => { clearDirty(); window.__lsOpen = lessonOpenStarter(id); }, id); // not returned: the promise can be collected
  await page.waitForFunction(id => lessonActive && lessonActive.id === id && projectType === 'bricklab' && brickLabApp && brickLabApp._ws() && brickLabApp._hub() && brickLabApp._hub().state === 'connected', id, { timeout: 60000 });
  await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide') && document.querySelector('#bkPanel .bk-port'), null, { timeout: 30000 });
  await sleep(500);
  return page.evaluate(() => {
    const ws = brickLabApp._ws(), hub = brickLabApp._hub(), R = e => e.getBoundingClientRect(), card = R(document.getElementById('lesson-guide'));
    const hit = r => !(r.right <= card.left || r.left >= card.right || r.bottom <= card.top || r.top >= card.bottom);
    const blocks = [...document.querySelectorAll('#bkBlocks .blocklyBlockCanvas .blocklyDraggable')];
    return { mode: document.body.classList.contains('bricklab-mode'), ks: keyStage, title: document.querySelector('#lesson-guide .lg-name').textContent, step: document.querySelector('#lesson-guide .lg-t').textContent,
      kind: hub.kind, ports: [hub.ports.A.device, hub.ports.B.device].join(' + '), types: ws.getAllBlocks(false).map(x => x.type).sort().join(), n: blocks.length,
      overPanel: hit(R(document.getElementById('bkPanel'))), overCode: blocks.some(x => hit(R(x))), overToolbox: hit(R(document.querySelector('#bkBlocks .blocklyToolboxDiv'))), overRun: hit(R(document.getElementById('bkRun'))),
      inView: card.left >= 0 && card.top >= 0 && card.right <= innerWidth && card.bottom <= innerHeight, pad: !!document.querySelector('[data-tilt]'), slider: !!document.querySelector('[data-dist]') };
  });
}
const load = (page, blocks) => page.evaluate(bl => { const ws = brickLabApp._ws(); ws.clear(); Blockly.serialization.workspaces.load(bl, ws); }, blocks);
const state = page => page.evaluate(() => { const h = brickLabApp._hub(); return [h.motors.A, h.colour.join()].join(' '); });
const slide = (page, n) => page.evaluate(n => { const r = document.querySelector('[data-dist]'); r.value = n; r.dispatchEvent(new Event('input', { bubbles: true })); }, n);
const types = bl => (JSON.stringify(bl).match(/"type":"[\w]+"/g) || []).map(s => s.slice(8, -1)).sort().join();
try {
  const { page } = await openApp(b, site.url, { errors });
  await page.setViewportSize({ width: 1280, height: 720 });
  for (const l of UNIT) {
    if (!l) continue;
    const id = l.id, o = await open(page, id), spec = T.SPECS[id];
    ok(o.mode && o.ks === 'ks2' && o.title.includes(l.title) && o.step === l.steps[0].t, `${id}: the starter opens in the Brick Lab with its Lesson card on step 1 (“${o.step}”)`);
    ok(o.kind === 'sim' && o.ports === Object.values(spec.sim).join(' + ') && o.types === types(spec.blocks) && (spec.sim.B === 'tilt' ? o.pad : o.slider),
      `${id}: the pretend hub is already on (${o.ports}, with its ${spec.sim.B === 'tilt' ? 'tilt pad' : 'distance slider'}) and the starter program is on the workspace (${o.n} blocks)`);
    ok(o.inView && !o.overPanel && !o.overCode && !o.overToolbox && !o.overRun, `${id}: the Lesson card covers neither the code, the toolbox, Run nor the hub panel`);

    if (id === 'tc5a-3-until') {
      // the toolbox really has what the Lesson card names
      const tb = await page.evaluate(() => { const ws = brickLabApp._ws(), tb = ws.getToolbox(), cats = tb.getToolboxItems().map(c => c.getName()); const kinds = {}; for (const c of tb.getToolboxItems()) kinds[c.getName()] = (Array.isArray(c.getContents()) ? c.getContents() : []).map(x => x.type + (x.extraState && x.extraState.hasElse ? '+else' : '')).filter(x => x !== 'undefined');
        const w = ws.newBlock('controls_whileUntil'); const modes = w.getField('MODE').getOptions().map(o => o[0]); w.dispose(); const c = ws.newBlock('logic_compare'); const ops = c.getField('OP').getOptions().map(o => o[0]).join(' '); c.dispose();
        return { cats, kinds, modes, ops, first: Blockly.Msg.CONTROLS_REPEAT_TITLE }; });
      ok(tb.cats.join() === 'Events,WeDo,Control,Operators,Variables' && ['br_wait', 'br_forever', 'controls_repeat_ext', 'controls_if', 'controls_if+else', 'controls_whileUntil'].every(t => tb.kinds.Control.includes(t))
        && ['br_light', 'br_light_off', 'br_motor_on', 'br_motor_off', 'br_motor_for', 'br_motor_power', 'br_motor_dir', 'br_tilted', 'br_distance'].every(t => tb.kinds.WeDo.includes(t)) && tb.kinds.Operators.includes('logic_compare')
        && tb.modes.join() === 'while,until' && tb.ops.includes('<') && tb.first === 'repeat %1 times',
        `the toolbox has every block the Lesson cards name: forever, repeat N times, “repeat ${tb.modes.join(' / ')}”, if and if … else in Control; light, motor, “tilted ?” and distance in WeDo; the = / < block in Operators`);
      // followed through the real Run button and tilt pad
      await page.click('#bkRun'); await sleep(3700); const s1 = await state(page), run1 = await page.evaluate(() => brickLabApp._runner().running());
      await page.click('#bkRun'); await load(page, T.ANSWERS[id]); await page.click('#bkRun'); await sleep(3700); const a1 = await state(page);
      await page.click('[data-tilt="left"]'); await sleep(1300); const a2 = await state(page), says = await page.textContent('#bkPanel');
      ok(/^0 /.test(s1) && run1 && /^100 /.test(a1) && a2 === '0 ' + RED && /Tilted left/.test(says), `${id} in the app: the starter has stopped after 3 flashes (${s1}); with repeat until the ride is still going (${a1}) and stops when the tilt pad is pressed (${a2})`);
      await page.click('#bkRun');
    }
    if (id === 'tc5a-4-check') {
      await page.click('#bkRun'); await sleep(200); await page.click('[data-tilt="forward"]'); await sleep(400); const s1 = await state(page); await page.click('[data-tilt="level"]'); await page.click('#bkRun');
      await load(page, T.ANSWERS[id]); await page.click('#bkRun'); await sleep(300); const seen = [await state(page)];
      for (const k of ['forward', 'level', 'right', 'level']) { await page.click(`[data-tilt="${k}"]`); await sleep(350); seen.push(await state(page)); } // the pad stays clickable while the forever loop runs
      const spin = await page.evaluate(() => !!document.querySelector('.bk-motor.on')), sw = await page.evaluate(() => getComputedStyle(document.querySelector('.bk-swatch')).backgroundColor);
      ok(s1 === '0 ' + RED && seen.join(' | ') === ['0 ' + RED, '100 ' + GREEN, '0 ' + RED, '100 ' + GREEN, '0 ' + RED].join(' | ') && !spin && sw === 'rgb(255, 0, 0)',
        `${id} in the app: the starter ignores a tilt after Run (${s1}); the answer starts and stops the ride each time the pad is pressed (${seen.join(' | ')}) and the panel shows it`);
      await page.click('#bkRun');
      // Next lesson: lesson 5 opens on the same pretend hub, now with a distance sensor
      await page.evaluate(() => { clearDirty(); lessonDone(); }); await page.waitForFunction(() => !document.getElementById('lg-go').classList.contains('hide'), null, { timeout: 10000 });
      const label = await page.textContent('#lg-go-t'); await page.evaluate(() => clearDirty()); await page.click('#lg-go');
      await page.waitForFunction(() => lessonActive && lessonActive.id === 'tc5a-5-design' && brickLabApp._hub() && brickLabApp._hub().ports.B.device === 'distance' && document.querySelector('[data-dist]'), null, { timeout: 30000 });
      ok(label === UNIT[4].title, `the Lesson card’s Next lesson button (“${label}”) opens lesson 5 with the distance sensor plugged in`);
    }
    if (PROJECTS.includes(id)) {
      const cs = await page.evaluate(() => brickLabApp.getProject().blocks); const fs = T.criteria(id, cs);
      await load(page, T.ANSWERS[id]); await sleep(400);
      const saved = await page.evaluate(() => brickLabApp.getProject().blocks), fa = T.criteria(id, saved);
      await page.click('#bkRun'); await sleep(300); const seen = [await state(page)];
      for (const d of [20, 90]) { await slide(page, d); await sleep(300); seen.push(await state(page)); }
      await page.click('#bkRun'); await sleep(100); const stopped = await page.evaluate(() => brickLabApp._hub().motors.A);
      const want = id === 'tc5a-5-design' ? ['0 ' + GREEN, '0 ' + RED, '0 ' + GREEN] : ['60 ' + GREEN, '0 ' + RED, '60 ' + GREEN];
      ok(fs.some(c => !c.ok) && fa.every(c => c.ok) && seen.join(' | ') === want.join(' | ') && stopped === 0,
        `${id} in the app: the starter as saved fails the criteria (${fs.filter(c => !c.ok).length} not met), the example as saved meets all ${fa.length} and follows the distance slider (${seen.join(' | ')}); Stop turns the motor off`);
    }
  }
  await page.waitForFunction(() => typeof lessonsMod !== 'undefined' && lessonsMod && lessonsMod.lesson);
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)); return [n.prev.length ? n.prev[0].id : '', n.next.length ? n.next[0].id : ''].join('>'); }), IDS);
  ok(chain.map(c => c.split('>')[1]).join() === IDS.slice(1).concat('').join() && chain.map(c => c.split('>')[0]).join() === [''].concat(IDS.slice(0, -1)).join(), 'Next lesson goes through the unit in order and stops after lesson 6: ' + chain.map(c => c.split('>')[1] || 'end').join(' → '));
  // the library: the unit is listed under Brick Lab and Teach Computing, and its card pictures load
  const lib = await page.evaluate(async ids => { const l = lessonsMod.lesson(ids[0]); const pics = await Promise.all(ids.map(id => new Promise(res => { const i = new Image(); i.onload = () => res(i.naturalWidth); i.onerror = () => res(0); i.src = lessonsBase() + 'pics/' + id + '.jpg'; })));
    return { type: LS_TYPE[l.type], order: LS_LAB_ORDER.includes(l.type), tc: !!l.tc, pics }; }, IDS);
  ok(lib.type === 'Brick Lab' && lib.order && lib.tc && lib.pics.every(w => w >= 1000), `the library knows the unit as a Brick Lab unit that follows Teach Computing, and all 6 card pictures load (${lib.pics.join(', ')} px wide)`);
  // a pupil with a real hub (or who wants the Connect button back) presses Stop pretending: the saved project no longer asks for the pretend hub
  await page.click('#bkDisconnect'); await sleep(200);
  const after = await page.evaluate(() => ({ pretend: brickLabApp.getProject().pretend, hub: !!brickLabApp._hub(), sim: !!document.getElementById('bkSim') }));
  ok(after.pretend === undefined && !after.hub && after.sim, 'Stop pretending leaves the hub panel ready to connect a real hub, and the project stops asking for the pretend hub');
  // on a narrow window the card falls back to the corner but stays on screen
  await page.setViewportSize({ width: 1000, height: 700 }); await sleep(300);
  const narrow = await page.evaluate(() => { const r = document.getElementById('lesson-guide').getBoundingClientRect(), p = document.getElementById('bkPanel').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.right <= p.left; });
  ok(narrow, 'on a 1000 px wide window the Lesson card still clears the hub panel');
} catch (e) { ok(false, 'unit-tc5a test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
