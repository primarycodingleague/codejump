// Programming quizzes — the Key Stage 1 picture-block unit that follows Teach Computing Year 2, Programming B
// (lessons/units/tc2b.js). One place for every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage
// drawings by the app's own vecRecord), the intended answer or example (ANSWERS) and the success criteria, so the starters
// (lessons/builds/tc2b-*.mjs → make-starters.mjs) and the test (tests/unit-tc2b.test.mjs) can never drift apart. This folder
// is not a lesson: make-starters.mjs only reads the *.mjs files directly in builds/.
//
// The cast: Zib the little green alien (the quiz host on the Moon base), Tock the robot, a rocket, a moon buggy, the Moon,
// the Sun and a ringed planet.
// A spec: { backdrops: [{name, paint, opt, text?} | {name, lib}], pages: [{ bd (index into backdrops), sprites: [{name,
//   costumes, x, y, size?, ks1?}] }] }. Positions are stage pixels (0,0 top left, 960×576), like the KS1 engine. Characters on
//   pages 2+ keep size 100.
// An answer: { pages: [{ bd?, set?: {<name>: ks1 scripts}, swap?: {<name>: {name, costumes}}, add?: [sprite, …] } | null, …] }
//   — only what the pupils change; applied in the page by `apply`.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// Costumes are drawn round (0, 0), the costume's centre.
function alien(c) { // Zib: a small green alien with two feelers and one big eye
  const el = (x, y, rx, ry, f, rot) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); };
  c.strokeStyle = '#2f9e44'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-20, -52); c.lineTo(-34, -84); c.stroke(); c.beginPath(); c.moveTo(20, -52); c.lineTo(34, -84); c.stroke();
  el(-34, -86, 9, 9, '#ffd43b'); el(34, -86, 9, 9, '#ffd43b');
  el(-20, 78, 18, 9, '#2f9e44'); el(20, 78, 18, 9, '#2f9e44');
  el(-52, 26, 10, 24, '#40c057', 0.5); el(52, 26, 10, 24, '#40c057', -0.5);
  el(0, 36, 40, 44, '#51cf66'); el(0, 46, 24, 26, '#b2f2bb');
  el(0, -28, 50, 40, '#51cf66');
  el(0, -34, 22, 22, '#ffffff'); el(2, -32, 11, 11, '#2b2240'); el(6, -37, 4, 4, '#ffffff');
  c.strokeStyle = '#1b5e20'; c.lineWidth = 4; c.beginPath(); c.arc(0, -12, 18, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
  el(-32, -14, 7, 4, '#8ce99a'); el(32, -14, 7, 4, '#8ce99a');
}
function rocket(c) { // a red and white rocket, nose up
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  const poly = (p, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
  poly([-14, 56, 0, 92, 14, 56], '#ff922b'); poly([-7, 56, 0, 78, 7, 56], '#ffe066');
  poly([-30, 20, -56, 62, -28, 52], '#e03131'); poly([30, 20, 56, 62, 28, 52], '#e03131');
  c.fillStyle = '#f1f3f5'; c.beginPath(); c.moveTo(0, -90); c.quadraticCurveTo(40, -40, 30, 56); c.lineTo(-30, 56); c.quadraticCurveTo(-40, -40, 0, -90); c.closePath(); c.fill();
  c.fillStyle = '#e03131'; c.beginPath(); c.moveTo(0, -90); c.quadraticCurveTo(22, -66, 27, -44); c.lineTo(-27, -44); c.quadraticCurveTo(-22, -66, 0, -90); c.closePath(); c.fill();
  el(0, -10, 17, 17, '#495057'); el(0, -10, 12, 12, '#74c0fc'); el(-4, -14, 4, 4, '#e7f5ff');
  c.fillStyle = '#e03131'; c.fillRect(-30, 36, 60, 10);
}
function moon(c) { // the Moon: pale grey with craters
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  el(0, 0, 70, 70, '#dee2e6'); el(8, 6, 58, 58, '#e9ecef');
  el(-28, -22, 16, 14, '#adb5bd'); el(-26, -20, 12, 10, '#ced4da');
  el(24, 26, 20, 17, '#adb5bd'); el(26, 28, 15, 12, '#ced4da');
  el(26, -34, 9, 8, '#adb5bd'); el(-30, 30, 8, 7, '#adb5bd'); el(-2, 2, 6, 5, '#adb5bd');
}
function sun(c) { // the Sun: yellow with orange rays
  c.fillStyle = '#ff922b';
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, a1 = a - 0.17, a2 = a + 0.17;
    c.beginPath(); c.moveTo(Math.cos(a1) * 50, Math.sin(a1) * 50); c.lineTo(Math.cos(a) * 82, Math.sin(a) * 82); c.lineTo(Math.cos(a2) * 50, Math.sin(a2) * 50); c.closePath(); c.fill();
  }
  c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(0, 0, 54, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffe066'; c.beginPath(); c.arc(-8, -8, 38, 0, Math.PI * 2); c.fill();
}
function planet(c) { // a blue planet with a ring
  const el = (x, y, rx, ry, f, rot) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); };
  c.strokeStyle = '#ffd8a8'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 0, 88, 24, -0.35, Math.PI, Math.PI * 2); c.stroke();
  el(0, 0, 54, 54, '#4dabf7'); el(-6, -18, 40, 12, '#74c0fc', -0.2); el(6, 22, 36, 9, '#339af0', -0.2);
  c.strokeStyle = '#ffd8a8'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 0, 88, 24, -0.35, 0, Math.PI); c.stroke();
}
function buggy(c) { // a moon buggy, driving to the right
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  c.strokeStyle = '#adb5bd'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-36, -22); c.lineTo(-44, -66); c.stroke();
  el(-44, -70, 8, 8, '#ff6b6b');
  c.fillStyle = '#f08c00'; c.beginPath(); c.roundRect(-66, -24, 132, 46, 12); c.fill();
  c.fillStyle = '#ffd43b'; c.fillRect(-66, 4, 132, 8);
  c.fillStyle = '#495057'; c.beginPath(); c.roundRect(6, -52, 50, 34, 10); c.fill();
  c.fillStyle = '#a5d8ff'; c.beginPath(); c.roundRect(12, -46, 38, 24, 7); c.fill();
  [-44, 0, 44].forEach(x => { el(x, 34, 21, 21, '#343a40'); el(x, 34, 10, 10, '#ced4da'); });
}
// Space over the Moon base: stars, a far planet and the grey ground. opt.lanes = four numbered tracks with a landing pad
// on the bottom one (lesson 2); opt.dark = a darker sky.
function base(c, o) {
  o = o || {};
  const g = c.createLinearGradient(0, 0, 0, 576); g.addColorStop(0, o.dark ? '#050514' : '#0b1033'); g.addColorStop(1, o.dark ? '#1a1040' : '#2b2a6b');
  c.fillStyle = g; c.fillRect(0, 0, 960, 576);
  for (let i = 0; i < 46; i++) { const x = (i * 197) % 960, y = (i * 113) % 430 + 8, r = 1 + (i % 3) * 0.7; c.fillStyle = i % 5 ? '#ffffff' : '#ffe066'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
  if (o.lanes) {
    const X0 = 120, W = 48;
    o.lanes.forEach((y, i) => {
      c.fillStyle = i % 2 ? '#3b3f8f' : '#34377f'; c.fillRect(0, y - 52, 960, 104);
      c.strokeStyle = '#7c83d6'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y + 52); c.lineTo(960, y + 52); c.stroke();
      c.fillStyle = '#9aa0e8'; for (let k = 0; k <= 16; k++) c.fillRect(X0 + k * W - 1, y + 40, 3, 12);
    });
    c.fillStyle = '#ffd43b'; c.fillRect(X0 - 2, 6, 4, 564);
    const py = o.lanes[o.lanes.length - 1], px = X0 + o.pad * W;
    c.fillStyle = '#2f9e44'; c.beginPath(); c.roundRect(px - 44, py + 22, 88, 26, 8); c.fill();
    c.fillStyle = '#b2f2bb'; c.beginPath(); c.roundRect(px - 34, py + 28, 68, 14, 5); c.fill();
    c.fillStyle = '#f1f3f5'; c.fillRect(px + 34, py - 50, 4, 74);
    c.fillStyle = '#ff6b6b'; c.beginPath(); c.moveTo(px + 38, py - 50); c.lineTo(px + 74, py - 38); c.lineTo(px + 38, py - 26); c.closePath(); c.fill();
    return;
  }
  c.fillStyle = '#ff8a5c'; c.beginPath(); c.arc(820, 96, 46, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffa97f'; c.beginPath(); c.ellipse(812, 84, 30, 10, -0.2, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#868e96'; c.beginPath(); c.moveTo(0, 500); c.quadraticCurveTo(240, 452, 480, 486); c.quadraticCurveTo(720, 520, 960, 478); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
  c.fillStyle = '#adb5bd'; c.beginPath(); c.moveTo(0, 530); c.quadraticCurveTo(300, 496, 560, 528); c.quadraticCurveTo(780, 552, 960, 520); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
  [[110, 548, 34], [400, 556, 26], [650, 550, 40], [880, 556, 24]].forEach(p => { c.fillStyle = '#868e96'; c.beginPath(); c.ellipse(p[0], p[1], p[2], p[2] * 0.28, 0, 0, Math.PI * 2); c.fill(); });
  // the base: a dome with a door and a mast
  c.fillStyle = '#ced4da'; c.beginPath(); c.arc(800, 500, 78, Math.PI, Math.PI * 2); c.closePath(); c.fill();
  c.fillStyle = '#74c0fc'; c.beginPath(); c.arc(800, 500, 50, Math.PI, Math.PI * 2); c.closePath(); c.fill();
  c.fillStyle = '#495057'; c.fillRect(786, 462, 28, 38);
  c.fillStyle = '#f1f3f5'; c.fillRect(876, 400, 4, 100); c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(878, 396, 7, 0, Math.PI * 2); c.fill();
  // the quiz board
  c.fillStyle = '#1c1f4a'; c.beginPath(); c.roundRect(240, 22, 480, 74, 16); c.fill();
  c.strokeStyle = '#ffd43b'; c.lineWidth = 5; c.beginPath(); c.roundRect(240, 22, 480, 74, 16); c.stroke();
}
// The "well done" page: a bright sky full of stars and streamers.
function party(c) {
  const g = c.createLinearGradient(0, 0, 0, 576); g.addColorStop(0, '#6741d9'); g.addColorStop(1, '#f06595');
  c.fillStyle = g; c.fillRect(0, 0, 960, 576);
  const cols = ['#ffd43b', '#69db7c', '#4dabf7', '#ffffff', '#ffa94d'];
  for (let i = 0; i < 40; i++) { const x = (i * 173) % 960, y = (i * 89) % 420 + 120; c.fillStyle = cols[i % 5]; c.fillRect(x, y, 14, 7); }
  const star = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
  star(140, 150, 46, '#ffd43b'); star(820, 150, 46, '#ffd43b'); star(250, 400, 28, '#fff3bf'); star(720, 400, 28, '#fff3bf');
  c.fillStyle = '#862e9c'; c.beginPath(); c.moveTo(0, 520); c.quadraticCurveTo(480, 470, 960, 520); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
}
export const PAINTS = { alien: alien.toString(), rocket: rocket.toString(), moon: moon.toString(), sun: sun.toString(), planet: planet.toString(),
  buggy: buggy.toString(), base: base.toString(), party: party.toString() };

// ───────────────────────────── the build and the answers (both run in the page) ─────────────────────────────
// Shared by build and apply: turns a spec's backdrops and sprites into real Stage objects.
function tools(paints) {
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => {
    if (b.lib) return { name: b.name, vec: vecFromBackdrop(b.lib) };
    const v = { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) };
    (b.text || []).forEach(t => v.shapes.push({ k: 'text', t: t.t, z: t.z, fo: 0, f: t.f, m: [1, 0, 0, 1, t.x - 480, t.y - 288] }));
    return { name: b.name, vec: v };
  };
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } } : Object.assign({}, c);
  const sprite = (d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = d.x; s.y = d.y; s.xml = ''; s.ks1 = JSON.parse(JSON.stringify(d.ks1 || []));
    return s;
  };
  return { bd, co, sprite };
}
export function build({ spec, paints, tools }) {
  startNewStage('ks1');
  const T = (0, eval)('(' + tools + ')')(paints);
  stageState.backdrops = spec.backdrops.map(T.bd); stageState.bg = '#0b1033';
  stageState.pages = spec.pages.map(p => ({ sprites: p.sprites.map(T.sprite), backdropIdx: p.bd || 0 }));
  stageState.pageIdx = 0; stageState.sprites = stageState.pages[0].sprites; stageState.backdropIdx = stageState.pages[0].backdropIdx;
  stageState.vars = []; stageState.lists = [];
  stageSel = spec.sel || 0;
  const s = stageState.sprites[stageSel]; ks1Target = { si: s.ks1.length ? 0 : -1, rep: -1 };
  ks1RenderSprites(); ks1RenderScripts(); ks1RenderPages(); ks1RenderPalette();
}
// Turn the open starter into the answer (or the example): programs, a new backdrop, swapped or added characters.
export function apply({ answer, paints, tools }) {
  const T = (0, eval)('(' + tools + ')')(paints);
  if (stagePlaying) stageStop();
  (answer.pages || []).forEach((a, i) => {
    const pg = stageState.pages[i]; if (!a || !pg) return;
    if (a.bd != null) { pg.backdropIdx = a.bd; if (i === stageState.pageIdx) stageState.backdropIdx = a.bd; }
    for (const [n, d] of Object.entries(a.swap || {})) { const s = pg.sprites.find(x => x.name === n); s.name = d.name; s.costumes = d.costumes.map(T.co); s.costumeIdx = 0; }
    (a.add || []).forEach(d => pg.sprites.push(T.sprite(d, pg.sprites.length)));
    for (const [n, k] of Object.entries(a.set || {})) pg.sprites.find(x => x.name === n).ks1 = JSON.parse(JSON.stringify(k));
  });
  ks1SwitchPage(0);
}
// What the criteria read: every page's backdrop, characters (name + picture) and programs. Runs in the page.
export function snapshot() {
  const pic = s => { const c = s.costumes[s.costumeIdx || 0] || {}; return c.builtin || c.name || ''; };
  if (stageState.pages[stageState.pageIdx]) stageState.pages[stageState.pageIdx].backdropIdx = stageState.backdropIdx;
  return stageState.pages.map(p => ({ bd: (stageState.backdrops[p.backdropIdx || 0] || {}).name || '',
    sprites: p.sprites.map(s => ({ name: s.name, pic: pic(s), ks1: JSON.parse(JSON.stringify(s.ks1 || [])) })) }));
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc2b spec ' + id); return { spec: SPECS[id], paints: PAINTS, tools: tools.toString() }; }
export function answerArgs(id) { return { answer: ANSWERS[id], paints: PAINTS, tools: tools.toString() }; }

// ───────────────────────────── the specs ─────────────────────────────
const k = (t, n) => n === undefined ? { t } : { t, n };
const say = text => ({ t: 'say', text }), rep = (n, body) => ({ t: 'repeat', n, body }), page = n => ({ t: 'go_page', n });
const one = (paint, name = paint) => [{ name, paint }];
const ZIB = one('alien'), ROCKET = one('rocket'), MOON = one('moon'), SUN = one('sun'), PLANET = one('planet'), BUGGY = one('buggy');
const TOCK = [{ name: 'costume1', builtin: 'robot', color: '#adb5bd' }, { name: 'costume2', builtin: 'robot', color: '#adb5bd', pose: 1 }];
const STAR = [{ name: 'costume1', builtin: 'star', color: '#ffd43b' }];
const built = (b, color) => [{ name: 'costume1', builtin: b, color }, { name: 'costume2', builtin: b, color, pose: 1 }];
// text is placed by its top left corner; a capital is about 0.63 of the size wide
const mid = (t, z, y) => ({ t, z, x: Math.round(480 - 0.315 * z * t.length), y: Math.round(y - z / 2) });
const board = t => [Object.assign(mid(t, 34, 59), { f: '#ffe066' })];
const BASE = (name = 'Moon base', title = 'MOON BASE QUIZ') => ({ name, paint: 'base', text: board(title) });
const PARTY = { name: 'Well done', paint: 'party', text: [Object.assign(mid('WELL DONE!', 64, 90), { f: '#ffffff' })] };
const DEEP = { name: 'Deep space', lib: 'space' }, NIGHT = { name: 'Night sky', lib: 'night' };

// Lesson 2: four tracks. A square is 48 across; the start line is at x 120.
export const LANES = [84, 220, 356, 492], LANE_X0 = 120, SQUARE = 48, PAD = 12;
// The quiz every lesson from 3 on is built round.
export const Q1 = 'Which one is the Moon?', YES = 'Yes!', NO = 'Try again!', WELL = 'Well done!';
const right = (text, to) => [k('tap'), say(text), k('pop'), k('wait', 10), page(to)];
const wrong = text => [k('tap'), say(text), k('left', 1), k('right', 1)];
const moonQuiz = done => ({ backdrops: [BASE(), PARTY, DEEP, NIGHT], pages: [
  { bd: 0, sprites: [
    { name: 'Zib', costumes: ZIB, x: 150, y: 420, ks1: [[k('flag'), say(Q1)]] },
    { name: 'Moon', costumes: MOON, x: 440, y: 300, ks1: done ? [right(YES, 2)] : [] },
    { name: 'Sun', costumes: SUN, x: 700, y: 300, ks1: done ? [wrong(NO)] : [] }] },
  { bd: 1, sprites: [{ name: 'Zib', costumes: ZIB, x: 480, y: 380, ks1: [[k('flag'), say(WELL), k('hop', 2)]] }] }] });

export const SPECS = {
  // 1 · a sequence has a start: Zib (flag) and Twinkle (tap) show the two start blocks; the rocket and the buggy have none
  'tc2b-1-start': { backdrops: [BASE('Moon base', 'MOON BASE')], sel: 2, pages: [{ bd: 0, sprites: [
    { name: 'Zib', costumes: ZIB, x: 150, y: 430, ks1: [[k('flag'), say('Hello! I am Zib.'), k('hop', 2)]] },
    { name: 'Twinkle', costumes: STAR, x: 150, y: 190, ks1: [[k('tap'), k('pop'), k('grow', 2)]] },
    { name: 'Rocket', costumes: ROCKET, x: 480, y: 420 },
    { name: 'Buggy', costumes: BUGGY, x: 330, y: 500, size: 80 }] }] },
  // 2 · a sequence has an outcome: three programs to predict and match, and the buggy's outcome to change
  'tc2b-2-outcomes': { backdrops: [{ name: 'Tracks', paint: 'base', opt: { lanes: LANES, pad: PAD } }], sel: 3, pages: [{ bd: 0, sprites: [
    { name: 'Zib', costumes: ZIB, x: LANE_X0, y: LANES[0], size: 60, ks1: [[k('flag'), k('right', 4), k('right', 4)]] },
    { name: 'Tock', costumes: TOCK, x: LANE_X0, y: LANES[1], size: 70, ks1: [[k('flag'), k('right', 8)]] },
    { name: 'Rocket', costumes: ROCKET, x: LANE_X0, y: LANES[2], size: 60, ks1: [[k('tap'), k('right', 10), k('left', 3)]] },
    { name: 'Buggy', costumes: BUGGY, x: LANE_X0, y: LANES[3], size: 70, ks1: [[k('flag'), k('right', 3)]] }] }] },
  // 3 · build the quiz from the design: the Moon (right) and the Sun (wrong) have no programs yet
  'tc2b-3-design': Object.assign(moonQuiz(false), { sel: 1 }),
  // 4 · change the design: the finished Moon quiz, ready for a new question, new pictures and a new backdrop
  'tc2b-4-change': moonQuiz(true),
  // 5 · the project: two pages and a host, nothing else
  'tc2b-5-make': { backdrops: [BASE(), PARTY, DEEP, NIGHT], pages: [
    { bd: 0, sprites: [{ name: 'Zib', costumes: ZIB, x: 150, y: 420 }] },
    { bd: 1, sprites: [{ name: 'Zib', costumes: ZIB, x: 480, y: 380 }] }] },
  // 6 · evaluate: two bugs on page 1 (the rocket goes back to page 1; the planet wins too), page 2 drawn but not programmed
  'tc2b-6-improve': { backdrops: [BASE(), DEEP, PARTY, NIGHT], pages: [
    { bd: 0, sprites: [
      { name: 'Zib', costumes: ZIB, x: 150, y: 420, ks1: [[k('flag'), say('Which one is the rocket?')]] },
      { name: 'Rocket', costumes: ROCKET, x: 440, y: 300, ks1: [[k('tap'), say(YES), k('wait', 10), page(1)]] },
      { name: 'Planet', costumes: PLANET, x: 700, y: 300, ks1: [[k('tap'), say(NO), k('wait', 10), page(2)]] }] },
    { bd: 1, sprites: [
      { name: 'Zib', costumes: ZIB, x: 150, y: 420 },
      { name: 'Moon', costumes: MOON, x: 440, y: 300 },
      { name: 'Sun', costumes: SUN, x: 700, y: 300 }] },
    { bd: 2, sprites: [{ name: 'Zib', costumes: ZIB, x: 480, y: 380, ks1: [[k('flag'), say(WELL)]] }] }] }
};

// ───────────────────────────── the answers ─────────────────────────────
export const Q4 = 'Which one is the robot?', Q5 = 'Which one can fly?', Q6 = 'Which one is hot?';
export const ANSWERS = {
  'tc2b-1-start': { pages: [{ set: { Rocket: [[k('flag'), k('up', 5), say('Lift off!')]], Buggy: [[k('tap'), k('right', 4)]] } }] },
  'tc2b-2-outcomes': { pages: [{ set: { Buggy: [[k('flag'), k('right', 6), k('right', 6)]] } }] },
  'tc2b-3-design': { pages: [{ set: { Moon: [right(YES, 2)], Sun: [wrong(NO)] } }] },
  'tc2b-4-change': { pages: [{ bd: 2, set: { Zib: [[k('flag'), say(Q4)]] },
    swap: { Moon: { name: 'Robot', costumes: TOCK }, Sun: { name: 'Dog', costumes: built('dog', '#c98a4b') } } }] },
  'tc2b-5-make': { pages: [
    { set: { Zib: [[k('flag'), say(Q5)]] }, add: [
      { name: 'Bird', costumes: built('bird', '#4dabf7'), x: 440, y: 300, ks1: [[k('tap'), say('Yes! I can fly.'), k('pop'), k('hop', 2), k('wait', 10), page(2)]] },
      { name: 'Dog', costumes: built('dog', '#c98a4b'), x: 700, y: 320, ks1: [wrong('Not me!')] }] },
    { set: { Zib: [[k('flag'), say('You did it!'), k('pop'), rep(3, [k('hop', 1)])]] } }] },
  'tc2b-6-improve': { pages: [
    { set: { Rocket: [right(YES, 2)], Planet: [wrong(NO)] } },
    { set: { Zib: [[k('flag'), say(Q6)]], Sun: [right('Yes! Very hot!', 3)], Moon: [wrong(NO)] } },
    { set: { Zib: [[k('flag'), say(WELL), k('pop'), rep(3, [k('hop', 1)])]] } }] }
};

// ───────────────────────────── success criteria, checked from a snapshot ─────────────────────────────
// Each returns [{text, ok}]. Lesson 4 is checked the same way (did the design change, does the quiz still work).
export function criteria(id, snap) {
  const pages = snap || [], flat = sc => sc.flatMap(b => [b, ...flat(b.body || [])]);
  const scripts = p => ((pages[p] || {}).sprites || []).flatMap(s => s.ks1 || []);
  const all = pages.flatMap((p, i) => scripts(i));
  const has = (sc, t) => flat(sc).some(b => b.t === t), hat = (sc, t) => sc[0] && sc[0].t === t && sc.length > 1;
  const asks = p => scripts(p).filter(sc => hat(sc, 'flag') && has(sc, 'say'));
  const taps = p => scripts(p).filter(sc => hat(sc, 'tap'));
  const goes = p => taps(p).filter(sc => has(sc, 'go_page')), stays = p => taps(p).filter(sc => !has(sc, 'go_page'));
  const to = sc => flat(sc).find(b => b.t === 'go_page').n;
  if (id === 'tc2b-4-change') {
    const p = pages[0] || { sprites: [] }, q = asks(0).map(sc => flat(sc).find(b => b.t === 'say').text);
    return [
      { text: 'Zib asks a new question', ok: q.length > 0 && q.every(t => t && t !== Q1) },
      { text: 'A new backdrop or new characters', ok: p.bd !== 'Moon base' || p.sprites.map(s => s.pic).sort().join() !== 'alien,moon,sun' },
      { text: 'The quiz still works: one answer goes to page 2, the other does not', ok: goes(0).length === 1 && to(goes(0)[0]) === 2 && stays(0).length >= 1 }];
  }
  if (id === 'tc2b-5-make') return [
    { text: 'A character asks the question when the green flag is tapped', ok: asks(0).length >= 1 },
    { text: 'Two answers to tap', ok: (pages[0] ? pages[0].sprites : []).filter(s => (s.ks1 || []).some(sc => hat(sc, 'tap'))).length >= 2 },
    { text: 'The right answer goes to another page', ok: goes(0).length >= 1 },
    { text: 'The wrong answer does something else', ok: stays(0).length >= 1 },
    { text: 'A program with four or more blocks', ok: all.some(sc => flat(sc).length >= 4) }];
  if (id === 'tc2b-6-improve') return [
    { text: 'Page 1 is fixed: only the right answer moves on, and it goes to page 2', ok: goes(0).length === 1 && to(goes(0)[0]) === 2 && stays(0).length >= 1 },
    { text: 'Page 2 asks a new question', ok: asks(1).length >= 1 },
    { text: 'On page 2 the right answer goes to page 3', ok: goes(1).length === 1 && to(goes(1)[0]) === 3 },
    { text: 'A new feature: a sound or a repeat', ok: all.some(sc => has(sc, 'pop') || has(sc, 'recsound') || has(sc, 'repeat')) }];
  return [];
}
