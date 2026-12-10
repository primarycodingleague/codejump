// Variables in games — the Stage Lab unit that follows the Teach Computing Curriculum's Year 6 "Programming A: Variables in
// games" (lessons/units/tc6a.js, 6 lessons). Every lesson is complete; every starter opens in the real app with its Lesson
// card and Next lesson walks the unit in order; and for lessons 1–4 the intended answer (lessons/builds/tc6a/unit.mjs
// ANSWERS) does what the lesson promises while the bare starter does not. Lessons 5 and 6 are projects: the starter fails
// the success criteria, the example meets them all and plays.
// TC6A_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc6a.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc6a', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const BUILD = process.env.TC6A_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc6a-1-points', 'tc6a-2-scoreboard', 'tc6a-3-relay', 'tc6a-4-designer', 'tc6a-5-build', 'tc6a-6-share'];
const TCC = ['Introducing variables', 'Variables in programming', 'Improving a game', 'Becoming a games designer', 'Design to code', 'Improving and sharing'];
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
  const others = /Scratch|ScratchJr|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/;
  const text = JSON.stringify(Object.assign({}, l, { tc: undefined }));
  ok(l.unit === `Variables in games · Block 1 · Lesson ${m}` && l.years === 'Year 6' && l.ks === 'ks2' && l.type === 'stage' && l.tool === 'Stage Lab blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, ${l.years}, ${l.ks}, ${l.tool}, 60 minutes`);
  ok(l.tc && l.tc.year === 6 && l.tc.unit === 'Programming A: Variables in games' && l.tc.lesson === m && l.tc.title === TCC[i], `${l.id}: follows TCC Year 6 ${l.tc && l.tc.unit}, lesson ${m} “${l.tc && l.tc.title}”`);
  ok(mins === 60 && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s))
    && /^We are learning to /.test(l.objective) && l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} “I can”)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!others.test(text), `${l.id}: no other product’s names`);
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text) && (text.match(/—/g) || []).length === 0, `${l.id}: no emoji and no em dashes in the lesson text`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an answer and a build wrapper`);
});
ok(UNIT.slice(4).every(l => l && /^Project/.test(l.title)) && T.criteria('tc6a-5-build', {}).length === 5 && T.criteria('tc6a-6-share', {}).length === 5, 'lessons 5 and 6 are projects with five success criteria each');
const CAST = /\b(Pip|Bramble|Dot|Bun|Biscuit|Bolt|Tilly|Sparky)\b/;
ok(!CAST.test(JSON.stringify(UNIT)) && !CAST.test(JSON.stringify(T.SPECS)), 'the unit has its own cast (Hattie, Fitz, Skip), none borrowed from other units');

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
      (a.vars || []).forEach(v => { if (!stageState.vars.includes(v)) stageState.vars.push(v); });
      stageLoadSpriteScripts(stageSel);
    },
    fresh() { stVars = {}; stVarShown = {}; },
    // start, run n frames (fn(f) before each) and log every new speech bubble: [{f, n, t}]
    run(n, fn) {
      const said = [], last = {}; stageStart();
      for (let f = 0; f < n; f++) {
        if (fn) fn(f); if (stagePlaying) stageFrame();
        for (const s of stageState.sprites) { const t = s.say || ''; if (t !== (last[s.name] || '')) { if (t) said.push({ f, n: s.name, t }); last[s.name] = t; } }
      }
      return said;
    },
    click: n => { const s = TT.sp(n); stageFireClick(s.x, s.y); },
    put: (n, on) => { const s = TT.sp(n), o = TT.sp(on); s.x = o.x; s.y = o.y; },
    // "go to random position" made predictable: every sprite lands far right, well away from a player parked on the left
    randomly(seq, fn) { const real = Math.random; let k = 0; Math.random = () => seq[k++ % seq.length]; try { return fn(); } finally { Math.random = real; } },
    progs: () => Object.fromEntries(stageState.sprites.map(s => [s.name, s.xml || ''])),
    // the catching game of lessons 4–6: park the Bucket on the left, then drop each thing into it in turn
    catching(frames, drops) {
      return TT.randomly([0.95], () => {
        const B = TT.sp('Bucket'), log = [];
        const said = TT.run(frames, f => { if (f >= 5) B.x = 60; const d = drops[f]; if (d && stagePlaying) TT.put(d, 'Bucket'); if (f % 10 === 9) log.push(stVars.score); });
        const out = { score: stVars.score, time: stVars.time, lives: stVars.lives, shown: Object.keys(stVarShown).filter(k => stVarShown[k]).sort().join(), playing: stagePlaying, said: said.map(s => s.n + ':' + s.t), log };
        stageStop(); return out;
      });
    }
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
    names: stageState.sprites.map(s => s.name), vars: stageState.vars.slice(), paints: stageState.sprites.filter(s => s.costumes[0] && s.costumes[0].vec).length, backdrop: !!(stageState.backdrops[0] && stageState.backdrops[0].vec) }));
}
const DROPS = { 30: 'Medal', 60: 'Sponge', 90: 'Beanbag' }; // medal, then sponge, then beanbag: 5 − 2 + 1 = 4

const CHECKS = {
  'tc6a-1-points': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => { TT.fresh(); const said = TT.run(120, f => { if ([10, 20, 30].includes(f)) TT.click('Beanbag'); if (f === 40) TT.click('Hoop'); if (f === 50) TT.click('Cone'); });
        const out = { points: stVars.points, player: stVars.player, shown: Object.keys(stVarShown).filter(k => stVarShown[k]).sort().join(), said: said.map(s => s.t).join() }; stageStop(); return out; };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.points === 1 && r.before.player === undefined && r.before.shown === 'points', 'Points at the games stall: in the starter the Beanbag gives 1 and the Cone takes 2, but the Hoop does nothing and there is no player ' + JSON.stringify(r.before));
    ok(r.after.points === 6 && r.after.player === 'Reds' && r.after.shown === 'player,points' && r.after.said === 'Click a target to score!',
      'Points at the games stall: the Hoop changes points by 5 (3 + 5 − 2 = 6) and a second variable holds text ' + JSON.stringify(r.after));
  },
  'tc6a-2-scoreboard': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        TT.fresh(); const out = {};
        TT.run(120, f => { if ([10, 20, 30].includes(f)) TT.click('Red rosette'); if ([40, 50].includes(f)) TT.click('Blue rosette'); if (f === 70) out.mid = [stVars.reds, stVars.blues]; if (f === 80) TT.click('Whistle'); });
        out.whistled = [stVars.reds, stVars.blues]; stageStop();
        TT.run(40, f => { if (f === 10) TT.click('Blue rosette'); }); out.again = [stVars.reds, stVars.blues]; out.shown = Object.keys(stVarShown).filter(k => stVarShown[k]).sort().join(); stageStop();
        stVars.reds = 9; TT.run(5); out.reset = stVars.reds; stageStop(); return out;
      };
      const before = go(); TT.answer(a); return { before, after: go(), vars: stageState.vars.slice() };
    }, a);
    ok(r.before.mid.every(v => v === undefined) && r.before.shown === '' && r.before.reset === 9, 'The sports day scoreboard: the starter remembers nothing ' + JSON.stringify(r.before));
    ok(r.after.mid.join() === '3,2' && r.after.whistled.join() === '0,0' && r.after.again.join() === '0,1' && r.after.shown === 'blues,reds' && r.after.reset === 0 && r.vars.join() === 'reds,blues',
      'The sports day scoreboard: reds and blues count their own wins, the whistle and the green flag replace the old values with 0 ' + JSON.stringify(r.after));
  },
  'tc6a-3-relay': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => TT.randomly([0.2, 0.8, 0.7, 0.3], () => {
        TT.fresh(); const S = TT.sp('Skip'), B = TT.sp('Baton'), out = { jumps: 0 }; let bx = null;
        const said = TT.run(200, f => { keys.ArrowRight = f < 10; if ([30, 90, 150].includes(f)) TT.put('Skip', 'Baton'); if (f === 12) out.walked = TT.sx(S); if (bx !== null && B.x !== bx) out.jumps++; bx = B.x; });
        Object.assign(out, { batons: stVars.batons, time: stVars.time, shown: Object.keys(stVarShown).filter(k => stVarShown[k]).sort().join(), playing: stagePlaying });
        if (stagePlaying && stVars.time !== undefined) { stVars.time = 1; for (let i = 0; i < 70 && stagePlaying; i++) stageFrame(); }
        out.ended = !stagePlaying; out.end = [stVars.time, S.say]; out.said = said.map(s => s.t).join(); stageStop(); keys.ArrowRight = false; return out;
      });
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.walked === -240 && r.before.jumps >= 3 && r.before.batons === undefined && r.before.time === undefined && !r.before.ended,
      'Improve the relay game: the starter plays (Skip runs, the baton jumps away) but keeps no score and never ends ' + JSON.stringify(r.before));
    ok(r.after.walked === -240 && r.after.batons === 3 && r.after.time === 17 && r.after.shown === 'batons,time' && r.after.playing && r.after.ended && r.after.end[0] === 0 && r.after.end[1] === 'Time’s up!',
      'Improve the relay game: each baton counts once, time is set at the flag and counts down, and the game stops at 0 ' + JSON.stringify(r.after));
  },
  'tc6a-4-designer': async (page, a) => {
    const r = await page.evaluate(([a, drops]) => { const before = TT.catching(150, drops); TT.fresh(); TT.answer(a); return { before, after: TT.catching(150, drops) }; }, [a, DROPS]);
    ok(r.before.score === 3 && r.before.log[4] === 0 && r.before.time === 28 && r.before.shown === 'score,time', 'Be a games designer: the example does not match its design: the medal gives nothing and the sponge adds 2 ' + JSON.stringify(r.before));
    ok(r.after.score === 4 && r.after.log[4] === 5 && r.after.log[7] === 3 && r.after.time === 28, 'Be a games designer: corrected to the design: medal +5, sponge −2, beanbag +1, with a countdown ' + JSON.stringify(r.after));
    const end = await page.evaluate(() => TT.randomly([0.95], () => { TT.run(30); stVars.time = 1; for (let i = 0; i < 70 && stagePlaying; i++) stageFrame(); const o = { playing: stagePlaying, says: TT.sp('Hattie').say, time: stVars.time }; stageStop(); return o; }));
    ok(!end.playing && end.says === 'Time’s up!' && end.time === 0, 'Be a games designer: the example game stops when time reaches 0 ' + JSON.stringify(end));
  },
  'tc6a-5-build': async (page, a) => {
    const s0 = await page.evaluate(() => ({ progs: TT.progs(), vars: stageState.vars.slice() }));
    const start = T.criteria('tc6a-5-build', s0.progs, s0.vars);
    const before = await page.evaluate(drops => TT.catching(150, drops), DROPS);
    const r = await page.evaluate(([a, drops]) => { TT.fresh(); TT.answer(a); const out = TT.catching(150, drops); return { out, progs: TT.progs(), vars: stageState.vars.slice() }; }, [a, DROPS]);
    const end = T.criteria('tc6a-5-build', r.progs, r.vars);
    ok(!start.some(c => c.ok) && before.score === undefined && before.shown === '', 'Project: build your game: the template has no variables and meets none of the criteria ' + JSON.stringify(start.map(c => c.ok)));
    ok(end.every(c => c.ok), 'Project: build your game: the example meets all five criteria ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.out.score === 4 && r.out.shown === 'score' && r.out.log[4] === 5 && r.out.log[7] === 3, 'Project: build your game: the example plays (medal +5, sponge −2, beanbag +1) ' + JSON.stringify(r.out));
    const bad = T.criteria('tc6a-5-build', { Bucket: r.progs.Bucket.replace(/>score</g, '>x<'), Beanbag: r.progs.Beanbag.replace(/>score</g, '>x<') }, ['x']);
    ok(!bad[0].ok && !bad[4].ok && bad[1].ok && bad[2].ok, 'Project: build your game: a variable called x, changed by one amount only, does not pass ' + JSON.stringify(bad.map(c => c.ok)));
  },
  'tc6a-6-share': async (page, a) => {
    const s0 = await page.evaluate(() => ({ progs: TT.progs(), vars: stageState.vars.slice() }));
    const start = T.criteria('tc6a-6-share', s0.progs, s0.vars);
    const before = await page.evaluate(drops => TT.catching(150, drops), DROPS);
    const r = await page.evaluate(([a, drops]) => {
      TT.fresh(); TT.answer(a); const out = TT.catching(150, drops);
      TT.fresh(); const lost = TT.catching(200, { 30: 'Sponge', 60: 'Sponge', 90: 'Sponge' });
      const timed = TT.randomly([0.95], () => { TT.fresh(); TT.run(30); stVars.time = 1; for (let i = 0; i < 70 && stagePlaying; i++) stageFrame(); const o = { playing: stagePlaying, says: TT.sp('Hattie').say }; stageStop(); return o; });
      return { out, lost, timed, progs: TT.progs(), vars: stageState.vars.slice() };
    }, [a, DROPS]);
    const end = T.criteria('tc6a-6-share', r.progs, r.vars);
    ok(before.score === 4 && before.playing && start.filter(c => c.ok).length <= 1 && !start[0].ok && !start[2].ok, 'Project: improve and share: the starter is a working game with one variable, and does not meet the criteria ' + JSON.stringify(start.map(c => c.ok)));
    ok(end.every(c => c.ok), 'Project: improve and share: the example meets all five criteria ' + JSON.stringify(end.map(c => c.ok)));
    ok(r.out.score === 4 && r.out.lives === 2 && r.out.time === 28 && r.out.shown === 'lives,score,time' && r.out.playing, 'Project: improve and share: the example plays with score, time and lives ' + JSON.stringify(r.out));
    ok(r.lost.lives === 0 && !r.lost.playing && r.lost.said.includes('Sponge:Game over!') && !r.timed.playing && r.timed.says === 'Time’s up!',
      'Project: improve and share: the example ends when lives or time run out ' + JSON.stringify({ lost: r.lost, timed: r.timed }));
  }
};

try {
  const { page } = await openApp(b, site.url, { errors });
  await page.evaluate(`(${HELP.toString()})()`);
  for (const [i, id] of IDS.entries()) {
    const l = ALL.find(q => q.id === id);
    const o = await open(page, id);
    ok(o.ks === 'ks2' && (BUILD || (o.card && o.title.includes(l.title))), `${id}: the starter opens in the blocks editor with its Lesson card (${o.names.join(', ')})`);
    ok(o.names.join() === T.SPECS[id].sprites.map(s => s.name).join() && o.vars.join() === (T.SPECS[id].vars || []).join() && o.backdrop && o.paints === T.SPECS[id].sprites.filter(s => s.costumes[0].paint).length,
      `${id}: the starter has its sprites, variables (${o.vars.join(', ') || 'none'}) and our own drawn artwork`);
    if (!BUILD) {
      const nb = await page.evaluate(id => { const n = lessonNeighbours(lessonsMod.lesson(id)); return { next: n.next.map(x => x.id), prev: (n.prev || []).map(x => x.id) }; }, id);
      ok(i === 5 ? !nb.next.includes(IDS[0]) && nb.next[0] !== IDS[4] : nb.next[0] === IDS[i + 1], `${id}: Next lesson is ${i === 5 ? 'not another lesson of this unit' : IDS[i + 1]} (${nb.next[0] || 'none'})`);
    }
    await CHECKS[id](page, T.ANSWERS[id]);
  }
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
} catch (e) { ok(false, 'unit-tc6a test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
