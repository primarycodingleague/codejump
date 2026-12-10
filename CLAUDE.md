# CodeJump — working notes for Claude

**This repo IS the live site** (GitHub Pages → **codejump.co.uk**, since Oct 2026; the old address codejump.primarycodingleague.co.uk is
now the separate repo `primarycodingleague/codejump-old-address`, which redirects and carries device storage across — see "New address" below). Pushing `main`
= publishing to kids/schools, so only push finished, verified work. Never delete `CNAME`.

## Repo layout & workflow (machine-independent)
- `build-and-play.html` = the MASTER file — edit this one.
- `index.html` = the deployed copy. After every change: `cp build-and-play.html index.html`.
- **Then run `node offline/make-list.mjs`** whenever any app file changed (it rewrites `offline.json`, the iPad offline file
  list; files.test.mjs fails if it's stale). Then: quick JS syntax check (extract <script> blocks, `node --check`), verify in a browser,
  bump `CJ_VERSION` + `CJ_WHATSNEW` for user-facing changes, commit, push `main`, and confirm the
  live site serves the new CJ_VERSION (Pages rebuild ~1–2 min). Never change `CNAME` (codejump.co.uk).
- **Automatic tests (`tests/`, since 5 Oct 2026):** `cd tests && npm ci && npm test` (locally: `npx playwright install chromium` once,
  or use a preinstalled Chromium at /opt/pw-browsers). `files.test.mjs` (index.html == master, CNAME, scripts/modules parse,
  share links on codejump.co.uk), `world.test.mjs` (3D engine headless), `critter.test.mjs` (Critter engine headless),
  `app.test.mjs` (Playwright: every project type opens, payload round-trips, device save, share link, ?cjmove import — the
  cloud is a stand-in inside the test). GitHub Actions (`.github/workflows/tests.yml`) runs them on every push/PR and puts
  a **preview link** (raw.githack.com pinned to the commit) in the run summary. **Workflow: work on a branch → CI green →
  try the preview → only then push `main`.** Add a test when you fix a bug or add a feature.
- (Historical note: on the original Mac the master lived at `~/build-and-play.html` — the notes
  below sometimes reference that path. The repo copy is now the source of truth.)
- The backend (accounts/classes/collab) is the separate repo `primarycodingleague/codejump-cloud`. Since 5 Oct 2026 it
  DEPLOYS ITSELF: a push to its `main` runs its tests and then `wrangler deploy` (repo secret `CLOUDFLARE_API_TOKEN`); the run
  summary shows the live version. App + worker share a contract — change both together.

---

# CodeJump — working notes

CodeJump is a single-file browser game (level editor + playable platformer) for primary
children, by Primary Coding League in partnership with Primary Coding Clubs.

## Tablets (live 26 Nov 2026, CJ_VERSION 2026.11.26) — Charlie: "works really well on laptops, but on tablets it feels a bit clanky… things don't resize properly"
- **Charlie's choices:** portrait tablets get a **Code / Run switch** (one pane at a time), not stacked panes; all three phases at once.
- **Host:** `body.is-touch` → controls ≥44px. Short landscape = `@media (orientation:landscape) and (max-height:620px)` (Fire 8 is
  ~962×540 after the address bar). Portrait ≤900px wide + a lab that declared panes → `body.pv-on` + `body.pv-<id>` and the
  `#pv-bar` (58px, fixed bottom; #app, #toast, #collab-bar, #resume-pill lifted above it). Labs call
  `window.cjPanes([[id,label,iconId],…])` on open/resume/sub-mode change (`null` = no switch) and hide their own panes with
  `body.pv-on.pv-<id>` CSS; `data-pv-go="<id>"` on a button switches pane after the press (Run buttons in a Code pane);
  `window.cjPane(id)` switches from code. The host fires a window `resize` after switching; a ResizeObserver on #cwrap resizes.
- **Panes:** Stage Code/Stage · Turtle Code/Turtle · Robot Code/Robot · 3D World Code/World · Build Lab Code/World (none for a
  no-code world) · Train Code/Track · AI Code it step Code/Run (other steps none) · Critter Build Critter/Parts/Settings (tap a
  part to add it) · Web Design Page/Add/Settings, Code tab Code/Pages · App Design Parts/Phone/Settings, Code Code/Phone (running
  = phone only) · Brick Code/Hub. Platformer keeps its own Build/Play/Code.
- **Lab fixes:** robot canvas sized from its box (was a feedback loop on iPad); 3D World pinch zoom (needs maxTouchPoints ≥2,
  so tests emulate 5) + engine DPR capped at 2; Build Lab touch hints (tap build / press and hold break), chat clear of the
  crosshair, scrolling block bar; AI pads scale with container queries; Train dock under the board; App Lab palette `pan-y`
  (drag starts on a sideways slide or a hold), blocks scale 0.85 on touch; Critter rotate hint hidden.
- **Tests:** tests/tablet-lib.mjs (`runTablet(SCREENS)`, profiles ipadL 1024×700, ipadP 768×950, fireL 962×540, fireP 601×900;
  `TABLET=<profile>` filters) + tablet.test.mjs (host screens) + tablet-labs-{a,b,c}.test.mjs. Not yet tried on a real device.

## Brick Lab project type — `projectType==='bricklab'` (24 Nov 2026, live 26 Nov 2026 in 2026.11.26 before a real-hub test; Phase 1 = WeDo 2.0) — Charlie: "a workspace for coding LEGO® Education robotics kits over Web Bluetooth"
- **Charlie's choices:** name **Brick Lab** (Charlie first said "CodeJump Lab"; changed after hearing every tile is "… Lab"); KS2+KS3
  (hidden for KS1); "Try without a hub" pretend hub for pupils; motor power mapped like Scratch (1–100 → 30–100, 0 = off); live
  collaboration needed (see the cloud TODO below). **Never use "LEGO" in names, routes, files or code identifiers**; user-facing
  descriptions may say "Works with LEGO® Education WeDo 2.0" + the trademark line ("LEGO is a trademark of the LEGO Group, which does
  not sponsor, authorise or endorse CodeJump"). The block category is "WeDo" (Charlie asked for it).
- **Drivers (`brick/drivers/`, no UI):** `hub-driver.js` = the interface every hub implements (request/connect/reconnect/disconnect,
  state, kind, name, battery/batteryLow, ports {A,B: {device}}, values, motor(port, ±power), brake, stopAll, light(r,g,b), events
  change/value/disconnect) + `HubBase` + `WriteQueue` (one GATT write at a time, ≤20/s, newest command per key replaces an older
  unsent one, urgent = stop jumps the queue) + `bluetoothSupport()`. `wedo2.js` = Web Bluetooth (filter `services:[1523…]`,
  optional IO + battery_service; attached-IO notifications → ports; tilt/distance set-up writes; INPUT_VALUES notifications →
  values; battery = standard Battery Level if the hub has it, else the low-voltage alert → "Battery OK/low"). Protocol facts came from
  the Scratch 3 WeDo 2.0 extension (scratch-vm, **AGPL-3.0: facts only, no code copied**); LEGO's WeDo2-SDK repo is gone (404), so
  nothing is confirmed against LEGO docs. `sim.js` = the pretend hub (ports chosen by the pupil, setTilt/setDistance, motors/colour).
  **SPIKE Essential / Prime go in as new drivers behind the same interface** (LWP3 / SPIKE Prime protocol), then a hub-kind chooser.
- **Unverified until a real hub is tried (see the checklist):** tilt axis signs (`TILT_AXES` in brick-run.js — flip a sign there if
  "forward" comes out as "back"); the distance scale (raw byte, assumed 0–100 with unit=percent; pretend hub and the
  `when distance <` default (50) follow that); battery source; whether reconnect needs the picker on Android/ChromeOS.
- **Runner (`brick/brick-run.js`, no DOM):** async interpreter over Blockly JSON (as the App Lab); hats br_when_run, br_when_tilted
  (edge-triggered), br_when_distance (fires when the reading drops below N; primed at Run so a sensor already "in" doesn't fire);
  a hat that fires again restarts its script; per-port motor state {power, dir, on}; Stop, disconnect, hidden tab and pagehide turn
  every motor off. Blocks (`brick-blocks.js`, `br_*`, colours: events #d9a43a, WeDo #4c97ff, control #e8a33c).
- **App (`brick/brick-app.js` + `.css`, scoped `.bk`):** blocks left, hub panel right (state, name, battery, port cards with live
  readings, light swatch, pretend-hub tilt pad + distance slider + port pickers, Reconnect after a lost hub — no reload, no picker),
  the message "Brick Lab needs Chrome or Edge on a Chromebook, Windows PC, Mac or Android tablet." when `bluetoothSupport()` fails.
  `requestDevice` is the FIRST await after the tap (transient activation). Project = `{v, title, hub:'wedo2', blocks, sim:{A,B}, pretend?}` (`pretend: true` = open on the pretend hub; lesson starters use it).
  Live parts `code` {blocks} and `info` {title}; the hub stays on each pupil's own device.
- **Host glue (mirrors the App Lab):** `brickLabBase/loadBrickLab/brickLabData/brickLabApp/brickLabCurrent/startNewBrickLab/
  enterBrickLabUI/exitBrickLabUI`, `body.bricklab-mode`, `#bricklab-ui`, payload `bricklab`, tile `data-pt="bricklab"`, home tile + slide
  (`home/bricklab.jpg`), icon `#i-bricklab`, `BRICKLAB_HELP`, Teacher Guide "Brick Lab", guide topic `bricklab`, `LIVE_LABS.bricklab`,
  offline list `brick/`.
- **TODO in codejump-cloud (this session was refused access):** add 'bricklab' (and 'applab') to the worker's lp lab list, as v19 did
  for 'web', so late joiners get the latest code from the room.
- Tests: tests/brick.test.mjs (32: bytes, queue, runner, the lab against a FAKE Web Bluetooth hub incl. disconnect → Reconnect,
  unsupported browser + pretend hub, Stage unaffected), labs-collab (`LABS=bricklab`).

## App Lab project type — `projectType==='applab'` (23 Nov 2026; LIVE on main since 24 Nov 2026, CJ_VERSION 2026.11.24) — Charlie: "App Lab where students can build, design and code their own apps"
- **Charlie's choices:** name App Lab (Code.org also has an "App Lab"; Charlie was told and kept the name); mockup first (two rounds: the
  hand-drawn blocks "seem off", so the mockup moved to real Blockly in CodeJump's colours); v1 = Design + Code + Run + "Put it on my
  phone" + starter apps. Lesson unit = later. KS2 + KS3 (hidden for KS1). The mockup lived in the session scratchpad only.
- **`app/app-model.js` (no DOM):** project `{v:1, app:{id (8 letters, names remembered values), title, order:[screenIds]}, imgs:{id:dataURL},
  s<id>:{name, title (bar text, '' = no bar), bar, bg, parts:[…]}, code:{blocks: Blockly JSON}, goals?}` — every top-level field is one live
  part. `PHONE` 360×640 (bar 56). `PARTS` button/label(Text)/image/textbox/slider/switch/list/box(Shape), each `{id, t, name, x, y, w, h,
  …}`; blocks name parts by **id** (dropdowns show the name, so renaming never breaks code). `cleanPart/cleanScreen/cleanProject` (names
  unique, colours `#hex`, pictures only `lib:` (web/web-pictures.js, shared with the Web Lab) or `img:` uploads, code ≤ 600 KB).
  `STARTERS` blank/kind (Kindness counter, 2 screens, remember)/quiz/sounds/pet (every 5 s, slider)/dice — built with the `B` JSON
  helpers. `checkApp` (button with no script, alt text, contrast < 3, small buttons, off the edge, unreachable screens, deleted parts),
  `cleanGoals/checkGoals` (parts, screens, block, pressed, text, named, sound, remember, picture).
- **`app/app-run.js`:** `drawScreen` (plain elements, words via textContent; `.ap-edit` for Design) and `createRunner` = an async
  interpreter over Blockly's JSON (never generated JS): hats app_when_starts/pressed/opens/changed; pressing again restarts that
  script; loops started by "when … opens" stop when you leave the screen; a step counter yields every 400 steps; `remember` =
  localStorage `cjapp:<app.id>:<var>` (the editor passes an in-memory store so a classroom computer keeps nothing). Sounds are Web
  Audio synths (Pop Ding Cheer Drum Boing Coin Buzz Whoosh); `say` = speechSynthesis + the message.
- **`app/app-blocks.js`:** Blockly defs (custom `field_part` dropdown keeps unknown values as "(deleted part)"), toolbox (Events,
  Parts, Control, Operators, Variables (+ remember/remembered), Sound, Screens), theme `codejumpApp` (zelos; Robot/Stage colours).
- **`app/app-app.js` + `.css` (scoped `.al`):** Design (palette tiles: tap to add or drag onto the phone; drag/resize parts with handles,
  snap 4 px, arrow keys; inspector per part + per screen; screens list, "Start here"), Code (Blockly, lazy-injected; overlapping
  scripts are tidied into two columns on load; the phone moves to the right), Run/Stop in both, Check my app, Starter apps, **Put it on
  my phone** (`host.shareApp` → `appLabShare` in build-and-play: cloud `/share` with `payload.applab` → `codejump.co.uk/app/?s=CODE`,
  else `app/#a=<base64url>` when small; QR from `vendor/qrcode-generator.js` (MIT, npm 2.0.4)). Design undo = snapshots without the
  code (Blockly has its own). Test hooks `_proj/_screen/_sel/_select/_tab/_blocks/_runner/_run/_stop/_add/_codeFor` (**not `_ws`**: the
  host waits for `_ws()` before live sync, and the App Lab only makes its workspace when Code opens).
- **`app/index.html` = the phone player** (`?s=` fetches the share, `#a=` decodes): full screen, scaled to fit, title + theme colour,
  apple-touch-icon and a blob manifest with a PNG icon drawn from the app's first picture, so it can be added to the home screen.
- **Host glue (mirrors the Web Lab):** `appLabBase/loadAppLab/appLabData/appLabApp/appLabCurrent/appLabShare/startNewAppLab/
  enterAppLabUI/exitAppLabUI`, `body.applab-mode`, `#applab-ui` (NOT `#app`, which is CodeJump's own app element), payload `applab`, chooser
  tile `data-pt="applab"` (KS1 hidden), home tile + slide (`home/applab.jpg`, real screenshot), icon `#i-applab`, `APPLAB_HELP`, Teacher
  Guide "App Lab" section (+ guide topic `applab`), thumbnail badge, `LS_TYPE`/`LS_LAB_ORDER`, `LIVE_LABS.applab`, offline list `app/`.
  Live: works through the generic lab parts. **To do in codejump-cloud:** add 'applab' to the worker's lp lab list (as v19 did for
  'web'); until then live edits still pass between people in the room, but a late joiner only gets the room's first copy (the
  labs-collab test room stand-in doesn't model this, so it passes either way).
- Tests: tests/applab.test.mjs (48: model, runtime, editor, share + QR, player, save/reopen), labs-collab.test.mjs (`LABS=applab`).

## Web Lab project type — `projectType==='web'` (11 Nov 2026, CJ_VERSION 2026.11.11; LIVE on main since 11 Nov 2026 with worker v19) — Charlie: "a website builder for students… Web Lab… collaboration… guided lessons"
- **Charlie's choices:** name Web Lab; Visual + real HTML/CSS (Design ↔ Code, like the Build Lab's Blocks ↔ Python); sharing the same as other
  labs (save, hand in, share link, collaborate; no public listing); KS2 + KS3 (hidden for KS1).
- **`web/web-model.js` (no DOM, Node-testable):** project `{v:1, site:{title, theme:{font,bg,text,head,accent,link,width,nav,corners}, order:[ids], css},
  imgs:{id: dataURL}, p<id>:{name, blocks}, goals?}` — every top-level field is one live part (page ids = 6 lower-case letters). 13 blocks
  (`BLOCKS`: heading text image button list quote banner card columns table divider space html; style fields align/color/bg/size/cls). Text
  fields hold small inline HTML. **Safety:** `tokenize`/`parseTree` (forgiving) + `cleanNode` whitelist REBUILDS every piece of HTML (DROP list
  removed with content; unknown tags unwrapped); `cleanStyle` (property whitelist, no url()/expression/position), `cleanCSS` (plain selectors,
  no at-rules), `cleanHref` (only `#p-<id>` and https; http upgraded; private IPs refused), `cleanSrc` (only `lib:<picture>` and `img:<upload>`,
  never outside pictures). Output `siteHTML(p,{home,srcdoc})` = ONE document, every page a `<section>`, CSS `:target` switches pages (no scripts),
  `<meta CSP default-src 'none'; img-src data:; style-src 'unsafe-inline'>`; `srcdoc:true` adds `<base href="about:srcdoc">` (otherwise #links in an
  `<iframe srcdoc>` go to a blank page). `pageHTML(p,id,{code:true})` = the Code tab's tidy HTML with readable refs (`pictures/star.svg`,
  `uploads/<id>.jpg`, `#page-name` via `pageSlugs`/`codeRefs`); `fromHTML(html,p)` → `{blocks, removed}` (round trip is exact for every block;
  freehand HTML: runs of inline → text, unknown → an html block). `checkSite` (contrast via WCAG ratio, alt text, empty pages, heading order,
  dead buttons, unreachable pages, long paragraphs, duplicate names). Goals `cleanGoals`/`checkGoals` (pages, blocks, heading, picture(alt),
  link page|web, theme, font, css, words, menu, check, code (Code-tab edits), cls, named, text). `TEMPLATES` blank/about/club/facts/news.
  `web/web-pictures.js` = 32 of our own flat SVG pictures (`PICTURES`, `pictureURL`).
- **`web/web-app.js` + `.css` (scoped `.wl`, ids `wl*`):** bar (title, Design/Code/Preview, Undo/Redo, Check my site, Download one .html); left
  Add/Pages/Style; centre = the page drawn in a SHADOW ROOT (siteCSS with `:root`→`:host`, `body`→`.wl-body`; blocks carry `data-bid`); the chosen
  block's words are `contenteditable` (B/I/U/link toolbar `.wl-tbar` with execCommand; paste = plain text; Enter in a list = new item); right =
  inspector (picture grid + uploads (downscaled ≤1000px JPEG, ≤450 KB, ≤24), alt text, link pickers, look, class name, move/copy/delete).
  Code tab: HTML of the current page + My CSS (highlight overlay, applied 700 ms after typing/blur, notes for removed tags / dropped rules).
  Preview: `<iframe sandbox="allow-popups allow-popups-to-escape-sandbox" srcdoc>` at computer/tablet/phone width. Template chooser on a fresh
  project. Goals strip `#wlGoals` (`host.onGoalsDone`). Undo = JSON snapshots (80). Keys: Delete, Alt+↑/↓, Ctrl+D/Z/Y, Esc.
  **Live:** `liveParts()` = held orphan pages + every page + imgs + site (pages FIRST so a partner never sees a page listed before it arrives);
  `liveSet` merges via `pool`. A page received before its site must still be reported by liveParts, or the host thinks it changed and sends a
  stale copy over the partner's edit (found by labs-collab). Test hooks `_proj/_page/_sel/_select/_tab/_shadow/_add/_applyHTML/_applyCSS/_goals`.
- **Free layout** (23 Nov 2026, LIVE on main since 23 Nov 2026, CJ_VERSION 2026.11.23) — Charlie: "on web lab I want to be able to more freely resize and
  place things". Per page: `p<id>.free = true` → every top-level block has `pos {x, y, w, h, z?}` on `GRID` (24 columns × 10 px rows;
  h = LEAST height, rows are `minmax(10px, auto)` so words never get cut off). `cleanPos`, `freePlace(pg, heights)` (missing places go
  under everything; a picture's place comes from its size % and line-up; blocks sorted by y then x = reading/phone order), `stackPlace`,
  `posCSS`. Output: `<div class="free">` (CSS grid) inside the page's section; blocks carry `grid-column: x / span w; grid-row: y / span h`
  (+ `z-index`), which `styleFields` reads back (Code tab round trip exact). CSS_PROPS allow grid-column/grid-row/align-self/
  justify-self/z-index (still no `position`). `@media (max-width: 600px)` stacks a free page; pictures fill their box only on wider screens.
  Blocks inside Columns never have a place. App: page inspector **Layout: Stacked | Free** (`setLayout` measures the drawn blocks so
  the page starts out looking the same); drag a block (mouse; on touch only the handles) or the gold handles (`#wlHandles`: Move grip,
  w/e/s/se edges); `rowEdges`/`rowAt` map the pointer to the real (grown) rows; `fitFree` raises h when the words need more room;
  arrow keys move, Shift+arrows resize, Alt+↑/↓ nudge; inspector "Place on the page" (Across/Down/Width/Height, Full width, Bring to
  front, Send to back). Phone view (`wl-narrow`) stacks and hides handles. Tests in web.test.mjs ("free layout").
- **Host glue (mirrors the AI Lab):** `webBase/loadWebLab/webData/webApp/webCurrent/startNewWeb/enterWebUI/exitWebUI`, `body.web-mode`, `#web-ui`,
  payload `web`, chooser tile `data-pt="web"` (KS1 hidden), home tile + carousel slide (`home/web.jpg`, a real screenshot), icon `#i-web`,
  `WEB_HELP`, Teacher Guide "Web Lab" section (+ guide topic `web`), thumbnail badge, `LS_TYPE`/`LS_LAB_ORDER`, `LIVE_LABS.web`, offline list `web/`.
- **Cloud:** worker v19 (live since 11 Nov 2026) adds 'web' to the lp lab list so late joiners get the pages. Without it live
  edits still pass between people in the room, but a late joiner only gets the room's first copy.
- Tests: tests/web.test.mjs (69: model + app), labs-collab.test.mjs (`LABS=web` runs only it).
- **Lesson unit: Hollybrook Web Team** (18 lessons, Years 3–6; `lessons/units/web.js`, `unit: 'Hollybrook Web Team · Block N · Lesson M'`, M = 1–18).
  Story: the class are the web team of Hollybrook, a market town; clients Mrs Osei (library), Mr Lindqvist (Crumb & Co bakery), Ms Ruiz
  (Paws Place animal rescue), Dr Haddad (museum), the sports club, the festival. Block 1 Our first web pages (Years 3–4): 1 `web-1-tour` what is
  a website · 2 `web-2-bakery` headings/paragraphs/lists · 3 `web-3-pictures` alt text · 4 `web-4-links` pages + buttons · 5 `web-5-fix` debug
  4 bugs · 6 `web-6-club` project. Block 2 Under the bonnet (Years 4–5): 7 `web-7-code` edit in the Code tab · 8 `web-8-tags` write HTML lists ·
  9 `web-9-web` trusted sources + https links · 10 `web-10-design` contrast/fonts/phone · 11 `web-11-debug` hidden bugs (heading level, long
  paragraph, empty page, same name) · 12 `web-12-rescue` project. Block 3 Web designers (Years 5–6): 13 `web-13-css` rules · 14 `web-14-classes` ·
  15 `web-15-data` survey table · 16 `web-16-plan` site map / decomposition · 17 `web-17-safe` personal information · 18 `web-18-festival`.
  `lessons/builds/web/hollybrook.mjs` = `UNIT[id]` {goals, starter(), answer(p), code?} + `site()` (pages with '@N' page links), `starterProject`,
  `answerProject`, `ticks`, `args`/`build`; thin `lessons/builds/web-*.mjs` for make-starters. Goals gained `text {not:true}` (must NOT be on the
  site) and `check {strict:true}` (no tips either). Test `tests/unit-web.test.mjs` (180; `WEB_NODE=1` = Node only): data, every answer ticks every
  goal and no starter ticks any, each lesson's own promise, every starter opens with its card + unticked goals (no template chooser), lessons 5,
  7 and 14 followed in the app, Next lesson order. Found while building: `setProject` now closes the template chooser (a starter opened right
  after a fresh project showed it on top), a class name now redraws the page at once, and the Lesson card sits over the canvas (left 282px)
  so it never hides the Add tiles or the inspector.
  Curricula (11 Nov 2026): USA gained `safe` = CSTA 1B-NI-05 and NZ `safe` = DDDO progress outcome 3's security/privacy sentence (both confirmed
  from official-page search excerpts; the Tāhūrangi page itself returned 403). A lesson with no close statement in a country now gets
  `curriculumLinks(…).note` ("no statement that closely matches") instead of a stretched link — NZ has none for web-2 and web-15.
  tests/lib.mjs runs a test's `init` only in the top frame (it used to throw inside the sandboxed Web Lab preview).

## Teacher Guide = video-led dashboard (24 Oct 2026; LIVE on main since 26 Oct 2026, CJ_VERSION 2026.10.25, PR primarycodingleague/codejump#1) — Charlie: "Rebuild the CodeJump Teacher Guide as a video-led, step-by-step guide"
- `#t-guide` (Teacher Hub → Teacher Guide, home `#h-guide`, links `#guide/<id>`) is now a dark dashboard (`.gd`): topic list left in 5 groups
  (phones: a sideways strip), one topic page right. Code: "TEACHER GUIDE dashboard" in build-and-play.html (`guideBase`, `loadGuide`,
  `openTeacherGuide(id)`, `guideBuild`, `guideShow`, `guideWire`, `guideLeave`, `guidePrintHTML`, hashchange listener; `thGo`/`hideTeacher`
  call `guideLeave`). Data = `guide/topics.js` (`GROUPS`, `WHO`, `TOPICS` {id, group, title, legacy:[h3 prefixes], summary?, before?,
  video?, steps?, tips?}, `converted`). If topics.js can't load, the whole old guide shows.
- **The old text is still the source for every unconverted topic**: `teacherGuideHTML()` is cut at its h3s (`guideLegacy`) and each topic
  shows the sections its `legacy` names; converted topics keep it under "Full notes"; "The whole guide on one page" shows all of it.
  Keep editing `teacherGuideHTML()` for facts; tests/guide.test.mjs fails if an h3 belongs to no topic (or two).
- Converted topic: summary, Before you start, Watch it all (full video + chapter buttons; `preload=none` until opened, then `load()` and
  seek to the step's `at`), step cards (loop `<video muted loop playsinline>` loaded/played only on screen via IntersectionObserver;
  click = full video at that step; the playing step + chapter get `.now`), Good to know, Full notes. Reduced motion (OS or `a11y-reduce`)
  = poster stills. Media that fails is removed, so the text stands alone (iPad offline list leaves `guide/media` + `guide/tools` out).
  Print = every topic's words (`guidePrintHTML`), no videos.
- **Media tools `guide/tools/`** (README): capture-<topic>.mjs (real UI, stubbed cloud, sample pupils) → specs.mjs → render.mjs (composer.html
  `render(t)` at 25 fps → ffmpeg). Outputs full.mp4/jpg/vtt + timing.json + step<n>.mp4/jpg. Playwright's Chromium has no H.264, so the
  test serves WebM copies (made with ffmpeg) with byte ranges.
- Converted (one commit each): Live collaboration, Platformer Lab (topic `modes`), Stage, Turtle, Critter, 3D World, AI, Train, Build, Robot
  (capture-<x>.mjs each; media folders: collab, platformer, stage, turtle, critter, world3d, ai, train, build, robot). Text-only for now:
  What is CodeJump, KS1/2/3, Game size, Every block & tile, Coding blocks, KS3, Ready-made lessons, Running a lesson, Cloud save & classes,
  Managing your classes (needs a real teacher account → a screen recording from Charlie), Saving/sharing, Accessibility, iPads, Troubleshooting,
  Curriculum. Capture gotchas: Critter's Test it! starts a run by itself (stop it before pressing Go!); the Train challenge asks to replace the
  track (`#cj-dialog .cj-dlg-btn.ok`); the Robot's speech bubble only lasts ~1.2 s headless (no voice); the Platformer's `#tutorial` overlay
  must be hidden; `cj_country=england` so the age chooser says Key Stage. CJ_VERSION 2026.10.25 (What's New = the new guide).

## 3D World models replaced with Kenney CC0 packs (23 Oct 2026; LIVE on main since 24 Oct 2026, CJ_VERSION 2026.10.24) — Charlie: "the 3D models used in the 3D world lab need to be changed" (licence worry: Flock's files, possibly Mixamo clips)
- **All Flock assets are gone** (characters, objects, the 37 animation files, thumbs). New files in `world/assets/` come from Kenney's
  CC0 packs (Mini Characters, Platformer, Nature, Food, Fantasy Town, City Suburban, Furniture, Mini Arena). Made by
  `tools/world-assets/` (packchars.mjs, packobjs.mjs + objmap.mjs list/labels/heights, measure.mjs; Kenney zips unpacked into
  `tools/world-assets/kenney/`, gitignored). See its README. Every .glb is self-contained (texture embedded) and scaled.
- **Ids kept** (Block1–6, Liz1–6, Star, tree, Gem2, hut…) so saved projects and lessons still open; labels changed (Gem2 = Purple jewel,
  pond = Fountain, hut = House, Hat = Teddy bear, airplane = Flag…). 73 objects (27 new: barrel, crate, palm, bench, pizza…).
  Characters = the 12 Kenney mini characters, scaled to 2.8 m; Liz1 (female-a) had a toy blaster in the mesh — packchars drops it (`DROP`).
- **Animations:** each character file has its own 32 clips; `ANIMATIONS` rows are [id, label, clip | null] (`clipOf`). Missing ones
  (Wave, Clap, Cheer, Dance1–4, Spin, Flip, HitReact, Wobble, Fly, Swim, Tread_Water, Skate, Climb_wall/rope, Stand_Up) are built by
  the runtime (`makeClip`) from key poses in `PROC_ANIMS` (joints arm/leg/torso/head on the 7-joint skeleton; arms hang at z ±45,
  straight up = ∓90; `turn`/`flip`/`lift` move the root). `restPose` runs before every clip. Animation group names = `<id>.<Name>`.
  New: Cheer, Spin, Kick, Pick_Up, Drive.
- **Part recolouring:** packchars gives every (part, swatch) its own 32×128 slot in the unused top half of the colour map
  (`CHARACTER_SLOTS`, `slotsOf`, `partId`; part values kept: hair, skin, eyes, 'T-shirt', shorts, 'sleeves and shoes' = shoes). The runtime
  reads the PNG out of the GLB (`pngOf`; `files` keeps a COPY of each character's bytes — loading detaches the buffer), and paints a
  per-object `DynamicTexture` (`repaint`, keeps the shading). Headless (no createImageBitmap) it only records `o.parts`.
- **Bundle gotcha:** babylon-world.min.js exports no `Animation`, `Axis` or `Texture` — `makeClip` takes Animation from a file clip's
  constructor; sampling/wrap modes are numbers.
- Lesson pictures (3D) and `home/world3d.jpg` regenerated; help/Teacher Guide credit Kenney. `make-starters.mjs` takes a comma list of ids.

## Teach Computing units (10 Dec 2026, CJ_VERSION 2026.12.10, branch `claude/teach-computing-units`, NOT on main yet) — Charlie: "Lots of schools use the Teach Computing / Oak National Academy curriculum… could we recreate those [Scratch sample files] for Code Jump, so schools could make the switch?"
- **What:** twelve units (72 lessons) that follow EVERY Teach Computing Curriculum (TCC) programming unit, Years 1–6, lesson by lesson:
  same order, same objectives, one block of 6, a single year group. Oak's computing units are a rewrite of the same TCC units, so these
  serve both. Built in two rounds of 6 parallel agents (KS2 Stage/Turtle first; Charlie then asked for "all the units for all year groups").
  | Unit file | TCC unit | Lab | Our setting |
  | `tc1a` | Y1 A Moving a robot (floor robot) | KS1 picture blocks | Digby the rover on floor mats (`fwd`/`back`/`qR`/`qL`) |
  | `tc1b` | Y1 B Programming animations | KS1 picture blocks | Lilypad Pond (Squelch, Paddle, Bubbles, Zizz) |
  | `tc2a` | Y2 A Robot algorithms (floor robot) | KS1 picture blocks | Zippy the delivery robot, Parcel Town mats |
  | `tc2b` | Y2 B Programming quizzes | KS1 picture blocks | Zib's Moon base quiz (pages, tap, messages) |
  | `tc3a` | Y3 A Sequencing sounds | Stage | Hilltop Band (Music blocks; a 7-key piano) |
  | `tc3b` | Y3 B Events and actions in programs | Stage | Skitter the beetle in hedge mazes, Doodle the crayon (pen) |
  | `tc4a` | Y4 A Repetition in shapes | **Turtle** | typed Logo, no story |
  | `tc4b` | Y4 B Repetition in games | Stage | night fairground (Glim, Cog, Jive, Rumba) |
  | `tc5a` | Y5 A Selection in physical computing (Crumble) | **Brick Lab**, pretend hub | light, motor, tilt/distance sensor as the switch |
  | `tc5b` | Y5 B Selection in quizzes | Stage | Quill's quiz club (touching colour, ask/answer) |
  | `tc6a` | Y6 A Variables in games | Stage | sports day (Hattie, Fitz, Skip) |
  | `tc6b` | Y6 B Sensing movement (micro:bit) | Stage micro:bit emulator | Trail Club (Rowan); compass, step counter |
  Where TCC uses physical kit (floor robots, Crumble, micro:bit) ours is on screen; every such plan says so and where the real kit fits.
  tc6b may say "micro:bit" (the device's name); the IP note in the emulator section still applies (no logo, never "official").
- **Licence rules (keep to these):** TCC and Oak are Open Government Licence v3.0 → structure, lesson titles and objectives may be reused
  WITH the credit (Raspberry Pi Foundation and STEM Learning + a link to the OGL; `LS_TC_CREDIT`). Their pupil projects are NOT covered
  (scratch.mit.edu, Scratch artwork, some are remixes of third parties) → every starter is our own project, own characters, same
  programming job; all plan/pupil text is our own; lesson text never names another product. Never say or imply endorsement.
- **Data:** `lessons/units/tc??.js`; each lesson has `tc: {year, unit: 'Programming A|B: <title>', lesson, title: '<TCC lesson title>'}`.
  Starters/answers/pictures `lessons/builds/tc??/unit.mjs` + wrappers `lessons/builds/tc??-N-word.mjs`; tests `tests/unit-tc??.test.mjs`
  (about 1,170 checks: data, every starter opens with its card, every answer does its promise and the bare starter doesn't, projects vs
  criteria). Written from the public unit guides (TCC lesson plans are behind a login, so activities follow the guides' summaries);
  the teacher/pupil text has NOT been read through by a person yet.
- **Library:** chip **Teach Computing** (`_lsFilter='tc'`, only when such units exist) = the units in year order + intro + credit; unit
  cards get a "Teach Computing Year N" tag; unit page and lesson page (`lessonTcHTML`, `.ls-tc`) and the printed plan say which TCC lesson
  it follows, with the credit. Teacher Guide paragraph; lessons/units/README.md. Test: lessons.test.mjs (6 checks).
- **New Stage blocks (for these units):** Music category — `st_play_note` (NOTE '48'–'84', 60 = Middle C; BEATS; waits), `st_play_drum`,
  `st_rest`, `st_set_instrument` (per sprite `s.inst`, reset to piano at the flag), `st_set_tempo` (`stTempo`, 60 = 1 beat a second);
  synthesized (`ST_INSTRUMENTS`, `ST_DRUMS`); everything played goes on `stNoteLog` (tests read it). Sensing `st_touching_color`
  (`stTouchingColor`: draws the stage without the sprite and the sprite alone on two hidden canvases by swapping the global `ctx`, compares
  pixels in the sprite's box, tolerance 30 a channel, scene cached per frame via `stFrameNo`). `st_when_key`/`st_key_pressed` take every
  letter and digit (`stKeyOptions`, `ST_KEYMAP`). `st_edge_bounce` fixed: side walls use 360−dir (it used 540−dir for every wall, so sprites stuck).
- **Also changed for these units:** say/think/ask take a VALUE (slot TXT / Q; `txt()` in stRunOne, `stSayStr`; old `<field name="TXT">`
  XML is upgraded as it loads by `stUpgradeDom` via wrapped `Blockly.Xml.domToWorkspace/domToBlock`, table `ST_FIELD_TO_INPUT`, which also
  holds `mb_show_number` N→NUM; in code use `stSetText(block,'TXT',words)`) · KS2 sprites turn with their direction (`stSpriteTurn`, sprite
  `rot` 'all'|'lr'|'none', block `st_set_rotation`; the micro:bit never turns) · KS1 blocks `fwd`/`back` (the way the character faces, on the
  48 × 38 grid) and `qR`/`qL` (quarter turns) · KS1 GO while running = Stop first, so a run always starts from the start square · KS1 Stop
  restores characters on every page the run visited (`ks1DoPageSwitch` snapshots) · micro:bit: `mb_show_number` takes a value, "on button
  pressed" fires once per press, `MB_ARROWS` fixed · Brick Lab: project field `pretend: true` opens on the pretend hub (all tc5a starters),
  Hub light row above the ports, sim.js skips no-op motor/light commands (a forever loop made the tilt pad unclickable), Lesson card moved
  right of the toolbox on wide screens.
- **Stage gaps still open (each matters to teachers coming from Scratch):** most NUMBER slots are still fields, not inputs (no "change x by
  (speed)"; the same `ST_FIELD_TO_INPUT` upgrade would do it) · no duplicate sprite / copy a whole script to another sprite · a held key
  re-runs its script every frame (10 steps ≈ 600 px a second) and a very short tap can be missed · the pen draws one line per frame ·
  hidden sprites still get clicks · a starter always opens on the first sprite · no "change pen colour by" · the touching-colour picker is
  Blockly's 70 swatches · no "else if" · KS1: only the pop sound; the hop number is height not count; mat squares are small (48 × 38 px
  steps) · Logo: a missing `end` gives a confusing message.

## Lesson units for every lab (21 Oct 2026; LIVE on main since 24 Oct 2026, CJ_VERSION 2026.10.24, WITHOUT the Print Lab and its Maple Street Makers unit — main's lessons.js drops UPrint and the two print lessons, offline/make-list.mjs has no 'print' dir) — Charlie: "proper units" for all the labs
- Built by 8 parallel agents (a multi-agent workflow), one per lab, then merged and re-tested. 18 lessons per lab (3 blocks of 6: Years 3–4,
  4–5, 5–6), 24 for the Platformer and Stage Labs (+ a Years 1–2 block in their KS1 editors). Each lab's existing lessons were ADOPTED into
  its unit (same ids/starters). 200 lessons in all.
- **Files:** `lessons/units/<lab>.js` (LESSONS in unit order + SLIDES; `{adopt:'<id>', …overrides}` moves an existing lesson in), merged by
  lessons.js (see lessons/units/README.md). Starters from `lessons/builds/<prefix>-*.mjs` (+ a shared module per unit in a sub-folder that
  make-starters skips). Tests `tests/unit-<lab>.test.mjs` (every starter opens with its card; every non-project answer does what it promises
  and the bare starter doesn't).
- **Library:** opens on **Units** (`_lsFilter='units'`, `lsUnits()`, `lsYearsSpan`, `_lsUnit` = a unit page with `.ls-blockh` block headings);
  All lessons / year chips / Progression (cells now list each unit's blocks) remain.
- **Host fixes the agents found:** platformer `switchMode` put the played page over page 1 after Play → Code → Play (now re-activates the
  edited page when leaving Play); platformer functions couldn't change global variables (`cjSetVar`: only a function's inputs are local).
  AI and Critter mounts pass `onGoalsDone` → `lessonDone()`. Help: ROBOT_HELP My blocks tab, CRITTER_HELP Results & goals, AI_HELP Goals;
  Teacher Guide: the units list under Ready-made lessons, Print Lab rules + unit.
- Character names repeat across units (Pip, Bramble) — harmless, but pick new names in future units.

## Lantern Street Theatre (Stage Lab lesson unit, 24 lessons in 4 blocks, Years 1–6; 21 Oct 2026, branch `claude/vibrant-cori-tho25y`) — Charlie: "proper units" for every lab
- **Our own unit.** Story: a little theatre on Lantern Street run by animal friends — Pip the cat (star), Bramble the bear, Dot the bird (singer), Bun the bunny (dancer), Biscuit the dog (ticket booth), Bolt the robot (stage manager). Never echo Scratch/ScratchJr names, projects or lesson text.
- **Blocks:** 1 First rehearsals (Years 1–2, KS1 picture blocks): `cat-to-star` (adopted) · `theatre-2-steps` (plan with arrow cards; right 2, up 3, right 3) · `fix-the-dance` (adopted) · `theatre-4-ball` (repeat 5 [right, hop]) · `theatre-5-wake` (tap triggers per character) · `theatre-6-show` project. 2 The puppet show (Years 3–4): `theatre-7-joke` (waits so two sprites take turns) · `stage-animate` (adopted) · `theatre-9-scenes` (decomposition: Sun/Dot/Bramble parts, glide + backdrop switch) · `theatre-10-seats` (nested repeat + stamp, 3×9) · `theatre-11-rehearsal` (3 bugs: move outside repeat, flag instead of click, lines swapped) · `theatre-12-puppets` project. 3 Games night (Years 4–5): `catch-the-stars` (adopted, years overridden) · `theatre-14-door` (ask + if/else answer = please; "Please" fails = exact compare) · `theatre-15-spotlight` (x > −150 and x < 150) · `theatre-16-curtain` (repeat until y > 250 + hide; Pip wait until y position of Curtain > 250) · `theatre-17-lights` (if above forever, < vs >, wait until touching edge) · `theatre-18-games` project. 4 The grand show (Years 5–6): `theatre-19-tickets` (seats/sold variables, if seats > 0) · `microbit-rps` (adopted) · `theatre-21-cues` (broadcast and wait lights/curtain/music) · `theatre-22-votes` (list votes; repeat until i > length of votes with if item i = Pip) · `theatre-23-chorus` (6 clones) · `theatre-24-gala` final project.
- **Files:** `lessons/units/stage.js` (LESSONS in unit order with `unit: 'Lantern Street Theatre · Block N · Lesson M'`, M = 1–24, + SLIDES; adopted lessons get unit/years/tool overrides and new 60-min plans for the two KS1 ones). `lessons/builds/theatre/theatre.mjs` = one shared module: `PAINTS` (theatre backdrop with opts dark/lit/spot/steps, hall, seat, curtain, spot — drawn in-page through `vecRecord`, so they are editable drawings; the theatre gets a "LANTERN STREET THEATRE" text shape), `build` (in-page; KS1 specs in stage px, KS2 in block coordinates; KS1 resets `stageState.pages`), `SPECS`, `ANSWERS`, a compact Blockly-XML writer (`blk`/`xml`, variables `v_<name>`, lists `l_<name>` with `variabletype="list"` — hand XML in this form loads fine), and `criteria(id, programs)` for the 4 project lessons. `lessons/builds/theatre-*.mjs` are 5-line wrappers (make-starters skips the `theatre/` folder).
- **Test:** `tests/unit-stage.test.mjs` (232 checks): unit data (block/years/ks/60 min/steps/slides/curriculum keys/no other product names/starter + picture), every starter opens with its card, and every answer does what the lesson promises while the starter doesn't (driven with stageStart/stageFrame, stageFireClick, keys, stFinishAsk; stStampSprite wrapped to count stamps); projects: empty starter fails `criteria`, the example passes and runs. `THEATRE_BUILD=1` builds starters in the page instead of loading the JSON (for editing the unit).
- **Gotchas:** st_say/st_say_secs take a TEXT FIELD (no reporter), so variable values are shown with monitors; st_repeat's count is a field, so "repeat length of list" is written as repeat until i > length; logic_compare's B socket is a number shadow — pupils drop the Operators text block on it for words; stCostumeOptions reads the SELECTED sprite, so avoid "switch costume to" in multi-sprite answers.

## Driftwood Bay Artists (Turtle Lab lesson unit, 18 lessons in 3 blocks, Years 3–6; 21 Oct 2026, on branch `claude/vibrant-cori-tho25y`) — Charlie: "proper units" for every lab, like the Build Lab and 3D World ones
- **Our own story:** Tilly, a young sea turtle, is the new artist of Driftwood Bay, a seaside town. Her jobs come from Captain Pearl (harbour master: map, regatta), Mrs Kelp (beach café: sign, survey), Mr Gull (lighthouse) and the festival team. Typed Logo throughout, KS2 only. lessons/units/turtle.js: `unit: 'Driftwood Bay Artists · Block N · Lesson M'`, with M counting 1–18 through the whole unit (`u(b, m)` takes m within the block).
- **Blocks:**
  - **Block 1, Mapping the bay (Years 3–4):** 1 `bay-1-jetty` (plan a route round the rock pool/sandcastle on a 50-step grid) · 2 `bay-2-sign` (decompose; board + arrow; pu/setxy/pd) · 3 adopted `turtle-shapes` · 4 `bay-4-bunting` (repeat 10 [repeat 3 [fd 40 rt 120] pu fd 50 pd] fills a 500-step string exactly) · 5 `bay-5-lighthouse` (3 bugs: lt/rt, repeat 3→4, missing pu/pd) · 6 `bay-6-map` (project).
  - **Block 2, Festival week (Years 4–5):** 7 `bay-7-slide` (fd repcount * 10 spiral) · 8 `bay-8-ducks` (if repcount = 5 gold, > 6 red) · 9 `bay-9-crab` (ifelse random 2 = 0) · 10 `bay-10-tide` (random start; repeat 500 [if ycor < -150 [stop] fd 2]) · 11 `bay-11-lights` (3 bugs: repeat 9, > 6 vs < 6, the if after the loop where repcount is 0) · 12 `bay-12-fireworks` (project).
  - **Block 3, Building the seafront (Years 5–6):** 13 `bay-13-size` (make "size; :size * 3 / 8 etc.; one line resizes the hut) · 14 adopted `turtle-procedures` · 15 `bay-15-survey` (to bar :n :c; data 6 9 4 7 as a chart) · 16 `bay-16-seafront` (3 bugs: fd 80 vs :size, hut not ending where it started, make inside the loop) · 17 `bay-17-regatta` (boat :size with ifelse :size > 50 for the sail; variables x and size in a loop) · 18 `bay-18-postcard` (final project).
  - The lab has no events or messages, so the unit doesn't teach them. `stop` at the top level ends the whole program, so the tide walk comes last.
- **Starters and answers:** one shared module, lessons/builds/bay/bay.mjs (`STARTERS`, `ANSWERS`, `args`, `build`). lessons/builds/bay-*.mjs re-export it, so starters and tests can't drift apart. Colour inputs to procedures must be numbers 0–15: `setpencolor :c`, because a "word input is an error.
- **Test, tests/unit-turtle.test.mjs (184 checks):**
  - Unit data checks.
  - A page helper `BAY(code, rnd)` runs Logo in the real Turtle Lab. It wraps `turtleDrawLine`/`turtleMove` to record every segment (ends, colour, width) and move, and stubs Math.random with a sequence.
  - Geometry helpers (`covers`, `rect`, `inkIn`, `inked`) prove that each answer does what the lesson promises and each starter doesn't. The projects meet their criteria and their bare starters don't.
  - Every starter opens with its Lesson card, and Next lesson goes through the unit in order. `BAY_CODE=1` runs only the Logo checks.

## Sky Isles Explorers (Platformer Lab lesson unit, 24 lessons, Years 1–6; 21 Oct 2026, on branch `claude/vibrant-cori-tho25y`) — Charlie: "start doing some progression bits… proper units" for every lab
- **Our own story:** Pip the explorer lands on the Sky Isles (floating islands). Captain Wren the lighthouse keeper needs help to collect the sun gems and relight the lighthouse before the storm. Never echo another product's names, worlds or lessons.
- **Block 1 · First steps (Years 1–2, KS1 editor):** `sky-1-map` algorithm (follow the map: Start 2nd from left, Finish 2nd from right, cover 4 spikes) · `sky-2-steps` sequence (steps 1, 2, 3 against a 4-high cliff; tallest-first fails) · `sky-3-bounce` predict + debug (Bounce! mushroom in the grass at col 4 lands short, so move it next to the island; erase the 3-block wall) · `sky-4-stones` repeat a pattern (spike, spike, stone, stone + gem, ×3) · `sky-5-keys` events (A key moves left in the starter; pupils add D → move right and W → jump, and see the Right Arrow stop; when game starts → play music + win screen says) · `level-for-a-friend` (adopted project, now a 60-min plan).
- **Block 2 · Island builders (Years 3–4):** `sky-7-islands` decomposition (3 pages, a sign with each page's job; bridge + Door / Ladder one block above the cliff + Door / Bounce! in the grass; test each with This Page) · `level-designers` (adopted) · `sky-9-welcome` long sequence (show message + wait ×, 3-2-1, Go!) · `sky-10-repeat` (8 copied blocks → repeat 4; gem bonus repeat 5 {score 10, coin, wait 0.2} = 60 a gem) · `sky-11-debug` (countdown 1-2-3, repeat 50, wait after the loop) · `sky-12-island` project.
- **Block 3 · Weather and wonders (Years 4–5):** `sky-13-enough` (when I collect a gem: if score = 50 → go to next page) · `sky-14-ouch` (when I get hurt: if lives > 1 "Ouch! Lives left: n" else "Last life!"; when_hit runs after the life is taken) · `sky-15-medals` (2 pages, win within 60 s; when I land on a page + page number = 2: else-if on seconds left > 40/20, then lives = 3 and seconds left > 40) · `sky-16-storm` (repeat until seconds left < 20 {wait 1}; without the wait → "Your code ran too long") · `sky-17-debug` (empty until loop, > vs ≥, do/else swapped) · `sky-18-arcade` project.
- **Block 4 · Keepers of the light (Years 5–6):** `code-the-rules` (adopted) · `sky-20-pilots` (variables seconds/hurts/gems, results on page 2, fair test of jump height) · `sky-21-reward` (function reward(points) called with 5, 50 and 100 on page 2) · `sky-22-shop` (price variable + buy(cost): if score ≥ cost, take the cost off the score, +1 life, else "You need cost points"; the red button (gate dur 2) calls it) · `sky-23-debug` (set vs change storm, report(level) shows 1 not its input, game over checks score not storm) · `sky-24-tour` final project (3 pages, blue button/gate, Enemy A).
- **Files:** `lessons/units/platformer.js` (LESSONS + SLIDES; adopted lessons keep their own steps and slides), `lessons/builds/sky-*.mjs` (KS1 builds paint the grid; KS2 builds share a header of Blockly-XML helpers and a data-driven level: PAGES of [row, col, tile] cells + signs/buttons/gates. They export ANSWER / SAMPLE / FIX / GEMS for the tests). The Platformer Lab has no broadcast blocks, so Block 4 uses functions, pages and events instead.
- **Host bugs found (reported, not fixed here):** (1) Play onto page 2 → Code → Test it copies the played page over page 1 (switchMode doesn't restore the edited page when leaving Play). Lessons say "Press Build, then Code" after a test. (2) set/change of a global variable inside a function only changes a local copy (cjRunG writes to `Object.create(runVars)`). Lessons only change score/lives inside functions.
- **Tests:** `tests/unit-platformer.test.mjs` (114 checks; `node unit-platformer.test.mjs sky-21` runs one lesson). An in-page "pupil" bot (`__bot`: hold Right, jump at walls and gap edges; `walk` for mushrooms; real key events for W/A/D and ladders) plays every KS1 level. KS2 answers are loaded as XML and driven by placing Pip on gems, doors, buttons and spikes, with toast/playSfx recorders. Every non-project starter fails its promise and every answer achieves it.

## Robot Librarian (Robot Lab lesson unit, 18 lessons in 3 blocks; 21 Oct 2026, on branch `claude/vibrant-cori-tho25y`) — Charlie: "proper units" for every lab, like the Academy and Park Designers
- **Our own unit.** Sparky is the new robot helper at **Willow Lane Library**. Ms Okafor the librarian sets a job each lesson. It follows only the usual primary SKILL ORDER. Never use another product's names or projects.
  Block 1 Hello, library! (Years 3–4) · Block 2 The help desk (Years 4–5) · Block 3 Open Day (Years 5–6). Lesson 6 of each block is a design-and-make project.
- **Lessons** are in `lessons/units/robot.js`, with `unit: 'Robot Librarian · Block N · Lesson M'` (M counts 1–18 through the whole unit):
  - Block 1: 1 `library-1-welcome` (algorithm: plan, then wake Sparky and welcome) · 2 `library-2-tour` (decomposition, look-then-talk parts) · 3 adopted `robot-storyteller` (retitled "Story time: fix the bug"; predict + debug the order + bug swap; plan, steps and slides overridden, starter unchanged) · 4 `library-4-stretch` (repeat 5 nods / 3 tilts) · 5 `library-5-buttons` (tap head, B/C keys) · 6 `library-6-project` (welcome show).
  - Block 2: 7 `library-7-signin` (ask/answer + create text with) · 8 `library-8-shelves` (if … else on answer = stories; a word needs a text block in the = gap) · 9 `library-9-door` (forever + nested if … else on mouse x < 4 / > 6) · 10 `library-10-closing` (repeat until timer > 8, wait until key space pressed?) · 11 `library-11-returns` (debug: repeat 2→3, swapped looks, All done inside the loop) · 12 `library-12-project` (help desk: repeat until answer = bye, if … else chain, ≠ bye for the sorry reply).
  - Block 3: 13 adopted `robot-quiz` (retitled "Quiz night: keep the score"; the new skill is the variable) · 14 `library-14-survey` (two tally variables, totals, > to find the winner) · 15 `library-15-lights` (send message lights / when I receive: lights flash while Sparky talks; tap sends it again) · 16 `library-16-myblocks` (nod yes / shake no procedures) · 17 `library-17-inputs` (cheer with: stars → 3, 2, 1) · 18 `library-18-project` (Open Day: variable + message + My block + if + ask).
- **Starters, answers and play scripts** are in `lessons/builds/robot/library.mjs`: `STARTERS`, `ANSWERS` (including the two adopted lessons) and `PLAY` (scripted answers, taps, keys, held keys and mouse positions). It has small helpers (`sayW`, `look`, `repeat`, `ifElse`, `until`, `def`/`call`/`param`…) that produce Blockly JSON. Variables use ids `v_<name>`; procedure params use `p_<name>`. Put `procedures_defnoreturn` scripts FIRST and at the top of the workspace. The build files are `lessons/builds/library-*.mjs`.
- **My blocks added to the Robot Lab:**
  - `robot-blocks.js` toolbox: category 'My blocks' (`custom: 'RB_PROCS'`, colour `#ff6680`). `robot-app.js` registers it with `Blockly.Procedures.flyoutCategory`, without the defreturn/ifreturn/callreturn blocks.
  - `robot-runner.js`: `start()` collects the enabled `procedures_defnoreturn` blocks by lower-case name (`procs`). `procedures_callnoreturn` sets the param variables (`def.getVarModels()` ids) from `ARG0…`, runs `STACK` and restores them afterwards.
  - The call depth is threaded through `run(b, d)` and `seq(b, d)`. At a depth of 40 or more it throws "One of your own blocks keeps using itself…" (shown through `onError`).
- **Test:** `tests/unit-robot.test.mjs` (226 checks).
  - Node part: every lesson is complete; each answer does what its lesson promises and each bare starter does not. It runs the REAL runner on a headless Blockly workspace with a stand-in view that records motor targets, faces (matched against `FACES`), lights, blinks, bubbles and asks. Looks are read from the `LOOKS` target values.
  - App part: every starter opens with its Lesson card; My blocks is in the toolbox with "to do something" and no return blocks; the lesson 17 answer runs in the app with 6 nods.
  - `ROBOT_CODE=1` runs only the Node part.
- **Ideas not done:** an in-app goals checklist for robot lessons (like `#w3Goals`); mouse-following on tablets (a touch drag also turns the camera).

## Wildwood Spotters (AI Lab lesson unit, 18 lessons in 3 blocks; 21 Oct 2026; on branch `claude/vibrant-cori-tho25y`) — Charlie: "proper units" for every lab, like the Build Lab and 3D World ones
- **Our own unit and story** (no other product's names, worlds or lesson text): the class are the Spotters at **Wildwood Nature Reserve**;
  Ranger Rosa runs it; **Hoot** is the reserve's owl-shaped computer that learns only from what the Spotters give it. Blocks: 1 Hoot's first
  lessons (Years 3–4) · 2 Hoot on patrol (Years 4–5) · 3 Hoot runs the visitor centre (Years 5–6); lesson 6 of each block is a project.
- **Lessons** (`lessons/units/ai.js`, `unit: 'Wildwood Spotters · Block N · Lesson M'`, M = 1–18): 1 `ai-happy-sad` (adopted; plan re-framed
  as visitor feedback cards) · 2 `ai-2-tracks` algorithm/decompose the 5 steps of making an AI (deer/fox/duck from empty labels) · 3
  `ai-3-events` a "when the AI thinks it's" script per label · 4 `ai-4-survey` copied steps → repeat 5 · 5 `ai-5-muddle` debug 3 bugs ·
  6 `ai-6-guide` project · 7 `ai-7-sure` if … else on how sure > 80 · 8 `ai-8-signs` trail signs (left/right/closed), nested if … else ·
  9 `ai-9-clues` and / or (mammal or bird; log a fox only when > 90% sure) · 10 `ai-10-ducks` repeat until score = 3 · 11 `ai-11-patrol`
  debug a loop + condition (wait outside the loop, until score < 2, < for >) · 12 `ai-12-gate` project · 13 `teach-the-computer` (adopted;
  unknowns, fair check, bias intro) · 14 `ai-14-target` variables target + goes · 15 `ai-15-alert` send message / when I receive + foxes
  variable · 16 `ai-16-book` words AI: visitor book praise/problem + missing question label, fair check, key words · 17 `ai-17-fair` bias:
  every dog message was a complaint → rebalance → "my dog had a great time" becomes praise · 18 `ai-18-centre` final project.
- **Goals checklist (`ai/ai-goals.js`, no DOM):** an AI Lab project can carry `goals {title, list}`, which is saved in `getProject()`. Goal types:
  labels (n, names), examples (n, label), kind, trained, check (pct), reads (text → label, words AIs), tested (n test-pad drawings, counted
  once until Clear), uses (blocks, n, inside, has, fields e.g. {OP:'OR'}; only scripts under a "when" block count; pseudo-type
  controls_if_else), thinks (n labels with a when-thinks script). The "while it ran" types are said, score, guesses, var (name, op incl. 'text')
  and msg. These tick and stay ticked until the next Run. `cleanGoals`, `programInfo`, `countUses`, `newRecord`, `createGoals(g).reset/update(state)`.
  App: `#alGoals` row under the tabs (fold with Hide/Show, green when all done, toast + win sound once, `host.onGoalsDone`).
  `goalState()` gives the checker the labels, the fresh-brain check, tested, the blocks JSON, readAs, the run record and the variables by name.
  Runner gained `io.sent(msg)`. Test hooks `_goals()`, `_rec()`.
- **Starters/answers** in `lessons/builds/ai/wildwood.mjs` (`UNIT[id]` = goals, starter(), answer(), play/test scripts; `args`, `build`). Thin
  `lessons/builds/ai-<n>-<word>.mjs` files are what make-starters loads. Code-drawn tracks/signs are in `lessons/builds/ai/draw.mjs` (seeded).
  The visitor-book texts (BOOK, DOG_BOOK, DOG_FIX) are in `lessons/builds/ai/words.mjs`.
- **Tests:** `tests/unit-ai.test.mjs` (204 checks). It checks that the unit data is complete; that in Node (real brain + runner + checker, headless
  Blockly) every answer ticks every goal and no starter does, and each lesson's promise holds; and that in the app every starter opens with
  its card + goals, while teach/train/test, running an answer and a words-AI fix tick the checklist.
- Host glue still to add: AI mount option `onGoalsDone` → `lessonDone()` (Next lesson button).

## Brindlewick Railway (Train Lab lesson unit, 18 lessons in 3 blocks, Years 3–6; 21 Oct 2026, on branch `claude/vibrant-cori-tho25y`)
- **Our own unit** (never echo intelino or any other product). Story: the town of Brindlewick is getting its railway back. The class are its engineers, Mrs Achebe the station master sets the jobs, engines **Bramble** (Train 1) and **Fern** (Train 2, on the branch line to Brindle Farm). Train names = toolbox category names, so pupil steps say "Click Bramble".
- **Blocks:** 1 Opening the line (Years 3–4) · 2 Signals and switches (Years 4–5) · 3 Running the railway (Years 5–6); lesson 6 of each block is a project.
  1 `rail-1-track` build plan (1 straight + 4 curve rights closes the oval; curves first doesn't join) · 2 `train-snaps` (adopted) · 3 `rail-3-market` decomposition (legs 75/50/75 cm = pieces × 25, `drive forward … cm` + `wait 2`) · 4 `rail-4-shuttle` repeat 3 · 5 `rail-5-driver` key events (g go / s stop) · 6 `rail-6-project` · 7 `rail-7-signal` when train sees red → pause + top LED (lone colour snaps = markers, not commands) · 8 `rail-8-platform` if key space pressed? → on next split go right else straight (decided at a yellow marker BEFORE the split) · 9 `rail-9-shed` wait until sensor color = red (1) then stop (else it hits the open end) · 10 `rail-10-speed` forever { if speed (cm/s) > 50 red else green } · 11 `rail-11-debug` 3 bugs (sees green, branches swapped, <) · 12 `rail-12-project` · 13 `smart-trains` (adopted, re-pitched as the variables lesson) · 14 `rail-14-laps` lap time = timer at a red timing line, then reset timer; data table · 15 `rail-15-connect` broadcast connection → Fern's when I receive (two separate ovals: main pieces 0–11, branch 12–21) · 16 `rail-16-express` variable test speed as the drive speed, +10 a lap, stop when > 60 · 17 `rail-17-debug` 3 bugs (set trips to 0 inside the event, message "conection", > 3 vs ≥ 3) · 18 `rail-18-project`.
- **Files:** `lessons/units/train.js` (LESSONS + SLIDES), `lessons/builds/train/brindlewick.mjs` (STARTERS / ANSWERS / EXAMPLES / PLAY, written with small Blockly-JSON helpers; `oval(n, at)`, `passingLoop()`, `twoLines()`), `lessons/builds/rail-*.mjs` (one per new lesson → make-starters). No Train Lab procedures exist, so Block 3 = variables, data, messages, combining.
- **Lab changes:** Operators now starts with a plain number block (`math_number`, so "set test speed to 20" is possible). **Bug fixed:** opening a project WITH a challenge as the first Train Lab project threw a TDZ error (`renderCheck` → `stepText` ran during mount, before its const), so the lab didn't open. `renderCheck` is now deferred with `Promise.resolve().then`.
- **Test:** `tests/unit-train.test.mjs` (171 checks; `TRAIN_CODE=1` = Node only). `play(project, {secs, keys, hold})` runs the real `createSim` + `createChecker` + `createRunner` on a headless Blockly workspace at 1/60 s with `random: () => 0.3`, and scripted keys (`at` / `near: place` / `wait` + `press` / `down` / `up`). Every non-project answer does its promise (challenge complete, loop visited, LED follows speed, Fern leaves within 0.3 s of each arrival, speeds 20…60, trips 3) and the bare starter doesn't. Projects: the example meets the criteria and the starter doesn't. App: every starter opens with its card, plus two answers run in the real lab.

## Maple Street Makers (Print Lab lesson unit, 18 lessons in 3 blocks; 21 Oct 2026, branch only, like the Print Lab) — Charlie: "proper units" for every lab
- **Our own unit.** The class run a design workshop on Maple Street, and shops send in orders (briefs whose rules tick themselves): Rosa at the Corner Café,
  Mr Adeyemi at Leaf & Root, the Book Nook, the Toy Box, Pip's Pet Parlour, Gem & Thread, Ollie's Workbench, Maple Street School, and the Maple Street Fair.
  Not coding, so the computing progression is mapped onto designing. Never use other products' names (Tinkercad/Autodesk etc.).
- **Block 1 Opening the workshop (Years 3–4):** 1 `print-1-stand` algorithm (follow/write a plan with mm) · 2 `print-keyring` (adopted) · 3 `print-3-birdbox`
  decomposition (parts table; turned Hole cylinder for the door) · 4 `print-4-pencils` count-controlled repeat (Duplicate, X +15, ×4) · 5 `print-5-boat` debugging
  (4 bugs: under plate, floating cabin, 0.5 mm mast, ungrouped porthole) · 6 `print-6-gift` project.
- **Block 2 Orders with rules (Years 4–5):** 7 `print-7-bookmark` conditions ≤/≥ · 8 `print-8-trophy` AND (range 80–100) · 9 `print-9-fit` measurement as input +
  fit test card (7.0…8.6 by 0.4) + if/else · 10 `print-10-pot` repeat until every rule ticks · 11 `print-11-tag` debug the RULES (3→35, at least→no taller than)
  with Change on the challenge card · 12 `print-12-order` project (Make a challenge…, ≥4 rules incl. a range).
- **Block 3 The big commission (Years 5–6):** 13 `print-13-box` variable wall (hole = width − 2 × wall; then wall = 4) · 14 `print-14-knobs` procedure with input
  (a grouped knob used at 24/36/48, Keep its shape) · 15 `print-phone-stand` (adopted) · 16 `print-16-medals` data (fair test thickness/width → grams;
  30 × 9 g = 270 g > 250 g reel; 30 × 4 g fits) · 17 `print-17-gears` formula width = teeth × 2.5 · 18 `print-18-fair` final project.
- **New brief rules (print-model.js RULES, for the unit):** `holes` v (hole children cutting inside groups), `repeat` v (same kind/hole/size/text the most
  times), `maxg` v (model.estimate grams), `wall` v (thinnest gap between each hole and its group's solid bbox on x/y where the hole is inside, plus the floor;
  scaled by group stretch), `parts` v (groups with identical children ignoring ids = the same part at any size), `mesh` (≥2 gears, width ÷ teeth within 2%).
  `RULE_NOV` = rules without a number (hole/text/ready/mesh), used by cleanBrief and print-app's challenge editor.
- **Files:** lessons/units/print.js (lessons + slides; the keyring's plan is overridden to 60 min, and its slides' last note points to the bird box),
  lessons/builds/print/maple.mjs (`BRIEFS`, `STARTERS`, `ANSWERS(md, p)`), lessons/builds/print-<n>-<word>.mjs (one per new lesson),
  starters/pics from make-starters. Test: tests/unit-print.test.mjs (data, new rules, every answer meets every rule and no starter does, each lesson's own
  promise in Node; in the app every starter opens with its Lesson card and challenge card (the same ticks as Node) and the answer ticks all rules; lessons
  4, 11, 14 and 16 followed click by click).

## Critter Workshop (Critter Lab lesson unit, 18 lessons in 3 blocks, Years 3–6; 21 Oct 2026, on branch claude/vibrant-cori-tho25y)
- **Our own unit.** The class are apprentices at **Nell’s Critter Workshop** in the village of **Fernhollow**. Every lesson a villager brings a job card. The lab has no code blocks, so the unit maps the usual primary order onto the lab’s own computing. Block 1 Apprentice builders (Years 3–4): sequence (the foot loop), decomposition, repetition (the movement cycle), debugging. Block 2 Critters that sense and decide (Years 4–5): input (the angle to the target), selection (the steering rule: if the target is left, the left legs take shorter steps, else the right ones), comparison, repeat-until, debugging. Block 3 Critter science (Years 5–6): fair tests, data and graphs, reuse (a copied leg works like a procedure and its Length is the input), evaluation. Lesson 6 of each block is a project. Never use the BBC/Bamzooki names.
- **Lessons** (lessons/units/critter.js, `unit: 'Critter Workshop · Block N · Lesson M'`): 1 critter-builders (adopted) · 2 workshop-2-loop (Trundle: Reverse both foot loops, ~0.8 → 5.15 m) · 3 workshop-3-parts (Lizzie: two Long leg pairs + Neck & head dragged to the front) · 4 workshop-4-cycles (Dash: cycle speed 4 → 6 → 9, −0.03/0.73/8.06 m) · 5 workshop-5-bugs (Bramble: reversed back loop, slippy feet, power 50%; it only walks once all three are fixed) · 6 workshop-6-post (project) · 7 workshop-7-sense (Scout: smoothness 0 gives 6 flags, ≥20% gives a full lap) · 8 workshop-8-turns (Spinner: sharpness 100/80 spins, 50 gives 7 flags) · 9 workshop-9-better (Hilda, Hurdles: Lift higher is worse → Undo, Longer steps 7.18 → 9.72) · 10 workshop-10-rocks (Digger, Block Push: body Width 56 → 60 → 64 gives 1.41/0.96/2.59) · 11 workshop-11-patrol (cycle speed 7, sharpness 100 + smoothness 0, slippy feet) · 12 workshop-12-pond (project) · 13 critter-engineers (adopted) · 14 workshop-14-speeds (Strider, Sprint at cycle speeds 1–10: peak at 7 = 2.37 m, backwards at 10) · 15 workshop-15-copy (Patch walks backwards at −2.1 m; Remove the back pair, Copy a front Long bit, click the body, Paste → 5.15 m) · 16 workshop-16-trials (4 contests, then a second design) · 17 workshop-17-sumo (Rumble beats 2 of the 4 Starter Critters; body Width 70 beats all 4) · 18 workshop-18-games (final project).
- **lessons/builds/critter/workshop.mjs** (Node): `UNIT[id]` holds `starter()` (with `goals`), `answer` steps (`{act}` / `{test, opp}`) and `project`. `H` copies the app’s own actions exactly: tapLimb (quickAdd spots: the BODY must be chosen first or the limb hangs from the foot), dropLimb, path buttons (longer/shorter/higher/lower/reverse with syncTwin), grip, width, the slider values speed/sharpness/smoothness/power, remove, copyToBody (Copy + Paste on the body = freeSpot). `play(R, z, steps)` runs each test with runHeadless and logs it like the app. The starters are the Scuttler’s legs (`sprawler`) or two tapped Long-leg pairs (`longWalker`), recoloured. lessons/builds/workshop-*.mjs just re-export args/build.
- **Physics is chaotic.** Small setting changes can swing results a lot (e.g. the long walker at period 1.00 gives 5.1 m, at 1.06 it gives 2.4 m). Every answer uses only values the sliders can actually reach, and the numbers in the lesson text come from the tests. Results in the app are exactly the same as in Node (checked: 5.15 m). If critter-core physics, LIMBS or STARTERS change, re-run the unit test and update the numbers in the plans and slides.
- **critter/critter-goals.js** (no DOM): `critter.goals {title, list}`. Types: score/tests/contests/wins come from the log, so they stay ticked; feet/swings/kind/grip/aim/pairs/colours/parts/setting/named follow the design. `wins` counts ONE design’s distinct Starter opponents beaten, and itself doesn’t count. `critter.log` = rows `{c, s, k, o?, w?, n?}` (≤60), with `designKey` = an FNV hash of motion, blocks and joints. `cleanGoals`, `cleanLog`, `logRow`, `addLog`, `checkGoals`, `allDone`. critter-core normalise() keeps both (only when present).
- **App:** `#zGoals` checklist strip under the bar, shown only when the Critter has goals: green when all done, toast, `host.onGoalsDone`. finishRun logs every finished non-roam run, whether or not it is broken (two-Critter contests record the opponent and the win). **Results** button `#zResults` opens a table (design numbers, “(now)”, a note box per test, “backwards” for negative distances), bar charts per contest and Clear the table. Undo/Redo and picking a Starter Critter keep the log and the goals (`keepLog`). Test hooks `_goals()`, `_state()`.
- Tests: tests/unit-critter.test.mjs covers the data, the goals/log, every answer vs its bare starter in Node, the adopted lessons, and the app (every starter opens with its card and checklist; the foot loop done with the real Reverse and Test it! ticks everything; Results; Undo keeps the log; save/reopen; a Starter Critter keeps the goals). `CRITTER_NODE=1` runs only the Node part. critter.test.mjs has 2 goals/log checks.

## Add pupils from a list (21 Oct 2026, CJ_VERSION 2026.10.21.2) — a teacher: "it's not picking up the CSV file"
- The old parser split lines only on \n (Excel for Mac's CSV uses \r → one line → "No pupils found"), only knew commas, needed a header
  with both "name" and "pass", dropped rows without all 3 columns, and the cloud skipped display names with spaces (handle rule
  `^[a-z0-9][a-z0-9_-]{2,19}$`, password 4+) with a misleading message. The input was also a detached `<input type=file>`.
- Now (build-and-play.html "Bulk add pupils"): `teacherBulkCSV(code)` = a panel in the cloud modal: Choose a file (input inside the
  modal; .xlsx/.numbers/.ods → "save as CSV or paste" message), Download a template, a paste box (tab-separated from Excel/Sheets; also
  takes a dropped file), Check the list. `_bulkDecode` (UTF-8 BOM, UTF-16 LE/BE, else windows-1252), `parseStudentCSV(text)` →
  `{students:[{realName,displayName,password,made:{disp,pass},was}], skipped, header}`: \r/\n/\r\n, `_bulkSep` tab/;/, ,
  `BULK_HEAD` header spotting + `_bulkCols` (any order, First/Surname joined), no header = name[, display[, password]];
  `_bulkHandle` tidies display names (accents off, no spaces), `_bulkMakeHandle` (First + surname initial + digits, unique in the
  list), `_bulkMakePass` (word + 2 digits). `teacherBulkConfirm` shows made items in gold; `teacherBulkSend` posts `/class/bulk` (no
  worker change) and offers "Give them new display names and try again" for `exists`. Test: tests/bulk.test.mjs.

## Labs that won't open (21 Oct 2026, CJ_VERSION 2026.10.21) — a teacher (Dubai) got "The Robot Lab needs the internet the first time it opens" while online
- That message was shown for ANY failure, including inside each lab's own `mount` (robot-app's start-up catch), so a browser without
  WebGL 2 (Three.js r186) looked like "no internet". Now: `labFailed(holder, id, name, folder, err, gl, retry)` (build-and-play.html,
  above ROBOT LAB) says why: blocks editor didn't load (filter) · can't show 3D (`labHasGL(2|1)`) · old browser (SyntaxError) ·
  couldn't download (names codejump.co.uk/<folder>/; button = Refresh, browsers remember a failed module) · else Try again. Every lab
  passes it: the loader's `.catch` AND mount option `failed` (robot/ai/train/craft/world/print apps call `host.failed(e)` from their
  start-up catch; the host destroys the half-made app and nulls it). `.lab-fail` CSS.
- **Blockly fallback:** after the three unpkg `<script>` tags an inline script `document.write`s our own copy `vendor/blockly/`
  (10.4.3, byte-identical, + media) if Blockly/blocks/msg didn't load; `window.CJ_BLOCKLY_MEDIA` (unpkg, or vendor when it fell back)
  is the `media` every Blockly inject uses. `vendor/` is in the offline list and an unpkg failure no longer stops the iPad download.
  Keep `vendor/blockly/` in step with the unpkg version. Test: tests/lab-fail.test.mjs.

## Print Lab — `projectType==='print3d'` (14 Oct 2026; ported, redesigned and given live collaboration 26–27 Nov 2026; LIVE on main since 27 Nov 2026, CJ_VERSION 2026.11.27) — Charlie: "a whole separate lab that is for designing 3D prints"
- **Hands-on shapes only (no coding), KS2 + KS3** (Charlie's choices). Our own design studio — never use the Tinkercad or Autodesk names.
- **Model `print/print-model.js` (no DOM; Node-testable):** project `{v:1, title, plate:{w,d}, objs}` in mm, Z up, plate centre 0,0.
  obj `{id, kind, hole, color, x, y, z(bottom), w, d, h, rx, ry, rz (deg; Manifold order x→y→z), flip (bits 1 x/2 y/4 z), text?, wall?}`;
  `KINDS` = box cylinder sphere(Ball) cone pyramid roof ramp dome tube(wall mm) ring hexagon star heart text. Group `{kind:'group', bw,bd,bh,
  children}` (children in the group's space, bottom middle at 0; w/bw etc. stretch it); inside a group hole children cut the solids
  (`pieces(o)` → [{m, color}] keeps each part's colour); an ungrouped hole cuts nothing and isn't printed. `createModel(M,{font})`:
  pieces/whole/bounds/meshOf, `group(project, ids)` (bbox of the RESULT), `ungroup` (exact even when the group is stretched + turned:
  per-side stretch from the turned child's column lengths, rotations composed via `rotMatrix`/`eulerOf`), `check(project)` → [{level
  stop|warn|tip|ok, text, ids}] (empty, ungrouped holes, under plate, off plate, <1 mm, >200 mm tall, floating via `decompose()`),
  `exportWhole` (one solid → STL), `exportParts` (one closed part per colour, earlier colours win overlaps → 3MF), `toSTL`/`to3MF`
  (own zip writer, like critter-print). `cleanProject` clamps everything (≤300 objects, groups ≤6 deep, text ≤40). `EXAMPLES` keyring /
  pencilpot / house (ready-made groups) / rocket. Manifold objects live in wasm memory: everything is `.delete()`d (`free`); pieces are
  cached by the object's JSON (LRU 400). Text = opentype glyphs laid out one by one (opentype's shaping throws on Outfit's GSUB).
- **Vendor `print/vendor/`:** manifold-3d 3.5.4 (`manifold.js` + `manifold.wasm`, Apache-2.0), opentype.js 2.0.0 (MIT), Outfit-Bold.ttf (OFL).
- **App `print/print-app.js` + `.css` (scoped `.pl`, ids `pl*`):** shapes panel (pictures rendered once from the real geometry by a
  second small WebGL renderer; drag a tile onto the plate = drop where released, on top of a shape if over its top face; tap = a free
  spot) + Hole box/Hole cylinder + Examples; bar: title, Undo/Redo (JSON snapshots, 80), Duplicate, Delete, Group, Ungroup, Drop to
  plate, Snap (0.1–10 mm), Keys, Check & print; view (Three.js from the Critter bundle, objects under `world` turned −90° about X so print
  (x,y,z) → three (x,z,−y); camera near/far follow the zoom) with Home/Top/Front/Side/Fit; inspector: Solid/Hole, 12 colours + any colour,
  text, tube wall, X/Y/Up, Width/Depth/Height, Tip/Roll/Turn, keep shape, flips; plate size when nothing is selected. Handles (one shape
  selected, in its own turned frame, same size on screen): white corners = width+depth (Shift = all evenly; text keeps its shape), blue
  edges = one side, top = height, black cone = lift, orange arcs (invisible disc hit area) = turn in 15° (Shift 1°). Shift-click never grabs
  a handle. Moving drags only shift the meshes until you let go. Check & print pop-up: checks with Show me, size/volume/triangles,
  Download .stl / .3mf. Keys in `KEYS` (+ PRINT3D_HELP Keys tab — change both). Test hooks `_proj/_model/_sel/_select/_add/_screen/_handles/_pick`.
- **Host glue (mirrors the Build Lab):** `print3dBase/loadPrint3DLab/p3dData/p3dApp/p3dCurrent/startNewPrint3D/enterPrint3DUI/
  exitPrint3DUI`, `body.print3d-mode`, `#print3d-ui`, payload `print3d`, `#pt-modal` tile `data-pt="print3d"` (KS1 hidden), home tile
  `data-start="print3d"` (`home/print3d.jpg`, a real render), icon `#i-print3d`, `PRINT3D_HELP`, Teacher Guide section, thumbnail badge,
  `LS_TYPE`/`LS_LAB_ORDER`, Share offers Collaborate (26 Nov). Offline list includes `print/`. Test: `tests/print.test.mjs` (57 checks).
- **More (14 Oct 2026, Charlie picked all four):** shapes rounded (`round` mm; flat bottom: hull of top spheres + bottom discs, built at
  real size), halfcyl, arrow, plus; parts kinds `gear` (`teeth` 6–60, unit cache key `gear|n`, axle hole) and `hinge` (built at real size:
  two leaves + knuckles + pin with `GAP` 0.5 mm all round → 2 separate pieces, print-in-place); `KINDS[i][5]` = 'part'|'hidden' (not in
  `SHAPE_KINDS`). `PARTS` + `partObjs(id, project, x, y)`: loop (tube), pegs (peg + hole 0.6 wider), boxlid (two groups, lip 0.3 gap),
  gear, hinge. **Drawings** kind `sketch` {pts: ≤300 [x,y] ints 0–1000 (`cleanPts`), mode 'up' (extrude) | 'spin' (revolve round x=0)},
  unit cache key `sketch|mode|json`; no area → no pieces. App: `#plDraw` → `openDraw(edit)` (modal canvas 440, click points with snap
  50 / freehand + RDP `simplify`, spin mode = right half with a mirrored ghost, validates via model.whole). **Align** `model.align(p, ids,
  axis, 'min'|'mid'|'max')` → inspector "Line them up" (multi-select). **Measure** `#plMeasure`/M: `setMeasure`, two clicks (object hit or
  plate), pink line + `#plMLabel` (distance + across/back/up). **Estimate** `estimateFrom(volume, area)` (skin 0.8 mm solid + 15% fill,
  PLA 1.24 g/cm³; 10 and 4 mm³/s → time range) + `timeText`; Check & print shows plastic + time (`exportWhole` now has area + pieces).
  **Challenges** = `project.brief` {title, text, rules [{k, v}]} (`RULES` maxw/maxd/maxh/minw/minh/hole/text/colours/shapes/uses/ready,
  `cleanBrief`, `briefCheck(model, project, brief)` → [{text, ok, k}], `BRIEFS` keyring/phonestand/pencilpot/badge/chess, `briefProject`).
  App: Challenges section, `#plBrief` checklist on the stage (`renderBrief`, debounced, toast once when all tick), `editBrief` ("Make a
  challenge…", rule rows). **Lessons:** `print-keyring` (Years 3–4) + `print-phone-stand` (Years 5–6), slides, starters from
  `lessons/builds/print-*.mjs`; the Lesson card sits bottom-right in print3d-mode (`.pl-empty` hint moved to the bottom). Tests: 88 checks.
- **Ideas not done:** a workplane on a face, lettering on curved faces, more parts (snap fit, threads), a printable "fit test" card.
- **Redesign + tablets + live (26 Nov 2026, branch `claude/print-lab`)** — Charlie: "add the print lab in and get that looking really good".
  Left panel = design name + tabs Shapes · Parts · Challenges · Examples (`.pl-tab`/`.pl-tabp`, `setTab`, remembered in localStorage
  `cj-print-tab`; tiles are cards, holes striped; examples/challenges are `.pl-card2` cards, examples with rendered pictures `ex-<id>`).
  One tool row (`.pl-tools` scrolls with a fade when narrow; container queries on `.pl-main` drop labels) + gold `#plPrintBtn`. Our own
  line icons (`SPRITE`, `#pli-*`, `pi()`). View: CSS gradient backdrop (renderer alpha), PCF shadows from a key light, a rounded
  graphite bed with a light sheet, 10/50 mm grid, gold plate edge, mm numbers + X/Y arrows on the rim (`flatLabel`), icon camera
  segment, size chip. Inspector = `.pl-sec` cards (shape picture header, Solid/Hole, colours, Position/Size/Turn with unit suffixes,
  Flip). Tablets: handles 1.4× on touch, a second finger no longer clears the selection, `cjPanes` Design/Shapes/Settings (tap a
  tile/example/challenge → Design), short landscape fits without page scroll. Test: tests/tablet-labs-print.test.mjs (77).
  **Live collaboration:** `LIVE_LABS.print3d`; parts `design` {objs, rev, gone} + `info` {title, plate, brief}; `liveSet` merges a
  partner's design shape by shape (`merge3`: base = last agreed copy, `gone` = their deleted ids, `goneAt` keeps our fresh
  deletions), sends the merge back when it kept local work (rev bump), rewrites undo history (`liveHistory`) so Undo is per pupil,
  ids made in a room are random (`liveIds`), nothing is sent mid-drag. labs-collab `LABS=print3d` (11 checks). **To do in
  codejump-cloud:** add 'print3d' to the worker's lp lab list (as v19 did for 'web'); until then edits pass between people in the
  room but a late joiner only gets the room's first copy.

## Next lesson button (16 Oct 2026, CJ_VERSION 2026.10.16; LIVE on main since 16 Oct 2026) — Charlie: "when a student completes a lesson they need a button that says next lesson"
- Lesson card `#lg-go` ("Next lesson: <title>") shows on the last step and once `lessonDone()` runs (Finish on the last step, every goal
  ticked in a 3D World lesson via world-app `host.onGoalsDone`, every task done in a Build Lab world via craft-maker-ui `app.done` →
  `host.onLessonDone`). `lessonNeighbours(l)` = next in the unit (Academy, Park Designers), else the same lab's next band (also used by the
  library's Before this / Next links). `lessonGoNext()`: unsaved work → "Save and go on" (`lessonSaveWork`: its own cloud copy, which
  hands it in when it came from the class, else a device save) → `lessonOpenStarter(next)`. Tests: lessons.test.mjs + park-app.test.mjs.

## Park Designers (3D World lesson unit, 24 lessons, Years 3–6; 16 Oct 2026, CJ_VERSION 2026.10.16; LIVE on main since 16 Oct 2026, without the Print Lab) — Charlie shared Flip Computing's "Coding 3D Worlds" curriculum map and chose "primary only, 6 per block"
- **Our own unit**, following only the usual primary SKILL ORDER (their map: Stages 3–6 = sequence/events/physics → repetition →
  selection/debugging → variables/cameras/game systems). NEVER copy their projects, names or text (it's their paid material) or use the
  Flock names. Story: pupils design and run a 3D theme park. Blocks: 1 Opening day (Year 3) · 2 Rides that move (Year 4) · 3 Fairground
  games (Year 5) · 4 Running the park (Year 6); lesson 6 of each block is a design project.
- **`world/world-park.js` (no DOM):** `PARK`, `PARK_BLOCKS`, `parkProject(id)` → `{blocks, goals}`, `parkAnswer(id)`, `parkGoals(id)`,
  `PARK_PLAY[id]` (the test script: wait / click / key). Programs are written with small helpers (`bk`, `box`, `onClick`, `repeat`, `iff`…)
  that produce Blockly JSON; object names are variables `v_<name>`. Lessons: 1 gate · 2 mascot (click → wave + say) · 3 chat (say-for
  sequence) · 4 pop the balloons (hide + physics on click) · 5 penalty kick (push) · 6 welcome zone · 7 spinner (repeat 12 × turn 30) ·
  8 drop tower (repeat glides) · 9 carousel lights (forever + colour random) · 10 big wheel (debug: axis, count, wait inside) · 11 fireworks
  (repeat makes 12 balls at random places, no physics) · 12 ride project · 13 ring the bell (if touching in forever) · 14 dodgems (two ifs
  on x position; `stay` goal) · 15 weather (if-else on random) · 16 ghost train (3 bugs) · 17 splash (if-else on distance) · 18 stall
  project · 19 tickets (change by 1 + show) · 20 coaster cam (camera view + broadcast/receive) · 21 star hunt (score, the star moves on) ·
  22 countdown (repeat until) · 23 ice cream stand (stock/sold, if stock > 0 … else Sold out!, the van restocks) · 24 grand opening project.
- **Kept clearly apart from their paid units** (Charlie sent their Stage 3–6 lesson pages, 16 Oct): the first draft had a star launcher, a
  tree that drops things, a loop of falling random-colour objects, coin collecting and upgrades-over-time, which echoed their lessons, so
  those became balloons, a penalty kick, fireworks, a star hunt and an ice cream stand. Don't drift back towards their projects.
- **Goals (`world/world-goals.js`, no DOM):** a 3D World project can carry `goals {title, list}` — types uses (block types, n, `inside`
  one of a list; pseudo-type `controls_if_else`), has, reach, turn, say, show, var, colours, anim, touch, click, gone, stay. `cleanGoals`,
  `programInfo(state)`, `createGoals(g)` → `reset/program(state)/check(world)/ticks/allDone`. "uses" follows the blocks all the time;
  the rest tick while running and stay ticked until the next Run (`stay` can untick).
- **Runtime additions (world-runtime.js):** a per-run record `rec` (said / shown / anims / colours / clicks; only while playing, never
  the edit view), per-object `spun` (turnBy degrees per axis), `lo`/`hi` positions while playing, `opts.onFrame`, and `record()`,
  `vars()` (compile() appends `__vars(() => ({name: jsVar, …}))`), `playTime()`, `touchingIds(a,b)`; `objects()` gained model/color/anim/
  spun/lo/hi/size.
- **App (world-app.js):** `#w3Goals` checklist top left under the tip (title + n/total, fold away, green ring when all done, toast +
  win sound once); `getProject()` keeps `goals`; `_goals()` test hook. No goal editor UI yet.
- **Lessons:** lessons.js entries `unit: 'Park Designers · Block N · Lesson M'`, years 'Year 3'…'Year 6', type '3d'; slides; starters
  from `lessons/builds/park-*.mjs` (generated, one per lesson).
- Tests: `tests/park.test.mjs` (headless: every answer ticks every goal, no starter does; the harness must `setImmediate` every frame
  or loops run slow) + `tests/park-app.test.mjs` (checklist shows, uses-goals before Run, ticks while running, Run again, fold, save/reopen).
- **Also fixed:** the Build Lab's Worlds / Make / Competitions help tabs had been put in the 3D World's `WORLD_HELP` (7 Oct); moved to
  `CRAFT_HELP`. WORLD_HELP gained a "Lessons & goals" tab.

## Robot Helper Academy (Build Lab lesson unit, 18 lessons in 3 blocks; 11 Oct 2026, CJ_VERSION 2026.10.12; LIVE on main since 14 Oct 2026) — Charlie: "like Minecraft Education's CS units… our own"
- **Our own unit**, modelled only on the SKILL ORDER of a standard computing progression (Minecraft Education's "Coding FUNdamentals" goes
  algorithms/sequence/loops → debugging/conditionals/operators/loops → variables/events/functions). NEVER copy their worlds, characters,
  story or lesson text; Charlie was told their world files can't be converted. Story: the robot helper fixes up **Pebble Island**.
- **Block 1 (Years 3–4) DONE:** `craft/craft-academy.js` (no DOM) — `ACADEMY` list, `academyProject(id)` (an island world + `maker`:
  one character, tasks, rules), `ACADEMY_ANSWERS[id]` (Python that finishes it). 1 `academy-1-crate` algorithms (plan on paper; route
  F4 R F5 L F5) · 2 `academy-2-post` long sequence, decompose, 3 letterbox stops (route built by `route()`, houses checked off the path)
  · 3 `academy-3-flowers` place RIGHT + move ×5 · 4 `academy-4-fence` repeat 10 {place LOG LEFT; move} · 5 `academy-5-pen` challenge,
  par 5: trail LOG + repeat 4 {move 5; turn right} (the last step is blocked by its own trail = "the gate") · 6 `academy-6-market`
  project, 30 blocks in the square + a loop (code 'all', build by hand allowed, no reset).
- **World Maker additions for it:** `rules.reset` (Settings: "Each Run starts again" — `onRun` reloads `startWorld` and puts the helper
  back, player stays; lessons 1–5 use it) and the checker's helper trail (`checker.seen(helper)` every frame, `forget()`; a `helper` task
  counts any square the helper passed through, since a 0.25 s check could miss a 0.18 s step). `M.project` is now exported.
- **Lessons:** lessons.js entries with `unit: 'Robot Helper Academy · Block 1 · Lesson N'` (shown on library cards + the detail page;
  `lessonPathHTML` links the unit's previous/next lesson instead of the band progression), slides, steps; starters from
  `lessons/builds/academy-*.mjs` (make-starters closes the welcome and uses the Helper camera for the picture). Build Lab **Worlds** gallery
  has an Academy section (`[data-ac]`). The lesson checklist `.cr-lesson` now sits at top 56px (it covered the Make/Worlds buttons).
- Tests: tests/craft.test.mjs (each answer finishes every task in Node, each starter doesn't, pen par/stars, fence without a loop, the
  helper trail; app: gallery lists 6, every Run starts again, the fence answer finishes the lesson). lessons.test.mjs opens every starter.
- **Blocks 2 + 3 DONE (11 Oct 2026, same CJ_VERSION, branch):** `ACADEMY_BLOCKS` ([n, name, years]); 7 `academy-7-bridge` (debug: F2→F3,
  repeat 4→5; place PLANKS DOWN over water) · 8 `academy-8-lighthouse` (debug a loop: count 6→8, order move/place, lamp UP→FORWARD; tower
  task) · 9 `academy-9-beach` (if inspect DOWN == COBBLE: dig; `ROCKS`) · 10 `academy-10-maze` (corridor from `route(R10)`, hedges, nested
  if/else on detect FORWARD/LEFT, repeat 40; maze zone protected) · 11 `academy-11-orchard` (or: PUMPKIN or MELON, keep LEAVES) · 12
  `academy-12-mine` (while not inspect DOWN == GOLD_ORE; gold at y4) · 13 `academy-13-crops` (count pumpkins, helper.say → 'say' task;
  7) · 14 `academy-14-stairs` (height variable, nested loop, 21 blocks) · 15 `academy-15-chat` (@on_chat("lamps") n posts; time SUNSET;
  no reset) · 16 `academy-16-huts` (def hut() ×3) · 17 `academy-17-towers` (def tower(height): 3/5/7 on gold marks, tower tasks n=h+1)
  · 18 `academy-18-district` (project: 40 blocks + function + variable + if). Years: Block 2 'Years 4–5' (lsBand → y34), Block 3 'Years 5–6'.
- **Functions ("My blocks") added to the Build Lab for 16–17:** Blockly's own `procedures_defnoreturn`/`procedures_callnoreturn` (params in
  extraState with variable ids). Toolbox category 'My blocks' = custom `CR_PROCS` (registered in craft-app.js: `Procedures.flyoutCategory`
  without defreturn/ifreturn/callreturn). craft-lang: `def name(a, b):` at top level ↔ def block (pre-scan of the tokens so a call can come
  before its def; `chatDef` skips the def after @on_chat); calls `name(x)` ↔ call block (wrong input count = friendly error; reserved names
  refused); toPython writes defs first. Runner: `procs` from load(), a call sets the param vars, runs the body, restores them; depth > 40 =
  "keeps using itself". The Python Commands pop-up lists def.
- **World Maker additions for Blocks 2–3:** task types `none` (none of a block left in an area) and `say` (helper or player says a word/
  number; craft-app `io.say` → `mk.onSay` → `checker.say`); FEATURES `logic` (and/or/not), `until` (repeat until/while), `function`; feature
  `variable` now = using a variable's value or changing it (variables_get/math_change — a starter that only SETS one doesn't tick it).
  **`keep` tasks** (`t.keep`, kept by cleanMaker; no editor UI yet): only count once every other task is done and still true then, and
  untick if they stop being true ("keep the sand", "leave the bushes", "don't dig the gold") — otherwise they'd tick at the start forever.
  Starters must not pre-tick tasks: 'uses' tasks were dropped where the starter already has the feature (maze, chat, huts, towers).
- Tests (craft.test.mjs): 18 lessons in 3 blocks; every answer finishes, no starter does; dig-every-step loses the sand; too deep loses the
  gold; the maze starter gets stuck; crops says 7 not 5; functions round-trip/inputs/errors/recursion guard/'uses function'; app: gallery 18
  under 3 headings, My blocks flyout, the huts answer finishes the lesson (slow in swiftshader: 180 s timeout).

## iPad offline mode (8 Oct 2026; LIVE on main since 15 Oct 2026, CJ_VERSION 2026.10.15) — Charlie: school networks block CodeJump as "gaming"; "only make this available for iPads"
- **Now all tablets (30 Nov 2026, branch `claude/tablet-offline`)** — Charlie asked for the Fire tablet and chose "all tablets". Head script:
  `CJ_ATAB` = Android without "Mobile", Silk/Kindle/`; KF..` (Fire model codes), or Chrome's desktop-site UA on Linux with touch and no
  fine pointer (never `CrOS`); `CJ_OFFDEV` = 'iPad' | 'tablet' | '' gates the manifest, SW and `CJ_OFFLINE_ON`. The helper words follow
  `OFFDEV`; on Android it shows browser-menu steps, a Fire note (Chrome from Play, or Silk), and an **Install CodeJump** button when
  Chrome fires `beforeinstallprompt` (kept in `offInstall`). Android's installed app shares Chrome's storage (no separate-saves note).
  What's New lines starting `Offline:` show only on tablets. `.ks1-modal` now scrolls with its box `margin:auto` (tall pop-ups kept
  their top off-screen on the Fire). Tests: offline.test.mjs adds Android phone + Chromebook (nothing) and Fire Chrome/Silk cases.
- **Macs too (30 Nov 2026, branch `claude/mac-offline`, CJ_VERSION 2026.11.30.2)** — Charlie chose "Macs only" (not Windows/Chromebooks).
  `CJ_MAC` = Macintosh UA without touch (an iPad's desktop UA has touch); `CJ_OFFDEV` 'Mac'. Steps per browser: Safari File → Add to Dock
  (macOS Sonoma+; its Dock app keeps separate saves, like the iPad note), Chrome ⋮ → Cast, save and share → Install page as app (plus the
  Install CodeJump button from `beforeinstallprompt`), Edge ⋯ → Apps → Install this site as an app, Firefox = "can't, use Safari or
  Chrome". Tests: Mac Safari/Chrome/Firefox cases and a Windows PC getting nothing.
- **iPads only.** A tiny head script sets `CJ_IPAD` (UA has iPad, or Macintosh + touch = iPadOS) and only then adds the manifest
  (`app.webmanifest`, icons `home/icon-180/192/512.png` made from the logo), apple-touch-icon and the Home Screen meta tags. Main script
  "OFFLINE (iPad)" block: `CJ_STANDALONE` (opened from the Home Screen), `CJ_OFFLINE_ON`, `offPrepare`, `offRender`, `offOpen`/`offFill`
  (`#offline-modal`), header button `#h-offline` (`.hm-offline`, icon `i-offline`), progress pill `#cj-offpill`. Laptops etc. get NOTHING
  (no SW, no manifest, button hidden; tested). What's New lines starting `iPads:` are shown only on iPads (`cjWhatsNewLines`; the
  popup is skipped when a device has no lines).
- **How:** `offline/make-list.mjs` writes `offline.json` = {v, files:[[path,size,sha256-16]], ext:[Blockly 10.4.3 core+media, Google
  Fonts CSS (its woff2 files are found and stored too), the two jsdelivr micro:bit libs]} — index.html, app.webmanifest, the micro:bit hex
  and home/ craft/ critter/ world/ robot/ ai/ train/ lessons/ (NOT critter/guides videos, lessons/builds, *.md); ~31 MB. In the Home Screen
  app (never in Safari: their storage is separate) `offPrepare()` runs 2.5 s after start: fetches offline.json (no-store), builds cache
  `cj-app-<v>` (unchanged files copied from the old cache, others fetched with `?cjv=<hash>` past the CDN and checked against the hash,
  4 at a time, resumable), then writes `current` (+ `list`) into cache `cj-meta` and tells the SW (`cj-switch`); keeps the previous cache,
  deletes older; localStorage `cj_offline` {v,at,mb}. A filter's block page / no internet / wrong hash → friendly error, old copy kept.
- **`sw.js`** (scope = the page's folder): answers from the `current` cache (same-origin ignoreSearch; any app-page navigation → cached
  index.html, so `?s=` links work), else the network. A page stays PINNED to the cache it opened with (client id), so an update never
  mixes old/new files mid-session; byte-range requests answered (iPad media). `sw.js`, `offline.json` and `?cjv=` requests always go to
  the network. Test: `tests/offline.test.mjs` (laptop gets nothing; iPad Safari = tags + instructions, no download; Home Screen app copies
  everything; opens + Build Lab/other labs/lessons/3D/Critter files work behind a fake school filter AND with no network; update fetches
  only the changed file, old page keeps its version, next open uses the new one; broken download keeps the copy).

## Home page — redesigned Oct 2026 (direction "B · ink arcade"), LIVE on main since 3 Oct 2026 (CJ_VERSION 2026.10.03.2)
Mockups (3 directions) on the claude.ai canvas "CodeJump home page redesign"; B was chosen. Uses the Primary Coding
League design system's colours/type (gold #ae853e on ink, Lazydog display + Montserrat; Lazydog shipped as
`home/Lazydog.otf`, falling back to the cdnfonts "Lazy Dog"). Pupils first, teachers below:
header (League + Clubs crests, `#h-a11y`, `#home-account` chip) → hero (the ORIGINAL CodeJump SVG logo `.home-logomark`, unchanged from before the redesign — never replace it; "Let's get coding!",
`#h-new` Start building, `#h-myprojects` scrolls to `#home-projects`, Critter Lab spotlight) → "What do you want to make?"
tiles (`[data-start=<projectType>]`: set `_pendingPt`, open the KS modal, then the KS handler clicks that type in
`#pt-modal`; a type that KS1 doesn't get falls back to the chooser with a toast; the 3D tile `#h-tile-3d` hides while
`THREED_ON` is false) → My projects (`#home-saves`, `#h-cloud`, `#h-open`) + demos (`[data-demo]`) → light
teacher band (`#h-setup-class` = For teachers, `#h-guide` = Teacher Guide) → footer (`#pol-*`). Pictures are real
screenshots in `home/*.jpg`, loaded via `homeAsset()` (live-site URL when CodeJump runs from a downloaded file).
All home CSS is the `.hm-*` block under "HOME SCREEN"; the old `.hcard`/`.quickstart` rules are now unused.
- **Labs carousel (15 Oct 2026, CJ_VERSION 2026.10.15, LIVE on main 15 Oct 2026 — main has no Print Lab slide):** the hero's Critter Lab spotlight is now `#hm-spot` = a carousel of
  `.hm-slide[data-lab]` (one per lab, each with a picture, words and a `[data-start]` Try button; `.on` = showing). JS `homeCarousel`
  (after the tile bindings): drops a slide whose `.hm-tile[data-start]` is missing/hidden (3D off, or no Print Lab on main), builds
  `#hm-spot-dots`, arrows `#hm-spot-prev/next`, moves on every 6 s (not while hovered/focused, tab hidden, home hidden, or reduced
  motion), swipes on touch; `window._homeCarousel` {show, cur, count}. Add a slide when a lab is added.
- **Lab names (15 Oct 2026):** Platformer / Stage / Turtle are shown as **Platformer Lab / Stage Lab / Turtle Lab** (home tiles, chooser,
  badges, `LS_TYPE`, help, Teacher Guide, lessons' `tool`). `projectType` values are unchanged. 3D World keeps its name.

## Project types — `projectType` ('platformer' | 'stage' | 'turtle' | '3d' | 'critter') — NEW, in progress
The app is becoming a multi-engine "one-stop shop". A `let projectType` global (declared by
`keyStage`) is the seam every engine plugs into. It's written/read in `buildPayload`/`applyPayload`
(**legacy saves with no field default to 'platformer'**, so nothing old breaks). After the age-group
modal, a **project-type chooser** (`#pt-modal`, 🏃 Platformer / 🎭 Stage) routes to `startNewProject`
or `startNewStage`.
- **Platformer** = the original grid game. ALL existing behaviour. Untouched.
- **Stage** = Scratch-style sprites-on-a-stage engine (`stageState`, `drawStage`, `stageFrame`,
  `stageStart`/`stageStop`, `sanitizeStage`). Gated entirely behind `projectType==='stage'`: branches
  in `loop()` and `switchMode()` only. Save/load via payload `stage:`.
  - **Blocks (Blockly):** `defineStageBlocks()` defines `st_*` blocks; `stageToolbox()` and
    `stageDefaultXml()` are returned by `getToolbox()`/`getDefaultXml()` when `projectType==='stage'`.
    Categories: 🟡 Events (`st_when_flag`, `st_when_key`), 🔵 Motion (`st_move/turn_r/turn_l/point/
    change_x/change_y/goto_center`), 🟣 Looks (`st_say/show/hide/change_size/set_size`), 🟠 Control
    (`st_wait/repeat/forever`). Stage projects ALWAYS use the Blockly editor (even at KS3).
  - **Interpreter:** generator "fibers" (`stRunSeq`/`stRunOne`, `stFibers`, `stPump`) — one step per
    frame so wait/repeat/forever don't freeze (same idea as platformer `cjFire`). `st_when_flag` →
    fiber at play start; `st_when_key` → re-fires while key held. Sprite dir uses Scratch degrees
    (90=right, 0=up). `stageStart` calls `initBlockly()` if needed so scripts run even if Code was
    never opened.
  - **Unified Scratch-style UI (no Build/Play/Code modes for Stage):** `enterStageUI()`/`exitStageUI()`
    add/remove `body.stage-mode`, MOVE the shared `#gc` canvas into `#stage-canvas-holder` (right dock)
    and back into `#cwrap` for platformer. Layout = Blockly (left, `#code-panel` made a flex child) +
    `#stage-right` (canvas on top, `#sprite-panel` below). Toolbar swaps Build/Play/Code for 🟢 `btn-greenflag`
    / ⏹️ `btn-stopall` (`.stage-only`). `switchMode` early-returns to `enterStageUI` for stage and calls
    `exitStageUI` when entering a platformer; `showHome` also exits. `mode` is set to `'code'` in stage but
    `loop()` dispatches on `projectType==='stage'` first so mode is irrelevant there.
  - **Multiple sprites:** `stageState.sprites[]`, each with its OWN `xml` (Blockly program), `color`,
    x/y/dir/size. `stageSel` = sprite shown in the editor. `stageSaveCurrent()` flushes the workspace into
    the selected sprite (called on select/add/delete/play and in `buildPayload`); `stageLoadSpriteScripts(i)`
    loads a sprite's xml. Sprite panel (`renderSpritePanel`, `stageAddSprite`, `stageSelectSprite`,
    `stageDeleteSprite`) with mini-cat thumbnails (`paintCat`/`drawSpriteThumb`). At play, `stageStart`
    builds a **headless `new Blockly.Workspace()` per sprite** from its xml so ALL sprites' scripts run, not
    just the selected one (disposed in `stageStop`). Drag sprites on the canvas when stopped (`stageDragStart`
    etc; bound via `getElementById('gc')` in an IIFE because the `canvas` const is declared later in the file).
  - **Gotcha:** never put top-level statements referencing the `canvas` const before its declaration (~L1980)
    — TDZ error halts the whole script (it silently broke `readAloud` init once). Use `getElementById('gc')`.
  - **Costumes:** built-in character library `STAGE_COSTUMES` (name→{e:emoji,f:paintFn}) — cat/dog/bear/
    bunny/bird/ball/ghost/star/robot, each a vector `paintX(c,color)` drawn centred at origin. `paintCostume(c,name,color)`
    dispatches; `COSTUME_KEYS` is the order. `s.costume`+`s.color` per sprite; new sprites cycle costumes/colours.
    Picker = `#costume-modal` (`openCostumePicker`/`renderCostumeGrid`/`renderCostumeColors`) opened via the
    🎨 Costume button or double-clicking a sprite card; also renames via `#cm-name`. `sanitizeStage` validates
    costume against the library. To add a costume: add ONE entry to `STAGE_COSTUMES` (+ its paint fn) — feeds
    stage render, thumbnails, and the picker automatically.
  - **Sensing / conditions / score:** value+boolean reporters evaluated by `stEval(block,s)` (returns number/
    bool); `stTruthy` for conditions. Blocks: `st_if`/`st_if_else` (COND value input + DO/ELSE statements),
    `st_touching` (boolean; `stTouching(s,target)` — circle overlap vs another sprite by name, or `_edge`),
    `st_key_pressed` (boolean), `st_compare` (A op B, shadow `math_number` inputs), `st_change_score`/
    `st_set_score`/`st_score` over one global `stScore` (reset 0 at `stageStart`, drawn 🏆 top-left while
    playing). Toolbox gained 🟦 Sensing / 🟩 Operators / 🏆 Score categories + if/if-else in Control.
    **GOTCHA (fixed):** `st_touching`'s dynamic dropdown (`stTouchOptions`) must list ALL sprites, not just
    "others" — Blockly resets a dropdown to its first option if the stored value isn't in the list, and the
    per-sprite headless play workspaces load with a different `stageSel`, which silently reset the target.
  - **Toward full Scratch block range (user wants ALL of it except My Blocks), built in WAVES:**
    - **Wave 1 DONE & verified:** Motion (go to x/y, go to random/mouse, glide, point towards, set x/y,
      if-on-edge-bounce, x/y/direction reporters), Looks (say/think + …for secs, size), Control (wait until,
      repeat until, stop all/this), Sensing (mouse x/y, mouse down?, distance to, timer + reset, when-sprite-
      clicked), Operators (reuses STANDARD Blockly blocks: math_arithmetic, math_random_int, logic_compare,
      logic_operation, logic_negate, logic_boolean, math_modulo, math_single, text, text_join, text_length),
      Events (when this sprite clicked). `stEval(b,s)` now evaluates BOTH `st_*` reporters AND the standard
      Blockly operator/logic/text blocks. State: `stScore`,`stClickHats`,`stTimerBase`,`stageMouse{x,y,down}`.
      **Coordinate system: blocks use Scratch convention** — centre origin, +y up (set/goto/x-pos/y-pos
      convert to/from canvas px; change-y subtracts; default arrow program updated accordingly).
    - **Wave 2a DONE & verified (Variables):** 📦 Variables category = a `{kind:'button',callbackKey:'CREATE_VARIABLE'}`
      (registered in `initBlockly` → `Blockly.Variables.createVariableButtonHandler`) + standard `variables_set`/
      `math_change`/`variables_get` + custom `st_show_var`/`st_hide_var` (FieldVariable). Runtime store `stVars`
      (name-keyed, GLOBAL across sprites — interpreter resolves names via `stVarName(b)` so per-sprite headless
      workspaces share values), `stVarShown` monitors drawn top-right in `drawStage`. `stageState.vars` (name
      list) persists in payload; `stageSyncVars()` re-creates global vars in each sprite's workspace on load so
      dropdowns stay consistent. **Critical fix:** `buildPayload` used `levels[0].grid` which crashed for Stage
      projects (no platformer levels, swallowed by autosave try/catch) — now falls back to a blank first-level,
      so Stage projects actually save now.
    - **Wave 2b DONE & verified (Lists):** 📃 Lists category = `{kind:'button',callbackKey:'CREATE_LIST'}` →
      `createVariableButtonHandler(ws,null,'list')` + custom `st_list_*` blocks using list-typed FieldVariable
      (`new Blockly.FieldVariable(null,null,['list'],'list')`). Runtime store `stLists` (name-keyed arrays via
      `stList(n)`), `stListShown` monitors. `stageState.lists` persists; `stageSyncVars` now handles BOTH plain
      vars and list-typed vars (separated by `v.type==='list'`). **GOTCHA:** hand-written list XML triggers
      Blockly's "serialized variable type … does not match field" error — only the Blockly-serialized form is
      valid, so test lists by building blocks via `ws.newBlock(...)`/serialize, NOT hand XML.
    - **Wave 3 DONE & verified (Broadcast + Clones):** Events gained `st_broadcast`/`st_broadcast_wait`/
      `st_when_receive` (text MSG field); Control gained `st_clone` (dropdown `stCloneTargets`)/`st_when_clone_start`/
      `st_delete_clone`. State `stRecvHats`,`stCloneHats`,`stClones` (runtime clone sprites, cap 300). `stStartScript`
      now tags fibers with `sp` (the sprite) so a deleted clone's fibers are dropped. Clones carry `_src`→original
      editor sprite; `stSpawnClone` fires clone-start hats keyed by `_src`. `broadcast and wait` tags spawned
      fibers with a token and yields until none remain. `drawStage` draws `stClones` before the editor sprites;
      `stageFrame` filters out `_deleted` clones + their fibers. delete-this-clone sets `_deleted` + throws
      `{__stopThis}` (stPump's catch drops the fiber).
    - **Wave 4a DONE & verified (Paint editor + costumes):** sprite costume model is now a LIST —
      `s.costumes=[{name,builtin,color}|{name,img:dataURL}]` + `s.costumeIdx` (legacy `s.costume`/`s.color`
      migrated in `sanitizeStage` via `sanitizeCostume`). Render via `paintSpriteCostume(c,s,box)` →
      `curCostume`/`costumeImgEl` (built-in vector OR a painted PNG, image cached on `co._el`). **Bitmap paint
      editor** `#paint-modal` (`openPaintEditor({w,h,img,name,onSave})`): tools brush/eraser/fill-bucket(flood)/
      line/rect/ellipse/text, fill+outline colour inputs, size, undo/redo (ImageData stack), flip H/V; outputs
      `toDataURL('image/png')`. Costume manager modal revamped (`renderCostumeManager`/`renderCostumeEdit`):
      list costumes, select/delete/rename, ➕ Paint new (`cmPaintNew`), 🐱 Add character (`cmAddCharacter`),
      ✏️ Edit drawing (`paintCostumeEditor`). Blocks: `st_switch_costume` (dropdown `stCostumeOptions`),
      `st_next_costume`, `st_costume_num`. Clones share `costumes` ref + copy `costumeIdx`.
    - **Wave 4b DONE & verified (Backdrops):** `stageState.backdrops=[{name,color}|{name,img}]` + `backdropIdx`
      (migrated from `bg` in `sanitizeStage` via `sanitizeBackdrop`). `drawStage` paints current backdrop
      (image filled to CW×CH or solid colour) via `curBackdrop`/`backdropImgEl`. Backdrop manager `#backdrop-modal`
      (toolbar `btn-backdrops`, stage-only): `renderBackdropManager`/`renderBackdropEdit`, 🎨 Paint new (`bdPaintNew`,
      uses paint editor at 480×288), 🎨 Solid colour (`bdAddSolid`), rename/delete/select. Blocks: `st_switch_backdrop`
      /`st_next_backdrop` (dropdown `stBackdropOptions`), `st_backdrop_num`, and the `st_when_backdrop` hat
      (collected into `stBackdropHats`, fired by `stSetBackdrop` on change during play).
    - **Wave 5 IN PROGRESS:**
      - **5a Pen DONE & verified:** persistent offscreen pen layer `stPenCanvas`/`stPenCtx` (drawn under sprites
        in `drawStage`). Per-sprite `penDown`/`penColor`/`penSize`/`_plx`/`_ply`; `stPenTrace(s)` draws a line
        from last→current pos each frame in `stageFrame` (sprites + clones). Blocks `st_pen_clear`/`st_pen_stamp`
        (`stStampSprite` paints costume onto pen layer)/`st_pen_down`/`st_pen_up`/`st_pen_setcolor`
        (Blockly.FieldColour w/ FieldTextInput fallback)/`st_pen_changesize`/`st_pen_setsize`. Pen layer cleared
        at `stageStart`; clones inherit pen state.
      - **5b Sound DONE & verified:** Web Audio synth (no asset files) — `stAudioCtx`/`stMasterGain`/`stVolume`,
        `ST_SOUNDS` = 8 built-ins (pop/beep/meow/boing/drum/coin/laser/magic) via `stTone`/`stNoise`. Blocks
        `st_play_sound`/`st_play_sound_wait` (yields for the duration)/`st_stop_sounds`/`st_set_volume`/
        `st_change_volume`/`st_volume`. `stStopSounds` on stageStop. (Can't hear in headless preview; graph verified.)
      - **5c DONE & verified:** ask/answer (`#stage-ask` input overlay over the canvas; `st_ask` shows it +
        yields until `stFinishAsk`; `st_answer` reporter; `stAnswer`/`stAsking`). Graphic effects per-sprite
        `s.fx={ghost,brightness}`: `st_change_effect`/`st_set_effect`/`st_clear_effects`; applied in
        `drawStageSprite` (ghost→globalAlpha, brightness→ctx.filter). Reset at stageStart; cloned.
    - **Wave 6 DONE & verified (the long tail):** Looks layers `st_goto_layer`/`st_go_layers` (per-sprite `_z`,
      `drawStage` sorts by `_z`). Motion `st_glide_to` + `st_goto` now use dynamic `stGotoTargets` (random/mouse/
      sprite). Sensing `st_username` (→`cloudMe.displayName`||'player'), `st_current` (date parts), `st_days_2000`,
      `st_attr_of` (ATTR `stAttrTargets`: sprite/Stage), `st_set_drag` (`s.draggable` → drag during play in
      `stageDragStart`, `_stageDrag.i`). Operators `st_letter_of`, `st_str_contains`, + standard `math_trig`
      (stEval handles it). **Stage now ≈ the full Scratch palette** (11 categories).
    - **Deliberately NOT done:** "My Blocks"/custom blocks (user excluded), video sensing + loudness (webcam/mic
      → safeguarding decision for primary kids — add later only with consent handling).
  - **Stage POLISH pass (user wants 4 areas: responsive / sprite-workflow / block look&feel / paint editor):**
    - **DONE responsive:** `body.stage-mode` layout now has breakpoints — side-by-side >820px; **stacks**
      vertically ≤820px (blocks full-width on top, stage+sprites below) so iPad portrait (768) & phones get room.
      `#rotate-hint` hidden in stage mode. Verified at 1280/768/375.
    - **DONE sprite workflow:** `#sprite-info` bar (name, 👁️ show/hide, x/y/size/dir number inputs — Scratch
      coords; `renderSpriteInfo`) + `#stage-pane` backdrop thumbnail (click → `openBackdropManager`;
      `renderStagePane`, synced in `renderBackdropManager`). Both rebuilt in `renderSpritePanel`.
    - **DONE block look&feel:** `stageToolbox` categories reordered to Scratch order (Motion, Looks, Sound,
      Events, Control, Sensing, Operators, Variables, Lists, Pen, Score). Removed the cluttering on-stage hint
      text in `drawStage`; 🏆 score badge only shows once a score block runs (`stScoreUsed`).
    - **DONE paint editor:** quick-pick colour swatches (`#paint-swatches`, 12 colours → set fill), a centre
      guide (`#paint-center` overlay, NOT baked into the bitmap), and a checkerboard canvas bg so transparency
      is visible.
    - **All 4 polish areas done & verified.** Next per user: keep refining the Stage toward "exactly how I want
      it", THEN do the deferred sharing/collaboration pass (link-sharing rebuild is the Coding League priority).
  - **Sharing & collaboration for Stage — DEFERRED by the user until the Stage setup is finalised.** Known gaps
    to fix in one pass later: (1) **share-by-LINK is VITAL for the Coding League and must be fully sorted** — it
    currently packs the whole project into the URL (`payloadCode` base64 in `?lvl=`) → breaks once a Stage has
    painted costumes/backdrops (URL too long). The fix is a proper link-sharing system (e.g. short link backed by
    cloud storage) that works for BOTH platformer and Stage regardless of size — this is a priority of the
    deferred sharing pass, not optional. (2) Cloud hand-in to classes WORKS (buildPayload includes everything) but image-heavy projects are
    large (watch localStorage autosave). (3) Live collaboration was built/tested for the PLATFORMER only — Stage
    rooms sync via full `buildPayload` snapshots but `applyPayload` skips `enterStageUI` when `collabActive`, so a
    remote edit doesn't refresh the other person's sprite panel / per-sprite Blockly workspace / canvas; also it
    re-ships all image data on every edit. Don't tell schools Stage live-collab works until this pass is done.
  - **Other done & verified:** unified UI, multi-sprite (headless workspaces), add/select/delete/drag, costume
    picker (9 characters + 12 colours + rename), touching/score interaction, green-flag run, platformer intact.
  - **Testing notes:** offscreen preview THROTTLES rAF (drive `stageFrame()`/`drawStage()` manually) AND
    caches hard — bust with `?b=`+Date.now() and restart the preview server after edits. `stageStart` calls
    `stageSaveCurrent()` first, so to test an injected `sprites[0].xml` set `stageSel=99` so it isn't clobbered.

## Stage REDESIGN (7 Oct 2026, CJ_VERSION 2026.10.09; LIVE on main since 7 Oct 2026) — Charlie: the Stage didn't match the other labs' UI/UX
- KS2/KS3 only (`body.stage-mode:not(.ks1-mode)`; KS1's ScratchJr UI unchanged). Header GO/STOP/Backdrops/micro:bit/Cave/mute/hand hidden;
  a `#stage-bar` above the stage: `#st-run` (Run) / `#st-stop` / `#stage-status` (`stageSetStatus`) / `#st-big` (body.stage-big, wider stage,
  remembered in localStorage `cj_stage_big`). Sprite panel head gained `#sp-mbsend` + `#sp-backdrops`. Stage column `clamp(380px,46%,860px)`,
  holder aspect 5/3 (the canvas is 960×576). Stacks ≤820px.
- Blockly: `media` set (zoom/bin icons were broken), and `applyBlocklyTheme()` switches the SHARED workspace between `_cjBaseTheme`
  (platformer, Classic base) and `stageTheme()` (dark, Zelos base, Scratch block styles) on enter/exit; `ST_CAT_COLOURS` recolours the
  stage categories (`stageToolbox()` wraps `stageToolboxRaw()`) and every `st_*` block (`stApplyScratchColours`, wraps init once).
- Built-in vector costumes drawn ×2 (`costumeK(s)`: 1 for KS1, painted images and the micro:bit) — used by drawStageSprite, costumeHalf
  (hit box), stTouching, stStampSprite. Speech bubbles, score and monitors drawn ×1.8 (`stUiK()`).

## Stage characters REDRAWN (7 Oct 2026, same CJ_VERSION 2026.10.09; LIVE) — Charlie: "the sprites just seem rubbish"
- All 9 built-ins (`paintCat` … `paintRobot`) redrawn in one style: ink outline `CINK` #2b2240, soft radial shading from the costume
  colour (`cGrad`/`cMix`), big glossy eyes (`cEyes`), blush (`cCheeks`), highlights. Full chibi bodies, still centred at the origin
  inside about ±24 × −35…+27 units, so `costumeHalf`/touching are unchanged. Each paint fn takes `(c, color, pose)`.
- **Two poses per character** (`costume.pose` 1 = step/wave/flap/squash/twinkle; 0 or absent = standing). `sanitizeCostume` keeps
  `pose:1`. New sprites (`blankSprite`) get costume1 + costume2 (pose 1) so next costume animates, like Scratch's cat. Costume panel:
  `#cm-poses` (`renderCostumePoses`); **Add character** adds the other pose of the current built-in. stage-animate starter = dance1/dance2.
- `paintCostume(c,name,color,pose)` draws vectors directly when small; when the transform scale > 1.6 it draws a cached bitmap
  (`_cosCache`, 3×/6×/10× per name|colour|pose, ≤160 entries) with smoothing on. `body.stage-mode #gc` is `image-rendering:auto`
  (the platformer keeps pixelated). Sprite thumbnails are drawn at 2× (`drawSpriteThumb`).
- KS1: characters drawn ×1.5 (`costumeK`) and `ks1BumpCheck` uses the same factor; the KS1 stage keeps its 5:3 shape
  (`body.ks1-mode #gc` width/height auto) — it used to stretch to fill the box.

## Stage PAINT EDITOR rebuilt, Scratch-style (7 Oct 2026, same CJ_VERSION 2026.10.09; LIVE) — Charlie: "proper editing… colour wheels… not just the whole colour"
- Replaces the old bitmap-only editor (whose tool icons had been lost in the emoji strip). `openPaintEditor({kind:'costume'|'backdrop', name,
  vec|img(+res,cx,cy)|color, tool, onSave(result,name)})` → result `{vec}` (vector) or `{img,res,cx,cy}` (bitmap costume, cropped, res 2, cx/cy =
  rotation centre in px) or `{img}` (bitmap backdrop, 960×576). State in `PE`; everything `pe*`; markup `#paint-modal .pe`, CSS `.pe-*`.
- **Drawing format (`vec`)** `{w,h,shapes}`, (0,0) = artboard centre = costume rotation centre (costume artboard 480×360, backdrop 960×576 =
  stage px). Shapes back→front: `{k:'path', d:[['M',x,y],['L'…],['Q'…],['C'…],['Z']], f, s, w, gt (0 solid,1 shaded=cGrad look,2 down,3 across,
  4 glow) + f2, lc, m:[a,b,c,d,e,f], cl (clip, local), gl/gb (glow), g (group id)}`, `{k:'text',t,z,fo (VEC_FONTS),f,m}`, `{k:'img',src,iw,ih,m}`.
  Caches (Path2D, boxes, images, stage bitmaps) are WeakMaps, so drawings stay plain JSON. `sanitizeVec` (whitelists commands/colours, clamps,
  caps 1500/3000 shapes, 60k commands, 2.5 MB images) is used by `sanitizeCostume`/`sanitizeBackdrop` (load, share, collab).
- **Built-ins → parts:** `vecRecord(fn, baseMatrix)` is a fake 2D context that records any canvas drawing as shapes (arcs → béziers,
  transforms baked in, radial gradient → shaded, linear → down/across, clip and shadow kept). `vecFromBuiltin(name,color,pose)` records the
  character ×2 (stage size) → ~7–29 parts. Ready-made backdrops `BD_LIBRARY` (meadow, night, sea, space, beach, room, city; plain canvas paint fns
  in 960×576) → `vecFromBackdrop(key)`; picker `#bd-lib` (`bdToggleLibrary`, button `#bd-add-lib`).
- **Stage:** `paintSpriteCostume` draws `co.vec` (thumbnails fit `box`; stage via `vecDrawCached`, a bitmap per scale bucket) and new bitmaps
  with `res/cx/cy`; `costumeK` vec = 1 (0.75 KS1); `costumeHalf` from `vecBounds` / image size; touching uses `stHitRadius` (built-ins keep 22·k).
  `drawStage`/`drawBackdropThumb` draw `bd.vec`. Old 300×300 `img` costumes keep their old 110-box behaviour until re-saved.
- **Tools (vector):** Select (click/shift/marquee, move, 8 scale handles — corners keep shape, Shift free — rotate handle, arrows nudge),
  Reshape (drag anchor/control points; first+last of a closed loop move together; Delete removes a point), Brush (RDP + quadratic smoothing,
  stroke in Fill colour), Fill (one part; open paths get their outline), Text (textarea overlay `#pe-text`), Line/Circle/Rectangle (Shift).
  Top bar: Undo/Redo (JSON snapshots), Group/Ungroup, Forward/Backward/Front/Back, Copy/Paste/Delete, Flip. **Bitmap:** Brush, Eraser, Fill
  (flood, tolerance), Text, Line, Circle, Rectangle, Select (lift → move → drop). Convert to Bitmap / Vector (vector of a bitmap = one img part).
- **Colour pop-up `#pe-pop`:** fill styles, two-colour gradients (Colour 1/2 + swap), HSV wheel + Bright slider, hex, 20 swatches, eyedropper
  (samples the editor canvas), none. Changes apply live to the picked parts.
- Keys only while open (`peKey`, capture phase); the editor blurs the button behind it and focuses `#pe-cv` (Enter used to re-press "Edit"
  and reopen the editor). Cancel with changes → `cjConfirm`. Help: STAGE_HELP 'paint' tab; Teacher Guide Stage bullet.
- Test: tests/paint.test.mjs (parts, recolour one part, move/undo/scale/rotate/group/front/delete, square, text, brush, reshape, wheel, hex,
  eyedropper, save → payload round-trip, sanitize, bitmap crop + centre, library, backdrop recolour reaches the stage, cancel asks).

## Train Lab project type — `projectType==='train'` — LIVE on main since 6 Oct 2026 (CJ_VERSION 2026.10.08.3; built on branch `claude/vibrant-cori-tho25y`)
Charlie's idea: a virtual intelino-style smart-train set (**never use the intelino name or logo in the UI** — it's "Train Lab"). Charlie
asked for the look AND the default behaviour to match intelino EXACTLY; reference = intelino's K-1 "snap training" worksheets Charlie shared
(6 Oct 2026) + intelino's support-site command rules (found via search; the site itself is blocked from the sandbox).
- **Track (`train/train-model.js`, no DOM, Node-testable): pieces click together end to end — NOT a grid.** Units: straight = 1; `short`
  0.5; `curveL`/`curveR` 45° radius `R`=0.884 (8 = a circle; R chosen so 2 splits + a short = a passing loop that closes); `splitL`/`splitR`
  (straight + 45° branch; built-in markers cyan+red / cyan+blue = `marks`, then ONE steering slot); `cross`. A piece = `[type, x, y, d, snaps]`
  (x,y = end 0, d = ×45°); `pieceGeom` → world ends (with out-headings) + paths (`at(u)`); `placeAt(type, endIndex, x, y, h)` clicks a piece
  onto an open end; `linkUp` joins ends that meet (≤0.05 apart, facing) so loops close by themselves; `chain()` lays pieces in a row.
  `starterTrack()` = oval + passing loop (20 pieces): white-green (slow) and white-green³ (fast) on top, white-red station (piece 10) on the
  bottom; `STARTER_TRAIN` on piece 9. Project = `{v:2, pieces, trains:[{name,color,start:{p,k,rev},blocks}]}`.
- **Default behaviour = intelino's screen-free autopilot:** `sim.go()` at Run (= pressing the button) sets every train off at medium.
  Snaps: slots down the middle (straight 6, short 2, curve 3, split 1). Command rules: starts with WHITE in the direction of travel, ends at a
  gap / another white / the piece's end (one piece only). white+green x1/2/3 = slow/medium/fast (`SPEEDS` 1.1/1.65/2.2 = 30/45/60 cm/s
  scaled); white+red x1/2/3 = stop 2/5/10 s then resume; white blue = reverse; white red blue = end route; white yellow (…red/…blue) = wagon
  drop-offs (no wagons yet: events only); white magenta X = custom (event only). Splits: slot green straight · red left · blue right · yellow
  alternate (straight first, per intelino's command sheet) · magenta turn, straight, straight · empty = RANDOM. Open end of track = the train
  stops ('end' event; a real one would roll off). Bump = both stop. Start speed medium is a guess (unconfirmed). Placeable snaps: white/red/green/blue/yellow/magenta (cyan only on splits).
- **Blocks = intelino's own Scratch 3 extension, copied block for block** (read from scratch.intelino.com's bundle,
  `scratch-vm/src/extensions/scratch3_intelino/intelino-blocks.js`, 6 Oct 2026): same wording, dropdowns + numeric values, order and '---'
  groups, extension green #0fbd8c with a train icon. **One program (project `blocks`) with a category per train** like the extension's
  "intelino smart train 1/2/3" (ours named after the train): types `t<N>_<opcode>` (`parseType`/`typeOf`), e.g. t1_startDriving.
  Ops: whenMovement (1 fwd/2 back/4 paused/3 stopped), whenDistance (>= cm), startDriving (dir 1/-1, cm/s clamped 10–100, ≤0 stops),
  moveFixedDistance (waits), stopDriving, pauseDriving (s), getDirection (1/-1/0), getSpeedCmps, getOdometerCm, resetOdometer,
  decoupleWagon (waits 1.5 s; no wagons yet), setLedColorPicker/Hue(0–100)/Color(RGB) for top LED 1 / headlights 2 / taillights 4,
  whenOnSplitTrack, setNextSplitDecision (1 left 2 right 3 straight 0 default), get Next/Last decision, splitDecisions, whenCustomSnapDetected
  (white magenta X), clearCustomSnapCommands (no-op), whenSnapDetected (C1 cyan6/white7 + 3 of none0/red1/green2/yellow3/blue4/magenta5,
  exact match of the 4-colour snap event), setSnapExecution on/off (off = only report), setSnapBehaviorFeedback (beep + top-LED flash),
  whenColorChanged / getSensorColor / classifiedColor (0 black … 7 white). Train hats are EDGE-triggered predicates checked every tick
  (like Scratch extension hats). Plus Scratch-style Events (when Run, key, when I receive, broadcast [and wait]), Control, Sensing (key,
  timer), Operators, Variables. **A train with no blocks of its own drives by itself at Run (autopilot); one with blocks waits for them.**
  `CM` = 25 cm per straight piece (an estimate — intelino publish no track sizes). Reverse = drives tail first (`tr.back`); the
  engine never turns round. Only the LAST train can be removed (its blocks go too).
- **App (`train/train-app.js` + `.css`, `.tl`):** slim black track (`TW` 0.24) with two white dashed lines, jigsaw joints, square snaps
  (`SNAP` 0.105), split markers, light mat; white engine with a coloured top (train colour; sky blue first), windows, 4 red LED bars + colour
  light on the roof, yellow button, red stripes. The view auto-fits the whole track (`view()`). Tools: pieces (tap a blue + at an open end to
  click on; tap a piece to turn it = re-join by its next end, or rotate 45° if loose; tap the empty mat to start a new section), 7 snap
  colours (tap the slot), train, rubber, Undo/Redo/Clear. Test hooks `_sim/_runner/_ws/_proj/_tapWorld(x,y)/_openEnds()`, `setTool`, `selectTrain`.
- **Host glue (mirrors AI Lab):** `trainBase/loadTrainLab/trainCurrent/startNewTrain/enterTrainUI/exitTrainUI`, `body.train-mode`, `#train-ui`,
  payload `train`, `#pt-modal` tile `data-pt="train"` (KS1 hidden), home tile `data-start="train"` (`home/train.jpg`), icon `#i-train`,
  `TRAIN_HELP` (incl. a Snap commands tab), Teacher Guide "Train Lab" section, thumbnail badge, `LS_TYPE.train`. No live collaboration.
  Test: `tests/train.test.mjs` (rules in Node + the app). Ideas not done: real trains over Web Bluetooth.
- **Wagons (6 Oct 2026):** a convoy trail — the engine records the segments it drives; a pulled wagon walks the trail `WGAP` behind;
  on reverse the trail is flipped and the wagon leads (it chooses at splits). Magnet at the engine's BACK: backing within `COUPLE` of a
  free wagon couples it ('wagon','picked up'); front-first = bump. white yellow = drop, …red = stop 2 s + drop, …blue = drop + reverse;
  the decoupleWagon block drops it too. Project: `trains[i].wagon` (starts with one) + `wagons:[{p,k,rev}]` (free). `DECEL`=8 so
  stops are short. App: Wagon tool (tap: place → turn → other track → remove), "Pulls a wagon" checkbox.
- **Places + challenges (6 Oct 2026):** `dests:[{t,p,side}]` (`DESTS` 14 types, signs drawn by `drawDest` beside the piece's middle,
  `destSpot`), Places tool + type select; `challenge:{id,title,text,steps:[{d,a}]}` (`ACTIONS` start/pass/stop/reverse/pickup/drop/end).
  `createChecker(sim, challenge)` ticks steps off for Train 1 (checklist `#tlCheck` on the board; the view leaves room for it).
  `train/train-challenges.js` = 4 ready-made (`CHALLENGES`, `challengeProject(id, withAnswer)`); tests prove each answer completes and the
  bare track doesn't. Panel `#tlModal` (Challenges button): ready-made list, editor (title/text/jobs), hint, Show the answer, Print the
  challenge card (`cardHTML(withAnswer)` → host `print` = `doPrint`): track picture (offscreen canvas), numbered jobs with icons, parts list,
  snaps only on the answer card. Erasing a piece/sign remaps `dests`/`wagons`/step indices.
- **Zoom / pan + place order (6 Oct 2026, CJ_VERSION 2026.10.08.2):** `cam` = null (auto-fit, `#tlFit` lit) or `{T, x, y}` (scale + the
  world point at the centre); `zoomAt(f, sx, sy)` keeps the point under the pointer, `panBy`, `fitView`; + / − / Fit buttons `.tl-zoom`,
  wheel (ctrl = trackpad pinch), two-finger pinch, keys + − 0 and arrows (when stopped) on the canvas. Pointer: a TAP (moved ≤ 7 px) runs
  `tapAt` on pointerup; a drag pans. **Order tool** (`'order'`, in the Places group): tap signs in order → each appends a challenge step
  (made as "My route" if none; first = start on a start sign else stop; later start sign = end); tapping the last again pops it; "Clear the
  order". Gold badges (`orderLabels` → `drawDestBadge`) on the board and the card; jobs move ▲▼ in the panel.
- **Lesson "Smart trains: sense, react, decide"** (`smart-trains`, KS2 Years 4–6, 60 min; CJ_VERSION 2026.10.08.3): events (when train
  sees red), sensing (the colour sensor = input), a `laps` variable and selection (if laps < 3 → on next split go straight, else right
  → the depot on the passing loop). Starter (make-starters `trainLesson()`): starter track, station sign on piece 10, depot on 19, one
  script "when Run is clicked → drive forward at 45". Red is seen exactly once a lap (the station, just BEFORE the split at piece 0/1),
  so deciding in the red event is in time. tests/lessons.test.mjs follows it to the depot after lap 3. The app now shows the program's
  variables top-right of the board (`#tlVars`, `renderVars`, from `runner._vars()`; cleared on Reset). Lesson card sits bottom-left in train-mode.

## Live collaboration for the Build, Critter, AI and Train Labs (7 Oct 2026, LIVE on main since 7 Oct 2026; cloud worker v18 live) — Charlie: "add it to all of them"
- Share → Collaborate is now offered for every project type. Host glue in build-and-play.html: `LIVE_LABS` (projectType → app), `labLive*`.
  Each lab app has `liveParts()` (its shared parts as plain data), `liveSet(part, v)` and `liveBusy()`: Critter `all` (whole Critter);
  AI `data` {kind, labels} + `blocks`; Train `layout` {pieces, trains, wagons, dests, challenge} + `blocks`; Build Lab `code` {blocks},
  `maker` {maker}, `time` {time}. A changed part goes as op `lp {lab, part, v, t, cid}` (Lamport-ish `labTick`); the newest stamp wins on
  every screen and in the room's copy (worker keeps `doc[lab]` + `doc._lp` stamps, so late joiners get it in `init`). Before taking a
  partner's part the host sends its own unsent change (`labLiveCheck`) so stamps decide fairly. A partner's copy waits (retry 400 ms)
  while a pointer is down, a text box in the lab is focused, or the app says busy (dragging blocks, holding a part, testing, running).
- **Build Lab world:** `craft-app.js` sends `cr_sets` batches (≤2000, every 120 ms) and `cr_world` (any load/reset by hand: Undo, New world,
  Restart) — the cloud numbers them (`crSeq`), sends them to EVERYONE incl. the sender, and logs them (`crLog` after `crWseq`); every
  screen re-applies in server order → identical worlds. `cr_need` → `cr_snap` refreshes the room's world when the log grows (>400 / 40k
  sets). Joiners: `labLiveJoin(doc)` waits for the lab (`ready`, `_ws()`), then `craftApp.liveInit(doc)` replays the log; ops that came
  earlier are queued (`labCrQueue`). `cr_pos` (every 400 ms) shows partners as figures in the world (`view.setMates`). Ignored while in
  a competition team room (that has its own sync).
- The presence bar sits in the header for the labs (bottom-left ≤900 px). The Critter Lab used to leave any live room when its screen
  opened (`enterCritterUI`) — removed. Full `snapshot` messages are ignored for these labs (only the room's first copy uses one).
- **Fixed 25 Nov 2026 (was live since 7 Oct):** `world.load()`/`reset()` didn't pass `w.remote` to change listeners, so a partner's
  whole world (`cr_world`: New world, Undo, Restart) was sent back out by every screen that received it — an endless bounce in
  which an old copy could wipe newer building (found as the flaky "Cara joins late" check). Listeners now get `w.remote`;
  labs-collab checks that Ben sends nothing back after Ana's New world.
- Tests: tests/labs-collab.test.mjs (stand-in room = worker v18; all four labs, both directions, same-moment change, late joiner);
  end to end against `wrangler dev` with 3 browsers (script in the session scratchpad); codejump-cloud tests cover v18 ops.

## Build Lab project type — `projectType==='craft'` — LIVE on main since 7 Oct 2026 (CJ_VERSION 2026.10.11, with World Maker, competitions, 74 blocks; built on branch `claude/vibrant-cori-tho25y`)
Charlie: "Minecraft Education has a brilliant way of doing coding… could we replicate something like that?" → a new lab (chosen over a
Stage/3D add-on) with: robot helper, walk around + chat, builder commands, Blocks ↔ Python. **Never use the Minecraft name, look, textures,
characters (Steve, creepers) or "Agent" branding** — our own art and words ("Build Lab", "robot helper"), same rule as intelino/Ohbot/Flock/BBC.
- **World (`craft/craft-world.js`, no DOM):** 64×40×64 Uint8Array (`W,H,D`, grass at `GROUND`=12), 25 block types in `BLOCKS`
  (`[id, PYNAME, label, colour, solid, clear]`: AIR GRASS DIRT STONE COBBLE PLANKS LOG LEAVES SAND WATER GLASS BRICKS RED ORANGE YELLOW
  LIME BLUE PURPLE PINK WHITE BLACK GOLD GEM SNOW LAMP). Facing 0 north (−z) … 3 west; `rel(origin, facing, right, up, ahead)`.
  `fill(id,a,b,mode SOLID|HOLLOW|OUTLINE)` / `line` / `ball` (throw a friendly error over `MAX_BUILD`=40000), y=0 can't be dug,
  `save()` = run-length base64 (~4 KB for the starter world), `load()` validates. Starter: pond + sand, five trees.
- **Language (`craft/craft-lang.js`):** ONE table `API` (`[type, cat, pyName, text with %ARG and | = new row, args, returns]`) drives the
  Blockly defs (`defineBlocks`, JSON, `input_end_row` for "|"), the toolbox, the Python names and the Commands pop-up. Blocks: `cr_on_run`,
  `cr_on_chat` (WORD + variable n), helper move/turn/place/dig/trail/detect?/inspect/come_here/say, builder place/fill/line/ball, player
  say/teleport, world block_at/time, wait, forever, + Blockly loops/logic/maths/text/variables. **Program = Blockly JSON state;**
  `toPython(state)` and `fromPython(src)` → `{state}` | `{error:{line,msg}}` (friendly messages: missing “:”, = vs ==, stray indent, unknown
  command/constant, wrong number of arguments). Python form: top level = when Run; `@on_chat("w")\ndef w(n):`; `for _ in range(n)` = repeat;
  `for i in range(a, b)`; `while`/`while not`; `random(a,b)`. Round trip is stable (tested). `STARTER_PY` = house (hollow PLANKS ahead 5–11,
  door, 2 glass windows) + "tower" chat command; `starterProgram()` = its blocks.
- **Runner (`craft/craft-runner.js`, no DOM):** generator fibers on the JSON (yield 0 = next frame, n = wait n s); helper `{x,y,z,f,from,t,trail}`
  moves 0.18 s a step and stops when blocked; `createRunner(world, io{player,teleport,say,time,error,placed})` → `load/start/chat(word,args)/
  has/words/tick/stop/running`. Builder positions are relative to the PLAYER's block + facing at the moment the command runs.
- **Player (`craft-player.js`):** 0.6×1.75 box, axis-by-axis collisions, steps up one block, jump, fly (F; Space up/Shift down); `raycast`
  (Amanatides & Woo, through water). **View (`craft-view.js`) — "toy block" look, NOT pixel art** (Charlie, 7 Oct: the first pixel-art
  version "looks really outdated"): 64 px tiles painted with the 2D canvas (gradients, soft bevels, rounded bricks/stones, planks with grain;
  `paintTile`), atlas with 8 px gutters + mipmaps/anisotropy; Lambert materials lit by a hemisphere light + a sun with PCF soft shadows (shadow
  box follows the camera; `sc.updateProjectionMatrix()` is needed after setting its bounds), corner AO in vertex colours, Neutral tone mapping,
  gradient sky dome + stars + glowing sun/moon disc, puffy sphere clouds drifting, a meadow plane round the world edge (no floating island), white
  highlight box, block "puffs" (InstancedMesh particles; `world.onChange` now passes `(x,y,z,id,old)`). **GOTCHA:** `scene.environment` lights
  Lambert materials too in r186 (sunset/night stopped darkening the blocks) — the PMREM env map is set only on the helper/avatar Standard
  materials. Helper = glossy MeshPhysical rounded body, dark glass visor with glowing capsule eyes (blink) + smile, teal side pods with neon
  rings, back panel, antenna with blinking tip, hover ring; leans into each move. App overlays = dark glass (`--glass`, backdrop blur):
  crosshair `.cr-cross` (hidden in Helper cam), key-hint pill `#crTip` with `<kbd>`, our own SVG pickaxe slot and chevron touch pads.
- **App (`craft/craft-app.js` + `.css`, scoped `.cr`, ids `cr*`):** left = Blocks/Python tabs, Run/Stop/Undo/New world, Blockly (zelos, dark) or
  the Python editor (highlight overlay, line numbers, auto-indent, live error line after 700 ms; can't go back to Blocks until it parses);
  right = the world: first-person (drag to look, WASD/arrows, click = place hotbar block, right-click / long-press / slot 0 = break, 1–9 slots,
  More = block picker), camera Me/Helper, Fly, chat box (T/Enter/"/" focus it; unknown word → lists the words it knows), touch pads on touch
  devices. Undo = world snapshots (20). Project `{v:1, mode, blocks, py, world, player, helper, time, hot}`. Test hooks `_world/_player/_runner/
  _ws/_view/_act/_pick/_slot`.
- **Host glue (mirrors Train Lab):** `craftBase/loadCraftLab/craftData/craftApp/craftCurrent/startNewCraft/enterCraftUI/exitCraftUI`,
  `body.craft-mode`, `#craft-ui`, payload `craft`, `#pt-modal` tile `data-pt="craft"` (KS1 hidden), home tile `data-start="craft"`
  (`home/craft.jpg`, a real screenshot), icon `#i-craft`, `CRAFT_HELP`, Teacher Guide "Build Lab" section, thumbnail badge, `LS_TYPE.craft`,
  `LS_LAB_ORDER`. Live collaboration: see the section above. Test: `tests/craft.test.mjs` (world, translator + errors, runner, walking in Node; the app end to end).
- **World Maker (7 Oct 2026; Charlie: "teachers create resources… NPCs that give instructions and pop-ups… just like Minecraft Education"):**
  `craft/craft-maker.js` (no DOM; the data shape is documented at its top) + `craft/craft-maker-ui.js` (`createMakerUI(app)`). Project gains
  `maker` (title, intro, `lock` = 8-hex hash of the unlock word, start, helper, `startWorld`, `npcs` ≤20 {name,colour,x,y,z,f,lines,task,done},
  `zones` ≤30 (≤32768 blocks) {name,a,b,msg,show,colour}, `tasks` ≤30 of `TASK_TYPES` visit/helper/talk/count/fill/clear/tower/chat/uses,
  `rules` {build,break,fly,python,blocks,code 'all'|'helper'|'builder'|'none',protect:[zone ids]}, `challenge` {on,time,par}) and `progress`
  {done, best{time,blocks,stars}}. `cleanMaker`/`cleanProgress` sanitise everything. `createChecker(maker).check(ctx)` ticks tasks;
  `makeMaze(world, zone, {seed})`; `EXAMPLES`/`exampleProject(id)` = first-steps, bridge, maze (challenge 600 s, par 14), garden, arena.
  UI: top-right `#crWorldsBtn` (gallery) + `#crMakeBtn` → `#crMkBar` tools Character/Area/Tasks/Settings/Set start/Test/Done; play side =
  `#crLesson` checklist (+ challenge timer, Start/Restart), `#crNear` "press E", `#crTalk` dialogue, `#crPop` welcome/finish. NPCs are
  figures in the view (`setMarkers`, name tags, a "!" while they want to talk, `pickNpc`). Rules: allowed hotbar blocks (`savedHot`),
  `mk.canEdit` in `act()`, protected areas via `world.guard`, `runner.setAllow(fn)` (fn.why = the message) + `L.toolbox(code)`.
- **Competitions (7 Oct 2026; cloud worker v17+, live):**
  `craft/craft-comp.js` (`createComp(app)`, button `#crCompBtn` "Compete", banner `#crComp`). Organiser (teacher) sets up: title, brief,
  build|code, map (arena/flat/maze/current), maxTeams/teamSize ≤6, perSchool, minutes, criteria+points, judging {judges,vote,auto}+weights
  → 6-char code. Teachers with the code enter a team + pick pupils from their OWN classes (pupils get an inbox notice kind 'comp' →
  `inboxNext` → `withCraftLab(app=>app.openComp(code))`). Team room = WebSocket `/comproom/<code>/<team>` (Room DO comp mode): ops are
  numbered by the server and echoed to everyone; clients apply locally at once and re-apply echoes with `world.remote=true` (skips guards).
  `world.guards.comp` refuses building outside the building phase/time. Coding contests sync the code (newest wins); each pupil's Run is
  local. Phases lobby → building (timer) → judging (scorecards, votes, `checkTeam` auto scores: tasks met; code = run headless, par
  stars) → results. Cross-school views show usernames only, never real names. Tested end to end against `wrangler dev` (3 browser
  windows; script kept in the session scratchpad, not the repo) + Node/app checks in tests/craft.test.mjs.
- **Gotcha (fixed):** Blockly fires events after a timeout, so a fresh Build Lab marked itself unsaved (the starter load + `cleanUp`
  moves). Loads now run in an event group `crload…` and cleanup moves are ignored by the change listener.
- **More blocks (7 Oct 2026; Charlie: "add more blocks… look at Minecraft's blocks"):** 74 blocks now (ids 25–73 appended — NEVER renumber,
  saves store ids). Rows gained a 7th field = group (`GROUPS`: nature, wood, stone, ores, colours, glass, light, special); `BLOCK_ORDER`
  (picker / dropdown / maker grids / Python Commands order), `GROUP_OF`, `isLiquid` (water, lava). Inspired by that game's categories but
  our own names and painted art (no game-specific blocks/names). Textures: `PAINT[name]` in craft-view.js (helpers planks/logTile/leafTile/
  brickGrid/flecks/glassTile/metal); the original 25 still use `paintOld`. Render kinds via `KIND` table (cut-out leaves ×3, see-through
  water/glass/ice/tinted glass, glowing lamp/lava/lantern/glow). Physics (craft-player.js): ICE = you slide (velocity eases), BOUNCE = landing
  throws you up (≥15). Picker shows group headings (`.cr-pickg`). Tests in craft.test.mjs (ids kept, groups, save/load, Python names, bounce, ice).
- **Ideas not done:** a lesson (Years 3–4 + 5–6), mobs/creatures, saving more than one world, a bigger world.

## AI Lab project type — `projectType==='ai'` — LIVE on main since 5 Oct 2026 (CJ_VERSION 2026.10.06; built on branch `claude/vibrant-cori-tho25y`)
Machine learning for KS2/KS3: pupils teach a computer to recognise their own DRAWINGS (no camera / no microphone — a deliberate
safeguarding choice; nothing leaves the device except inside their saved/shared project), train it, test it, then code with it.
- **Brain (`ai/ai-model.js`, no DOM, Node-testable):** a drawing = list of strokes, each a flat `[x,y,…]` in a 256 box (ints). `rasterize`
  fits the drawing's bounding box into a 20×20 grid (`G`), thick anti-aliased lines + light blur. Neural network 400 → 32 ReLU → K softmax,
  Adam, seeded RNG (`rng`, mulberry32) so **the same examples always give the same brain** — projects save only the examples (+ `trained`
  flag) and the app retrains on open. Practice copies: each example + 5 turned/stretched/wobbled copies, 14 rounds. `trainer(labels)` is a
  generator (yields `{phase,done,acc}` per round so the UI shows a progress bar + chart): if every label has ≥4 drawings it first trains a
  "check" brain on 3 in 4 and tests it on the held-out 1 in 4 (`brain.check={total,right,wrong:[{li,ei,guess}]}`), then the final brain on
  all. `guess(brain,d)` → `{label,index,conf,probs}` (0–100); `similar(brain,d,n)` = nearest examples by hidden-layer cosine ("looks most
  like"). `dataKey(labels)` = fingerprint to know when the brain is stale (names excluded: renaming needs no retrain). Limits: 2–6 labels,
  ≥3 (`MIN_EXAMPLES`) to train, ≤30 each. `cleanLabels`/`cleanDrawing` sanitise saved data; `simplifyStroke` (RDP — **handles strokes that end
  where they began**, which once collapsed closed shapes to 2 points). `sampleLabels('shapes'|'faces')` = code-drawn ready-made sets.
  Measured: ~0.4 s to train Shapes ×10; 100% on unseen shapes, ~94% happy/sad.
- **Blocks (`ai/ai-blocks.js`, `ai_*`):** Events (when Run, when the AI makes a guess, when the AI thinks it's [label], messages) · AI (AI's
  guess, how sure (%), AI thinks it's [label]?, how sure it's [label], a random label, wait for a drawing, clear the drawing) · Screen (show,
  show for secs, say out loud (waits), pad colour) · Sound (world-sound.js SOUNDS) · Score · Control · Operators · Variables. Label
  dropdowns are DYNAMIC (`setLabelNames`/`labelOptions`); the app adds every name the saved blocks use so Blockly never resets one.
  **GOTCHA:** `FieldDropdown.setValue` validates against CACHED options — call `getOptions(false)` first (done when a rename updates blocks).
  `starterProgram()` = "Guess my drawing".
- **Runner (`ai/ai-runner.js`):** generator fibers like Robot Lab; io = say/speak/sound/colour/score/clear/guess/labels; `guessed()` fires
  guess + matching "thinks" hats and wakes "wait for a drawing".
- **App (`ai/ai-app.js` + `ai-app.css`, scoped `.ailab`, ids `al*`):** tabs 1 Teach (label cards with thumbnails, rename, delete, + New
  label, Ready-made examples, drawing pad + Add) · 2 Train & test (Train, progress, chart "check"/"final", fair-check result + the drawings it
  got wrong; test pad with a bar per label + "looks most like") · 3 Code it (Blockly + Run/Stop, bubble, pad (colour, score), Clear/Done; a
  drawing also counts as finished 1.3 s after the last stroke). Project `{labels:[{name,color,ex}], blocks, trained}`. A trained project
  reopens on Code it and silently retrains. Test hooks: `_brain/_labels/_ws/_runner/_training/_pads/_testGuess/_playGuess`.
- **Host glue (mirrors Robot Lab):** `aiBase/loadAiLab/aiCurrent/startNewAI/enterAIUI/exitAIUI`, `body.ai-mode`, `#ai-ui`, payload `ai`,
  `#pt-modal` tile `data-pt="ai"` (KS1 hidden; the chooser is now a 4-column grid), home tile `data-start="ai"` (`home/ai.jpg`; the tiles
  grid is 4 per row ≥1180px), icon `#i-ai`, `AI_HELP`, Teacher Guide "AI Lab" section, thumbnail badge, `LS_TYPE.ai`. **No live
  collaboration** (Share hides Collaborate). Test: `tests/ai.test.mjs` (brain in Node + the app end to end).
- **Words AI (`kind:'text'`, added 6 Oct 2026):** the project has `kind` 'draw'|'text' (Teach → "Teach it with Drawings / Words";
  switching clears the examples after a confirm). Text examples are strings (≤120 chars, `cleanText`); `textVector` hashes each word,
  each word pair and each 3-letter piece into 512 buckets (L2-normalised); practice copies leave out a word. Same network/trainer
  (`trainer(labels,{kind})`, `canTrain(labels,kind)`, `dataKey(labels,kind)`, `brain.kind`). Ready-made text sets: `weather`
  (sunny/rainy/snowy, ~7/9 on the check) and `kind` (kind/unkind messages — deliberately overlapping, ~4/6, used to TEACH BIAS: "I love
  your drawing" comes out unkind). App: `makeInput` = pad + textarea per step (`.ailab.k-text` shows the textarea); Enter adds / sends;
  the test box guesses as you type and lists words it has never seen. Blocks reworded neutrally: "wait for the next guess", "clear the pad".
- **Look inside (added 6 Oct 2026):** Teach shows "What the computer sees" (the 20×20 `rasterize` grid, `gridPic`) under the pad; Train
  shows `averages(labels)` per label (draw) or `keyWords(brain, labels)` (text) and a mix-ups table from `brain.check.matrix[real][guess]`.
- **Lesson "Teach the computer"** (lessons.js, KS2 Y5–6, 60 min, slides incl. the bias demo; starter = circle + triangle, 3 neat drawings
  each, no square, built by make-starters `aiShapes()`); on the home lesson strip (`HOME_LESSONS`). In ai-mode the Lesson card sits
  bottom-left; "New label" + Ready-made moved ABOVE the label list so the card never hides them.
- **Bug found + fixed (also in the LIVE Robot Lab):** `pause()` stopped the app's rAF loop and `setProject()` never restarted it, so after
  leaving a project and reopening one (applyPayload → enter*UI → setProject) Run did nothing. Both apps' `setProject` now restart the loop
  (robot also `view.start()`); tests in ai.test.mjs + robot.test.mjs ("Run still works after … reopening").
- **Ideas not done yet:** sounds as an input type (needs mic consent), a KS1 version, using the AI from Stage projects.

## Robot Lab project type — `projectType==='robot'` — LIVE on main since 5 Oct 2026 (CJ_VERSION 2026.10.05.4; cloud worker v16 live, deployed automatically by codejump-cloud's GitHub Actions)
**Replaces the old Stage "Ohbot" extension, which was REMOVED (5 Oct 2026, Charlie: it looked too much like Ohbot; robot coding
should be its own thing).** The Ohbot costume/blocks/`paintOhbot`/`OHBOT_*`/`ohbot/` folder are all gone; old Stage saves with an
`ohbot` costume fall back via `sanitizeCostume`. Never bring back Ohbot's name, look (open laser-cut plate frame, wire lips) or
their Unity simulator model. (Research notes, for reference only: Ohbot's Scratch = github ohbot/scratch-gui + scratch-vm, which
drive a separate Unity WebGL simulator via `unityInstance.SendMessage(...)`; that build/model is their IP.)
- **The robot (`robot/robot-model.js`, our own design):** a 3D robot BUST on a plinth — smooth rounded shell (body colour, clearcoat),
  dark glossy visor with glowing eyes (iris/pupil/glint) + shell-coloured eyelids + capsule eyebrows (trim colour), a glowing
  mouth on a dark panel that opens from a line to an oval, ear light rings, antenna light, chest light, shoulder pads + collar
  (trim colour), neck rings, a gold-rimmed plinth with a NAMEPLATE (CanvasTexture). `createRobotView(THREE, canvas, {controls,
  onPick, name})` → motors `setTarget/jump/at/arrived/target/setSpeed`, `setLight(part|'all', col)`/`lightsOff`, `setBody`/`setAccent`/
  `setName`, `setBrowTilt(-1..1)`, `blink`, `setTalk(0–10|null)`, `reset(instant)`, `state()`, `start/stop/renderOnce/resize/dispose`.
  8 MOTORS 0–10: HeadTurn, HeadNod (10 = up), HeadTilt, EyesSide, EyesUp, Eyelids (0 open), Brows, Mouth (0 closed); each moves
  towards its target at its own speed (1–10 → 3–30 steps/s). Tap (not drag) → raycast → `onPick(part)` ('head'|'body'|'chest'|
  'plinth'). Uses the Critter Lab's Three.js bundle (`critter/vendor/three…`, incl. OrbitControls).
- **Blocks (`robot/robot-blocks.js`, `rb_*`, Blockly JSON defs):** Events (when Run clicked, when [robot/head/body/chest light/plinth]
  tapped, when key pressed, when I receive / send message) · Moves (move … to [waits], start moving … to [doesn't wait], change by,
  move … in N seconds, set speed, look ahead/left/right/up/down, reset) · Face & lights (make a [happy/sad/surprised/angry/sleepy/
  thinking/normal] face = `FACES` presets, blink, set … light to colour, light off, set body/trim colour) · Speech (say, say until
  done, set voice = `VOICES` pitch/rate presets, speaking?) · Sensing (ask and wait + answer, motor position, key pressed?, mouse x/y
  0–10 over the view, timer) · Control (wait, repeat, forever, if/else, wait until, while/until, stop everything) · Operators
  (Blockly math/logic/text + `rb_random`) · Variables. `toolbox()`, `starterProgram(name)` (returns a full workspace STATE
  `{blocks:{languageVersion,blocks}}`).
- **Runner (`robot/robot-runner.js`, no DOM, Node-testable):** generator fibers like the Stage (one step per frame; every loop pass,
  wait and motor move yields). `createRunner(view, io)` → `start(ws)`, `tick(dt)`, `tap(part)`, `key(name)`, `stop()`, `running()`,
  `busy()`. Speech through `io.speak` (the app uses the browser's `speechSynthesis`, en-GB voice when there is one); the mouth
  follows the letters (`mouthFor`); talking lasts at least `me.min` even if the device has no voice (so the bubble/mouth still work).
- **App (`robot/robot-app.js` + `robot-app.css`, scoped `.rb`):** `mount(root,{project,onChange,toast})` → `{getProject,setProject,
  resume,pause,destroy,run,stop,reset,_view,_runner,_ws}`. Own Blockly workspace (zelos, dark theme, media from unpkg so the zoom/bin
  icons load), Run (resets the robot then starts) / Stop / Reset, speech bubble, an "ask" answer box, name + body + trim settings.
  Project = `{blocks, name, body, trim}`.
- **Host glue (build-and-play.html, mirrors 3D World):** `robotBase()`/`loadRobotLab()`, `robotData`/`robotApp`/`robotCurrent()`,
  `startNewRobot(ks)`, `enterRobotUI()`/`exitRobotUI()` (`body.robot-mode`, mounts into `#robot-ui`; every other enter*UI, showHome,
  switchMode, applyPayload exit it), payload field `robot`, `loop()` returns early, `#pt-modal` tile `data-pt="robot"` (icon `#i-robot`,
  hidden for KS1), home tile `data-start="robot"` (`home/robot.jpg`, a rendered close-up; the tiles grid is `.hm-tiles6` = 3 per row),
  live Collaborate hidden, save thumbnail badge "Robot", `ROBOT_HELP` via `helpTabs()`, Teacher Guide section "Robot Lab".
- **Live collaboration (5 Oct 2026; cloud worker v16 on the codejump-cloud branch — app works without it, see below):** same model as 3D
  World. robot-app.js mount option `collab:{active(),send(op)}` + `app.applyRemote(op)`. Ops: `rb_ev` (Blockly event JSON, batched
  100 ms, replayed in event group `rbremote…` with undo recording off), `rb_doc` (1.5 s after the last edit: blocks + name/body/trim,
  newest-copy-wins by `t` then `cid`), `rb_set` (name/colours at once, 150 ms). **The name/colours carry their OWN stamp `st`/`scid`**
  (set on a local change; `takeSettings` only accepts a newer stamp) — without it a block copy made before a rename undid the rename
  (found by the test). Opening a project = event group `rbload…` (not sent/not dirty). Host: `collabApplyOp` routes `rb_*`, a robot
  `snapshot` goes through `robotApp.applyRemote` (no reload), on `join` robot members `collabSnapshotSoon()` (so newcomers are current
  even before worker v16 is deployed), whole-editor pointers in `robot-mode`, Collaborate shown in Share. `enterRobotUI` no longer
  leaves the live room. Worker v16 `applyOp`: `rb_doc`/`rb_set` keep `doc.robot` (blocks; name/colours only when the stamp is newer;
  colours must be #rrggbb), `rb_ev` relayed. Test: `tests/robot-collab.test.mjs` (3 people via Playwright `routeWebSocket` stand-in
  room — routes only catch sockets on pages loaded AFTER the route, so the page is reloaded).
- **Tests:** `tests/robot.test.mjs` (chooser KS1/KS2, starter runs, every block family incl. ask/answer, message, tap, key, colours,
  save/reopen, and that the Stage has no Ohbot left).

## Real micro:bit over USB (WebUSB flashing) — IN PROGRESS / experimental
A 🔌 micro:bit toolbar button (`btn-mbsend`, stage-only, shown in KS2/KS3 when `MB_FLASH_ON`) opens `mbSendOpen()`:
- **Translator `mbToPython()`** — turns the SELECTED sprite's Blockly blocks into MicroPython (verified output is
  correct & valid). `mbStmt`/`mbExpr`/`mbSeq` map mb_*/st_control/operators/variables; `on_start`+`forever` →
  setup + `while True:`; button/shake/gesture/radio hats merged into the loop as `was_pressed()`/`was_gesture()`/
  `radio.receive()` checks; maps `MB_PY_ICON/ARROW/MELODY/GESTURE`. Unsupported blocks emit a `# comment`.
- **Panel** offers 🔌 Flash over USB, ⬇️ Download .hex (Safari/Mac/iPad: drag onto the MICROBIT drive — Safari has no
  WebUSB), ⬇️ Download .py, 📋 Copy. `mbBuildHex(py)` is shared by Flash + Download .hex (verified: builds a valid
  1.24 MB hex with main.py embedded). Download .hex works in EVERY browser (it's just a file the board self-flashes).
- **Flash `mbFlashUSB()`** — loads `@microbit/microbit-fs` (`/dist/bundles/microbit-fs.umd.min.js`, global
  `window.microbitFs`) + `dapjs` (`/dist/dap.umd.min.js`, global `window.DAPjs` with `.DAPLink`/`.WebUSB`) from
  jsdelivr, fetches `MB_FIRMWARE_URL`, builds an fs hex (`MicropythonFsHex(hex).write('main.py',py).getIntelHex()`),
  flashes via `new DAPjs.DAPLink(new DAPjs.WebUSB(dev))` over WebUSB. **VERIFIED in-browser up to the device write**:
  libs load, firmware fetches (1.24 MB), getIntelHex produces a valid hex (`:`…`:00000001FF`), and the in-app flow
  reaches `navigator.usb.requestDevice`. **NOT yet tested writing to a real board** (none here).
- **Firmware:** `MB_FIRMWARE_URL='microbit-micropython-v2.hex'` (MicroPython **v2.1.1**, downloaded to
  `/Users/charlie/codejump/microbit-micropython-v2.hex`, served same-origin → no CORS). **micro:bit V2 only** — V1
  boards would need the V1 hex / a universal hex. A copy is also at `/Users/charlie/microbit-micropython-v2.hex` for
  the local preview server only (not deployed). **The user must upload the .hex to GitHub Pages alongside index.html.**
- **TODO:** real-board test on a Chromebook/Chrome (confirm `target.flash(TextEncoder().encode(getIntelHex()))` byte
  format — may need binary instead of hex-text); add V1/universal-hex support; widen translator (pins/sensors-as-vars).

## Extensions — micro:bit emulator (clean-room) — DONE & verified
A `microbit` costume in `STAGE_COSTUMES` renders a **full-size, original vector** of a micro:bit FRONT
(`paintMicrobit(c,mb,color)` — black PCB ~190×158, cyan corner triangle, micro-USB, oval logo, live 5×5 red LED
matrix, metallic A/B buttons, gold edge pads 0/1/2/3V/GND). Board is always black (colour ignored). Clean-room:
our own art + interpreter; MakeCode's documented behaviour only. **IP note:** original drawing, NOT Microsoft's
product render — get the Micro:bit Educational Foundation's blessing before prominent public/branded use.
- **Flag:** `MICROBIT_ON=true` (near `OHBOT_ON`). `pickableCostumes()` shows it in the picker when on;
  `cycleCostumes()` (NEW — used by `blankSprite`/`cmAddCharacter`) never auto-assigns device costumes.
  Toolbox filter hides all `📟`-named categories when off.
- **State** `s._mb={leds:[25],bright,group,rxNum,rxStr,_A,_B,_logo}` (reset in `stageStart`). LEDs are 0–9;
  display brightness scales alpha in `paintMicrobit`. `mbState(s)` lazily inits.
- **Interactivity (MakeCode-sim style):** while playing, `drawStageSprite` overlays A+B / ⇄ Shake chips
  (`drawMbControls`) and the physical A/B buttons + oval logo are clickable hotspots (`mbControls()` local
  coords; `mbControlAt`, `mbPointerDown`/`mbPointerUp` wired into the gc mouse/touch handlers). Press flags feed
  `mbBtnDown(btn,s)` (keyboard KeyA/KeyB OR on-screen press). `costumeHalf(s)` widens the drag/select box for the
  big board. Shake chip fires `on shake` + `on gesture shake`; logo fires `on logo pressed`.
- **Blocks (4 categories — never duplicate Stage's loops/logic/vars/math/arrays/text):**
  - **📟 micro:bit (Basic+Led+Control):** `mb_on_start`, `mb_show_icon` (MB_ICONS), `mb_show_arrow` (MB_ARROWS),
    `mb_show_leds` (custom `window.FieldLeds` — clickable 5×5 grid, Blockly-10 `Blockly.Field` subclass defined
    lazily by `defineMbLedsField()`, value = 25-char 0/1 string), `mb_show_number`/`mb_show_string` (scroll via
    5×3 `MB_FONT`), `mb_clear`, `mb_plot`/`mb_unplot`/`mb_toggle`/`mb_plot_brightness`/`mb_plot_bar_graph`,
    `mb_set_brightness`/`mb_brightness`, `mb_point`, `mb_run_background` (starts a parallel fiber).
  - **📟 Input:** `mb_on_button`/`mb_on_shake`/`mb_on_gesture`/`mb_on_logo`, `mb_button`/`mb_logo_pressed`,
    sensors `mb_acceleration`/`mb_rotation`/`mb_light_level`/`mb_temperature`/`mb_compass_heading`/
    `mb_magnetic_force`/`mb_sound_level` (EMULATED constants — no hardware), `mb_running_time` (REAL, from
    `stMbStart`).
  - **📟 Music (reuses Web Audio `stTone`/`stAudioCtx`):** `mb_play_tone` (MB_NOTES × MB_DUR beats, blocking),
    `mb_ring_tone`, `mb_rest`, `mb_play_melody` (MB_MELODIES), `mb_set_tempo`/`mb_change_tempo`/`mb_tempo`
    (`stMbTempo`, `mbBeatMs()`).
  - **📟 Radio (emulated BETWEEN micro:bit sprites):** `mb_radio_set_group`, `mb_radio_send_number`/`_string`,
    `mb_on_radio_number`/`_string`, `mb_radio_number`/`_string` reporters. `stRadioSend`→`stRadioQ`→`stRadioPump()`
    (in `stageFrame`) delivers to every OTHER micro:bit sprite in the same group, sets rxNum/rxStr, fires hats.
- **Hats** collected in `stageStart` (gesture/logo/radio-num/radio-str alongside button/shake); all cleared in
  `stageStart`/`stageStop`.
- **Sensor panel (MakeCode-style, DONE — GLOBAL fixed panel, not per-sprite):** sensor values are GLOBAL ambient
  state `stMbSensors` (light/temp/compass/sound/accelX/accelY/accelZ), shared by all micro:bit sprites (like one
  room). `mbDetectControls(s,ws)` (in `stageStart`) scans every sprite's blocks via `MB_SENSOR_OF` and OR-merges
  into global `stMbUses`. `mbPanelRows()` returns only the used sliders (light/temp/compass/sound + tilt→
  accelX/accelY). `mbDrawPanel(ctx)` (called at the end of `drawStage` while playing) draws a fixed dark panel
  ("📟 micro:bit sensors") docked left-centre in CANVAS coords — big & easy to drag, always visible regardless of
  sprite position/size. `mbPanelHit`/`mbSetPanelFromPoint` + `_mbSlider` + window `mousemove`/touchmove drive it;
  `mbPointerDown` checks the panel FIRST (it's on top). Reporters read `stMbSensors` (accel strength=√(x²+y²+z²);
  rotation pitch/roll from accelY/accelX). The earlier per-sprite under-the-board sliders were replaced because
  they were tiny/cramped in the docked stage. **Magnet** has a slider too (`mb_magnetic_force`→`stMbSensors.magnetic`).
  The **panel is draggable** (`stMbPanelPos`/`_mbPanelDrag` — grab anywhere on it to reposition; reset to default
  each play). **Tilt gestures:** `mbTiltGestures()` (in `stageFrame`) edge-triggers `on gesture` tilt_left/right
  (accelX) + logo_up/down (accelY) when the Tilt sliders cross ±700 (`_mbTiltState` prevents refiring).
- **Gesture tap-buttons + mic (DONE):** `mbDetectControls` also collects `stMbGestureUsed` from `mb_on_gesture`
  blocks; `mbPanelLayout` packs a "tap to test" button per used gesture (`MB_GLABEL`), firing `mbFireGestureAll`.
  `mbPanelHit` returns `{kind:'slider'|'gesture'|'mic'}`. A 🎤 **mic** chip (shown when sound is used) toggles
  `mbToggleMic()` → `getUserMedia` (browser permission = the safeguarding consent gate) → AnalyserMode RMS →
  `stMbSensors.sound` each frame (`mbMicLevel` in `stageFrame`; `mbStopMic` at `stageStop`).
- **Music (full-ish range):** added `mb_set_volume` (0–255→`stSetVolume`), `mb_play_sound` (v2 sound expressions
  `MB_SOUNDS`), `mb_start_melody` (once/forever — background fiber via `stMbMelodyGen`, tagged `_mel`),
  `mb_stop_all_sounds` (stops sounds + kills `_mel` fibers); `MB_MELODIES` expanded to ~12. Reuses Web Audio `stTone`.
  **Custom melody** `mb_melody` (MakeCode-style): `window.FieldMelody` (lazy `defineMbMelodyField()`) — inline 8×8
  preview + a real **pop-up editor** on click; value = 8 digits 0–8 (0=rest); `mbMelodyFromString(val,tempo)`→
  [[freq,sec]] via `MB_MEL_PITCH` (C-major octave); "until done" yields, "in background" spawns a `_mel` fiber.
  `stMbMelodyGen` skips rests (freq 0). **GOTCHA (fixed):** inline-SVG-cell `conditionalBind` clicks DON'T work in
  Blockly fields — both grid fields (`FieldMelody`, `FieldLeds`) now edit via `mbOpenGridEditor()` which builds a
  clickable HTML grid in `Blockly.DropDownDiv` (set `EDITABLE=true` + `showEditor_`); the melody editor also has a
  ▶ Play button (schedules `stTone` for the current pattern).
- **Toolbox reorg (DONE):** the four flat `📟` categories are now ONE `📟 micro:bit` parent with nested
  sub-categories — ⬜ Basic / 🎮 Input / 🎵 Music / 💡 LED / 📻 Radio / 🔁 Control (Blockly renders them as an
  expandable tree). The `MICROBIT_ON` toolbox filter still keys off `indexOf('📟')` on the single parent.
- **Radio gotcha (FIXED):** `stRadioPump` used to gate delivery on `curCostume(s).builtin==='microbit'`, so a
  receiver not currently wearing the micro:bit costume silently got nothing. Now it delivers to ANY other sprite
  in the same group (sets rxNum/rxStr + fires hats) — costume-independent. Groups must match on both ends.
- **Radio received value as a parameter (DONE):** `mb_on_radio_number`/`mb_on_radio_string` now carry a
  `FieldVariable` (default `receivedNumber`/`receivedString`, like MakeCode). Hat collection stores `vn:stVarName(b,'VAR')`;
  `stRadioPump` sets `stVars[vn]=value` before firing the hat, so the kid can drag the variable into the handler.
  (The `mb_radio_number`/`mb_radio_string` reporters still exist as an alternative.)
- **Deliberately NOT done:** Pins / Serial (need real hardware), the LED-sprite Game category, and Images-as-
  variables (advanced) — deferred. `magnetic_force` is a fixed 0 (no slider).
- **Verified:** all 4 categories + 34 new blocks register; arrows/show-leds/brightness/toggle/plot-brightness/
  bar-graph/tempo/tone(yields)/run-background/radio(42 between two sprites)/sensors all behave; custom FieldLeds
  renders 25 cells & validates; A/B/A+B/Shake/logo interactive; visual screenshots confirm the board + features.

## Key Stage 1 — ScratchJr-style Stage editor (NEW, in progress)
KS1 (`keyStage==='ks1'`) now gets a custom **ScratchJr-style** editor for **Stage** projects (KS2/KS3 keep Blockly/Python).
- **Gating:** micro:bit hidden in KS1 (`pickableCostumes()` + `stageToolbox()` filter both add `&&keyStage!=='ks1'`).
- **Data:** each sprite has `s.ks1` = array of scripts; each script = array of `{t,n?,text?}` with the FIRST block a
  trigger (flag/tap/bump). `blankSprite` seeds `ks1:[]`; `sanitizeStage` keeps it via `sanitizeKs1()` (validates
  block types against `KS1_BLOCKS`, drops unknowns). Saved in payload as part of `stageState`.
- **Blocks:** `KS1_CATS` (Start/Move/Looks/Sound/Control/End — colour-coded, each with an `icon`; tabs show icon
  + label) + `KS1_BLOCKS` table (icon/cat/num?/text?/hat?/container?). Triggers: flag/tap/bump. Motion: right/left/
  up/down/turnR/turnL/hop/home. Looks: say/grow/shrink/resetSize/hide/show. Sound: pop. Control: wait/repeat/stop.
  End: forever.
- **Loops are CONTAINER blocks (ScratchJr-style), NOT slice-based:** `repeat`(num) & `forever` have `container:true`
  and a `body:[]`. `ks1RunSeq` runs `repeat` body N times then continues; `forever` loops its body and returns.
  Rendered as a bracket (`.ks1-cont` head + `.ks1-cont-body` + ↺ cap) you tap to "open" (`ks1Target.rep`), then
  added blocks go inside it; adding a new container auto-opens it. `sanitizeKs1Block` recurses into `body` (depth≤3).
- **Interpreter (reuses the Stage fiber engine):** `ks1RunSeq`/`ks1RunOne` generators; `ks1Move`/`ks1Hop`/`ks1Turn`
  animate over frames. `forever` loops the blocks BEFORE it; `repeat N` repeats the blocks AFTER it N times; `stop`
  throws `{__stopThis}`. `ks1CollectHats(s)` (called from `stageStart` when ks1) starts flag scripts + registers
  `ks1TapHats`/`ks1BumpHats`; `stageFireClick` fires tap, `stageFrame`→`ks1BumpCheck` fires bump (edge-triggered).
  KS1 sprites visibly rotate (`drawStageSprite` rotates by `dir-90` when ks1).
- **UI:** `enterStageUI()` branches to **`enterKS1UI()`** for ks1 (builds `#ks1-ui`: character list + stage on top;
  bottom `.ks1-prog` is a ROW = labelled category tabs (`.ks1-cats`) on the far left spanning full height, then
  `.ks1-progmain` column = palette on top + horizontal script strip below — this layout keeps the script visible).
  `ks1RenderCats/Palette/Sprites/Scripts`, `ks1BlockEl` (renders normal OR container blocks recursively),
  `ks1AddBlock` (respects `ks1Target={si,rep}`: trigger→new script, normal→active script/open-loop, container→
  auto-opens), `ks1BindAdd` (tap to add; pointer drag-with-ghost drops onto a `.ks1-strip`/`.ks1-cont-body` via
  `data-si`/`data-rep`). Blocks have − / + steppers, a say text input, and an always-visible ✕ delete. `exitStageUI`
  hides `#ks1-ui` + removes `body.ks1-mode`; `stageSelectSprite` re-renders KS1 panels instead of Blockly.
- **Verified:** build via taps → correct `s.ks1`; GO runs (cat moved/grew/said, tap & bump fire); sanitize round-trips.
- **Drag-to-reorder + read-aloud + painter (DONE):** `ks1BindReorder(el,srcArr,idx,si,onTap)` drags a script block
  (ghost) to reorder within a strip / into a loop body / out-to-delete (target via `data-si`/`data-rep` + `ks1InsertIndex`);
  a non-drag tap calls `onTap` (opens a container / speaks). `ks1Speak(text)` (gated by `ks1ReadAloud`, default on,
  toggled by the 🔊 `.ks1-readtog` button) speaks a block's `say` on add/tap. **Sprite customisation/painter:** each
  KS1 character card has a 🎨 `.ks1-sdress` button (+ double-click) → reuses the existing `openCostumePicker()`
  (character library minus device costumes, colours, rename, 🎨 Paint new → `openPaintEditor`, Add character).
  `renderSpritePanel()` calls `ks1RenderSprites()` when in ks1-mode so thumbnails refresh after costume edits.
- **Messages + speed + Ideas (DONE):** `on_msg`(hat)/`send_msg` carry a colour field `c` (0–5, `KS1_MSG_COLORS`,
  cycled by `ks1ColorChip`); `ks1SendMsg(c)` fires all matching `on_msg` hats (collected in `ks1CollectHats`).
  `speed`(🐢🚶🐇 via `ks1SpeedChip`, `b.n` 1–3) sets per-sprite `s._ks1speed` (reset 2 in `stageStart`); `ks1Steps(s,base)`
  scales the animation frame count in `ks1Move/Hop/Turn`. `sanitizeKs1Block` keeps `c`. **✨ Ideas gallery**
  (`KS1_IDEAS` + `ks1OpenIdeas` modal `#ks1-ideas`, button in the sprites column) loads a ready-made script into the
  current sprite.
- **Pages/scenes (DONE):** `stageState.pages=[{sprites,backdropIdx}]` + `pageIdx`; top-level `stageState.sprites`
  MIRRORS the active page (same ref). `ks1RenderPages`/`ks1SwitchPage`/`ks1AddPage`/`ks1DeletePage` (page strip
  `#ks1-pages`, max 4, double-tap → `openBackdropManager`). `go_page` block (End) sets `stPendingPage`; `stageFrame`
  calls `ks1DoPageSwitch(n)` (drops fibers, swaps sprite set + backdrop, re-collects hats so the new page's flag
  scripts run). `sanitizeStage` handles `pages` (via extracted `sanitizeStageSprites`) — active sprites = `pages[pageIdx]`.
- **Record sound (DONE):** `recsound` block (Sound) + `ks1RecordDialog` (MediaRecorder → dataURL, mic permission =
  consent gate, 10s cap, 800KB cap) stores into `stageState.ks1sounds` (sanitised by `sanitizeKs1Sounds`); `b.n`
  references it; runtime plays via `new Audio(data)`.
- **Guided missions (DONE):** `KS1_MISSIONS` (steps with `ok(s)` predicates using `ks1HasTrig/HasBlock/HasInLoop`);
  `ks1OpenMissions` chooser, `ks1StartMission`/`ks1MissionTick` (500ms `setInterval`) advances steps; coach bubble
  `#ks1-coach`. 🎯 Missions button in the sprites column; `exitStageUI`→`ks1StopMission`.
- **KS1 live-collab (DONE, wired — needs 2-device verify):** `markDirty` now sends `collabSnapshotSoon()` for KS1
  Stage (small data) as well as platformer; `collabApplyDoc` re-renders the KS1 panels after a remote change.
  (Recorded-sound dataURLs bloat snapshots — fine for v1; revisit if needed.)
- **go-to-page = ScratchJr-style (FIXED):** `go_page` has `page:true` (no stepper). `ks1RenderPalette` renders ONE
  "go to page N" block per existing page (badge = N); `ks1AddBlock(type,extra)`/`ks1BindAdd(el,type,extra)` carry
  the target `{n}`. Script block shows a `.ks1-pbadge` page number.
- **Accessibility (DONE, app-wide):** `a11yState`/`a11ySave`/`applyA11y` toggle body classes from `localStorage`
  `bap_a11y` — `a11y-dyslexia` (rounded font via `--font` + spacing), `a11y-bigtext` (`zoom:1.12`), `a11y-contrast`
  (outlines), `a11y-reduce` (no animation/transition); plus read-aloud (ties into `readAloud`/`ks1ReadAloud`).
  `a11yOpen()` modal `#a11y-modal`. Buttons: home `#h-a11y` (♿) + KS1 column `.ks1-a11ybtn`. `applyA11y()` runs at load.
  NOTE: read-aloud's `speak()` is still gated to `keyStage==='ks1'`; the other a11y options work in all key stages.
- **TODO / not yet done:** nothing major for KS1; possible polish — per-page backdrop thumbnails, palette→loop-body
  drop on first drag, more missions/ideas.

## Teacher Guide — Stage coverage (DONE)
`teacherGuideHTML()` now has a **🎭 Two project types: Platformer & Stage** section (KS1 ScratchJr editor, KS2/KS3
full Scratch-style blocks, the 📟 micro:bit emulator) and an **♿ Accessibility** section. Keep this in sync when
Stage/KS1 features change (same rule as the in-app Help/`HELP_TABS`).

## Context-aware Help + KS1/KS2 stage-switch fix (DONE)
- **Help is now context-aware:** `helpTabs()` returns `STAGE_HELP_KS1` (ScratchJr) / `STAGE_HELP` (KS2/KS3 Blockly)
  when `projectType==='stage'`, else the platformer `HELP_TABS`. `openHelp`/`buildHelpTabs`/`selHelpTab` use it.
  Stage cloud/teamwork tab reuses the platformer's content (`_cloudHelp`). The ❓ Help button (`btn-help`, visible in
  stage mode) calls `openHelp`.
- **BUG FIXED — KS2→KS1 stage left the Blockly panel visible:** `body.stage-mode #code-panel{display:flex!important}`
  also applied in KS1 (KS1 is stage-mode too). Added `body.ks1-mode #code-panel,#stage-right,#cwrap{display:none
  !important}` and `enterStageUI` (KS2 path) now clears `ks1-mode`, un-hides `#ks1-ui`/panels, and stops any KS1
  mission, so switching either direction is clean.

## Stage block tooltips / hover descriptions (DONE — all key stages)
- **KS2/KS3 (Blockly):** `ST_BLOCK_DESC` (type→plain-English) + `stApplyTooltips()` (called at the end of
  `defineStageBlocks`) wraps each block's `init` to `setTooltip(...)` once (`._stTip` guard; safe across re-defines).
  Covers ~114 st_*/mb_* blocks → standard Blockly hover tooltips.
- **KS1 (ScratchJr):** `KS1_DESC` (type→description); `attachTip()` (the platformer `#tip` system: hover + touch
  long-press) attached to palette blocks, script blocks (`ks1BlockEl`), category tabs, and go-to-page blocks.

## Policies (Privacy / Data Protection / Safeguarding) — DONE
Home-footer links (`#pol-privacy`/`#pol-data`/`#pol-safe`, in `.pcl-policies`) open `openPolicy(which)` → `#policy-modal`
showing content from the `POLICIES` map (contact = `POLICY_CONTACT`). Content is grounded in the app's real
behaviour (device localStorage, optional Cloudflare cloud accounts, the teacher-bulk `pwPlain` plaintext-password
note, share links, invite-by-display-name collab, mic permission / no camera, no analytics). **These are drafts — the
school/org is the data controller and should review/adapt them.** Keep in sync if data handling changes.

## Turtle (Logo) project type — `projectType==='turtle'` — NEW, DONE & verified
A third project type alongside platformer/stage: a **text Logo playground** (like TurtleAcademy's), chosen via the
🐢 button added to `#pt-modal` → `startNewTurtle(ks)`. Self-contained, gated entirely behind `projectType==='turtle'`;
platformer & stage untouched.
- **Seams (mirror Stage):** `#pt-modal` chooser → `startNewTurtle` → `enterTurtleUI`/`exitTurtleUI` (toggle
  `body.turtle-mode`); `switchMode` early-returns to `enterTurtleUI` for turtle (and `exitTurtleUI` when entering
  other types); `loop()` dispatches `if(projectType==='turtle'){turtleFrame();return;}` before stage/platformer;
  `buildPayload` adds `turtle:{code}`; `applyPayload` restores it + enters the playground (legacy/other payloads
  call `exitTurtleUI`). `showHome` + `enterStageUI` also call `exitTurtleUI`.
- **UI (`#turtle-ui`, inside `#cwrap`):** left = `#turtle-bar` (▶️ Run/⏹️ Stop/🧹 Clear/📖 Commands/✨ Examples +
  `#turtle-status`) over a `#turtle-code` textarea; right = `#turtle-canvas` (600×600) + a 🐢 speed slider. The
  `body.turtle-mode` CSS hides all platformer/stage chrome (incl. `#btn-help` — the turtle has its own 📖 Commands),
  reuses the header's Save/Cloud/Share/Help. Stacks vertically ≤820px. Bound once via `turtleBindOnce` (`_turtleBound`).
- **Interpreter (own, generator-based like the Stage fibers so long REPEATs animate, don't freeze):** `turtleTokenize`
  (regex; `;` comments stripped) → `turtleExtractProcs` (pulls `to NAME :params … end` into `turtleProcs`, returns the
  runnable main tokens) → `turtleRunSeq`/`turtleRunStmt` (generators; `yield` = one animation step). Expressions:
  `turtleExpr`(compare) → `turtleSum` → `turtleTerm` → `turtleFactor` (numbers, `:vars`, `( )`, unary `-`, reporters
  `random`/`repcount`/`xcor`/`ycor`/`heading`). Commands: fd/bk/rt/lt, pu/pd, ht/st, home, cs/clean, setpensize,
  setpencolor (`"name` | `[r g b]` | 0–15 palette via `turtleColorArg`+`TURTLE_PALETTE`/`TURTLE_NAMES`), setbg, setxy/
  setx/sety, seth, wait, repeat `[ ]`, if/ifelse, make, stop (throws `{turtleStop}`), and user procedures (recursion
  capped at depth 900, params dynamically scoped via save/restore). **Scratch-ish coords:** centre origin, +y up,
  heading 0=up/90=right; draw transform `cx=TW/2+x, cy=TH/2-y`.
- **Rendering:** a persistent offscreen `turtleDraw` canvas holds the lines (cleared by cs/clean); each frame
  `turtleRender` fills `turtleBg`, blits the drawing, draws the turtle triangle (rotated by heading). `turtleFrame`
  pumps `TURTLE_BUDGET[turtleSpeed]` generator steps/frame (speed 10 ≈ instant), with a 6M-step runaway cap. Errors →
  friendly `turtle-status` messages (`I don't understand "x"`, `I don't know the variable :x`, missing `end`/`]`).
- **Commands/Examples** via `#turtle-modal` (`turtleShowCommands` from `TURTLE_COMMANDS`, `turtleShowExamples` from
  `TURTLE_EXAMPLES` — tap loads + runs). **Launches BLANK** (`startNewTurtle` sets `turtleCode=''`; `enterTurtleUI` uses
  `turtleCode||''`). `TURTLE_DEFAULT` (a star) is kept only as the `applyPayload` fallback for missing code.
- **KS2+ only:** the 🐢 option in `#pt-modal` is hidden when `_pendingKs==='ks1'` (typed Logo is too hard for KS1; KS1
  keeps the ScratchJr Stage). Shown for KS2/KS3.
- **In-app Help:** `TURTLE_HELP` (Start/Commands/Variables+own-commands/Save&Share/Cloud, Cloud reuses `_cloudHelp`);
  `helpTabs()` returns it when `projectType==='turtle'`. The header ❓ Help button is visible in turtle mode (NOT hidden).
- **No live collaboration:** Turtle has no granular collab ops, so `openShareModal` hides the 🤝 Collaborate button when
  `projectType==='turtle'` (🔗 short-link Share + 💾 Save still work).
- **Sharing/saving fixed for ALL types:** `openShareModal` now only blocks on `validate()` for `projectType==='platformer'`
  (stage & turtle always shareable). **Device save/load was platformer-only (latent bug for Stage too):** `saveCurrentLevel`
  now stores `buildPayload()` (full, captures stage/turtle) and `loadSaveData` does `applyPayload(save)` directly — so
  device-save round-trips Stage AND Turtle now, not just platformer. Cloud/short-link share work automatically (they pack
  buildPayload). Save thumbnails (`drawMiniThumb` on `save.grid`) show blank for turtle/stage — cosmetic, fine for now.
- **Verified in-browser:** chooser shows 🐢; star/flower/spiral/nested-repeat/recursion(fractal tree)/procedures+vars/
  if-ifelse+random all draw `Done ✓`; friendly errors; device save→home→load round-trips; build→platformer→back via
  payload works. KS2+ only (hidden in KS1); launches blank; ❓ Help shows TURTLE_HELP; Collaborate hidden in Share.
- **TODO / not yet built:** a turtle thumbnail for saved-project tiles (currently blank); more examples/guided missions;
  possibly `pr`/print output.

## Critter Lab project type — `projectType==='critter'` — LIVE on main since 3 Oct 2026 (CJ_VERSION 2026.10.03; built on branch `claude/zook-project-type`)
A 3D creature lab inspired by the BBC's Bamzooki creature builder. **Named "Critter Lab" (the creatures are "Critters")
— Charlie, 2 Oct 2026**: it was first called "Zook", but Zook / Zook Kit / Bamzooki are BBC names, so never use them
anywhere pupils or teachers can see (UI, help, guides, What's New, file or code names). Pupils build a creature from superellipsoid **blobs** (Length/Height/Width/Squareness/Pointiness)
and ready-made **limbs** (walking leg, long leg, tail, neck & head), give joints **swings** (amplitude + movement-cycle
phase) or a limb an **IK motion path** (drag white IK points; CCD IK drives up to 3 joints), set the body's Motion tab
(cycle speed, turning sharpness/smoothness, muscle power), then Rapier physics runs it in **contests**: Sprint, Hurdles,
Block Push, High Jump, Lap, Head-to-head race, Super Sumo (vs itself or a starter) and Free roam (tap to move the red
target). Every Critter steers itself towards the red target (inside stride/swing shortens; joints with "bend towards the
target" aim at it). Moved here from the Coding Hubs site, where it began as a prototype.
- **Files (NOT in the single HTML file):** `critter/critter-core.js` (data model, IK, steering, contests; ES module, no DOM, runs
  in Node via `runHeadless(RAPIER, critter, contest, opponent)` — deterministic; the format of the Critter JSON is documented at
  its top), `critter/critter-app.js` (the UI; `mount(root,{critter,onChange,toast})` → `{getCritter,setCritter,pause,destroy}`),
  `critter/critter-app.css` (all scoped under `.zk`, dark CodeJump look), `critter/vendor/three-0.186.1-critter.min.js` (Three.js +
  OrbitControls + RoundedBoxGeometry, esbuild bundle) and `critter/vendor/rapier3d-compat-0.21.0.min.js` (Rapier 3D, wasm
  inlined, ~1.6 MB gzipped).
- **Lazy-loaded like 3D World:** `loadCritterEngine()` does `import(critterBase()+'critter-app.js')` only when a Critter project opens,
  so the rest of the app stays light/offline. `critterBase()` = `critter/` next to the page, or the live site's `/critter/` when
  running from a downloaded playable .html. Needs internet the first time.
- **Seams in build-and-play.html:** `#pt-modal` tile `data-pt="critter"` (icon `#i-critter`, hidden for KS1 like Turtle) →
  `startNewCritter(ks)`; `enterCritterUI()`/`exitCritterUI()` (`body.critter-mode`, mounts into `#critter-ui` inside `#cwrap`; CSS hides
  every platformer/stage/turtle/3D control incl. Cave/mute/hand); every other enter*UI, `showHome` and `switchMode` call
  `exitCritterUI`; `loop()` returns early for critter (the app has its own rAF loop, idle while hidden). Payload field
  **`critter`** (the Critter JSON; `critterCurrent()`), restored in `applyPayload` (`critterData` → `enterCritterUI` → `setCritter`). The
  app calls `onChange` → `markDirty()` (muted by `_critterQuiet` while loading). Device save, cloud, short-link share,
  hand-in and playable .html all work through the normal payload (the worker stores payloads verbatim — no worker
  change); **live collaborate is hidden for Critter** (`openShareModal` filter). Help: `CRITTER_HELP` via `helpTabs()`;
  Teacher Guide has a Critter section; home save thumbnails show an orange "Critter" badge.
- **Moving parts:** press on a placed part and drag (orbit only starts on the background/body). The builder snaps to the
  surface under the pointer (skipping the part's own subtree and its twin's) and calls `Z.move(z,id,parent,face,at)`,
  which mirrors the twin, removes the twin if the part lands on the middle line, refuses spots on its own subtree,
  and gives a walking leg the posture for its new spot (side = sprawled/sweep, underneath = hanging/swing) with
  fresh stepping loops (`limbPosture`). One undo step per drag.
- **Wiggle hold:** pressing on a part or a path point sets `state.held`, which stops the wiggle-preview clock, so the
  part stays exactly where it was grabbed until release.
- **Colour wheel** (Shape tab, under the swatches): `bindWheel` — canvas wheel (angle = hue, radius = saturation) +
  Brightness slider; recolours live via `builder.tint` (no mesh rebuild) and does the full redraw/undo step on release.
- **Keyboard shortcuts:** `onKey` in critter-app.js (document keydown; works wherever focus is, ignored while typing in a
  text box or while a CodeJump `-modal`/`cj-dialog` popup is open; leaves other Ctrl/Alt combos to the browser). The list
  lives in `SHORTCUTS` (shown by the Keys button / `?`) and is repeated in `CRITTER_HELP`'s Keys tab — change both together.
- **Copy / Cut / Paste / Duplicate:** core `copyPart` (subtree snippet `{kind:'critter-part',blocks,joints}`, twin fields
  dropped) / `pastePart` (new ids; makes a mirrored pair when the target is a twin or the spot is off the middle line) /
  `freeSpot` (next free spot along the part's side). UI: buttons under the part name (`editRow`) + Ctrl+C/X/V/D; the
  clipboard is localStorage `cj-critter-clipboard`, so it carries between Critters. Each action is one undo step.
- **Showdown** (teacher races up to 4 pupils' saved Critters live; 2 Oct 2026). Core: `createSim(R, contest, critters,
  {showdown:true})` for `SHOWDOWN` = sprint/hurdles/highjump/lap/sumo, up to `SHOWDOWN_MAX`=4. Races (everything but sumo)
  are `showdownSim`: one solo `createSim` per Critter (so its score == its Test it! score whatever the lane; lanes are only
  drawn, `offsets` shift `transforms`); sumo is one shared world (bigger platform for 3+, everyone collides, last on wins).
  `sim.standings()` → [{i, score, text, place}]. App (critter-app.js "Showdown" section): `makeArena` factory (Test arena +
  `sdArena`, name tags), mode 'showdown' (`#sdStage`, tab `#zSdTab`), `showdownMenu`/`sdSetup`/`sdCreate`/`sdOpen`.
  **No worker change:** it rides the live-collab rooms — `/collab/start` (title starts "Critter Showdown · <class>") +
  `/collab/invite` uids + the `/room` WebSocket. The teacher's screen owns the doc
  `{kind:'critter-showdown', host, slots, entries:{uid:{critter,cname,n}}, contest, bots, phase lobby|racing|done|ended,
  round, race:{round, contest, lanes}, results}` and re-sends it as a `snapshot` on every change/join (and puts it back if
  an old client overwrites it); pupils send `op {k:'sd_enter', critter, n}` / `{k:'sd_withdraw'}` (the room stamps
  `from`, so nobody can enter for someone else) and resend until the doc shows their `n`. On `racing` every screen runs
  the same race locally; the teacher's results are published. Host glue in build-and-play.html: `critterCloud` (passed as
  mount option `cloud`: me/api/wsUrl/saves/loadSave/signIn), `withCritterLab(fn)`, roster button `#cr-showdown`, and
  `cloudCollabList` routes Showdown rooms to `critterApp.openShowdown`. Tested end to end against a local `wrangler dev`
  of codejump-cloud (scratch copy with CLOUD_URL pointed at it).
- **Showdown invite pop-up (LIVE 5 Oct 2026; cloud worker v14 deployed by Charlie 5 Oct 2026 and tested end to end):** each signed-in PUPIL
  keeps a small WebSocket to their own **inbox** (`inboxSync` from `updateAccountChips` → `wss …/inbox?token=`, 45 s `ping`,
  reconnects with back-off; teachers don't open one). Worker v14: `/inbox` routes to the `Room` DO `idFromName('inbox:'+uid)`
  in inbox mode (hibernating sockets — idle pupils cost nothing; `ping`/`pong` auto-response); `/collab/invite` on a room titled
  "Critter Showdown…" posts `{notice:{id:roomId,kind:'showdown',title,from:teacher's real name}}`, `/collab/remove` clears it;
  notices wait 12 h until the pupil answers (`ack`). App: `inboxAdd`/`inboxNext` show a `cjConfirm` ("Mr X has picked you…") —
  if there's unsaved work it's "Save my work and join" (`inboxSaveWork`: back to its own cloud copy, never to a class, else a
  device save) then `withCritterLab(app=>app.openShowdown(id))`; "Not now" acks it (still under Cloud → Collaborations).
  `critterApp.showdownRoom()` stops a repeat pop-up. GOTCHA: the ack's `clear` echo reaches the same tab — only close the pop-up
  if it hasn't been answered yet, or it closes the save-name prompt that reuses `#cj-dialog`.
- **Live rooms now end when you switch project (bug found 5 Oct 2026):** nothing used to leave a live room except the Leave
  button, so starting/opening another project (e.g. a teacher opening the Critter Lab for a Showdown while still in a 3D room)
  kept broadcasting into the room and partners' snapshots landed on the new project (a blank Critter view, "Live M P" bar still
  showing). `leaveLiveRoom()` is now called by every `startNew*`, `enterCritterUI` and `applyPayload` (skipped while
  `collabApplyingRemote`, i.e. when the room itself sends the doc).
- **Video guides** (2 Oct 2026): `critter/guides/g1-build-your-first-critter`, `g2-fix-the-wobble-with-beats`,
  `g3-lift-higher-for-hurdles` (.mp4 1280×800 25 fps, captions only, no audio (a Kokoro bf_emma voice-over was tried on 2 Oct 2026 and stripped before release as too robotic), + .jpg posters), played from the
  **Guides** button (`showGuides`, list in `GUIDES`). Recorded from the real app frame by frame: a virtual clock drives
  requestAnimationFrame/performance.now, one screenshot per 1/25 s (screen recording under software WebGL was ~4 fps). Voice-over: Kokoro-82M (Apache-2.0, npm kokoro-js + kokoro-q8-shards; tokenizer from expo-kokoro), voice bf_emma at 0.95 speed, run locally; each caption is spoken and the video waits for the line.
  The recipe (2 Walking leg pairs = 1.0 m Sprint; back pair Opposite beat = 2.8 m; Lift higher on front + back feet =
  Hurdles 2.3 → 2.9 m) depends on the Walking leg defaults and the physics, so **re-record if those change**. The
  recorder (rec2.js + g1/g2/g3.js, Playwright) lives in the session scratchpad, not the repo; ask for it to be rebuilt.
- **3D print** (LIVE on main 4 Oct 2026, CJ_VERSION 2026.10.04): `critter/critter-print.js` (no DOM; Node-testable) turns the
  built pose into closed meshes in mm, Z up: one blob mesh per block (Z.blobGrid, collapsed poles), eye/pupil spheres, a
  ball "knuckle" at every joint so the print is one fused solid, scaled so the longest horizontal side = 80/120/160 mm
  (`SIZES`), optional 2.4 mm rounded base plate with the feet sunk 1.2 mm into it. Parts are grouped by colour.
  `toSTL` = binary STL; `to3MF` = a stored zip with basematerials + one object per colour + an assembly object. Parts
  thinner than `MIN_MM` (2 mm) after scaling are warned by name. UI: toolbar **3D print** (`showPrint`, preview rendered
  from the print meshes by `printPic`, size/base remembered in `printOpts`). Tested: every shell is edge-manifold with
  positive volume for all four Starters at every size, bbox = chosen length, trimesh loads the 3MF (all watertight).
- **Starters** (in critter-core.js STARTERS, tuned headlessly): Scuttler (sprawling IK-path walker, completes a full Lap),
  Crab (fast on the flat, can't steer), Wriggler, Hopper (~1.3 m High Jump).

## 3D World: variables on the screen + full screen (1 Dec 2026, branch `claude/world-hud`) — Charlie: "show multiple variables on the screen at once… move them around like Scratch… a timer… score… high score… lives… a full screen button for demonstrating, and so children can play it"
- **Blocks:** `w3_show_var` / `w3_hide_var` (field_variable, in the Variables flyout via the `W3_VARIABLE` toolbox callback = Blockly's own
  variable blocks + these two for the newest variable) and `w3_show_timer` / `w3_hide_timer` (Sensing). Generated `showVar(name)` /
  `hideVar(name)` with the variable's NAME; '#timer' = the timer. Runtime keeps `mons` (≤20), reports `onMonitors(names)`, cleared by
  `reset()` (so the edit view's setup run shows them again); `world.timer()`, `world.monitors()`.
- **Values carry on between runs (Scratch rule):** `stop()` of a real run snapshots `run.vars()` (numbers, booleans, strings ≤500 that
  aren't an object's name) into `kept`; compile appends `x = __kept('x') !== undefined ? __kept('x') : 0;` for every variable (so a new
  variable starts at 0, not undefined). `world.forget()` on loadProject. Park Designers tests unchanged (54/10 pass).
- **App:** `#w3Mons` overlay, one `.w3-mon` per name (label + orange value chip; timer blue; `.big` = big number). Drag (pointer capture,
  6 px before it counts), tap toggles big; positions `monPos` {name:{x,y (0–1 of the view), big}} saved as `project.monitors` (cleanMons).
  New ones stack down the left (right when lesson goals are there). **Full screen** `#w3Full` (bar, right): requestFullscreen on
  `#w3Wrap` (webkit too), else a fixed-position fill (`fakeFull`, Esc leaves); `.fs` shows `.w3-fsbar` (Run/Stop/Exit). WORLD_HELP
  "Score & timer" tab, Teacher Guide paragraph. Tests: world.test.mjs (engine) + tests/world-hud.test.mjs (browser, 10).

## 3D World project type — `projectType==='3d'` — LIVE on main since 5 Oct 2026 (CJ_VERSION 2026.10.05; built on branch `claude/vibrant-cori-tho25y`, Flock XR-style)
**Charlie launched it on 5 Oct 2026 before Flip Computing had answered about the animation clips' source (see Wave 2 note) — if
they turn out to be Mixamo library motions, swap them for clips we may redistribute.** Oct 2026 the user chose "option 2": rebuild 3D World CodeJump's way as a lazy-loaded
module (like Critter Lab), modelled on **Flock XR** (`flipcomputing/flock`, MIT code; "Flock XR" + the purple bird are
registered trademarks — never use them in the UI). The old inline `td3*`/`td_*` prototype (CDN Babylon, hand-rolled AABB
physics, shared code panel) was **deleted** in Wave 1; it never shipped, so old `blocklyXml`-only 3D payloads just open the
starter program. Planned waves: **1** engine + blocks→async-JS + text-ID objects (DONE) · **2** characters (recolourable) +
shared animation clips + a model library, reusing Flock's MIT assets (DONE, see below) · **3** two-way block↔scene sync
(DONE, see below) · **4** more physics/camera/sound + `HELP`/Teacher Guide/What's New + `THREED_ON` (DONE, see below).
- **Files (NOT in the single HTML file):** `world/world-runtime.js` (scene, Havok physics, the pupil-callable API, runner;
  no DOM, runs in Node on a `NullEngine`), `world/world-blocks.js` (block defs, toolbox, `starterProgram()`, `compile()`),
  `world/world-app.js` (`mount(root,{project,onChange,toast})` → `{getProject,setProject,resume,pause,destroy}`; its OWN
  `Blockly.inject` workspace with a dark `codejump3d` theme, Run/Stop, touch pad), `world/world-app.css` (scoped `.w3`),
  `world/vendor/` (Babylon 9.19.1 + Havok esbuild ESM bundle 2.9 MB/690 KB gz, `HavokPhysics.wasm` 2 MB, Blockly 10.4.3
  JS generator; rebuild steps + licences in `world/vendor/README.md`).
- **Host glue in build-and-play.html** (mirrors Critter): `worldBase()`/`loadWorldEngine()` (`import(world/world-app.js)`;
  live-site URL when running from a downloaded file), `worldData`/`worldApp`/`worldCurrent()`, `startNew3D(ks)`,
  `enter3DUI()` (mounts into `#world-ui`; reloads the project only when `_worldLoad` is set or coming from another mode,
  else `resume()`), `exit3DUI()` (saves `worldData`, pauses). CSS `body.threed-mode` hides all other chrome (Help stays: `WORLD_HELP`)
  and `#rotate-hint`. Payload field **`world: {blocks: <Blockly JSON>}`**. `loop()` returns early for 3d.
- **How a program runs (Flock's model):** each HAT block compiles to a registration call (`__start`, `__onClick(()=>v,…)`,
  `__onKey`, `__onTouch`, `__onMessage`); loose non-hat blocks are ignored. Statements become `await`-able API calls.
  Blockly's `INFINITE_LOOP_TRAP` = `await __yield()` so every loop does one pass per frame (Scratch-like, never freezes).
  `forever` = `await __forever(fn)`. Code runs via `AsyncFunction` with the API as parameters, strict mode, page globals
  (`window`, `document`, `fetch`, `localStorage`, …) shadowed as `undefined`. Generators `quote_` every text field, so the
  code can only call the API. (Flock goes further with an SES Compartment in an iframe — consider it if pupils ever type
  JS.) Stop = mark the run stopped and drop pending frame/time waiters (their awaits never resume). Errors in one script
  are reported in the status line (max 3) and don't stop the others.
- **Objects are TEXT IDS** (variable-per-object): `box1 = createBox("box1",{...})` stores `"box1"` (or `"box1_2"` if taken);
  every command looks the id up and quietly no-ops if it's gone. **Positions are the bottom-centre** (geometry baked so y=0
  stands on the ground); angles in degrees; waits use scene time.
- **Blocks (`w3_*`, 11 categories):** Scene (sky, ground, fog, brightness, gravity) · Shapes (box/ball/cylinder/cone/capsule,
  each with colour/size/xyz value sockets; multi-line via `input_end_row`) · Events (when Run, clicked, key, touches, lands
  on ground, receive, broadcast [and wait]) · Motion (move by/to, glide, turn by/to, face, resize) · Looks (colour, show,
  hide, delete) · Physics (fall and bump / solid but still / ghost, bounciness, push, set speed) · Game (control with arrow
  keys: camera-relative walk + Space jump when grounded; camera follows) · Control (wait, repeat, forever, if, if-else,
  while/until, stop everything) · Sensing (x/y/z, distance, touching, on the ground, key pressed, timer) · Operators
  (Blockly math/logic + `w3_random`, colours) · Variables (Blockly's dynamic category). Type checks relaxed like the
  other editors. `DEF` holds every socket default (shared by toolbox + starter).
- **Physics:** Havok via `PhysicsAggregate` (shape by kind; ground is a static box). Moving/turning a physics object by hand
  sets `disablePreStep=false` for one step (`syncBody`); the controlled player has zero inertia so it stays upright. Glide
  switches a dynamic body to ANIMATED while it moves. Touch hats use a padded AABB check each frame, edge-triggered.
- **Wave 2 — characters, models, animations (DONE & verified):** `world/world-assets.js` = the library (`CHARACTERS` 12,
  `OBJECTS` 46, `ANIMATIONS` 37, `CHARACTER_PARTS`, `partOfMaterial`), files in `world/assets/{characters,objects,animations,
  thumbs}` copied from Flock (MIT; `assets/README.md` has the licence + attribution; the Flock bird mascot is deliberately
  left out). **OPEN QUESTION before launch:** Flock's docs say its rigs came from Mixamo's auto-rigger; if the animation
  clips are Mixamo library motions, Adobe's terms forbid redistributing them as files — ask Flip Computing where they came
  from (and for a courtesy OK) before flipping `THREED_ON`. Runtime: `opts.loadAsset(path)` (app = `fetch` from
  `world/assets/`) → `LoadAssetContainerAsync` cached per file (`container()`), `instantiateModelsToScene(n=>n, true)` per
  object (materials cloned, so recolouring one doesn't touch others). Each model sits under an invisible box **collider**
  mesh (`o.mesh`; bottom-centre pivot; characters get a body-width box, physics CAPSULE, zero inertia so they never topple)
  so every command, pick, touch and physics path treats it like a shape. A placeholder entry holds the name while loading
  (`get()` ignores entries without a mesh); a run stopped mid-load disposes the copy. Offline → a box + friendly message.
  **Animations:** all characters share one 154-bone Mixamo-style skeleton, so `playAnim` retargets the clip file's
  `animationGroups[0]` onto the copy's nodes by name (scaling tracks skipped, like Flock). `scene.animationPropertiesOverride`
  blends between clips. Characters start in `Idle`; a "once" clip returns to Idle when it ends; a controlled character
  auto-switches Idle/Walk/Run(speed ≥ 7)/JumpIdle (`autoAnimate`) until the program plays its own animation. **Blocks
  (Characters + Models categories):** `w3_character` (picture dropdown, size, xyz), `w3_animate` (clip × over and over /
  once / once and wait), `w3_stop_anim`, `w3_char_colour` (hair/skin/eyes/T-shirt/shorts/sleeves), `w3_object` (picture
  dropdown). Both "make" blocks compile to `await createCharacter/createObject(...)`, so later blocks always see a loaded
  model. "set colour of" recolours a character's T-shirt or every material of an object. Status line shows "Loading
  models…" (`opts.onLoading`). Starter program: a Blocky character player, two trees, a spinning star prize (touching it
  recolours it, bounces the ball and the player waves).
- **Wave 2 performance (measured in software WebGL; real devices are much faster):** Ponytail (Liz3, 222k vertices; its hair
  alone is 201k) and Spiky hair (Liz4, 128k) are heavy, so the Blocky characters (~5k) come first and are the defaults.
  Shadows: a blurred 2048 map cost 6× once models were in the scene; now a 1024 Poisson map (5 → 18 fps in swiftshader).
  `shadows.addShadowCaster` takes MESHES only — passing the model's TransformNode threw in the render loop every frame
  (blank view, nothing moved). Skeletons use bone textures (`useTextureToStoreBoneMatrices`) for low uniform limits.
  Draco decoder is self-hosted in `world/vendor/draco/`. Known limit: an object's collider is its whole bounding box,
  so you can't walk into a hut yet.
- **Wave 3 — edit view + two-way block↔scene sync (DONE & verified):** the world now OPENS in an **edit view** (not
  playing): `world.run(code, {layout:true})` builds the starting layout — setup runs at once (`skipWait`: frame/time waits
  resolve immediately against a `LAYOUT_BUDGET` of 20000; when it runs out that script just ends via `STOP`), while
  `__forever`, glide, control, follow, physics (`scene.physicsEnabled=false`), timers and all event hats stay off; start
  hats are awaited so the layout is complete when `run` returns. **Stop returns to the edit view** (Scratch-like reset);
  Run plays. `world.running()` = playing only; `world.editing()` = edit view. Every make block passes `__b: <block id>`
  (`WB.MAKERS` lists them), so each object knows its block (`blockOf`, `objectsOfBlock`). **Scene → blocks:** in the
  edit view a tap/click (`POINTERTAP` + `scene.pick`) calls `opts.onPick(id)`; the app selects + centres that make block
  and `world.select(id)` attaches a Babylon `GizmoManager` (position or scale gizmo, `setTool('move'|'resize')`, the
  Move/Resize toggle `#w3Tools`; bigger on touch, `gizmoScale`). Drag end → `opts.onEdit({blockId, kind, delta|factor})`;
  the app writes the block's `math_number` X/Y/Z (old + delta, rounded to 0.1, Y never below 0) or W/H/D / SCALE (box per
  axis, round shapes evenly, models by SCALE) inside a `Blockly.Events` group starting `w3gizmo`, which the change
  listener ignores for rebuilding (a move needs no rebuild; a resize rebuilds via `editSoon`). If the socket holds
  another block (a variable/sum), it says so and snaps back. A make block inside a loop (made >1 object) can't be dragged
  (status explains). **Blocks → scene:** selecting a make block selects its object; any other block edit in the edit
  view rebuilds the layout live (`editSoon`, 300 ms debounce, selection restored); edits while playing show "press Run".
- **Wave 4 — camera, sound, bubbles, docs, launch-ready (DONE & verified):** `world/world-sound.js` = a Web Audio synth
  (`SOUNDS` 12 recipes of tone/noise bursts, `NOTES` C4–C6, `volume`, `speak` via `speechSynthesis`, `stop`); the app passes
  `createSound()` as `opts.sound`, so the runtime stays DOM-free (headless = silent). Sound is **silent in the edit view**
  (rebuilds never beep). New blocks: **Camera** category (`w3_follow` moved here, `w3_camera_view` behind/above/side: each
  frame eases `alpha`/`beta` towards the object's facing, `w3_camera_zoom`, `w3_camera_look`, `w3_camera_free`); **Sound**
  (`w3_play_sound`, `…_wait`, `w3_play_note`, `w3_speak`, `w3_set_volume`, `w3_stop_sounds`); **Looks** `w3_say` /
  `w3_say_for` (speech bubble = DynamicTexture card, billboard, `renderingGroupId=1`, NOT parented — `placeBubbles()` puts it
  above the object's bounds each frame) and `w3_show_text` (`opts.onBanner` → `#w3Banner` overlay; the toolbox has a ready
  "Score: " + join version); **Physics** `w3_grip` (friction, kept in `o.grip`), `w3_weight` (`setMassProperties`, keeps zero
  inertia for upright bodies), `w3_speed_of` reporter; Operators gained `text` + `text_join`. `DEF` values that are
  `{text}` objects become `text` shadows (plain strings stay colours). Objects now get **Flock's default colours**
  (`OBJECT_COLOURS` in world-assets.js, applied by `colourInOrder`: root then descendants sorted by name, one colour per
  material, repeating) — the files' own textures looked grey (e.g. the Star). Docs: `WORLD_HELP` (Start/Blocks/Characters/
  Make a game/Save & Share/Cloud) via `helpTabs()`; Teacher Guide section "3D World (Key Stage 2 & 3)" (no Flock name in
  pupil/teacher text); home tile `#h-tile-3d` now `home/world3d.jpg` (a real screenshot) + New badge.
  **GOTCHAS found:** `ArcRotateCamera.setTarget(v)` recomputes alpha/beta/RADIUS from the camera's position, so following
  undid zoom and drifted — always `setTarget(v, false, false, true)`. A ground with `opacity < 1` is alpha-blended and
  depth-sorted against other transparent meshes, so it covered speech bubbles once a player walked past its centre —
  keep the ground opaque and draw bubbles in rendering group 1.
- **Live collaboration for 3D (DONE & verified, before launch):** Share → Collaborate now shows for 3D (only Critter Lab
  hides it). world-app.js mount option `collab:{active(),send(op)}` + `app.applyRemote(op)`. Every local NON-UI Blockly
  event is sent as Blockly's own JSON, batched 100 ms (`{k:'w3_ev', evs}`); partners replay with
  `Blockly.Events.fromJson(j, ws).run(true)` inside an event group `w3remote…` with `setRecordUndo(false)` (so it is never
  sent back and Ctrl+Z only undoes your own changes). 1.5 s after your last edit a full copy goes out (`{k:'w3_doc', blocks,
  t, cid}`); a receiver swaps its blocks only if they differ, it isn't mid-drag/typing (`busy()` → retry in 500 ms), it has no
  unsent edit of its own, and the copy is newer than its own last copy (`t`, then `cid`) — so two people changing the same
  thing at once always settle on one version on every screen. Opening a project runs in group `w3load…` (not sent, not
  "unsaved"). Gizmo drags are just field changes, so they sync too. Host (build-and-play.html): `collabApplyOp` routes
  `w3_ev`/`w3_doc` to `worldApp.applyRemote` (or `worldData` if not mounted); a 3D `snapshot` message goes through
  `applyRemote` (no editor reload); on `join` every 3D member sends `collabSnapshotSoon()` so newcomers are current even on
  a pre-v13 server; whole-editor pointers (`collabStageCursor`/`renderCollabStageCursors`) now also run in `threed-mode`.
  Run plays only on your own screen. **Cloud worker v13** (codejump-cloud `applyOp`: `w3_doc` → `doc.world`, `w3_ev`
  relayed only) — deployed 5 Oct 2026 (as part of v14). **Also fixed** (found by this testing): a layout rebuild that started while an earlier
  one was still loading a character let the old run delete the new run's character from `objs` by name (drawn but unknown
  to the program); `createModel` now only deletes its own entry (`objs.get(id) === o`). Tests (scratchpad): `room.mjs`
  (a stand-in Room using the REAL `Room.prototype.applyOp` from worker.js; `old` arg = v12 behaviour) + `collab.mjs`
  (Ana/Ben/Cara in 3 browser contexts: join, number edit, new block, gizmo drag, delete, identical workspaces, undo
  isolation, same-moment conflict, late joiner, pointers, no echo loop, Run is local) and `test8.mjs` (the rebuild race). **Charlie tested it end to end on the preview (two accounts, two windows) on 5 Oct 2026: all works.**
- **Gotchas:** Blockly 10 has NO `Blockly.Themes.Dark` (only Classic/Zelos) — the main app's `base:Blockly.Themes.Dark`
  silently falls back to Classic; the 3D editor sets `componentStyles` instead. `eval` can't be a parameter name in strict
  mode. Headless Havok needs `new HavokPlugin(false, hk)` + `setTimeStep(1/60)` (the runtime does this when there's no canvas).
- **Testing:** headless — load `blockly@10.4.3` + `blockly/javascript` in Node (for models: set up Draco with
  `DracoDecoder.DefaultConfiguration={wasmBinary, jsModule, numWorkers:0}` where `jsModule` comes from evaluating
  `vendor/draco/draco_wasm_wrapper_gltf.js` in a `new Function('require','__dirname',…)` wrapper; pass `loadAsset` reading files;
  Babylon animations run on the REAL clock, so wait real time before checking a clip has ended), `defineBlocks`, load `starterProgram()` into a
  `Blockly.Workspace`, `compile`, then `createWorld(B,{havok})` and `w.tick()` (await a macrotask between ticks so pupil
  awaits resume). Browser — Playwright + `/opt/pw-browsers/chromium` with `--use-gl=swiftshader`; unpkg is blocked in the
  sandbox, so `page.route` the `blockly@10.4.3` files to a local `node_modules/blockly`; hide `#whatsnew`
  (`localStorage bap_seen_version=CJ_VERSION`; it can re-show on a timer, so hide it on an interval in `addInitScript`).
  Since Wave 3 the world opens in the edit view: wait for `worldApp._world().editing()` and click `#w3Run` before testing
  play; `world._gizmo()` exposes the GizmoManager so tests can fire drag observables. Verified Wave 1: starter scene renders with shadows; walk/jump; ball falls
  and bounces; touch hat recolours; click/key/broadcast/glide/wait/repeat/stop; save → platformer → reload; Stop/Run; home
  pauses; iPad portrait stacks with the touch pad working.

## Designed icon set (replacing emoji-as-icons) — DONE & verified (app-wide)
**COMPLETE as of CJ_VERSION 2026.08.08.** Every displayed emoji across the whole app is now a hand-designed SVG icon
or clean text. Only emoji LEFT in the file are 4 protected internal lines (not displayed as bare emoji): the
`STAGE_COSTUMES` `e:` data table (line ~3871, costume picker now shows a painted canvas + the costume NAME, not `.e`),
the `EMOJI_ICON` map keys (~4231), and the `FE0F` literals in the appendField patch regex (~4241/4243). A blanket strip
would corrupt these — keep them protected if re-running any emoji sweep.
- **DOM icons:** inline `<svg class="ic"><use href="#i-NAME"></use></svg>` from the `#icon-sprite` symbol sprite (~120
  symbols). `ksvg(name)` returns that markup string for JS-built DOM. CSS `.ic` + context sizings (`.bi`/`.ks1-cati` get
  `filter:brightness(0) invert(1)` → white glyphs on KS1's coloured blocks; `.pal-icon`/`.sh-ico`/`.ks-emoji` sized).
- **Blockly blocks:** can't use the HTML sprite → patched centrally. `installBlocklyIconPatch()` (called at the top of
  `defineBlocks` AND `defineStageBlocks`) wraps `Blockly.Input.prototype.appendField`: a leading emoji becomes a
  `Blockly.FieldImage` built from a sprite symbol via `symSvg(id)`→data-URI (`symField`), mapped by `EMOJI_ICON`
  (emoji→symbol id); any other emoji in the label is stripped. It also wraps `Blockly.FieldDropdown` to strip emoji from
  option display text. Toolbox category `name:` emoji were source-stripped (script). The micro:bit toolbox filter now
  keys off `indexOf('micro:bit')` (was `'📟'`).
- **Canvas-drawn labels** (ctx.fillText: micro:bit sensor panel, mic chip, Stage score badge, belt arrows) can't take
  SVG → stripped to plain text.
- **Prose** (help tabs+bodies, teacher guide, policies, What's New, toasts, tooltips, KS1 ideas/missions/tutorial,
  modal text) → emoji removed via a protected global strip (skips the 4 lines above). Display ternaries that PICKED an
  emoji (KS1 record chip, sprite eye) were converted to `ksvg(...)`; blanked close/delete glyphs (`✕`/`🗑️`/`↺`) and
  the help/projector/policy/coach close buttons were restored with `i-x`/`i-trash`/`i-loop` icons.
- **To add an icon later:** add ONE `<symbol>` to `#icon-sprite`; reference via `ksvg('i-x')` (DOM) or add an
  `EMOJI_ICON` entry (Blockly). Note `≈` geometric glyphs (▶ ● ○ — U+25xx) are NOT in the emoji ranges and remain in a
  few help bullets/`tut-dots` by design.

## Designed icon set — build history (superseded by the DONE note above)
The user wants **bespoke designed icons across the whole app** (wall-to-wall emoji "looks AI-made"). Chosen style:
**rounded, filled, colourful** (kept colour-coding for primary kids; NOT flat monochrome line icons). Approach:
- **Inline SVG sprite** `#icon-sprite` (a hidden `<svg>` with `<symbol id="i-NAME" viewBox="0 0 24 24">` defs), placed
  just before `<div id="home">`. Single source of truth — colours baked into each symbol.
- **Use sites:** `<svg class="ic"><use href="#i-NAME"></use></svg>`. CSS `.ic{width:1.2em;height:1.2em;vertical-align:-0.22em}`
  (`.hcard-icon .ic`/`.qs-ico .ic` are larger). To add an icon: add ONE `<symbol>` to the sprite, then reference it.
- **GOTCHA — JS-generated buttons re-inject emoji:** several chrome buttons set their own label in JS and will overwrite
  a static SVG. When converting, also fix the JS to emit `<svg class="ic"><use…>` via `innerHTML`. Already done:
  `setMuteIcons` (t-mute/play-mute/play-sfx → i-music/i-music-off/i-volume/i-volume-off), `updateReadBtn` (i-read),
  `updateAccountChips` (i-user/i-teacher/i-gear/i-key for t-account + home-account chips). Watch for the same pattern
  elsewhere (toasts, cloud screens, teacher hub, Blockly field labels, KS1 `KS1_BLOCKS`/`KS1_CATS` `icon:` emoji).
- **USER DECISIONS (locked):** (1) **Real SVG icons ON the Blockly blocks** — not strip-to-text. Implement via Blockly
  `FieldImage` with a `data:image/svg+xml,<encoded standalone SVG>` per icon. Needs a JS map of icon→standalone SVG string
  (the sprite `<symbol>`s use `<use>`, which does NOT work inside a data-URI in isolation — must inline the full markup).
  Also do toolbox category icons (Blockly 10 category `cssConfig`/icon class, or FieldImage isn't available for categories
  — likely a CSS background-image per category). (2) **Remove emoji from prose** — help tabs body, teacher guide, toasts,
  status strings (delete the glyph, don't inline SVG mid-sentence).
- **DONE so far:** icon sprite+CSS infra; **home page**; **main #toolbar** (all buttons; theme-sel emoji→plain words; JS
  buttons mute/account/sign-in/read rewired); **turtle toolbar** (run/stop/clear/commands/examples/speed); **ks-modal**
  (age1/age2/age3/ruler) + **pt-modal** (runner/stage/turtle); **code-panel run bar** (cp-run/cmds/clear); **stage sprite
  panel** head + costume/add; **share-modal** (send/people/link/gamepad/package). All verified on screen.
- **DONE chunk 2:** **turtle toolbar**; **ks-modal**+**pt-modal**; **code-panel run bar**; **stage sprite panel**;
  **share-modal**; **KS1 ScratchJr** fully — `KS1_CATS`+`KS1_BLOCKS` icons via `ksvg(name)` helper (→ `<svg class="ic"><use>`),
  ~27 KS1 symbols added (flag2/finger/bump/mail/arrows/rot/hop/home/bubble/grow/shrink/reset/eye(-off)/clock/rabbit/loop/
  handstop/infinity/finish/page), KS1 column buttons (read-toggle/Ideas/Missions/Access/dress). **KS1 uses white glyphs on
  coloured blocks** via CSS `.bi .ic,.ks1-cati .ic{filter:brightness(0) invert(1)}` (ScratchJr-like, fixes same-colour
  icon-on-block contrast). Verified on screen.
- **DONE chunk 3:** **Teacher Hub** (book/people/school/folder/cone/print); **accessibility modal** (a11yOpen rows
  font/zoom/contrast/turtle/read + title i-access). Added symbols i-print/i-cone/i-grid/i-font/i-zoom/i-contrast.
- **DONE chunk 4 — Blockly block-icon SYSTEM (PROVEN, in progress):** Blockly can't use the HTML `<use>` sprite, so blocks
  get icons via **`Blockly.FieldImage`** from inline-SVG **data URIs**. Helper at the top of `defineBlocks`:
  `const BICON={key:'<svg xmlns=… >…</svg>', …}` (STANDALONE svg markup, needs `xmlns`) + `bf(key,alt)` →
  `new Blockly.FieldImage('data:image/svg+xml,'+encodeURIComponent(BICON[key]),17,17,alt)`. Pattern per block:
  `appendField(bf('flag','start')).appendField('when game starts')` (was `appendField('🟢 when game starts')`).
  **Dropdown option emoji** can't be images → strip to clean text (e.g. `['Left Arrow','left']`). **Toolbox category
  names** (`name:'🔵 Player'`) can't take FieldImage either → strip the emoji to clean text (category colour still groups).
  **DONE & verified in canvas:** when_game_starts, when_key_pressed, player_move_left/right, player_jump (icons render).
  **TODO:** ~140 more block labels across platformer (player/physics/enemies/win/rules/sound/actions/values/logic/loops),
  **Stage** `st_*`, **micro:bit** `mb_*` — each needs a BICON entry (≈40–60 more standalone icons) + the bf() edit + its
  dropdown emoji stripped; plus strip ~45 toolbox category/option `name:` emoji. Largest remaining piece; grind by category.
- **TODO (still emoji):** remaining modals (cloud, settings, costume, backdrop, paint, policy, help `#help-modal` tabs+body,
  help-modal tab labels + bodies, turtle-modal, micro:bit send `#mbsend`, ks1 ideas/missions/record dialogs); **teacher
  hub** (lots); **KS1 ScratchJr** picture-blocks (`KS1_BLOCKS` `icon:`, `KS1_CATS` `icon:`, rendered in `ks1BlockEl`/
  `ks1RenderCats` — custom HTML, so SVG works; needs ~6 cat + ~30 block symbols); **Blockly blocks** (the big one —
  FieldImage, ~150 blocks across platformer/stage/micro:bit + toolbox categories); **prose** (help/guide/toasts strip).
  Big multi-pass surface (~1700 glyphs total). **No CJ_VERSION bump until broad enough to claim "redesigned icons".**

## Files
- **Master:** `/Users/charlie/build-and-play.html` — edit this.
- **Deploy copy:** `/Users/charlie/codejump/index.html` — after every change, sync with:
  `cp /Users/charlie/build-and-play.html /Users/charlie/codejump/index.html`
  The user uploads this to GitHub Pages manually.

## ALWAYS do after shipping a user-facing change (no need to ask)
Whenever I add or change a feature that users would notice, update the **"What's New" popup**
as part of the same task — do this automatically, don't ask permission:
1. In `build-and-play.html`, bump **`CJ_VERSION`** (date string, e.g. `'2026.06.09'`) near the
   bottom of the script.
2. Replace the **`CJ_WHATSNEW`** array with that update's bullet points (short, emoji-led,
   child/teacher friendly). It should describe the CHANGES IN THIS UPDATE, not the whole history.
3. Re-sync the deploy copy.
The popup shows once per version (tracked in localStorage `bap_seen_version`), so each version
bump = returning users see the new list once.

## ALWAYS keep the docs/help in sync (no need to ask)
Whenever I add or change a user-facing feature, also update the built-in help so it never goes
stale — do this automatically as part of the same task:

1. **New TILE (block on the grid):** add an entry to **`TILE_DESC`** (and a thumbnail colour in
   `drawMiniThumb`'s `clr` map). This AUTO-propagates everywhere: palette tooltips, the in-app
   **User Guide → Building** tab, and the **Teacher Guide** block reference all generate from
   `TILES` + `TILE_DESC`. Nothing else needed for tiles.
2. **New TOOLBAR button:** add an entry to **`TOOL_DESC`** (keyed by element id) for its tooltip.
3. **New CODING block / win condition / behaviour (not a tile):** update the hand-written copy in
   two places — the **`HELP_TABS`** `'code'` (and relevant) tab, and **`teacherGuideHTML()`**'s
   coding section — to mention it.
4. **Consider a guided mission:** for a noteworthy feature, add a step-set to **`MISSIONS`** and a
   launcher button in the `HELP_TABS` `'start'` tab. Mark KS2-only missions with `ks2:true`.
5. **New KS3 Python command:** add ONE entry to the **`KS3_API`** table (name, sig, desc, fn). This
   is the single source of truth — it auto-wires the runtime function AND appears in the in-editor
   **📖 Commands** reference. (Events live in `KS3_EVENTS`, language built-ins in `KS3_BUILTINS`.)
   Don't hand-code API functions anywhere else.
6. KS2-only features must be hidden in KS1 (palette filter in `buildPalette`, the `setKeyStage`
   reselect guard, and `ks2`-gated editors/blocks) — and say "(Key Stage 2)" in their description.

## Share links — CLOUD SHORT LINKS (v5) — DONE & verified
- **Problem:** old share was `?lvl=<base64 of whole project>` in the URL → broke for Stage projects with painted
  costumes/backdrops (an 18k-char URL). **Fixed** with cloud-backed short links.
- **Backend (`cloud/worker.js`, now v5, deployed via wrangler):** public, no-auth `POST /share {payload}` → `{code}`
  (7-char `shareCode()`, stored `share:<code>` in KV, cap `SHARE_MAX`=12MB) and `GET /share/<code>` → `{payload}`.
- **App:** `copyShareLink()` (async) POSTs `buildPayload()` to `/share` and copies `shareBaseURL()+'?s='+code` (~52
  chars); falls back to the legacy `?lvl=` embed only if cloud is off/fails AND small. On load, `?s=<code>` →
  `loadSharedCode()` fetches `/share/<code>` → `openSharedPayload()` (handles stage vs platformer). Legacy `?lvl=`
  and baked `__CJ_BAKED__` still work. `openShareModal` no longer requires start+goal for Stage projects.
- **Verified:** Stage w/ painted backdrop → 52-char link → opens correctly; platformer link round-trips too.
- **Live COLLABORATION for Stage — PROPER GRANULAR OPS, like the platformer (v-app 2026.07.14, worker still v5):**
  Stage no longer full-snapshots on edits (`markDirty` skips snapshot when `projectType==='stage'`). Instead,
  stable per-sprite `id` (`sid()`, in `blankSprite`+`sanitizeStage`) drives targeted ops sent via `collabStageOp`:
  `st_sprite` (name/x/y/dir/size/visible — drag throttled `collabSpriteThrottled`, drag-end/info-bar/eye/rename),
  `st_cos` (costumes — via `cmEmitCostumes` on all costume mutations), `st_xml` (blocks — `collabStageXmlSoon`
  debounced from the Blockly change listener, per selected sprite), `st_add`/`st_del` (sprite add/delete),
  `st_bd` (backdrops — emitted from every `renderBackdropManager();markDirty()` tail), `st_var` (var/list names —
  `stageSyncVars` emits when it absorbs a new name; listener calls it for stage). Incoming ops → `collabApplyOp`
  routes non-cell ops to `applyStageOp` (finds sprite by id, applies, re-renders panel; reloads OPEN sprite's
  blocks only if changed & not mid-drag → editing DIFFERENT sprites never disrupts). **Worker DO `applyOp`
  extended** to mutate `this.doc.stage` for each st_* op so new joiners get the current state (mirrors the cell-op
  pattern). Initial doc still seeded by the one `collabSnapshotNow` on connect to a fresh room. **Verified**: emit
  produces correct ops; applyStageOp correctly applies sprite-move / xml / add / del. (Full 2-device WS test still
  worth doing in prod.)
- **Stage live CURSORS — WHOLE-EDITOR HTML pointers (v-app 2026.08.06, supersedes the canvas-only version):**
  Originally cursors only tracked over the small stage canvas (`collabStageCursor(x,y)` from the gc mousemove,
  drawn in `drawStage`), so partners never saw each other while editing BLOCKS. Now cursors track the **whole
  stage editor**: a window-level `mousemove` (guarded by `collabActive && projectType==='stage' && body.stage-mode`,
  bound in the stage-controls IIFE near the gc handlers) calls `collabStageCursor(clientX,clientY)`, which sends
  `{type:'cursor',cell:{ex,ey}}` where ex/ey are **viewport fractions** (clientX/innerWidth) so pointers map across
  different screen sizes (throttled ~55ms). Rendering is now **HTML overlay** (not canvas): `renderCollabStageCursors()`
  maintains a fixed `#collab-cursors` layer (z-index 1500, pointer-events:none) with one `.cc-ptr` per remote uid
  (an SVG arrow in the user's colour + a `.cc-name` pill), positioned at `ex*innerWidth, ey*innerHeight`. Called from
  the `cursor` + `leave` message handlers, on window resize, and cleared in `collabDisconnect`. Works for BOTH
  KS2/KS3 Blockly Stage AND KS1 ScratchJr (overlay spans the viewport, both are `body.stage-mode`). `collabStageCursorGone`
  (window `blur`) sends a cell-less cursor to clear. No conflict with platformer tile cursors (stage carries `cell.ex/ey`,
  platformer `cell.r/c/lvl`; the old `drawStage` `cell.sx` draw path is now dead — sender no longer emits sx/sy).
  **GOTCHA:** `#cwrap` is collapsed in stage-mode (canvas moved to `#stage-right`), so an early attempt to use it as the
  coordinate reference gave near-zero positions — viewport fractions avoid this. **Verified:** two simulated remote
  cursors (Maya/Leo) render as named coloured arrows over the blocks area and the sprites/stage area at correct
  viewport-fraction positions. (Full 2-device WS test still worth doing in prod.)

## FULL-PROJECT AUDIT (2026-06-16) — bucket-1 + ALL Medium/Low FIXED (app 2026.08.14, worker v10); a few items deferred by decision
**ALL MEDIUM + LOW now FIXED & verified (app 2026.08.14):** M1 unsaved-work guard on the project chooser (`cjConfirm`);
M2 clearer Save/Share tooltips; M6 Stage idle-redraw throttle (`stageNeedsDraw` + `(tick&3)`, ~15fps when stopped); M8 demos
toast "Key Stage 2 example"; M9 platformer ≤820px compact toolbar/palette; M10 **session epoch** (worker v10 — sessions die
on password change/teacher reset; `/password` returns a fresh token, app stores it) + **`/share` per-IP/day rate-limit**
(mic-consent toggle NOT done — needs an admin settings system, still open); M11 **styled `cjAlert`/`cjConfirm`/`cjPrompt`**
(Promise-based, role=dialog + keyboard + focus) replacing ~18 native dialog sites (kid + teacher flows); M12 focus-visible
outlines app-wide + `.sr-only` + dialog ARIA + KS1 message chips show a NUMBER (not colour-only) + bigger tap targets.
LOW: L1 turtle `random` doc note; L2 friendlier recursion message; L3 KS1 char/page delete confirms; L4 type-label
thumbnails for stage/turtle/3d saves; L5 `st_compare` `=` uses `stBothNum` like `logic_compare`; L6 `say…for N secs` bubble
visible the whole time (`sayT=99999`); L7 teacher saving to own class no longer sets `handedIn` (worker); L8 ≥40px tap
targets; L9 legacy `?lvl=` decode shows a friendly toast. **Verified:** GATE round-trip, undo cfg, turtle ÷0, dialog
system (role/aria/keyboard), KS1 chip number — all in-browser. **STILL OPEN (by decision / bigger):** C1 teacher access-code
(deferred), C2 `pwPlain` (deliberate), M10 mic-consent toggle (needs admin UI), and full WCAG keyboard-nav of Blockly/canvas
(inherent to those tools). **Worker is now v10 — NEEDS REDEPLOY.**

### Earlier status
## FULL-PROJECT AUDIT (2026-06-16) — bucket-1 bugs FIXED (app 2026.08.13); CRITICAL security still needs a decision
**FIXED & verified (app 2026.08.13):** H1 GATE clamp (`T_MAX` computed from `T`, used in `sanitizeGrid`; gate survives load —
verified), H2 undo now snapshots ALL 9 *Cfg maps (`snapState`/`restoreState` — verified chest cfg restores), H3 `setSaves`
returns false on quota + `saveCurrentLevel` shows "storage full" instead of false success (+ "oldest removed" note), H4 Stage
clones now receive broadcasts (`stBroadcast`/`st_broadcast_wait` loop `stClones` by `_src`) AND are clickable (`stageFireClick`
hit-tests `stClones`), H5 KS1 `forever` always `yield 0`s (no freeze — matches `st_forever`), H6 turtle `/0` → friendly
"can't divide by zero" + non-finite guard in `turtleMove` (verified, no hang), M5 `speak()` no longer KS1-gated (read-aloud
app-wide — verified), M7 `stageStop` restores costumeIdx + resets `_z`/`fx`, M3 KS1 Ideas APPENDS (no wipe), M4 KS1 speed chip
shows i-turtle/i-run/i-rabbit. **Account-takeover chain CLOSED (worker v9 — NEEDS REDEPLOY):** the real risk wasn't C1 alone — it was `/class/bulk`
silently adding an EXISTING account to a class by display-name (no password) → then `/class/cards` exposing that pupil's
`pwPlain` and `/class/reset` changing their password = takeover with only a victim's display name. Fixed in worker v9:
(1) `/class/bulk` no longer absorbs existing handles — returns `status:'exists'` and they must self-join with the code (app
bulk-result message updated to say so); (2) `/class/cards` only returns `pwPlain` when `u.teacherMade===who.uid`;
(3) `/class/reset` 403s unless `u.teacherMade===who.uid`. Verified (faithful-logic probe): bulk leaves roster empty, fake
cards→null, fake reset→403, real teacher can still reset own pupils. **DECISIONS (user, 2026-06-16):** C1 teacher access-code
DEFERRED (low urgency now the takeover path is closed — a fake teacher can only ever see pupils who join/are-created in THEIR
own class); C2 `pwPlain` LEFT AS-IS (deliberate primary tradeoff). **STILL OPEN:** C1 (defense-in-depth, deferred), the
MEDIUM IA/a11y items (M1/M2/M6/M8/M9/M10/M11/M12) and the LOW list.

### Original findings (6 parallel auditors + spot-verified) — kept for context
## FULL-PROJECT AUDIT (2026-06-16) — original list
Comprehensive classroom/intuitiveness/bug/loophole audit. ✅=code-verified by me, ◦=reported by auditor (high-confidence).
**CRITICAL (security/safeguarding — before any wider rollout):**
- ✅ **C1 Anyone can self-register as a TEACHER.** `worker.js:132` `role = b.role==='teacher'?'teacher':'student'` — no gate.
  Teacher role unlocks class rosters (pupils' REAL NAMES), `/class/cards` (plaintext pwds), `/class/bulk`. Fix: gate teacher
  signup behind an org secret/invite code; default everyone to student.
- ✅ **C2 Plaintext pupil passwords.** `pwPlain` stored in KV + returned to the "teacher" (`worker.js:396`, `/class/cards`).
  With C1 = trivial credential theft of children's accounts. Fix: don't persist cleartext (one-time codes + forced reset).
**HIGH (data loss / broken core features):**
- ✅ **H1 GATE tile destroyed on load/share/page-dup.** `T.GATE=31` (L1912) but `sanitizeGrid` clamps `v<=30` (L6508) →
  every gate → EMPTY in `cleanLevel`/`applyPayload`/`dupLevel`. **1-char fix: `<=31`.**
- ✅ **H2 Undo/redo drops 7 of 9 tile config maps.** `snapState`/`restoreState` (L6305-6306) only keep grid/water/mover/
  enemy; door/key/sign/chest/tele/button/gate configs desync on undo. Fix: snapshot all *Cfg (mirror `snapLevel`).
- ✅ **H3 Silent save failure + false success.** `setSaves` (no try/catch) + `autoSaveDraft` (empty catch) write image-heavy
  payloads with no quota handling, yet the "Game saved!" toast fires unconditionally (L2138). On full shared iPads kids lose
  work while told it saved. Also the hard **12-save cap** (`slice(0,12)`) silently deletes the oldest game. Fix: try/catch +
  real "couldn't save / storage full" message; warn at the cap.
- ◦ **H4 Stage clones are dead to broadcasts AND clicks.** `stBroadcast`/`st_broadcast_wait` only iterate `stRecvHats` (orig
  sprites); `stageFireClick`/`stageSpriteAt` only scan `stageState.sprites` — `stClones` excluded. Breaks the core "spawn
  clones, broadcast go / click target" pattern. Fix: include `stClones` (keyed by `_src`) in broadcast + click hit-test.
- ✅ **H5 KS1 `forever` can freeze the tab.** `ks1RunSeq` forever (L3743) only `yield 0`s when body is EMPTY; a body of only
  instant blocks (say/grow/home/show) never yields → synchronous spin. Stage's `st_forever` (L3486) always `yield 0`s after
  the body — KS1 should match. Fix: unconditional `yield 0` each iteration.
- ✅ **H6 Turtle divide-by-zero hangs.** `turtleTerm` (L2853) raw `a/b`; `fd 10/0`→Infinity→step-count Infinity (caps at 6M,
  multi-sec hang); `0/0`→NaN→silent. Fix: guard `/` (friendly "can't divide by zero") + non-finite guard in `turtleMove`.
- ◦ **H7 Short class codes + open join = cross-class PII.** 4-char codes; any signed-in account can `/class/join` any code,
  then `/class/mine` exposes classmates' real names. Fix: longer codes + rate-limit/approve joins; default to display names.
- ◦ **H8 Offline share-by-link can't share image-heavy Stage** (`copyShareLink` aborts >7000 chars). Known Coding-League gap —
  the cloud short-link must be the only path; clearer offline message. (Already flagged in Share-links notes.)
**MEDIUM (intuitiveness / UX / a11y / perf / data-loss traps):**
- ◦ M1 Single `bap_autosave` draft + every `startNew*` calls `clearDirty()` with no "unsaved work?" guard → silent draft loss.
- ◦ M2 Save vs Cloud vs Share vs hand-in = 4 overlapping concepts; non-technical teachers can't tell which persists/sends.
- ◦ M3 KS1 **Ideas gallery OVERWRITES** the child's whole program (`s.ks1=JSON.parse(idea)`, no confirm) — append/confirm.
- ◦ M4 KS1 **speed chip renders BLANK** (`ks1SpeedChip` `SP=['','','']` — emoji stripped, never replaced with `ksvg`).
- ✅ M5 **Read-aloud is wrongly KS1-only** (`speak()` `if(keyStage!=='ks1')return`) though the a11y toggle is app-wide.
- ◦ M6 Stage `drawStage()` runs at 60fps even when idle/stopped (battery/jank on Chromebooks) — dirty-flag it.
- ✅ M7 Stage **stop doesn't reset costume/`_z`/effects** (start/stop snapshot only x/y/dir/visible/size) — non-Scratch.
- ◦ M8 Demos force KS2 (`setKeyStage('ks2')`) — a KS1 teacher previewing lands in the wrong palette unlabelled.
- ◦ M9 **Platformer editor has no portrait/responsive layout** (only stage/turtle/3d got it) — iPad-portrait cramped.
- ◦ M10 Public unauthenticated `/share` (no rate limit); sessions NOT revoked on password change (120-day tokens on shared
  devices). Mic capture (KS1 record, micro:bit mic) gated only by the browser prompt; recordings flow into cloud/collab.
- ◦ M11 Native `prompt()/confirm()/alert()` for kid flows (ugly, un-translatable, mis-tap on tablets, jargon copy).
- ◦ M12 No ARIA/roles/focus-trap/keyboard nav; many controls are `<div onclick>`; colour-only meaning (KS1 msg colours).
**LOW:** turtle `random` binds too tight (precedence); recursion-cap message misleading; no confirm on KS1 char/page delete
(single ✕ tap); blank save thumbnails for stage/turtle/3d; loose-vs-numeric `=` differs between `st_compare` and
`logic_compare`; `st_say...for N secs` bubble visible ~half the time; teacher `/project/save` to own class sets `handedIn`;
sub-44px tap targets on delete chips; legacy `?lvl=` decode fails silently.
**Overall:** platformer happy-path is solid & well-defended; risk concentrates at (a) cloud/teacher provisioning security,
(b) silent data loss (GATE tile, undo configs, quota), (c) the multi-engine UIs the onboarding never explains, (d) two real
freeze/hang vectors (KS1 forever, turtle ÷0). Most bugs are small, localized fixes; the security ones need a product decision.

## Teacher↔student workflow — ALL BUGS FIXED & re-verified (2026-06-16, app 2026.08.13, worker now v9 — NEEDS REDEPLOY)
Fixes for the QA findings below, all re-verified by re-running the simulation (mock updated to worker v8):
- **Hand-in clarity (loophole #1):** `cloudSaveFlow` reworked — when the open game is class work (`cloudProjectClass` set),
  the primary action is a gold **"Hand in to <class>"** button; the fork path is relabelled **"Save a private copy — your
  teacher will NOT see this"**. When it's own work, classes show as gold "Hand in to <class> — your teacher will see it".
- **Template vs hand-in vs untouched (worker v8):** `/project/save` now sets `handedIn:true`+`handedInAt` and CLEARS
  `fromTeacher` whenever a pupil saves to a class. `cloudTeacherPupil` shows "✓ handed in <date>" / "not started yet — your
  template"; the roster per-pupil line shows "N handed in · M not started"; handed-in sorted first.
- **Re-assign dedup (worker v8):** `/class/assign` updates an existing un-handed-in template of the same title instead of
  adding a duplicate (a pupil who already handed in gets a fresh copy so their submission isn't clobbered).
- **Student inbox badge:** `cloudMyGames` shows "⭐ NEW — from your teacher" for `fromTeacher && !handedIn`, "handed in to
  <class>" once submitted, else "class <code>"/"my own".
- **VERIFIED:** all 3 project types round-trip + hand-in clears fromTeacher/sets handedIn; teacher sees handedIn; re-assign
  gives 1 copy; not-started shows correctly; save dialog renders the gold hand-in primary (screenshotted). **ACTION FOR ORG:
  redeploy the Worker (`cd cloud && npx wrangler deploy`) — handedIn status + dedup need worker v8.** (App save-flow clarity +
  badge work app-only, but handedIn flags come from the worker.) `customBg.top` finding withdrawn (false positive).

### Original findings (kept for context)
## Teacher↔student workflow QA — BUGS FOUND (2026-06-16) — simulated all project types
Drove the full **teacher builds template → gives to class → student opens/edits → hands in → teacher opens** loop for
platformer/stage/turtle via a faithful in-browser mock of `cloud/worker.js` calling the REAL app fns (`cloudDoSave`,
`cloudOpenProject`, `cloudTeacherAssignProject`, `buildPayload`/`applyPayload`). 3D excluded (parked). **The happy path
works** — data (incl. both teacher's and student's edits) round-trips correctly for all three types, projectType preserved.
Issues to fix, by severity:
- **HIGH — "Save → My own work" silently fails to hand in.** A student opens the teacher's template (its copy is tagged
  `class:CODE`), edits, then taps **My own work** (the first/default Save button). `cloudDoSave(null)`: `classCode(null)!==
  cloudProjectClass(CODE)` → `cloudProjectId=null` → a NEW private project (`class:null`) holds their work; the ORIGINAL
  template copy (still `class:CODE`, untouched) is all the teacher sees in the roster. Student thinks they handed in; teacher
  sees a blank template. **Verified.** Fix idea: when the open project is `fromTeacher`/class-tagged, make the hand-in path
  obvious (a "Hand in to <class>" button), and/or warn when saving class work to "my own".
- **HIGH/MED — Teacher cannot tell template from hand-in from untouched.** `/class/assign` stamps each pupil's copy
  `fromTeacher:true` + title="<template>"; `/project/save` (hand-in) reuses that same id and **never clears `fromTeacher`
  or changes the title**. So in `/class/roster` (which returns every project where `class===code`), a finished hand-in, an
  untouched template, and a never-opened template all look identical (same title, `fromTeacher:true`). No "done?" signal.
  **Verified all 3 types.** Fix idea: clear `fromTeacher` (or set `handedIn:true`+timestamp) on student save; show status in
  `cloudTeacherPupil`/roster; consider titling hand-ins with the pupil name.
- **(NOT A BUG — withdrawn) `customBg.top` "loss"** was a false alarm: my test markers used invalid hex (`#TEA000` etc.,
  T/O/P/Z aren't hex digits) so `safeColor` (applyPayload L6522) correctly rejected them. Valid hex round-trips fine.
- **MED — re-assigning piles up duplicates.** `/class/assign` always `newId()`+`unshift` with no dedup, so giving the same
  template twice leaves each pupil TWO identical `fromTeacher` copies (and the roster can't tell which is the submission).
  Fix idea: dedup by (title,fromTeacher) per class on re-assign, or warn.
- **LOW/UX — assigned work is buried + unlabelled.** Students find teacher work only inside "My games" tagged with the class
  CODE (`cloudMyGames` tag = code or "my own"); there's no "From your teacher / Class work" area or badge, and no "new!"
  marker. Add a clear inbox/badge.
- **LOW — image-heavy templates multiply storage.** `/class/assign` stores a FULL payload copy per pupil; a Stage template
  with painted costumes × 30 pupils is large and can hit `MAX_PAYLOAD` (413). Note for capacity; templates are snapshots
  (no live link — editing the template later doesn't update already-assigned copies; expected but worth documenting to staff).
- **Confirmed OK:** payload round-trips per type incl. projectType; teacher-only `/project/load` of pupil work enforced
  (students get "Not allowed"); save-to-unjoined-class blocked server-side; the new device-save overwrite + draft re-link.

## Collaborate by picking classmates (worker v7) — DONE & verified (needs worker redeploy)
Students can pick **up to 5 classmates** (across one or more of their classes) to live-collaborate, seeing each by
**display name + real name**.
- **Backend (`cloud/worker.js` → v7):** (1) `POST /class/mine {token}` → `{classes:[{code,name,members:[{uid,displayName,
  realName,isMe}]}]}` — student-accessible, only the requester's own classes (privacy: classmates' real names ARE
  returned, by design for picking). (2) `POST /collab/invite` now also accepts `uids:[...]` (validated `[a-z0-9]+`,
  legacy `displayName` still works), capping total invited at **5 others**.
- **App:** `sh-collab` → `collabStart()` → `openCollabPicker()` (in `#cloud-modal`): fetches `/class/mine`, shows a class
  `<select>` + checkbox rows (`.cp-row` display-name bold + real-name gold), tracks `_collabSel` (uid set, max 5) ACROSS
  class switches, then `collabStartWith(uids)` → `/collab/start` → `/collab/invite{uids}` → `collabConnect` → `collabInviteView`
  (still lets you add more by display name). `collabStartQuick()` = the old no-class fallback. **Graceful fallback:** if
  `/class/mine` errors (e.g. old worker still deployed) or you're in no class with others, it shows the quick start-a-game
  + invite-by-name path, so Collaborate never dead-ends.
- **Verified in-browser (mocked cloud):** picker renders class dropdown + classmates (display+real name); select/caps at 5;
  selection persists across class switch; Start fires `/collab/start` then `/collab/invite{uids:[...]}` then connect.
- **ACTION FOR THE ORG:** redeploy the Worker (`cd cloud && npx wrangler deploy`) — the app feature needs v7 endpoints.

## Teacher bulk pupils + login cards (worker v6) — DONE & verified
- **Classes already work for Stage** (hand-in/teacher-view are payload-based; nothing project-type-specific).
- **Backend (`cloud/worker.js` v6):** `POST /class/bulk {token,code,students:[{realName,displayName,password}]}`
  (teacher-owns; creates accounts, skips bad rows <3-char handle / <4-char pw, adds existing handles to the class)
  · `POST /class/cards {token,code}` → `{className,code,students:[{realName,displayName,password|null}]}` ·
  `POST /class/reset {token,code,uid,password}`. **`pwPlain`** (plaintext) is stored ONLY for teacher-bulk-created
  accounts so cards stay current; `/password` updates it on change; returned ONLY to the owning teacher. Self-signup
  accounts have no `pwPlain` (card shows "set their own").
- **App (teacher class roster view `cloudTeacherRoster`):** 👥 Add pupils (CSV) → `teacherBulkCSV`→`parseStudentCSV`
  (`_splitCSVLine` handles quotes/commas, skips a header row) → `teacherBulkConfirm` (preview + POST `/class/bulk`).
  🪪 Login cards → `teacherPrintCards` (POST `/class/cards` → printable card grid via `doPrint`).
- **Verified:** CSV parse (header + quoted comma + bad row), bulk create, cards, and **card auto-updates when a
  pupil changes their password**. Privacy note: plaintext pupil passwords are a deliberate primary-school tradeoff,
  teacher-only.

## Deletes everywhere + Stage-collab join fix (app 2026.07.17, worker v6)
- **Stage collab JOIN BUG fixed:** the `init` handler only called `switchMode('build')` when `mode!=='build'`, so
  a fresh joiner (already in build) never entered the Stage UI for a stage doc (looked like platformer until they
  tapped Code). Now: for a stage doc it calls `enterStageUI()` explicitly. Verified by simulating the init.
- **Delete options:** Collaborations now have a 🗑️ remove (backend `POST /collab/remove` — owner deletes for
  everyone + unlinks invited; member just leaves). Device/home saves got a `.save-del-btn` (filters `bap_saves`
  by `id`). Personal cloud + class work were already deletable via `cloudMyGames` → `/project/delete`.

## Cloud save (optional backend) — ACCOUNT model (v3)
- **Backend:** `/Users/charlie/cloud/worker.js` (Cloudflare Worker + KV) + `cloud/README.md`.
  Deployed by the org at `CLOUD_URL` (currently `codejump-cloud.primarycodingleague.workers.dev`).
- **Model:** every user is an **account** = unique display name + password (SHA-256) + real name + role
  (`student`/`teacher`). Login returns a **session token** (`session:<token>` in KV); the app stores it in
  `localStorage['bap_cloud_token']` and calls `/me` on load to restore. KV keys: `handle:<lower>→uid`,
  `user:<uid>`, `session:<token>`, `class:<code>` (owner uid + roster of uids), `proj:<uid>:<id>`.
- **Rules enforced server-side:** only teachers create classes / read their class roster; students self-join
  by code; a project can only be saved to a class the user has joined; teachers can only open work handed
  into a class they own.
- **App side:** cloud UI is JS-rendered in `#cloud-modal` (the big cloud module near `let CLOUD_URL`). Only
  signed-in users can cloud-save; the **Teacher Hub (`openTeacherHubGated`, from `#h-setup-class`; the header For teachers button was removed 5 Oct 2026) is gated to teacher accounts** when cloud is on.
- If the Worker API changes, the app **must be re-deployed AND the Worker re-pasted/deployed** — they share a contract.
- **Save = OVERWRITE, not duplicate (fixed 2026-06-16, app 2026.08.11):** device save (`saveCurrentLevel`) used to assign
  a fresh `Date.now()` id every time → a new home-tile each save. Now a `curSaveId` global tracks the slot you're editing:
  `loadSaveData` sets it; `saveCurrentLevel` overwrites that slot (keeps its name, no re-prompt) when set, else prompts a
  name + creates one. The 5 "fresh project" spots (`startNewProject/Stage/Turtle/3D` + `applyPayload`) reset `curSaveId=null`
  (same snippet that nulls `cloudProjectId`). **Cross-reload:** `autoSaveDraft` now stores a `link:{save,cloud,title,cls}`
  in `bap_autosave`; the resume-pill handler re-applies it after `applyPayload`, so resuming a draft re-links it to its
  device/cloud slot and Save overwrites. Cloud in-session overwrite already worked via `cloudProjectId`.
- **Teacher: GIVE a saved game to a class by PICKING it (was free-text only):** the class roster's `cr-send` button
  ("Give a game to this class") now opens `cloudTeacherSendChooser(code)` → lists the teacher's own `cloudMe.projects`;
  selecting one → `cloudTeacherAssignProject` loads its payload via `/project/load` and `/class/assign`s it (title from the
  project). A "send the game I'm building right now" fallback (`cloudTeacherAssignCurrent`) is kept. No worker change needed.

## Live collaboration (Durable Objects) — Phase 1 backend done, Phase 2 client pending
- **Backend (in `cloud/worker.js`, v4):** a Durable Object class **`Room`** (one live session per
  collaboration; up to 6 editors; relays `op`/`cursor`/`snapshot`, tracks presence). Worker routes
  `GET /room/<roomId>?token=` (WebSocket) to the DO after auth, and has KV endpoints
  `/collab/start|invite|list|info`. Users gained a `collabs:[roomId]` field. Deploy needs a DO
  **binding `ROOMS` → class `Room`** + a migration — see `cloud/COLLAB.md`.
- **Tile sync model:** last-write-wins per cell (op `{k:'cell',lvl,layer,r,c,t}`) + periodic full
  `snapshot` for everything else. **Single-page focus for v1.**
- **Phase 2 DONE & deployed:** Share → 🤝 Collaborate (`collabStart`→`/collab/start`+invite), ☁️ Cloud →
  🤝 Collaborations (`cloudCollabList`), the WS client (`collabConnect`/`collabOnMessage`), live cell-op
  emission from `paint()`, full-snapshot via `markDirty`→`collabSnapshotSoon`, presence bar (`updateCollabBar`)
  + live cursors (drawn in `drawBuild`). All collab hooks no-op when `!collabActive`, so the app is
  unchanged unless a room is active. Verified live against the deployed Durable Object.
- **Deploy:** the Worker is now deployed via **wrangler** (`cloud/wrangler.toml`, KV id + ROOMS DO +
  sqlite migration). Future backend changes: `cd cloud && npx wrangler deploy` (no more dashboard paste).

## Workflow conventions established with the user
- Verify changes in-browser (preview server + screenshots) before declaring done.
- Keep KS1 simple (game blocks only); KS2 gets full coding blocks + the interpreter.
- After changes, run a quick JS syntax check (extract `<script>` blocks, `node --check`).
- Always sync the deploy copy at the end.

## New address: codejump.co.uk (LIVE since 5 Oct 2026, CJ_VERSION 2026.10.05.2; worker v15; Charlie confirmed both addresses work)
- Domain bought at GoDaddy; DNS there points the apex at GitHub Pages (A 185.199.108–111.153, AAAA 2606:50c0:8000–8003::153) and
  `www` CNAME → primarycodingleague.github.io. `CNAME` = `codejump.co.uk`.
- `CANONICAL_URL` (share links) = `https://codejump.co.uk/`; the downloaded-file fallbacks in `homeAsset`/`critterBase`/`worldBase`
  point at codejump.co.uk too.
- **Old address** = repo `primarycodingleague/codejump-old-address` (GitHub Pages, custom domain codejump.primarycodingleague.co.uk):
  `index.html` = `404.html` = a redirect to the same path/query/hash on codejump.co.uk. On a device's first visit it POSTs every
  `bap_*`/`cj-*` localStorage key to the cloud (`/move`, worker v15 → one-time 24-hex code, KV `move:<code>`, 1-day TTL, deleted
  on read) and adds `?cjmove=<code>`; `cj_moved` stops it uploading twice. The app's `cjImportMove()` (after the start-up
  `cloudRefresh`) fetches it once, merges `bap_saves` by id, fills in other keys only if absent, adopts the sign-in token,
  strips `cjmove` with `window.history.replaceState` (the app's own `history` global is the undo stack!) and toasts.
- Downloaded playable files made before the move load engine files from the old address, which now only redirects, so a
  downloaded Critter Lab / 3D World file from before Oct 2026 needs downloading again.

## Curriculum by country — LIVE on main since 6 Oct 2026 (CJ_VERSION 2026.10.07; Charlie chose to launch before the PDF check)
- Teachers pick a country (`Curriculum` select in the lessons library + lesson detail + Teacher Hub, `cjCountrySelect`/`setCountry`;
  localStorage `cj_country`, first guess `cjGuessCountry()` from language/time zone). Countries: England, Scotland, Wales, Northern
  Ireland, Ireland, Cyprus, USA, Australia, New Zealand, Other. `CJ_COUNTRIES` (build-and-play.html) = names for age bands (`cjBand`)
  and school years (`cjYears` maps England "Years a–b": P(n+1), Grade n−1/K, Foundation/Year n−1, NZ Year n+1, Ireland classes) —
  the age chooser `#ks-modal` is relabelled by `applyCountryLabels()` (ks1/ks2/ks3 themselves don't change).
- Lessons store objective KEYS in `curriculum` (alg, debug1, predict, create1 / design, ssr, reason, data, safe); `lessons/curricula.js`
  (`CURRICULA`, `curriculumLinks(country, keys)`, re-exported by lessons.js) holds each country's official statements + code + source.
  Ireland has no computing strand (`none:true`, shows a note); Cyprus uses England's links (English-medium schools) with a note.
- **Accuracy:** non-England statements were confirmed only against search excerpts of the official documents (the official sites
  were unreachable from the sandbox; from-memory wording was left out). Check each against the source PDF before it goes live.
  CSTA released new 2026 PK–12 standards (July 2026); the app cites the 2017 codes. NZ's Technology curriculum is being replaced
  (required Years 0–8 from 2029). Tests: tests/lessons.test.mjs (every country links every lesson; switching country in the UI).

## Lesson PROGRESSION (7 Oct 2026, CJ_VERSION 2026.10.09; LIVE) — Charlie: a lesson for EVERY lab for Years 3–4 AND Years 5–6, progressive
- 20 lessons. Years 3–4 = sequence, repetition, events, debugging; Years 5–6 builds on the same lab's Years 3–4 lesson with selection,
  variables, procedures, fair testing, data. Never the same skill twice (objectives were checked side by side).
  | Lab | Years 3–4 | Years 5–6 |
  | Platformer | level-designers | code-the-rules |  · Stage | stage-animate | catch-the-stars (+ microbit-rps) |
  | Turtle | turtle-shapes | turtle-procedures |  · Critter | critter-builders | critter-engineers (fair test + results table) |
  | 3D | world-builders | obstacle-course |  · Robot | robot-storyteller | robot-quiz |  · AI | ai-happy-sad | teach-the-computer |
  | Train | train-snaps | smart-trains |  (+ KS1: cat-to-star, fix-the-dance, level-for-a-friend)
- New starters are built from **`lessons/builds/<id>.mjs`** (`makeArgs(ROOT)` in Node + `build(args)` in the page), loaded by
  make-starters.mjs automatically. Each new lesson's promised result is followed in tests/lessons.test.mjs (wrapped in its own block).
  Lesson tests open starters with `lessonOpenStarter(id)` NOT returned to Playwright (a big starter's promise can be garbage collected)
  then wait for `lessonActive.id`. tests/lib.mjs also hides `#promo-modal` (it pops up after a platformer game ends).
- Library: chips All / Years 1–2 / 3–4 / 5–6 (`lsBand`, country names via `cjYears`) / **Progression** (a lab × band table), a lab
  `<select id="ls-lab">`; sorted by band → `LS_LAB_ORDER` → file order; each lesson page has Before this / Next links (`lessonPathHTML`).
- Written by parallel agents (scratch folders, verified in the real app), merged + re-verified. Bugs they found, fixed: platformer KS2 code
  ignored if Play was pressed before Code (switchMode('play') now runs initBlockly when `_pendingXml`); platformer starter after a Stage
  kept the old picture (lessonOpenStarter → switchMode('build')); platformer Logic blocks black (base theme was the non-existent
  Themes.Dark → Classic); ⏰ emoji on "every N seconds"; Logo `setxy 50 -20` read as a subtraction (tokenizer `u-`); Train Lab challenge
  jobs hidden when it was the first project opened; Robot Lab Lesson card covered the answer box (now bottom-left).

## Ready-made lessons (5 Oct 2026, CJ_VERSION 2026.10.05.3)
- **What:** 8 complete, no-preparation computing lessons (KS1: Get the cat to the star, Fix the dance, Make a level for a friend;
  KS2: Shapes with repeat, Catch the stars, Rock paper scissors on a micro:bit, Critter engineers, 3D obstacle course). Each has a
  teacher plan (timed sections with what to say), objective + "I can" statements, England National Curriculum computing links,
  key words, what you need, support/stretch, assessment, a **starter project** and **pupil steps**.
- **Files (lazy-loaded, not in the HTML):** `lessons/lessons.js` (the data: `LESSONS`, `lesson(id)`), `lessons/starters/<id>.json`
  (payloads) and `lessons/pics/<id>.jpg` (card pictures), both made by **`lessons/make-starters.mjs`** inside the real app
  (Playwright, uses tests/lib.mjs; `node lessons/make-starters.mjs [id]`). Re-run it if a starter or the payload format changes.
- **App:** `openLessons()` → `#lessons-modal` (library with KS filter → detail view: Open the starter / Give to my class
  (`/class/assign` with the starter payload) / Print lesson plan (`doPrint`)). Entry points: home teacher band `#h-lessons`, Teacher
  Hub panel `#th-lessons`. **Lesson card** `#lesson-guide`: `lessonActive={id,step}` travels in the payload (`lesson`), set by
  `lessonFromPayload` in `applyPayload` (not for live-room applies), cleared by every `startNew*`; Back/Next/Finish, read aloud
  (auto on Next in KS1 only), fold away (`.min`), drag by the gold header, hidden on the home screen/Teacher Hub. Default
  position per editor (CSS): Stage KS2 bottom-left over the code area, platformer top-right, others bottom-right.
- **Slides:** `SLIDES` in lessons.js (pupil-facing content + teacher `notes`, attached as `lesson.slides`); the host builds the deck
  with `lessonDeck(l)` = title · objective + "I can" · key words · the lesson's slides (`{use:'steps'}` = "Your turn", the Lesson-card
  steps) · "How did we do?". `lessonSlideHTML` renders a 16:9 slide sized in `cqw`, so one markup works on the board, in the
  Presenter view and in print. Presenter `#ls-present` (`lessonPresent(id)`, `lpGo`, keys ←/→/space/PageUp/PageDown/Home/End, N notes,
  F full screen, Esc; click/swipe) remembers the slide per lesson (`_lpPos`); **Presenter view** (`lpOpenPresenter`) = a same-origin
  `window.open` window (copies the page's CSS + icon sprite) with current/next slide, notes and a timer; keys there move both.
  **Print / PDF** (`lessonPrintSlides`) = `doPrint`, one slide per A4-landscape page (`@page lpslides`). Entry: "Present the slides" in a
  lesson's detail view.
- **Home "For teachers" section (reworked 5 Oct 2026):** heading + lede → dark "Ready-made lessons" panel (`#h-lessons` + a strip of 4
  lesson pictures `#h-lesson-strip`, filled by `homeLessonStrip()` from `HOME_LESSONS` when the section scrolls near; empty if
  lessons.js can't load) → cards: Your class in minutes (`#h-setup-class`), Critter Showdown (picture; `#h-showdown-lesson` opens the
  Critter engineers lesson), Teacher Guide (`#h-guide`). CSS `.hm-tl*`, `.hm-lcard`, `.hm-tcard*`, `.hm-tlist`.
- **Teacher Hub restyled (5 Oct 2026) to match the home page:** light paper page, ink top bar (`.th-bar`, Lazydog wordmark,
  `.th-chip` buttons), "Your classroom" heading (`#th-who` shows who is signed in), the dark lessons panel with EVERY lesson as a
  picture card (`#th-lesson-strip`, `thLessonStrip()`), then `.hm-tcard`s: classes (`#th-classes`, open a level file), Critter
  Showdown, Teacher Guide. The old Year 1/Year 2 toggle (did nothing) is gone. The Teacher Guide screen is a white `.th-paper`
  card with dark `#teacher .tg-doc` colours.
- **Tests:** `tests/lessons.test.mjs` (library, give/print, every starter opens with its card, card next/back/save/reopen, and
  each lesson's promised result: cat reaches the star, fixed dance comes home, if-touching scores, repeat 3 closes the triangle,
  shake picks 1–3 and shows the rock, Python version, Critter Motion-tab Opposite beat) + `tests/lessons-engines.test.mjs`
  (Critter starter 1.1 m → 2.9 m with both back feet on Opposite beat; 3D course shows "Finished!" at the finish).
- **Found while building (fixed):** reopening a Stage project loaded the top-level `blocklyXml` (the sprite on screen at save
  time) over sprite 0's code, so the next sprite switch overwrote sprite 0 — `applyPayload` now skips `blocklyXml` for Stage.
  Also learned: Opposite beat lives on a foot's **Motion** tab; `mb_show_number` only takes a fixed number (so the micro:bit
  lesson is rock-paper-scissors, not a step counter); 3D objects need a variable (Variables → Create variable) to get a name.
