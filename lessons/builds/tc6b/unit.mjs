// Sensing movement — the Stage Lab unit that follows the Teach Computing Curriculum's Year 6 "Programming B: Sensing
// movement" lesson by lesson (lessons/units/tc6b.js). One place for every lesson's starter (SPECS), its pictures (PAINTS,
// drawn into editable Stage drawings by the app's own vecRecord), the intended answer or example (ANSWERS) and the project
// success criteria, so the starters (lessons/builds/tc6b-*.mjs → make-starters.mjs) and the test (tests/unit-tc6b.test.mjs)
// can never drift apart. This folder is not a lesson: make-starters.mjs only reads the *.mjs files directly in builds/.
//
// The Teach Computing unit is taught on a real micro:bit. Ours is taught on the on-screen micro:bit of Stage Lab (the
// `microbit` costume and the mb_* blocks); the same blocks can be sent to a real board with the micro:bit button.
// Our own setting: Trail Club, a Year 6 walking club getting ready for a hill walk. Rowan the bear leads the walk.
// A spec: { backdrops: [{name, paint, opt, texts?}], sprites: [{name, costumes, x, y, size?, xml?}], vars?, sel? }.
// Positions are Stage block coordinates (0,0 in the middle, y up, like "go to x … y …").
// An answer: { sprites: { <sprite name>: xml }, vars? } — only the sprites the pupils change.

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// The hillside the club walks up: sky, far hills, a winding path, pine trees and a signpost. opt: fork (the path splits) | top (a flag on the summit)
function trail(c, o) {
  o = o || {};
  const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  c.fillStyle = lg(0, 0, 0, 330, '#9ad7ff', '#e8f6ff'); c.fillRect(0, 0, 960, 330);
  c.fillStyle = '#ffe066'; c.beginPath(); c.arc(110, 86, 36, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff';
  for (const [x, y] of [[250, 120], [720, 150]]) { c.beginPath(); c.ellipse(x, y, 44, 16, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 32, y + 8, 36, 13, 0, 0, Math.PI * 2); c.fill(); }
  // far hills
  c.fillStyle = '#a9c7b4'; c.beginPath(); c.moveTo(0, 330); c.quadraticCurveTo(160, 190, 330, 310); c.quadraticCurveTo(520, 170, 700, 300); c.quadraticCurveTo(840, 220, 960, 300); c.lineTo(960, 360); c.lineTo(0, 360); c.closePath(); c.fill();
  // the hill we climb
  c.fillStyle = '#7fbf7a'; c.beginPath(); c.moveTo(0, 380); c.quadraticCurveTo(480, 150, 960, 360); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
  c.fillStyle = lg(0, 400, 0, 576, '#6cb265', '#4f9d4a'); c.beginPath(); c.moveTo(0, 440); c.quadraticCurveTo(480, 380, 960, 450); c.lineTo(960, 576); c.lineTo(0, 576); c.closePath(); c.fill();
  // the path
  c.strokeStyle = '#d9c08a'; c.lineCap = 'round';
  if (o.fork) {
    c.lineWidth = 44; c.beginPath(); c.moveTo(480, 590); c.quadraticCurveTo(480, 500, 480, 450); c.stroke();
    c.lineWidth = 34; c.beginPath(); c.moveTo(480, 450); c.quadraticCurveTo(380, 380, 210, 370); c.stroke();
    c.beginPath(); c.moveTo(480, 450); c.quadraticCurveTo(580, 380, 750, 370); c.stroke();
  } else {
    c.lineWidth = 44; c.beginPath(); c.moveTo(300, 590); c.quadraticCurveTo(380, 470, 560, 440); c.stroke();
    c.lineWidth = 30; c.beginPath(); c.moveTo(560, 440); c.quadraticCurveTo(700, 400, 560, 330); c.stroke();
    c.lineWidth = 18; c.beginPath(); c.moveTo(560, 330); c.quadraticCurveTo(480, 300, 500, 270); c.stroke();
  }
  // pine trees
  for (const [x, y, s] of [[60, 430, 1.1], [150, 400, 0.8], [880, 420, 1.1], [800, 392, 0.75], [690, 520, 1.3]]) {
    c.fillStyle = '#6b4a2b'; c.fillRect(x - 5 * s, y, 10 * s, 26 * s);
    c.fillStyle = '#2f7d4f'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - (78 - k * 22) * s); c.lineTo(x + (20 + k * 8) * s, y - (34 - k * 20) * s); c.lineTo(x - (20 + k * 8) * s, y - (34 - k * 20) * s); c.closePath(); c.fill(); }
  }
  if (o.top) { // a flag on the summit
    c.fillStyle = '#5c4630'; c.fillRect(496, 212, 5, 58);
    c.fillStyle = '#e03131'; c.beginPath(); c.moveTo(501, 212); c.lineTo(540, 224); c.lineTo(501, 238); c.closePath(); c.fill();
  }
  // the banner behind the TRAIL CLUB sign
  c.fillStyle = '#5c4630'; c.fillRect(384, 98, 10, 26); c.fillRect(566, 98, 10, 26);
  c.fillStyle = '#2b2d42'; c.beginPath(); c.roundRect(368, 56, 224, 44, 10); c.fill();
}
export const PAINTS = Object.fromEntries(Object.entries({ trail }).map(([k, f]) => [k, f.toString()]));

