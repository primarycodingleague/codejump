// Moving a robot — the Key Stage 1 unit that follows Teach Computing Year 1, Programming A (lessons/units/tc1a.js). One place
// for every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage drawings by the app's own vecRecord), the
// intended answer (ANSWERS) and the project's success criteria, so the starters (lessons/builds/tc1a-*.mjs →
// make-starters.mjs) and the tests (tests/unit-tc1a.test.mjs) can never drift apart. This folder is not a lesson:
// make-starters.mjs only reads the *.mjs files directly in builds/.
//
// The Teach Computing unit uses a floor robot with buttons. Here the robot is Digby, a little rover seen from above, in the
// KS1 picture-block editor. He is programmed with the four floor-robot blocks (fwd, back, qR, qL) and drives over floor mats
// painted as backdrops. One mat square is one step: 48 px across and 38 px up and down (KS1_STEP × KS1_GY in the app).
//
// A spec: { backdrops: [{name, paint, opt}], sprites: [{name, costumes, at: [col, row], dir?, ks1?}], pages? (how many pages,
//   each with its own copy of the sprites) }. A square (col, row) has its middle at stage pixel (24 + 48·col, 19 + 38·row).
// An answer: { sprites: { <sprite name>: ks1 scripts } } or, for the two-page project, { pages: [{ <name>: scripts }, …] }.

