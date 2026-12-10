// Sequencing sounds — the Stage Lab unit that follows Teach Computing Year 3, Programming A (lessons/units/tc3a.js, 6 lessons).
// Every lesson is complete and carries its `tc` link; every starter opens in the real app with its Lesson card and the
// Next lesson button walks the unit in order; and for lessons 1–5 the intended answer (lessons/builds/tc3a/unit.mjs
// ANSWERS) does what the lesson promises while the bare starter does not. Lesson 6 is the project: the starter fails the
// success criteria, the example meets them and plays.
// TC3A_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc3a.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc3a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC3A_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc3a-1-meet', 'tc3a-2-places', 'tc3a-3-start', 'tc3a-4-order', 'tc3a-5-looks', 'tc3a-6-piano'];
const TC_TITLES = ['Introduction to Scratch', 'Programming sprites', 'Sequences', 'Ordering commands', 'Looking good', 'Making an instrument'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(UNIT.length === 6 && UNIT.every(Boolean) && U.LESSONS.map(l => l.id).join() === IDS.join(), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id)})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const KEYS = ['design', 'ssr', 'reason', 'data'];
const OTHER = /Scratch|ScratchJr|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [], tc = l.tc || {};
  const text = JSON.stringify(Object.assign({}, l, { tc: null }));
  ok(l.unit === `Sequencing sounds · Block 1 · Lesson ${m}` && l.years === 'Year 3' && l.ks === 'ks2' && l.type === 'stage' && l.minutes === 60 && l.tool === 'Stage Lab blocks',
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, 60 minutes, ${l.tool}`);
  ok(tc.year === 3 && tc.unit === 'Programming A: Sequencing sounds' && tc.lesson === m && tc.title === TC_TITLES[i], `${l.id}: follows Teach Computing Year 3 ${tc.unit}, lesson ${tc.lesson} “${tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) &&
    /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} I can)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHER.test(text) && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text), `${l.id}: no other product’s names and no emoji (outside the tc field)`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer and a build file`);
});
ok(UNIT[5] && /^Project/.test(UNIT[5].title) && T.criteria('tc3a-6-piano', {}).length === 4, 'lesson 6 is the design-and-make project, with four success criteria');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    sx: s => Math.round(s.x - CW / 2), sy: s => Math.round(CH / 2 - s.y),
    answer(a) { for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).xml = p; stageLoadSpriteScripts(stageSel); },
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
    tap: (f, at, code) => { if (f === at) keys[code] = true; if (f === at + 1) keys[code] = false; }, // one key press at frame `at`
    // what has been played since the flag, as "sprite:instrument or drum:note"
    log: who => stNoteLog.filter(e => !who || e.sprite === who).map(e => e.kind === 'note' ? e.sprite + ':' + e.inst + ':' + e.note : e.sprite + ':' + e.kind + ':' + (e.drum || '')),
    progs: () => { stageSaveCurrent(); return Object.fromEntries(stageState.sprites.map(s => [s.name, s.xml || ''])); }
  };
};
const state = page => page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
  names: stageState.sprites.map(s => s.name), next: lessonActive && lessonsMod ? lessonNeighbours(lessonsMod.lesson(lessonActive.id)).next.map(l => l.id) : null }));
// open a lesson: the first from the library, each later one with the Lesson card's Next lesson button (viaNext)
async function open(page, id, viaNext) {
  if (BUILD) await page.evaluate(([src, a]) => (0, eval)('(' + src + ')')(a), [T.build.toString(), T.args(id)]);
  else {
    await page.evaluate(([id, viaNext]) => { try { stageStop(); } catch (e) {} clearDirty(); window.__lsOpen = viaNext ? lessonGoNext() : lessonOpenStarter(id); }, [id, viaNext]); // not returned: a big starter's promise can be collected
    await page.waitForFunction(id => lessonActive && lessonActive.id === id, id, { timeout: 60000 });
    await page.waitForFunction(() => !document.getElementById('lesson-guide').classList.contains('hide'), null, { timeout: 30000 }).catch(() => {});
  }
  await page.waitForFunction(n => projectType === 'stage' && stageState && keyStage === 'ks2' && blocklyWorkspace && stageState.sprites.length === n, T.SPECS[id].sprites.length, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return state(page);
}

const CHECKS = {
  // 1 · explore: Mabel's three scripts start three ways; the drum and Hobbs only do something once they have a script
  'tc3a-1-meet': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        const M = TT.sp('Mabel'), x0 = TT.sx(M), c0 = M.costumeIdx; let cos = false;
        const said = TT.run(360, f => { if (f === 150) TT.click('Mabel'); TT.tap(f, 200, 'Space'); if (f === 205) cos = M.costumeIdx !== c0; if (f === 260) TT.click('Drum'); });
        const out = { moved: TT.sx(M) - x0, cos, said: said.map(s => s.n + ':' + s.t), log: TT.log() }; stageStop(); return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.moved === 200 && r.before.cos && r.before.said.join() === 'Mabel:Hello! I am Mabel.' && r.before.log.length === 0,
      'Meet the Hilltop Band: in the starter Mabel walks on the flag, changes costume on space and speaks on a click; the drum and Hobbs do nothing ' + JSON.stringify(r.before));
    ok(r.after.moved === 200 && r.after.log.join() === 'Drum:drum:snare' && r.after.said.includes('Hobbs:One, two, three, four!') && r.after.said.includes('Mabel:Hello! I am Mabel.'),
      'Meet the Hilltop Band: with their first scripts a click plays the drum and Hobbs counts the band in ' + JSON.stringify(r.after));
  },
  // 2 · commands have outcomes: both sprites end on their mats
  'tc3a-2-places': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => { const R = TT.sp('Rollo'), O = TT.sp('Otto'); let mid = null; TT.run(240, f => { if (f === 40) mid = TT.sx(R); }); const out = { rollo: [TT.sx(R), TT.sy(R)], mid, otto: [TT.sx(O), TT.sy(O)], dir: O.dir }; stageStop(); return out; };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    // the mats are painted at stage px (400, 524) and (600, 524): block x −80 and 120, under a sprite standing at y −170
    ok(r.before.rollo.join() === '-280,-170' && r.before.otto.join() === '-380,-30', 'Walk to your place: in the starter Rollo stops 200 steps short and Otto stays by the door ' + JSON.stringify(r.before));
    ok(r.after.rollo.join() === '-80,-170' && r.after.mid === -230 && r.after.otto.join() === '120,-170' && r.after.dir === 90,
      'Walk to your place: move, wait, move puts Rollo on the blue mat; move, turn, move, turn puts Otto on the red mat ' + JSON.stringify(r.after));
  },
  // 3 · a program has a start: flag, click and key
  'tc3a-3-start': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        const M = TT.sp('Mabel'), c0 = M.costumeIdx; let atFlag = null, atClick = null;
        const said = TT.run(420, f => { if (f === 140) { atFlag = TT.log().join(); TT.click('Pico'); } if (f === 250) atClick = TT.log('Pico').join(); TT.tap(f, 260, 'Space'); });
        const out = { atFlag, atClick, said: said.map(s => s.n + ':' + s.t), cos: M.costumeIdx !== c0 }; stageStop(); return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.atFlag === '' && r.before.atClick === '' && !r.before.said.length && !r.before.cos, 'Start the music: in the starter nothing plays, because no sequence is joined to an event ' + JSON.stringify(r.before));
    ok(r.after.atFlag === 'Drum:drum:bass,Drum:drum:snare,Drum:drum:bass,Drum:drum:snare' && r.after.atClick === 'Pico:flute:72,Pico:flute:76,Pico:flute:79' && r.after.said.join() === 'Mabel:Bravo, Hilltop Band!' && r.after.cos,
      'Start the music: the flag starts the drum beat, a click starts Pico’s three flute notes, the space key starts Mabel ' + JSON.stringify(r.after));
  },
  // 4 · order: the same blocks in the right order play the design
  'tc3a-4-order': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => { TT.run(360, f => { if (f === 200) TT.click('Guitar'); }); const out = { xylo: TT.log('Xylophone').join(), guitar: TT.log('Guitar').join(), mabel: TT.sp('Mabel').say !== undefined }; stageStop(); return out; };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    const X = n => n.map(x => 'Xylophone:marimba:' + x).join(), G = n => n.map(x => 'Guitar:guitar:' + x).join();
    ok(r.before.xylo === X([64, 60, 67, 62, 65]) && r.before.guitar === '', 'Notes in order: the starter plays the five notes in a muddle and the guitar’s loose blocks do nothing ' + JSON.stringify(r.before));
    ok(r.after.xylo === X([60, 62, 64, 65, 67]) && r.after.guitar === G([67, 64, 60]), 'Notes in order: in order the xylophone climbs C D E F G and the guitar rings G E C on the guitar ' + JSON.stringify(r.after));
  },
  // 5 · looks: costumes, a backdrop and one sequence that mixes looks, motion and sound
  'tc3a-5-looks': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        stageState.backdropIdx = 1; // the flag script puts the hall back
        const L = TT.sp('Light'), D = TT.sp('Drum'), R = TT.sp('Rollo'), x0 = TT.sx(R), o = {};
        TT.run(300, f => {
          if (f === 5) o.bdStart = stageState.backdrops[stageState.backdropIdx].name;
          if (f === 20) TT.click('Light'); if (f === 30) { o.light = L.costumeIdx; o.bd = stageState.backdrops[stageState.backdropIdx].name; }
          if (f === 60) TT.click('Drum'); if (f === 64) o.drumHit = D.costumeIdx; if (f === 110) o.drumAfter = D.costumeIdx;
          if (f === 120) TT.click('Rollo');
        });
        Object.assign(o, { rollo: TT.sx(R) - x0, log: TT.log() }); stageStop(); return o;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.bdStart === 'Village hall' && r.before.light === 1 && r.before.bd === 'Village hall' && r.before.drumHit === 1 && r.before.drumAfter === 1 && r.before.rollo === 0 && !r.before.log.length,
      'Dress rehearsal: in the starter a click only changes the costume: the hall stays the same, nothing sounds, nobody moves ' + JSON.stringify(r.before));
    ok(r.after.light === 1 && r.after.bd === 'Concert' && r.after.drumHit === 1 && r.after.drumAfter === 0 && r.after.rollo === 80 && r.after.log.join() === 'Drum:drum:snare,Rollo:guitar:64,Rollo:guitar:67',
      'Dress rehearsal: the light brings on the concert backdrop, the drum flashes and plays, Rollo steps and plays twice ' + JSON.stringify(r.after));
  },
  // 6 · the project
  'tc3a-6-piano': async (page, a) => {
    const play = () => page.evaluate(names => {
      const lit = [];
      TT.run(520, f => { names.forEach((n, i) => { TT.tap(f, 20 + i * 40, 'Key' + n); if (f === 30 + i * 40) lit.push(TT.sp('Key ' + n).costumeIdx); }); TT.tap(f, 300, 'Space'); });
      const out = { lit: lit.join(''), up: names.every(n => TT.sp('Key ' + n).costumeIdx === 0), log: TT.log(), progs: TT.progs() }; stageStop(); return out;
    }, T.KEYS.map(k => k[0]));
    const s = await play(), start = T.criteria('tc3a-6-piano', s.progs);
    await page.evaluate(a => TT.answer(a), a);
    const e = await play(), end = T.criteria('tc3a-6-piano', e.progs);
    ok(s.lit === '1100000' && s.log.join() === 'Key C:piano:60,Key D:piano:62', 'Project: the hall piano — in the starter only C and D play ' + JSON.stringify({ lit: s.lit, log: s.log }));
    ok(!start.some(c => c.ok) && end.every(c => c.ok), 'Project: the hall piano — the starter meets none of the success criteria, the example meets them all ' + JSON.stringify({ start: start.map(c => c.ok), end: end.map(c => c.ok) }));
    const want = T.KEYS.map(k => `Key ${k[0]}:piano:${k[1]}`).concat([60, 60, 67, 67, 69, 69, 67].map(n => 'Mabel:piano:' + n));
    ok(e.lit === '1111111' && e.up && e.log.join() === want.join(), 'Project: the hall piano — in the example every key lights up and plays its own note, and the space key plays the tune ' + JSON.stringify({ lit: e.lit, up: e.up, log: e.log }));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (let i = 0; i < IDS.length; i++) {
    const id = IDS[i], l = UNIT[i];
    if (!l) continue;
    const o = await open(page, id, i > 0);
    ok(o.ks === 'ks2' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the blocks editor with its Lesson card${i > 0 && !BUILD ? ', by Next lesson' : ''} (${o.names.join(', ')})`);
    ok(o.names.join() === T.SPECS[id].sprites.map(s => s.name).join(), `${id}: the starter has its sprites`);
    if (!BUILD) ok((o.next || []).join() === (IDS[i + 1] || ''), `${id}: Next lesson leads to ${IDS[i + 1] || 'nothing (the end of the unit)'}`);
    await CHECKS[id](page, T.ANSWERS[id]);
  }
} catch (e) { ok(false, 'unit-tc3a test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