// ───────────────────────────── the build (runs in the page; used by every tc6b-*.mjs) ─────────────────────────────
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
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#7fbf7a';
  stageState.vars = (spec.vars || []).slice(); stageState.lists = [];
  stageSel = spec.sel || 0;
  stageLoadSpriteScripts(stageSel); renderSpritePanel();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc6b spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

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
const flag = () => blk('st_when_flag'), sayFor = (txt, secs) => blk('st_say_secs', { TXT: txt, SECS: secs });
const forever = body => blk('st_forever', {}, {}, { DO: body }), iff = (cond, body) => blk('st_if', {}, { COND: cond }, { DO: body });
const ifElse = (cond, yes, no) => blk('st_if_else', {}, { COND: cond }, { DO: yes, ELSE: no });
const cmp = (op, a, b) => blk('logic_compare', { OP: op }, { A: a, B: b }), rnd = (a, b) => blk('math_random_int', {}, { FROM: a, TO: b });
const setVar = (n, v) => blk('variables_set', { VAR: V(n) }, { VALUE: v }), chVar = (n, d) => blk('math_change', { VAR: V(n) }, { DELTA: d });
const getVar = n => blk('variables_get', { VAR: V(n) });
// the micro:bit's own blocks
const onStart = () => blk('mb_on_start'), onButton = b => blk('mb_on_button', { BTN: b }), onShake = () => blk('mb_on_shake');
const icon = n => blk('mb_show_icon', { ICON: n }), arrow = d => blk('mb_show_arrow', { DIR: d }), leds = p => blk('mb_show_leds', { PATTERN: p });
const showNumber = v => blk('mb_show_number', {}, { NUM: v }), showString = t => blk('mb_show_string', {}, { TXT: { t } }), clear = () => blk('mb_clear');
const compass = () => blk('mb_compass_heading');

// ───────────────────────────── the cast and the scenery ─────────────────────────────
const MB = 'micro:bit'; // the sprite's name, as the app names it
const BOARD = [{ name: 'costume1', builtin: 'microbit', color: '#111111' }];
const ROWAN = [{ name: 'costume1', builtin: 'bear', color: '#b5835a' }, { name: 'costume2', builtin: 'bear', color: '#b5835a', pose: 1 }];
const SIGN = { t: 'TRAIL CLUB', z: 30, f: '#ffffff', x: -92, y: -227 };
const TRAIL = opt => ({ name: 'Hill trail', paint: 'trail', opt, texts: [SIGN] });
// every starter: the micro:bit in the middle (selected) and Rowan, who says what the club needs
const spec = (program, vars, says, opt) => ({ backdrops: [TRAIL(opt)], vars: vars || [], sel: 0, sprites: [
  { name: MB, costumes: BOARD, x: -70, y: -10, size: 140, xml: xml(program, vars || []) },
  { name: 'Rowan', costumes: ROWAN, x: 380, y: -195, xml: xml([[flag(), sayFor(says, 4)]]) }] });
