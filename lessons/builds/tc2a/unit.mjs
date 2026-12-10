// Robot algorithms — the unit that follows Teach Computing Year 2, Programming A (lessons/units/tc2a.js). One place for
// every lesson's starter (SPECS), its pictures (PAINTS, drawn into editable Stage drawings by the app's own vecRecord), the
// intended answer (ANSWERS) and the mats, so the starters (lessons/builds/tc2a-*.mjs → make-starters.mjs) and the tests
// (tests/unit-tc2a.test.mjs) can never drift apart. This folder is not a lesson: make-starters.mjs only reads the *.mjs
// files directly in builds/.
//
// The Teach Computing unit uses a physical floor robot on a paper mat. Here the robot is Zippy, a small delivery robot seen
// from above in the Key Stage 1 picture-block editor, and the mats are backdrops. Everything sits on the picture blocks'
// own grid: one square is 48 px across and 38 px up/down, so "move forwards 1" is exactly one road square.
//
// A spec: { backdrops: [{name, opt}] (opt = a mat: roads, stops, start, places, trees, shelf), sprites: [{name, costumes:
//   [{name, paint, opt}], x, y (stage pixels), dir? (90 = facing right), ks1? (picture-block scripts)}], sel? }.
// An answer: { sprites: { <name>: ks1 scripts }, place?: { <name>: [x, y] } (lesson 4: where the places are dragged to) }.

// ───────────────────────────── the grid and the mats ─────────────────────────────
export const X = c => 24 + 48 * c, Y = r => 22 + 38 * r; // the middle of square (column c, row r); 20 columns × 15 rows
const line = (c0, r0, c1, r1) => { const out = []; for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) out.push([c, r]); return out; };
const uniq = cells => [...new Map(cells.map(p => [p.join(), p])).values()];
// Parcel Lane (lesson 1): one lane from the depot to the bakery, with two side roads that lead somewhere else
const LANE = uniq([...line(3, 11, 13, 11), ...line(8, 4, 8, 11), ...line(8, 7, 11, 7)]);
// Four Ways (lesson 2): a comb of roads. The same three blocks in a different order end at a different place
const COMB = uniq([...line(4, 12, 13, 12), ...line(4, 3, 4, 12), ...line(7, 6, 7, 12), ...line(10, 9, 10, 12)]);
// Parcel Town (lessons 3 to 6): three streets across, three streets down and a short road from the depot
const TOWN = uniq([...line(4, 3, 16, 3), ...line(4, 7, 16, 7), ...line(4, 11, 16, 11), ...line(4, 3, 4, 11), ...line(10, 3, 10, 11), ...line(16, 3, 16, 11), ...line(2, 7, 3, 7)]);
export const COLOURS = { bakery: '#e64980', school: '#1c7ed6', farm: '#e03131', post: '#7048e8', pond: '#2b8a3e' };
export const MATS = {
  lane: { roads: LANE, start: { c: 3, r: 11, dir: 90 }, stops: { bakery: [11, 7] },
    places: [['depot', 96, 440], ['bakery', 552, 227], ['pond', 722, 432], ['school', 408, 82]],
    trees: [[60, 60], [150, 120], [70, 230], [220, 300], [250, 180], [660, 80], [800, 150], [880, 60], [860, 300], [700, 300], [300, 520], [560, 520], [880, 520], [520, 380]] },
  comb: { roads: COMB, start: { c: 4, r: 12, dir: 90 }, stops: { bakery: [10, 9], school: [7, 6], farm: [4, 3], pond: [13, 12] },
    places: [['depot', 144, 478], ['bakery', 504, 303], ['school', 360, 189], ['farm', 216, 75], ['pond', 722, 470]],
    trees: [[60, 80], [80, 250], [70, 380], [470, 90], [600, 160], [640, 60], [800, 100], [900, 220], [700, 300], [840, 360], [620, 400], [900, 500], [330, 540], [560, 540]] },
  town: { roads: TOWN, start: { c: 2, r: 7, dir: 90 }, stops: { post: [10, 3], bakery: [7, 7], school: [13, 7], farm: [7, 11], pond: [13, 11] },
    places: [['depot', 48, 288], ['post', 504, 58], ['bakery', 360, 210], ['school', 648, 210], ['farm', 360, 362], ['pond', 648, 362]],
    trees: [[60, 60], [150, 130], [60, 190], [130, 400], [50, 480], [300, 60], [700, 60], [890, 90], [900, 250], [880, 420], [200, 520], [420, 520], [600, 524], [800, 520], [282, 176], [736, 404]] },
  // lesson 4: the town's roads with nothing built yet. The places are characters, waiting on the sand at the bottom
  blank: { roads: TOWN, start: { c: 2, r: 7, dir: 90 }, stops: {}, shelf: 1, places: [['depot', 48, 288]], trees: [[60, 60], [60, 190], [890, 90], [900, 250]] }
};
const key = (c, r) => c + ',' + r;
export const onRoad = (mat, c, r) => MATS[mat].roads.some(p => p[0] === c && p[1] === r);

