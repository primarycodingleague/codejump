// Sequencing sounds — the Stage Lab unit that follows Teach Computing Year 3, Programming A (lessons/units/tc3a.js).
// One place for every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage drawings by the app's own
// vecRecord) and the intended answer (ANSWERS), so the starters (lessons/builds/tc3a-*.mjs → make-starters.mjs) and the
// tests (tests/unit-tc3a.test.mjs) can never drift apart. This folder is not a lesson: make-starters.mjs only reads the
// *.mjs files directly in builds/.
//
// Our own story: the Hilltop Band, animal musicians who rehearse in the village hall — Mabel the cat (band leader),
// Hobbs the bear (drums), Rollo the bunny (guitar), Otto the dog and Pico the bird (flute).
//
// A spec: { backdrops: [{name, paint, opt}], sprites: [{name, costumes, x, y, size?, xml?}], sel? }. Positions are Stage
// block coordinates (0,0 in the middle, y up, like "go to x … y …").
// An answer: { sprites: { <sprite name>: xml } } — only the sprites the pupils change.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// The village hall: cream walls, two arched windows, a door, a banner board and a wooden floor.
// opt: concert (evening: curtains, stage lights) | mats (a blue and a red mat on the floor) | piano (a piano case)
function hall(c, o) {
  o = o || {};
  const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const eve = !!o.concert;
  c.fillStyle = lg(0, 0, 0, 330, eve ? '#27295a' : '#f6e8c8', eve ? '#3b3672' : '#ecd4a2'); c.fillRect(0, 0, 960, 330);
  c.fillStyle = eve ? '#4b3768' : '#c99a5b'; c.fillRect(0, 250, 960, 80);
  c.fillStyle = eve ? '#3a2952' : '#a87b42'; for (let i = 0; i < 16; i++) c.fillRect(i * 60 + 28, 250, 4, 80);
  c.fillRect(0, 244, 960, 8);
  [220, 740].forEach(x => {
    c.fillStyle = eve ? '#10153a' : '#a5dcf7';
    c.beginPath(); c.moveTo(x - 50, 226); c.lineTo(x - 50, 130); c.arc(x, 130, 50, Math.PI, Math.PI * 2); c.lineTo(x + 50, 226); c.closePath(); c.fill();
    if (eve) { c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(x + 14, 118, 12, 0, Math.PI * 2); c.fill(); [[-24, 110], [-8, 170], [26, 190], [-30, 200]].forEach(p => { c.beginPath(); c.arc(x + p[0], p[1], 2.5, 0, Math.PI * 2); c.fill(); }); }
    else { c.fillStyle = '#7cc36a'; c.beginPath(); c.moveTo(x - 47, 226); c.quadraticCurveTo(x - 10, 150, x + 47, 226); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x + 18, 120, 18, 8, 0, 0, Math.PI * 2); c.fill(); }
    c.strokeStyle = eve ? '#6d5c96' : '#8a6a3a'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(x - 50, 226); c.lineTo(x - 50, 130); c.arc(x, 130, 50, Math.PI, Math.PI * 2); c.lineTo(x + 50, 226); c.closePath(); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(x, 82); c.lineTo(x, 226); c.stroke(); c.beginPath(); c.moveTo(x - 50, 150); c.lineTo(x + 50, 150); c.stroke();
  });
  // the banner board (the words HILLTOP BAND are added as a text shape by build)
  c.fillStyle = eve ? '#1d1f47' : '#2f6f4f'; c.beginPath(); c.roundRect(330, 104, 300, 84, 12); c.fill();
  c.strokeStyle = '#f2c14e'; c.lineWidth = 5; c.beginPath(); c.roundRect(330, 104, 300, 84, 12); c.stroke();
  // bunting or string lights across the top
  const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
  c.strokeStyle = eve ? '#c9c2e8' : '#7a5a34'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 22); c.quadraticCurveTo(480, 70, 960, 22); c.stroke();
  for (let i = 0; i < 16; i++) {
    const t = (i + 0.5) / 16, x = 960 * t, y = 22 + 48 * 2 * t * (1 - t);
    c.fillStyle = eve ? (i % 2 ? '#ffe066' : '#ffd0e0') : cols[i % 5];
    if (eve) { c.beginPath(); c.arc(x, y + 7, 7, 0, Math.PI * 2); c.fill(); }
    else { c.beginPath(); c.moveTo(x - 15, y); c.lineTo(x + 15, y); c.lineTo(x, y + 30); c.closePath(); c.fill(); }
  }
  // the door (daytime) or the curtains (concert)
  if (!eve) {
    c.fillStyle = '#8a5a2e'; c.beginPath(); c.roundRect(36, 150, 92, 180, [10]); c.fill();
    c.fillStyle = '#a8703c'; c.fillRect(48, 164, 68, 60); c.fillRect(48, 238, 68, 78);
    c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(114, 246, 6, 0, Math.PI * 2); c.fill();
  }
  // the wooden floor
  c.fillStyle = lg(0, 330, 0, 576, eve ? '#8a6238' : '#dcab68', eve ? '#5e3f22' : '#b9803f'); c.fillRect(0, 330, 960, 246);
  c.fillStyle = eve ? 'rgba(0,0,0,0.18)' : 'rgba(110,70,30,0.22)';
  for (let i = 1; i < 6; i++) c.fillRect(0, 330 + i * 41, 960, 2);
  for (let i = 0; i < 12; i++) c.fillRect(40 + i * 83 + (i % 2) * 30, 330 + (i % 6) * 41, 2, 41);
  if (eve) {
    c.fillStyle = 'rgba(255,240,170,0.13)';
    [[170, 250], [480, 480], [790, 710]].forEach(p => { c.beginPath(); c.moveTo(p[0] - 20, 0); c.lineTo(p[0] + 20, 0); c.lineTo(p[1] + 130, 576); c.lineTo(p[1] - 130, 576); c.closePath(); c.fill(); });
    [0, 890].forEach(x => { for (let k = 0; k < 2; k++) { c.fillStyle = lg(x + k * 35, 0, x + k * 35 + 35, 0, '#d8314c', '#8a1226'); c.fillRect(x + k * 35, 0, 36, 576); } });
    c.fillStyle = '#f2c14e'; c.fillRect(0, 0, 960, 8);
  }
  if (o.mats) {
    c.fillStyle = '#2563eb'; c.beginPath(); c.ellipse(400, 524, 78, 20, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#dc2626'; c.beginPath(); c.ellipse(600, 524, 78, 20, 0, 0, Math.PI * 2); c.fill();
  }
  if (o.piano) {
    c.fillStyle = '#2a1a10'; c.beginPath(); c.roundRect(128, 268, 704, 290, 20); c.fill();
    c.fillStyle = '#4a2e1a'; c.beginPath(); c.roundRect(128, 268, 704, 30, 14); c.fill();
    c.fillStyle = '#f2c14e'; c.fillRect(150, 292, 660, 3);
  }
}
// Costumes are drawn round (0, 0), the costume's centre, in stage pixels.
function drum(c, hit) { // a floor drum; hit = the skin flashes and three lines jump off it
  c.strokeStyle = '#4a4a55'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-42, 34); c.lineTo(-58, 78); c.stroke();
  c.beginPath(); c.moveTo(42, 34); c.lineTo(58, 78); c.stroke();
  c.fillStyle = '#d6336c'; c.beginPath(); c.moveTo(-64, -26); c.lineTo(-64, 34); c.ellipse(0, 34, 64, 20, 0, Math.PI, 0, true); c.lineTo(64, -26); c.closePath(); c.fill();
  c.strokeStyle = '#ffd43b'; c.lineWidth = 4; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-60, 2); for (let i = 1; i <= 8; i++) c.lineTo(-60 + i * 15, i % 2 ? 30 : 4); c.stroke();
  c.fillStyle = '#f2c14e'; c.beginPath(); c.ellipse(0, -26, 67, 23, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = hit ? '#ffe066' : '#fff6dd'; c.beginPath(); c.ellipse(0, -27, 58, 17, 0, 0, Math.PI * 2); c.fill();
  if (hit) {
    c.strokeStyle = '#ff8c00'; c.lineWidth = 6;
    [[-34, -58, -48, -84], [0, -62, 0, -92], [34, -58, 48, -84]].forEach(l => { c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke(); });
  }
}
function guitar(c) { // an acoustic guitar, leaning
  c.rotate(0.42);
  c.fillStyle = '#7a4a22'; c.fillRect(-8, -118, 16, 104);
  c.fillStyle = '#3b2416'; c.beginPath(); c.roundRect(-13, -148, 26, 34, 6); c.fill();
  c.fillStyle = '#e8963a'; c.beginPath(); c.ellipse(0, 8, 40, 34, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(0, 54, 54, 46, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#c9772a'; c.beginPath(); c.ellipse(0, 56, 44, 36, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3b2416'; c.beginPath(); c.arc(0, 30, 15, 0, Math.PI * 2); c.fill();
  c.fillRect(-18, 70, 36, 7);
  c.strokeStyle = '#fff8e6'; c.lineWidth = 1.5;
  [-5, 0, 5].forEach(x => { c.beginPath(); c.moveTo(x, -140); c.lineTo(x, 72); c.stroke(); });
  c.fillStyle = '#f2c14e'; [-136, -124].forEach(y => { c.beginPath(); c.arc(-16, y, 4, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(16, y, 4, 0, Math.PI * 2); c.fill(); });
}
function xylo(c) { // a xylophone: five bars, long to short, each its own colour
  c.strokeStyle = '#6b4a2a'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-128, -30); c.lineTo(128, -14); c.stroke();
  c.beginPath(); c.moveTo(-128, 30); c.lineTo(128, 14); c.stroke();
  const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
  for (let i = 0; i < 5; i++) {
    const x = -100 + i * 50, h = 58 - i * 8;
    c.fillStyle = cols[i]; c.beginPath(); c.roundRect(x - 20, -h, 40, h * 2, 7); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, -h + 12, 3.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x, h - 12, 3.5, 0, Math.PI * 2); c.fill();
  }
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(96, 86); c.lineTo(150, 40); c.stroke();
  c.fillStyle = '#d6336c'; c.beginPath(); c.arc(152, 38, 11, 0, Math.PI * 2); c.fill();
}
function lamp(c, on) { // a stage light on a bar; on = the lens glows and a beam shines down
  c.fillStyle = '#3a3a44'; c.beginPath(); c.roundRect(-70, -64, 140, 12, 6); c.fill();
  c.fillRect(-4, -54, 8, 18);
  if (on) { c.fillStyle = 'rgba(255,236,140,0.4)'; c.beginPath(); c.moveTo(-40, 26); c.lineTo(40, 26); c.lineTo(104, 150); c.lineTo(-104, 150); c.closePath(); c.fill(); }
  c.fillStyle = '#22222a'; c.beginPath(); c.moveTo(-30, -38); c.lineTo(30, -38); c.lineTo(44, 24); c.lineTo(-44, 24); c.closePath(); c.fill();
  c.fillStyle = on ? '#ffe066' : '#7b8190'; c.beginPath(); c.ellipse(0, 24, 44, 13, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = on ? '#fff8cf' : '#9aa0ad'; c.beginPath(); c.ellipse(0, 24, 26, 7, 0, 0, Math.PI * 2); c.fill();
}
function pkey(c, o) { // a piano key with a coloured label; o.down = pressed (the whole key takes the colour)
  if (o.down) c.translate(0, 8);
  c.fillStyle = o.down ? o.col : '#fffdf5'; c.beginPath(); c.roundRect(-40, -110, 80, 220, 10); c.fill();
  c.strokeStyle = '#2b2240'; c.lineWidth = 4; c.beginPath(); c.roundRect(-40, -110, 80, 220, 10); c.stroke();
  c.fillStyle = o.down ? '#fffdf5' : o.col; c.beginPath(); c.roundRect(-28, 34, 56, 60, 12); c.fill();
}
export const PAINTS = { hall: hall.toString(), drum: drum.toString(), guitar: guitar.toString(), xylo: xylo.toString(), lamp: lamp.toString(), pkey: pkey.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc3a-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks2');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const txt = t => ({ k: 'text', t: t.t, z: t.z, fo: 0, f: t.f, m: [1, 0, 0, 1, t.x, t.y] });
  const bd = b => {
    const v = { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) };
    v.shapes.push(txt({ t: 'HILLTOP BAND', z: 30, f: '#ffe9a8', x: -124, y: -160 }));
    return { name: b.name, vec: v };
  };
  const co = c => {
    if (!c.paint) return Object.assign({}, c);
    const v = { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) };
    (c.texts || []).forEach(t => v.shapes.push(txt(t)));
    return { name: c.name, vec: v };
  };
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = CW / 2 + d.x; s.y = CH / 2 - d.y; s.xml = d.xml || ''; s.ks1 = [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#f6e8c8';
  stageState.vars = []; stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc3a spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── Blockly XML, written compactly (as in theatre/theatre.mjs) ─────────────────────────────
// blk(type, fields, values, statements); xml(scripts) lays the scripts out down the page. A script that does not start
// with an event block is a loose stack: it is there for the pupils to join up, and does nothing when the flag is clicked.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const blk = (t, f, v, s) => ({ t, f: f || {}, v: v || {}, s: s || {} });
function one(b, rest) {
  let s = `<block type="${b.t}">`;
  for (const [k, x] of Object.entries(b.f)) s += `<field name="${k}">${esc(x)}</field>`;
  for (const [k, x] of Object.entries(b.s)) s += `<statement name="${k}">${seq(x)}</statement>`;
  return s + (rest.length ? `<next>${seq(rest)}</next>` : '') + '</block>';
}
const seq = arr => arr.length ? one(arr[0], arr.slice(1)) : '';
export function xml(scripts) {
  let y = 20;
  const tops = scripts.map(sc => { const s = seq(sc).replace(/^<block type="([^"]+)">/, `<block type="$1" x="20" y="${y}">`); y += 64 + 42 * sc.length; return s; });
  return `<xml xmlns="https://developers.google.com/blockly/xml">${tops.join('')}</xml>`;
}
// the blocks the unit uses
const flag = () => blk('st_when_flag'), clicked = () => blk('st_when_clicked'), key = k => blk('st_when_key', { KEY: k });
const sayFor = (t, secs) => blk('st_say_secs', { TXT: t, SECS: secs }), wait = n => blk('st_wait', { N: n });
const gotoXY = (x, y) => blk('st_goto_xy', { X: x, Y: y }), move = n => blk('st_move', { N: n });
const turnR = n => blk('st_turn_r', { N: n }), turnL = n => blk('st_turn_l', { N: n }), point = d => blk('st_point', { N: String(d) });
const nextCos = () => blk('st_next_costume'), backdrop = n => blk('st_switch_backdrop', { BD: n }), nextBackdrop = () => blk('st_next_backdrop');
const note = (n, beats = 0.5) => blk('st_play_note', { NOTE: String(n), BEATS: beats }), drumHit = (d, beats = 0.5) => blk('st_play_drum', { DRUM: d, BEATS: beats });
const setInst = i => blk('st_set_instrument', { INST: i });

// ───────────────────────────── the cast, the instruments and the hall ─────────────────────────────
const two = (b, color) => [{ name: 'costume1', builtin: b, color }, { name: 'costume2', builtin: b, color, pose: 1 }];
const MABEL = two('cat', '#f59f18'), HOBBS = two('bear', '#b07a4a'), ROLLO = two('bunny', '#ffb0c8'), OTTO = two('dog', '#c8915a'), PICO = two('bird', '#4dabf7');
const HALL = (name = 'Village hall', opt) => ({ name, paint: 'hall', opt });
const DRUM = [{ name: 'drum', paint: 'drum' }, { name: 'drum hit', paint: 'drum', opt: true }];
const LAMP = [{ name: 'light off', paint: 'lamp' }, { name: 'light on', paint: 'lamp', opt: true }];
// the seven keys of the hall piano: note name, MIDI number, colour
export const KEYS = [['C', 60, '#ef4444'], ['D', 62, '#f59e0b'], ['E', 64, '#eab308'], ['F', 65, '#22c55e'], ['G', 67, '#14b8a6'], ['A', 69, '#3b82f6'], ['B', 71, '#a855f7']];
const keyCostumes = (n, col) => [false, true].map(down => ({ name: down ? 'pressed' : 'up', paint: 'pkey', opt: { col, down },
  texts: [{ t: n, z: 38, f: '#2b2240', x: -13, y: 40 + (down ? 8 : 0) }] }));
const keyScript = (n, midi) => [key(n.toLowerCase()), nextCos(), note(midi), nextCos()];

// ───────────────────────────── starters ─────────────────────────────
export const SPECS = {
  // 1 · explore: Mabel has three scripts, each started a different way. The drum and Hobbs have no code yet.
  'tc3a-1-meet': { backdrops: [HALL()], sprites: [
    { name: 'Mabel', costumes: MABEL, x: -300, y: -150, xml: xml([[flag(), move(100), wait(1), move(100)], [key('space'), nextCos()], [clicked(), sayFor('Hello! I am Mabel.', 2)]]) },
    { name: 'Hobbs', costumes: HOBBS, x: 300, y: -150 },
    { name: 'Drum', costumes: DRUM, x: 130, y: -190 }] },
  // 2 · each command has an outcome: Rollo stops short of the blue mat; Otto has only his starting place.
  'tc3a-2-places': { backdrops: [HALL('Village hall', { mats: 1 })], sprites: [
    { name: 'Rollo', costumes: ROLLO, x: -380, y: -170, xml: xml([[flag(), gotoXY(-380, -170), point(90), move(100)]]) },
    { name: 'Otto', costumes: OTTO, x: -380, y: -30, xml: xml([[flag(), gotoXY(-380, -30), point(90)]]) }] },
  // 3 · a program has a start: the drum's blocks are joined but have no event; Pico has an event but loose blocks.
  'tc3a-3-start': { backdrops: [HALL()], sprites: [
    { name: 'Drum', costumes: DRUM, x: 20, y: -190, xml: xml([[drumHit('bass'), drumHit('snare'), drumHit('bass'), drumHit('snare')]]) },
    { name: 'Pico', costumes: PICO, x: -300, y: -60, xml: xml([[clicked()], [setInst('flute')], [note(72)], [note(76)], [note(79)]]) },
    { name: 'Hobbs', costumes: HOBBS, x: 170, y: -150 },
    { name: 'Mabel', costumes: MABEL, x: 350, y: -150 }] },
  // 4 · order: the xylophone plays the five notes in a muddle; the guitar's blocks are loose.
  'tc3a-4-order': { backdrops: [HALL()], sprites: [
    { name: 'Xylophone', costumes: [{ name: 'xylophone', paint: 'xylo' }], x: -230, y: -170, xml: xml([[flag(), setInst('marimba'), note(64), note(60), note(67), note(62), note(65)]]) },
    { name: 'Guitar', costumes: [{ name: 'guitar', paint: 'guitar' }], x: 300, y: -130, xml: xml([[clicked()], [note(60)], [note(67)], [setInst('guitar')], [note(64)]]) },
    { name: 'Mabel', costumes: MABEL, x: 60, y: -150, xml: xml([[flag(), nextCos(), sayFor('Up the steps: C D E F G', 4)]]) }] },
  // 5 · looks: three sprites that only change costume when clicked, and two backdrops.
  'tc3a-5-looks': { backdrops: [HALL(), HALL('Concert', { concert: 1 })], sprites: [
    { name: 'Light', costumes: LAMP, x: 0, y: 14, xml: xml([[flag(), backdrop('Village hall')], [clicked(), nextCos()]]) },
    { name: 'Drum', costumes: DRUM, x: 250, y: -180, xml: xml([[clicked(), nextCos()]]) },
    { name: 'Rollo', costumes: ROLLO, x: -300, y: -150, xml: xml([[clicked(), nextCos()]]) }] },
  // 6 · the project: seven piano keys, two already coded (C and D), and Mabel to lead.
  'tc3a-6-piano': { backdrops: [HALL('Concert', { concert: 1, piano: 1 })], sprites: KEYS.map(([n, midi, col], i) => (
    { name: 'Key ' + n, costumes: keyCostumes(n, col), x: -270 + i * 90, y: -126, xml: i < 2 ? xml([keyScript(n, midi)]) : '' }))
    .concat([{ name: 'Mabel', costumes: MABEL, x: 300, y: 90 }]) }
};

// ───────────────────────────── the intended answers ─────────────────────────────
export const ANSWERS = {
  'tc3a-1-meet': { sprites: {
    Drum: xml([[clicked(), drumHit('snare', 0.25)]]),
    Hobbs: xml([[flag(), sayFor('One, two, three, four!', 2)]]) } },
  'tc3a-2-places': { sprites: {
    Rollo: xml([[flag(), gotoXY(-380, -170), point(90), move(150), wait(1), move(150)]]),
    Otto: xml([[flag(), gotoXY(-380, -30), point(90), move(500), turnR(90), move(140), turnL(90)]]) } },
  'tc3a-3-start': { sprites: {
    Drum: xml([[flag(), drumHit('bass'), drumHit('snare'), drumHit('bass'), drumHit('snare')]]),
    Pico: xml([[clicked(), setInst('flute'), note(72), note(76), note(79)]]),
    Mabel: xml([[key('space'), sayFor('Bravo, Hilltop Band!', 2), nextCos()]]) } },
  'tc3a-4-order': { sprites: {
    Xylophone: xml([[flag(), setInst('marimba'), note(60), note(62), note(64), note(65), note(67)]]),
    Guitar: xml([[clicked(), setInst('guitar'), note(67), note(64), note(60)]]) } },
  'tc3a-5-looks': { sprites: {
    Light: xml([[flag(), backdrop('Village hall')], [clicked(), nextCos(), nextBackdrop()]]),
    Drum: xml([[clicked(), nextCos(), drumHit('snare', 0.25), nextCos()]]),
    Rollo: xml([[clicked(), setInst('guitar'), nextCos(), move(40), note(64), nextCos(), move(40), note(67)]]) } },
  // the example project: every key coded the same way, and Mabel plays a tune when space is pressed
  'tc3a-6-piano': { sprites: Object.assign(Object.fromEntries(KEYS.map(([n, midi]) => ['Key ' + n, xml([keyScript(n, midi)])])), {
    Mabel: xml([[flag(), sayFor('Press C D E F G A B to play!', 3)],
      [key('space'), note(60), note(60), note(67), note(67), note(69), note(69), note(67, 1)]]) }) }
};

// ───────────────────────────── lesson 6: the success criteria, checked from the programs ─────────────────────────────
// programs = { sprite name: xml }. Returns [{text, ok}].
export function criteria(id, programs) {
  if (id !== 'tc3a-6-piano') return [];
  const all = Object.values(programs).map(x => x || ''), keys = Object.entries(programs).filter(([n]) => /^Key /.test(n)).map(([, x]) => x || '');
  const noteOf = x => (x.match(/type="st_play_note"[^>]*>\s*<field name="NOTE">(\d+)/) || [])[1];
  const scripts = x => x.split(/(?=<block type="st_when_)/), notes = sc => (sc.match(/type="st_play_note"/g) || []).length;
  return [
    { text: 'All seven keys have a script that starts with an event and plays a note', ok: keys.length === 7 && keys.every(x => /type="st_when_(key|clicked)"/.test(x) && /type="st_play_note"/.test(x)) },
    { text: 'Every key plays its own note (seven different notes)', ok: new Set(keys.map(noteOf).filter(Boolean)).size === 7 },
    { text: 'Every key changes how it looks while it plays', ok: keys.length === 7 && keys.every(x => /type="st_(next_costume|switch_costume|change_size|set_size|change_effect|set_effect)"/.test(x)) },
    { text: 'A tune: one script that plays four or more notes in a sequence', ok: all.some(x => scripts(x).some(sc => notes(sc) >= 4)) }];
}
