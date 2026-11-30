// 3D World in the browser: variables on the screen (several at once, dragged, made big, saved with the project) and full screen.
import { serve, browser, openApp, sleep, ok, done } from './lib.mjs';
const { url, close } = await serve(); const b = await browser(); const errors = [];
const { page } = await openApp(b, url, { errors });
await page.setViewportSize({ width: 1440, height: 860 });
await page.evaluate(() => startNew3D('ks2'));
await page.waitForFunction(() => worldApp && worldApp._world && worldApp._world() && worldApp._ws(), null, { timeout: 60000 }); await sleep(3000);
// add a scoring program to the starter
await page.evaluate(() => {
  const ws = worldApp._ws(), B = Blockly;
  const vs = ['score', 'high score', 'lives'].map(n => ws.getVariable(n) || ws.createVariable(n));
  const top = ws.getTopBlocks(true).find(b => b.type === 'w3_when_run');
  const st = { type: 'w3_when_receive', x: 600, y: 40, fields: { MSG: 'unused' } };
  const json = { type: 'w3_when_run', x: 700, y: 400, inputs: { DO: { block: { type: 'variables_set', fields: { VAR: { id: vs[2].getId() } }, inputs: { VALUE: { block: { type: 'math_number', fields: { NUM: 3 } } } },
    next: { block: { type: 'w3_show_var', fields: { VAR: { id: vs[0].getId() } }, next: { block: { type: 'w3_show_var', fields: { VAR: { id: vs[1].getId() } }, next: { block: { type: 'w3_show_var', fields: { VAR: { id: vs[2].getId() } }, next: { block: { type: 'w3_show_timer',
    next: { block: { type: 'w3_forever', inputs: { DO: { block: { type: 'math_change', fields: { VAR: { id: vs[0].getId() } }, inputs: { DELTA: { shadow: { type: 'math_number', fields: { NUM: 1 } } } }, next: { block: { type: 'w3_wait', inputs: { SECS: { shadow: { type: 'math_number', fields: { NUM: 0.5 } } } } } } } } } } } } } } } } } } } } } } };
  B.serialization.blocks.append(json, ws);
});
await sleep(2500);
const fly = await page.evaluate(() => { const ws = worldApp._ws(), tb = ws.getToolbox(); tb.clearSelection(); tb.setSelectedItem(tb.getToolboxItems().find(i => i.getName && i.getName() === 'Variables'));
  const t = ws.getFlyout().getWorkspace().getTopBlocks(true).map(b => b.type + ':' + (b.getField('VAR') ? b.getField('VAR').getText() : '')); tb.clearSelection(); return t; });
ok(fly.indexOf('w3_show_var:score') === 2 && fly.indexOf('w3_hide_var:score') === 3 && fly[0] === 'variables_set:score', 'Variables shows "show variable score" near the top, for a number variable (not a thing like prize): ' + fly.slice(0, 5));
ok(await page.evaluate(() => [...document.querySelectorAll('.w3-mon')].map(m => m.dataset.n).join()) === 'score,high score,lives,#timer', 'before Run, the setup shows score, high score, lives and the timer together');
// drag the lives box to the bottom right, tap score to make it big
const lives = page.locator('.w3-mon[data-n="lives"]'), score = page.locator('.w3-mon[data-n="score"]');
const wrap = await page.locator('#w3Wrap').boundingBox(), lb = await lives.boundingBox();
await page.mouse.move(lb.x + 10, lb.y + 10); await page.mouse.down(); await page.mouse.move(wrap.x + wrap.width - 120, wrap.y + wrap.height - 60, { steps: 8 }); await page.mouse.up();
await score.click(); await sleep(300);
await page.click('#w3Run'); await sleep(3200);
ok(Number(await score.locator('.v').textContent()) >= 4, 'the score box counts up while it runs');
const mp = await page.evaluate(() => worldApp._mons());
const saved = await page.evaluate(() => JSON.stringify(worldCurrent().monitors));
// full screen
await page.click('#w3Full'); await sleep(800);
const full = await page.evaluate(() => worldApp._full());
ok(mp.lives.x > 0.7 && mp.lives.y > 0.8, 'lives was dragged to the bottom right');
ok(mp.score.big && !mp['high score'].big, 'tapping score made it big');
ok(JSON.parse(saved).lives.x === mp.lives.x, 'where they are is saved with the project');
ok(full, 'Full screen shows the world on its own');
ok(await page.locator('#w3FsRun').isVisible() && await page.locator('#w3FsStop').isVisible(), 'full screen has its own Run and Stop');
await page.click('#w3FsExit'); await sleep(500);
ok(!(await page.evaluate(() => worldApp._full())), 'Exit full screen goes back');
// reopening the saved project puts the boxes back where they were
await page.evaluate(p => applyPayload(p), await page.evaluate(() => buildPayload()));
await sleep(3000);
ok(await page.evaluate(() => worldApp._mons().lives && worldApp._mons().lives.x > 0.7), 'reopening the project keeps the positions');
ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors : ''));
await b.close(); close(); done();