export const cell = (i, j) => [24 + 48 * i, 19 + 38 * j];

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// A floor mat on the grass. o: area [c0, r0, c1, r1] (squares, inclusive) · start [c, r] · stops [[c, r, colour]] ·
// water [[c, r]] · things [[kind, x, y, colour, scale]] (pictures, by their middle in stage pixels; scale 1.5 unless given).
function mat(c, o) {
  const X = i => 48 * i, Y = j => 38 * j, a = o.area, mx = X(a[0]), my = Y(a[1]), mw = X(a[2] + 1) - mx, mh = Y(a[3] + 1) - my, TAU = Math.PI * 2;
  const dot = (x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); };
  const box = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const tri = (x0, y0, x1, y1, x2, y2, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x2, y2); c.closePath(); c.fill(); };
  c.fillStyle = '#9ad67f'; c.fillRect(0, 0, 960, 576);
  for (let i = 0; i < 26; i++) dot((i * 197 + 60) % 960, (i * 131 + 40) % 576, 16, 6, '#86c96b');
  box(mx - 12, my - 12, mw + 24, mh + 24, 14, '#8a6238');
  c.fillStyle = '#fbf3dc'; c.fillRect(mx, my, mw, mh);
  (o.water || []).forEach(w => { c.fillStyle = '#bfe6f7'; c.fillRect(X(w[0]), Y(w[1]), 48, 38); });
  (o.stops || []).forEach(s => { c.fillStyle = s[2]; c.fillRect(X(s[0]), Y(s[1]), 48, 38); dot(X(s[0]) + 24, Y(s[1]) + 19, 7, 7, 'rgba(255,255,255,0.75)'); });
  if (o.start) { const x = X(o.start[0]), y = Y(o.start[1]); c.fillStyle = '#d9d2c0'; c.fillRect(x, y, 48, 38); c.fillStyle = '#fbf3dc'; c.fillRect(x + 5, y + 5, 38, 28); }
  c.strokeStyle = '#c9ad78'; c.lineWidth = 2; c.beginPath();
  for (let i = a[0]; i <= a[2] + 1; i++) { c.moveTo(X(i), my); c.lineTo(X(i), my + mh); }
  for (let j = a[1]; j <= a[3] + 1; j++) { c.moveTo(mx, Y(j)); c.lineTo(mx + mw, Y(j)); }
  c.stroke();
  const draw = {
    house(x, y, col) { box(x - 40, y - 14, 80, 54, 4, col || '#e8503a'); tri(x - 50, y - 12, x, y - 52, x + 50, y - 12, '#7a3b2e'); box(x - 10, y + 10, 20, 30, 3, '#5a3418'); box(x + 16, y - 2, 16, 16, 2, '#d7f0ff'); box(x - 32, y - 2, 16, 16, 2, '#d7f0ff'); },
    tree(x, y) { box(x - 8, y + 4, 16, 40, 3, '#8a5a2b'); dot(x - 20, y - 4, 24, 22, '#2f9e44'); dot(x + 20, y - 4, 24, 22, '#2f9e44'); dot(x, y - 26, 28, 26, '#37b24d'); dot(x - 12, y - 8, 5, 5, '#e03131'); dot(x + 14, y - 18, 5, 5, '#e03131'); dot(x + 4, y + 2, 5, 5, '#e03131'); },
    pond(x, y) { dot(x, y, 62, 44, '#4dabf7'); dot(x - 6, y - 4, 46, 30, '#74c0fc'); dot(x - 24, y + 10, 10, 7, '#2f9e44'); dot(x + 22, y - 12, 9, 6, '#2f9e44'); dot(x + 22, y - 14, 3, 3, '#f783ac'); },
    shed(x, y) { box(x - 36, y - 16, 72, 54, 3, '#c98a4b'); tri(x - 44, y - 14, x, y - 44, x + 44, y - 14, '#6b4423'); box(x - 12, y + 4, 24, 34, 2, '#7a5230'); dot(x + 6, y + 22, 2.5, 2.5, '#f2c14e'); },
    shop(x, y) { box(x - 42, y - 20, 84, 60, 4, '#f3d9fa'); box(x - 46, y - 34, 92, 18, 4, '#9c36b5'); for (let k = 0; k < 4; k++) box(x - 46 + k * 26, y - 34, 13, 18, 0, '#ffffff'); box(x - 32, y - 6, 28, 22, 2, '#d7f0ff'); box(x + 8, y - 6, 22, 46, 2, '#7048a8'); },
    rug(x, y) { box(x - 40, y - 28, 80, 56, 6, '#e03131'); c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) for (let m = 0; m < 3; m++) if ((k + m) % 2 === 0) c.fillRect(x - 36 + k * 18, y - 24 + m * 16, 18, 16); box(x - 14, y - 12, 28, 22, 5, '#c98a4b'); dot(x - 4, y - 12, 6, 6, '#ffd43b'); dot(x + 7, y - 12, 6, 6, '#e8590c'); },
    flowers(x, y) { [[-18, 4, '#f783ac'], [0, -8, '#ffd43b'], [18, 6, '#e599f7'], [-6, 14, '#ff8787'], [10, -2, '#ffffff']].forEach(f => { dot(x + f[0], y + f[1], 8, 8, f[2]); dot(x + f[0], y + f[1], 3, 3, '#f08c00'); }); }
  };
  (o.things || []).forEach(t => { c.save(); c.translate(t[1], t[2]); c.scale(t[4] || 1.5, t[4] || 1.5); draw[t[0]](0, 0, t[3]); c.restore(); });
}
// Digby the rover, seen from above and facing right (the way a Stage costume faces). Drawn round (0, 0), the costume's
// centre; a drawing is shown at three quarters of its size in the picture-block editor.
function rover(c) {
  const TAU = Math.PI * 2, box = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const dot = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  [[-28, -30], [6, -30], [-28, 18], [6, 18]].forEach(w => box(w[0], w[1], 22, 12, 4, '#2f3542'));
  box(-32, -22, 64, 44, 12, '#0b7285');
  box(-29, -19, 58, 38, 10, '#15aabf');
  box(-22, -12, 22, 24, 6, '#99e9f2');
  c.fillStyle = '#ff922b'; c.beginPath(); c.moveTo(6, -13); c.lineTo(27, 0); c.lineTo(6, 13); c.closePath(); c.fill();
  dot(26, -15, 6, '#ffffff'); dot(26, 15, 6, '#ffffff'); dot(28, -15, 2.5, '#212529'); dot(28, 15, 2.5, '#212529');
  dot(-11, 0, 4, '#e03131');
}
export const PAINTS = { mat: mat.toString(), rover: rover.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc1a-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks1');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => ({ name: b.name, vec: { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) } });
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } } : Object.assign({}, c);
  const cast = () => spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = d.dir == null ? 0 : d.dir; s.visible = true;
    s.x = 24 + 48 * d.at[0]; s.y = 19 + 38 * d.at[1];
    s.xml = ''; s.ks1 = d.ks1 ? JSON.parse(JSON.stringify(d.ks1)) : [];
    return s;
  });
  stageState.sprites.length = 0; cast().forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#9ad67f';
  stageState.vars = []; stageState.lists = [];
  stageSel = 0;
  stageState.pages = [{ sprites: stageState.sprites, backdropIdx: 0 }]; stageState.pageIdx = 0;
  for (let p = 1; p < (spec.pages || 1); p++) stageState.pages.push({ sprites: cast(), backdropIdx: 0 });
  const s = stageState.sprites[0]; ks1Target = { si: s.ks1.length ? 0 : -1, rep: -1 };
  ks1RenderSprites(); ks1RenderScripts(); ks1RenderPages();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc1a spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── starters ─────────────────────────────
const k = (t, n) => n === undefined ? { t } : { t, n };
const flag = () => k('flag'), fwd = n => k('fwd', n), back = n => k('back', n), qR = (n = 1) => k('qR', n), qL = (n = 1) => k('qL', n);
const DIGBY = [{ name: 'rover', paint: 'rover' }];
const px = (i, j) => cell(i, j);
const YELLOW = '#ffd43b', BLUE = '#74c0fc', RED = '#ff8787', GREEN = '#8ce99a', ORANGE = '#ffc078', PURPLE = '#d0bfff';

