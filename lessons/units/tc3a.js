// Sequencing sounds — a Stage Lab unit of six lessons for Year 3. See lessons/units/README.md. lessons.js merges it in.
// It follows the Teach Computing Curriculum unit "Year 3, Programming A: Sequencing sounds" lesson by lesson: the same
// order, the same learning objectives and the same kind of activity in each lesson, with a ready-made starter for each.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
//
// Our own story: THE HILLTOP BAND, animal musicians who rehearse in the village hall. Mabel the cat leads the band,
// Hobbs the bear plays the drum, Rollo the bunny plays guitar, Otto the dog and Pico the bird (flute) join in.
// 1 explore the Stage Lab · 2 commands have outcomes · 3 events and sequences · 4 order · 5 costumes and backdrops ·
// 6 project: the hall piano. Starters + answers: lessons/builds/tc3a/unit.mjs; test: tests/unit-tc3a.test.mjs.
const N = 'Sequencing sounds';
const TC = 'Programming A: Sequencing sounds';
const base = (m, tcTitle) => ({ unit: `${N} · Block 1 · Lesson ${m}`, ks: 'ks2', years: 'Year 3', minutes: 60, type: 'stage', tool: 'Stage Lab blocks',
  tc: { year: 3, unit: TC, lesson: m, title: tcTitle } });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class', 'Sound on (headphones help in a full room)'];

