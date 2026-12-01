// 3D World engine, headless (Babylon NullEngine + Havok): blocks compile, the starter scene builds, the edit view
// stays still, and pressing Run brings physics, animations and controls to life.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, require, ok, done } from './lib.mjs';

const Blockly = require('blockly');
const { javascriptGenerator, Order } = require('blockly/javascript');
const W = join(ROOT, 'world') + '/';
const B = await import(W + 'vendor/babylon-world.min.js');
const D = W + 'vendor/draco/';
const DracoDecoderModule = new Function('require', '__dirname', '__filename', 'self', 'module', 'exports', 'define',
  readFileSync(D + 'draco_wasm_wrapper_gltf.js', 'utf8') + ';return DracoDecoderModule;')(require, D, 'x.js', {}, undefined, undefined, undefined);
B.DracoDecoder.DefaultConfiguration = { wasmUrl: 'x', wasmBinary: readFileSync(D + 'draco_decoder_gltf.wasm'), jsModule: DracoDecoderModule, numWorkers: 0 };
const { createWorld } = await import(W + 'world-runtime.js');
const WB = await import(W + 'world-blocks.js');
WB.defineBlocks(Blockly, javascriptGenerator, Order);

// every block in the toolbox exists and loads
const missing = [];
for (const c of WB.toolbox().contents) for (const b of (c.contents || [])) if (b.type && !Blockly.Blocks[b.type]) missing.push(b.type);
ok(missing.length === 0, 'every toolbox block is defined' + (missing.length ? ': missing ' + missing : ''));
const tws = new Blockly.Workspace();
Blockly.serialization.workspaces.load({ blocks: { languageVersion: 0, blocks: WB.toolbox().contents.flatMap(c => (c.contents || []).filter(b => b.type).map(b => ({ type: b.type, fields: b.fields, inputs: b.inputs, extraState: b.extraState }))) } }, tws);
ok(tws.getAllBlocks(false).length > 60, 'all toolbox blocks load (' + tws.getAllBlocks(false).length + ')');