// where things are on each mat (squares): the start and every place Digby can be sent to
export const PLACES = {
  'tc1a-1-meet': { start: [9, 7], yellow: [9, 6], blue: [9, 8] },
  'tc1a-2-directions': { start: [7, 10], corner: [7, 8], rug: [10, 8] },
  'tc1a-3-line': { start: [9, 9], tree: [9, 5], shed: [9, 11] },
  'tc1a-4-turns': { start: [9, 10], pond: [12, 8], shed: [7, 8], house: [12, 5] },
  'tc1a-5-plan': { start: [7, 10], shop: [7, 5], tree: [10, 8], house: [12, 4], pond: [12, 10] },
  'tc1a-6-routes': { start: [7, 10], rug: [11, 6], water: [[8, 7], [9, 7], [10, 7], [8, 8], [9, 8], [10, 8], [8, 9], [9, 9], [10, 9]] }
};
const PL = PLACES;
const digby = (id, ks1) => ({ name: 'Digby', costumes: DIGBY, at: PL[id].start, dir: 0, ks1 });
const MAT = (name, opt) => ({ name, paint: 'mat', opt });

export const SPECS = {
  // 1 · one command at a time: a yellow square in front, a blue square behind, a house on the right, a tree on the left
  'tc1a-1-meet': { backdrops: [MAT('Garden mat', { area: [7, 4, 11, 10], start: PL['tc1a-1-meet'].start,
    stops: [[9, 6, YELLOW], [9, 8, BLUE]], things: [['house', 700, 285], ['tree', 230, 275]] })],
    sprites: [digby('tc1a-1-meet', [[flag()]])] },
  // 2 · Digby follows directions too: forwards 2, turn right … and one more direction takes him to the picnic rug
  'tc1a-2-directions': { backdrops: [MAT('Picnic mat', { area: [6, 4, 13, 11], start: PL['tc1a-2-directions'].start,
    stops: [[10, 8, RED]], things: [['rug', 576, 323, 0, 1], ['flowers', 150, 200], ['tree', 810, 230]] })],
    sprites: [digby('tc1a-2-directions', [[flag(), fwd(2), qR()]])] },
  // 3 · a straight path: the apple tree is 4 squares in front, the shed is 2 squares behind
  'tc1a-3-line': { backdrops: [MAT('Garden path', { area: [8, 1, 10, 13], start: PL['tc1a-3-line'].start,
    stops: [[9, 5, GREEN], [9, 11, ORANGE]], things: [['tree', 640, 195], ['shed', 640, 425], ['flowers', 240, 150], ['flowers', 200, 420]] })],
    sprites: [digby('tc1a-3-line', [[flag(), fwd(2)]])] },
  // 4 · turns as well: the pond is forwards 2, turn right, forwards 3; the shed is forwards 2, turn left, forwards 2
  'tc1a-4-turns': { backdrops: [MAT('Farm mat', { area: [7, 3, 12, 11], start: PL['tc1a-4-turns'].start,
    stops: [[12, 8, BLUE], [7, 8, ORANGE], [12, 5, RED]], things: [['pond', 750, 330, 0, 1.3], ['shed', 220, 315], ['house', 750, 165], ['flowers', 170, 120]] })],
    sprites: [digby('tc1a-4-turns', [[flag(), fwd(2)]])] },
  // 5 · choose a place, plan the route, program it
  'tc1a-5-plan': { backdrops: [MAT('Town mat', { area: [7, 3, 12, 11], start: PL['tc1a-5-plan'].start,
    stops: [[7, 5, PURPLE], [10, 8, GREEN], [12, 4, RED], [12, 10, BLUE]], things: [['shop', 210, 205], ['tree', 552, 298, 0, 0.85], ['house', 750, 130], ['pond', 760, 410, 0, 1.3]] })],
    sprites: [digby('tc1a-5-plan', [[flag()]])] },
  // 6 · the project: two pages, the same mat on both, a pond in the middle and the picnic rug in the far corner
  'tc1a-6-routes': { pages: 2, backdrops: [MAT('Pond mat', { area: [6, 4, 13, 11], start: PL['tc1a-6-routes'].start,
    water: PL['tc1a-6-routes'].water, stops: [[11, 6, RED]], things: [['pond', 456, 323, 0, 1], ['rug', 648, 247, 0, 1], ['tree', 150, 300], ['flowers', 820, 430]] })],
    sprites: [digby('tc1a-6-routes', [[flag()]])] }
};

