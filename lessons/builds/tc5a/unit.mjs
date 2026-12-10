// Selection in physical computing (lessons/units/tc5a.js): the six starters, their intended answers and the success criteria
// for the two project lessons. Everything is a Brick Lab project: `{ title, sim: {A, B}, pretend: true, blocks }`, where
// `blocks` is Blockly's JSON (the same thing brick/brick-run.js runs). `pretend: true` opens the starter with the pretend hub
// already switched on, so a class without a hub can press Run straight away.
// make-starters.mjs: `args(id)` runs in Node, `build(args)` runs in the page. tests/unit-tc5a.test.mjs uses the same file.

// ── a small writer for Blockly JSON ──
export const N = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
// chain(a, b, c) joins blocks top to bottom and returns the first one
export function chain(...list) {
  list = list.filter(Boolean).map(b => JSON.parse(JSON.stringify(b)));
  for (let i = list.length - 2; i >= 0; i--) list[i].next = { block: list[i + 1] };
  return list[0] || null;
}
const inner = list => (list && list.length ? { block: chain(...list) } : undefined);
const tidy = o => { for (const k of Object.keys(o.inputs || {})) if (o.inputs[k] === undefined) delete o.inputs[k]; if (o.inputs && !Object.keys(o.inputs).length) delete o.inputs; return o; };
export const whenRun = (...list) => Object.assign({ type: 'br_when_run', x: 30, y: 30 }, list.length ? { next: { block: chain(...list) } } : {});
export const light = col => ({ type: 'br_light', fields: { COL: col } });
export const lightOff = () => ({ type: 'br_light_off' });
export const motorOn = () => ({ type: 'br_motor_on', fields: { MOTOR: 'all' } });
export const motorOff = () => ({ type: 'br_motor_off', fields: { MOTOR: 'all' } });
export const motorFor = s => ({ type: 'br_motor_for', fields: { MOTOR: 'all' }, inputs: { SECS: N(s) } });
export const power = n => ({ type: 'br_motor_power', fields: { MOTOR: 'all' }, inputs: { POWER: N(n) } });
export const wait = s => ({ type: 'br_wait', inputs: { SECS: N(s) } });
export const repeat = (n, ...list) => tidy({ type: 'controls_repeat_ext', inputs: { TIMES: N(n), DO: inner(list) } });
export const forever = (...list) => tidy({ type: 'br_forever', inputs: { DO: inner(list) } });
export const until = (cond, ...list) => tidy({ type: 'controls_whileUntil', fields: { MODE: 'UNTIL' }, inputs: { BOOL: cond ? { block: cond } : undefined, DO: inner(list) } });
export const ifThen = (cond, yes) => tidy({ type: 'controls_if', inputs: { IF0: cond ? { block: cond } : undefined, DO0: inner(yes) } });
export const ifElse = (cond, yes, no) => tidy({ type: 'controls_if', extraState: { hasElse: true }, inputs: { IF0: cond ? { block: cond } : undefined, DO0: inner(yes), ELSE: inner(no) } });
export const tilted = () => ({ type: 'br_tilted', fields: { DIR: 'any' } });
export const closer = n => ({ type: 'logic_compare', fields: { OP: 'LT' }, inputs: { A: { shadow: { type: 'math_number', fields: { NUM: 0 } }, block: { type: 'br_distance' } }, B: N(n) } });
export const program = (...tops) => ({ blocks: { languageVersion: 0, blocks: tops } });

// the colours the lessons name (all on the block's colour chooser)
export const RED = '#ff0000', GREEN = '#33cc00', BLUE = '#3333ff', YELLOW = '#ffff00', PURPLE = '#6600cc';
export const NEAR = 40; // "closer than 40" on the distance sensor counts as someone standing too close

const TILT = { A: 'motor', B: 'tilt' }, DIST = { A: 'motor', B: 'distance' };
const flash = col => [light(col), wait(0.5), lightOff(), wait(0.5)];

// ── the six starters ──
export const SPECS = {
  // 1: one colour, and it never goes off
  'tc5a-1-light': { title: 'Light show', sim: TILT, blocks: program(whenRun(light(RED))) },
  // 2: the light and the motor work together, but only once
  'tc5a-2-spin': { title: 'Spin and shine', sim: TILT, blocks: program(whenRun(power(50), light(YELLOW), motorFor(1), lightOff(), wait(0.5))) },
  // 3: a count-controlled loop that takes no notice of the sensor
  'tc5a-3-until': { title: 'Stop button', sim: TILT, blocks: program(whenRun(motorOn(), repeat(3, ...flash(PURPLE)), motorOff())) },
  // 4: selection that is only checked once, with one outcome
  'tc5a-4-check': { title: 'Keep checking', sim: TILT, blocks: program(whenRun(light(RED), ifThen(tilted(), [light(GREEN), motorOn()]))) },
  // 5: a sensor to explore and an empty loop to try a condition in
  'tc5a-5-design': { title: 'Sensor test', sim: DIST, blocks: program(whenRun(light(BLUE), forever())) },
  // 6: the frame of the fair machine, waiting for the pupil's algorithm
  'tc5a-6-build': { title: 'My fair machine', sim: DIST, blocks: program(whenRun(forever(ifElse(null, [], [])))) }
};