const ws = new Blockly.Workspace();
Blockly.serialization.workspaces.load(WB.starterProgram(), ws);
const code = WB.compile(Blockly, javascriptGenerator, ws);
ok(/await createCharacter\('player'/.test(code) && /__b: '/.test(code), 'starter program compiles (character + block ids)');

const havok = await B.HavokPhysics({ wasmBinary: readFileSync(W + 'vendor/HavokPhysics.wasm') });
const errs = [];
const w = createWorld(B, { havok, loadAsset: async p => readFileSync(W + 'assets/' + p), onError: m => errs.push(m) });
const T = async n => { for (let i = 0; i < n; i++) { w.tick(); await new Promise(r => setTimeout(r, 0)); } };

await w.run(code, { layout: true }); await T(60);
let o = w.objects();
const get = id => w.objects().find(x => x.id === id);
ok(o.length === 6 && w.editing() && !w.running(), 'edit view builds the 6 starter objects: ' + o.map(x => x.id));
ok(get('ball').y === 6, 'nothing falls in the edit view');
const mk = ws.getAllBlocks(false).find(b => b.type === 'w3_box');
ok(w.blockOf('wall') === mk.id, 'objects know their make block (scene ↔ blocks)');

await w.run(code); await T(150);
ok(w.running() && get('ball').y < 5, 'Run: the ball falls (y=' + get('ball').y.toFixed(2) + ')');
ok(Math.abs(get('player').y) < 0.05, 'the character stands on the ground');
const playing = () => w.scene.animationGroups.filter(g => g.isPlaying && /^player\./.test(g.name)).map(g => g.name);
ok(playing().includes('player.Idle'), 'the character idles');
const z0 = get('player').z;
w.key('up', true); await T(40); w.key('up', false);
ok(playing().includes('player.Walk') || get('player').z !== z0, 'arrow keys walk the player');
ok(errs.length === 0, 'no errors from the program' + (errs.length ? ': ' + errs.join(' | ') : ''));
// the model library (Kenney CC0 files): every model has its file and picture, every character every part, and animations play
{
  const { existsSync } = await import('node:fs');
  const LIB = await import(W + 'world-assets.js');
  const miss = [...LIB.CHARACTERS.map(c => LIB.characterFile(c[0])), ...LIB.OBJECTS.map(o => LIB.objectFile(o[0])), ...[...LIB.CHARACTERS, ...LIB.OBJECTS].map(c => 'thumbs/' + c[0] + '.png')].filter(f => !existsSync(W + 'assets/' + f));
  ok(miss.length === 0 && LIB.OBJECTS.length >= 70, LIB.OBJECTS.length + ' objects, 12 characters: every file and picture is there' + (miss.length ? ': missing ' + miss : ''));
  const parts = LIB.CHARACTERS.filter(c => LIB.CHARACTER_PARTS.filter(p => p[1] !== 'eyes').some(p => !LIB.slotsOf(c[0], p[1]).length));
  ok(parts.length === 0, 'every character can recolour hair, skin, top, shorts and shoes' + (parts.length ? ': not ' + parts.map(c => c[0]) : ''));
  ok(LIB.ANIMATIONS.every(([id, , clip]) => clip || LIB.PROC_ANIMS[id]), 'every animation is a file clip or made from key poses');
  await w.run(`const k = await createCharacter('k', { model: 'Liz2' }); playAnimation(k, 'Wave', 'loop'); const j = await createCharacter('j', { model: 'Block3', x: 3 }); playAnimation(j, 'Kick', 'loop'); setPartColor(j, 'T-shirt', '#ff0000'); await createObject('g', { model: 'Gem2', x: -3 });`);
  await T(30);
  const groups = w.scene.animationGroups.filter(g => g.isPlaying).map(g => g.name);
  ok(groups.includes('k.Wave') && groups.includes('j.Kick'), 'a made animation (Wave) and a file clip (Kick) play: ' + groups.filter(n => /^[kj]\./.test(n)));
  ok(w.objects().find(o => o.id === 'j').parts.tshirt === '#ff0000' && w.objects().some(o => o.id === 'g' && o.model === 'Gem2'), 'part colours are kept; old ids (Gem2) still load');
}

// ── variables on the screen, the timer, and values that carry on between runs (a high score) ──
{
  const mons = [];
  const w2 = createWorld(B, { havok, loadAsset: async p => readFileSync(W + 'assets/' + p), onError: m => errs.push(m), onMonitors: l => mons.push(l.slice()) });
  const T2 = async n => { for (let i = 0; i < n; i++) { w2.tick(); await new Promise(r => setTimeout(r, 0)); } };
  const wsv = new Blockly.Workspace();
  const vs = ['score', 'high score', 'lives'].map(n => wsv.createVariable(n));
  vs.push(wsv.createVariable('tree9')); // a variable no block uses (left over from the starter) mustn't stop the others being read
  const vf = v => ({ VAR: { id: v.getId() } });
  const N = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
  const chain = list => list.reduceRight((next, b) => next ? Object.assign({}, b, { next: { block: next } }) : b, null);
  Blockly.serialization.workspaces.load({ variables: vs.map(v => ({ name: v.name, id: v.getId() })), blocks: { languageVersion: 0, blocks: [{ type: 'w3_when_run', x: 0, y: 0, inputs: { DO: { block: chain([
    { type: 'variables_set', fields: vf(vs[0]), inputs: { VALUE: { block: { type: 'math_number', fields: { NUM: 0 } } } } },
    { type: 'variables_set', fields: vf(vs[2]), inputs: { VALUE: { block: { type: 'math_number', fields: { NUM: 3 } } } } },
    { type: 'w3_show_var', fields: vf(vs[0]) }, { type: 'w3_show_var', fields: vf(vs[1]) }, { type: 'w3_show_var', fields: vf(vs[2]) }, { type: 'w3_show_timer' },
    { type: 'math_change', fields: vf(vs[0]), inputs: { DELTA: N(7) } },
    { type: 'controls_if', inputs: { IF0: { block: { type: 'logic_compare', fields: { OP: 'GT' }, inputs: { A: { block: { type: 'variables_get', fields: vf(vs[0]) } }, B: { block: { type: 'variables_get', fields: vf(vs[1]) } } } } },
      DO0: { block: { type: 'variables_set', fields: vf(vs[1]), inputs: { VALUE: { block: { type: 'variables_get', fields: vf(vs[0]) } } } } } } },
    { type: 'w3_hide_var', fields: vf(vs[2]) }
  ]) } } }] } }, wsv);
  const code2 = WB.compile(Blockly, javascriptGenerator, wsv);
  ok(/showVar\('score'\)/.test(code2) && /showVar\('#timer'\)/.test(code2) && /hideVar\('lives'\)/.test(code2) && /__kept\('high score'\) : 0/.test(code2), 'show/hide variable and show timer compile, and variables carry on');
  await w2.run(code2); await T2(30);
  ok(JSON.stringify(w2.monitors()) === JSON.stringify(['score', 'high score', '#timer']), 'three things show at once (score, high score, timer); hidden lives went away: ' + w2.monitors());
  ok(w2.vars().score === 7 && w2.vars()['high score'] === 7, 'the program sets the high score');
  ok('tree9' in w2.vars(), 'a variable no block uses is still there, so the others can be shown');
  ok(w2.timer() > 0.3, 'the timer counts: ' + w2.timer());
  w2.stop(); await w2.run(code2); await T2(5);
  ok(w2.vars()['high score'] === 7 && w2.vars().score === 7, 'the high score lasts into the next run (the score starts again from 0)');
  w2.forget(); ok(Object.keys(w2.kept_()).length === 0, 'opening another project forgets the kept values');
  w2.reset();
  ok(w2.monitors().length === 0 && mons[mons.length - 1].length === 0, 'starting again takes them off the screen');
  w2.dispose();
}
done();