// ───────────────────────────── the intended answers ─────────────────────────────
// Lesson 1: what each single command does, in squares (dc, dr) and quarter turns to the right
export const COMMANDS = { fwd: { dc: 0, dr: -1, turn: 0 }, back: { dc: 0, dr: 1, turn: 0 }, qR: { dc: 0, dr: 0, turn: 1 }, qL: { dc: 0, dr: 0, turn: -1 } };
// Lesson 4: the program pupils predict before they build it (it stops at the shed), and the stretch route to the house
export const PREDICT = { 'tc1a-4-turns': { shed: [[flag(), fwd(2), qL(), fwd(2)]], house: [[flag(), fwd(5), qR(), fwd(3)]] } };
// Lesson 5: a route to every place on the town mat (pupils choose one)
export const ROUTES = { 'tc1a-5-plan': { shop: [[flag(), fwd(5)]], tree: [[flag(), fwd(2), qR(), fwd(3)]], house: [[flag(), fwd(6), qR(), fwd(5)]], pond: [[flag(), qR(), fwd(5)]] } };
export const ANSWERS = {
  'tc1a-1-meet': { sprites: { Digby: [[flag(), fwd(1)]] } },
  'tc1a-2-directions': { sprites: { Digby: [[flag(), fwd(2), qR(), fwd(3)]] } },
  'tc1a-3-line': { sprites: { Digby: [[flag(), fwd(4), back(6)]] } },
  'tc1a-4-turns': { sprites: { Digby: [[flag(), fwd(2), qR(), fwd(3)]] } },
  'tc1a-5-plan': { sprites: { Digby: ROUTES['tc1a-5-plan'].house } },
  'tc1a-6-routes': { pages: [{ Digby: [[flag(), fwd(4), qR(), fwd(4)]] }, { Digby: [[flag(), qR(), fwd(4), qL(), fwd(4)]] }] }
};

// ───────────────────────────── reading a program without running it ─────────────────────────────
// Follows a character's green flag program over the squares: { cells: every square it is on, in order, end, turns (quarter
// turns to the right from facing up, 0–3), moves (how many move or turn blocks ran) }. The tests check it against the real engine.
export function trace(scripts, start) {
  const sc = (scripts || []).find(s => s && s[0] && s[0].t === 'flag') || [];
  let c = start[0], r = start[1], d = 0, moves = 0; const cells = [[c, r]], D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const go = (dc, dr, n) => { for (let i = 0; i < n; i++) { c += dc; r += dr; cells.push([c, r]); } };
  const run = (blocks, depth) => blocks.forEach(b => {
    const n = Math.max(1, b.n || 1);
    if (b.t === 'repeat') { if (depth < 4) for (let i = 0; i < n; i++) run(b.body || [], depth + 1); return; }
    if (['fwd', 'back', 'qR', 'qL', 'right', 'left', 'up', 'down'].includes(b.t)) moves++;
    if (b.t === 'fwd') go(D[d][0], D[d][1], n); else if (b.t === 'back') go(-D[d][0], -D[d][1], n);
    else if (b.t === 'qR') d = (d + n) % 4; else if (b.t === 'qL') d = (d + 4 - n % 4) % 4;
    else if (b.t === 'right') go(1, 0, n); else if (b.t === 'left') go(-1, 0, n); else if (b.t === 'up') go(0, -1, n); else if (b.t === 'down') go(0, 1, n);
    else if (b.t === 'home') { c = start[0]; r = start[1]; d = 0; cells.push([c, r]); }
  });
  run(sc.slice(1), 0);
  return { cells, end: [c, r], turns: d, moves };
}

// ───────────────────────────── the project: success criteria, checked from the two programs ─────────────────────────────
// pages: [{ Digby: scripts }, { Digby: scripts }] — Digby's program on page 1 and on page 2. Returns [{text, ok}].
export function criteria(id, pages) {
  if (id !== 'tc1a-6-routes') return [];
  const P = PLACES[id], key = p => p.join(), wet = new Set(P.water.map(key));
  const t = [0, 1].map(i => trace(((pages || [])[i] || {}).Digby, P.start));
  const there = x => key(x.end) === key(P.rug) && x.moves > 0, dry = x => x.moves > 0 && !x.cells.some(q => wet.has(key(q)));
  return [
    { text: 'The program on page 1 takes Digby to the picnic rug', ok: there(t[0]) },
    { text: 'The program on page 2 takes Digby to the picnic rug', ok: there(t[1]) },
    { text: 'The two programs go different ways', ok: there(t[0]) && there(t[1]) && t[0].cells.map(key).join(' ') !== t[1].cells.map(key).join(' ') },
    { text: 'Digby stays dry: neither route goes through the pond', ok: dry(t[0]) && dry(t[1]) }];
}
