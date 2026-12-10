// Selection in quizzes — the Stage Lab unit that follows Teach Computing Year 5, Programming B (lessons/units/tc5b.js).
// One place for every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage drawings by the app's own
// vecRecord) and the intended answer or example (ANSWERS), so the starters (lessons/builds/tc5b-*.mjs → make-starters.mjs)
// and the test (tests/unit-tc5b.test.mjs) can never drift apart. This folder is not a lesson: make-starters.mjs only reads
// the *.mjs files directly in builds/.
//
// The cast: Quill the owl (the quizmaster of the school quiz club) and two contestants, Nettle the hedgehog and Pogo the frog.
// A spec: { backdrops: [{name, paint, opt, text?}], sprites: [{name, costumes, x, y, size?, xml?}], sel? }; positions are
// Stage block coordinates (0,0 in the middle, y up). An answer: { sprites: { <name>: xml } } — only the sprites pupils change.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// Costumes are drawn round (0, 0), the costume's centre, in stage pixels.
function owl(c, o) { // Quill: a brown owl in a quizmaster's cap and bow tie. o.cheer = wings up
  o = o || {};
  const el = (x, y, rx, ry, f, rot) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); };
  const tri = (a, b, d, e, g, h, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineTo(g, h); c.closePath(); c.fill(); };
  el(-16, 64, 13, 6, '#ff9900'); el(16, 64, 13, 6, '#ff9900');
  if (o.cheer) { el(-52, -14, 13, 34, '#6e4520', -0.7); el(52, -14, 13, 34, '#6e4520', 0.7); }
  else { el(-44, 16, 13, 34, '#6e4520', 0.2); el(44, 16, 13, 34, '#6e4520', -0.2); }
  el(0, 12, 44, 52, '#8a5a2b'); el(0, 26, 29, 35, '#f3dfb8');
  c.strokeStyle = '#d9b98a'; c.lineWidth = 3;
  [[-12, 16], [12, 16], [0, 30], [-12, 44], [12, 44]].forEach(p => { c.beginPath(); c.arc(p[0], p[1], 7, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); });
  tri(-36, -58, -40, -86, -14, -68, '#8a5a2b'); tri(36, -58, 40, -86, 14, -68, '#8a5a2b');
  el(0, -38, 44, 34, '#8a5a2b');
  el(-18, -38, 19, 19, '#f3dfb8'); el(18, -38, 19, 19, '#f3dfb8');
  el(-18, -38, 12, 12, '#ffffff'); el(18, -38, 12, 12, '#ffffff');
  el(-17, -37, 6, 6, '#2b2240'); el(19, -37, 6, 6, '#2b2240'); el(-15, -40, 2, 2, '#ffffff'); el(21, -40, 2, 2, '#ffffff');
  tri(-7, -30, 7, -30, 0, -14, '#ff9900');
  tri(-20, -12, -20, 6, 0, -3, '#d7263d'); tri(20, -12, 20, 6, 0, -3, '#d7263d'); el(0, -3, 5, 5, '#a81c2e');
  c.fillStyle = '#2b2240'; c.beginPath(); c.moveTo(-36, -76); c.lineTo(0, -90); c.lineTo(36, -76); c.lineTo(0, -62); c.closePath(); c.fill();
  c.fillRect(-18, -72, 36, 9);
  c.strokeStyle = '#ffcc33'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -76); c.lineTo(30, -72); c.lineTo(30, -56); c.stroke();
  el(30, -54, 4, 5, '#ffcc33');
}
function hedgehog(c) { // Nettle: a hedgehog with a spiky back and a cream face
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  c.fillStyle = '#5a3d26';
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (1 + i / 12), a1 = a - 0.16, a2 = a + 0.16, R = 44, T = 66;
    c.beginPath(); c.moveTo(Math.cos(a1) * R, 12 + Math.sin(a1) * R * 0.9); c.lineTo(Math.cos(a) * T, 12 + Math.sin(a) * T * 0.9); c.lineTo(Math.cos(a2) * R, 12 + Math.sin(a2) * R * 0.9); c.closePath(); c.fill();
  }
  el(0, 12, 52, 44, '#6b4a2f');
  c.fillStyle = '#5a3d26';
  [[-30, -8], [-10, -20], [12, -20], [32, -8], [0, -6]].forEach(p => { c.beginPath(); c.moveTo(p[0] - 6, p[1] + 6); c.lineTo(p[0], p[1] - 8); c.lineTo(p[0] + 6, p[1] + 6); c.closePath(); c.fill(); });
  el(-22, 54, 13, 7, '#e8b98a'); el(22, 54, 13, 7, '#e8b98a');
  el(0, 26, 34, 28, '#f0d2a8');
  el(-34, 8, 8, 8, '#e8b98a'); el(34, 8, 8, 8, '#e8b98a');
  el(-13, 18, 5, 6, '#2b2240'); el(13, 18, 5, 6, '#2b2240'); el(-11, 16, 2, 2, '#ffffff'); el(15, 16, 2, 2, '#ffffff');
  el(-22, 32, 6, 4, '#f4a6a6'); el(22, 32, 6, 4, '#f4a6a6');
  el(0, 30, 6, 5, '#2b2240');
  c.strokeStyle = '#2b2240'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(0, 34, 9, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
}
function frog(c) { // Pogo: a green frog with eyes on top
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  el(-30, 46, 16, 7, '#388e3c'); el(30, 46, 16, 7, '#388e3c');
  el(-40, 24, 10, 20, '#43a047'); el(40, 24, 10, 20, '#43a047');
  el(0, 14, 44, 36, '#4caf50'); el(0, 26, 29, 21, '#c8e6a0');
  el(-22, -22, 17, 17, '#4caf50'); el(22, -22, 17, 17, '#4caf50');
  el(-22, -24, 11, 11, '#ffffff'); el(22, -24, 11, 11, '#ffffff');
  el(-21, -23, 5, 6, '#2b2240'); el(23, -23, 5, 6, '#2b2240'); el(-19, -26, 2, 2, '#ffffff'); el(25, -26, 2, 2, '#ffffff');
  c.strokeStyle = '#1b5e20'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(0, -2, 24, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  el(-30, 8, 5, 3, '#f4a6a6'); el(30, 8, 5, 3, '#f4a6a6');
}
// The quiz club's room: a wall with bunting and a banner, a wooden floor, Quill's desk and two buzzer stands. opt: over (lights down)
function hall(c, o) {
  o = o || {};
  const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  c.fillStyle = o.over ? lg(0, 0, 0, 400, '#10172b', '#1c2745') : lg(0, 0, 0, 400, '#27406e', '#3f66a3'); c.fillRect(0, 0, 960, 400);
  if (!o.over) {
    c.fillStyle = 'rgba(255,244,190,0.13)';
    [[200, 240], [480, 480], [760, 720]].forEach(p => { c.beginPath(); c.moveTo(p[0] - 20, 0); c.lineTo(p[0] + 20, 0); c.lineTo(p[1] + 110, 400); c.lineTo(p[1] - 110, 400); c.closePath(); c.fill(); });
  }
  const flags = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2'];
  c.strokeStyle = o.over ? '#5a6688' : '#f1f3f5'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 12); c.lineTo(960, 12); c.stroke();
  for (let i = 0; i < 16; i++) { c.fillStyle = flags[i % 5]; c.globalAlpha = o.over ? 0.45 : 1; c.beginPath(); c.moveTo(8 + i * 60, 12); c.lineTo(52 + i * 60, 12); c.lineTo(30 + i * 60, 44); c.closePath(); c.fill(); }
  c.globalAlpha = 1;
  c.fillStyle = '#1b2440'; c.beginPath(); c.roundRect(294, 60, 372, 84, 14); c.fill();
  c.fillStyle = o.over ? '#8d7a3a' : '#ffcc33'; c.beginPath(); c.roundRect(300, 66, 360, 72, 10); c.fill();
  c.fillStyle = o.over ? lg(0, 400, 0, 576, '#5a4026', '#3b2916') : lg(0, 400, 0, 576, '#c08a52', '#99683a'); c.fillRect(0, 400, 960, 176);
  c.fillStyle = o.over ? '#2b1d0f' : '#7a4f27'; c.fillRect(0, 396, 960, 8);
  c.strokeStyle = 'rgba(60,35,10,0.25)'; c.lineWidth = 2;
  for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, 400 + i * 44); c.lineTo(960, 400 + i * 44); c.stroke(); }
  // Quill's desk
  c.fillStyle = '#5b3716'; c.beginPath(); c.roundRect(390, 330, 180, 130, 10); c.fill();
  c.fillStyle = '#7a4a22'; c.beginPath(); c.roundRect(380, 322, 200, 20, 8); c.fill();
  c.fillStyle = '#ffcc33'; c.beginPath(); c.arc(480, 400, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#5b3716'; c.beginPath(); c.arc(480, 400, 26, 0, Math.PI * 2); c.fill();
  // two buzzer stands, red on the left and blue on the right
  [[220, '#e03131', '#ff8787'], [740, '#1c7ed6', '#74c0fc']].forEach(p => {
    c.fillStyle = '#343a40'; c.beginPath(); c.roundRect(p[0] - 70, 392, 140, 120, 10); c.fill();
    c.fillStyle = '#495057'; c.beginPath(); c.roundRect(p[0] - 78, 382, 156, 18, 8); c.fill();
    c.fillStyle = '#212529'; c.beginPath(); c.ellipse(p[0], 452, 40, 14, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = p[1]; c.beginPath(); c.arc(p[0], 450, 30, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = p[2]; c.beginPath(); c.ellipse(p[0] - 10, 434, 9, 5, 0, 0, Math.PI * 2); c.fill();
  });
}
// The school corridors as a maze, in four flat colours so "touching colour" can tell them apart:
// floor #ffffcc · walls #333399 · the quiz club door #ffcc00 · spilt ink #000000
function maze(c) {
  c.fillStyle = '#ffffcc'; c.fillRect(0, 0, 960, 576);
  c.fillStyle = '#333399';
  c.fillRect(0, 0, 960, 20); c.fillRect(0, 556, 960, 20); c.fillRect(0, 0, 20, 576); c.fillRect(940, 0, 20, 576);
  c.fillRect(0, 180, 700, 20); c.fillRect(260, 370, 700, 20);
  c.fillRect(380, 20, 20, 70); c.fillRect(560, 110, 20, 70); c.fillRect(640, 390, 20, 80);
  c.fillStyle = '#000000'; c.beginPath(); c.ellipse(480, 242, 44, 34, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(520, 262, 16, 12, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(440, 222, 12, 10, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffcc00'; c.fillRect(840, 430, 100, 126);
}
export const PAINTS = { owl: owl.toString(), hedgehog: hedgehog.toString(), frog: frog.toString(), hall: hall.toString(), maze: maze.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc5b-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks2');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => {
    const v = { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) };
    (b.text || []).forEach(t => v.shapes.push({ k: 'text', t: t.t, z: t.z, fo: 0, f: t.f, m: [1, 0, 0, 1, t.x - 480, t.y - 288] }));
    return { name: b.name, vec: v };
  };
  const co = c => ({ name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } });
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = CW / 2 + d.x; s.y = CH / 2 - d.y; s.xml = d.xml || ''; s.ks1 = [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#27406e';
  stageState.vars = []; stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc5b spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── Blockly XML, written compactly (as in theatre/theatre.mjs) ─────────────────────────────
// blk(type, fields, values, statements): values {NAME: number | blk(...)}; statements {NAME: [blk, …]}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const blk = (t, f, v, s) => ({ t, f: f || {}, v: v || {}, s: s || {} });
const valXml = x => typeof x === 'number' ? `<shadow type="math_number"><field name="NUM">${x}</field></shadow>` : one(x, []);
function one(b, rest) {
  let s = `<block type="${b.t}">`;
  for (const [k, x] of Object.entries(b.f)) s += `<field name="${k}">${esc(x)}</field>`;
  for (const [k, x] of Object.entries(b.v)) s += `<value name="${k}">${valXml(x)}</value>`;
  for (const [k, x] of Object.entries(b.s)) s += `<statement name="${k}">${seq(x)}</statement>`;
  return s + (rest.length ? `<next>${seq(rest)}</next>` : '') + '</block>';
}
const seq = arr => arr.length ? one(arr[0], arr.slice(1)) : '';
const depth = sc => sc.reduce((a, b) => a + 1 + Object.values(b.s).reduce((m, x) => m + depth(x) + 1, 0), 0);
// a sprite's program: scripts = [[hat or loose block, …blocks], …]
export function xml(scripts) {
  let y = 20;
  const tops = scripts.map(sc => { const s = seq(sc).replace(/^<block type="([^"]+)">/, `<block type="$1" x="20" y="${y}">`); y += 50 + 32 * depth(sc); return s; });
  return `<xml xmlns="https://developers.google.com/blockly/xml">${tops.join('')}</xml>`;
}
// the blocks the unit uses
const flag = () => blk('st_when_flag'), clicked = () => blk('st_when_clicked');
const sayFor = (txt, secs) => blk('st_say_secs', { TXT: txt, SECS: secs }), say = txt => blk('st_say', { TXT: txt }), think = txt => blk('st_think', { TXT: txt });
const wait = n => blk('st_wait', { N: n }), gotoXY = (x, y) => blk('st_goto_xy', { X: x, Y: y });
const chX = n => blk('st_change_x', { N: n }), chY = n => blk('st_change_y', { N: n });
const forever = body => blk('st_forever', {}, {}, { DO: body });
const iff = (cond, body) => blk('st_if', {}, { COND: cond }, { DO: body }), ifElse = (cond, a, b) => blk('st_if_else', {}, { COND: cond }, { DO: a, ELSE: b });
const text = t => blk('text', { TEXT: t }), answer = () => blk('st_answer');
const answerIs = t => blk('logic_compare', { OP: 'EQ' }, { A: answer(), B: text(t) });
const or = (a, b) => blk('logic_operation', { OP: 'OR' }, { A: a, B: b });
const keyDown = k => blk('st_key_pressed', { KEY: k }), onColour = hex => blk('st_touching_color', { COLOR: hex });
const ask = q => blk('st_ask', { Q: q }), sound = n => blk('st_play_sound', { SND: n });
const backdrop = n => blk('st_switch_backdrop', { BD: n }), setSize = n => blk('st_set_size', { N: n }), chSize = n => blk('st_change_size', { N: n });

// ───────────────────────────── cast, backdrops, colours ─────────────────────────────
const QUILL = [{ name: 'Quill', paint: 'owl' }, { name: 'Quill cheers', paint: 'owl', opt: { cheer: 1 } }];
const NETTLE = [{ name: 'Nettle', paint: 'hedgehog' }], POGO = [{ name: 'Pogo', paint: 'frog' }];
const HALL = { name: 'Quiz hall', paint: 'hall', text: [{ t: 'QUIZ CLUB', z: 46, f: '#1b2440', x: 356, y: 78 }] };
const OVER = { name: 'Quiz over', paint: 'hall', opt: { over: 1 }, text: [{ t: 'SEE YOU NEXT WEEK', z: 28, f: '#1b2440', x: 338, y: 88 }] };
const MAZE = { name: 'School corridors', paint: 'maze', text: [{ t: 'START', z: 20, f: '#999999', x: 34, y: 30 }, { t: 'QUIZ CLUB', z: 15, f: '#663300', x: 848, y: 436 }] };
export const WALL = '#333399', DOOR = '#ffcc00', INK = '#000000', START = [-420, 190];
// where the three stand in the quiz hall
const atDesk = { x: 0, y: 28 }, atLeft = { x: -260, y: -40 }, atRight = { x: 260, y: -44 };
const cast = (quill, nettle, pogo) => [
  { name: 'Quill', costumes: QUILL, ...atDesk, xml: quill || '' },
  { name: 'Nettle', costumes: NETTLE, ...atLeft, xml: nettle || '' },
  { name: 'Pogo', costumes: POGO, ...atRight, xml: pogo || '' }];

// lesson 1: Pogo's corridor program. In the starter the two colour conditions are the wrong way round (a wall cheers,
// the door sends him back) and nothing checks the ink; the answer swaps them and adds the ink condition.
const steer = () => [flag(), gotoXY(...START), forever([
  iff(keyDown('right'), [chX(5)]), iff(keyDown('left'), [chX(-5)]), iff(keyDown('up'), [chY(5)]), iff(keyDown('down'), [chY(-5)])])];
const corridors = fixed => xml([steer(),
  [flag(), forever([iff(onColour(fixed ? WALL : DOOR), [gotoXY(...START)])].concat(fixed ? [iff(onColour(INK), [gotoXY(...START)])] : []))],
  [flag(), forever([iff(onColour(fixed ? DOOR : WALL), [sayFor('You found quiz club!', 2)])])]]);

// lessons 4–6: the space quiz. Q = [question, right answer, said if right, said if wrong]
export const SPACE = [
  ['Is the Sun a star? (yes or no)', 'yes', 'Correct! The Sun is our nearest star.', 'Not quite. The Sun is a star.'],
  ['Is the Moon bigger than the Earth? (yes or no)', 'no', 'Correct! The Earth is much bigger.', 'Not quite. The Moon is smaller than the Earth.'],
  ['Is Mars called the red planet? (yes or no)', 'yes', 'Correct! Mars looks red.', 'Not quite. Mars is the red planet.']];
const WELCOME = 'Welcome to my quiz about space.', BYE = 'Thank you for playing my quiz.';
const cap = w => w[0].toUpperCase() + w.slice(1);

// ───────────────────────────── starters ─────────────────────────────
export const SPECS = {
  // 1 Exploring conditions: a ready program full of conditions; two of them are joined to the wrong actions.
  'tc5b-1-corridors': { backdrops: [MAZE], sel: 0, sprites: [
    { name: 'Pogo', costumes: POGO, size: 40, x: START[0], y: START[1], xml: corridors(false) },
    { name: 'Quill', costumes: QUILL, size: 40, x: 410, y: -212, xml: xml([[flag(), sayFor('Find your way to quiz club!', 3)]]) }] },
  // 2 Selecting outcomes: Nettle's if is only checked once (the forever is lying loose); Pogo has no program yet.
  'tc5b-2-buzzers': { backdrops: [HALL], sel: 0, sprites: cast(
    xml([[flag(), sayFor('Fingers on buzzers!', 2)]]),
    xml([[flag(), iff(keyDown('a'), [say('Buzz!')])], [forever([])]]),
    xml([[flag()]])) },
  // 3 Asking questions: Nettle shows a finished ask + if then else; Quill asks but gives everyone the same reply.
  'tc5b-3-question': { backdrops: [HALL], sel: 0, sprites: cast(
    xml([[clicked(), ask('Is a spider an insect? (yes or no)'), sayFor('Thank you for your answer.', 2)]]),
    xml([[clicked(), ask('Shall I jump? (yes or no)'), ifElse(answerIs('yes'), [chY(60), wait(0.4), chY(-60)], [sayFor('OK, I will keep still.', 2)])]]),
    '') },
  // 4 Designing a quiz: the frame of one question, waiting for the pupil's design.
  'tc5b-4-design': { backdrops: [HALL], sel: 0, sprites: cast(
    xml([[flag(), sayFor('Welcome to my quiz about …', 2), ask('…'), ifElse(answerIs('…'), [], [])]])) },
  // 5 Testing a quiz: question 1 is built but was never tested. The two outcomes are in the wrong branches.
  'tc5b-5-testing': { backdrops: [HALL], sel: 0, sprites: cast(
    xml([[flag(), sayFor(WELCOME, 2), ask(SPACE[0][0]), ifElse(answerIs(SPACE[0][1]), [sayFor(SPACE[0][3], 2), sound('boing')], [sayFor(SPACE[0][2], 2), sound('coin')])]])) },
  // 6 Evaluating a quiz: a whole quiz that works, but only for "yes"/"no" typed exactly, and it leaves a mess for the next player.
  'tc5b-6-improve': { backdrops: [HALL, OVER], sel: 0, sprites: cast(
    xml([[flag(), sayFor(WELCOME, 2)].concat(
      SPACE.flatMap(q => [ask(q[0]), ifElse(answerIs(q[1]), [sayFor(q[2], 2)], [sayFor(q[3], 2), chSize(-20)])]),
      [sayFor(BYE, 2), backdrop('Quiz over')])])) }
};

// ───────────────────────────── the intended answers (lessons 4–6: an example that meets the criteria) ─────────────────────────────
export const ANSWERS = {
  'tc5b-1-corridors': { sprites: { Pogo: corridors(true) } },
  'tc5b-2-buzzers': { sprites: {
    Nettle: xml([[flag(), forever([ifElse(keyDown('a'), [say('Buzz!')], [think('Hmm…')])])]]),
    Pogo: xml([[flag(), forever([ifElse(keyDown('l'), [setSize(130)], [setSize(100)])])]]) } },
  'tc5b-3-question': { sprites: { Quill: xml([[clicked(), ask('Is a spider an insect? (yes or no)'),
    ifElse(answerIs('no'), [sayFor('Correct! A spider has eight legs.', 2)], [sayFor('Not this time. An insect has six legs. A spider has eight.', 2)])]]) } },
  'tc5b-4-design': { sprites: { Quill: xml([[flag(), sayFor(WELCOME, 2), ask(SPACE[0][0]),
    ifElse(answerIs(SPACE[0][1]), [sayFor(SPACE[0][2], 2), sound('coin')], [sayFor(SPACE[0][3], 2), sound('boing')])]]) } },
  'tc5b-5-testing': { sprites: { Quill: xml([[flag(), sayFor(WELCOME, 2)].concat(
    SPACE.flatMap(q => [ask(q[0]), ifElse(answerIs(q[1]), [sayFor(q[2], 2), sound('coin')], [sayFor(q[3], 2), sound('boing')])]),
    [sayFor(BYE, 2)])]) } },
  'tc5b-6-improve': { sprites: { Quill: xml([[flag(), backdrop('Quiz hall'), setSize(100), blk('st_set_score', { N: 0 }), sayFor(WELCOME, 2)].concat(
    SPACE.flatMap(q => [ask(q[0]), ifElse(or(answerIs(q[1]), answerIs(cap(q[1]))),
      [sayFor(q[2], 2), blk('st_change_score', { N: 1 })], [sayFor(q[3], 2), chSize(-20)])]),
    [sayFor(BYE, 2), backdrop('Quiz over')])]) } }
};

// ───────────────────────────── lessons 4–6: the success criteria, checked from the programs ─────────────────────────────
// A small reader for the Blockly XML the Stage Lab saves: → top-level scripts, each an array of
// { t: type, f: {field: text}, v: {input: block}, s: {statement: [blocks]} }.
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
export function readXml(src) {
  const root = { tag: 'root', a: {}, kids: [], text: '' }, stack = [root];
  (src || '').replace(/<(\/?)([\w:]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>|([^<]+)/g, (m, close, tag, attrs, self, txt) => {
    const top = stack[stack.length - 1];
    if (txt !== undefined) { top.text += txt; return ''; }
    if (close) { stack.pop(); return ''; }
    const n = { tag, a: {}, kids: [], text: '' };
    (attrs || '').replace(/([\w:-]+)="([^"]*)"/g, (q, k, v) => { n.a[k] = unesc(v); return ''; });
    top.kids.push(n); if (!self) stack.push(n);
    return '';
  });
  const block = n => {
    const b = { t: n.a.type, f: {}, v: {}, s: {} };
    for (const k of n.kids) {
      if (k.tag === 'field') b.f[k.a.name] = unesc(k.text);
      else if (k.tag === 'value') { const c = k.kids.find(x => x.tag === 'block') || k.kids.find(x => x.tag === 'shadow'); if (c) b.v[k.a.name] = block(c); }
      else if (k.tag === 'statement') { const c = k.kids.find(x => x.tag === 'block'); b.s[k.a.name] = c ? chain(c) : []; }
    }
    // say / think / ask hold their words in a text block plugged into the TXT / Q slot (older XML: a field of that name).
    // Read both the same way: f.TXT / f.Q = the typed words (every typed part, if a join block is plugged in).
    const slot = /^st_(say|say_secs|think|think_secs)$/.test(b.t) ? 'TXT' : b.t === 'st_ask' ? 'Q' : '';
    if (slot && b.f[slot] === undefined && b.v[slot]) { const words = x => [x.t === 'text' ? (x.f.TEXT || '') : '', ...Object.values(x.v).map(words)].join(''); b.f[slot] = words(b.v[slot]); }
    return b;
  };
  const chain = n => { const out = []; while (n) { out.push(block(n)); const nx = n.kids.find(x => x.tag === 'next'); n = nx && nx.kids.find(x => x.tag === 'block'); } return out; };
  const x = root.kids.find(k => k.tag === 'xml');
  return x ? x.kids.filter(k => k.tag === 'block').map(chain) : [];
}
const deep = bs => bs.flatMap(b => [b, ...deep(Object.values(b.v)), ...deep(Object.values(b.s).flat())]);
const blank = t => !t || /…|\.\.\./.test(t) || !t.trim();
const isSay = b => !!b && /^st_(say|say_secs|think|think_secs)$/.test(b.t);
const usesAnswer = cond => !!cond && deep([cond]).some(b => b.t === 'st_answer');
// "answer = a word": the comparison has the answer on one side and a typed word on the other
const checksWord = cond => !!cond && deep([cond]).some(b => b.t === 'logic_compare' && ['A', 'B'].some(k => b.v[k] && b.v[k].t === 'st_answer') && ['A', 'B'].some(k => b.v[k] && b.v[k].t === 'text' && !blank(b.v[k].f.TEXT)));
const twoOutcomes = b => (b.s.DO || []).length > 0 && (b.s.ELSE || []).length > 0 && JSON.stringify(b.s.DO) !== JSON.stringify(b.s.ELSE);
export function criteria(id, programs) {
  const scripts = Object.values(programs).flatMap(readXml), all = deep(scripts.flat());
  const flags = scripts.filter(sc => sc[0] && sc[0].t === 'st_when_flag'), asks = all.filter(b => b.t === 'st_ask'), ifs = all.filter(b => b.t === 'st_if_else');
  const firstAsk = sc => { const i = sc.findIndex(b => b.t === 'st_ask'); return i < 0 ? sc.length : i; };
  if (id === 'tc5b-4-design') return [
    { text: 'The quiz says what it is about before the first question', ok: flags.some(sc => sc.slice(1, firstAsk(sc)).some(b => isSay(b) && !blank(b.f.TXT) && b.f.TXT.length >= 12)) },
    { text: 'A question is typed into the ask block', ok: asks.some(b => !blank(b.f.Q) && b.f.Q.length >= 8) },
    { text: 'The condition compares the answer with the right word', ok: ifs.some(b => checksWord(b.v.COND)) },
    { text: 'Then and else have different outcomes', ok: ifs.some(twoOutcomes) }];
  if (id === 'tc5b-5-testing') return [
    { text: 'Three questions or more', ok: asks.filter(b => !blank(b.f.Q)).length >= 3 },
    { text: 'Every question has an if then else that checks the answer', ok: asks.length >= 1 && ifs.filter(b => checksWord(b.v.COND)).length >= asks.length },
    { text: 'Every if then else has two different outcomes', ok: ifs.length >= 1 && ifs.every(twoOutcomes) },
    { text: 'A welcome at the start and a goodbye at the end', ok: flags.some(sc => sc.length >= 4 && isSay(sc[1]) && isSay(sc[sc.length - 1]) && asks.length >= 1) }];
  if (id === 'tc5b-6-improve') return [
    { text: 'Setup code before the first question puts the backdrop and the size back', ok: flags.some(sc => { const pre = sc.slice(1, firstAsk(sc)); return asks.length >= 1 && pre.some(b => b.t === 'st_switch_backdrop') && pre.some(b => b.t === 'st_set_size'); }) },
    { text: 'A condition uses or to accept two spellings of the answer', ok: ifs.some(b => { const c = b.v.COND; return !!c && deep([c]).some(o => o.t === 'logic_operation' && o.f.OP === 'OR' && usesAnswer(o.v.A) && usesAnswer(o.v.B)); }) },
    { text: 'The quiz keeps a score', ok: ifs.some(b => deep(b.s.DO || []).some(x => x.t === 'st_change_score' || x.t === 'math_change')) },
    { text: 'Three questions, each with two different outcomes', ok: asks.length >= 3 && ifs.length >= 3 && ifs.every(twoOutcomes) }];
  return [];
}
