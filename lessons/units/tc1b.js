// Programming animations — a picture-block (Stage) unit of six lessons for Year 1. See lessons/units/README.md. lessons.js merges it in.
// It follows the Teach Computing Curriculum unit "Year 1, Programming B: Programming animations" lesson by lesson: the same
// order, the same learning objectives and the same kind of activity in each lesson, with a ready-made starter for each.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
//
// Our own story: LILYPAD POND. Squelch the frog, Paddle the duck, Bubbles the fish and Zizz the dragonfly live there.
// 1 choose a command (and compare with a floor robot) · 2 join blocks after a start block · 3 change a number ·
// 4 each character has its own program · 5 design a pond animation · 6 build it from the design.
// Starters + answers: lessons/builds/tc1b/unit.mjs; test: tests/unit-tc1b.test.mjs.
const N = 'Programming animations';
const TC = 'Programming B: Programming animations';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const tc = (lesson, title) => ({ year: 1, unit: TC, lesson, title });
const KS1 = { ks: 'ks1', years: 'Year 1', minutes: 60, type: 'stage', tool: 'Picture blocks (Stage)' };
const DEV = ['A tablet or computer per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc1b-1-compare', unit: u(1), title: 'Squelch and the lily', ...KS1, tc: tc(1, 'Comparing tools'),
    summary: 'The first lesson at Lilypad Pond. Pupils meet the picture blocks and find the ones that move a character. They choose a block to send Squelch the frog forwards to the pink lily and backwards to the log, then compare the blocks with the buttons on a floor robot.',
    objective: 'We are learning to choose a command for a job.',
    success: ['I can find the blocks that move a character.', 'I can use a block to move a character.', 'I can say how the blocks are like the buttons on a floor robot.'],
    curriculum: ['alg', 'predict'],
    words: [['command', 'one instruction for a computer'], ['block', 'a picture that stands for a command'], ['character', 'a picture on the screen that we can program'], ['forwards', 'the way you are facing'], ['compare', 'say what is the same and what is different']],
    need: [...DEV, 'A floor robot to hold up, if your school has one (a photo will do)'],
    plan: [
      { min: 8, title: 'Remember the robot', html: '<p>Hold up a floor robot (or a photo). <b>Ask:</b> what do its buttons do? Draw them on the board: forwards, backwards, turn left, turn right, go. Send the robot, or a child pretending to be one, forwards 3.</p><p>Tell the class that today the robot is on the screen. It is a frog called Squelch, and it lives at Lilypad Pond.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter on the board. Point to Squelch, the pink lily and the log. Squelch already has one block: the yellow <b>flag</b>. That is the start block. Press <b>GO</b>. Nothing moves yet.</p><p>Tap the blue <b>Move</b> tab. Tap a few blocks and listen: the screen reads each one aloud. <b>Ask:</b> which block will send Squelch to the lily? Tap <b>move forwards</b>. It joins on after the flag. Press GO. Squelch moves one pad.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the <b>Lesson</b> card (it can read itself aloud). They add <b>move forwards</b>, count the pads to the lily and tap <b>+</b> until the block says 4. Then they take the block off with its cross and choose a block that goes to the log instead: <b>move backwards</b> 2.</p><p>Walk round and ask: “Which block did you choose? Why that one?” Praise children who try a block, see it is wrong and swap it.</p>' },
      { min: 10, title: 'Same and different', html: '<p>Put the floor robot next to the screen. Fill in a table together: what is the <b>same</b> (forwards, backwards, turns, a button to start, we count how many) and what is <b>different</b> (the robot moves on the floor, Squelch moves on the screen; we press buttons on the robot, we join blocks on the screen and can see them all).</p>' },
      { min: 7, title: 'Share', html: '<p>Two pupils show how they reached the lily and the log. Read each program aloud: “When GO is pressed, move forwards 4.” <b>Ask:</b> what would happen with move forwards 2? Next lesson: Zizz the dragonfly needs more than one block.</p>' }
    ],
    support: 'Work in pairs: one counts the pads with a finger, the other taps +. Keep the read-aloud on so every block says its name when it is tapped.',
    stretch: 'Try the quarter turn blocks. Which way does Squelch face now? Where does move forwards go after a turn?',
    assess: ['Finds the Move blocks and says what one of them does', 'Chooses forwards for the lily and backwards for the log', 'Names one thing that is the same as a floor robot and one that is different'],
    steps: [
      { t: 'Meet Squelch', d: 'Squelch the frog wants to sit on the pink lily. Press GO. Does Squelch move?' },
      { t: 'Find the Move blocks', d: 'Tap the blue Move tab. Which block goes forwards?' },
      { t: 'Go forwards', d: 'Tap the forwards block. Press GO. How far does Squelch go?' },
      { t: 'Count the pads', d: 'Count the little pads to the lily. Tap + on your block to make that number. Press GO.' },
      { t: 'Now the log', d: 'Tap the cross on your block to take it away. Which block goes back to the log? Try it.' },
      { t: 'Like a robot?', d: 'Tell your partner one thing that is the same as a floor robot.' }
    ]
  },
  {
    id: 'tc1b-2-join', unit: u(2), title: 'Zizz flies home', ...KS1, tc: tc(2, 'Joining blocks'),
    summary: 'Zizz the dragonfly has no program at all. Pupils add a start block and join three move blocks after it, following an algorithm on the board, to fly Zizz along the pads and up to the lily. They learn that a program is a series of commands that run in order when it starts.',
    objective: 'We are learning to join commands together to make a program.',
    success: ['I can join more than one block together.', 'I can put a start block at the front of my program.', 'I can run my program.'],
    curriculum: ['alg', 'create1'],
    words: [['program', 'commands joined together for a computer to follow'], ['start block', 'the flag block that tells a program when to begin'], ['join', 'put blocks next to each other so they run one after another'], ['run', 'make the program go'], ['algorithm', 'a set of steps in the right order']],
    need: [...DEV, 'The algorithm on the board as four pictures: flag, forwards 3, quarter turn left, forwards 2'],
    plan: [
      { min: 8, title: 'One at a time is slow', html: '<p>Ask a child to be a robot. Give one command, wait for them to do it, then think for a long time before the next one. <b>Ask:</b> how could we give all the commands at once? Write them in a row on the board: forwards 3, turn left, forwards 2. Now the robot can do them all without stopping.</p><p>A row of commands like this is a <b>program</b>.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Zizz the dragonfly wants to land on the lily. Press <b>GO</b>: nothing happens, because Zizz has no blocks at all.</p><p>Tap the yellow <b>Start</b> tab and tap the <b>flag</b>. Every program needs this start block at the front. Tap the blue <b>Move</b> tab and tap <b>move forwards</b>. It joins on. Press GO. <b>Ask:</b> what do we need next?</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card and the algorithm on the board: flag, move forwards 3, quarter turn left, move forwards 2. They press GO after each new block to see what has changed.</p><p>Common mistakes: no flag at the front, so nothing runs; quarter turn right instead of left; the number left at 1. A block in the wrong place can be dragged along the row or taken off with its cross.</p>' },
      { min: 8, title: 'Read it back', html: '<p>Choose a finished program. Point at each block while the class says it aloud: “When GO is pressed, move forwards 3, quarter turn left, move forwards 2.” <b>Ask:</b> what if we swap the last two blocks? Try it and see.</p>' },
      { min: 7, title: 'Think', html: '<p><b>Ask:</b> why did the program need a flag? (It tells the computer when to begin.) How many blocks did we join? Next lesson: the numbers under the blocks.</p>' }
    ],
    support: 'Give pairs the four blocks as picture cards in order. They tick each card when the block is on the screen.',
    stretch: 'Bring Zizz back again: add blocks to turn round and fly back to the start. How many blocks is your program now?',
    assess: ['Puts the flag start block at the front', 'Joins three move blocks in the order of the algorithm', 'Runs the program and says what each block did'],
    steps: [
      { t: 'Zizz is stuck', d: 'Zizz the dragonfly wants to land on the lily. Press GO. What happens?' },
      { t: 'Add a start block', d: 'Tap the yellow Start tab. Tap the flag.' },
      { t: 'Fly forwards', d: 'Tap the blue Move tab. Tap forwards. Tap + until it says 3.' },
      { t: 'Turn', d: 'Tap quarter turn left. It joins on the end.' },
      { t: 'Fly again', d: 'Tap forwards again. Tap + until it says 2.' },
      { t: 'Run it', d: 'Press GO. Does Zizz land on the lily?' }
    ]
  },
  {
    id: 'tc1b-3-change', unit: u(3), title: 'Squelch and the fly', ...KS1, tc: tc(3, 'Make a change'),
    summary: 'Squelch has a program, but it does not go far enough or hop high enough to catch the fly. Pupils find the blocks that have a number, change the number and say what the change did. Forwards 5 reaches the last pad and hop 3 reaches the fly.',
    objective: 'We are learning to change a number on a block and say what happens.',
    success: ['I can find blocks that have a number.', 'I can change the number.', 'I can say what happens when I change a number.'],
    curriculum: ['predict', 'debug1'],
    words: [['value', 'the number on a block'], ['change', 'make something different'], ['predict', 'say what you think will happen'], ['test', 'run the program to see what it does']],
    need: [...DEV, 'Number cards 1 to 5 for the warm-up'],
    plan: [
      { min: 8, title: 'Jump how many?', html: '<p>Everyone stands. Say “jump” and hold up a number card: the class jumps that many times. Change the card and say “jump” again. <b>Ask:</b> did I change the command? (No, only the number.) The number is called a <b>value</b>.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Squelch has a program: flag, move forwards 1, hop 1. A fly is buzzing above the last pad. Press <b>GO</b>. Squelch moves one pad and does a tiny hop.</p><p><b>Ask:</b> which blocks have a number? Point to them. Tap <b>+</b> on move forwards once. <b>Ask:</b> what do you think will happen now? Press GO to test.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. Each time they change a number they say what they think will happen, then press GO. They are looking for the number that reaches the last pad (5) and the number that hops high enough to catch the fly (3). The fly disappears when Squelch catches it.</p><p>Ask as you walk round: “What did you change? What happened?” Too big is as useful as too small.</p>' },
      { min: 8, title: 'What did the number do?', html: '<p>Fill in a table on the board with the class: move forwards 1, 3 and 5 (how far?), hop 1, 2 and 3 (how high?). <b>Ask:</b> does a bigger number on hop mean more hops or a higher hop? (Higher.)</p>' },
      { min: 7, title: 'Think', html: '<p><b>Ask:</b> do all blocks have a number? Look at the flag. Which other blocks have one? (Get bigger, get smaller, wait.) Next lesson: more friends join Squelch at the pond.</p>' }
    ],
    support: 'Change one block only at first: move forwards. Count the pads aloud together, then tap + that many times.',
    stretch: 'Add a get bigger block from the Looks tab. What does its number do? Try wait from the Control tab as well.',
    assess: ['Points to the blocks that have a number', 'Changes a number with + and −', 'Says what the change did, for example “a bigger number makes Squelch hop higher”'],
    steps: [
      { t: 'Watch Squelch', d: 'Press GO. Does Squelch catch the fly?' },
      { t: 'Find the numbers', d: 'Look at the blocks. Which ones have a number?' },
      { t: 'Go further', d: 'Tap + on the forwards block. Press GO. What changed?' },
      { t: 'Reach the last pad', d: 'Keep changing the number until Squelch stops under the fly.' },
      { t: 'Hop higher', d: 'Now tap + on the hop block. Press GO. What changed?' },
      { t: 'Catch the fly', d: 'Find the number that makes Squelch hop up to the fly.' },
      { t: 'Tell a friend', d: 'Say what a bigger number does to each block.' }
    ]
  },
  {
    id: 'tc1b-4-sprites', unit: u(4), title: 'Friends at the pond', ...KS1, tc: tc(4, 'Adding sprites'),
    summary: 'Squelch is joined by Paddle the duck and Bubbles the fish, and an old boot that does not belong. Pupils find out that each character has its own row of blocks, give Paddle and Bubbles a program each, delete the boot and add a new character of their own.',
    objective: 'We are learning to explain that each character has its own program.',
    success: ['I can show that a project can have more than one character.', 'I can delete a character.', 'I can add blocks to each of my characters.'],
    curriculum: ['alg', 'create1'],
    words: [['character', 'a picture on the screen that we can program'], ['delete', 'take something away'], ['add', 'put something new in'], ['program', 'commands joined together for a computer to follow']],
    need: [...DEV, 'Three children to act as the frog, the duck and the fish in the warm-up'],
    plan: [
      { min: 8, title: 'Whose instructions?', html: '<p>Three children stand at the front as a frog, a duck and a fish. Give each a card with a different instruction (hop, waddle forwards, wiggle). Say “GO”: each child follows only their own card. <b>Ask:</b> did the duck hop? Why not? Each one had its own instructions.</p>' },
      { min: 12, title: 'Show me', html: '<p>Open the starter. Press <b>GO</b>: only Squelch moves. Tap <b>Paddle</b> in the list of characters. <b>Ask:</b> where have Squelch’s blocks gone? Tap Squelch again: they are back. Each character has its own place for blocks.</p><p>Tap Paddle, add a flag and move forwards, and press GO. Now two characters move. Then point to the boot. Tap the <b>cross</b> on its card in the list and choose <b>Delete</b>. Last, tap <b>+</b> at the end of the list to add a new character.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: a program for Paddle, a different one for Bubbles, delete the boot, then add one new character and give it blocks too. A new character can be moved by dragging it on the stage, and the paint button on its card changes its picture.</p><p>Common mistake: adding Bubbles’ blocks while Paddle is still chosen. Ask: “Which character is chosen? How can you tell?” (Its card is lit up.)</p>' },
      { min: 8, title: 'Share', html: '<p>Show two projects. Before pressing GO, tap each character and read its program. <b>Ask:</b> what will each one do? Press GO and check.</p>' },
      { min: 7, title: 'Think', html: '<p><b>Ask:</b> if I want the fish to hop, which character do I tap first? What happens to a character’s blocks when I delete it? Next lesson: we design our own pond animation.</p>' }
    ],
    support: 'Do one character at a time and press GO after each. Put a counter on the table for each character that has blocks.',
    stretch: 'Make the characters start one after another: put a wait block from the Control tab at the front of one program.',
    assess: ['Chooses a character before adding its blocks', 'Gives at least two characters their own, different programs', 'Deletes a character and adds a new one'],
    steps: [
      { t: 'Who moves?', d: 'Press GO. Who moves? Who stays still?' },
      { t: 'Choose Paddle', d: 'Tap Paddle the duck in the list. Paddle has no blocks yet.' },
      { t: 'Program Paddle', d: 'Add a flag. Add forwards. Press GO.' },
      { t: 'Program Bubbles', d: 'Tap Bubbles the fish. Give Bubbles a flag and some blocks too.' },
      { t: 'Delete the boot', d: 'The old boot does not belong. Tap the cross on its card. Tap Delete.' },
      { t: 'Add a friend', d: 'Tap + in the list to add a new character. Give it a flag and some blocks.' },
      { t: 'Run it', d: 'Press GO. Does every character do its own thing?' }
    ]
  },
  {
    id: 'tc1b-5-design', unit: u(5), title: 'Project: design a pond animation', ...KS1, tc: tc(5, 'Project design'),
    summary: 'The design lesson for the unit project, a short animation of a day at Lilypad Pond. Pupils choose which characters will be in it, decide where each one starts and how it will move, and write an algorithm for each on a design sheet. On the screen they set the scene: the right characters, each in its starting place with a start block.',
    objective: 'We are learning to design the parts of a project.',
    success: ['I can choose the characters and the background for my project.', 'I can decide how each character will move.', 'I can write an algorithm for each character.'],
    curriculum: ['alg', 'create1'],
    words: [['design', 'a plan for what you will make'], ['algorithm', 'a set of steps in the right order'], ['character', 'a picture on the screen that we can program'], ['background', 'the picture behind the characters']],
    need: [...DEV, 'A design sheet per pupil or pair: a box to draw the scene, and a row of empty block shapes for each character', 'Pencils and colouring pencils'],
    plan: [
      { min: 8, title: 'What is a design?', html: '<p>Show a simple drawing of a house and the finished model made from it (or two pictures). <b>Ask:</b> why draw it first? A <b>design</b> is a plan. Today we design an animation called “A day at Lilypad Pond”. Next lesson we build it.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Squelch, Paddle, Bubbles and Zizz are waiting on the bank. Share the <b>success criteria</b> (on the slide). Model a design on the board: draw the pond, draw Squelch on the left, and write an algorithm in pictures next to it: flag, forwards 3, hop 2.</p><p><b>Ask:</b> where should a fish start? Where should a dragonfly start? Which blocks do we know? (Forwards, backwards, quarter turns, hop, say, get bigger, get smaller.)</p>' },
      { min: 20, title: 'Design on paper', html: '<p>Pupils fill in the design sheet: choose two, three or four characters, draw each one where it will start, and draw an algorithm for each in the empty block shapes, with the numbers. Ask each pair: “Read me the frog’s algorithm. Where will it end up?”</p>' },
      { min: 15, title: 'Set the scene', html: '<p>Pupils follow the Lesson card to make the screen match the design: delete a character they do not want, drag the others from the bank to their starting places, and give each one a flag block ready for next lesson. Then they <b>save</b> the project with their name.</p><p>They may add a different character with <b>+</b> and choose its picture with the paint button on its card. To choose a different background, tap <b>BACKDROPS</b> at the top.</p>' },
      { min: 7, title: 'Check', html: '<p>Pairs swap designs. <b>Ask:</b> can your partner tell what each character will do just from the sheet? Collect the sheets, or keep them safe, for next lesson.</p>' }
    ],
    support: 'Limit the design to two characters and give block picture stickers or cards to place in the algorithm rows.',
    stretch: 'Design a third or fourth character, and add what one character will say.',
    assess: ['Chooses characters and a background that fit a pond scene', 'Shows where each character starts and how it will move', 'Writes an algorithm for each character using blocks they know'],
    steps: [
      { t: 'Your design', d: 'Draw your pond on your sheet. Who is in it? Where do they start?' },
      { t: 'Algorithms', d: 'Draw the blocks for each character on your sheet.' },
      { t: 'Choose your cast', d: 'On the screen, tap the cross on any character you do not want. Tap Delete.' },
      { t: 'Starting places', d: 'Drag each character from the bank to its starting place in the pond.' },
      { t: 'Get ready', d: 'Tap each character. Give each one a flag block.' },
      { t: 'Save', d: 'Save your project with your name. You will build it next lesson.' }
    ]
  },
  {
    id: 'tc1b-6-build', unit: u(6), title: 'Project: build my pond animation', ...KS1, tc: tc(6, 'Following my design'),
    summary: 'Pupils build the animation they designed last lesson. They turn the algorithm for each character into a program, run it, compare what happens with their design and fix what does not match. Then they show their animation to a partner.',
    objective: 'We are learning to use our design to make a project.',
    success: ['I can use my algorithm to make a program.', 'I can add blocks for each character from my design.', 'I can test my programs and fix them.'],
    curriculum: ['create1', 'alg', 'debug1'],
    words: [['design', 'a plan for what you will make'], ['algorithm', 'a set of steps in the right order'], ['program', 'commands joined together for a computer to follow'], ['test', 'run the program to see what it does'], ['debug', 'find and fix a mistake']],
    need: [...DEV, 'The design sheets from last lesson', 'Each pupil’s saved project from last lesson (pupils without one use the starter)'],
    plan: [
      { min: 7, title: 'Design to program', html: '<p>Show last lesson’s model design on the board. Point to Squelch’s algorithm: flag, forwards 3, hop 2. <b>Ask:</b> which block do I add first? Build it on the board, one block for each picture, and press <b>GO</b>. <b>Ask:</b> did Squelch do what the design says?</p>' },
      { min: 5, title: 'Success criteria', html: '<p>Share the criteria (on the slide): two or more characters with a start block, two or more blocks joined after each start block, a number changed, and a different program for each character.</p>' },
      { min: 30, title: 'Build and test', html: '<p>Pupils open their saved project, or the starter if they have none, and build each character’s program from their design sheet. They press GO after finishing each character and tick it on the sheet when it matches.</p><p>An example that meets every criterion: Squelch: flag, forwards 3, hop 2, say “Ribbit!”. Paddle: flag, forwards 5, say “Quack!”. Bubbles: flag, forwards 3, hop 1, forwards 1. Zizz: flag, quarter turn left 2, forwards 6, quarter turn right 1, forwards 2.</p><p>Ask: “Show me this block on your design.” If the screen and the sheet are different, which one should change?</p>' },
      { min: 12, title: 'Show a partner', html: '<p>Pairs show their animation to another pair, with the design sheet next to the screen. The audience says one thing that matches the design and one thing they like.</p>' },
      { min: 6, title: 'Think', html: '<p><b>Ask:</b> what did you fix? Did you change your design or your program? This is the end of the unit: you can choose commands, join them into programs, change numbers, program more than one character, and design before you build.</p>' }
    ],
    support: 'Build one character at a time with the design sheet folded to show only that row. Pupils with no design use the example above.',
    stretch: 'Add one more thing that was not on the design, such as a say block or a wait, then add it to the design sheet as well.',
    assess: ['Builds each program in the order of the algorithm on the design', 'Programs two or more characters, each with its own blocks', 'Runs the animation, compares it with the design and fixes a difference'],
    steps: [
      { t: 'Get your design', d: 'Open your project. Put your design sheet next to you.' },
      { t: 'First character', d: 'Tap your first character. Add the blocks from your design, in order.' },
      { t: 'Numbers', d: 'Tap + to make each number match your design.' },
      { t: 'Test', d: 'Press GO. Does it do what your design says? Fix it if not.' },
      { t: 'Next character', d: 'Tap the next character. Build its program too.' },
      { t: 'Show it', d: 'Press GO for a partner. Show them your design as well.' }
    ]
  }
];

