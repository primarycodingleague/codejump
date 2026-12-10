// Programming animations — the Key Stage 1 picture-block unit that follows Teach Computing Year 1, Programming B
// (lessons/units/tc1b.js). One place for every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage
// drawings by the app's own vecRecord) and the intended answer (ANSWERS), so the starters (lessons/builds/tc1b-*.mjs →
// make-starters.mjs) and the tests (tests/unit-tc1b.test.mjs) can never drift apart. This folder is not a lesson:
// make-starters.mjs only reads the *.mjs files directly in builds/.
//
// Our own story: LILYPAD POND. Squelch the frog, Paddle the duck, Bubbles the fish and Zizz the dragonfly.
// A spec: { ks: 'ks1', backdrops: [{name, paint, opt}], sprites: [{name, costumes, x, y, ks1?}] }. The character pupils program comes
// first: a starter opens with its first character chosen, and later characters are drawn in front of earlier ones.
// Positions are stage pixels (0,0 top left, 960 × 576). One square of the picture-block grid is 48 px across and 38 px
// up or down; the small lily pads on the backdrop mark the squares so pupils can count them.
// An answer: { sprites: {<name>: ks1 scripts}, remove?: [names], place?: {<name>: [x, y]} }.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// The pond: sky, the far bank with reeds, the water and a few ripples. opt.pads = [[x, y], …] small lily pads (one a square).
function pond(c, o) {
  o = o || {};
  const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  c.fillStyle = lg(0, 0, 0, 120, '#8fd3ff', '#d9f1ff'); c.fillRect(0, 0, 960, 120);
  c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(850, 60, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff'; [[150, 50], [190, 40], [230, 52], [520, 70], [560, 60], [600, 72]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 34, 18, 0, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = lg(0, 90, 0, 170, '#7cc95a', '#4f9e3c'); c.beginPath(); c.moveTo(0, 120); c.bezierCurveTo(240, 80, 420, 110, 620, 96); c.bezierCurveTo(780, 86, 880, 110, 960, 100); c.lineTo(960, 170); c.lineTo(0, 170); c.closePath(); c.fill();
  c.fillStyle = lg(0, 160, 0, 576, '#6ec6e8', '#2f86b8'); c.fillRect(0, 160, 960, 416);
  c.fillStyle = '#4f9e3c'; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(30 + i * 60, 160, 34, 0, Math.PI); c.fill(); }
  // reeds at both sides
  [[40, 250], [70, 280], [100, 240], [870, 260], [900, 290], [930, 250]].forEach(([x, y]) => {
    c.strokeStyle = '#3d7d2e'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 130); c.stroke();
    c.fillStyle = '#7a4a22'; c.beginPath(); c.roundRect(x - 7, y - 150, 14, 44, 7); c.fill();
    c.fillStyle = '#4f9e3c'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 26, y - 50, x + 34, y - 96); c.quadraticCurveTo(x + 14, y - 50, x, y); c.fill();
  });
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3;
  [[220, 230], [640, 250], [420, 540], [800, 470], [130, 500], [520, 200]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 26, y); c.quadraticCurveTo(x, y - 8, x + 26, y); c.stroke(); });
  (o.pads || []).forEach(([x, y]) => {
    c.fillStyle = '#2f8a3e'; c.beginPath(); c.ellipse(x, y, 21, 9, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#58b85c'; c.beginPath(); c.ellipse(x, y - 2, 17, 6, 0, 0, Math.PI * 2); c.fill();
  });
}
// Costumes are drawn round (0, 0), the costume's centre, facing right. Drawings show at three quarters of their size.
function frog(c) { // Squelch, from the side
  c.fillStyle = '#3f9a3a'; c.beginPath(); c.ellipse(-30, 22, 26, 13, 0, 0, Math.PI * 2); c.fill(); // back leg
  c.fillStyle = '#58b848'; c.beginPath(); c.ellipse(0, 4, 46, 30, 0, 0, Math.PI * 2); c.fill(); // body
  c.fillStyle = '#c9ecaa'; c.beginPath(); c.ellipse(10, 16, 28, 14, 0, 0, Math.PI * 2); c.fill(); // tummy
  c.fillStyle = '#58b848'; c.beginPath(); c.arc(22, -26, 15, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(-4, -28, 13, 0, Math.PI * 2); c.fill(); // eye bumps
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(24, -28, 10, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(-2, -30, 8, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#1f2a1c'; c.beginPath(); c.arc(27, -28, 5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(0, -30, 4, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#1f5a22'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 2); c.quadraticCurveTo(32, 14, 44, 0); c.stroke(); // smile
  c.fillStyle = '#3f9a3a'; c.beginPath(); c.ellipse(26, 30, 16, 7, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(-40, 32, 18, 7, 0, 0, Math.PI * 2); c.fill(); // feet
}
function duck(c) { // Paddle, swimming
  c.fillStyle = '#f6c644'; c.beginPath(); c.ellipse(-6, 10, 50, 28, 0, 0, Math.PI * 2); c.fill(); // body
  c.beginPath(); c.moveTo(-50, 0); c.lineTo(-70, -22); c.lineTo(-36, -10); c.closePath(); c.fill(); // tail
  c.fillStyle = '#e0a92c'; c.beginPath(); c.ellipse(-12, 10, 28, 15, 0, 0, Math.PI * 2); c.fill(); // wing
  c.fillStyle = '#f6c644'; c.beginPath(); c.arc(34, -26, 22, 0, Math.PI * 2); c.fill(); // head
  c.fillStyle = '#f08a24'; c.beginPath(); c.moveTo(52, -30); c.lineTo(78, -22); c.lineTo(52, -14); c.closePath(); c.fill(); // beak
  c.fillStyle = '#1f2a1c'; c.beginPath(); c.arc(40, -32, 4.5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-64, 38); c.quadraticCurveTo(-6, 48, 52, 38); c.stroke(); // the water line
}
function fish(c) { // Bubbles
  c.fillStyle = '#f2763a'; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-66, -26); c.lineTo(-66, 26); c.closePath(); c.fill(); // tail
  c.beginPath(); c.moveTo(-10, -22); c.lineTo(8, -44); c.lineTo(22, -20); c.closePath(); c.fill(); // top fin
  c.fillStyle = '#ff9a4d'; c.beginPath(); c.ellipse(4, 0, 46, 26, 0, 0, Math.PI * 2); c.fill(); // body
  c.fillStyle = '#ffd9a8'; c.beginPath(); c.ellipse(6, 10, 30, 10, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f2763a'; c.beginPath(); c.ellipse(-2, 4, 12, 7, 0.5, 0, Math.PI * 2); c.fill(); // side fin
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(30, -8, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#1f2a1c'; c.beginPath(); c.arc(32, -8, 4.5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3; [[62, -26, 6], [74, -44, 4]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); }); // bubbles
}
function dragonfly(c) { // Zizz, seen from above, flying to the right
  c.fillStyle = 'rgba(210,240,255,0.85)'; c.strokeStyle = '#5aa0c8'; c.lineWidth = 2;
  [[12, -30, 13, 30, 0.25], [12, 30, 13, 30, -0.25], [-12, -26, 11, 26, -0.3], [-12, 26, 11, 26, 0.3]].forEach(([x, y, rx, ry, r]) => { c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, Math.PI * 2); c.fill(); c.stroke(); });
  c.fillStyle = '#1fa6a0'; c.beginPath(); c.roundRect(-64, -6, 64, 12, 6); c.fill(); // tail
  c.fillStyle = '#12807c'; [-50, -36, -22].forEach(x => { c.fillRect(x, -6, 4, 12); });
  c.fillStyle = '#28c4bc'; c.beginPath(); c.ellipse(12, 0, 20, 11, 0, 0, Math.PI * 2); c.fill(); // body
  c.fillStyle = '#1fa6a0'; c.beginPath(); c.arc(38, 0, 12, 0, Math.PI * 2); c.fill(); // head
  c.fillStyle = '#1f2a1c'; c.beginPath(); c.arc(44, -7, 4.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(44, 7, 4.5, 0, Math.PI * 2); c.fill();
}
function lily(c) { // a big lily pad with a pink flower at one side: where a character is trying to get to (it sits on the pad)
  c.fillStyle = '#2f8a3e'; c.beginPath(); c.ellipse(0, 36, 66, 17, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#58b85c'; c.beginPath(); c.ellipse(0, 33, 58, 12, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f48fb8'; [-0.9, -0.45, 0.45, 0.9].forEach(a => { c.beginPath(); c.ellipse(58 + Math.sin(a) * 14, 22 - Math.cos(a) * 10, 7, 17, a, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#ffc3da'; c.beginPath(); c.ellipse(58, 12, 8, 18, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(58, 25, 6, 0, Math.PI * 2); c.fill();
}
function fly(c) { // a buzzing fly for Squelch to catch
  c.fillStyle = 'rgba(225,240,255,0.9)'; c.beginPath(); c.ellipse(-10, -16, 10, 18, -0.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(10, -16, 10, 18, 0.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2b2b36'; c.beginPath(); c.ellipse(0, 4, 17, 13, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e03131'; c.beginPath(); c.arc(-7, 0, 4, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(7, 0, 4, 0, Math.PI * 2); c.fill();
}
function log(c) { // a floating log
  c.fillStyle = '#8a5a2e'; c.beginPath(); c.roundRect(-58, -6, 116, 34, 16); c.fill();
  c.fillStyle = '#c99a62'; c.beginPath(); c.ellipse(46, 11, 11, 16, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8a5a2e'; c.lineWidth = 3; c.beginPath(); c.ellipse(46, 11, 5, 8, 0, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#6b4120'; c.lineWidth = 3; c.lineCap = 'round'; [[-40, 4, -10], [-24, 16, 12]].forEach(([x, y, x2]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y); c.stroke(); });
}
function boot(c) { // an old boot that does not belong in the pond
  c.fillStyle = '#7a4a22'; c.beginPath(); c.moveTo(-34, -52); c.lineTo(6, -52); c.lineTo(6, 2); c.bezierCurveTo(30, 2, 56, 10, 56, 30); c.lineTo(56, 40); c.lineTo(-34, 40); c.closePath(); c.fill();
  c.fillStyle = '#4a2c12'; c.fillRect(-38, 38, 98, 12);
  c.fillStyle = '#a8703a'; c.fillRect(-34, -52, 40, 12);
  c.fillStyle = '#f2e3c4'; [[-4, -28], [-4, -12], [-4, 4]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill(); });
}
export const PAINTS = { pond: pond.toString(), frog: frog.toString(), duck: duck.toString(), fish: fish.toString(), dragonfly: dragonfly.toString(),
  lily: lily.toString(), fly: fly.toString(), log: log.toString(), boot: boot.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc1b-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks1');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => b.paint ? { name: b.name, vec: { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) } } : { name: b.name, color: b.color || '#6ec6e8' };
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } } : Object.assign({}, c);
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = d.x; s.y = d.y; s.xml = ''; s.ks1 = d.ks1 ? JSON.parse(JSON.stringify(d.ks1)) : [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#6ec6e8';
  stageState.vars = []; stageState.lists = [];
  stageSel = 0;
  stageState.pages = [{ sprites: stageState.sprites, backdropIdx: 0 }]; stageState.pageIdx = 0;
  const s = stageState.sprites[stageSel]; ks1Target = { si: s.ks1.length ? 0 : -1, rep: -1 };
  ks1RenderSprites(); ks1RenderScripts(); ks1RenderPages();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc1b spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── the cast, the grid and the picture blocks ─────────────────────────────
const one = (name, paint) => [{ name, paint }];
const SQUELCH = one('frog', 'frog'), PADDLE = one('duck', 'duck'), BUBBLES = one('fish', 'fish'), ZIZZ = one('dragonfly', 'dragonfly');
const LILY = one('lily', 'lily'), FLY = one('fly', 'fly'), LOG = one('log', 'log'), BOOT = one('boot', 'boot');
export const SX = 48, SY = 38; // one square
const POND = pads => [{ name: 'Pond', paint: 'pond', opt: { pads } }];
const row = (x0, n, y) => Array.from({ length: n }, (_, i) => [x0 + i * SX, y]);
const k = (t, n) => n === undefined ? { t } : { t, n };
const ksay = text => ({ t: 'say', text });
// where the pond friends wait on the far bank in lesson 5, before they are dragged into the pond
export const BANK_Y = 190;

// ───────────────────────────── starters ─────────────────────────────
export const SPECS = {
  // 1 · choose a command: Squelch has a start block; one forwards block (set to 4) reaches the lily, backwards 2 the log
  'tc1b-1-compare': { ks: 'ks1', backdrops: POND(row(240, 7, 454)), sprites: [
    { name: 'Squelch', costumes: SQUELCH, x: 336, y: 428, ks1: [[k('flag')]] },
    { name: 'Lily', costumes: LILY, x: 528, y: 428 },
    { name: 'Log', costumes: LOG, x: 240, y: 446 }] },
  // 2 · join blocks: Zizz has no program at all. Start, forwards 3, quarter turn left, forwards 2 lands on the lily
  'tc1b-2-join': { ks: 'ks1', backdrops: POND(row(240, 4, 400).concat([[384, 362]])), sprites: [
    { name: 'Zizz', costumes: ZIZZ, x: 240, y: 400 },
    { name: 'Lily', costumes: LILY, x: 384, y: 324 }] },
  // 3 · change a value: forwards 1 and hop 1 are too small. Forwards 5 reaches the big pad; hop 3 reaches the fly
  'tc1b-3-change': { ks: 'ks1', backdrops: POND(row(192, 6, 454)), sprites: [
    { name: 'Squelch', costumes: SQUELCH, x: 192, y: 428, ks1: [[k('flag'), k('fwd', 1), k('hop', 1)]] },
    { name: 'Fly', costumes: FLY, x: 432, y: 300, ks1: [[k('bump'), k('hide')]] }] },
  // 4 · every character has its own program: only Squelch has one. The boot does not belong and is deleted
  'tc1b-4-sprites': { ks: 'ks1', backdrops: POND([]), sprites: [
    { name: 'Squelch', costumes: SQUELCH, x: 192, y: 440, ks1: [[k('flag'), k('hop', 1), ksay('Ribbit!')]] },
    { name: 'Paddle', costumes: PADDLE, x: 192, y: 290 },
    { name: 'Bubbles', costumes: BUBBLES, x: 480, y: 500 },
    { name: 'Boot', costumes: BOOT, x: 720, y: 330 }] },
  // 5 · design: the four friends wait on the bank. Pupils choose who is in, drag them to their start and give each a start block
  'tc1b-5-design': { ks: 'ks1', backdrops: POND([]), sprites: [
    { name: 'Squelch', costumes: SQUELCH, x: 240, y: 118 },
    { name: 'Paddle', costumes: PADDLE, x: 400, y: 118 },
    { name: 'Bubbles', costumes: BUBBLES, x: 560, y: 118 },
    { name: 'Zizz', costumes: ZIZZ, x: 720, y: 118 }] },
  // 6 · build from the design: the friends are in the pond with no programs (for pupils with no saved design to open)
  'tc1b-6-build': { ks: 'ks1', backdrops: POND([]), sprites: [
    { name: 'Squelch', costumes: SQUELCH, x: 192, y: 440 },
    { name: 'Paddle', costumes: PADDLE, x: 192, y: 290 },
    { name: 'Bubbles', costumes: BUBBLES, x: 432, y: 510 },
    { name: 'Zizz', costumes: ZIZZ, x: 720, y: 230 }] }
};

// ───────────────────────────── answers ─────────────────────────────
export const ANSWERS = {
  'tc1b-1-compare': { sprites: { Squelch: [[k('flag'), k('fwd', 4)]] } },
  'tc1b-2-join': { sprites: { Zizz: [[k('flag'), k('fwd', 3), k('qL', 1), k('fwd', 2)]] } },
  'tc1b-3-change': { sprites: { Squelch: [[k('flag'), k('fwd', 5), k('hop', 3)]] } },
  'tc1b-4-sprites': { remove: ['Boot'], sprites: {
    Paddle: [[k('flag'), k('fwd', 4), ksay('Quack!')]],
    Bubbles: [[k('flag'), k('fwd', 2), k('hop', 1)]] } },
  // an example design: three friends chosen, each at its own start with a start block
  'tc1b-5-design': { remove: ['Bubbles'], place: { Squelch: [192, 440], Paddle: [624, 300], Zizz: [432, 230] },
    sprites: { Squelch: [[k('flag')]], Paddle: [[k('flag')]], Zizz: [[k('flag')]] } },
  // an example animation built from a design
  'tc1b-6-build': { sprites: {
    Squelch: [[k('flag'), k('fwd', 3), k('hop', 2), ksay('Ribbit!')]],
    Paddle: [[k('flag'), k('fwd', 5), ksay('Quack!')]],
    Bubbles: [[k('flag'), k('fwd', 3), k('hop', 1), k('fwd', 1)]],
    Zizz: [[k('flag'), k('qL', 2), k('fwd', 6), k('qR', 1), k('fwd', 2)]] } }
};

// ───────────────────────────── project lessons: the success criteria ─────────────────────────────
// scene = [{ name, x, y, ks1 }] for every character on the page. Each returns [{text, ok}].
export function criteria(id, scene) {
  scene = scene || [];
  const flat = sc => sc.flatMap(b => [b, ...flat(b.body || [])]);
  const flagged = s => (s.ks1 || []).filter(sc => sc[0] && sc[0].t === 'flag');
  if (id === 'tc1b-5-design') return [
    { text: 'Two, three or four characters are in my scene', ok: scene.length >= 2 && scene.length <= 4 },
    { text: 'Every character has been dragged to its starting place in the pond', ok: scene.length > 0 && scene.every(s => s.y > BANK_Y) },
    { text: 'No two characters start on top of each other', ok: scene.length > 1 && scene.every((a, i) => scene.every((b, j) => i === j || Math.hypot(a.x - b.x, a.y - b.y) >= 60)) },
    { text: 'Every character has a start block, ready for its program', ok: scene.length > 0 && scene.every(s => flagged(s).length >= 1) }];
  if (id === 'tc1b-6-build') {
    const coded = scene.filter(s => flagged(s).some(sc => sc.length >= 2)), progs = coded.map(s => JSON.stringify(s.ks1));
    return [
      { text: 'At least two characters have a program with a start block', ok: coded.length >= 2 },
      { text: 'Each program joins two or more blocks after the start block', ok: coded.length >= 2 && coded.every(s => flagged(s).some(sc => sc.length >= 3)) },
      { text: 'A number on a block has been changed', ok: scene.some(s => (s.ks1 || []).some(sc => flat(sc).some(b => b.t !== 'wait' && typeof b.n === 'number' && b.n > 1))) },
      { text: 'Each character has its own, different program', ok: coded.length >= 2 && new Set(progs).size === progs.length }];
  }
  return [];
}
