/* CodeJump · 3D World project type — the app: a Blockly editor on the left, the 3D world on the right,
 * Run / Stop, and on-screen buttons for tablets. Lazy-loaded by CodeJump (build-and-play.html: loadWorldEngine)
 * only when a 3D World project opens, and mounted into #world-ui. CodeJump owns saving and sharing:
 * getProject() goes into the payload (payload.world) and onChange() marks the project dirty.
 *
 *   const app = (await import('./world/world-app.js')).mount(rootEl, { project, onChange, toast, collab });
 *   app.getProject() · app.setProject(p) · app.pause() · app.destroy() · app.applyRemote(op)
 *
 * Live collaboration (host.collab = { active(), send(op) }, CodeJump's live rooms): every block change you make is sent
 * as Blockly's own event JSON ({k:'w3_ev', evs}) and partners replay it; a full copy of the blocks ({k:'w3_doc'}) follows
 * 1.5 s after you stop, which the room keeps for late joiners and which fixes anyone who fell out of step. Events are
 * tagged with a Blockly event group: 'w3load…' (opening a project) and 'w3remote…' (a partner's change) are never sent on.
 *
 * A project is { blocks: <Blockly JSON workspace>, goals? } — goals (world-goals.js) are a checklist that ticks itself while the
 * program runs, used by the Park Designers lessons (world-park.js). Uses the page's Blockly 10 (window.Blockly) plus
 * Blockly's JavaScript generator from vendor/, which world-blocks.js drives.
 */
import * as B from './vendor/babylon-world.min.js';
import { createWorld, keyName } from './world-runtime.js';
import * as WB from './world-blocks.js';
import { createSound } from './world-sound.js';
import { createGoals, cleanGoals } from './world-goals.js';

const CSS_URL = new URL('./world-app.css', import.meta.url).href;
const GEN_URL = new URL('./vendor/blockly-javascript-10.4.3.min.js', import.meta.url).href;
const ASSETS = new URL('./assets/', import.meta.url).href;
const DRACO = new URL('./vendor/draco/', import.meta.url).href;

// The models are Draco-compressed: decode with our own copy of the decoder, not Babylon's CDN
if (B.DracoDecoder) B.DracoDecoder.DefaultConfiguration = { wasmUrl: DRACO + 'draco_wasm_wrapper_gltf.js', wasmBinaryUrl: DRACO + 'draco_decoder_gltf.wasm', fallbackUrl: DRACO + 'draco_decoder_gltf.js' };
async function loadAsset(path) {
  const res = await fetch(ASSETS + path);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.arrayBuffer();
}

function ic(id) { return '<svg class="ic"><use href="#' + id + '"></use></svg>'; }
const FS_IC = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FS_OUT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const TEMPLATE = `
<div class="w3">
  <div class="w3-blocks" id="w3Blocks" aria-label="Blocks editor"></div>
  <div class="w3-view">
    <div class="w3-bar">
      <button type="button" class="w3-run" id="w3Run" title="Run your program from the start">${ic('i-play')} Run</button>
      <button type="button" class="w3-stop" id="w3Stop" title="Stop, and go back to how your world starts">${ic('i-stop')} Stop</button>
      <div class="w3-tools" id="w3Tools" role="radiogroup" aria-label="What dragging does">
        <button type="button" class="w3-tool on" data-tool="move" role="radio" aria-checked="true" title="Drag the arrows to move the thing you clicked">Move</button>
        <button type="button" class="w3-tool" data-tool="resize" role="radio" aria-checked="false" title="Drag the handles to make the thing you clicked bigger or smaller">Resize</button>
      </div>
      <span class="w3-status" id="w3Status" role="status" aria-live="polite"></span>
      <button type="button" class="w3-full" id="w3Full" title="Show the world full screen, to play it or show it to the class">${FS_IC} <span>Full screen</span></button>
    </div>
    <div class="w3-canvas-wrap" id="w3Wrap">
      <canvas id="w3Canvas" tabindex="0" aria-label="Your 3D world. Drag to look around, scroll or pinch to zoom. Before you press Run, click a thing to move or resize it; while it runs, clicking fires its when-clicked blocks."></canvas>
      <div class="w3-loading" id="w3Loading">Getting the 3D world ready…</div>
      <div class="w3-tip" id="w3Tip"></div>
      <div class="w3-banner" id="w3Banner" role="status" aria-live="polite" hidden></div>
      <div class="w3-mons" id="w3Mons" aria-live="off"></div>
      <div class="w3-fsbar" id="w3FsBar">
        <button type="button" class="w3-run" id="w3FsRun" title="Run">${ic('i-play')} Run</button>
        <button type="button" class="w3-stop" id="w3FsStop" title="Stop">${ic('i-stop')} Stop</button>
        <button type="button" class="w3-stop w3-fsx" id="w3FsExit" title="Leave full screen (Esc)">${FS_OUT} <span>Exit full screen</span></button>
      </div>
      <div class="w3-goals" id="w3Goals" hidden>
        <button type="button" class="w3-goals-head" id="w3GoalsHead" aria-expanded="true"><span id="w3GoalsTitle">Goals</span> <b id="w3GoalsCount"></b></button>
        <ol id="w3GoalsList"></ol>
      </div>
      <div class="w3-pad" id="w3Pad" hidden>
        <div class="w3-dpad">
          <button type="button" data-k="up" aria-label="Forward">▲</button>
          <div class="w3-mid"><button type="button" data-k="left" aria-label="Left">◀</button><button type="button" data-k="right" aria-label="Right">▶</button></div>
          <button type="button" data-k="down" aria-label="Back">▼</button>
        </div>
        <button type="button" class="w3-jump" data-k="space" aria-label="Jump">Jump</button>
      </div>
    </div>
  </div>
</div>`;

