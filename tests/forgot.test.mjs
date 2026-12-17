// Forgotten passwords (cloud v20): the "Forgotten your password?" screen, a reset link (?reset=…), a teacher giving a pupil
// they added a new password, and a teacher's email in Settings. The cloud is a stand-in that records what it was asked.
import { ok, done, serve, browser, openApp, sleep } from './lib.mjs';

const { url, close } = await serve(); const b = await browser(); const errors = [], asked = [];
const ME = { token: 'tok1', uid: 'u1', displayName: 'mrt', realName: 'Mr T', role: 'teacher', email: '', classes: [{ code: 'OAK7', name: 'Oak' }], projects: [] };
const cloud = (path, method, body) => {
  const b2 = body ? JSON.parse(body) : {}; asked.push([path, b2]);
  if (path === '/forgot') return { json: { ok: true, email: true } };
  if (path === '/reset') return b2.token === 'ab'.repeat(24) ? { json: Object.assign({}, ME, { token: 'tok2' }) } : { status: 410, json: { error: 'This link has run out or has already been used. Ask for a new one.' } };
  if (path === '/login' || path === '/me') return { json: ME };
  if (path === '/class/roster') return { json: { name: 'Oak', code: 'OAK7', pupils: [{ uid: 'p1', displayName: 'bo', realName: 'Bo', mine: true, projects: [] }, { uid: 'p2', displayName: 'pip', realName: 'Pip', mine: false, projects: [] }] } };
  if (path === '/class/reset') return { json: { ok: true } };
  if (path === '/account') return { json: Object.assign({}, ME, { email: b2.email || '' }) };
  return { json: {} };
};
const { page } = await openApp(b, url, { errors, cloud, page: '/build-and-play.html?reset=' + 'ab'.repeat(24) });
await sleep(1200);
ok(await page.isVisible('#rs-1'), 'a reset link opens "Choose a new password" (and leaves the address bar)');
ok(!/reset=/.test(page.url()), 'the link’s code is taken out of the address');
await page.fill('#rs-1', 'newpw1'); await page.fill('#rs-2', 'other'); await page.click('#rs-go'); await sleep(300);
ok(!asked.some(a => a[0] === '/reset'), 'two different passwords are caught before anything is sent');
await page.fill('#rs-2', 'newpw1'); await page.click('#rs-go'); await sleep(800);
ok(asked.some(a => a[0] === '/reset' && a[1].password === 'newpw1') && await page.evaluate(() => isSignedIn() && cloudToken === 'tok2'), 'the new password is saved and they are signed in');
await page.evaluate(() => { cloudSignOut(); cloudLoginView(); }); await sleep(200);
await page.click('#li-forgot'); await sleep(200);
const txt = await page.textContent('#cloud-body');
ok(/Pupils:/.test(txt) && /ask your teacher/.test(txt) && /Teachers:/.test(txt) && /primarycodingleague\.co\.uk/.test(txt), 'Forgotten your password? tells pupils to ask their teacher, teachers to get a link, and anyone stuck who to email');
await page.fill('#fg-n', 'mrt'); await page.click('#fg-go'); await sleep(500);
ok(/link is on its way/.test(await page.textContent('#fg-out')) && asked.some(a => a[0] === '/forgot' && a[1].name === 'mrt'), 'asking for a link says one is on its way (without saying whether the account exists)');
// a teacher: Settings email, and New password for a pupil they added
await page.evaluate(() => cloudLoginView()); await page.fill('#li-u', 'mrt'); await page.fill('#li-p', 'x1234'); await page.click('#li-go'); await sleep(600);
await page.evaluate(() => cloudSettings()); await sleep(200);
ok(await page.isVisible('#se-email'), 'teachers see an email box in Settings');
await page.fill('#se-email', 'mr.t@school.example'); await page.click('#se-save'); await sleep(500);
ok(asked.some(a => a[0] === '/account' && a[1].email === 'mr.t@school.example'), 'Save changes sends the email');
await page.evaluate(() => cloudTeacherRoster('OAK7')); await sleep(600);
ok(await page.locator('[data-reset]').count() === 1 && await page.getAttribute('[data-reset]', 'data-reset') === 'p1', 'New password shows only for the pupil the teacher added');
await page.click('[data-reset]'); await sleep(300);
await page.fill('.cj-dlg-input', 'river42'); await page.click('#cj-dialog button:has-text("Set password")'); await sleep(500);
ok(asked.some(a => a[0] === '/class/reset' && a[1].uid === 'p1' && a[1].password === 'river42' && a[1].code === 'OAK7'), 'the teacher sets Bo’s new password');
ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors : ''));
await b.close(); close(); done();