const answer = (program, vars) => ({ vars: vars || [], sprites: { [MB]: xml(program, vars || []) } });

export const PEAK = '0000000100011101111100000'; // a hill, drawn on the lights (lesson 1's own picture)
// lesson 4: the heading is compared with one value after another, in order; whatever is left over is North again
const compassChain = () => ifElse(cmp('LT', getVar('heading'), 45), [arrow('North')], [
  ifElse(cmp('LT', getVar('heading'), 135), [arrow('East')], [
    ifElse(cmp('LT', getVar('heading'), 225), [arrow('South')], [
      ifElse(cmp('LT', getVar('heading'), 315), [arrow('West')], [arrow('North')])])])]);
// lessons 5 and 6: the step counter as it grows
const counterV1 = () => [[onStart(), setVar('steps', 0), icon('yes')], [onShake(), chVar('steps', 1), showNumber(getVar('steps'))]];
const counterV2 = () => [
  [onStart(), setVar('steps', 0), setVar('goal', 10), icon('yes')],
  [onShake(), chVar('steps', 1), iff(cmp('GTE', getVar('steps'), getVar('goal')), [icon('happy')])],
  [onButton('A'), showNumber(getVar('steps'))],
  [onButton('B'), setVar('steps', 0), icon('yes')]];

// ───────────────────────────── the starters ─────────────────────────────
export const SPECS = {
  // 1 · a first program: a picture when the micro:bit starts. The buttons do nothing yet.
  'tc6b-1-hello': spec([[onStart(), icon('heart')]], [], 'Press A, then B. Nothing yet!'),
  // 2 · shake to choose a path: the random number is made and shown, but nothing is selected
  'tc6b-2-path': spec([[onStart(), icon('small')], [onShake(), setVar('path', rnd(1, 2)), showNumber(getVar('path'))]], ['path'], 'Left or right? Shake the micro:bit.', { fork: 1 }),
  // 3 · a tally of the birds the club spots: set to 0 and shown, but no input changes it
  'tc6b-3-tally': spec([[onStart(), setVar('tally', 0), showNumber(getVar('tally'))]], ['tally'], 'Count the birds we spot.'),
  // 4 · a compass that only knows part of North
  'tc6b-4-compass': spec([[onStart(), forever([setVar('heading', compass()), ifElse(cmp('LT', getVar('heading'), 45), [arrow('North')], [clear()])])]], ['heading'], 'Which way are we facing?', { top: 1 }),
  // 5 · a blank micro:bit (no program at all) for the step counter design
  'tc6b-5-design': spec([], [], 'How many steps to the top?', { top: 1 }),
  // 6 · the step counter as it stands after lesson 5
  'tc6b-6-steps': spec(counterV1(), ['steps'], 'Make the step counter better.', { top: 1 })
};

// ───────────────────────────── the intended answers (lessons 5 and 6: an example that meets the criteria) ─────────────────────────────
export const ANSWERS = {
  'tc6b-1-hello': answer([[onStart(), icon('happy')], [onButton('A'), showString('Hello')], [onButton('B'), leds(PEAK)]]),
  'tc6b-2-path': answer([[onStart(), icon('small')], [onShake(), setVar('path', rnd(1, 2)), ifElse(cmp('EQ', getVar('path'), 1), [arrow('West')], [arrow('East')])]], ['path']),
  'tc6b-3-tally': answer([
    [onStart(), setVar('tally', 0), showNumber(getVar('tally'))],
    [onButton('A'), chVar('tally', 1), showNumber(getVar('tally'))],
    [onButton('B'), iff(cmp('GT', getVar('tally'), 0), [chVar('tally', -1)]), showNumber(getVar('tally'))],
    [onShake(), setVar('tally', 0), showNumber(getVar('tally'))]], ['tally']),
  'tc6b-4-compass': answer([[onStart(), forever([setVar('heading', compass()), compassChain()])]], ['heading']),
  'tc6b-5-design': answer(counterV1(), ['steps']),
  'tc6b-6-steps': answer(counterV2(), ['steps', 'goal'])
};

