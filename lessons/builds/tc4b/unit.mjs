// Repetition in games — the unit that follows Teach Computing Year 4, Programming B (lessons/units/tc4b.js). One place for
// every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage drawings by the app's own vecRecord), the
// intended answer (ANSWERS) and the project success criteria (criteria), so the starters (lessons/builds/tc4b-*.mjs →
// make-starters.mjs) and the tests (tests/unit-tc4b.test.mjs) can never drift apart. This folder is not a lesson:
// make-starters.mjs only reads the *.mjs files directly in builds/.
//
// Setting: a fairground at night. Glim the firefly draws shapes of light, Cog the robot looks after the fair, Jive the
// bunny and Rumba the bear dance on the bandstand, and paper lanterns, an owl, a kite, a balloon and a rocket fly overhead.
//
// A spec: { backdrops: [{name, paint, opt}], sprites: [{name, costumes, x, y, size?, dir?, xml?}], vars?, sel? } with
// positions in Stage block coordinates (0,0 in the middle, y up, like "go to x … y …").
// An answer: { sprites: { <sprite name>: xml }, vars? } — only the sprites the pupils change.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// The fairground at night: sky, moon, a big wheel, two striped tents and a string of bulbs.
// opt: bulb (colour of the lights) | floor (the wooden bandstand along the bottom)
function fair(c, o) {
  o = o || {};
  const bulb = o.bulb || '#ffd43b', dot = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  const sky = c.createLinearGradient(0, 0, 0, 576); sky.addColorStop(0, '#0a0d2c'); sky.addColorStop(1, '#2b2f6e');
  c.fillStyle = sky; c.fillRect(0, 0, 960, 576);
  c.fillStyle = '#f4f1d0';
  [[70, 60], [160, 130], [250, 40], [345, 110], [430, 60], [525, 95], [615, 120], [705, 55], [770, 150], [900, 230], [45, 230], [480, 170], [300, 220], [660, 220]].forEach((p, i) => dot(p[0], p[1], i % 3 ? 2 : 3));
  c.fillStyle = '#fbf3c4'; dot(850, 100, 36);
  c.fillStyle = '#e6dba0'; dot(838, 90, 8); dot(862, 110, 6); dot(858, 82, 4);
  c.fillStyle = '#161a45'; c.beginPath(); c.moveTo(0, 470); c.bezierCurveTo(200, 400, 380, 450, 520, 440); c.bezierCurveTo(700, 425, 820, 400, 960, 450); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
  // the big wheel
  const wx = 150, wy = 372, R = 112;
  c.strokeStyle = '#8f96d8'; c.lineWidth = 8; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx - 62, 524); c.stroke(); c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 62, 524); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.arc(wx, wy, R, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 3;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.2; c.beginPath(); c.moveTo(wx - Math.cos(a) * R, wy - Math.sin(a) * R); c.lineTo(wx + Math.cos(a) * R, wy + Math.sin(a) * R); c.stroke(); }
  ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2', '#ffa94d', '#63e6be', '#f783ac'].forEach((col, i) => {
    const a = i * Math.PI / 4 + 0.2, x = wx + Math.cos(a) * R, y = wy + Math.sin(a) * R;
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 13, y - 4, 26, 22, 6); c.fill();
  });
  c.fillStyle = bulb; dot(wx, wy, 13);
  // two striped tents
  [[600, '#e03131'], [790, '#1c7ed6']].forEach(([x, a]) => {
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#fff3bf' : a; c.fillRect(x + k * 25, 430, 25, 94); }
    c.fillStyle = a; c.beginPath(); c.moveTo(x - 14, 432); c.lineTo(x + 75, 350); c.lineTo(x + 164, 432); c.closePath(); c.fill();
    c.fillStyle = '#fff3bf'; c.beginPath(); c.moveTo(x + 45, 432); c.lineTo(x + 75, 350); c.lineTo(x + 105, 432); c.closePath(); c.fill();
    c.fillStyle = '#2b2240'; c.beginPath(); c.moveTo(x + 53, 524); c.lineTo(x + 75, 462); c.lineTo(x + 97, 524); c.closePath(); c.fill();
    c.strokeStyle = '#f1f3f5'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 75, 352); c.lineTo(x + 75, 324); c.stroke();
    c.fillStyle = bulb; c.beginPath(); c.moveTo(x + 75, 324); c.lineTo(x + 101, 332); c.lineTo(x + 75, 340); c.closePath(); c.fill();
  });
  if (o.floor) {
    const fl = c.createLinearGradient(0, 476, 0, 576); fl.addColorStop(0, '#c98a4b'); fl.addColorStop(1, '#8d5a2b');
    c.fillStyle = fl; c.fillRect(0, 476, 960, 100);
    c.strokeStyle = 'rgba(70,40,15,0.5)'; c.lineWidth = 2;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, 476 + i * 26); c.lineTo(960, 476 + i * 26); c.stroke(); }
    c.fillStyle = '#5a3418'; c.fillRect(0, 472, 960, 8);
  } else { c.fillStyle = '#1d3a2f'; c.fillRect(0, 520, 960, 56); c.fillStyle = '#2a5240'; c.fillRect(0, 520, 960, 6); }
  // a string of bulbs across the top
  c.strokeStyle = '#5a60a0'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 16); c.quadraticCurveTo(240, 62, 480, 20); c.quadraticCurveTo(720, 62, 960, 16); c.stroke();
  for (let i = 0; i < 16; i++) {
    const x = 30 + i * 60, t = (x % 480) / 480, y0 = x < 480 ? 16 : 20, y1 = x < 480 ? 20 : 16, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * 62 + t * t * y1;
    c.fillStyle = i % 2 ? '#fff3bf' : bulb; dot(x, y + 7, 7);
  }
}
// Costumes are drawn round (0, 0), the costume's centre, in stage pixels, facing right.
function firefly(c) { // Glim: a firefly with a glowing tail
  const el = (x, y, rx, ry, rot) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); };
  c.fillStyle = 'rgba(255,236,120,0.35)'; el(-14, 4, 27, 27);
  c.fillStyle = '#ffe066'; el(-14, 4, 15, 12);
  c.fillStyle = '#4b3a78'; el(6, 2, 16, 11); el(24, 0, 10, 10);
  c.fillStyle = 'rgba(200,235,255,0.9)'; el(0, -16, 9, 16, -0.5); el(13, -17, 8, 15, 0.3);
  c.fillStyle = '#ffffff'; el(27, -3, 4, 4); c.fillStyle = '#111111'; el(28, -3, 2, 2);
  c.strokeStyle = '#4b3a78'; c.lineWidth = 2; c.beginPath(); c.moveTo(28, -9); c.lineTo(36, -21); c.stroke(); c.beginPath(); c.moveTo(23, -10); c.lineTo(25, -23); c.stroke();
}
function lantern(c, col) { // a paper lantern: red | gold | blue
  const C = { red: ['#ff5a5a', '#c92a2a'], gold: ['#ffc93c', '#e08e0b'], blue: ['#4dabf7', '#1864ab'] }[col || 'red'];
  c.fillStyle = 'rgba(255,230,150,0.25)'; c.beginPath(); c.arc(0, 0, 46, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#d0bfff'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -36); c.lineTo(0, -50); c.stroke();
  c.fillStyle = C[0]; c.beginPath(); c.ellipse(0, 0, 30, 34, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = C[1]; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 15, 34, 0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(0, -34); c.lineTo(0, 34); c.stroke();
  c.fillStyle = '#3b2f5c'; c.fillRect(-14, -39, 28, 8); c.fillRect(-12, 31, 24, 8);
  c.fillStyle = '#fff3bf'; c.beginPath(); c.ellipse(-13, -10, 5, 9, 0.4, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#ffd43b'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 39); c.lineTo(0, 52); c.stroke();
}
function owl(c, up) { // an owl, wings up or down
  const el = (x, y, rx, ry) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  c.fillStyle = '#7a4f34';
  [-1, 1].forEach(s => {
    c.beginPath();
    if (up) { c.moveTo(s * 18, -8); c.quadraticCurveTo(s * 56, -58, s * 72, -24); c.quadraticCurveTo(s * 48, -12, s * 20, 12); }
    else { c.moveTo(s * 18, -8); c.quadraticCurveTo(s * 62, 2, s * 68, 36); c.quadraticCurveTo(s * 42, 24, s * 20, 14); }
    c.closePath(); c.fill();
    c.beginPath(); c.moveTo(s * 8, -26); c.lineTo(s * 22, -44); c.lineTo(s * 24, -18); c.closePath(); c.fill();
  });
  c.fillStyle = '#a8754f'; el(0, 4, 27, 32);
  c.fillStyle = '#ecd0a8'; el(0, 16, 16, 17);
  c.fillStyle = '#ffffff'; el(-11, -8, 10, 10); el(11, -8, 10, 10);
  c.fillStyle = '#1b1b1b'; el(-10, -7, 5, 5); el(10, -7, 5, 5);
  c.fillStyle = '#ffa94d'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.lineTo(0, 10); c.closePath(); c.fill();
}
function kite(c) { // a diamond kite with a tail of bows
  c.fillStyle = '#ff6b6b'; c.beginPath(); c.moveTo(0, -46); c.lineTo(30, -6); c.lineTo(0, 40); c.closePath(); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.moveTo(0, -46); c.lineTo(-30, -6); c.lineTo(0, 40); c.closePath(); c.fill();
  c.strokeStyle = '#3b2f5c'; c.lineWidth = 2; c.beginPath(); c.moveTo(-30, -6); c.lineTo(30, -6); c.stroke();
  c.strokeStyle = '#e9ecef'; c.beginPath(); c.moveTo(0, 40); c.quadraticCurveTo(14, 52, 2, 62); c.quadraticCurveTo(-10, 70, 2, 80); c.stroke();
  [[8, 52, '#69db7c'], [-3, 66, '#4dabf7'], [3, 79, '#f783ac']].forEach(([x, y, col]) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y - 5); c.lineTo(x - 8, y + 5); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8, y - 5); c.lineTo(x + 8, y + 5); c.closePath(); c.fill();
  });
}
function balloon(c) { // a hot-air balloon
  c.strokeStyle = '#e9ecef'; c.lineWidth = 2; c.beginPath(); c.moveTo(-22, 12); c.lineTo(-9, 38); c.stroke(); c.beginPath(); c.moveTo(22, 12); c.lineTo(9, 38); c.stroke();
  c.fillStyle = '#f783ac'; c.beginPath(); c.ellipse(0, -16, 36, 38, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.ellipse(0, -16, 22, 38, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#4dabf7'; c.beginPath(); c.ellipse(0, -16, 9, 38, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#8d5a2b'; c.beginPath(); c.roundRect(-11, 36, 22, 16, 4); c.fill();
  c.fillStyle = '#5a3418'; c.fillRect(-11, 36, 22, 4);
}
function rocket(c) { // a firework rocket, pointing right
  c.fillStyle = '#ffa94d'; c.beginPath(); c.moveTo(-30, -8); c.lineTo(-56, 0); c.lineTo(-30, 8); c.closePath(); c.fill();
  c.fillStyle = '#ffe066'; c.beginPath(); c.moveTo(-30, -4); c.lineTo(-44, 0); c.lineTo(-30, 4); c.closePath(); c.fill();
  c.fillStyle = '#4dabf7'; c.beginPath(); c.moveTo(-30, -10); c.lineTo(-40, -22); c.lineTo(-14, -10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-30, 10); c.lineTo(-40, 22); c.lineTo(-14, 10); c.closePath(); c.fill();
  c.fillStyle = '#e03131'; c.beginPath(); c.roundRect(-30, -11, 52, 22, 5); c.fill();
  c.fillStyle = '#fff3bf'; c.fillRect(-12, -11, 8, 22); c.fillRect(4, -11, 8, 22);
  c.fillStyle = '#ffd43b'; c.beginPath(); c.moveTo(20, -12); c.lineTo(46, 0); c.lineTo(20, 12); c.closePath(); c.fill();
}
function board(c) { // the dark board behind a sign letter, with a bulb in each corner
  c.fillStyle = '#2b2240'; c.beginPath(); c.roundRect(-56, -70, 112, 140, 14); c.fill();
  c.strokeStyle = '#8f96d8'; c.lineWidth = 4; c.beginPath(); c.roundRect(-56, -70, 112, 140, 14); c.stroke();
  c.fillStyle = '#fff3bf'; [[-44, -58], [44, -58], [-44, 58], [44, 58]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); });
}
export const PAINTS = { fair: fair.toString(), firefly: firefly.toString(), lantern: lantern.toString(), owl: owl.toString(), kite: kite.toString(),
  balloon: balloon.toString(), rocket: rocket.toString(), board: board.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc4b-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks2');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => ({ name: b.name, vec: { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) } });
  // a costume: a built-in character, or a paint with (for the sign letters) a text shape on top
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)).concat(c.text ? [Object.assign({ k: 'text', fo: 0 }, c.text)] : []) } } : Object.assign({}, c);
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = d.dir === undefined ? 90 : d.dir; s.visible = true;
    s.x = CW / 2 + d.x; s.y = CH / 2 - d.y; s.xml = d.xml || ''; s.ks1 = [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#0a0d2c';
  stageState.vars = (spec.vars || []).slice(); stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc4b spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── Blockly XML, written compactly ─────────────────────────────
// blk(type, fields, values, statements): fields {NAME: value | {v: name, id} (a variable)}; values {NAME: number | blk(...)};
// statements {NAME: [blk, …]}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const blk = (t, f, v, s) => ({ t, f: f || {}, v: v || {}, s: s || {} });
const fieldXml = (k, x) => x && typeof x === 'object' ? `<field name="${k}" id="${x.id}">${esc(x.v)}</field>` : `<field name="${k}">${esc(x)}</field>`;
const valXml = x => typeof x === 'number' ? `<shadow type="math_number"><field name="NUM">${x}</field></shadow>` : one(x, []);
function one(b, rest) {
  let s = `<block type="${b.t}">`;
  for (const [k, x] of Object.entries(b.f)) s += fieldXml(k, x);
  for (const [k, x] of Object.entries(b.v)) s += `<value name="${k}">${valXml(x)}</value>`;
  for (const [k, x] of Object.entries(b.s)) s += `<statement name="${k}">${seq(x)}</statement>`;
  return s + (rest.length ? `<next>${seq(rest)}</next>` : '') + '</block>';
}
const seq = arr => arr.length ? one(arr[0], arr.slice(1)) : '';
const depth = sc => sc.reduce((a, b) => a + 1 + Object.values(b.s).reduce((m, x) => m + depth(x), 0), 0);
// a sprite's program: scripts = [[hat, …blocks], …]; vars = the variables it uses (made with ids v_<name>)
export function xml(scripts, vars = []) {
  const vs = vars.map(n => `<variable id="v_${n}">${esc(n)}</variable>`);
  let y = 20;
  const tops = scripts.map(sc => { const s = seq(sc).replace(/^<block type="([^"]+)">/, `<block type="$1" x="20" y="${y}">`); y += 90 + 44 * depth(sc); return s; });
  return `<xml xmlns="https://developers.google.com/blockly/xml">${vs.length ? '<variables>' + vs.join('') + '</variables>' : ''}${tops.join('')}</xml>`;
}
export const V = n => ({ v: n, id: 'v_' + n });
// the blocks the unit uses
const flag = () => blk('st_when_flag'), clicked = () => blk('st_when_clicked'), key = k => blk('st_when_key', { KEY: k });
const sayFor = (txt, secs) => blk('st_say_secs', { TXT: txt, SECS: secs }), wait = n => blk('st_wait', { N: n });
const gotoXY = (x, y) => blk('st_goto_xy', { X: x, Y: y }), gotoRandom = () => blk('st_goto', { WHERE: '_random' }), glideRandom = s => blk('st_glide_to', { SECS: s, WHERE: '_random' });
const move = n => blk('st_move', { N: n }), turnR = n => blk('st_turn_r', { N: n }), turnL = n => blk('st_turn_l', { N: n }), point = n => blk('st_point', { N: n }), bounce = () => blk('st_edge_bounce');
const chX = n => blk('st_change_x', { N: n }), chY = n => blk('st_change_y', { N: n });
const repeat = (n, body) => blk('st_repeat', { N: n }, {}, { DO: body }), forever = body => blk('st_forever', {}, {}, { DO: body });
const nextCos = () => blk('st_next_costume'), nextBackdrop = () => blk('st_next_backdrop'), setSize = n => blk('st_set_size', { N: n }), chSize = n => blk('st_change_size', { N: n });
const penDown = () => blk('st_pen_down'), penUp = () => blk('st_pen_up'), penColour = col => blk('st_pen_setcolor', { COLOR: col });
const setVar = (n, v) => blk('variables_set', { VAR: V(n) }, { VALUE: v }), chVar = (n, d) => blk('math_change', { VAR: V(n) }, { DELTA: d }), showVar = n => blk('st_show_var', { VAR: V(n) });
const sound = n => blk('st_play_sound', { SND: n }), stopAll = () => blk('st_stop', { WHAT: 'all' });

// ───────────────────────────── costumes, backdrops and the scripts lessons share ─────────────────────────────
const two = (b, color) => [{ name: 'costume1', builtin: b, color }, { name: 'costume2', builtin: b, color, pose: 1 }];
const COG = two('robot', '#adb5bd'), JIVE = two('bunny', '#ffb0c8'), RUMBA = two('bear', '#b07a4a');
const FAIR = (name = 'Fairground', opt) => ({ name, paint: 'fair', opt });
const LANTERN = col => [{ name: 'lantern', paint: 'lantern', opt: col }];
const OWL = [{ name: 'wings up', paint: 'owl', opt: 1 }, { name: 'wings down', paint: 'owl', opt: 0 }];
const KITE = [{ name: 'kite', paint: 'kite' }], BALLOON = [{ name: 'balloon', paint: 'balloon' }], ROCKET = [{ name: 'rocket', paint: 'rocket' }];
// a sign letter: the same letter in gold and in pink, so "next costume" makes it flash
const LETTER = ch => [['gold', '#ffd43b'], ['pink', '#ff8fd0']].map(([name, f]) => ({ name, paint: 'board', text: { t: ch, z: 104, f, m: [1, 0, 0, 1, ch === 'I' ? -15 : -36, -60] } }));

// lesson 1: Glim draws with a count-controlled loop
const drawStart = () => [blk('st_pen_clear'), gotoXY(-80, 120), point(90), penColour('#ffe066'), penDown()];
const shape = (sides, len, turn) => repeat(sides, [move(len), turnR(turn), wait(0.3)]);
// lesson 2: the dances
const hop = n => [flag(), gotoXY(0, -165), repeat(n, [chY(40), wait(0.2), chY(-40), wait(0.2)])];
const sway = () => [turnR(15), wait(0.3), turnL(15), wait(0.3)];
const robotDance = () => [flag(), forever([nextCos(), wait(0.3)])];
// lesson 3: the sign
const flash = () => [flag(), forever([nextCos(), wait(0.5)])];
// lessons 4 and 6: a lantern that floats for ever and can be caught with a click
const float = (x, y, steps, before = [], inside = []) => [flag(), gotoXY(x, y), ...before, forever([move(steps), ...inside, bounce()])];
const caught = points => [clicked(), chVar('score', points), sound('pop'), gotoRandom()];
const clock = () => [flag(), setVar('score', 0), setVar('time', 30), showVar('score'), showVar('time'), sayFor('Catch the lanterns!', 2),
  repeat(30, [wait(1), chVar('time', -1)]), sayFor('Time is up!', 2), stopAll()];
// lesson 5: the night flyers
const rocketFly = () => [flag(), gotoXY(-300, -40), forever([move(7), bounce()])];
const balloonFly = () => [flag(), forever([glideRandom(3)])];
const kiteFly = () => [flag(), gotoXY(300, 60), forever([repeat(20, [chY(6), wait(0.1)]), repeat(20, [chY(-6), wait(0.1)])])];

// ───────────────────────────── starters ─────────────────────────────
export const SPECS = {
  // 1 Using loops to create shapes: a triangle of light from repeat 3; pupils change the count and the turn
  'tc4b-1-shapes': { backdrops: [FAIR()], sprites: [
    { name: 'Glim', costumes: [{ name: 'firefly', paint: 'firefly' }], x: -80, y: 120, xml: xml([[flag(), ...drawStart(), shape(3, 160, 120), penUp()]]) }] },
  // 2 Different loops: one dancer with an infinite loop, one with a count-controlled loop, one with no loop yet
  'tc4b-2-dancers': { backdrops: [FAIR('Gold lights', { floor: 1 }), FAIR('Pink lights', { floor: 1, bulb: '#ff8fd0' }), FAIR('Blue lights', { floor: 1, bulb: '#74c0fc' })], sel: 1, sprites: [
    { name: 'Cog', costumes: COG, x: -260, y: -165, xml: xml([robotDance()]) },
    { name: 'Jive', costumes: JIVE, x: 0, y: -165, xml: xml([hop(4)]) },
    { name: 'Rumba', costumes: RUMBA, x: 260, y: -165, xml: xml([[flag(), ...sway()]]) }] },
  // 3 Animate your name: four sign letters; one flashes already, the others need their own loops
  'tc4b-3-sign': { backdrops: [FAIR()], sel: 1, sprites: [
    { name: 'F', costumes: LETTER('F'), x: -210, y: 70, xml: xml([flash()]) },
    { name: 'A', costumes: LETTER('A'), x: -70, y: 70 },
    { name: 'I', costumes: LETTER('I'), x: 70, y: 70 },
    { name: 'R', costumes: LETTER('R'), x: 210, y: 70 }] },
  // 4 Modifying a game: catch the lanterns. Red is finished, Gold is a copy that does not match the design, Blue has no code
  'tc4b-4-lanterns': { backdrops: [FAIR()], vars: ['score', 'time'], sel: 1, sprites: [
    { name: 'Red lantern', costumes: LANTERN('red'), x: -250, y: 60, dir: 50, xml: xml([float(-250, 60, 4), caught(1)], ['score']) },
    { name: 'Gold lantern', costumes: LANTERN('gold'), x: 0, y: 140, dir: 130, xml: xml([float(0, 140, 4), caught(1)], ['score']) },
    { name: 'Blue lantern', costumes: LANTERN('blue'), x: 250, y: 60, dir: 200 },
    { name: 'Cog', costumes: COG, size: 70, x: -410, y: -215, xml: xml([clock()], ['score', 'time']) }] },
  // 5 Designing a game: the model project. Three flyers each have an infinite loop; the Owl is for trying out a design idea
  'tc4b-5-flyers': { backdrops: [FAIR()], sel: 3, sprites: [
    { name: 'Rocket', costumes: ROCKET, x: -300, y: -40, dir: 60, xml: xml([rocketFly()]) },
    { name: 'Balloon', costumes: BALLOON, x: 0, y: 150, xml: xml([balloonFly()]) },
    { name: 'Kite', costumes: KITE, x: 300, y: 60, xml: xml([kiteFly()]) },
    { name: 'Owl', costumes: OWL, x: -380, y: 180, xml: xml([[flag(), gotoXY(-380, 180)]]) }] },
  // 6 Creating your games: the fairground and a cast with no code, for the game each pupil designed
  'tc4b-6-game': { backdrops: [FAIR()], vars: ['score'], sprites: [
    { name: 'Owl', costumes: OWL, x: -300, y: 170 },
    { name: 'Balloon', costumes: BALLOON, x: 0, y: 130 },
    { name: 'Lantern', costumes: LANTERN('red'), x: 300, y: 150, dir: 50 },
    { name: 'Cog', costumes: COG, size: 70, x: -410, y: -215 }] }
};

// ───────────────────────────── the intended answers ─────────────────────────────
const owlFly = () => [flag(), forever([gotoXY(-440, 180), repeat(50, [nextCos(), chX(16), wait(0.1)])])];
export const ANSWERS = {
  // a square on the green flag, and a pink hexagon on the space key
  'tc4b-1-shapes': { sprites: { Glim: xml([[flag(), ...drawStart(), shape(4, 160, 90), penUp()],
    [key('space'), penColour('#ff6bd6'), penDown(), shape(6, 100, 60), penUp()]]) } },
  // Jive hops exactly 8 times, Rumba sways for ever, and Cog also flashes the lights 6 times (two scripts at once)
  'tc4b-2-dancers': { sprites: {
    Jive: xml([hop(8)]),
    Rumba: xml([[flag(), forever(sway())]]),
    Cog: xml([robotDance(), [flag(), repeat(6, [nextBackdrop(), wait(0.5)])]]) } },
  // every letter has its own infinite loop, and they all run at the same time
  'tc4b-3-sign': { sprites: {
    A: xml([[flag(), forever([chSize(20), wait(0.3), chSize(-20), wait(0.3)])]]),
    I: xml([[flag(), forever([chY(30), wait(0.2), chY(-30), wait(0.2)])]]),
    R: xml([[flag(), forever([turnR(15), wait(0.2), turnL(15), wait(0.2)])]]) } },
  // Gold is smaller and faster; Blue re-uses the code, swoops in curves and is worth 2 points
  'tc4b-4-lanterns': { sprites: {
    'Gold lantern': xml([float(0, 140, 8, [setSize(60)]), caught(1)], ['score']),
    'Blue lantern': xml([float(250, 60, 6, [], [turnR(3)]), caught(2)], ['score']) } },
  // the Owl flaps across the sky again and again: a count-controlled loop inside an infinite loop
  'tc4b-5-flyers': { sprites: { Owl: xml([owlFly()]) } },
  // an example game: catch the night flyers before Cog's 20 seconds run out
  'tc4b-6-game': { sprites: {
    Cog: xml([[flag(), setVar('score', 0), showVar('score'), sayFor('Catch the night flyers!', 2), repeat(20, [wait(1)]), sayFor('Time is up!', 2), stopAll()]], ['score']),
    Owl: xml([owlFly(), [clicked(), chVar('score', 1), sound('pop'), repeat(2, [chSize(20), wait(0.1), chSize(-20), wait(0.1)])]], ['score']),
    Balloon: xml([balloonFly(), [clicked(), chVar('score', 1), sound('pop')]], ['score']),
    Lantern: xml([float(300, 150, 5), caught(2)], ['score']) } }
};

// ───────────────────────────── project lessons: the success criteria, checked from the programs ─────────────────────────────
// programs = { <sprite name>: xml }. Returns [{text, ok}].
export function criteria(id, programs) {
  const all = Object.values(programs).map(x => x || ''), count = re => all.reduce((a, x) => a + (x.match(re) || []).length, 0);
  // the blocks inside a sprite's loops (everything nested in a DO statement of a forever / repeat)
  const inLoop = (x, loop) => { const m = new RegExp('type="' + loop + '">(?:<field[^>]*>[^<]*</field>)?<statement name="DO">([\\s\\S]*)').exec(x || ''); return m ? m[1] : ''; };
  if (id === 'tc4b-5-flyers') {
    const owl = programs.Owl || '', body = inLoop(owl, 'st_forever');
    return [
      { text: 'The Owl has a green flag script with a forever loop', ok: /type="st_when_flag"/.test(owl) && /type="st_forever"/.test(owl) },
      { text: 'A Motion block inside the loop, so the Owl keeps moving', ok: /type="st_(move|change_x|change_y|glide_xy|glide_to|goto|goto_xy|turn_r|turn_l|set_x|set_y)"/.test(body) },
      { text: 'A part borrowed from another flyer (bounce, glide, wait, a repeat or next costume)', ok: /type="st_(edge_bounce|glide_to|glide_xy|wait|repeat|next_costume)"/.test(body) }];
  }
  if (id === 'tc4b-6-game') return [
    { text: 'At least two sprites have a forever loop, so they move at the same time', ok: all.filter(x => /type="st_forever"/.test(x)).length >= 2 },
    { text: 'A count-controlled loop (repeat)', ok: count(/type="st_repeat"/g) >= 1 },
    { text: 'The player can do something (a click or a key)', ok: count(/type="st_(when_clicked|when_key)"/g) >= 1 },
    { text: 'The game tells the player how they are doing (a score or a message)', ok: count(/type="(math_change|st_change_score|st_say_secs|st_say)"/g) >= 1 }];
  return [];
}
