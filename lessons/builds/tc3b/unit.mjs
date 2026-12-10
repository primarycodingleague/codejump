// Events and actions in programs — the Stage Lab unit that follows the Teach Computing Curriculum unit of the same name
// (Year 3, Programming B), lesson by lesson (lessons/units/tc3b.js). One place for every lesson's starter (SPECS), its
// pictures (PAINTS, drawn into editable Stage drawings by the app's own vecRecord) and the intended answer (ANSWERS), so the
// starters (lessons/builds/tc3b-*.mjs → make-starters.mjs) and the test (tests/unit-tc3b.test.mjs) can never drift apart.
// This folder is not a lesson: make-starters.mjs only reads the *.mjs files directly in builds/.
//
// Our own setting: a garden. Skitter the beetle is steered through hedge mazes with the arrow keys; Doodle the crayon
// draws with the pen; Shelby the snail is the second player in lesson 1; the Sponge wipes the drawing; a Strawberry waits
// at the end of each maze.
// A spec: { backdrops: [{name, paint, opt}], sprites: [{name, costumes, x, y, size?, xml?}], sel? } — positions are Stage
// block coordinates (0,0 in the middle, y up, like "go to x … y …").
// An answer: { sprites: { <sprite name>: xml } } — only the sprites the pupils change.

