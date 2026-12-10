// Programming quizzes — a Key Stage 1 picture-block unit that follows the Teach Computing Curriculum unit "Year 2, Programming B:
// Programming quizzes" lesson by lesson (same order, same learning objectives, six lessons). See lessons/units/README.md.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government Licence v3.0.
// Rewritten for CodeJump; not endorsed by them.
// Our own setting and cast: the Moon base quiz, hosted by Zib the little green alien, with Tock the robot, a rocket, a moon
// buggy, the Moon, the Sun and a ringed planet. 1 a sequence has a start (flag, tap) · 2 a sequence has an outcome (predict,
// match, change) · 3 build a quiz question from a design (tap, say, go to page) · 4 change the design · 5 design and make
// your own quiz · 6 evaluate, debug and improve it.
// Starters, answers and success criteria: lessons/builds/tc2b/unit.mjs; test: tests/unit-tc2b.test.mjs.
const N = 'Programming quizzes';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const Y2 = { ks: 'ks1', years: 'Year 2', minutes: 60, type: 'stage', tool: 'Picture blocks (Stage)' };
const tc = (lesson, title) => ({ year: 2, unit: 'Programming B: Programming quizzes', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open (tablets work well: pupils tap the characters)', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc2b-1-start', unit: u(1), title: 'Ready, steady, start', ...Y2, tc: tc(1, 'ScratchJr recap'),
    summary: 'Pupils meet Zib the alien on the Moon base and remember how picture blocks work. They find out that every sequence needs a start block: the green flag starts Zib, a tap starts Twinkle the star. Then they give the rocket and the moon buggy a start of their own.',
    objective: 'We are learning to explain that a sequence of commands has a start.',
    success: ['I can point to the start of a sequence.', 'I can say why a program needs to be started.', 'I can show how to run my program.'],
    curriculum: ['alg', 'create1'],
    words: [['sequence', 'steps that happen one after another'], ['command', 'one instruction, like one block'], ['start block', 'the yellow block that begins a sequence'], ['program', 'a sequence of blocks that a computer can run'], ['run', 'to make the program go']],
    need: [...DEV, 'Four or five picture cards of an everyday sequence, such as getting ready for school (optional)'],
    plan: [
      { min: 8, title: 'Warm up: what starts it?', html: '<p>Talk about things that happen in order: a race, a song, brushing your teeth. <b>Ask:</b> what starts a race? (“Ready, steady, go!”) What starts the song in assembly? Nothing happens until something starts it.</p><p>Say that a <b>sequence</b> is steps one after another, and that every sequence has a <b>start</b>.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter on the board. Meet Zib the alien, Twinkle the star, the rocket and the buggy. Tap Zib in the character list and look at the blocks. <b>Ask:</b> which block is first? (The yellow <b>flag</b>.) Press <b>GO</b>: Zib says hello and hops.</p><p>Tap Twinkle in the list. The first block is the yellow <b>finger</b>. Press GO: nothing happens to Twinkle until you tap the star on the stage. Two start blocks, two ways to begin.</p>' },
      { min: 7, title: 'Remember the blocks', html: '<p>Tap through the coloured tabs with the class: yellow <b>Start</b>, blue <b>Move</b>, purple <b>Looks</b>, green <b>Sound</b>, orange <b>Control</b>, red <b>End</b>. Tap the rocket in the list. It has no blocks. <b>Ask:</b> what will the rocket do when we press GO? (Nothing: it has no program.)</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They give the rocket a <b>flag</b> start, a <b>move up</b> block and a <b>say</b> block, then give the buggy a <b>finger</b> start and a <b>move right</b> block.</p><p>Common slips: blocks added to the wrong character (tap the character in the list first); a move block with no yellow block in front. Answer: Rocket = flag, move up 5, say “Lift off!”. Buggy = finger, move right 4.</p>' },
      { min: 10, title: 'Share', html: '<p>A pair shows their program. The class points to the start of each sequence. <b>Ask:</b> how did you run the rocket? How did you run the buggy? What happens to a sequence with no start block? Next lesson: working out what a program will do before we run it.</p>' }
    ],
    support: 'Work on one character at a time. Give pupils a card showing the flag and the finger so they can match the start block before they add anything else.',
    stretch: 'Give the rocket a second sequence that starts with a tap. Does it still lift off on the green flag?',
    assess: ['Points to the start block of a sequence', 'Explains that a program does nothing until it is started', 'Runs a program with GO, and with a tap'],
    steps: [
      { t: 'Meet Zib', d: 'Press GO. What does Zib do?' },
      { t: 'Tap the star', d: 'Tap Twinkle the star on the stage. What starts her blocks?' },
      { t: 'Choose the rocket', d: 'Press Stop. Tap the rocket in the list. It has no blocks.' },
      { t: 'Give it a start', d: 'Tap the yellow Start tab. Tap the flag.' },
      { t: 'Lift off', d: 'Add a move up block. Make it 5. Add a say block.' },
      { t: 'Run it', d: 'Press GO. Does the rocket fly?' },
      { t: 'The buggy', d: 'Tap the buggy. Give it the finger start and a move right block.' },
      { t: 'Test it', d: 'Press GO. Then tap the buggy on the stage.' }
    ]
  },
  {
    id: 'tc2b-2-outcomes', unit: u(2), title: 'What will happen?', ...Y2, tc: tc(2, 'Outcomes'),
    summary: 'Four characters wait on the start line of four tracks. Pupils read each program, predict where the character will stop, then run it to check. They find two different sequences with the same outcome, and change the buggy’s sequence so it stops on the landing pad.',
    objective: 'We are learning to explain that a sequence of commands has an outcome.',
    success: ['I can predict the outcome of a sequence.', 'I can match two sequences with the same outcome.', 'I can change the outcome of a sequence.'],
    curriculum: ['predict', 'alg'],
    words: [['outcome', 'what has happened when the sequence ends'], ['predict', 'to say what you think will happen, with a reason'], ['sequence', 'steps that happen one after another'], ['match', 'to find two that are the same']],
    need: [...DEV, 'Mini whiteboards for predictions (optional)'],
    plan: [
      { min: 8, title: 'Warm up: outcomes', html: '<p>Act out two short sequences. First: stand up, clap, sit down. Second: clap, stand up, sit down. <b>Ask:</b> where did I end up each time? (Sitting down.) The steps were in a different order but the <b>outcome</b> was the same.</p><p>Now: stand up, clap. <b>Ask:</b> is the outcome the same? (No: standing.)</p>' },
      { min: 12, title: 'Show me: predict first', html: '<p>Open the starter. Four tracks, with a little mark for every square. Tap Zib in the list and read the blocks aloud: “flag, move right 4, move right 4”. <b>Ask:</b> where will Zib stop? Pupils point or write a number. Do the same for Tock (“flag, move right 8”).</p><p>Press <b>GO</b>. Zib and Tock stop in the same place. Two different sequences, one outcome. Point out that Zib moved in two goes and Tock in one: the way there was different.</p>' },
      { min: 5, title: 'The rocket', html: '<p>Tap the rocket in the list. Its start block is the finger, and its blocks say “move right 10, move left 3”. <b>Ask:</b> where will it stop? Will it match Zib and Tock? Pupils predict, then one pupil taps the rocket on the stage. It stops one square short: a different outcome.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: predict, run, match, then change the buggy’s sequence so it stops on the green landing pad (12 squares along).</p><p>There are many right answers: move right 12, or right 6 and right 6, or right 14 and left 2. Ask pairs to find a sequence that is different from their neighbour’s.</p>' },
      { min: 10, title: 'Share', html: '<p>Collect three different buggy sequences on the board. <b>Ask:</b> are they the same sequence? Is the outcome the same? Which is the shortest? Next lesson: we use a design to build a quiz question.</p>' }
    ],
    support: 'Count the squares along the track with a finger before running. Keep to one move block for the buggy and change only its number.',
    stretch: 'Make the buggy reach the pad with three move blocks. Then make the rocket match Zib and Tock by changing one number.',
    assess: ['Predicts where a character will stop before running the program', 'Finds two sequences with the same outcome', 'Changes a sequence to get a new outcome'],
    steps: [
      { t: 'Read and predict', d: 'Tap Zib in the list. Read the blocks. Where will Zib stop?' },
      { t: 'Predict Tock', d: 'Tap Tock. Read the blocks. Where will Tock stop?' },
      { t: 'Run it', d: 'Press GO. Were you right? Who stops in the same place?' },
      { t: 'Tap the rocket', d: 'Tap the rocket on the stage. Does it match the others?' },
      { t: 'The buggy', d: 'Press Stop. Tap the buggy in the list. It must stop on the green pad.' },
      { t: 'Change it', d: 'Change the number, or add more move blocks.' },
      { t: 'Test it', d: 'Press GO. Is the buggy on the pad? If not, change it again.' }
    ]
  },
  {
    id: 'tc2b-3-design', unit: u(3), title: 'Zib’s quiz question', ...Y2, tc: tc(3, 'Using a design'),
    summary: 'Zib asks “Which one is the Moon?”. Pupils read a design that says what each character must do, choose the blocks that match it, and build the sequences: tap the Moon and the quiz goes to the Well done page; tap the Sun and it says try again.',
    objective: 'We are learning to create a program using a given design.',
    success: ['I can work out what a character does from the design.', 'I can decide which blocks match the design.', 'I can build the sequences of blocks I need.'],
    curriculum: ['alg', 'create1', 'predict'],
    words: [['design', 'a plan that says what the program should do'], ['algorithm', 'a set of steps in the right order'], ['page', 'one scene of the project, with its own backdrop and characters'], ['start on tap', 'the finger block: the sequence runs when you tap the character']],
    need: [...DEV, 'The design from the slides, printed or on the board'],
    plan: [
      { min: 8, title: 'Warm up: follow the design', html: '<p>Show a simple design for a paper hat or a sandwich: a picture and three steps. <b>Ask:</b> why is a design useful? (You know what to make before you start, and you can check it at the end.)</p>' },
      { min: 12, title: 'Show me: two new blocks', html: '<p>Open the starter. There are two pages at the side of the stage. Page 1 is the question; page 2 says Well done. Press <b>GO</b>: Zib asks “Which one is the Moon?”. Tap the Moon. Nothing happens yet.</p><p>Show the two blocks the quiz needs. In the yellow <b>Start</b> tab, the <b>finger</b> starts a sequence when the character is tapped. In the red <b>End</b> tab, <b>go to page 2</b> changes the page and its backdrop.</p>' },
      { min: 8, title: 'Read the design', html: '<p>Show the design slide. Read it together: “When the Moon is tapped: say Yes!, play a pop, wait, go to page 2. When the Sun is tapped: say Try again!, wobble left and right.” <b>Ask:</b> which block do we need for each step? Pupils point to the tab it is in.</p>' },
      { min: 24, title: 'Your turn', html: '<p>Pupils follow the Lesson card and build the two sequences from the design. Answer: Moon = finger, say “Yes!”, pop, wait 10, go to page 2. Sun = finger, say “Try again!”, move left 1, move right 1.</p><p>Common slips: the go to page block on the Sun; no wait, so “Yes!” vanishes at once; blocks on Zib instead of the Moon. After the quiz ends, pupils press <b>Stop</b> and tap page <b>1</b> to go back.</p>' },
      { min: 8, title: 'Share and look ahead', html: '<p>Run a finished quiz and check it against the design, line by line. Then show the next design: the same quiz with a new question. <b>Ask:</b> what would have to change? (The words, the pictures, maybe the backdrop.) That is next lesson.</p>' }
    ],
    support: 'Build the Moon’s sequence together as a class, one block at a time, then let pupils build the Sun’s on their own. Tick each line of the design as it is built.',
    stretch: 'Change the Well done page: tap page 2, tap Zib and add more blocks to his celebration, such as a repeat with a hop inside.',
    assess: ['Says what each character does from the design', 'Chooses the block that matches each step', 'Builds both sequences and checks them against the design'],
    steps: [
      { t: 'The question', d: 'Press GO. What does Zib ask? Tap the Moon. Nothing happens yet.' },
      { t: 'Choose the Moon', d: 'Press Stop. Tap the Moon in the list.' },
      { t: 'Start on tap', d: 'Tap the yellow Start tab. Tap the finger.' },
      { t: 'Say yes', d: 'Add say. Type Yes! Then add a pop and a wait.' },
      { t: 'Change the page', d: 'Tap the red End tab. Tap go to page 2.' },
      { t: 'The Sun', d: 'Tap the Sun in the list. Add the finger, then say Try again!' },
      { t: 'Test it', d: 'Press GO. Tap the Sun. Then tap the Moon.' },
      { t: 'Go back', d: 'Press Stop. Tap page 1 to see the question again.' }
    ]
  },
  {
    id: 'tc2b-4-change', unit: u(4), title: 'A new question', ...Y2, tc: tc(4, 'Changing a design'),
    summary: 'Pupils start with the finished Moon quiz and its design. They change the design to ask a question of their own: a new question for Zib, new characters for the answers and a new backdrop. Then they change the program to match.',
    objective: 'We are learning to change a given design.',
    success: ['I can choose a backdrop for the design.', 'I can choose characters for the design.', 'I can make the program match the new design.'],
    curriculum: ['alg', 'create1', 'debug1'],
    words: [['design', 'a plan that says what the program should do'], ['backdrop', 'the picture behind the characters'], ['character', 'someone or something on the stage that you can program'], ['change', 'to make something different']],
    need: [...DEV, 'A design sheet per pair: boxes for the question, the right answer, the wrong answer and the backdrop'],
    plan: [
      { min: 8, title: 'Warm up: spot the change', html: '<p>Show the Moon quiz design next to a changed one (“Which one is the robot?” with a robot and a dog). <b>Ask:</b> what has changed? What has stayed the same? (The sequences are the same shape: tap, say, go to page.)</p>' },
      { min: 12, title: 'Show me', html: '<p>Open the starter and play the quiz. Then change it on the board. Tap Zib and type a new question in his say block. Tap the paint palette on the Moon’s card in the list and pick a new character. Double-tap page 1 at the side to choose a new backdrop.</p><p><b>Ask:</b> the right answer is a new character now. Does its program still fit? Read it together and check.</p>' },
      { min: 8, title: 'Change the design', html: '<p>Pairs fill in their design sheet first: the new question, which character is right, which is wrong, and the backdrop. Check each sheet: is there one right answer and one wrong answer?</p>' },
      { min: 24, title: 'Your turn', html: '<p>Pupils follow the Lesson card and change the project to match their sheet. They test both answers every time they change something.</p><p>Common slips: the question changes but the pictures do not; both characters go to page 2; the right answer is now the one that says try again. Example: “Which one is the robot?”, a robot (right) and a dog (wrong), on the Deep space backdrop.</p>' },
      { min: 8, title: 'Share', html: '<p>Pairs swap and play each other’s quiz. <b>Ask:</b> does the quiz match the design sheet? What did you have to change in the program? Next lesson: a design that is all your own.</p>' }
    ],
    support: 'Change one thing at a time: first the question, then one character, then the backdrop. Keep the programs as they are and only change the words.',
    stretch: 'Add a third character as another wrong answer. Give it a different way to say no, such as shrinking and growing back.',
    assess: ['Chooses a backdrop and characters that fit the new question', 'Changes the words and pictures to match the design', 'Tests both answers and fixes anything that does not match'],
    steps: [
      { t: 'Play the quiz', d: 'Press GO. Tap the Sun. Then tap the Moon.' },
      { t: 'Back to page 1', d: 'Press Stop. Tap page 1.' },
      { t: 'New question', d: 'Tap Zib in the list. Type your new question in the say block.' },
      { t: 'New characters', d: 'Tap the paint palette on a character. Pick a new one.' },
      { t: 'New backdrop', d: 'Double-tap page 1 at the side. Pick a backdrop.' },
      { t: 'Check the blocks', d: 'Does the right answer go to page 2? Does the wrong one say try again?' },
      { t: 'Test it', d: 'Press GO. Tap both answers.' }
    ]
  },
  {
    id: 'tc2b-5-make', unit: u(5), title: 'Project: my own quiz', ...Y2, tc: tc(5, 'Designing and creating a program'),
    summary: 'The design-and-make project. Pupils design their own quiz question: the question, the pictures and the algorithm for each character. Then they build it, with longer sequences than before. The starter has Zib, a question page and a Well done page, ready for their ideas.',
    objective: 'We are learning to create a program using our own design.',
    success: ['I can choose the pictures for my own design.', 'I can write an algorithm for each character.', 'I can build sequences of blocks that match my design.'],
    curriculum: ['alg', 'create1', 'debug1'],
    words: [['design', 'a plan that says what the program should do'], ['algorithm', 'a set of steps in the right order'], ['sequence', 'steps that happen one after another'], ['project', 'something you plan and make yourself']],
    need: [...DEV, 'A blank design sheet per pair: the question, the characters, the backdrop and a box for each character’s algorithm'],
    plan: [
      { min: 6, title: 'The task', html: '<p>Tell the class: today you make a quiz question that is all your own, for a friend to play. Show the success criteria on the slides. A good quiz has a question on the green flag, two answers to tap, a right answer that goes to another page, a wrong answer that does something else, and a program with four or more blocks.</p>' },
      { min: 12, title: 'Design it', html: '<p>Pairs fill in the design sheet before they touch the device. They write the question, draw or name the characters, pick a backdrop, and write an algorithm for each character in words or pictures: “When tapped: say Yes!, pop, hop, go to page 2”.</p><p>Check each sheet. <b>Ask:</b> “Read me the algorithm for the right answer.”</p>' },
      { min: 6, title: 'Show me', html: '<p>Open the starter. Show how to add a character (the + under the character list), how to change its picture (the paint palette on its card) and how to drag it into place on the stage. Remind pupils where the finger and go to page blocks are.</p>' },
      { min: 28, title: 'Make it', html: '<p>Pupils build their quiz from their design, following the Lesson card. They test after each character. Encourage sequences of four or more blocks.</p><p>Example: Zib = flag, say “Which one can fly?”. Bird = finger, say “Yes! I can fly.”, pop, hop 2, wait 10, go to page 2. Dog = finger, say “Not me!”, left 1, right 1. Page 2: Zib = flag, say “You did it!”, pop, repeat 3 with a hop inside.</p>' },
      { min: 8, title: 'Share and save', html: '<p>Pupils save their quiz (it is needed next lesson). Two pairs show theirs. The class checks each one against the success criteria. <b>Ask:</b> does it match your design? Next lesson: making it even better.</p>' }
    ],
    support: 'Use the Moon quiz design from lesson 3 as a frame and change only the question and the characters. Build the right answer first and test it before starting the wrong one.',
    stretch: 'Add a second wrong answer, or make the Well done page more exciting with a repeat and a sound.',
    assess: ['Chooses pictures that fit the question', 'Writes an algorithm for each character before building', 'Builds sequences that match the design, with at least one of four or more blocks'],
    steps: [
      { t: 'The question', d: 'Tap Zib. Add the flag and a say block. Type your question.' },
      { t: 'Add the answers', d: 'Tap the + under the list to add a character. Add two.' },
      { t: 'Dress them', d: 'Tap the paint palette on each one to pick its picture. Drag them into place.' },
      { t: 'The right answer', d: 'Give it the finger, a say block, then go to page 2.' },
      { t: 'The wrong answer', d: 'Give it the finger and something different to do.' },
      { t: 'The last page', d: 'Tap page 2. Give Zib a flag and a celebration.' },
      { t: 'Test it', d: 'Tap page 1. Press GO. Tap both answers.' },
      { t: 'Save it', d: 'Save your quiz. You will make it better next lesson.' }
    ]
  },
  {
    id: 'tc2b-6-improve', unit: u(6), title: 'Make it better', ...Y2, tc: tc(6, 'Evaluating'),
    summary: 'Pupils compare a quiz with its design, find and fix two bugs, and improve it by adding a second question and a new feature. They use a rocket quiz that does not work properly yet, then do the same for their own quiz from last lesson.',
    objective: 'We are learning to decide how a project can be improved.',
    success: ['I can compare a project with its design.', 'I can debug a program.', 'I can improve a project by adding a feature.'],
    curriculum: ['debug1', 'predict', 'create1'],
    words: [['debug', 'to find and fix a mistake in a program'], ['bug', 'a mistake in a program'], ['improve', 'to make something better'], ['feature', 'one thing a program can do'], ['evaluate', 'to decide how good something is, and why']],
    need: [...DEV, 'Pupils’ saved quizzes and design sheets from last lesson'],
    plan: [
      { min: 8, title: 'Warm up: does it match?', html: '<p>Show the rocket quiz design: “Zib asks: Which one is the rocket? Tap the rocket: say Yes!, go to page 2. Tap the planet: say Try again!”. Open the starter and play it. Tap the planet: the quiz moves on. Go back to page 1 and tap the rocket: the question starts again.</p><p><b>Ask:</b> does the project match the design? What is wrong? These are <b>bugs</b>.</p>' },
      { min: 10, title: 'Show me: debugging', html: '<p>Read the planet’s blocks aloud and compare each one with the design. The last block is go to page 2: the design does not say that. Tap the cross on the block to take it off. Read the rocket’s blocks: it goes to page 1, not page 2. Take that block off and add go to page 2.</p><p>Say the debugging steps: run it, compare with the design, find the block that is wrong, fix it, run it again.</p>' },
      { min: 20, title: 'Your turn: fix and improve', html: '<p>Pupils follow the Lesson card: fix the two bugs, then improve the quiz. Page 2 has Zib, the Moon and the Sun waiting with no programs: pupils add a second question there, with the right answer going to page 3. Then they add one new feature, such as a sound or a repeat on the Well done page.</p><p>Example for page 2: Zib = flag, say “Which one is hot?”. Sun = finger, say “Yes! Very hot!”, pop, wait 10, go to page 3. Moon = finger, say “Try again!”, left 1, right 1.</p>' },
      { min: 14, title: 'My own quiz', html: '<p>Pupils open their own saved quiz from last lesson and put it beside their design sheet. They tick what matches, fix any bugs, and add one improvement: an extra answer, a sound, a longer celebration or a second question on a new page (the + under the pages).</p>' },
      { min: 8, title: 'Share and look back', html: '<p>Pupils tell a partner one bug they fixed and one feature they added. <b>Ask:</b> how did you find your bug? What would you add with more time? Look back over the unit: starts, outcomes, designs, and a quiz of your own.</p>' }
    ],
    support: 'Fix the bugs together on the board, then give pupils the page 2 design as a sheet to tick off block by block. For their own quiz, ask for one small improvement only.',
    stretch: 'Add a wrong answer on page 2 that sends the player back to page 1 to start again. Is that fair? Decide, and explain why.',
    assess: ['Compares the project with the design and says what does not match', 'Finds and fixes a bug', 'Adds a feature and explains how it makes the quiz better'],
    steps: [
      { t: 'Find the bugs', d: 'Press GO. Tap the planet. Is that right? Press Stop and tap page 1.' },
      { t: 'Fix the planet', d: 'Tap the planet in the list. Take off the go to page block.' },
      { t: 'Fix the rocket', d: 'Tap the rocket in the list. It must go to page 2, not page 1.' },
      { t: 'Test it', d: 'Press GO. Tap the planet. Then tap the rocket.' },
      { t: 'A new question', d: 'Press Stop. Tap page 2. Give Zib a flag and a question.' },
      { t: 'The answers', d: 'The right answer goes to page 3. The wrong one says try again.' },
      { t: 'A new feature', d: 'Add a sound or a repeat to make the quiz better.' },
      { t: 'Play it all', d: 'Tap page 1. Press GO. Play the quiz from the start.' }
    ]
  }
];