// ───────────────────────────── project lessons: the success criteria, checked from the programs ─────────────────────────────
// programs = { sprite name: xml }; vars = the project's variable names. Returns [{text, ok}].
export function criteria(id, programs, vars = []) {
  // every script of every sprite, as its own piece of XML (a script starts at a block that has a place on the workspace)
  const scripts = Object.values(programs).flatMap(x => String(x || '').split(/(?=<block type="[^"]+"(?: id="[^"]*")? x=")/).filter(s => /^<block/.test(s)));
  const hat = s => (/^<block type="([^"]+)"/.exec(s) || [])[1] || '';
  const where = re => scripts.filter(s => re.test(hat(s))), any = (list, re) => list.some(s => re.test(s));
  const START = /^(mb_on_start|st_when_flag)$/, MOVE = /^(mb_on_shake|mb_on_gesture)$/, PRESS = /^(mb_on_button|mb_on_logo)$/;
  const q = n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const setRe = n => new RegExp('type="variables_set"[^>]*><field name="VAR"[^>]*>' + q(n) + '<'), chRe = n => new RegExp('type="math_change"[^>]*><field name="VAR"[^>]*>' + q(n) + '<');
  const clearName = n => n.length >= 3 && !/^(my variable|var\d*|variable\d*|thing|stuff|number\d*)$/i.test(n);
  // the variables that count steps: a clear name, changed when the micro:bit is moved
  const counters = vars.filter(n => clearName(n) && any(where(MOVE), chRe(n)));
  const SHOWVAR = /type="mb_show_(number|string)"[^>]*><value name="(NUM|TXT)">(?:<shadow[\s\S]*?<\/shadow>)?<block type="variables_get"/;
  const OUT = /type="mb_(show_icon|show_leds|show_string|show_number|show_arrow)"/;
  if (id === 'tc6b-5-design') return [
    { text: 'A variable with a clear name counts the steps', ok: counters.length >= 1 },
    { text: 'The variable is set to 0 when the program starts', ok: counters.some(n => any(where(START), setRe(n))) },
    { text: 'Moving the micro:bit changes the variable by 1', ok: any(where(MOVE), /type="math_change"[\s\S]*?name="NUM">1</) && counters.length >= 1 },
    { text: 'The lights show the number of steps', ok: any(scripts, SHOWVAR) },
    { text: 'The micro:bit shows it is ready when it starts', ok: any(where(START), OUT) }];
  if (id === 'tc6b-6-steps') return [
    { text: 'Steps are counted in a variable that starts at 0', ok: counters.some(n => any(where(START), setRe(n))) },
    { text: 'A button shows the number of steps', ok: any(where(PRESS), SHOWVAR) },
    { text: 'A button sets the steps back to 0', ok: counters.some(n => any(where(PRESS), setRe(n))) },
    { text: 'The program compares the steps with a goal', ok: any(scripts, /type="st_if(_else)?"[^>]*><value name="COND">[\s\S]*?type="logic_compare"[\s\S]*?type="variables_get"/) },
    { text: 'The walker is told when the goal is reached', ok: any(scripts, /type="st_if(_else)?"[\s\S]*?<statement name="DO">[\s\S]*?type="mb_(show_icon|show_leds|show_string|show_arrow|play_\w+|start_melody|melody)"/) }];
  return [];
}