// ───────────────────────────── the mazes ─────────────────────────────
// 12 × 7 squares of 80 px (# = hedge, anything else = path), with an 8 px strip of hedge above and below.
// The middle of square (column c, row r) is at x = −440 + 80c, y = 240 − 80r.
export const HEDGE = '#2f9e44', SAND = '#f4e3b1';
export const MAZES = {
  one: [
    '############',
    '#S...#.....#',
    '####.#.###.#',
    '#....#.#...#',
    '#.####.#.###',
    '#......#..G#',
    '############'],
  two: [
    '############',
    '#S#...#....#',
    '#.#.#.#.##.#',
    '#.#.#.#.#..#',
    '#.#.#.#.#.##',
    '#...#...#.G#',
    '############'],
  path: [
    '############',
    '#S.......#.#',
    '########.#.#',
    '#........#.#',
    '#.########.#',
    '#.........G#',
    '############']
};
export const cell = (c, r) => [-440 + 80 * c, 240 - 80 * r];
// the way through a maze, as [key, squares] moves from S to G
export const ROUTES = {
  one: [['right', 3], ['down', 2], ['left', 3], ['down', 2], ['right', 5], ['up', 4], ['right', 4], ['down', 2], ['left', 2], ['down', 2], ['right', 2]],
  two: [['down', 4], ['right', 2], ['up', 4], ['right', 2], ['down', 4], ['right', 2], ['up', 4], ['right', 3], ['down', 2], ['left', 1], ['down', 2], ['right', 1]],
  path: [['right', 7], ['down', 2], ['left', 7], ['down', 2], ['right', 9]]
};

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// A hedge maze seen from above. o: { rows, flowers? } — flat colours, so "touching colour" can tell hedge from path.
function maze(c, o) {
  const rows = o.rows;
  c.fillStyle = '#2f9e44'; c.fillRect(0, 0, 960, 576);
  c.fillStyle = '#f4e3b1';
  rows.forEach((row, r) => { // one rectangle for each run of path squares
    let a = -1;
    for (let i = 0; i <= row.length; i++) {
      const path = i < row.length && row[i] !== '#';
      if (path && a < 0) a = i;
      if (!path && a >= 0) { c.fillRect(a * 80, 8 + r * 80, (i - a) * 80, 80); a = -1; }
    }
  });
  rows.forEach((row, r) => { for (let i = 0; i < row.length; i++) {
    const x = i * 80, y = 8 + r * 80;
    if (row[i] === '#') { // leaves, close enough to the hedge colour to count as hedge
      c.fillStyle = '#2a9440';
      [[20, 22], [56, 30], [34, 58]].forEach(([dx, dy], k) => { c.beginPath(); c.ellipse(x + dx, y + dy + ((i + r + k) % 2) * 6, 11, 7, 0.6, 0, Math.PI * 2); c.fill(); });
    } else if (row[i] === 'S') { // the start: a paving stone
      c.fillStyle = '#e3cf97'; c.beginPath(); c.roundRect(x + 10, y + 10, 60, 60, 12); c.fill();
    }
  } });
  (o.flowers || []).forEach(([i, r, col]) => { // a flower in the middle of a square
    const x = i * 80 + 40, y = 8 + r * 80 + 40;
    c.fillStyle = col;
    for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x + 15 * Math.cos(k * Math.PI / 3), y + 15 * Math.sin(k * Math.PI / 3), 10, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
  });
}
// The lawn: grass, a flower bed along the top, a pond and stepping stones.
function lawn(c) {
  c.fillStyle = '#9bd66f'; c.fillRect(0, 0, 960, 576);
  c.fillStyle = '#8ccb61'; for (let i = 0; i < 6; i++) c.fillRect(i * 160, 96, 80, 480);
  c.fillStyle = '#8a5a35'; c.fillRect(0, 0, 960, 96);
  c.fillStyle = '#6f4526'; c.fillRect(0, 88, 960, 10);
  ['#ff6b6b', '#ffd43b', '#da77f2', '#ff922b', '#74c0fc', '#ff6b6b', '#ffd43b', '#da77f2'].forEach((col, k) => {
    const x = 70 + k * 118, y = 46;
    c.fillStyle = '#2f9e44'; c.beginPath(); c.ellipse(x - 16, y + 22, 14, 7, -0.4, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 16, y + 22, 14, 7, 0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; for (let p = 0; p < 5; p++) { c.beginPath(); c.arc(x + 14 * Math.cos(p * 1.2566 - 1.57), y + 14 * Math.sin(p * 1.2566 - 1.57), 10, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#fff3bf'; c.beginPath(); c.arc(x, y, 8, 0, Math.PI * 2); c.fill();
  });
  c.fillStyle = '#74c0fc'; c.beginPath(); c.ellipse(790, 450, 120, 70, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#a5d8ff'; c.beginPath(); c.ellipse(760, 432, 50, 20, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#d9d2c5'; [[110, 500], [200, 440], [300, 480], [400, 430]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 34, 20, 0, 0, Math.PI * 2); c.fill(); });
}
// The patio: pale paving to draw on, with grass at the edges and the crayon pot in the bottom left corner.
function patio(c) {
  c.fillStyle = '#f6f1e7'; c.fillRect(0, 0, 960, 576);
  c.strokeStyle = '#e6dfd0'; c.lineWidth = 3;
  for (let x = 160; x < 960; x += 160) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 576); c.stroke(); }
  for (let y = 144; y < 576; y += 144) { c.beginPath(); c.moveTo(0, y); c.lineTo(960, y); c.stroke(); }
  c.fillStyle = '#9bd66f'; c.fillRect(0, 0, 960, 14); c.fillRect(0, 562, 960, 14);
  c.fillStyle = '#c9683c'; c.beginPath(); c.moveTo(34, 478); c.lineTo(126, 478); c.lineTo(114, 556); c.lineTo(46, 556); c.closePath(); c.fill();
  c.fillStyle = '#e07b4a'; c.beginPath(); c.roundRect(26, 464, 108, 22, 6); c.fill();
}
// Costumes are drawn round (0, 0), the costume's centre, in stage pixels.
function beetle(c) { // Skitter, seen from above, head at the top
  c.strokeStyle = '#2b2a33'; c.lineWidth = 5; c.lineCap = 'round';
  [[-1, -18, -46, -30], [-1, 2, -48, 4], [-1, 22, -44, 38], [1, -18, 46, -30], [1, 2, 48, 4], [1, 22, 44, 38]].forEach(([s, y0, x1, y1]) => { c.beginPath(); c.moveTo(s * 28, y0); c.lineTo(x1, y1); c.stroke(); });
  c.lineWidth = 4; [[-10, -46, -22, -34], [10, -46, 22, -34]].forEach(([x0, y0, x1, y1]) => { c.beginPath(); c.moveTo(x0, y0 + 10); c.lineTo(x1 - (x1 < 0 ? 4 : -4), y0 - 2); c.stroke(); });
  c.fillStyle = '#2b2a33'; c.beginPath(); c.ellipse(0, -28, 20, 16, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#5f3dc4'; c.beginPath(); c.ellipse(0, 6, 34, 38, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#3b2a8c'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 44); c.stroke();
  c.fillStyle = '#9775fa'; [[-16, -8, 8], [16, -8, 8], [-15, 20, 6], [15, 20, 6]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#ffffff'; [[-8, -32], [8, -32]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#2b2a33'; [[-8, -33], [8, -33]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2); c.fill(); });
}
function crayon(c) { // Doodle: the tip is at (0, 0), so the line comes out of the tip
  c.rotate(-Math.PI / 4);
  c.fillStyle = '#e8590c'; c.beginPath(); c.moveTo(0, 0); c.lineTo(22, -11); c.lineTo(22, 11); c.closePath(); c.fill();
  c.fillStyle = '#ff922b'; c.beginPath(); c.roundRect(22, -13, 84, 26, 5); c.fill();
  c.fillStyle = '#ffe8cc'; c.fillRect(40, -13, 46, 26);
  c.fillStyle = '#e8590c'; c.fillRect(40, -13, 5, 26); c.fillRect(81, -13, 5, 26);
  c.fillStyle = '#2b2a33'; c.beginPath(); c.arc(56, -3, 2.6, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(70, -3, 2.6, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#2b2a33'; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.arc(63, 2, 6, 0.25, Math.PI - 0.25); c.stroke();
}
function snail(c) { // Shelby
  c.fillStyle = '#ffd8a8'; c.beginPath(); c.roundRect(-44, 14, 84, 20, 10); c.fill();
  c.beginPath(); c.ellipse(34, 4, 13, 20, 0.3, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#e8a05a'; c.lineWidth = 4; c.lineCap = 'round';
  [[30, -12, 26, -30], [40, -12, 46, -30]].forEach(([x0, y0, x1, y1]) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); });
  c.fillStyle = '#2b2a33'; c.beginPath(); c.arc(26, -31, 3.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(46, -31, 3.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(39, 2, 2.2, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e64980'; c.beginPath(); c.arc(-10, -4, 30, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f783ac'; c.beginPath(); c.arc(-10, -4, 20, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e64980'; c.beginPath(); c.arc(-10, -4, 10, 0, Math.PI * 2); c.fill();
}
function strawberry(c) {
  c.fillStyle = '#e03131'; c.beginPath(); c.moveTo(0, 36); c.bezierCurveTo(-44, 8, -36, -26, 0, -22); c.bezierCurveTo(36, -26, 44, 8, 0, 36); c.closePath(); c.fill();
  c.fillStyle = '#ffe066'; [[-14, -6], [12, -8], [0, 8], [-10, 16], [12, 12]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 2.5, 4, 0, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#40c057'; [[-0.9], [0], [0.9]].forEach(([a]) => { c.beginPath(); c.ellipse(16 * Math.sin(a), -24 - 4 * Math.cos(a), 7, 14, a, 0, Math.PI * 2); c.fill(); });
}
function sponge(c) {
  c.fillStyle = '#2f9e44'; c.beginPath(); c.roundRect(-40, -26, 80, 16, 6); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.roundRect(-40, -16, 80, 42, 8); c.fill();
  c.fillStyle = '#f2b61d'; [[-22, -2, 6], [2, 10, 5], [22, -4, 7], [-8, 14, 4], [24, 14, 4], [-26, 14, 4]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); });
}
export const PAINTS = { maze: maze.toString(), lawn: lawn.toString(), patio: patio.toString(), beetle: beetle.toString(), crayon: crayon.toString(),
  snail: snail.toString(), strawberry: strawberry.toString(), sponge: sponge.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc3b-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks2');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => ({ name: b.name, vec: { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) } });
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } } : Object.assign({}, c);
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = CW / 2 + d.x; s.y = CH / 2 - d.y; s.xml = d.xml || ''; s.ks1 = [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#9bd66f';
  stageState.vars = []; stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc3b spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── Blockly XML, written compactly ─────────────────────────────
// blk(type, fields, values, statements); xml([[hat, …blocks], …]) = one sprite's program (a script may also be loose blocks)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const blk = (t, f, v, s) => ({ t, f: f || {}, v: v || {}, s: s || {} });
function one(b, rest) {
  let s = `<block type="${b.t}">`;
  for (const [k, x] of Object.entries(b.f)) s += `<field name="${k}">${esc(x)}</field>`;
  for (const [k, x] of Object.entries(b.s)) s += `<statement name="${k}">${seq(x)}</statement>`;
  return s + (rest.length ? `<next>${seq(rest)}</next>` : '') + '</block>';
}
const seq = arr => arr.length ? one(arr[0], arr.slice(1)) : '';
// Scripts are laid out in columns so that a sprite with many short scripts fits on the screen. BREAK starts a new column;
// without any BREAK a new column starts once a column is full.
export const BREAK = 'break';
export function xml(scripts) {
  const auto = !scripts.includes(BREAK);
  let y = 20, col = 0;
  const tops = scripts.map(sc => {
    if (sc === BREAK || (auto && y > 360)) { y = 20; col++; }
    if (sc === BREAK) return '';
    const s = seq(sc).replace(/^<block type="([^"]+)">/, `<block type="$1" x="${20 + col * 270}" y="${y}">`);
    y += 41 * sc.length + (sc.length === 1 && !/^st_when_/.test(sc[0].t) ? 17 : 40); // loose blocks sit closer together, but clearly apart
    return s;
  });
  return `<xml xmlns="https://developers.google.com/blockly/xml">${tops.join('')}</xml>`;
}
const flag = () => blk('st_when_flag'), clicked = () => blk('st_when_clicked'), key = k => blk('st_when_key', { KEY: k });
const chX = n => blk('st_change_x', { N: n }), chY = n => blk('st_change_y', { N: n }), gotoXY = (x, y) => blk('st_goto_xy', { X: x, Y: y });
const wait = n => blk('st_wait', { N: n }), sayFor = (t, n) => blk('st_say_secs', { TXT: t, SECS: n }), setSize = n => blk('st_set_size', { N: n });
const penDown = () => blk('st_pen_down'), penUp = () => blk('st_pen_up'), erase = () => blk('st_pen_clear');
const penColor = c => blk('st_pen_setcolor', { COLOR: c }), penSize = n => blk('st_pen_setsize', { N: n }), penBy = n => blk('st_pen_changesize', { N: n });
// The four movement scripts. A held key runs its script again and again (60 times a second), so 10 steps is quick: fun for
// a race (lessons 1 and 2), too quick for neat drawing — the drawing lessons use steps of 5.
const MOVES = { right: n => chX(n), left: n => chX(-n), up: n => chY(n), down: n => chY(-n) };
const arrow = (k, n = 10) => [key(k), MOVES[k](n)];
const arrows = (n = 10) => ['right', 'left', 'up', 'down'].map(k => arrow(k, n));
export const DRAW_STEP = 5;

// ───────────────────────────── costumes, backdrops ─────────────────────────────
const SKITTER = [{ name: 'beetle', paint: 'beetle' }], DOODLE = [{ name: 'crayon', paint: 'crayon' }], SHELBY = [{ name: 'snail', paint: 'snail' }];
const BERRY = { name: 'Strawberry', costumes: [{ name: 'strawberry', paint: 'strawberry' }], size: 70 };
const SPONGE = { name: 'Sponge', costumes: [{ name: 'sponge', paint: 'sponge' }], x: 400, y: 215 };
const MAZE1 = { name: 'Hedge maze 1', paint: 'maze', opt: { rows: MAZES.one } }, MAZE2 = { name: 'Hedge maze 2', paint: 'maze', opt: { rows: MAZES.two } };
const PATH = { name: 'Garden path', paint: 'maze', opt: { rows: MAZES.path } };
// lesson 5: three flowers in the dead end on the right, for the "predict" job
const FLOWERS = { name: 'Garden path', paint: 'maze', opt: { rows: MAZES.path, flowers: [[10, 2, '#ff6b6b'], [10, 3, '#ffd43b'], [10, 4, '#4dabf7']] } };
const PATIO = { name: 'Patio', paint: 'patio' };
export const START = cell(1, 1), GOAL = cell(10, 5), POT = [-400, -200]; // start and end of every maze; where Doodle rests
const at = (p, o) => Object.assign({ x: p[0], y: p[1] }, o);

// ───────────────────────────── starters ─────────────────────────────
// Doodle's set-up from lesson 3: go to the middle FIRST, then pen down. (Run wipes old lines by itself, and Stop puts the
// sprites back; but the pen's size and colour carry over from one run to the next, so lesson 4 adds “set pen size”.)
const setup = (x, y, more = []) => [flag(), gotoXY(x, y), ...more, penDown()];
// lesson 5: Skitter's sequence to predict (it ends on the yellow flower, column 10, row 3)
const predict = () => [flag(), gotoXY(...cell(10, 1)), wait(1), chY(-80), wait(1), chY(-160), wait(1), chY(80), sayFor('Here!', 2)];
export const SPECS = {
  // 1 Moving a sprite: two keys work well, two are badly chosen (Z = up, M = down); Shelby has no code yet
  'tc3b-1-keys': { backdrops: [{ name: 'Lawn', paint: 'lawn' }], sprites: [
    at([-200, -40], { name: 'Skitter', costumes: SKITTER, size: 80, xml: xml([arrow('right'), arrow('left'), BREAK, [key('z'), chY(10)], [key('m'), chY(-10)]]) }),
    at([200, -40], { name: 'Shelby', costumes: SHELBY, size: 80 })] },
  // 2 Maze movement: the mazes, a beetle that is too big and has no code, and the strawberry at the end
  'tc3b-2-maze': { backdrops: [MAZE1, MAZE2], sprites: [
    at([0, 0], { name: 'Skitter', costumes: SKITTER }),
    at(GOAL, BERRY)] },
  // 3 Drawing lines: Doodle already moves with the arrow keys (last lesson's code in a new place) but draws nothing
  'tc3b-3-lines': { backdrops: [PATIO], sprites: [
    at(POT, { name: 'Doodle', costumes: DOODLE, xml: xml([arrow('right', 5), arrow('left', 5), BREAK, arrow('up', 5), arrow('down', 5)]) }),
    Object.assign({}, SPONGE)] },
  // 4 Adding features: Doodle draws; six loose Pen blocks wait for an event each
  'tc3b-4-features': { backdrops: [PATIO], sprites: [
    at(POT, { name: 'Doodle', costumes: DOODLE, xml: xml([setup(0, 0), ...arrows(5), BREAK,
      [penUp()], [penDown()], [penBy(1)], [penBy(-1)], [penColor('#1c7ed6')], [erase()]]) })] },
  // 5 Debugging movement: Skitter's sequence to predict, and Doodle's program with four bugs
  'tc3b-5-debug': { backdrops: [FLOWERS], sel: 1, sprites: [
    at(cell(10, 1), { name: 'Skitter', costumes: SKITTER, size: 50, xml: xml([predict()]) }),
    at(GOAL, { name: 'Doodle', costumes: DOODLE, size: 60, xml: xml([
      [flag(), penDown(), gotoXY(...START)],                 // bug 1: pen down before go to draws a line across the garden
      arrow('right', 5), [key('left'), chX(5)], BREAK,       // bug 2: left goes right
      [key('up')], [chY(5)],                                 // bug 3: the action has come away from its event
      arrow('down', 5),
      [key('u'), penDown()],                                 // bug 4: U should lift the pen
      [key('d'), penDown()]]) })] },
  // 6 Making a project: three mazes, the cast, no code
  'tc3b-6-project': { backdrops: [MAZE1, MAZE2, PATH], sprites: [
    at([-120, 0], { name: 'Skitter', costumes: SKITTER }),
    at([120, 0], { name: 'Doodle', costumes: DOODLE }),
    at(GOAL, BERRY)] }
};

// ───────────────────────────── the intended answers ─────────────────────────────
export const ANSWERS = {
  'tc3b-1-keys': { sprites: {
    Skitter: xml([arrow('right'), arrow('left'), BREAK, arrow('up'), arrow('down')]),
    Shelby: xml([[key('d'), chX(10)], [key('a'), chX(-10)], BREAK, [key('w'), chY(10)], [key('s'), chY(-10)]]) } },
  'tc3b-2-maze': { sprites: { Skitter: xml([[flag(), setSize(50), gotoXY(...START)], ...arrows()]) } },
  'tc3b-3-lines': { sprites: {
    Doodle: xml([setup(0, 0), ...arrows(5)]),
    Sponge: xml([[clicked(), erase()]]) } },
  'tc3b-4-features': { sprites: { Doodle: xml([setup(0, 0, [penSize(4)]), ...arrows(5),
    [key('u'), penUp()], [key('d'), penDown()], [key('b'), penBy(1)], [key('s'), penBy(-1)], [key('c'), penColor('#1c7ed6')], [key('space'), erase()]]) } },
  'tc3b-5-debug': { sprites: { Doodle: xml([
    [flag(), gotoXY(...START), penDown()],
    ...arrows(5), [key('u'), penUp()], [key('d'), penDown()]]) } },
  // the example project: Skitter leaves a trail through the maze; space wipes it, U and D lift and lower the pen
  'tc3b-6-project': { sprites: { Skitter: xml([
    [flag(), setSize(50), gotoXY(...START), penColor('#e8590c'), penSize(6), penDown()],
    ...arrows(5), [key('space'), erase()], [key('u'), penUp()], [key('d'), penDown()]]) } }
};

// ───────────────────────────── lesson 6: the success criteria, checked from the programs ─────────────────────────────
// programs: { <sprite name>: xml }. Returns [{text, ok}].
export function criteria(id, programs) {
  if (id !== 'tc3b-6-project') return [];
  const all = Object.values(programs).map(x => x || '');
  const count = re => all.reduce((a, x) => a + (x.match(re) || []).length, 0);
  // the keys whose script starts with a movement block, per sprite
  const moveKeys = x => new Set([...x.matchAll(/type="st_when_key"[^>]*>\s*<field name="KEY">([^<]+)<\/field>\s*<next>\s*<block type="st_(?:change_x|change_y|move|point|set_x|set_y)"/g)].map(m => m[1]));
  const keyHats = count(/type="st_when_key"/g), otherHats = count(/type="st_when_clicked"/g);
  return [
    { text: 'Four keys move your sprite: up, down, left and right', ok: all.some(x => moveKeys(x).size >= 4) },
    { text: 'Set-up: “when green flag clicked” sends the sprite to the start with “go to x y”', ok: all.some(x => /type="st_when_flag"[^>]*>\s*<next>[\s\S]*?type="st_goto_xy"/.test(x)) },
    { text: 'A pen trail: “pen down” to draw and “erase all” to wipe the old lines', ok: count(/type="st_pen_down"/g) >= 1 && count(/type="st_pen_clear"/g) >= 1 },
    { text: 'An extra feature on a key of its own (or a click)', ok: keyHats + otherHats >= 5 }];
}