export const SLIDES = {
  'tc1b-1-compare': [
    { t: 'Lilypad Pond', pic: true, b: ['This is Squelch the frog', 'Squelch wants to sit on the pink lily', 'We tell Squelch what to do with blocks'], notes: 'Open the starter. Press GO: nothing moves, because the flag is the only block.' },
    { t: 'Commands', lead: 'A command is one instruction for a computer.', q: 'Which block goes forwards?', notes: 'Tap the blue Move tab and tap blocks to hear them read aloud. Choose move forwards.' },
    { use: 'steps' },
    { t: 'Same and different', table: [['', 'Floor robot', 'Squelch on the screen'], ['Forwards and backwards', 'yes', 'yes'], ['Turns', 'yes', 'yes'], ['How we tell it', 'press buttons', 'join blocks'], ['Where it moves', 'on the floor', 'on the screen']], notes: 'Fill this in with the class. Hold up the floor robot if you have one.' },
    { t: 'Think', q: 'What would move forwards 2 do?', notes: 'Squelch would stop two pads short of the lily. Next lesson: joining blocks for Zizz the dragonfly.' }
  ],
  'tc1b-2-join': [
    { t: 'Zizz flies home', pic: true, b: ['Zizz the dragonfly wants to land on the lily', 'Zizz has no blocks at all', 'One block will not be enough'], notes: 'Press GO in the starter: nothing happens.' },
    { t: 'A program', lead: 'A program is commands joined together.', b: ['It runs from the first block to the last', 'It needs a start block at the front'], notes: 'Show the yellow Start tab and the flag block.' },
    { t: 'Zizz’s algorithm', table: [['1', '2', '3', '4'], ['flag', 'forwards 3', 'quarter turn left', 'forwards 2']], q: 'How many blocks will we join?', notes: 'Leave this on the board while pupils work. Four blocks, counting the flag.' },
    { use: 'steps' },
    { t: 'Think', q: 'Why does the program need a flag?', notes: 'The flag tells the computer when to begin: when GO is pressed. Next lesson: the numbers under the blocks.' }
  ],
  'tc1b-3-change': [
    { t: 'Squelch and the fly', pic: true, q: 'Will Squelch catch the fly?', notes: 'Press GO: Squelch moves one pad and does a tiny hop. Not far enough, not high enough.' },
    { t: 'Value', lead: 'The number on a block is called a value.', b: ['Tap + to make it bigger', 'Tap − to make it smaller'], notes: 'Point to the numbers on move forwards and hop. The flag has no number.' },
    { t: 'Predict, then test', b: ['Change one number', 'Say what you think will happen', 'Press GO to see'], notes: 'Model this once with move forwards before pupils start.' },
    { use: 'steps' },
    { t: 'What did the number do?', table: [['Block', 'Small number', 'Big number'], ['move forwards', 'a short way', 'a long way'], ['hop', 'a low hop', 'a high hop']], notes: 'Answer: forwards 5 and hop 3. Next lesson: more characters.' }
  ],
  'tc1b-4-sprites': [
    { t: 'Friends at the pond', pic: true, b: ['Squelch the frog', 'Paddle the duck', 'Bubbles the fish', 'And an old boot!'], notes: 'Press GO in the starter: only Squelch moves.' },
    { t: 'Its own program', lead: 'Each character has its own blocks.', q: 'Where do Squelch’s blocks go when we tap Paddle?', notes: 'Tap each character in the list in turn. The blocks you see belong to the character that is chosen.' },
    { t: 'Add and delete', b: ['The cross on a card deletes that character', 'The + at the end adds a new one', 'The paint button changes its picture'], notes: 'Show deleting the boot, then adding a character.' },
    { use: 'steps' },
    { t: 'Think', q: 'I want the fish to hop. What do I tap first?', notes: 'The fish in the list of characters. Next lesson: designing our own animation.' }
  ],
  'tc1b-5-design': [
    { t: 'A day at Lilypad Pond', pic: true, lead: 'We are going to make our own animation.', notes: 'This lesson is the design. Next lesson is the build.' },
    { t: 'Success criteria', b: ['Two, three or four characters are in my scene', 'Every character has been dragged to its starting place in the pond', 'No two characters start on top of each other', 'Every character has a start block, ready for its program'], notes: 'These are for the screen. The sheet also needs an algorithm for each character.' },
    { t: 'An algorithm for each character', table: [['Character', 'Algorithm'], ['Squelch', 'flag, forwards 3, hop 2'], ['Paddle', 'flag, forwards 5']], q: 'What will your characters do?', notes: 'Model one on the board. Pupils draw the blocks on their design sheets.' },
    { use: 'steps' },
    { t: 'Check', q: 'Can your partner tell what each character will do from your sheet?', notes: 'Keep the design sheets for next lesson and make sure every project is saved.' }
  ],
  'tc1b-6-build': [
    { t: 'Build my animation', pic: true, lead: 'Today we turn our designs into programs.', notes: 'Design sheets out. Pupils open their saved project from last lesson.' },
    { t: 'Success criteria', b: ['At least two characters have a program with a start block', 'Each program joins two or more blocks after the start block', 'A number on a block has been changed', 'Each character has its own, different program'], notes: 'Pupils tick these off as they build.' },
    { t: 'From design to program', b: ['Look at one block on your design', 'Add that block on the screen', 'Do the next one', 'Press GO and compare'], notes: 'Model with Squelch: flag, forwards 3, hop 2.' },
    { use: 'steps' },
    { t: 'Show a partner', lead: 'Show your animation and your design together.', q: 'What matches? What did you fix?', notes: 'End of the unit.' }
  ]
};
