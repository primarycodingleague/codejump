// Events and actions in programs — the Stage Lab unit that follows the Teach Computing Curriculum's Year 3 Programming B
// unit lesson by lesson (lessons/units/tc3b.js, 6 lessons).
// Every lesson is complete; every starter opens in the real app with its Lesson card and Next lesson walks the unit in
// order; for lessons 1–5 the intended answer (lessons/builds/tc3b/unit.mjs ANSWERS) does what the lesson promises while
// the bare starter does not; for the project (lesson 6) the empty starter fails the success criteria and the example
// meets them and can be played through the maze.
// TC3B_BUILD=1 builds the starters in the page instead of opening lessons/starters/*.json (for working on the unit).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, serve, browser, openApp, ok, done } from './lib.mjs';

const U = await import(pathToFileURL(join(ROOT, 'lessons', 'units', 'tc3b.js')).href);
const T = await import(pathToFileURL(join(ROOT, 'lessons', 'builds', 'tc3b', 'unit.mjs')).href);
const { LESSONS: ALL } = await import(pathToFileURL(join(ROOT, 'lessons', 'lessons.js')).href);
const { CURRICULA } = await import(pathToFileURL(join(ROOT, 'lessons', 'curricula.js')).href);
const BUILD = process.env.TC3B_BUILD === '1';

// ───────── the unit's data ─────────
const IDS = ['tc3b-1-keys', 'tc3b-2-maze', 'tc3b-3-lines', 'tc3b-4-features', 'tc3b-5-debug', 'tc3b-6-project'];
const TC_TITLES = ['Moving a sprite', 'Maze movement', 'Drawing lines', 'Adding features', 'Debugging movement', 'Making a project'];
const UNIT = U.LESSONS.map(x => ALL.find(l => l.id === x.id));
ok(U.LESSONS.map(l => l.id).join() === IDS.join() && UNIT.every(Boolean), `6 lessons in the unit, in order, all in the library (${U.LESSONS.map(l => l.id).join(', ')})`);
ok(new Set(ALL.map(l => l.id)).size === ALL.length, 'every lesson id in the library is different');
const at = ALL.findIndex(l => l.id === IDS[0]);
ok(IDS.every((id, i) => ALL[at + i] && ALL[at + i].id === id), 'the six lessons sit together in the library, in unit order');
const KEYS = ['design', 'ssr', 'reason', 'data'];
const OTHERS = /Scratch|ScratchJr|FMSLogo|Turtle Academy|Minecraft|Tinkercad|Autodesk|intelino|Ohbot|Bamzooki|BBC|Flock|Flip Computing|Code\.org|Barefoot/i;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
UNIT.forEach((l, i) => {
  if (!l) return;
  l = Object.assign({ plan: [], steps: [], success: [], words: [], assess: [], need: [], curriculum: [], slides: [] }, l);
  const m = i + 1, mins = l.plan.reduce((a, p) => a + p.min, 0), slides = l.slides || [];
  const text = JSON.stringify(Object.assign({}, l, { tc: undefined }));
  ok(l.unit === `Events and actions in programs · Block 1 · Lesson ${m}` && l.years === 'Year 3' && l.ks === 'ks2' && l.type === 'stage' && l.tool === 'Stage Lab blocks' && l.minutes === 60,
    `${l.id}: Block 1 · Lesson ${m}, Year 3, ks2, Stage Lab blocks, 60 minutes`);
  ok(l.tc && l.tc.year === 3 && l.tc.unit === 'Programming B: Events and actions in programs' && l.tc.lesson === m && l.tc.title === TC_TITLES[i],
    `${l.id}: follows Teach Computing Year 3, Programming B, lesson ${m} “${TC_TITLES[i]}”`);
  ok(mins === 60 && l.plan.every(p => p.min > 0 && p.title && p.html) && l.steps.length >= 4 && l.steps.length <= 9 && l.steps.every(s => s.t && s.d) && l.success.length >= 2 && l.success.length <= 4 && l.success.every(s => /^I can /.test(s)) &&
    l.words.length >= 2 && l.assess.length >= 2 && l.support && l.stretch && /^We are learning to /.test(l.objective) && l.summary && l.title && l.need.length,
    `${l.id}: complete (plan ${mins} min, ${l.steps.length} pupil steps, ${l.success.length} “I can”)`);
  ok(l.curriculum.length && l.curriculum.every(k => KEYS.includes(k)), `${l.id}: curriculum keys fit ks2 (${l.curriculum})`);
  ok(slides.length >= 4 && slides.length <= 7 && slides.filter(s => s.use === 'steps').length === 1 && slides.every(s => s.use || (s.t && s.notes)), `${l.id}: ${slides.length} slides with notes and a Your turn slide`);
  ok(!OTHERS.test(text) && !EMOJI.test(text), `${l.id}: no other product’s names and no emoji`);
  ok(existsSync(join(ROOT, 'lessons', 'starters', l.id + '.json')) && existsSync(join(ROOT, 'lessons', 'pics', l.id + '.jpg')), `${l.id}: starter + picture`);
  ok(!!T.SPECS[l.id] && !!T.ANSWERS[l.id] && existsSync(join(ROOT, 'lessons', 'builds', l.id + '.mjs')), `${l.id}: has a spec, an intended answer and a build file`);
});
ok(UNIT[5] && /^Project/.test(UNIT[5].title) && T.criteria('tc3b-6-project', {}).length === 4, 'lesson 6 is the design-and-make project, with four success criteria');
ok(Object.keys(CURRICULA).length > 0, 'curriculum table loads');
// the mazes: every route in unit.mjs really leads from S to G along path squares
for (const [name, rows] of Object.entries(T.MAZES)) {
  let c = 1, r = 1, good = rows.length === 7 && rows.every(x => x.length === 12) && rows[1][1] === 'S';
  for (const [k, n] of T.ROUTES[name]) for (let i = 0; i < n; i++) { c += k === 'right' ? 1 : k === 'left' ? -1 : 0; r += k === 'down' ? 1 : k === 'up' ? -1 : 0; if (!rows[r] || rows[r][c] === '#' || rows[r][c] === undefined) good = false; }
  ok(good && rows[r][c] === 'G' && c === 10 && r === 5, `maze “${name}”: 12 × 7 squares, and its route leads from the start stone to the strawberry`);
}