// ───────────────────────────── a floor robot on paper: what a picture-block program does on the grid ─────────────────────────────
// run(script, {c, r, dir}) → { c, r, dir, cells: every square driven over (with the start), says: [{text, c, r}], moves }
// The same rules as the app (ks1RunOne): forwards/backwards go the way the robot faces; a quarter turn is 90 degrees.
export function run(script, from) {
  const st = { c: from.c, r: from.r, dir: from.dir == null ? 90 : from.dir, cells: [[from.c, from.r]], says: [], moves: 0 };
  const step = (dc, dr, n) => { for (let i = 0; i < n; i++) { st.c += dc; st.r += dr; st.cells.push([st.c, st.r]); } st.moves++; };
  const seq = (blocks, depth) => {
    for (const b of blocks) {
      const n = b.n == null ? 1 : b.n, a = st.dir * Math.PI / 180, fc = Math.round(Math.sin(a)), fr = Math.round(-Math.cos(a));
      if (b.t === 'fwd') step(fc, fr, n); else if (b.t === 'back') step(-fc, -fr, n);
      else if (b.t === 'qR') st.dir = (st.dir + 90 * n) % 360; else if (b.t === 'qL') st.dir = (((st.dir - 90 * n) % 360) + 360) % 360;
      else if (b.t === 'right') step(1, 0, n); else if (b.t === 'left') step(-1, 0, n); else if (b.t === 'up') step(0, -1, n); else if (b.t === 'down') step(0, 1, n);
      else if (b.t === 'say') st.says.push({ text: b.text || '', c: st.c, r: st.r });
      else if (b.t === 'home') { st.c = from.c; st.r = from.r; st.dir = from.dir == null ? 90 : from.dir; st.cells.push([st.c, st.r]); }
      else if (b.t === 'repeat' && depth < 4) { for (let k = 0; k < Math.max(1, n); k++) seq(b.body || [], depth + 1); }
      else if (b.t === 'forever' && depth < 4) { seq(b.body || [], depth + 1); return; }
      else if (b.t === 'stop' || b.t === 'go_page') return;
    }
  };
  seq((script || []).slice(1), 0);
  return st;
}
// the first program of a sprite that starts with a given block ('flag' or 'tap')
export const scriptOf = (scripts, hat) => (scripts || []).find(sc => sc && sc[0] && sc[0].t === hat) || null;
// Does a program drive from the mat's start to a stop, on the road all the way?
export function drive(mat, script, from) {
  const m = MATS[mat], out = run(script, from || m.start);
  return Object.assign(out, { road: out.cells.every(p => onRoad(mat, p[0], p[1])), at: Object.keys(m.stops).find(k => m.stops[k][0] === out.c && m.stops[k][1] === out.r) || '',
    visits: Object.keys(m.stops).filter(k => out.cells.some(p => p[0] === m.stops[k][0] && p[1] === m.stops[k][1])) });
}