function loadScript(src) {
  return new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = src;
    s.onload = () => ok(); s.onerror = () => no(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
}

let genReady = null;
function loadGenerator() {
  if (window.javascript && window.javascript.javascriptGenerator) return Promise.resolve();
  if (!genReady) genReady = loadScript(GEN_URL).catch(e => { genReady = null; throw e; });
  return genReady;
}

let theme = null;
function cjTheme(Blockly) {
  if (!theme) theme = Blockly.Theme.defineTheme('codejump3d', {
    base: Blockly.Themes.Zelos || Blockly.Themes.Classic,
    fontStyle: { family: "'Montserrat', sans-serif", weight: '600', size: 11 },
    componentStyles: {
      workspaceBackgroundColour: '#1e1e1e', toolboxBackgroundColour: '#2a2a2a', toolboxForegroundColour: '#fff',
      flyoutBackgroundColour: '#252526', flyoutForegroundColour: '#ccc', flyoutOpacity: 1, scrollbarColour: '#797979',
      insertionMarkerColour: '#fff', insertionMarkerOpacity: 0.3, scrollbarOpacity: 0.4, cursorColour: '#d0d0d0'
    }
  });
  return theme;
}

export function mount(root, host) {
  host = host || {};
  if (!document.querySelector('link[data-world-css]')) {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = CSS_URL; link.setAttribute('data-world-css', '');
    document.head.appendChild(link);
  }
  root.innerHTML = TEMPLATE;
  const $ = id => root.querySelector('#' + id);
  const Blockly = window.Blockly;
  const touchy = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  // portrait tablets show Code or the World (CodeJump's Code / Run switch)
  const panes = () => { if (window.cjPanes) window.cjPanes([['code', 'Code', 'i-code'], ['world', 'World', 'i-play']]); };
  panes();
  setMode(false);
  const sound = createSound();
  let ws = null, world = null, gen = null, alive = true, quiet = false, pendingProject = host.project || null, padWanted = false;
  let changeTimer = 0, editTimer = 0, selBlock = null, tool = 'move', staleWarned = false;
  const GIZMO = 'w3gizmo', LOAD = 'w3load', REMOTE = 'w3remote';
  let groupN = 0;
  const EDIT_TIP = (touchy ? 'Tap' : 'Click') + ' a thing to move it, or its block to find it. Press Run to play.';

  function status(msg, kind) { const s = $('w3Status'); s.textContent = msg || ''; s.className = 'w3-status' + (kind ? ' ' + kind : ''); }
  function toast(msg) { if (host.toast) host.toast(msg); }
  function setPad(on) { padWanted = on; $('w3Pad').hidden = !(on && touchy); }

  // ── editor ──
  function loadProject(p) {
    quiet = true;
    Blockly.Events.setGroup(LOAD + (++groupN)); // opening a project is not an edit (not sent to partners, not "unsaved")
    try {
      ws.clear();
      const data = p && p.blocks && typeof p.blocks === 'object' ? p.blocks : WB.starterProgram();
      setGoals(p && p.goals);
      monPos = cleanMons(p && p.monitors);
      if (world) world.forget();
      try { Blockly.serialization.workspaces.load(data, ws); } catch (e) {
        ws.clear(); Blockly.serialization.workspaces.load(WB.starterProgram(), ws);
        toast('Some blocks in this project couldn’t be loaded, so it starts from the example instead.');
      }
    } finally { quiet = false; Blockly.Events.setGroup(false); }
    goalsProgram();
    // start at the top-left of the program, where the "when Run is clicked" block sits
    try { const top = ws.getTopBlocks(true)[0]; if (top) { const xy = top.getRelativeToSurfaceXY(), sc = ws.scale; ws.scroll(-(xy.x * sc) + 20, -(xy.y * sc) + 20); } } catch (e) { /* hidden */ }
  }
  function getProject() {
    if (!ws) return pendingProject;
    const p = { blocks: Blockly.serialization.workspaces.save(ws) };
    if (goals && goals.goals) p.goals = goals.goals;
    if (Object.keys(monPos).length) p.monitors = monPos;
    return p;
  }

  // ── goals: a checklist that ticks itself while the program runs ──
  let goals = null, shownTicks = '', goalFrame = 0, allDoneSaid = false;
  function setGoals(g) {
    const clean = cleanGoals(g);
    goals = clean ? createGoals(clean) : null;
    shownTicks = ''; allDoneSaid = false;
    const box = $('w3Goals');
    box.hidden = !goals;
    $('w3Wrap').classList.toggle('has-goals', !!goals);
    if (!goals) return;
    $('w3GoalsTitle').textContent = goals.goals.title;
    $('w3GoalsList').innerHTML = goals.goals.list.map((x, i) => '<li data-i="' + i + '"><span class="w3-tick" aria-hidden="true"></span><span></span></li>').join('');
    goals.goals.list.forEach((x, i) => { $('w3GoalsList').children[i].lastChild.textContent = x.text; });
    goalsProgram();
  }
  function goalsProgram() { if (goals && ws) { goals.program(Blockly.serialization.workspaces.save(ws)); renderGoals(goals.ticks()); } }
  function renderGoals(ticks) {
    const key = ticks.join(',');
    if (key === shownTicks) return;
    shownTicks = key;
    const items = $('w3GoalsList').children;
    ticks.forEach((t, i) => { if (items[i]) { items[i].classList.toggle('done', !!t); items[i].setAttribute('aria-label', (t ? 'Done: ' : 'To do: ') + goals.goals.list[i].text); } });
    $('w3GoalsCount').textContent = ticks.filter(Boolean).length + '/' + ticks.length;
    const all = ticks.length && ticks.every(Boolean);
    $('w3Goals').classList.toggle('all', !!all);
    if (all && !allDoneSaid && world && world.running()) { allDoneSaid = true; toast('Every goal done. Brilliant!'); sound.play('win'); if (host.onGoalsDone) host.onGoalsDone(); }
  }
  function goalsFrame() {
    if (!goals || !world || !world.running()) return;
    if (++goalFrame % 6) return; // ten times a second is plenty
    renderGoals(goals.check(world));
  }

  // ── variables on the screen: "show variable" / "show timer" boxes, dragged anywhere, tapped to make big ──
  // monPos = { name: { x, y (0–1 across the world view), big } }, saved with the project
  let monPos = {}, monShown = [], monFrame = 0;
  function cleanMons(m) {
    const out = {};
    if (!m || typeof m !== 'object') return out;
    for (const k of Object.keys(m).slice(0, 40)) { const v = m[k]; if (!v || typeof v !== 'object' || String(k).length > 60) continue;
      const n = (x, d) => (typeof x === 'number' && isFinite(x) ? Math.max(0, Math.min(1, x)) : d);
      out[String(k)] = { x: n(v.x, 0), y: n(v.y, 0), big: !!v.big }; }
    return out;
  }
  const monLabel = n => (n === '#timer' ? 'timer' : n);
  function fmtVal(v) {
    if (typeof v === 'number') return isFinite(v) ? String(Math.round(v * 100) / 100) : '0';
    if (v == null) return '0';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    return String(v).slice(0, 40);
  }
  function renderMons(list) {
    monShown = list || [];
    const box = $('w3Mons');
    box.innerHTML = '';
    const goalsOn = !!goals;
    monShown.forEach((n, i) => {
      if (!monPos[n]) { // a new one goes under the last, on the left (on the right when the lesson checklist is there)
        const used = monShown.filter(m => monPos[m]).length;
        monPos[n] = { x: goalsOn ? 0.72 : 0.012, y: Math.min(0.85, 0.09 + used * 0.075), big: false };
      }
      const el = document.createElement('div');
      el.className = 'w3-mon' + (monPos[n].big ? ' big' : '') + (n === '#timer' ? ' timer' : '');
      el.dataset.n = n;
      el.title = (touchy ? 'Drag to move it. Tap it to make it big or small.' : 'Drag to move it. Click it to make it big or small.');
      el.innerHTML = '<span class="k"></span><b class="v">0</b>';
      el.querySelector('.k').textContent = monLabel(n);
      box.appendChild(el);
      placeMon(el);
      dragMon(el);
    });
    monValues(true);
  }
  function placeMon(el) {
    const p = monPos[el.dataset.n], W = $('w3Wrap');
    const maxX = Math.max(0, W.clientWidth - el.offsetWidth), maxY = Math.max(0, W.clientHeight - el.offsetHeight);
    el.style.left = Math.round(Math.min(maxX, p.x * W.clientWidth)) + 'px';
    el.style.top = Math.round(Math.min(maxY, p.y * W.clientHeight)) + 'px';
  }
  function monValues(force) {
    if (!monShown.length || !world) return;
    if (!force && ++monFrame % 4) return;
    const v = world.vars();
    for (const el of $('w3Mons').children) {
      const n = el.dataset.n, t = n === '#timer' ? String(Math.floor(world.timer() * 10) / 10) : fmtVal(v[n]);
      const b = el.querySelector('.v'); if (b.textContent !== t) b.textContent = t;
    }
  }
  function dragMon(el) {
    el.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault(); e.stopPropagation();
      const W = $('w3Wrap').getBoundingClientRect(), r0 = el.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top, x0 = e.clientX, y0 = e.clientY;
      let moved = false;
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* old browser */ }
      el.classList.add('drag');
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
        moved = true;
        const x = Math.max(0, Math.min(W.width - el.offsetWidth, ev.clientX - W.left - dx)), y = Math.max(0, Math.min(W.height - el.offsetHeight, ev.clientY - W.top - dy));
        el.style.left = x + 'px'; el.style.top = y + 'px';
        monPos[el.dataset.n] = Object.assign({}, monPos[el.dataset.n], { x: W.width ? x / W.width : 0, y: W.height ? y / W.height : 0 });
      };
      const up = () => {
        el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        el.classList.remove('drag');
        if (!moved) { const p = monPos[el.dataset.n]; p.big = !p.big; el.classList.toggle('big', p.big); placeMon(el); }
        if (host.onChange) host.onChange();
      };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }

  // ── full screen: the world on its own, for playing a finished game or showing the class ──
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  let fakeFull = false;
  function isFull() { return fakeFull || fsEl() === $('w3Wrap'); }
  function fullChanged() {
    const on = isFull();
    $('w3Wrap').classList.toggle('fs', on);
    $('w3Full').setAttribute('aria-pressed', String(on));
    if (world) world.resize();
    setTimeout(() => { if (world) world.resize(); for (const el of $('w3Mons').children) placeMon(el); }, 60);
    if (on) $('w3Canvas').focus({ preventScroll: true });
  }
  function enterFull() {
    const w = $('w3Wrap'), req = w.requestFullscreen || w.webkitRequestFullscreen;
    if (req) {
      try { const p = req.call(w); if (p && p.catch) p.catch(() => { fakeFull = true; fullChanged(); }); return; } catch (e) { /* fall through */ }
    }
    fakeFull = true; fullChanged(); // no full-screen API (an iPhone): fill the browser window instead
  }
  function exitFull() {
    if (fakeFull) { fakeFull = false; fullChanged(); return; }
    const ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (fsEl() && ex) { try { const p = ex.call(document); if (p && p.catch) p.catch(() => {}); } catch (e) { /* gone */ } }
  }
  document.addEventListener('fullscreenchange', fullChanged);
  document.addEventListener('webkitfullscreenchange', fullChanged);
  function fakeEsc(e) { if (fakeFull && e.key === 'Escape') exitFull(); }
  document.addEventListener('keydown', fakeEsc);

  // ── live collaboration ──
  // Two people changing the same thing at once can each end up with the other's value. Every full copy carries a time
  // and this screen's random id, and on every screen the newest copy wins, so everyone settles on the same blocks.
  let outBox = [], outTimer = 0, docTimer = 0, needDoc = false, mySent = null, retryTimer = 0;
  const cid = Math.random().toString(36).slice(2, 10);
  const newer = (a, b) => (a.t !== b.t ? a.t > b.t : a.cid > b.cid);
  const collabOn = () => !!(host.collab && host.collab.active());
  function flushOut() {
    outTimer = 0;
    if (outBox.length && collabOn()) host.collab.send({ k: 'w3_ev', evs: outBox });
    outBox = [];
  }
  function sendDocSoon() {
    clearTimeout(docTimer);
    docTimer = setTimeout(() => {
      docTimer = 0;
      if (!alive || !ws || !collabOn()) return;
      mySent = { t: Date.now(), cid };
      host.collab.send({ k: 'w3_doc', blocks: Blockly.serialization.workspaces.save(ws), t: mySent.t, cid });
    }, 1500);
  }
  function shareEvent(e) {
    try { outBox.push(e.toJson()); } catch (err) { return; }
    if (!outTimer) outTimer = setTimeout(flushOut, 100);
    sendDocSoon();
  }
  // the same blocks always compare equal, whatever order they were made in
  function same(a, b) {
    const norm = d => JSON.stringify(Object.assign({}, d, { blocks: d && d.blocks && Object.assign({}, d.blocks, { blocks: (d.blocks.blocks || []).slice().sort((x, y) => (x.id < y.id ? -1 : 1)) }) }));
    return norm(a) === norm(b);
  }
  function busy() {
    return (ws.isDragging && ws.isDragging()) || (Blockly.WidgetDiv && Blockly.WidgetDiv.isVisible()) || (Blockly.DropDownDiv && Blockly.DropDownDiv.isVisible());
  }
  function applyRemote(op) {
    if (!op) return;
    if (!ws) { if (op.k === 'w3_doc' && op.blocks) pendingProject = { blocks: op.blocks }; return; }
    const group = REMOTE + (++groupN);
    const undo = Blockly.Events.getRecordUndo ? Blockly.Events.getRecordUndo() : true;
    if (op.k === 'w3_ev' && Array.isArray(op.evs)) {
      Blockly.Events.setGroup(group);
      if (Blockly.Events.setRecordUndo) Blockly.Events.setRecordUndo(false); // Ctrl+Z only undoes your own changes
      try {
        for (const j of op.evs) { try { Blockly.Events.fromJson(j, ws).run(true); } catch (err) { needDoc = true; } }
      } finally { Blockly.Events.setGroup(false); if (Blockly.Events.setRecordUndo) Blockly.Events.setRecordUndo(undo); }
      return;
    }
    if (op.k === 'w3_doc' && op.blocks && typeof op.blocks === 'object') {
      const mine = Blockly.serialization.workspaces.save(ws);
      if (same(mine, op.blocks)) { needDoc = false; return; }
      // in the middle of a drag or typing in a field: try again in a moment
      if (busy()) { clearTimeout(retryTimer); retryTimer = setTimeout(() => applyRemote(op), 500); return; }
      if (!needDoc) {
        if (outTimer || docTimer) return; // your own change is on its way, and its newer copy will settle everyone
        const theirs = { t: Number(op.t) || 0, cid: String(op.cid || '') };
        if (mySent && newer(mySent, theirs)) return; // yours is newer: they'll take yours
      }
      const sx = ws.scrollX, sy = ws.scrollY;
      Blockly.Events.setGroup(group);
      if (Blockly.Events.setRecordUndo) Blockly.Events.setRecordUndo(false);
      try { ws.clear(); Blockly.serialization.workspaces.load(op.blocks, ws); } catch (err) { /* keep what we have */ } finally {
        Blockly.Events.setGroup(false); if (Blockly.Events.setRecordUndo) Blockly.Events.setRecordUndo(undo);
      }
      try { ws.scroll(sx, sy); } catch (err) { /* hidden */ }
      needDoc = false;
    }
  }

  // ── running, and the edit view (the world as it starts, before you press Run) ──
  function compile() {
    try { return WB.compile(Blockly, gen, ws); } catch (e) { status('Your blocks couldn’t be turned into a program: ' + e.message, 'bad'); return null; }
  }
  function setMode(playing) {
    $('w3Run').classList.toggle('on', playing);
    $('w3Tools').hidden = playing;
    $('w3Tip').textContent = touchy ? (playing ? 'Drag to look around · pinch to zoom' : 'Tap a thing to move it · drag to look around · pinch to zoom')
      : (playing ? 'Drag to look around · scroll to zoom' : 'Click a thing to move it · drag empty space to look around');
  }
  async function run() {
    sound.unlock(); // iPads only allow speech and sound that start from a tap, so unlock them inside the tap on Run
    if (!world || !ws) return;
    clearTimeout(editTimer);
    const code = compile(); if (code == null) return;
    status(''); setMode(true); staleWarned = false;
    if (goals) { goals.reset(); allDoneSaid = false; renderGoals(goals.ticks()); }
    const ok = await world.run(code);
    if (ok && world.running()) status('Running', 'ok');
    $('w3Canvas').focus({ preventScroll: true });
  }
  async function edit() {
    if (!world || !ws) return;
    clearTimeout(editTimer);
    const code = compile(); if (code == null) return;
    setMode(false); status(EDIT_TIP);
    await world.run(code, { layout: true });
    world.setTool(tool);
    if (selBlock) pickBlock(selBlock, true);
  }
  function editSoon() { clearTimeout(editTimer); editTimer = setTimeout(() => { if (alive && world && world.editing()) edit(); }, 300); }
  function stop() { if (world) edit(); }

  // ── linking objects and blocks ──
  function deselectBlock() { try { const b = Blockly.common.getSelected(); if (b) b.unselect(); } catch (e) { /* none */ } }
  // a block was chosen in the editor (or its object was clicked): show its object with the gizmo
  function pickBlock(id, quietly) {
    const block = id && ws.getBlockById(id);
    if (!block || !WB.MAKERS.includes(block.type)) { selBlock = null; world.select(null); return; }
    selBlock = id;
    const made = world.objectsOfBlock(id);
    if (made.length === 1) { world.select(made[0]); if (!quietly) status(tool === 'move' ? 'Drag the arrows to move it.' : 'Drag the handles to resize it.'); return; }
    world.select(null);
    if (quietly) return;
    if (made.length > 1) status('This block makes ' + made.length + ' things (it’s inside a loop), so change its numbers instead.');
    else status('This block hasn’t made anything yet. Is it inside “when Run is clicked”?');
  }
  function onPick(objId) {
    if (!objId) { selBlock = null; world.select(null); deselectBlock(); status(EDIT_TIP); return; }
    const blockId = world.blockOf(objId), block = blockId && ws.getBlockById(blockId);
    if (!block) return;
    pickBlock(blockId);
    block.select();
    try { ws.centerOnBlock(blockId); } catch (e) { /* hidden */ }
  }
  // the gizmo moved or resized an object: write the new numbers into the block that made it
  const r1 = v => Math.round(v * 10) / 10;
  function numberIn(block, name) {
    const t = block.getInputTargetBlock(name);
    return t && t.type === 'math_number' ? t : null;
  }
  function onEdit(e) {
    const block = e.blockId && ws.getBlockById(e.blockId);
    if (!block) { edit(); return; }
    const set = changes => {
      Blockly.Events.setGroup(GIZMO + Date.now());
      try { for (const [nb, v] of changes) nb.setFieldValue(String(v), 'NUM'); } finally { Blockly.Events.setGroup(false); }
    };
    if (e.kind === 'move') {
      const axes = ['X', 'Y', 'Z'].map(a => [a, numberIn(block, a)]);
      if (axes.some(([, nb]) => !nb)) { status('Its position comes from other blocks, so change those instead.', 'bad'); edit(); return; }
      set(axes.map(([a, nb]) => {
        let v = r1(Number(nb.getFieldValue('NUM')) + e.delta[a.toLowerCase()]);
        if (a === 'Y') v = Math.max(0, v);
        return [nb, v];
      }));
      status('Moved. Press Run to play.', 'ok');
      return;
    }
    // resize: boxes stretch on each axis, round shapes keep their shape, models scale evenly
    const f = e.factor, even = (f.x + f.y + f.z) / 3, flat = (f.x + f.z) / 2;
    const plan = { w3_box: { W: f.x, H: f.y, D: f.z }, w3_sphere: { W: even }, w3_cylinder: { W: flat, H: f.y }, w3_cone: { W: flat, H: f.y },
      w3_capsule: { W: flat, H: f.y }, w3_character: { SCALE: even }, w3_object: { SCALE: even } }[block.type] || {};
    const changes = [];
    for (const k in plan) {
      const nb = numberIn(block, k);
      if (!nb) { status('Its size comes from other blocks, so change those instead.', 'bad'); edit(); return; }
      changes.push([nb, Math.max(0.1, r1(Number(nb.getFieldValue('NUM')) * plan[k]))]);
    }
    set(changes);
    status('Resized. Press Run to play.', 'ok');
    editSoon(); // rebuild it at its new size
  }

  // ── keyboard: only when you're not typing in a box or a Blockly field ──
  function keyTarget(e) {
    const t = e.target;
    if (!t || !t.closest) return true;
    if (t.closest('input,textarea,select,[contenteditable="true"],.blocklyWidgetDiv,.blocklyDropDownDiv')) return false;
    if (document.querySelector('#cj-dialog:not(.hide), [id$="-modal"]:not(.hide)')) return false; // a CodeJump popup is open
    return root.offsetParent !== null;
  }
  function onKey(e) {
    if (!world || !alive || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = keyName(e.key); if (!k || !keyTarget(e)) return;
    const down = e.type === 'keydown';
    if (world.running() && (k === 'space' || k === 'up' || k === 'down' || k === 'left' || k === 'right')) {
      // keep arrow keys / space for the game (no page scroll), unless focus is in the blocks editor
      if (!e.target.closest || !e.target.closest('.w3-blocks')) e.preventDefault();
      else return;
    } else if (e.target.closest && e.target.closest('.w3-blocks')) return;
    if (down && e.repeat) return;
    world.key(k, down);
  }
  document.addEventListener('keydown', onKey);
  document.addEventListener('keyup', onKey);
  window.addEventListener('blur', () => { if (world) for (const k of ['up', 'down', 'left', 'right', 'space', 'w', 'a', 's', 'd']) world.key(k, false); });

  root.querySelectorAll('.w3-pad button').forEach(b => {
    const k = b.getAttribute('data-k');
    const dn = e => { e.preventDefault(); if (world) world.pad(k, true); };
    const up = e => { e.preventDefault(); if (world) world.pad(k, false); };
    b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
  });
  $('w3GoalsHead').onclick = () => {
    const box = $('w3Goals'), open = box.classList.toggle('min');
    $('w3GoalsHead').setAttribute('aria-expanded', String(!open));
  };
  $('w3Run').onclick = run;
  $('w3Stop').onclick = stop;
  $('w3FsRun').onclick = run;
  $('w3FsStop').onclick = stop;
  $('w3Full').onclick = () => (isFull() ? exitFull() : enterFull());
  $('w3FsExit').onclick = exitFull;
  root.querySelectorAll('.w3-tool').forEach(b => b.addEventListener('click', () => {
    tool = b.getAttribute('data-tool');
    root.querySelectorAll('.w3-tool').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); });
    if (world) world.setTool(tool);
    if (selBlock) pickBlock(selBlock);
  }));

  const ro = new ResizeObserver(() => { if (world) world.resize(); if (ws) Blockly.svgResize(ws); for (const el of $('w3Mons').children) placeMon(el); });
  ro.observe($('w3Wrap')); ro.observe($('w3Blocks'));

  // ── start up: generator + Havok, then the editor and the world ──
  const ready = (async () => {
    await loadGenerator();
    gen = window.javascript.javascriptGenerator;
    WB.defineBlocks(Blockly, gen, window.javascript.Order);
    ws = Blockly.inject($('w3Blocks'), {
      toolbox: WB.toolbox(), renderer: 'zelos', theme: cjTheme(Blockly), scrollbars: true, trashcan: true, media: window.CJ_BLOCKLY_MEDIA || 'https://unpkg.com/blockly@10.4.3/media/',
      move: { scrollbars: true, drag: true, wheel: false }, // drag empty space to move round the blocks (by finger too)
      zoom: { controls: true, wheel: true, startScale: touchy ? 0.85 : 0.75, maxScale: 2.5, minScale: 0.35, scaleSpeed: 1.1 },
      grid: { spacing: 24, length: 3, colour: 'rgba(255,255,255,0.08)', snap: true }
    });
    // Variables: Make a variable, set / change, then show / hide variable (for a number variable, not a thing the world makes),
    // then the variables to read. Things the world makes (player, tree1…) come last, after the number variables.
    ws.registerToolboxCategoryCallback('W3_VARIABLE', w => {
      const list = Blockly.Variables.flyoutCategory(w);
      const things = new Set();
      for (const blk of w.getAllBlocks(false)) if (WB.MAKERS.includes(blk.type)) { const f = blk.getField('VAR'), x = f && f.getVariable && f.getVariable(); if (x) things.add(x.getId()); }
      const nums = w.getVariablesOfType('').filter(v => !things.has(v.getId()));
      const typeOf = el => el.getAttribute && el.getAttribute('type');
      const fieldId = el => { const f = el.querySelector && el.querySelector('field[name="VAR"]'); return f ? f.getAttribute('id') : null; };
      // the "get" blocks: number variables first
      const gets = list.filter(el => typeOf(el) === 'variables_get'), rest = list.filter(el => typeOf(el) !== 'variables_get');
      gets.sort((x, y) => (things.has(fieldId(x)) ? 1 : 0) - (things.has(fieldId(y)) ? 1 : 0));
      const shows = [];
      const v = nums.find(x => /score/i.test(x.name)) || nums[0];
      if (v) {
        // set / change use that variable too (Blockly picks the newest, which is often a thing like prize)
        for (const el of rest) { const f = el.querySelector && el.querySelector('field[name="VAR"]'); if (f) { f.setAttribute('id', v.getId()); f.textContent = v.name; } }
        for (const t of ['w3_show_var', 'w3_hide_var']) {
          const el = Blockly.utils.xml.createElement('block'); el.setAttribute('type', t); el.setAttribute('gap', t === 'w3_hide_var' ? '24' : '8');
          const f = Blockly.utils.xml.createElement('field'); f.setAttribute('name', 'VAR'); f.setAttribute('id', v.getId()); f.textContent = v.name; el.appendChild(f);
          shows.push(el);
        }
      } else {
        const lab = Blockly.utils.xml.createElement('label'); lab.setAttribute('text', 'Make a variable (like score) to show it on the screen'); shows.push(lab);
      }
      return rest.concat(shows, gets);
    });
    // any value can go in any socket, like CodeJump's other editors (the runtime turns values into numbers/colours)
    try { ws.connectionChecker.doTypeChecks = () => true; } catch (e) { /* older Blockly */ }
    loadProject(pendingProject);
    ws.addChangeListener(e => {
      if (quiet) return;
      const grp = String(e.group || '');
      if (grp.startsWith(LOAD)) return; // opening a project
      if (e.isUiEvent) {
        if (e.type === Blockly.Events.SELECTED && world && world.editing() && e.newElementId !== selBlock) pickBlock(e.newElementId);
        return;
      }
      if (!grp.startsWith(REMOTE) && collabOn()) shareEvent(e); // a partner's change isn't sent back
      clearTimeout(changeTimer); changeTimer = setTimeout(() => { if (!alive) return; goalsProgram(); if (host.onChange) host.onChange(); }, 250);
      if (!world || grp.startsWith(GIZMO)) return; // the gizmo already moved it
      if (world.editing()) editSoon(); // the starting layout follows your blocks as you change them
      else if (world.running() && !staleWarned) { staleWarned = true; status('You changed your blocks: press Run to try them.'); }
    });

    let havok = null;
    try { havok = await B.HavokPhysics(); } catch (e) { toast('Physics couldn’t start, so things won’t fall or bump.'); }
    if (!alive) return;
    world = createWorld(B, { canvas: $('w3Canvas'), havok, loadAsset, onError: m => status(m, 'bad'), onPad: setPad, onPick, onEdit, gizmoScale: touchy ? 1.9 : 1.3,
      sound: sound, onFrame: () => { goalsFrame(); monValues(); }, onMonitors: renderMons, onBanner: t => { const el = $('w3Banner'); el.textContent = t; el.hidden = !t; },
      onLoading: n => {
        if (n > 0) { status('Loading models…'); return; }
        if ($('w3Status').textContent === 'Loading models…') { if (world && world.running()) status('Running', 'ok'); else status(EDIT_TIP); }
      } });
    $('w3Loading').hidden = true;
    world.start(); world.resize();
    edit();
  })().catch(e => {
    console.error(e);
    if (host.failed) host.failed(e);
    else $('w3Loading').textContent = 'The 3D world could not start. Try again, or refresh the page.';
  });

  return {
    ready,
    getProject,
    setProject(p) {
      panes();
      pendingProject = p || null;
      if (!ws) return;
      loadProject(pendingProject);
      selBlock = null;
      if (world) { world.start(); world.resize(); Blockly.svgResize(ws); edit(); }
    },
    resume() {
      panes();
      if (world) { world.start(); world.resize(); if (!world.running() && !world.editing()) edit(); }
      if (ws) Blockly.svgResize(ws);
      setPad(padWanted);
    },
    pause() { exitFull(); if (world) { world.stop(); world.pause(); } setMode(false); status(''); },
    destroy() {
      alive = false; ro.disconnect(); exitFull();
      document.removeEventListener('fullscreenchange', fullChanged); document.removeEventListener('webkitfullscreenchange', fullChanged); document.removeEventListener('keydown', fakeEsc);
      document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKey);
      if (world) world.dispose(); if (ws) ws.dispose();
      root.innerHTML = '';
    },
    applyRemote,
    _world: () => world, _ws: () => ws, _goals: () => goals, _mons: () => monPos, _full: () => isFull()
  };
}