// ───────── in the real app ─────────
const site = await serve();
const b = await browser();
const errors = [];
const HELP = () => {
  window.TT = {
    sp: n => stageState.sprites.find(s => s.name === n),
    sx: s => Math.round(s.x - CW / 2), sy: s => Math.round(CH / 2 - s.y),
    pos: n => [TT.sx(TT.sp(n)), TT.sy(TT.sp(n))],
    answer(a) { for (const [n, p] of Object.entries(a.sprites || {})) TT.sp(n).xml = p; stageLoadSpriteScripts(stageSel); },
    frames(n) { for (let i = 0; i < n; i++) stageFrame(); },
    // n taps of a key: the key is down for one frame, then up for one frame
    tap(k, n = 1) { const code = ST_KEYMAP[k]; for (let i = 0; i < n; i++) { keys[code] = true; stageFrame(); keys[code] = false; stageFrame(); } },
    click(n) { const s = TT.sp(n); stageFireClick(s.x, s.y); stageFrame(); },
    // is there pen ink at block coordinates (x, y)? (a 5 × 5 patch of the pen layer)
    ink(x, y) { const d = stPen().getImageData(Math.round(CW / 2 + x) - 2, Math.round(CH / 2 - y) - 2, 5, 5).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n; },
    inkAll() { const d = stPen().getImageData(0, 0, CW, CH).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n; },
    inkColor(x, y) { const d = stPen().getImageData(Math.round(CW / 2 + x), Math.round(CH / 2 - y), 1, 1).data; return '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join(''); },
    hedge: n => stTouchingColor(TT.sp(n), '#2f9e44'),
    // steer a sprite along a route of [key, squares] (a square is 80 px: 8 taps of 10 steps, or 16 of 5); counts the taps that end on a hedge
    drive(n, route, step = 10) { let hits = 0; for (const [k, sq] of route) for (let i = 0; i < sq * 80 / step; i++) { TT.tap(k); if (TT.hedge(n)) hits++; } return hits; },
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
  await page.waitForFunction(() => projectType === 'stage' && stageState && keyStage !== 'ks1' && blocklyWorkspace, null, { timeout: 30000 });
  await page.evaluate(() => { try { stageStop(); } catch (e) {} });
  return page.evaluate(() => ({ ks: keyStage, card: !document.getElementById('lesson-guide').classList.contains('hide'), title: document.getElementById('lesson-guide').textContent,
    names: stageState.sprites.map(s => s.name), backdrops: stageState.backdrops.map(x => x.name), drawn: stageState.sprites.every(s => s.costumes.every(c => c.vec && c.vec.shapes.length > 2)) && stageState.backdrops.every(x => x.vec && x.vec.shapes.length > 5) }));
}

const CHECKS = {
  // 1 Moving a sprite: the arrows should steer Skitter in all four directions; Shelby gets keys of her own
  'tc3b-1-keys': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        stageStart(); TT.frames(3); const out = {}, d = (n, k, taps) => { const p = TT.pos(n); TT.tap(k, taps); const q = TT.pos(n); return [q[0] - p[0], q[1] - p[1]].join(); };
        for (const k of ['right', 'left', 'up', 'down', 'z', 'm']) out[k] = d('Skitter', k, 3);
        for (const k of ['d', 'a', 'w', 's']) out['shelby_' + k] = d('Shelby', k, 3);
        const p = TT.pos('Shelby'); TT.tap('right', 2); TT.tap('up', 2); out.shelbyOnArrows = TT.pos('Shelby').join() !== p.join();
        const q = TT.pos('Skitter'); TT.tap('d', 2); TT.tap('w', 2); out.skitterOnLetters = TT.pos('Skitter').join() !== q.join();
        stageStop(); return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.right === '30,0' && r.before.left === '-30,0' && r.before.up === '0,0' && r.before.down === '0,0' && r.before.z === '0,30' && r.before.m === '0,-30' && r.before.shelby_d === '0,0' && r.before.shelby_w === '0,0',
      'Keys for Skitter: in the starter the up and down arrows do nothing (Z and M move Skitter instead) and Shelby has no keys ' + JSON.stringify(r.before));
    ok(r.after.right === '30,0' && r.after.left === '-30,0' && r.after.up === '0,30' && r.after.down === '0,-30' && r.after.z === '0,0' && r.after.m === '0,0' &&
      r.after.shelby_d === '30,0' && r.after.shelby_a === '-30,0' && r.after.shelby_w === '0,30' && r.after.shelby_s === '0,-30' && !r.after.shelbyOnArrows && !r.after.skitterOnLetters,
      'Keys for Skitter: improved — each arrow key moves Skitter its own way, and W A S D move Shelby (and only Shelby) ' + JSON.stringify(r.after));
  },
  // 2 Maze movement: a size that fits, a start position, four directions — enough to reach the strawberry without touching a hedge
  'tc3b-2-maze': async (page, a, T) => {
    const r = await page.evaluate(([a, route, route2, start]) => {
      const go = () => {
        stageState.backdropIdx = 0; stageStart(); TT.frames(3);
        const S = TT.sp('Skitter'), B = TT.sp('Strawberry'), out = { size: S.size, at: TT.pos('Skitter'), hedgeAtStart: TT.hedge('Skitter') };
        const p = TT.pos('Skitter'); for (const k of ['right', 'left', 'up', 'down']) TT.tap(k, 2); TT.tap('right', 1); out.moves = TT.pos('Skitter').join() !== p.join(); TT.tap('left', 1);
        out.hits = TT.drive('Skitter', route); out.end = TT.pos('Skitter'); out.berry = TT.pos('Strawberry'); out.reached = Math.hypot(S.x - B.x, S.y - B.y) < 20;
        // the second maze, from its start stone
        stageState.backdropIdx = 1; S.x = CW / 2 + start[0]; S.y = CH / 2 - start[1]; out.hits2 = out.moves ? TT.drive('Skitter', route2) : -1; out.reached2 = Math.hypot(S.x - B.x, S.y - B.y) < 20;
        stageStop(); stageState.backdropIdx = 0; return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, [a, T.ROUTES.one, T.ROUTES.two, T.START]);
    ok(r.before.size === 100 && r.before.hedgeAtStart && !r.before.moves && !r.before.reached, 'Through the hedge maze: the starter’s beetle is too big for the paths (it touches the hedges) and no key moves it ' + JSON.stringify(r.before));
    ok(r.after.size === 50 && r.after.at.join() === T.START.join() && !r.after.hedgeAtStart && r.after.moves && r.after.hits === 0 && r.after.reached,
      'Through the hedge maze: at size 50 from the start stone, the four arrow scripts steer Skitter to the strawberry without touching a hedge ' + JSON.stringify(r.after));
    ok(r.after.hits2 === 0 && r.after.reached2, 'Through the hedge maze: the same program gets through Hedge maze 2 as well ' + JSON.stringify({ hits: r.after.hits2, reached: r.after.reached2 }));
  },
  // 3 Drawing lines: pen down draws; go to the middle BEFORE pen down leaves no stray line; the Sponge wipes
  'tc3b-3-lines': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        stageStart(); TT.frames(3); const out = { at: TT.pos('Doodle') };
        const p = TT.pos('Doodle'); TT.tap('right', 12); TT.tap('up', 12); const q = TT.pos('Doodle');
        out.moved = [q[0] - p[0], q[1] - p[1]]; out.line = TT.ink(p[0] + 30, p[1]) > 0 && TT.ink(p[0] + 60, p[1] + 30) > 0; out.stray = TT.ink(-200, -100) > 0; out.ink = TT.inkAll();
        TT.click('Sponge'); out.afterSponge = TT.inkAll();
        TT.tap('left', 4); out.drawsAgain = TT.inkAll() > 0;
        stageStop(); return out;
      };
      const before = go();
      // the mistake the lesson shows: pen down first, then go to the middle
      TT.answer(a); const good = TT.sp('Doodle').xml; TT.sp('Doodle').xml = good.replace('<block type="st_goto_xy"><field name="X">0</field><field name="Y">0</field><next><block type="st_pen_down"></block></next></block>', '<block type="st_pen_down"><next><block type="st_goto_xy"><field name="X">0</field><field name="Y">0</field></block></next></block>');
      const swapped = TT.sp('Doodle').xml !== good; stageLoadSpriteScripts(stageSel); const wrong = go();
      TT.sp('Doodle').xml = good; stageLoadSpriteScripts(stageSel); return { before, swapped, wrong, after: go() };
    }, a);
    ok(r.before.moved.join() === '60,60' && r.before.ink === 0 && r.before.at.join() === '-400,-200' && r.before.afterSponge === 0, 'Doodle draws a line: in the starter Doodle moves with the arrow keys but draws nothing, and stays by the crayon pot ' + JSON.stringify(r.before));
    ok(r.swapped && r.wrong.stray && r.wrong.line, 'Doodle draws a line: with pen down ABOVE go to, a stray line is drawn from the crayon pot to the middle ' + JSON.stringify(r.wrong));
    ok(r.after.at.join() === '0,0' && r.after.line && !r.after.stray && r.after.ink > 300 && r.after.afterSponge === 0 && r.after.drawsAgain,
      'Doodle draws a line: go to the middle, then pen down — the arrows draw a line with no stray line, and clicking the Sponge wipes it ' + JSON.stringify(r.after));
  },
  // 4 Adding features: each loose Pen block gets a key
  'tc3b-4-features': async (page, a) => {
    const r = await page.evaluate(a => {
      const go = () => {
        const D = TT.sp('Doodle'); D.penSize = 4; D.penColor = '#ff0000';
        stageStart(); TT.frames(3); const out = {};
        TT.tap('right', 8); out.draws = TT.ink(20, 0) > 0;                                  // (0,0) → (40,0)
        TT.tap('u'); TT.tap('right', 8); out.gapAfterU = TT.ink(60, 0) === 0;               // (40,0) → (80,0) with the pen up
        TT.tap('d'); TT.tap('right', 8); out.drawsAfterD = TT.ink(100, 0) > 0;              // (80,0) → (120,0)
        TT.tap('b', 5); out.bigger = D.penSize; TT.tap('s', 2); out.smaller = D.penSize;
        TT.tap('c'); out.colour = D.penColor; TT.tap('up', 8); out.inkColour = TT.inkColor(120, 20);
        out.inkBefore = TT.inkAll(); TT.tap('space'); out.inkAfterSpace = TT.inkAll();
        stageStop(); stageStart(); TT.frames(3); out.sizeNextRun = D.penSize; stageStop();
        return out;
      };
      const before = go(); TT.answer(a); return { before, after: go() };
    }, a);
    ok(r.before.draws && !r.before.gapAfterU && r.before.bigger === 4 && r.before.colour === '#ff0000' && r.before.inkAfterSpace === r.before.inkBefore,
      'Crayon tricks: in the starter Doodle draws, but the six loose Pen blocks have no event, so no key lifts the pen, changes the line or wipes it ' + JSON.stringify(r.before));
    ok(r.after.draws && r.after.gapAfterU && r.after.drawsAfterD && r.after.bigger === 9 && r.after.smaller === 7 && r.after.colour === '#1c7ed6' && r.after.inkColour === '#1c7ed6' && r.after.inkBefore > 0 && r.after.inkAfterSpace === 0 && r.after.sizeNextRun === 4,
      'Crayon tricks: U lifts the pen, D lowers it, B and S change the pen size, C changes the colour, space wipes — and the set-up starts every run at size 4 ' + JSON.stringify(r.after));
  },
  // 5 Debugging movement: Skitter's sequence to predict; Doodle's four bugs
  'tc3b-5-debug': async (page, a, T) => {
    const r = await page.evaluate(([a, route]) => {
      const go = () => {
        stageStart(); TT.frames(3); const out = { start: TT.pos('Doodle') };
        out.stray = TT.ink(0, 0) > 0;                                                       // the middle of the line from the far end to the start stone
        const d = k => { const p = TT.pos('Doodle'); TT.tap(k, 2); const q = TT.pos('Doodle'); return [q[0] - p[0], q[1] - p[1]].join(); };
        out.right = d('right'); out.left = d('left'); out.up = d('up'); out.down = d('down');
        TT.tap('space'); const S = TT.sp('Doodle'); S.x = CW / 2 - 360; S.y = CH / 2 - 160; TT.frames(1); stPenClear();
        TT.tap('d'); TT.tap('right', 8); out.drawsOnD = TT.ink(-340, 160) > 0;              // (−360,160) → (−320,160)
        TT.tap('u'); TT.tap('right', 8); out.gapAfterU = TT.ink(-300, 160) === 0;           // (−320,160) → (−280,160)
        TT.frames(260); out.skitter = TT.pos('Skitter'); out.said = TT.sp('Skitter').say;
        stageStop(); return out;
      };
      const before = go(); TT.answer(a);
      const after = go();
      // and the fixed program traces the whole garden path
      stageStart(); TT.frames(3); const hits = TT.drive('Doodle', route, 5); const end = TT.pos('Doodle'), trail = [[-200, 160], [200, 80], [0, 0], [-360, -80], [0, -160]].map(p => TT.ink(p[0], p[1]) > 0); stageStop();
      return { before, after, hits, end, trail };
    }, [a, T.ROUTES.path]);
    const yellow = T.cell(10, 3).join();
    ok(r.before.skitter.join() === yellow && r.after.skitter.join() === yellow, 'Debug the garden path: Skitter’s sequence (down 1, down 2, up 1) ends on the yellow flower ' + JSON.stringify(r.before.skitter));
    ok(r.before.stray && r.before.right === '10,0' && r.before.left === '10,0' && r.before.up === '0,0' && r.before.down === '0,-10' && r.before.drawsOnD && !r.before.gapAfterU,
      'Debug the garden path: the starter has all four bugs (a stray line at the start, left goes right, up does nothing, U does not lift the pen) ' + JSON.stringify(r.before));
    ok(r.after.start.join() === T.START.join() && !r.after.stray && r.after.right === '10,0' && r.after.left === '-10,0' && r.after.up === '0,10' && r.after.down === '0,-10' && r.after.drawsOnD && r.after.gapAfterU,
      'Debug the garden path: fixed — Doodle starts on the start stone with no stray line, every arrow goes its own way, U lifts the pen and D lowers it ' + JSON.stringify(r.after));
    ok(r.end.join() === T.GOAL.join() && r.trail.every(Boolean), 'Debug the garden path: the fixed program draws along the whole path, from the start stone to the far end ' + JSON.stringify({ end: r.end, trail: r.trail }));
  },
  // 6 Making a project: the criteria, and the example played through the maze
  'tc3b-6-project': async (page, a, T) => {
    const start = T.criteria('tc3b-6-project', await page.evaluate(() => TT.progs()));
    const r = await page.evaluate(([a, route]) => {
      TT.answer(a); stageStart(); TT.frames(3);
      const S = TT.sp('Skitter'), B = TT.sp('Strawberry'), out = { size: S.size, at: TT.pos('Skitter') };
      out.hits = TT.drive('Skitter', route, 5); out.reached = Math.hypot(S.x - B.x, S.y - B.y) < 20;
      out.trail = [[-280, 160], [-120, 80], [-360, -80], [-200, -160], [40, 0], [200, 160], [280, 0], [200, -80]].map(p => TT.ink(p[0], p[1]) > 0);
      out.offPath = [[-200, 80], [-40, 160], [120, 0]].some(p => TT.ink(p[0], p[1]) > 0); out.colour = TT.inkColor(-280, 160);
      TT.tap('u'); const n = TT.inkAll(); TT.tap('left', 4); out.penUp = TT.inkAll() === n; TT.tap('space'); out.wiped = TT.inkAll() === 0;
      stageStop(); out.progs = TT.progs(); return out;
    }, [a, T.ROUTES.one]);
    const end = T.criteria('tc3b-6-project', r.progs);
    ok(start.length === 4 && !start.some(c => c.ok) && end.every(c => c.ok), 'Project: my maze challenge — the empty starter meets none of the success criteria, the example meets them all ' + JSON.stringify(end.map(c => c.ok)));
    // a half-made project meets only the part it has done
    const half = T.criteria('tc3b-6-project', { Skitter: T.ANSWERS['tc3b-2-maze'].sprites.Skitter });
    ok(half.map(c => c.ok).join() === 'true,true,false,false', 'Project: my maze challenge — last lesson’s maze program meets the first two criteria only ' + JSON.stringify(half.map(c => c.ok)));
    ok(r.size === 50 && r.at.join() === T.START.join() && r.hits === 0 && r.reached && r.trail.every(Boolean) && !r.offPath && r.colour === '#e8590c' && r.penUp && r.wiped,
      'Project: my maze challenge — the example can be played: Skitter reaches the strawberry, the orange trail follows the path, U lifts the pen and space wipes ' + JSON.stringify(Object.assign({}, r, { progs: undefined })));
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
    ok(o.names.join() === T.SPECS[id].sprites.map(s => s.name).join() && o.backdrops.join() === T.SPECS[id].backdrops.map(s => s.name).join() && o.drawn, `${id}: the starter has its sprites and backdrops, all drawn as editable pictures (${o.backdrops.join(', ')})`);
    await CHECKS[id](page, T.ANSWERS[id], T);
  }
  const chain = await page.evaluate(ids => ids.map(id => { const n = lessonNeighbours(lessonsMod.lesson(id)).next; return n.length ? n[0].id : ''; }), IDS);
  ok(chain.slice(0, 5).join() === IDS.slice(1).join() && !IDS.includes(chain[5]), 'Next lesson goes through the unit in order: ' + [IDS[0], ...chain.slice(0, 5)].join(' → ') + (chain[5] ? ' (then ' + chain[5] + ')' : ' (end of the unit)'));
} catch (e) { ok(false, 'unit-tc3b test crashed: ' + (e.stack || e)); }
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
await b.close(); site.close();
done();