// ── what a pupil who follows the Lesson card ends up with ──
export const ANSWERS = {
  'tc5a-1-light': program(whenRun(forever(light(RED), wait(1), light(GREEN), wait(1), light(BLUE), wait(1), lightOff(), wait(1)))),
  'tc5a-2-spin': program(whenRun(power(50), repeat(3, light(YELLOW), motorFor(1), lightOff(), wait(0.5)))),
  'tc5a-3-until': program(whenRun(motorOn(), until(tilted(), ...flash(PURPLE)), motorOff(), light(RED))),
  'tc5a-4-check': program(whenRun(light(RED), forever(ifElse(tilted(), [light(GREEN), motorOn()], [light(RED), motorOff()])))),
  'tc5a-5-design': program(whenRun(light(BLUE), forever(ifElse(closer(NEAR), [light(RED)], [light(GREEN)])))),
  'tc5a-6-build': program(whenRun(power(60), forever(ifElse(closer(NEAR), [motorOff(), light(RED)], [motorOn(), light(GREEN)]))))
};

export const IDS = Object.keys(SPECS);
export function starterProject(id) { const s = SPECS[id]; if (!s) throw new Error('no tc5a spec ' + id); return JSON.parse(JSON.stringify({ v: 1, title: s.title, hub: 'wedo2', blocks: s.blocks, sim: s.sim, pretend: true })); }
export function answerProject(id) { const p = starterProject(id); p.blocks = JSON.parse(JSON.stringify(ANSWERS[id])); return p; }

// ── success criteria for the project lessons (5 and 6), read from the program as the app saves it ──
const kid = (b, k) => { const i = b && b.inputs && b.inputs[k]; return i ? i.block || i.shadow || null : null; };
const row = b => { const out = []; for (; b; b = (b.next && b.next.block) || null) if (b.enabled !== false) out.push(b); return out; };
const INNER = ['DO', 'DO0', 'DO1', 'DO2', 'ELSE'];
function deep(list) { const out = []; for (const b of list) { out.push(b); for (const k of INNER) out.push(...deep(row(kid(b, k)))); } return out; }
function hasType(b, types) { if (!b) return false; if (types.includes(b.type)) return true; return Object.keys(b.inputs || {}).some(k => hasType(kid(b, k), types)); }
const sensor = b => hasType(b, ['br_tilted', 'br_tilt_angle', 'br_distance']);
const lights = list => deep(list).filter(b => b.type === 'br_light' || b.type === 'br_light_off').map(b => (b.type === 'br_light_off' ? 'off' : String((b.fields || {}).COL).toLowerCase())).join();
const has = (list, types) => deep(list).some(b => types.includes(b.type));
export function criteria(id, blocks) {
  const tops = ((blocks && blocks.blocks && blocks.blocks.blocks) || []).filter(b => b && b.type === 'br_when_run' && b.enabled !== false);
  let setup = [], loop = null, sel = null;
  for (const t of tops) {
    const r = row((t.next && t.next.block) || null), i = r.findIndex(b => b.type === 'br_forever');
    if (i < 0) continue;
    const body = row(kid(r[i], 'DO')), s = body.find(b => b.type === 'controls_if' && kid(b, 'ELSE') !== undefined && (b.extraState || {}).hasElse);
    if (!loop || (s && !sel)) { loop = r[i]; setup = r.slice(0, i); sel = s || null; }
  }
  const yes = sel ? row(kid(sel, 'DO0')) : [], no = sel ? row(kid(sel, 'ELSE')) : [];
  const cond = !!(sel && sensor(kid(sel, 'IF0')));
  const c = [
    { text: 'A forever loop under “when Run clicked”, so the condition keeps being checked', ok: !!loop },
    { text: 'An if … else in the loop, with a sensor in its condition', ok: cond },
    { text: 'The light is different for true and for false', ok: cond && lights(yes) !== '' && lights(no) !== '' && lights(yes) !== lights(no) }
  ];
  if (id === 'tc5a-6-build') {
    const on = l => has(l, ['br_motor_on', 'br_motor_for']), off = l => has(l, ['br_motor_off', 'br_stop']);
    c.push({ text: 'The motor is on for one outcome and off for the other', ok: cond && ((on(yes) && off(no) && !on(no)) || (on(no) && off(yes) && !on(yes))) });
    c.push({ text: 'A set-up block before the loop (the motor’s power or a starting light)', ok: !!loop && setup.some(b => /^br_(motor_power|motor_dir|light|light_off)$/.test(b.type)) });
  }
  return c;
}

// ── make-starters ──
export const args = id => ({ project: starterProject(id) });
export const build = async ({ project }) => {
  startNewBrickLab('ks2');
  for (let i = 0; i < 600 && !(brickLabApp && brickLabApp._ws && brickLabApp._ws()); i++) await new Promise(r => setTimeout(r, 50));
  brickLabApp.setProject(project);
};