// ───────────────────────────── pictures (each runs in the page on a recording 2D context) ─────────────────────────────
// A mat: grass, road squares you can count (two tones, like paving), a yellow start square, a coloured stop square by each
// place, and the places themselves. PP = every picture in this file, so the mat can draw the places.
function mat(c, o, PP) {
  const X = i => 24 + 48 * i, Y = r => 22 + 38 * r, T = Math.PI * 2;
  c.fillStyle = '#8fce6a'; c.fillRect(0, 0, 960, 576);
  c.fillStyle = '#9ad777'; for (let i = 0; i < 10; i++) c.fillRect(i * 96, 0, 48, 576);
  if (o.shelf) { c.fillStyle = '#f3e2b3'; c.fillRect(0, 466, 960, 110); c.fillStyle = '#dcc48a'; c.fillRect(0, 466, 960, 5); }
  (o.trees || []).forEach(p => { c.save(); c.translate(p[0], p[1]); PP.tree(c); c.restore(); });
  o.roads.forEach(p => { c.fillStyle = '#7d766a'; c.fillRect(X(p[0]) - 25, Y(p[1]) - 20, 50, 40); });
  o.roads.forEach(p => { c.fillStyle = (p[0] + p[1]) % 2 ? '#efe9dc' : '#d6cdb9'; c.beginPath(); c.roundRect(X(p[0]) - 22, Y(p[1]) - 17, 44, 34, 5); c.fill(); });
  (o.stops || []).forEach(p => {
    c.fillStyle = p[2]; c.beginPath(); c.roundRect(X(p[0]) - 22, Y(p[1]) - 17, 44, 34, 5); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 9, 0, T); c.fill();
    c.fillStyle = p[2]; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 4.5, 0, T); c.fill();
  });
  if (o.start) {
    const x = X(o.start[0]), y = Y(o.start[1]);
    c.fillStyle = '#ffd43b'; c.beginPath(); c.roundRect(x - 22, y - 17, 44, 34, 5); c.fill();
    c.strokeStyle = '#e67700'; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 18, y - 13, 36, 26, 4); c.stroke();
  }
  (o.places || []).forEach(p => { c.save(); c.translate(p[1], p[2]); PP[p[0]](c); c.restore(); });
}
// Places are drawn round (0, 0), about 96 wide and 76 tall (two squares each way), seen from the front like a map picture.
function shadow(c) { c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill(); }
function bakery(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fff3d6'; c.fillRect(-40, -8, 80, 44);
  c.fillStyle = '#e64980'; c.beginPath(); c.moveTo(-47, -8); c.lineTo(-34, -37); c.lineTo(34, -37); c.lineTo(47, -8); c.closePath(); c.fill();
  for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#f783ac'; c.fillRect(-40 + i * 10, -8, 10, 9); }
  c.fillStyle = '#7b4a1e'; c.fillRect(-8, 10, 16, 26);
  c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(4, 24, 1.8, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#a5d8ff'; c.fillRect(-34, 8, 20, 16); c.fillRect(14, 8, 20, 16);
  c.fillStyle = '#d9902f'; [[-24, 19], [24, 19]].forEach(p => { c.beginPath(); c.ellipse(p[0], p[1], 7, 4, 0, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, -23, 11, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#d9902f'; c.beginPath(); c.ellipse(0, -22, 8, 5.5, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8a5a17'; c.lineWidth = 1.5; [-3, 0, 3].forEach(x => { c.beginPath(); c.moveTo(x - 1, -25); c.lineTo(x + 1, -20); c.stroke(); });
}
function school(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffd8a8'; c.fillRect(-42, -6, 84, 42);
  c.fillStyle = '#1c7ed6'; c.fillRect(-46, -14, 92, 10);
  c.fillStyle = '#ffd8a8'; c.fillRect(-13, -30, 26, 18);
  c.fillStyle = '#1c7ed6'; c.beginPath(); c.moveTo(-17, -29); c.lineTo(0, -39); c.lineTo(17, -29); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, -21, 6.5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#343a40'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -25); c.lineTo(0, -21); c.lineTo(3, -19); c.stroke();
  c.fillStyle = '#1864ab'; c.fillRect(-9, 12, 18, 24);
  c.strokeStyle = '#ffd8a8'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 12); c.lineTo(0, 36); c.stroke();
  c.fillStyle = '#e7f5ff'; [-34, -22, 14, 26].forEach(x => { c.fillRect(x, 4, 9, 12); c.fillRect(x, 21, 9, 10); });
}
function farm(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e03131'; c.beginPath(); c.moveTo(-30, 36); c.lineTo(-30, -8); c.lineTo(-18, -28); c.lineTo(18, -28); c.lineTo(30, -8); c.lineTo(30, 36); c.closePath(); c.fill();
  c.fillStyle = '#862e2e'; c.beginPath(); c.moveTo(-35, -6); c.lineTo(-21, -32); c.lineTo(21, -32); c.lineTo(35, -6); c.lineTo(29, -6); c.lineTo(17, -26); c.lineTo(-17, -26); c.lineTo(-29, -6); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(-13, 6, 26, 30);
  c.fillStyle = '#e03131'; c.fillRect(-10, 9, 20, 27);
  c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-10, 9); c.lineTo(10, 36); c.moveTo(10, 9); c.lineTo(-10, 36); c.stroke();
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, -13, 6, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f2c94c'; c.beginPath(); c.roundRect(32, 16, 15, 20, 4); c.fill();
  c.strokeStyle = '#c99a1c'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(32, 23); c.lineTo(47, 23); c.moveTo(32, 30); c.lineTo(47, 30); c.stroke();
  c.strokeStyle = '#8d5a2b'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-47, 22); c.lineTo(-31, 22); c.moveTo(-47, 30); c.lineTo(-31, 30); c.moveTo(-44, 16); c.lineTo(-44, 36); c.moveTo(-36, 16); c.lineTo(-36, 36); c.stroke();
}
function post(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f1ecff'; c.fillRect(-28, -8, 68, 44);
  c.fillStyle = '#7048e8'; c.beginPath(); c.moveTo(-34, -8); c.lineTo(-24, -34); c.lineTo(36, -34); c.lineTo(46, -8); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(-8, -30, 28, 18);
  c.strokeStyle = '#7048e8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -30); c.lineTo(6, -19); c.lineTo(20, -30); c.stroke();
  c.fillStyle = '#5f3dc4'; c.fillRect(-2, 10, 16, 26);
  c.fillStyle = '#d0bfff'; c.fillRect(-22, 6, 14, 14); c.fillRect(20, 6, 14, 14);
  c.fillStyle = '#e03131'; c.beginPath(); c.roundRect(-46, 8, 14, 28, 5); c.fill();
  c.fillStyle = '#212529'; c.fillRect(-43, 15, 8, 2.5);
}
function pond(c) {
  c.fillStyle = '#d9c184'; c.beginPath(); c.ellipse(0, 4, 47, 32, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#4dabf7'; c.beginPath(); c.ellipse(0, 4, 42, 27, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#74c0fc'; c.beginPath(); c.ellipse(-8, -2, 22, 10, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2f9e44'; [[-24, 14, 8], [22, -8, 7], [10, 20, 6]].forEach(p => { c.beginPath(); c.arc(p[0], p[1], p[2], 0.5, Math.PI * 2); c.lineTo(p[0], p[1]); c.closePath(); c.fill(); });
  c.fillStyle = '#f783ac'; c.beginPath(); c.arc(22, -8, 2.8, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-4, 4, 11, 7, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(6, -3, 5.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ff922b'; c.beginPath(); c.moveTo(10, -4); c.lineTo(18, -2); c.lineTo(10, 0); c.closePath(); c.fill();
  c.fillStyle = '#212529'; c.beginPath(); c.arc(7, -4.5, 1.2, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#2b8a3e'; c.lineWidth = 2.5; [[-38, -6], [-33, -12], [36, 14]].forEach(p => { c.beginPath(); c.moveTo(p[0], p[1] + 12); c.lineTo(p[0], p[1] - 10); c.stroke(); });
  c.fillStyle = '#8d5a2b'; [[-38, -6], [-33, -12], [36, 14]].forEach(p => { c.beginPath(); c.roundRect(p[0] - 2.5, p[1] - 16, 5, 10, 2.5); c.fill(); });
}
function depot(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(0, 36, 47, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#dee2e6'; c.fillRect(-42, -12, 84, 48);
  c.fillStyle = '#0c8599'; c.fillRect(-46, -28, 92, 18);
  c.fillStyle = '#ffffff'; c.fillRect(-16, -25, 12, 12); c.fillRect(-1, -25, 12, 12);
  c.strokeStyle = '#0c8599'; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -25); c.lineTo(-10, -13); c.moveTo(5, -25); c.lineTo(5, -13); c.stroke();
  c.fillStyle = '#868e96'; c.fillRect(-4, 0, 40, 36);
  c.strokeStyle = '#495057'; c.lineWidth = 1.5; for (let y = 6; y < 36; y += 7) { c.beginPath(); c.moveTo(-4, y); c.lineTo(36, y); c.stroke(); }
  c.fillStyle = '#b9772f'; c.fillRect(-38, 20, 16, 16); c.fillRect(-22, 24, 12, 12); c.fillRect(-34, 6, 14, 14);
  c.strokeStyle = '#f3d9a4'; c.lineWidth = 2; c.beginPath(); c.moveTo(-30, 20); c.lineTo(-30, 36); c.moveTo(-16, 24); c.lineTo(-16, 36); c.moveTo(-27, 6); c.lineTo(-27, 20); c.stroke();
}
function tree(c) {
  c.fillStyle = 'rgba(40,70,20,0.25)'; c.beginPath(); c.ellipse(3, 12, 17, 8, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2f9e44'; c.beginPath(); c.arc(0, 0, 17, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#51cf66'; c.beginPath(); c.arc(-4, -5, 10, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#8ce99a'; c.beginPath(); c.arc(-6, -7, 4, 0, Math.PI * 2); c.fill();
}
// Zippy the delivery robot, seen from above and facing right (the way a character faces before it turns): an orange bumper
// and two lamps at the front, a white arrow on top that points forwards, and a parcel on the back.
function zippy(c) {
  c.fillStyle = '#343a40'; [[-13, -16], [3, -16], [-13, 12], [3, 12]].forEach(p => { c.beginPath(); c.roundRect(p[0], p[1], 10, 4, 2); c.fill(); });
  c.fillStyle = '#0b7a70'; c.beginPath(); c.roundRect(-18, -13, 35, 26, 7); c.fill();
  c.fillStyle = '#20c9b5'; c.beginPath(); c.roundRect(-16.5, -11.5, 32, 23, 6); c.fill();
  c.fillStyle = '#ff922b'; c.beginPath(); c.roundRect(13, -10, 6, 20, 3); c.fill();
  c.fillStyle = '#b9772f'; c.fillRect(-14, -7, 13, 14);
  c.strokeStyle = '#f3d9a4'; c.lineWidth = 2; c.beginPath(); c.moveTo(-7.5, -7); c.lineTo(-7.5, 7); c.stroke();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(1, -4.5); c.lineTo(7, 0); c.lineTo(1, 4.5); c.closePath(); c.fill();
  [[9.5, -7], [9.5, 7]].forEach(p => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(p[0], p[1], 3.2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#212529'; c.beginPath(); c.arc(p[0] + 1, p[1], 1.5, 0, Math.PI * 2); c.fill(); });
}
// The guess pin (lesson 3): its point is at (0, 0), so the point marks the square
function pin(c) {
  c.fillStyle = 'rgba(40,40,40,0.3)'; c.beginPath(); c.ellipse(0, 1, 9, 3.5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f08c00'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-11, -22); c.lineTo(11, -22); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, -27, 13, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, -27, 6, 0, Math.PI * 2); c.fill();
}
export const PAINTS = { mat: mat.toString(), shadow: shadow.toString(), bakery: bakery.toString(), school: school.toString(), farm: farm.toString(), post: post.toString(),
  pond: pond.toString(), depot: depot.toString(), tree: tree.toString(), zippy: zippy.toString(), pin: pin.toString() };

// ───────────────────────────── the build (runs in the page; used by every tc2a-*.mjs) ─────────────────────────────
export function build({ spec, paints }) {
  startNewStage('ks1');
  const PP = {}; for (const k in paints) PP[k] = (0, eval)('(' + paints[k] + ')');
  const bd = b => ({ name: b.name, vec: { w: 960, h: 576, shapes: vecRecord(c => PP.mat(c, b.opt, PP), [1, 0, 0, 1, -480, -288]) } });
  const co = c => ({ name: c.name, vec: { w: 480, h: 360, shapes: vecRecord(x => PP[c.paint](x, c.opt)) } });
  const sprites = spec.sprites.map((d, i) => {
    const s = blankSprite(d.name, i);
    // a drawn Key Stage 1 costume is shown at three quarters of its size, so 133 shows it as drawn (one square = 48 × 38)
    s.costumes = d.costumes.map(co); s.costumeIdx = 0; s.size = d.size || 133; s.dir = d.dir == null ? 90 : d.dir; s.visible = true;
    s.x = d.x; s.y = d.y; s.xml = ''; s.ks1 = d.ks1 ? JSON.parse(JSON.stringify(d.ks1)) : [];
    return s;
  });
  stageState.sprites.length = 0; sprites.forEach(s => stageState.sprites.push(s));
  stageState.backdrops = spec.backdrops.map(bd); stageState.backdropIdx = 0; stageState.bg = '#8fce6a';
  stageState.vars = []; stageState.lists = [];
  stageSel = spec.sel || 0;
  stageState.pages = [{ sprites: stageState.sprites, backdropIdx: 0 }]; stageState.pageIdx = 0;
  const s = stageState.sprites[stageSel]; ks1Target = { si: s.ks1.length ? 0 : -1, rep: -1 };
  ks1RenderSprites(); ks1RenderScripts(); ks1RenderPages();
}
export function args(id) { if (!SPECS[id]) throw new Error('no tc2a spec ' + id); return { spec: SPECS[id], paints: PAINTS }; }

// ───────────────────────────── picture blocks, written compactly ─────────────────────────────
const k = (t, n) => n === undefined ? { t } : { t, n };
const flag = () => k('flag'), tap = () => k('tap'), fwd = n => k('fwd', n), qR = () => k('qR', 1), qL = () => k('qL', 1), say = text => ({ t: 'say', text });

// ───────────────────────────── starters ─────────────────────────────
const backdrop = (name, m) => ({ name, opt: { roads: MATS[m].roads, start: [MATS[m].start.c, MATS[m].start.r], shelf: MATS[m].shelf || 0, trees: MATS[m].trees, places: MATS[m].places,
  stops: Object.entries(MATS[m].stops).map(([p, cr]) => [cr[0], cr[1], COLOURS[p]]) } });
const ZIPPY = (m, ks1) => ({ name: 'Zippy', costumes: [{ name: 'Zippy', paint: 'zippy' }], x: X(MATS[m].start.c), y: Y(MATS[m].start.r), dir: MATS[m].start.dir, ks1 });
const PLACE = (name, paint, x) => ({ name, costumes: [{ name: paint, paint }], x, y: 524 });
export const SHELF = ['Bakery', 'School', 'Farm', 'Post office', 'Pond']; // lesson 4's places, in the order they wait on the sand
export const SPECS = {
  // 1 Giving instructions: the first instruction is in place. Pupils add the rest of the sequence, one block at a time
  'tc2a-1-lane': { backdrops: [backdrop('Parcel Lane', 'lane')], sprites: [ZIPPY('lane', [[flag(), fwd(5)]])] },
  // 2 Same but different: three blocks reach the bakery. The same three blocks in another order reach another place
  'tc2a-2-order': { backdrops: [backdrop('Four Ways', 'comb')], sprites: [ZIPPY('comb', [[flag(), fwd(6), qL(), fwd(3)]])] },
  // 3 Making predictions: program 1 (the flag) is finished: predict, run, compare. Program 2 (tap Zippy) should go on to the
  //   school, but its last number is wrong: work the number out before running it
  'tc2a-3-predict': { backdrops: [backdrop('Parcel Town', 'town')], sprites: [
    ZIPPY('town', [[flag(), fwd(2), qR(), fwd(4), qL(), fwd(3)], [tap(), fwd(3), qL(), fwd(4), qR(), fwd(1)]]),
    { name: 'Guess', costumes: [{ name: 'pin', paint: 'pin' }], x: 904, y: 548 }] },
  // 4 Mats and routes: the roads are ready but the town is empty. The places wait on the sand to be dragged onto the mat
  'tc2a-4-mat': { backdrops: [backdrop('My town mat', 'blank')], sprites: [ZIPPY('blank', [[flag()]]),
    PLACE('Bakery', 'bakery', 140), PLACE('School', 'school', 310), PLACE('Farm', 'farm', 480), PLACE('Post office', 'post', 650), PLACE('Pond', 'pond', 820)] },
  // 5 Algorithm design: from the depot to the post office. The program is empty: the algorithm is designed on paper first
  'tc2a-5-design': { backdrops: [backdrop('Parcel Town', 'town')], sprites: [ZIPPY('town', [[flag()]])] },
  // 6 Debugging: part 1 of the delivery round is written, with two bugs (a number and a turn). Parts 2 and 3 are the pupils'
  'tc2a-6-round': { backdrops: [backdrop('Parcel Town', 'town')], sprites: [ZIPPY('town', [[flag(), fwd(2), qL(), fwd(3), qL(), fwd(6), say('Post!')]])] }
};

// ───────────────────────────── the intended answers ─────────────────────────────
// lesson 2: every order of the three blocks, and where it ends
export const ORDERS = { bakery: [fwd(6), qL(), fwd(3)], school: [fwd(3), qL(), fwd(6)], farm: [qL(), fwd(6), fwd(3)], pond: [fwd(6), fwd(3), qL()] };
// lesson 4: one finished mat (where each place is dragged to) and two different routes from the depot to its bakery
export const MAT4 = { Bakery: [360, 210], School: [648, 210], Farm: [648, 362], 'Post office': [504, 58], Pond: [360, 362] };
export const ROUTES4 = [[flag(), fwd(5)], [flag(), fwd(2), qR(), fwd(4), qL(), fwd(6), qL(), fwd(4), qL(), fwd(3)]];
// lesson 5: two different algorithms for the same task
export const ROUTES5 = [[flag(), fwd(2), qL(), fwd(4), qR(), fwd(6), say('Post for you!')], [flag(), fwd(8), qL(), fwd(4), say('Post for you!')]];
export const ANSWERS = {
  'tc2a-1-lane': { sprites: { Zippy: [[flag(), fwd(5), qL(), fwd(4), qR(), fwd(3)]] } },
  'tc2a-2-order': { sprites: { Zippy: [[flag(), ...ORDERS.school]] } },
  'tc2a-3-predict': { sprites: { Zippy: [[flag(), fwd(2), qR(), fwd(4), qL(), fwd(3)], [tap(), fwd(3), qL(), fwd(4), qR(), fwd(3)]] } },
  'tc2a-4-mat': { place: MAT4, sprites: { Zippy: [ROUTES4[0]] } },
  'tc2a-5-design': { sprites: { Zippy: [ROUTES5[0]] } },
  // the example project: part 1 to the post office (debugged), part 2 to the farm, part 3 to the school
  'tc2a-6-round': { sprites: { Zippy: [[flag(), fwd(2), qL(), fwd(4), qR(), fwd(6), say('Post!'),
    qR(), fwd(8), qR(), fwd(3), say('Hay!'),
    fwd(3), qR(), fwd(4), qR(), fwd(9), say('Books!')]] } }
};

// ───────────────────────────── lesson 4: is the mat usable? ─────────────────────────────
// places = { name: [x, y] } (the middle of each place, in stage pixels). A usable mat: every place is on the grass (off the
// sand, not on a road and not on the depot), no two places overlap, and every place has a road square beside it (within half a square).
export function matCheck(places) {
  const names = Object.keys(places), HW = 48, HH = 38;
  const box = p => [p[0] - HW, p[1] - HH, p[0] + HW, p[1] + HH];
  const hit = (a, b, pad = 0) => a[0] < b[2] + pad && b[0] < a[2] + pad && a[1] < b[3] + pad && b[1] < a[3] + pad;
  const cellBox = ([c, r]) => [X(c) - 24, Y(r) - 19, X(c) + 24, Y(r) + 19];
  const roads = MATS.blank.roads.map(cellBox), depot = box([48, 288]);
  const onMat = names.every(n => places[n][1] + HH <= 466 && places[n][1] - HH >= 0 && places[n][0] - HW >= 0 && places[n][0] + HW <= 960);
  const clear = names.every(n => !roads.some(r => hit(box(places[n]), r, -4)) && !hit(box(places[n]), depot, -4));
  const apart = names.every((n, i) => names.slice(i + 1).every(m => !hit(box(places[n]), box(places[m]), -4)));
  const reach = names.every(n => roads.some(r => hit(box(places[n]), r, 24)));
  return [
    { text: 'Every place is on the mat, off the sand', ok: names.length > 0 && onMat },
    { text: 'No place covers a road or the depot', ok: names.length > 0 && clear },
    { text: 'No two places overlap', ok: names.length > 0 && apart },
    { text: 'Every place has a road beside it', ok: names.length > 0 && reach }];
}
// the road squares beside a place (where Zippy can stop to deliver)
export function doorsteps(p) {
  return MATS.blank.roads.filter(([c, r]) => Math.abs(X(c) - p[0]) <= 48 + 24 + 24 && Math.abs(Y(r) - p[1]) <= 38 + 19 + 24 && (Math.abs(X(c) - p[0]) < 48 || Math.abs(Y(r) - p[1]) < 38));
}

// ───────────────────────────── lesson 6: the success criteria, checked from the program ─────────────────────────────
// programs = { Zippy: picture-block scripts }. Returns [{text, ok}].
export function criteria(id, programs) {
  if (id !== 'tc2a-6-round') return [];
  const sc = scriptOf(programs.Zippy, 'flag'), d = drive('town', sc || [k('flag')]), stops = MATS.town.stops;
  const atStop = s => Object.values(stops).some(p => p[0] === s.c && p[1] === s.r);
  return [
    { text: 'Zippy stays on the road all the way', ok: d.moves >= 3 && d.road },
    { text: 'Part 1: Zippy gets to the post office', ok: d.road && d.visits.includes('post') },
    { text: 'Part 2: Zippy gets to the farm', ok: d.road && d.visits.includes('farm') },
    { text: 'Part 3: Zippy gets to the school', ok: d.road && d.visits.includes('school') },
    { text: 'Zippy says something at a stop', ok: d.says.some(atStop) }];
}
