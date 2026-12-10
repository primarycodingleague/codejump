// Variables in games — the Stage Lab unit that follows the Teach Computing Curriculum's Year 6 "Programming A: Variables in
// games" lesson by lesson (lessons/units/tc6a.js). One place for every lesson's starter (SPECS), its pictures (PAINTS, drawn
// into editable Stage drawings by the app's own vecRecord), the intended answer or example (ANSWERS) and the project
// success criteria, so the starters (lessons/builds/tc6a-*.mjs → make-starters.mjs) and the test (tests/unit-tc6a.test.mjs)
// can never drift apart. This folder is not a lesson: make-starters.mjs only reads the *.mjs files directly in builds/.
//
// Our own setting: sports day at school, and the games stall at the edge of the field. Hattie the bunny runs the stall,
// Fitz the robot keeps the scoreboard and Skip the dog runs the relay.
// A spec: { backdrops: [{name, paint, opt, texts?}], sprites: [{name, costumes, x, y, size?, xml?}], vars?, sel? }.
// Positions are Stage block coordinates (0,0 in the middle, y up, like "go to x … y …").
// An answer: { sprites: { <sprite name>: xml }, vars? } — only the sprites the pupils change.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// The school field on sports day: sky, hedge, grass, a running track and bunting. opt: board (a big scoreboard) | stall
function field(c, o) {
  o = o || {};
  const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  c.fillStyle = lg(0, 0, 0, 300, '#8fd3ff', '#dff3ff'); c.fillRect(0, 0, 960, 300);
  c.fillStyle = '#ffe066'; c.beginPath(); c.arc(850, 80, 38, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff';
  for (const [x, y] of [[150, 90], [560, 60]]) { c.beginPath(); c.ellipse(x, y, 46, 18, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 34, y + 8, 38, 15, 0, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#4f9d4a'; for (let x = -20; x < 980; x += 80) { c.beginPath(); c.ellipse(x + 40, 262, 56, 34, 0, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = lg(0, 250, 0, 576, '#7fcf6a', '#4fae4b'); c.fillRect(0, 250, 960, 326);
  // the running track
  c.fillStyle = '#c9623f'; c.fillRect(0, 372, 960, 120);
  c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) c.fillRect(0, 372 + k * 39, 960, 3);
  c.fillStyle = 'rgba(255,255,255,0.18)'; for (let x = 30; x < 960; x += 120) c.fillRect(x, 300, 60, 4);
  // bunting across the top
  const cols = ['#e03131', '#1c7ed6', '#f59f00', '#2f9e44', '#ae3ec9'];
  for (let k = 0; k < 16; k++) {
    const x = k * 60, y = 18 + Math.sin((k + 0.5) / 16 * Math.PI) * 16;
    c.fillStyle = cols[k % 5]; c.beginPath(); c.moveTo(x + 6, y); c.lineTo(x + 54, y); c.lineTo(x + 30, y + 36); c.closePath(); c.fill();
  }
  if (!o.board) { c.fillStyle = '#2b2d42'; c.beginPath(); c.roundRect(368, 56, 224, 44, 10); c.fill(); } // the banner behind the SPORTS DAY sign
  if (o.stall) { // Hattie's games stall on the left
    c.fillStyle = '#8b5a2b'; c.fillRect(40, 250, 10, 130); c.fillRect(250, 250, 10, 130);
    c.fillStyle = '#b9824c'; c.fillRect(30, 330, 240, 60);
    c.fillStyle = '#9a6a3a'; c.fillRect(30, 330, 240, 10);
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#e03131'; c.beginPath(); c.moveTo(24 + k * 42, 200); c.lineTo(66 + k * 42, 200); c.lineTo(66 + k * 42, 250); c.quadraticCurveTo(45 + k * 42, 268, 24 + k * 42, 250); c.closePath(); c.fill(); }
  }
  if (o.board) { // the scoreboard: a red half and a blue half
    c.fillStyle = '#6b4a2b'; c.fillRect(250, 300, 14, 80); c.fillRect(696, 300, 14, 80);
    c.fillStyle = '#2b2d42'; c.beginPath(); c.roundRect(200, 110, 560, 200, 14); c.fill();
    c.fillStyle = '#c92a2a'; c.beginPath(); c.roundRect(216, 126, 256, 168, 8); c.fill();
    c.fillStyle = '#1864ab'; c.beginPath(); c.roundRect(488, 126, 256, 168, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(216, 176, 256, 4); c.fillRect(488, 176, 256, 4);
  }
}
// Costumes are drawn round (0, 0), the costume's centre, in stage pixels.
function beanbag(c, col) {
  c.fillStyle = col || '#e8590c'; c.beginPath(); c.roundRect(-24, -20, 48, 40, 12); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.28)'; c.beginPath(); c.ellipse(-8, -8, 10, 6, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.22)'; for (let k = 0; k < 5; k++) c.fillRect(-18 + k * 8, 12, 4, 2);
  c.fillStyle = 'rgba(0,0,0,0.22)'; for (let k = 0; k < 5; k++) c.fillRect(-18 + k * 8, -15, 4, 2);
}
function hoop(c) {
  c.strokeStyle = '#ae3ec9'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#f783ff'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 32, Math.PI * 1.1, Math.PI * 1.6); c.stroke();
  c.fillStyle = '#ffd43b'; for (const a of [0, 1.57, 3.14, 4.71]) { c.beginPath(); c.arc(Math.cos(a) * 30, Math.sin(a) * 30, 5, 0, Math.PI * 2); c.fill(); }
}
function cone(c) {
  c.fillStyle = '#d9480f'; c.beginPath(); c.roundRect(-30, 20, 60, 12, 4); c.fill();
  c.fillStyle = '#fd7e14'; c.beginPath(); c.moveTo(-22, 22); c.lineTo(-6, -32); c.lineTo(6, -32); c.lineTo(22, 22); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-15, 0); c.lineTo(15, 0); c.lineTo(18, 10); c.lineTo(-18, 10); c.closePath(); c.fill();
}
function bucket(c) {
  c.strokeStyle = '#495057'; c.lineWidth = 4; c.beginPath(); c.arc(0, -22, 36, Math.PI, Math.PI * 2); c.stroke();
  c.fillStyle = '#1c7ed6'; c.beginPath(); c.moveTo(-44, -24); c.lineTo(44, -24); c.lineTo(32, 36); c.lineTo(-32, 36); c.closePath(); c.fill();
  c.fillStyle = '#4dabf7'; c.beginPath(); c.roundRect(-48, -30, 96, 14, 6); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.moveTo(-30, -10); c.lineTo(-18, -10); c.lineTo(-14, 28); c.lineTo(-24, 28); c.closePath(); c.fill();
}
function medal(c) {
  c.fillStyle = '#e03131'; c.beginPath(); c.moveTo(-22, -36); c.lineTo(-8, -36); c.lineTo(4, -6); c.lineTo(-8, -2); c.closePath(); c.fill();
  c.fillStyle = '#1c7ed6'; c.beginPath(); c.moveTo(22, -36); c.lineTo(8, -36); c.lineTo(-4, -6); c.lineTo(8, -2); c.closePath(); c.fill();
  c.fillStyle = '#f59f00'; c.beginPath(); c.arc(0, 12, 24, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(0, 12, 18, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f59f00'; c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 5 : 12; c[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, 12 + Math.sin(a) * r); }
  c.closePath(); c.fill();
}
function sponge(c) {
  c.fillStyle = '#ffe066'; c.beginPath(); c.roundRect(-30, -22, 60, 40, 10); c.fill();
  c.fillStyle = '#f2c230'; for (const [x, y, r] of [[-14, -8, 5], [6, -10, 4], [16, 4, 5], [-4, 6, 4], [-20, 8, 3]]) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#339af0'; for (const [x, y] of [[-18, 26], [2, 30], [20, 26]]) { c.beginPath(); c.moveTo(x, y - 8); c.quadraticCurveTo(x + 7, y + 4, x, y + 6); c.quadraticCurveTo(x - 7, y + 4, x, y - 8); c.closePath(); c.fill(); }
}
function rosette(c, col) {
  const main = col === 'blue' ? '#1c7ed6' : '#e03131', lite = col === 'blue' ? '#74c0fc' : '#ff8787';
  c.fillStyle = main; c.beginPath(); c.moveTo(-16, 10); c.lineTo(-24, 58); c.lineTo(-10, 48); c.lineTo(-2, 60); c.lineTo(0, 10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(16, 10); c.lineTo(24, 58); c.lineTo(10, 48); c.lineTo(2, 60); c.lineTo(0, 10); c.closePath(); c.fill();
  c.fillStyle = lite; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; c.beginPath(); c.arc(Math.cos(a) * 30, -8 + Math.sin(a) * 30, 11, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = main; c.beginPath(); c.arc(0, -8, 30, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, -8, 17, 0, Math.PI * 2); c.fill();
  c.fillStyle = main; c.beginPath(); c.arc(0, -8, 7, 0, Math.PI * 2); c.fill();
}
function whistle(c) {
  c.strokeStyle = '#868e96'; c.lineWidth = 4; c.beginPath(); c.arc(-30, -22, 10, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#f59f00'; c.beginPath(); c.roundRect(-6, -24, 44, 18, 4); c.fill();
  c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(-8, 0, 26, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f59f00'; c.beginPath(); c.arc(-8, 0, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3b3b3b'; c.fillRect(8, -24, 12, 7);
}
function baton(c) {
  c.save(); c.rotate(-0.7);
  c.fillStyle = '#f03e3e'; c.beginPath(); c.roundRect(-34, -9, 68, 18, 9); c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(-18, -9, 10, 18); c.fillRect(8, -9, 10, 18);
  c.restore();
  c.fillStyle = '#ffd43b'; c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 4 : 9; c[k ? 'lineTo' : 'moveTo'](22 + Math.cos(a) * r, -22 + Math.sin(a) * r); }
  c.closePath(); c.fill();
}
export const PAINTS = Object.fromEntries(Object.entries({ field, beanbag, hoop, cone, bucket, medal, sponge, rosette, whistle, baton }).map(([k, f]) => [k, f.toString()]));

// ───────────────────────────── the build (runs in the page; used by every tc6a-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks2');
  const P = k => (0, eval)('(' + paints[k] + ')');
  const bd = b => {
    const v = { w: 960, h: 576, shapes: vecRecord(c => P(b.paint)(c, b.opt), [1, 0, 0, 1, -480, -288]) };
    (b.texts || []).forEach(t => v.shapes.push({ k: 'text', t: t.t, z: t.z || 26, fo: 0, f: t.f || '#ffffff', m: [1, 0, 0, 1, t.x, t.y] }));
    return { name: b.name, vec: v };
  };
  const co = c => c.paint ? { name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => P(c.paint)(x, c.opt)) } } : Object.assign({}, c);
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 100; s.dir = 90; s.visible = true;
    s.x = CW / 2 + d.x; s.y = CH / 2 - d.y; s.xml = d.xml || ''; s.ks1 = [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#7fcf6a';
  stageState.vars = (spec.vars || []).slice(); stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc6a spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── Blockly XML, written compactly ─────────────────────────────
// blk(type, fields, values, statements): fields {NAME: value | {v: name, id} (a variable)};
// values {NAME: number | {t: 'text'} | blk(...)}; statements {NAME: [blk, …]}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const blk = (t, f, v, s) => ({ t, f: f || {}, v: v || {}, s: s || {} });
const fieldXml = (k, x) => x && typeof x === 'object' ? `<field name="${k}" id="${x.id}">${esc(x.v)}</field>` : `<field name="${k}">${esc(x)}</field>`;
const valXml = x => typeof x === 'number' ? `<shadow type="math_number"><field name="NUM">${x}</field></shadow>`
  : (x && typeof x.t === 'string' && !x.f) ? `<shadow type="text"><field name="TEXT">${esc(x.t)}</field></shadow>` : one(x, []);
function one(b, rest) {
  let s = `<block type="${b.t}">`;
  for (const [k, x] of Object.entries(b.f)) s += fieldXml(k, x);
  for (const [k, x] of Object.entries(b.v)) s += `<value name="${k}">${valXml(x)}</value>`;
  for (const [k, x] of Object.entries(b.s)) s += `<statement name="${k}">${seq(x)}</statement>`;
  return s + (rest.length ? `<next>${seq(rest)}</next>` : '') + '</block>';
}
const seq = arr => arr.length ? one(arr[0], arr.slice(1)) : '';
const depth = sc => sc.reduce((a, b) => a + 1 + Object.values(b.s).reduce((m, x) => m + depth(x), 0), 0);
// a sprite's program: scripts = [[hat, …blocks], …]; vars = the variable names it uses (made with ids v_<name>)
export function xml(scripts, vars = []) {
  const vs = vars.map(n => `<variable id="v_${n}">${esc(n)}</variable>`);
  let y = 20;
  const tops = scripts.map(sc => { const s = seq(sc).replace(/^<block type="([^"]+)">/, `<block type="$1" x="20" y="${y}">`); y += 60 + 34 * depth(sc); return s; });
  return `<xml xmlns="https://developers.google.com/blockly/xml">${vs.length ? '<variables>' + vs.join('') + '</variables>' : ''}${tops.join('')}</xml>`;
}
export const V = n => ({ v: n, id: 'v_' + n });
const flag = () => blk('st_when_flag'), clicked = () => blk('st_when_clicked');
const sayFor = (txt, secs) => blk('st_say_secs', { TXT: txt, SECS: secs }), say = txt => blk('st_say', { TXT: txt });
const wait = n => blk('st_wait', { N: n }), gotoXY = (x, y) => blk('st_goto_xy', { X: x, Y: y });
const chX = n => blk('st_change_x', { N: n }), chY = n => blk('st_change_y', { N: n }), setY = y => blk('st_set_y', { Y: y });
const forever = body => blk('st_forever', {}, {}, { DO: body }), iff = (cond, body) => blk('st_if', {}, { COND: cond }, { DO: body });
const repeatUntil = (cond, body) => blk('st_repeat_until', {}, { COND: cond }, { DO: body });
const cmp = (op, a, b) => blk('logic_compare', { OP: op }, { A: a, B: b });
const ypos = () => blk('st_ypos'), touching = n => blk('st_touching', { TARGET: n }), keyDown = k => blk('st_key_pressed', { KEY: k });
const setVar = (n, v) => blk('variables_set', { VAR: V(n) }, { VALUE: v }), chVar = (n, d) => blk('math_change', { VAR: V(n) }, { DELTA: d });
const getVar = n => blk('variables_get', { VAR: V(n) }), showVar = n => blk('st_show_var', { VAR: V(n) });
const sound = n => blk('st_play_sound', { SND: n }), random = () => blk('st_goto', { WHERE: '_random' }), stopAll = () => blk('st_stop', { WHAT: 'all' });

// ───────────────────────────── the cast and the scenery ─────────────────────────────
const two = (b, color) => [{ name: 'costume1', builtin: b, color }, { name: 'costume2', builtin: b, color, pose: 1 }];
const HATTIE = two('bunny', '#f3e9dc'), FITZ = two('robot', '#74c0fc'), SKIP = two('dog', '#c98a4b');
const pic = (name, paint, opt) => [{ name, paint, opt }];
const SIGN = { t: 'SPORTS DAY', z: 30, f: '#ffffff', x: -94, y: -227 };
const FIELD = (opt, texts) => ({ name: 'Sports field', paint: 'field', opt, texts: texts || [SIGN] });

// ── the catching game of lessons 4–6: a bucket, falling beanbags, a wet sponge to dodge and a medal as a bonus ──
const TOP = 260, GONE = -260;
const again = () => [random(), setY(TOP)];
// a falling thing: drops `speed` a frame; `caught` runs when it touches the Bucket; back to the top when it reaches the grass
const faller = (speed, caught, first = []) => [flag(), ...first, ...again(), forever([chY(-speed),
  iff(touching('Bucket'), [...caught, ...again()]), iff(cmp('LT', ypos(), GONE), again())])];
const bucketKeys = () => forever([iff(keyDown('right'), [chX(8)]), iff(keyDown('left'), [chX(-8)])]);
const countdown = secs => [setVar('time', secs), showVar('time'), repeatUntil(cmp('EQ', getVar('time'), 0), [wait(1), chVar('time', -1)]), say('Time’s up!'), stopAll()];
// which = { score: has a score variable, time: has a countdown, medal / sponge: what catching them does to the score }
function game({ score, time, medal, sponge, lives }) {
  const v = [...(score ? ['score'] : []), ...(time ? ['time'] : []), ...(lives ? ['lives'] : [])];
  return {
    Hattie: xml([[flag(), ...(time ? countdown(30) : [sayFor('Catch the beanbags in the bucket!', 3)])]], time ? ['time'] : []),
    Bucket: xml([[flag(), gotoXY(0, -220), ...(score ? [setVar('score', 0), showVar('score')] : []), ...(lives ? [setVar('lives', 3), showVar('lives')] : []), bucketKeys()]], v.filter(n => n !== 'time')),
    Beanbag: xml([faller(5, [...(score ? [chVar('score', 1)] : []), sound('pop')])], score ? ['score'] : []),
    Sponge: xml([faller(7, [...(sponge ? [chVar('score', sponge)] : []), ...(lives ? [chVar('lives', -1), iff(cmp('LT', getVar('lives'), 1), [say('Game over!'), stopAll()])] : []), sound('boing')])],
      [...(sponge ? ['score'] : []), ...(lives ? ['lives'] : [])]),
    Medal: xml([faller(9, [...(medal ? [chVar('score', medal)] : []), sound('coin')])], medal ? ['score'] : [])
  };
}
const gameSpec = (which, vars) => { const g = game(which); return { backdrops: [FIELD({ stall: 1 })], vars, sel: 1, sprites: [
  { name: 'Hattie', costumes: HATTIE, x: -400, y: -30, xml: g.Hattie },
  { name: 'Bucket', costumes: pic('bucket', 'bucket'), x: 0, y: -220, xml: g.Bucket },
  { name: 'Beanbag', costumes: pic('beanbag', 'beanbag'), x: -150, y: 150, xml: g.Beanbag },
  { name: 'Sponge', costumes: pic('sponge', 'sponge'), x: 120, y: 60, xml: g.Sponge },
  { name: 'Medal', costumes: pic('medal', 'medal'), x: 300, y: 170, xml: g.Medal }] }; };
const gameAnswer = (which, vars, names) => { const g = game(which); return { vars, sprites: Object.fromEntries(names.map(n => [n, g[n]])) }; };

// ── the relay game of lesson 3: Skip runs with the arrow keys; the baton jumps somewhere new when he reaches it ──
const skipKeys = () => [flag(), gotoXY(-300, -100), forever([iff(keyDown('right'), [chX(6)]), iff(keyDown('left'), [chX(-6)]), iff(keyDown('up'), [chY(6)]), iff(keyDown('down'), [chY(-6)])])];
const batonRun = counted => [flag(), ...(counted ? [setVar('batons', 0), showVar('batons')] : []), gotoXY(200, 50),
  forever([iff(touching('Skip'), [...(counted ? [chVar('batons', 1)] : []), sound('coin'), random()])])];

// ───────────────────────────── the starters ─────────────────────────────
export const SPECS = {
  // 1 · three targets at the stall change one variable by different amounts; the hoop has no code yet
  'tc6a-1-points': { backdrops: [FIELD({ stall: 1 })], vars: ['points'], sel: 2, sprites: [
    { name: 'Hattie', costumes: HATTIE, x: -340, y: -40, xml: xml([[flag(), setVar('points', 0), showVar('points'), sayFor('Click a target to score!', 3)]], ['points']) },
    { name: 'Beanbag', costumes: pic('beanbag', 'beanbag'), x: -60, y: -150, size: 130, xml: xml([[clicked(), chVar('points', 1), sound('pop')]], ['points']) },
    { name: 'Hoop', costumes: pic('hoop', 'hoop'), x: 130, y: -150, size: 130 },
    { name: 'Cone', costumes: pic('cone', 'cone'), x: 320, y: -150, size: 130, xml: xml([[clicked(), chVar('points', -2), sound('boing')]], ['points']) }] },
  // 2 · a scoreboard for two teams: the rosettes only make a sound; no variables yet
  'tc6a-2-scoreboard': { backdrops: [FIELD({ board: 1 }, [{ t: 'REDS', z: 34, x: -182, y: -156 }, { t: 'BLUES', z: 34, x: 84, y: -156 }])], sel: 0, sprites: [
    { name: 'Fitz', costumes: FITZ, x: 0, y: -190, xml: xml([[flag(), sayFor('Click a rosette when that team wins a race.', 3)]]) },
    { name: 'Red rosette', costumes: pic('rosette', 'rosette', 'red'), x: -300, y: -150, xml: xml([[clicked(), sound('pop')]]) },
    { name: 'Blue rosette', costumes: pic('rosette', 'rosette', 'blue'), x: 300, y: -150, xml: xml([[clicked(), sound('pop')]]) },
    { name: 'Whistle', costumes: pic('whistle', 'whistle'), x: 400, y: 20 }] },
  // 3 · a working relay game with no variables at all
  'tc6a-3-relay': { backdrops: [FIELD()], sel: 1, sprites: [
    { name: 'Skip', costumes: SKIP, x: -300, y: -100, xml: xml([skipKeys()]) },
    { name: 'Baton', costumes: pic('baton', 'baton'), x: 200, y: 50, xml: xml([batonRun(false)]) }] },
  // 4 · the example game, nearly matching its design: the medal gives nothing and the sponge ADDS 2
  'tc6a-4-designer': gameSpec({ score: 1, time: 1, medal: 0, sponge: 2 }, ['score', 'time']),
  // 5 · the same game as a template with the variables taken out
  'tc6a-5-build': gameSpec({}, []),
  // 6 · the game as it stands after lesson 5 (a score), ready to improve
  'tc6a-6-share': gameSpec({ score: 1, medal: 5, sponge: -2 }, ['score'])
};

// ───────────────────────────── the intended answers (lessons 5 and 6: an example that meets the criteria) ─────────────────────────────
export const ANSWERS = {
  'tc6a-1-points': { vars: ['points', 'player'], sprites: {
    Hattie: xml([[flag(), setVar('points', 0), setVar('player', { t: 'Reds' }), showVar('points'), showVar('player'), sayFor('Click a target to score!', 3)]], ['points', 'player']),
    Hoop: xml([[clicked(), chVar('points', 5), sound('coin')]], ['points']) } },
  'tc6a-2-scoreboard': { vars: ['reds', 'blues'], sprites: {
    Fitz: xml([[flag(), setVar('reds', 0), setVar('blues', 0), showVar('reds'), showVar('blues'), sayFor('Click a rosette when that team wins a race.', 3)]], ['reds', 'blues']),
    'Red rosette': xml([[clicked(), chVar('reds', 1), sound('pop')]], ['reds']),
    'Blue rosette': xml([[clicked(), chVar('blues', 1), sound('pop')]], ['blues']),
    Whistle: xml([[clicked(), setVar('reds', 0), setVar('blues', 0)]], ['reds', 'blues']) } },
  'tc6a-3-relay': { vars: ['batons', 'time'], sprites: {
    Skip: xml([skipKeys(), [flag(), setVar('time', 20), showVar('time'), repeatUntil(cmp('EQ', getVar('time'), 0), [wait(1), chVar('time', -1)]), say('Time’s up!'), stopAll()]], ['time']),
    Baton: xml([batonRun(true)], ['batons']) } },
  'tc6a-4-designer': gameAnswer({ score: 1, time: 1, medal: 5, sponge: -2 }, ['score', 'time'], ['Sponge', 'Medal']),
  'tc6a-5-build': gameAnswer({ score: 1, medal: 5, sponge: -2 }, ['score'], ['Bucket', 'Beanbag', 'Sponge', 'Medal']),
  'tc6a-6-share': gameAnswer({ score: 1, time: 1, medal: 5, sponge: -2, lives: 1 }, ['score', 'time', 'lives'], ['Hattie', 'Bucket', 'Sponge'])
};

// ───────────────────────────── project lessons: the success criteria, checked from the programs ─────────────────────────────
// programs = { sprite name: xml }; vars = the project's variable names. Returns [{text, ok}].
export function criteria(id, programs, vars = []) {
  const all = Object.values(programs).map(x => x || ''), any = re => all.some(x => re.test(x));
  const used = n => all.some(x => new RegExp('type="(variables_set|math_change)"><field name="VAR"[^>]*>' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<').test(x));
  const setBy = n => all.some(x => new RegExp('type="variables_set"><field name="VAR"[^>]*>' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<').test(x));
  const clear = n => n.length >= 3 && !/^(my variable|var\d*|variable\d*|thing|stuff|number\d*)$/i.test(n);
  const good = vars.filter(n => clear(n) && used(n));
  const deltas = new Set(); all.forEach(x => x.replace(/type="math_change">(?:(?!<block)[\s\S])*?name="NUM">(-?[\d.]+)</g, (m, n) => deltas.add(Number(n))));
  if (id === 'tc6a-5-build') return [
    { text: 'A variable with a name that says what it is for', ok: good.length >= 1 },
    { text: 'The variable is set when the green flag is clicked', ok: any(/type="st_when_flag"[\s\S]*type="variables_set"/) },
    { text: 'The variable changes when something is caught', ok: any(/type="st_touching"[\s\S]*type="math_change"/) },
    { text: 'The variable is shown on the stage', ok: any(/type="st_show_var"/) },
    { text: 'Different things change it by different amounts', ok: deltas.size >= 2 }];
  if (id === 'tc6a-6-share') return [
    { text: 'At least two variables with clear names', ok: good.length >= 2 },
    { text: 'Each variable is set by an event', ok: good.length >= 2 && good.every(setBy) },
    { text: 'The program uses a variable’s value in a condition', ok: any(/type="(logic_compare|st_compare)">(?:<field[^>]*>[^<]*<\/field>)?<value name="[AB]">(?:<shadow[\s\S]*?<\/shadow>)?<block type="variables_get"/) },
    { text: 'The game ends or changes because of that value', ok: any(/type="st_(stop|repeat_until|wait_until|switch_backdrop)"/) },
    { text: 'The player is told what happened', ok: any(/type="st_(say|say_secs|think|think_secs)"/) }];
  return [];
}