export const LESSONS = [
  {
    id: 'tc3a-1-meet', title: 'Meet the Hilltop Band', ...base(1, 'Introduction to Scratch'),
    summary: 'The first lesson in the Stage Lab. Pupils meet the Hilltop Band in the village hall and explore the screen: the stage, the sprites, the backdrop and the blocks. They run Mabel’s three scripts, change a number, and then build their first two scripts so the drum plays and Hobbs counts the band in.',
    objective: 'We are learning to explore a new programming environment.',
    success: ['I can point to the sprites and the backdrop in a project.', 'I can explain that each sprite has its own name, place, size and costume.', 'I can explain that commands are shown as blocks, and join blocks to make a script.'],
    curriculum: ['design', 'ssr'],
    words: [['sprite', 'a character or object on the stage that can have its own code'], ['backdrop', 'the picture behind the sprites'], ['stage', 'the part of the screen where the program plays'], ['block', 'one command, shown as a coloured shape you can drag'], ['script', 'blocks joined together under an event block'], ['attribute', 'something we can say about a sprite, like its name, place or size']],
    need: [...DEV],
    plan: [
      { min: 8, title: 'What do we know already?', html: '<p>Ask the class what programming they have done before: floor robots, picture blocks on a tablet. <b>Ask:</b> what is a command? What is a program? Explain that this half term they will program in CodeJump’s <b>Stage Lab</b>, where commands are coloured <b>blocks</b>.</p><p>Introduce the story: the Hilltop Band are animal musicians who rehearse in the village hall. The class will write the programs that make them play.</p>' },
      { min: 12, title: 'A tour of the screen', html: '<p>Open the starter on the board. Point to each part and name it: the <b>stage</b> (where the program plays), the <b>backdrop</b> (the village hall), the <b>sprites</b> (Mabel the cat, Hobbs the bear, the drum), the <b>sprite list</b> under the stage, the <b>blocks</b> in coloured groups on the left, and the space in the middle where scripts are built.</p><p>Click each sprite in the list. Show that each has its own <b>attributes</b> in the bar above the list: a name, an x and y place, a size. Click Mabel: she has three scripts. Click Hobbs: he has none yet. <b>Ask:</b> which sprite will do something when we press Run?</p>' },
      { min: 10, title: 'Explore Mabel', html: '<p>Pupils open the starter and follow the first four steps on the Lesson card. They press <b>Run</b>, press the <b>space</b> key and click Mabel, and say what each script does. They change the number in a <b>move</b> block and predict what will happen before pressing Run again.</p><p><b>Ask:</b> what colour are the blocks that start a script? What colour are the blocks that move a sprite?</p>' },
      { min: 20, title: 'First scripts', html: '<p>Model once: click the <b>Drum</b> in the sprite list, drag <b>when this sprite clicked</b> from Events, then join <b>play drum Snare drum for 0.25 beats</b> from Music underneath. Press Run and click the drum.</p><p>Pupils build the drum script, then give Hobbs a script: <b>when green flag clicked</b>, <b>say One, two, three, four! for 2 secs</b>. Common slips: building the script on the wrong sprite (check which sprite is highlighted in the list), and clicking the drum without pressing Run first.</p>' },
      { min: 10, title: 'Plenary', html: '<p>Show a pupil’s project. <b>Ask:</b> how many sprites are there? Which one has the most scripts? What is the backdrop? Play “point to it”: call out stage, sprite, backdrop, block, script and pupils point on their own screen.</p><p>Remind pupils how to save: press <b>Save</b> and give the project a name. If your class shares work online, agree the rules now: no personal details, kind comments only, and tell an adult if anything worries you. Next lesson: the band walk to their places.</p>' }
    ],
    support: 'Work in pairs with one device. Give a labelled screenshot of the screen (stage, sprite list, blocks) to keep beside the keyboard.',
    stretch: 'Give the drum a second script that starts with the space key and plays a different drum. Then make Mabel’s flag script longer so she walks all the way to Hobbs.',
    assess: ['Names the stage, the sprites and the backdrop', 'Describes a sprite by its attributes (name, place, size, costume)', 'Joins an event block and a command block into a script on the right sprite'],
    steps: [
      { t: 'Look around', d: 'Find the stage with the village hall on it. Find the three sprites in the sprite list under the stage: Mabel, Hobbs and Drum.' },
      { t: 'Press Run', d: 'Click Mabel in the sprite list. Press Run (the green button above the stage). Which of her scripts ran?' },
      { t: 'A key and a click', d: 'Press the space key. Then click Mabel on the stage. What does each script make her do?' },
      { t: 'Change a number', d: 'Press Stop. Change 100 to 50 in a “move” block. What do you think will happen? Press Run to check.' },
      { t: 'Code the drum', d: 'Click Drum in the sprite list. From Events drag “when this sprite clicked”. From Music join “play drum” under it.' },
      { t: 'Play it', d: 'Press Run, then click the drum on the stage. Can you hear it?' },
      { t: 'Count the band in', d: 'Click Hobbs. Build: “when green flag clicked” (Events), then “say … for 2 secs” (Looks). Type One, two, three, four!' },
      { t: 'Challenge', d: 'Give the drum another script that starts with the space key and plays a different drum.' }
    ]
  },
  {
    id: 'tc3a-2-places', title: 'Walk to your place', ...base(2, 'Programming sprites'),
    summary: 'Rollo the bunny and Otto the dog have to walk from the door to their mats before the rehearsal. Pupils follow a design, predict which blocks are needed, and program each sprite with motion blocks. They see that every command has one exact outcome.',
    objective: 'We are learning to identify that every command has an outcome.',
    success: ['I can build a program from a design, and I know each sprite follows only its own blocks.', 'I can predict which blocks will move a sprite to a place.', 'I can match each block to what it makes the sprite do.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['command', 'one instruction for the computer'], ['outcome', 'what happens when a command runs'], ['design', 'a plan of what the program should do'], ['predict', 'say what you think will happen before you try it'], ['motion', 'the blue blocks that move and turn a sprite'], ['steps', 'how far a sprite moves']],
    need: [...DEV, 'Whiteboards and pens for predictions'],
    plan: [
      { min: 8, title: 'Match the command', html: '<p>Write four commands on the board: <b>move 100 steps</b>, <b>turn right 90 degrees</b>, <b>wait 1 seconds</b>, <b>go to x … y …</b>. Act each one out with a pupil “sprite”. <b>Ask:</b> what is the outcome of each command? Stress that a command always does the same thing: no more, no less.</p>' },
      { min: 10, title: 'The design', html: '<p>Open the starter on the board. Show the design on the slide: <b>Rollo</b> walks to the blue mat, stopping for a second half way. <b>Otto</b> walks along the back of the hall, turns, and walks down to the red mat.</p><p>Press Run. Rollo stops short and Otto does not move. Click each sprite and read its script. <b>Ask:</b> why did Otto not move? (His script has no move block. Each sprite is controlled only by its own blocks.) Pupils predict on whiteboards how many steps Rollo needs.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. For Rollo they change and add blocks: <b>move 150 steps</b>, <b>wait 1 seconds</b>, <b>move 150 steps</b>. For Otto they build from the design: <b>move 500 steps</b>, <b>turn right 90 degrees</b>, <b>move 140 steps</b>, <b>turn left 90 degrees</b>.</p><p>Point out that when Otto turns, his picture turns too, so for a moment he looks as if he is lying on his side. The turn changes which way he will walk next. Pupils can also read his direction as a number in the bar above the sprite list.</p><p>Encourage “predict, then press Run”. Common slips: coding the wrong sprite, and forgetting that each press of Run starts again from the door because of the <b>go to</b> block.</p>' },
      { min: 10, title: 'New motion blocks', html: '<p>Pupils try other Motion blocks on either sprite: <b>turn left</b>, <b>change x by</b>, <b>glide</b>. For each one they tell a partner the outcome. Ask two pupils to show a block the class has not used yet.</p>' },
      { min: 5, title: 'Plenary', html: '<p>Hold up a block name; pupils show its outcome with a hand (forward, turn, pause). <b>Ask:</b> what would happen if Otto’s turn block were missing? Next lesson: the band start to play.</p>' }
    ],
    support: 'Give the design as a strip of pictures with the block for each picture underneath. Pupils build Rollo only, then Otto with a partner.',
    stretch: 'Make Rollo walk back to the door after a two second wait. Then send Otto to the red mat by a different route with the same number of blocks.',
    assess: ['Builds each sprite’s program from the design', 'Predicts the blocks and numbers needed before running', 'Explains the outcome of each motion block'],
    steps: [
      { t: 'Press Run', d: 'Press Run (the green button). Rollo stops before the blue mat. Otto does not move at all.' },
      { t: 'Predict', d: 'Click Rollo in the sprite list. The blue mat is 300 steps from the door. What will you change?' },
      { t: 'Walk, stop, walk', d: 'Change “move” to 150. From Control join “wait 1 seconds” under it. From Motion join another “move” and make it 150.' },
      { t: 'Test Rollo', d: 'Press Run. Does Rollo stop for a second, then finish on the blue mat?' },
      { t: 'Now Otto', d: 'Click Otto. Under his blocks join “move” and make it 500. Press Run. He walks along the back of the hall.' },
      { t: 'Turn and walk down', d: 'Join “turn right 90 degrees”, then “move” 140. Press Run. The turn changes which way he walks next.' },
      { t: 'Face the front', d: 'Join “turn left 90 degrees” at the end, so Otto is ready to walk to the right again. Is he on the red mat?' },
      { t: 'Challenge', d: 'Try a Motion block you have not used yet. Tell your partner its outcome.' }
    ]
  },
  {
    id: 'tc3a-3-start', title: 'Start the music', ...base(3, 'Sequences'),
    summary: 'The band are ready but nothing plays. The drum has blocks with no event on top, and Pico the bird has an event with no blocks under it. Pupils learn that a program needs a start, join commands into sequences, and start three scripts in three different ways: the green flag, a click and a key.',
    objective: 'We are learning to explain that a program has a start.',
    success: ['I can start a program in different ways.', 'I can join commands to make a sequence.', 'I can explain that sprites do exactly what their code says.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['event', 'something that starts a script, like the green flag, a click or a key'], ['sequence', 'commands joined together, run one after another'], ['script', 'a sequence with an event block on top'], ['run', 'make a program start'], ['design', 'a plan of what the program should do']],
    need: [...DEV, 'Whiteboards and pens'],
    plan: [
      { min: 8, title: 'Ready, steady…', html: '<p>Tell the class to clap a rhythm “when I say go”, then wait and say nothing. <b>Ask:</b> why has nobody clapped? Now give three different starts: a raised flag (or hand), a tap on a shoulder, a word. Different pupils start on different signals.</p><p>Link it: a script needs an <b>event</b> block on top to tell it when to start.</p>' },
      { min: 10, title: 'Why is it silent?', html: '<p>Open the starter on the board and press Run. Nothing plays. Click the <b>Drum</b>: four drum blocks are joined in a <b>sequence</b>, but there is no event on top. Click <b>Pico</b>: there is an event (“when this sprite clicked”) and four loose blocks that are not joined to it.</p><p><b>Ask:</b> what does each sprite need? Show how blocks snap together and how to pull them apart (drag the lower block away). Stress that the computer does exactly what the code says: loose blocks never run.</p>' },
      { min: 10, title: 'Design', html: '<p>Share the design on the slide: the drum plays its beat when the <b>green flag</b> is clicked; Pico plays three flute notes when Pico is <b>clicked</b>; Mabel says Bravo when the <b>space key</b> is pressed. Pupils write on whiteboards which event block each sprite needs.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. Drum: add <b>when green flag clicked</b> on top. Pico: join <b>set instrument to Flute</b> and the three notes under the event, lowest note first. Mabel: build a whole script from nothing: <b>when space key pressed</b>, <b>say Bravo, Hilltop Band! for 2 secs</b>, <b>next costume</b>.</p><p>Remind pupils to press Run first: clicks and keys only work while the program is running. Common slips: an event block under the other blocks (it must be on top), and a gap between two blocks.</p>' },
      { min: 7, title: 'Plenary', html: '<p>Three pupils each show one script and say how it starts. <b>Ask:</b> what happens to a block that is not joined to an event? What happens if you change which event is on top? Next lesson: does the order of the blocks matter?</p>' }
    ],
    support: 'Give the three finished scripts as pictures. Pupils match each picture to the right sprite and copy it.',
    stretch: 'Give the drum a second script that starts with a different event and plays a different beat. Add one more note to Pico’s tune and choose where in the sequence it sounds best.',
    assess: ['Starts scripts with the green flag, a click and a key', 'Joins commands into one connected sequence', 'Explains why loose blocks or blocks with no event do not run'],
    steps: [
      { t: 'Press Run', d: 'Press Run (the green button). Silence! Click Drum in the sprite list and look at its blocks. What is missing?' },
      { t: 'Give the drum a start', d: 'From Events drag “when green flag clicked” and join it on top of the drum blocks. Press Run and listen.' },
      { t: 'Look at Pico', d: 'Click Pico. There is an event block, but the other blocks are loose. Loose blocks do not run.' },
      { t: 'Make a sequence', d: 'Join “set instrument to Flute” under the event. Then join the three notes: C (72), E (76), G (79).' },
      { t: 'Click to play', d: 'Press Run, then click Pico on the stage. Do you hear three flute notes?' },
      { t: 'A key for Mabel', d: 'Click Mabel. Build: “when space key pressed” (Events), “say … for 2 secs” (Looks), “next costume” (Looks). Type Bravo, Hilltop Band!' },
      { t: 'Test all three', d: 'Press Run. Then click Pico and press space. Three scripts, three different starts!' },
      { t: 'Challenge', d: 'Give the drum a second script with a different event and a different beat.' }
    ]
  },
  {
    id: 'tc3a-4-order', title: 'Notes in order', ...base(4, 'Ordering commands'),
    summary: 'The xylophone should play five notes going up like steps, but they come out in a muddle. Pupils learn that a sequence runs in order from top to bottom, put the notes in the right order, and build the guitar’s doorbell tune from a design. They also find commands whose order does not matter.',
    objective: 'We are learning to recognise that a sequence of commands has an order.',
    success: ['I can explain what a sequence is.', 'I can join sound commands together.', 'I can put notes in order to make a tune.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['sequence', 'commands joined together, run one after another from top to bottom'], ['order', 'which command comes first, next and last'], ['note', 'one musical sound, high or low'], ['instrument', 'the thing that makes the sound, like a guitar or a flute'], ['tune', 'notes played in an order']],
    need: [...DEV, 'Five note cards (C, D, E, F, G) to hold up, or chime bars if you have them'],
    plan: [
      { min: 8, title: 'Does order matter?', html: '<p>Give two everyday examples. Socks then shoes: order matters. Hat then scarf: either way works. Pupils suggest more of each kind.</p><p>Five pupils hold the note cards C D E F G in a line and the class sings up the steps. Muddle the line and sing again. <b>Ask:</b> same notes, so why does it sound different?</p>' },
      { min: 10, title: 'Read the sequence', html: '<p>Open the starter on the board. Mabel shows the design: <b>Up the steps: C D E F G</b>. Click the <b>Xylophone</b> and read its script from top to bottom with the class, pointing to each block. Press Run. <b>Ask:</b> which block ran first? Which notes are in the wrong place?</p><p>Show how to move one block: drag it out (the blocks below come with it), put the rest back, then drop the block where it belongs.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. First they order the xylophone’s notes: 60, 62, 64, 65, 67. Then they click the <b>Guitar</b> and build its doorbell tune from the design on the slide: <b>set instrument to Guitar</b>, then G (67), E (64), Middle C (60), all under <b>when this sprite clicked</b>.</p><p><b>Ask as you go:</b> what happens if “set instrument” is at the bottom instead of the top? (The notes have already played on the piano.) Pupils try it and put it back. Then ask: Mabel says a line and changes costume. Does it matter which of those comes first?</p>' },
      { min: 10, title: 'My own tune', html: '<p>Pupils write a five note tune on a whiteboard as a design (letters or numbers), then change the xylophone script to match and play it to a partner. The partner checks the code against the design.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> what is a sequence? Give one example where order matters and one where it does not. Next lesson: the band get ready to look good as well as sound good.</p>' }
    ],
    support: 'Give the five notes as numbered cards to lay in order on the table first, then match the blocks to the cards.',
    stretch: 'Make the xylophone go up the steps and then back down again. Use “rest for … beats” (Music) to put a gap in the guitar tune.',
    assess: ['Explains that a sequence runs in order from top to bottom', 'Combines several sound commands in one script', 'Orders notes to match a design and checks by listening'],
    steps: [
      { t: 'Listen', d: 'Press Run (the green button). Mabel shows the design: C D E F G, going up like steps. Does the xylophone play that?' },
      { t: 'Read the script', d: 'Click Xylophone in the sprite list. Read the notes from top to bottom. The numbers should go up: 60, 62, 64, 65, 67.' },
      { t: 'Put them in order', d: 'Drag the notes apart and join them again in the right order under “set instrument”. Lowest number first.' },
      { t: 'Test it', d: 'Press Run. Do the notes climb up the steps now?' },
      { t: 'The guitar’s doorbell', d: 'Click Guitar. Under “when this sprite clicked” join “set instrument to Guitar” first, then the notes G (67), E (64), Middle C (60).' },
      { t: 'Ring it', d: 'Press Run, then click the guitar. Ding, dong, dong! The notes go down this time.' },
      { t: 'Does order matter?', d: 'Move “set instrument” to the bottom and click the guitar again. What changed? Put it back on top.' },
      { t: 'Challenge', d: 'Write your own five note tune on paper. Then change the xylophone to play it.' }
    ]
  },
  {
    id: 'tc3a-5-looks', title: 'Dress rehearsal', ...base(5, 'Looking good'),
    summary: 'It is the dress rehearsal, so the band must look good as well as sound good. Pupils use costumes to change how a sprite looks and backdrops to change the stage, then build sequences that mix looks, motion and sound. They finish by making their own design choices for the artwork.',
    objective: 'We are learning to change the appearance of a project.',
    success: ['I can build a sequence of commands that mixes looks, motion and sound.', 'I can decide what each sprite in a program will do.', 'I can make design choices for my artwork.'],
    curriculum: ['design', 'ssr'],
    words: [['costume', 'one of the pictures a sprite can wear'], ['backdrop', 'the picture behind the sprites'], ['appearance', 'how something looks'], ['sequence', 'commands joined together, run one after another'], ['design', 'a plan of what the program should look like and do']],
    need: [...DEV, 'A design sheet per pair: a table with a row for each sprite (what it looks like, what it does)'],
    plan: [
      { min: 7, title: 'Two pictures', html: '<p>Show two drawings of a drum: one still, one with lines jumping off the skin. Flip between them quickly. <b>Ask:</b> what does it look like the drum is doing? Explain that a sprite can have more than one picture, called <b>costumes</b>, and a program can swap them.</p>' },
      { min: 10, title: 'Costumes and backdrops', html: '<p>Open the starter on the board. Press Run and click the light, the drum and Rollo. Each one has the same tiny script: <b>when this sprite clicked</b>, <b>next costume</b>. Click the <b>Costume</b> button to show a sprite’s costumes and the <b>Backdrops</b> button to show the two backdrops: the village hall and the concert.</p><p><b>Ask:</b> the light changes, but the hall stays the same. Which block could change the hall when the light comes on? (Looks: <b>next backdrop</b>.)</p>' },
      { min: 20, title: 'Build the sequences', html: '<p>Pupils follow the Lesson card. Light: add <b>next backdrop</b>. Drum: add <b>play drum</b> and a second <b>next costume</b>, so it flashes and goes back. Rollo: make one longer sequence that mixes all three kinds of block: <b>set instrument to Guitar</b>, <b>next costume</b>, <b>move 40 steps</b>, <b>play note</b>, and the same three again with a different note.</p><p>Common slip: only one “next costume” on the drum, so it stays on the “hit” picture after the first click.</p>' },
      { min: 18, title: 'Make it yours', html: '<p>Pairs fill in the design sheet: for each sprite, what will it look like and what will it do? Then they make it. They can change a costume’s colour with the <b>Costume</b> button, paint on it, or choose or paint a backdrop of their own with <b>Backdrops</b>. Keep the code working after every change.</p>' },
      { min: 5, title: 'Plenary', html: '<p>Gallery walk: half the class show, half visit, then swap. <b>Ask:</b> which design choice are you proudest of? Which blocks changed how your project looks? Next lesson: the project, a piano for the hall.</p>' }
    ],
    support: 'Do the light and the drum only. Give the Rollo sequence as a picture to copy if there is time.',
    stretch: 'Add a third backdrop and a sprite that changes to it when the space key is pressed. Make the light’s script also play a sound.',
    assess: ['Builds a sequence that combines looks, motion and sound', 'Decides and records what each sprite will do', 'Makes and explains design choices for costumes and backdrops'],
    steps: [
      { t: 'Click everything', d: 'Press Run (the green button). Click the light, the drum and Rollo. Each one changes costume.' },
      { t: 'Lights and scenery', d: 'Click Light in the sprite list. From Looks join “next backdrop” under “next costume”. Press Run and click the light.' },
      { t: 'A drum that flashes', d: 'Click Drum. Under “next costume” join “play drum” (Music), then another “next costume” (Looks). Press Run and click it.' },
      { t: 'Rollo’s sequence', d: 'Click Rollo. From Music join “set instrument to Guitar” right under the event. After “next costume” join “move” (make it 40) and “play note”.' },
      { t: 'Twice', d: 'Join the same three again: “next costume”, “move” 40, “play note”. Choose a different note this time.' },
      { t: 'Test it', d: 'Press Run and click Rollo. He should step, play, step, play. Fix one thing at a time.' },
      { t: 'Make it yours', d: 'Press Costume to change a sprite’s colour or paint on it. Press Backdrops to choose or paint a new backdrop.' },
      { t: 'Challenge', d: 'Add a third backdrop and a script that changes to it when a key is pressed.' }
    ]
  },
  {
    id: 'tc3a-6-piano', title: 'Project: the hall piano', ...base(6, 'Making an instrument'),
    summary: 'The unit project. The village hall has a new piano with seven keys, but only two of them work. Pupils read the task, name the objects they need, match the task to a design, and then code every key so it plays its own note and lights up. They test each key, add a tune and perform.',
    objective: 'We are learning to create a project from a task description.',
    success: ['I can name the objects my project needs.', 'I can match the task description to a design.', 'I can turn my algorithm into code and test it.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['task', 'what the project is for'], ['design', 'a plan of the objects and what each one does'], ['algorithm', 'the exact steps, in order'], ['code', 'the algorithm built with blocks'], ['test', 'run it to check it does what the design says'], ['sequence', 'commands joined together, run one after another']],
    need: [...DEV, 'A design sheet per pair: a table with a row for each key (object, event, note, what you see)'],
    plan: [
      { min: 8, title: 'The task', html: '<p>Read the task together: <i>The Hilltop Band need a piano. It has seven keys: C, D, E, F, G, A and B. When you press a letter on the keyboard, the matching key plays its note and lights up.</i></p><p><b>Ask:</b> what objects do we need? (Seven key sprites and a backdrop.) What should each one do? Share the <b>success criteria</b>: all seven keys start with an event and play a note; every key plays its own note; every key changes how it looks while it plays; one script plays a tune of four or more notes.</p>' },
      { min: 10, title: 'From task to design', html: '<p>Open the starter on the board. Press Run and press <b>C</b> and <b>D</b> on the keyboard: those two keys work. Click <b>Key C</b> in the sprite list and read its algorithm aloud: when the C key is pressed, change costume, play note 60, change costume back.</p><p>Pairs fill in the design sheet for the other five keys: which keyboard letter, which note number (E 64, F 65, G 67, A 69, B 71), what you will see.</p>' },
      { min: 27, title: 'Build and test', html: '<p>Pupils follow the Lesson card and code one key at a time, pressing Run and testing after each. Show a time saver: a block can be copied from one sprite to another. Click a block in a finished script, press <b>Ctrl+C</b>, click the next key in the sprite list and press <b>Ctrl+V</b>. It copies one block at a time, so the blocks still have to be joined in order, and the letter and the note changed. Pupils who prefer can drag each block from the groups on the left.</p><p>Common bugs: two keys with the same letter or the same note after copying; code pasted onto the wrong sprite; only one “next costume”, so a key stays lit. Pupils tick each row of the design sheet when the key passes its test.</p>' },
      { min: 10, title: 'A tune and a concert', html: '<p>Pupils give Mabel a script that plays a tune of four or more notes, started by the space key or the green flag. Then pairs play their piano for another pair, who check the four success criteria.</p>' },
      { min: 5, title: 'Plenary', html: '<p>Look back over the unit: sprites and backdrops, commands and outcomes, events, sequences and order, costumes. <b>Ask:</b> how did the design help you while you coded? What did testing find? Pupils rate themselves against the “I can” statements.</p>' }
    ],
    support: 'Code three more keys (E, F and G) instead of five, with the note numbers written on a card. Keep a picture of Key C’s script beside the keyboard to copy from.',
    stretch: 'Give every key a second script so it also plays when it is clicked. Use “set instrument” to turn the piano into an organ or a marimba, and add a drum sprite with its own key.',
    assess: ['Names the objects needed and says what each will do', 'Records a design that matches the task', 'Implements the design as code for every key', 'Tests each key and fixes what does not match the design'],
    steps: [
      { t: 'Read the task', d: 'The hall piano has seven keys. Each key must play its own note and light up when you press its letter.' },
      { t: 'Try it', d: 'Press Run (the green button). Press C and D on your keyboard. Those two keys work. The other five do nothing yet.' },
      { t: 'Read the code', d: 'Click Key C in the sprite list. Read its script: an event, “next costume”, “play note”, “next costume”.' },
      { t: 'Code Key E', d: 'Click Key E. Build the same script. Choose E in “when … key pressed” and E (64) in “play note”. Press Run and test.' },
      { t: 'F, G, A and B', d: 'Do the same for each key. The notes are F (65), G (67), A (69) and B (71). Test each key before you start the next.' },
      { t: 'Test the whole piano', d: 'Press Run and play C D E F G A B. Does every key light up and play a different note?' },
      { t: 'A tune', d: 'Click Mabel. Build “when space key pressed” with four or more “play note” blocks under it. Press space to hear your tune.' },
      { t: 'Concert', d: 'Play your piano for another pair. Ask them to check the success criteria.' }
    ]
  }
];

export const SLIDES = {
  'tc3a-1-meet': [
    { t: 'The Hilltop Band', lead: 'Animal musicians are rehearsing in the village hall. We will write the programs that make them play.', notes: 'Set the scene for the unit. Ask what programming pupils have done before and what a command is.' },
    { t: 'A tour of the screen', pic: true, b: ['The stage: where the program plays', 'The backdrop: the picture behind', 'The sprites: Mabel, Hobbs and the drum', 'The blocks: one block is one command'], notes: 'Point to each part on the real starter as well. Click each sprite in the list to show its name, place and size in the bar above the list.' },
    { t: 'What can we say about a sprite?', table: [['Attribute', 'Mabel'], ['Name', 'Mabel'], ['Place', 'on the left of the hall'], ['Size', '100'], ['Costume', 'costume1']], notes: 'Every sprite has its own attributes and its own code. Ask pupils to read Hobbs’s attributes from the screen.' },
    { use: 'steps' },
    { t: 'Point to it', q: 'Can you point to the stage, a sprite, the backdrop, a block and a script?', notes: 'Call out each word; pupils point on their own screen. Agree your class rules for saving and sharing work safely. Next lesson: the band walk to their places.' }
  ],
  'tc3a-2-places': [
    { t: 'One command, one outcome', table: [['Command', 'Outcome'], ['move 100 steps', 'the sprite goes forward 100 steps'], ['turn right 90 degrees', 'the sprite faces a new way'], ['wait 1 seconds', 'the sprite pauses for a second'], ['go to x … y …', 'the sprite jumps to that place']], notes: 'Act each one out with a pupil. A command always does the same thing.' },
    { t: 'The design', pic: true, b: ['Rollo: walk half way, wait a second, walk onto the blue mat', 'Otto: walk along the back, turn, walk down to the red mat'], notes: 'Press Run in the starter first: Rollo stops short and Otto stays by the door. Each sprite follows only its own blocks.' },
    { t: 'Predict', q: 'The blue mat is 300 steps from the door. Which blocks does Rollo need?', notes: 'Whiteboards. Accept one move of 300 as well as 150 + wait + 150; the design asks for the stop half way.' },
    { use: 'steps' },
    { t: 'Think', q: 'What would happen if Otto’s turn block were missing?', notes: 'He would keep walking along the back and never reach the mat. Every command has an outcome, and the others depend on it.' }
  ],
  'tc3a-3-start': [
    { t: 'Ready, steady…', q: 'How do you know when to start?', notes: 'Play the clapping game: no signal, then a flag, a tap and a word. A script needs an event to start it.' },
    { t: 'Three ways to start', table: [['Event block', 'Starts when…'], ['when green flag clicked', 'you press Run'], ['when this sprite clicked', 'you click the sprite on the stage'], ['when space key pressed', 'you press that key']], notes: 'The event blocks are in the Events group. Clicks and keys only work after Run has been pressed.' },
    { t: 'Why is it silent?', pic: true, b: ['The drum: blocks joined, but no event on top', 'Pico: an event, but the blocks are loose'], notes: 'Press Run in the starter: nothing plays. The computer does exactly what the code says, so blocks without a start never run.' },
    { t: 'The design', table: [['Sprite', 'Starts with', 'Then'], ['Drum', 'the green flag', 'bass, snare, bass, snare'], ['Pico', 'a click on Pico', 'flute notes C, E, G'], ['Mabel', 'the space key', 'says Bravo and changes costume']], notes: 'Pupils write the event block for each sprite on whiteboards before they open the starter.' },
    { use: 'steps' },
    { t: 'Think', q: 'What happens to a block that is not joined to an event?', notes: 'Nothing: it never runs. Next lesson: does the order of the blocks matter?' }
  ],
  'tc3a-4-order': [
    { t: 'Does order matter?', b: ['Socks, then shoes', 'Hat, then scarf'], q: 'Which pair can you swap?', notes: 'Collect more examples of each kind. Then sing up the steps with the five note cards, in order and muddled.' },
    { t: 'A sequence runs from top to bottom', pic: true, lead: 'The design: up the steps, C D E F G.', notes: 'Read the xylophone’s script aloud, pointing at each block. Press Run: the first block runs first.' },
    { t: 'The guitar’s doorbell', table: [['Order', 'Block'], ['1', 'set instrument to Guitar'], ['2', 'play note G (67)'], ['3', 'play note E (64)'], ['4', 'play note Middle C (60)']], notes: 'This is the design for the second sprite. Ask what will happen if block 1 goes to the bottom.' },
    { use: 'steps' },
    { t: 'Think', q: 'What is a sequence? When does its order matter?', notes: 'Commands joined together that run one after another. Notes in a tune: order matters. Saying a line and changing costume: either way round works.' }
  ],
  'tc3a-5-looks': [
    { t: 'Two pictures', lead: 'A sprite can have more than one picture. Each picture is called a costume.', notes: 'Flip between two drawings of a drum, still and hit. Swapping costumes makes a sprite look as if it is doing something.' },
    { t: 'Dress rehearsal', pic: true, b: ['The light: off and on', 'The drum: still and hit', 'Rollo: two poses'], notes: 'Press Run and click each sprite in the starter. Show the Costume button and the Backdrops button.' },
    { t: 'Mixing blocks in one sequence', table: [['Kind of block', 'Example'], ['Looks', 'next costume'], ['Motion', 'move 40 steps'], ['Music', 'play note E (64) for 0.5 beats']], notes: 'Rollo’s sequence uses all three, twice. Ask pupils to predict what they will see and hear.' },
    { use: 'steps' },
    { t: 'Your design choices', q: 'What will each sprite look like, and what will it do?', notes: 'Pairs fill in the design sheet, then make their changes with Costume and Backdrops. Finish with a gallery walk.' }
  ],
  'tc3a-6-piano': [
    { t: 'The task', lead: 'The Hilltop Band need a piano with seven keys. Press a letter and the matching key plays its note and lights up.', notes: 'Read it twice. Ask which objects are needed and what each one must do.' },
    { t: 'Success criteria', b: ['All seven keys start with an event and play a note', 'Every key plays its own note', 'Every key changes how it looks while it plays', 'One script plays a tune of four or more notes'], notes: 'Keep this slide to hand for the concert at the end, when pairs check each other’s work.' },
    { t: 'From task to design', pic: true, table: [['Object', 'Event', 'Note'], ['Key C', 'C key', '60'], ['Key D', 'D key', '62'], ['Key E', 'E key', '64'], ['Key F', 'F key', '65'], ['Key G', 'G key', '67'], ['Key A', 'A key', '69'], ['Key B', 'B key', '71']], notes: 'C and D are already coded. Read Key C’s script as an algorithm. Pairs complete their design sheet for the rest.' },
    { t: 'Copy, then change', b: ['Click a block in a finished script and press Ctrl+C', 'Click the next key in the sprite list and press Ctrl+V', 'It copies one block at a time: join them in order', 'Change the letter and the note, then test'], notes: 'Code can be copied from one sprite to another, but a copy is only right once the letter and note are changed. Testing finds the ones you forgot.' },
    { use: 'steps' },
    { t: 'Looking back', q: 'How did the design help you while you coded? What did testing find?', notes: 'Recap the unit: sprites and backdrops, commands and outcomes, events, sequences and order, costumes. Pupils rate themselves against the “I can” statements.' }
  ]
};