export const SLIDES = {
  'tc2b-1-start': [
    { t: 'What starts it?', q: 'What starts a race? What starts a song?', notes: 'Take ideas: “Ready, steady, go!”, a whistle, the teacher counting in. Nothing happens until something starts it.' },
    { t: 'The Moon base', pic: true, b: ['Zib the alien', 'Twinkle the star', 'A rocket and a buggy'], notes: 'Open the starter. Press GO: Zib says hello and hops. Then tap Twinkle on the stage: she pops and grows.' },
    { t: 'Two start blocks', table: [['Start block', 'The sequence runs when…'], ['Flag', 'you press GO'], ['Finger', 'you tap the character']], notes: 'Show Zib’s blocks and Twinkle’s blocks. Point to the yellow block at the front of each: that is the start of the sequence.' },
    { t: 'No start, no go', q: 'The rocket has no blocks. What will it do when we press GO?', notes: 'Nothing. A character with no program, or blocks with no start block, does nothing.' },
    { use: 'steps' },
    { t: 'Think', q: 'How did you run the rocket? How did you run the buggy?', notes: 'The rocket starts on the green flag (GO). The buggy starts when it is tapped. Next lesson: predicting what a program will do.' }
  ],
  'tc2b-2-outcomes': [
    { t: 'Outcome', lead: 'The outcome is what has happened when the sequence ends.', notes: 'Act it out: stand, clap, sit. Then clap, stand, sit. Different order, same outcome: sitting down.' },
    { t: 'Four tracks', pic: true, b: ['Everyone begins on the yellow start line', 'Each mark is one square', 'Read the blocks. Where will they stop?'], notes: 'Tap each character in the list and read its blocks aloud before running anything.' },
    { t: 'Predict', table: [['Who', 'Blocks'], ['Zib', 'flag, right 4, right 4'], ['Tock', 'flag, right 8'], ['Rocket', 'finger, right 10, left 3']], q: 'Which two stop in the same place?', notes: 'Zib and Tock both stop 8 squares along. The rocket stops at 7. Run it to check; tap the rocket to start it.' },
    { t: 'Same outcome, different sequence', q: 'Zib and Tock end in the same place. Did they get there the same way?', notes: 'No: Zib moves in two goes, Tock in one. The outcome matches, the sequence does not.' },
    { use: 'steps' },
    { t: 'Think', q: 'How many different ways did we find to reach the pad?', notes: 'Collect answers: right 12; right 6, right 6; right 14, left 2. Next lesson: using a design to build a quiz.' }
  ],
  'tc2b-3-design': [
    { t: 'Why use a design?', q: 'What does a design tell you before you start?', notes: 'What to make, and how to check it when you have finished.' },
    { t: 'Zib’s quiz', pic: true, b: ['Zib asks: Which one is the Moon?', 'Tap an answer', 'Two pages: the question, and Well done'], notes: 'Press GO and tap the Moon: nothing happens yet. The Moon and the Sun have no programs.' },
    { t: 'The design', table: [['Character', 'Start', 'What it does'], ['Zib', 'Flag', 'Says the question'], ['Moon', 'Tap', 'Says Yes!, pop, wait, go to page 2'], ['Sun', 'Tap', 'Says Try again!, wobbles left and right']], notes: 'Read each line. For each step, ask which block does that job and which tab it is in.' },
    { t: 'Two blocks for a quiz', b: ['Finger: starts when the character is tapped', 'Go to page 2: changes the page and the backdrop'], notes: 'The finger is in the yellow Start tab. Go to page is in the red End tab; there is one for each page.' },
    { use: 'steps' },
    { t: 'Think', q: 'Does your quiz match the design? How do you know?', notes: 'Check line by line. Next lesson: the same quiz with a new question.' }
  ],
  'tc2b-4-change': [
    { t: 'Spot the change', table: [['', 'Old design', 'New design'], ['Question', 'Which one is the Moon?', 'Which one is the robot?'], ['Right answer', 'Moon', 'Robot'], ['Wrong answer', 'Sun', 'Dog'], ['Backdrop', 'Moon base', 'Deep space']], q: 'What stays the same?', notes: 'The sequences keep their shape: tap, say, go to page. Only the words and pictures change.' },
    { t: 'The Moon quiz', pic: true, b: ['It works already', 'Today you change it'], notes: 'Play the quiz once so everyone remembers it.' },
    { t: 'Three things to change', b: ['The question: type in Zib’s say block', 'The characters: the paint palette on each card', 'The backdrop: double-tap page 1'], notes: 'Model each change on the board. After each one, run the quiz again.' },
    { t: 'Design first', q: 'What is your new question? Which answer is right?', notes: 'Pairs fill in the design sheet before they change the project. One right answer, one wrong answer.' },
    { use: 'steps' },
    { t: 'Think', q: 'Does your quiz match your new design?', notes: 'Swap with another pair and play. Next lesson: a design that is all your own.' }
  ],
  'tc2b-5-make': [
    { t: 'Project: my own quiz', pic: true, lead: 'Design a quiz question, then make it.', notes: 'The starter has Zib, a question page and a Well done page. Everything else is the pupils’ own.' },
    { t: 'A good quiz has…', b: ['A question on the green flag', 'Two answers to tap', 'A right answer that goes to another page', 'A wrong answer that does something else', 'A program with four or more blocks'], notes: 'These are the success criteria. Keep them on show while pupils work.' },
    { t: 'Design it first', table: [['Character', 'Algorithm'], ['Zib', 'On the flag: say the question'], ['Right answer', 'When tapped: say…, …, go to page 2'], ['Wrong answer', 'When tapped: say…, …']], notes: 'Pairs write or draw their own. Ask them to read the algorithm for the right answer aloud.' },
    { use: 'steps' },
    { t: 'Check it', q: 'Does your quiz match your design?', notes: 'Tick the success criteria together. Pupils save their quiz for next lesson.' }
  ],
  'tc2b-6-improve': [
    { t: 'Does it match?', table: [['Character', 'The design says'], ['Zib', 'Ask: Which one is the rocket?'], ['Rocket', 'When tapped: say Yes!, go to page 2'], ['Planet', 'When tapped: say Try again!']], notes: 'Play the starter. Tapping the planet moves on; tapping the rocket starts the question again. Neither matches the design.' },
    { t: 'The rocket quiz', pic: true, q: 'Can you find two bugs?', notes: 'A bug is a mistake in a program. Debugging is finding it and fixing it.' },
    { t: 'How to debug', b: ['Run it', 'Compare it with the design', 'Find the block that is wrong', 'Fix it and run it again'], notes: 'Read the planet’s blocks aloud against the design. The go to page block should not be there.' },
    { t: 'Make it better', b: ['A second question on page 2', 'A sound', 'A repeat with a hop inside', 'Another wrong answer'], q: 'Which one will you add?', notes: 'Page 2 already has Zib, the Moon and the Sun. Page 3 is the Well done page.' },
    { use: 'steps' },
    { t: 'Look back', q: 'What bug did you fix? What did you add?', notes: 'Pupils tell a partner. Finish by looking back over the unit: starts, outcomes, designs and their own quiz.' }
  ]
};
