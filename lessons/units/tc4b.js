// Repetition in games — a Stage Lab unit of six lessons for Year 4. It follows the Teach Computing Curriculum unit
// "Year 4, Programming B: Repetition in games" lesson by lesson (same order, same learning objectives), with CodeJump's
// own setting (a fairground at night), characters, artwork and starter projects. See lessons/units/README.md.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
// Starters, pictures, answers and project criteria: lessons/builds/tc4b/unit.mjs. Tests: tests/unit-tc4b.test.mjs.

const N = 'Repetition in games';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const tc = (lesson, title) => ({ year: 4, unit: 'Programming B: Repetition in games', lesson, title });
const B = { ks: 'ks2', years: 'Year 4', minutes: 60, type: 'stage', tool: 'Stage Lab blocks' };
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc4b-1-shapes', unit: u(1), title: 'Shapes of light', ...B, tc: tc(1, 'Using loops to create shapes'),
    summary: 'Count-controlled loops in blocks. Glim the firefly draws a triangle of light over the fairground with a repeat loop. Pupils predict what the loop will draw, then change its numbers to draw a square and a hexagon.',
    objective: 'We are learning to use count-controlled loops in a block-based programming environment.',
    success: ['I can describe an everyday task that has a part which repeats.', 'I can predict what a loop will draw before I run it.', 'I can change a loop so that it draws the shape I am given.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['repetition', 'doing the same instructions more than once'], ['loop', 'the block that makes instructions repeat'], ['count-controlled loop', 'a loop that repeats a set number of times'], ['predict', 'say what you think will happen before you run the code'], ['value', 'a number in a block that you can change']],
    need: [...DEV, 'Mini whiteboards for predictions'],
    plan: [
      { min: 8, title: 'Again and again', html: '<p>Give the class a short routine: “Clap, stamp, clap, stamp, clap, stamp, bow.” <b>Ask:</b> which part repeated? How many times? Write it a shorter way: “Repeat 3 times: clap, stamp. Then bow.” Pairs think of an everyday task with a part that repeats (brushing teeth, a ride going round, skipping) and say it as instructions with “repeat”.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Glim the firefly is above the fairground. Click Glim and read the blocks aloud. Point to the <b>repeat 3</b> block: move 160 steps, turn right 120 degrees, wait. <b>Ask:</b> what will Glim draw? Pupils write a prediction. Press <b>Run</b>: a triangle.</p><p>If the class has used the Turtle Lab, link it: this is the same idea as <b>repeat 3 [fd 160 rt 120]</b>, built from blocks. The loop is <b>count-controlled</b>: it stops after 3 goes.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They predict and run the triangle, then change the two values to draw a square (repeat 4, turn right 90). Next they add a second script on the space key for a hexagon (repeat 6, move 100 steps, turn right 60 degrees).</p><p>Common slips: changing the count but not the turn, so the shape does not close; leaving out the wait, so the shape appears all at once; putting pen up inside the loop.</p><p>Answer: green flag script with repeat 4 [move 160 steps, turn right 90 degrees, wait 0.3 seconds]; space key script: set pen colour, pen down, repeat 6 [move 100 steps, turn right 60 degrees, wait 0.3 seconds], pen up.</p>' },
      { min: 10, title: 'Predict, then check', html: '<p>Show the two snippets on the slide. Pupils predict each shape on whiteboards before anyone runs it (a pentagon, an octagon). Test one on the board. <b>Ask:</b> multiply the number of sides by the turn each time. What do you notice? (It is always 360.)</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> what does the number in the repeat block control? What would repeat 3 do with a turn of 90? (Three sides of a square, not closed.) Thumbs up, sideways or down for each “I can”. Next lesson: loops that never stop.</p>' }
    ],
    support: 'Give pupils a card with the square’s two values (4 and 90) and let them test those first. Ask them to trace the shape in the air as the loop runs.',
    stretch: 'Draw a pentagon (5 sides, turn 72) and an octagon (8 sides, turn 45) in different colours. Can they draw a star with repeat 5 and a turn of 144?',
    assess: ['Describes an everyday task using the word repeat', 'Predicts the shape a repeat loop will draw', 'Changes the count and the turn to draw a given shape'],
    steps: [
      { t: 'Predict', d: 'Click Glim and read the blocks. What will Glim draw? Tell your partner before you run it.' },
      { t: 'Run it', d: 'Press Run. Were you right? Count the sides.' },
      { t: 'Find the loop', d: 'Find the repeat block. Which number says how many times? Which number is the turn?' },
      { t: 'Draw a square', d: 'Change repeat 3 to repeat 4. Change turn right 120 to turn right 90. Press Run.' },
      { t: 'A second shape', d: 'From Events add “when space key pressed”. Under it put pen down, then a repeat 6 with move 100 steps, turn right 60 degrees and wait 0.3 seconds inside. End with pen up.' },
      { t: 'Test', d: 'Press Run, then press space. Do you get a hexagon? Add “set pen colour to” above pen down for a new colour.' },
      { t: 'Challenge', d: 'Draw a pentagon: 5 sides with a turn of 72. Then an octagon: 8 sides with a turn of 45.' }
    ]
  },
  {
    id: 'tc4b-2-dancers', unit: u(2), title: 'Dance all night', ...B, tc: tc(2, 'Different loops'),
    summary: 'Infinite loops and count-controlled loops. Three dancers are on the fairground bandstand: Cog dances for ever, Jive hops four times and Rumba sways once. Pupils change the loops to get a given result and decide which kind of loop fits each job.',
    objective: 'We are learning to explain the difference between an infinite loop and a count-controlled loop.',
    success: ['I can change a loop to get the result I am given.', 'I can choose when to use a repeat loop and when to use a forever loop.', 'I can spot that more than one script runs at the same time.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['infinite loop', 'a loop that never stops by itself (the forever block)'], ['count-controlled loop', 'a loop that repeats a set number of times (the repeat block)'], ['forever', 'the block that repeats what is inside it until you press Stop'], ['at the same time', 'two or more scripts running together']],
    need: [...DEV, 'A list of jobs to sort: repeat or forever?'],
    plan: [
      { min: 8, title: 'Stop or never stop', html: '<p>Play two clapping games. First: “Clap 4 times.” Then: “Keep clapping until I say stop.” <b>Ask:</b> what was different? In the first you knew the count. In the second you did not. Name them: a <b>count-controlled loop</b> and an <b>infinite loop</b>. In CodeJump these are the <b>repeat</b> and <b>forever</b> blocks.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter: Cog the robot, Jive the bunny and Rumba the bear on the bandstand. Click each dancer and read the script. <b>Ask:</b> who will stop first? Who will never stop? Press <b>Run</b> and watch for ten seconds. Rumba sways once, Jive hops four times, Cog keeps going until you press <b>Stop</b>.</p><p>Point out that all three scripts started together when you pressed Run. The computer runs them <b>at the same time</b>.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: change Jive’s count so she hops exactly 8 times; wrap Rumba’s sway in a <b>forever</b> block; give Cog a second green flag script that changes the lights 6 times with <b>next backdrop</b>.</p><p>Common slips: dropping the forever block below the sway blocks instead of round them; changing the wait instead of the count; putting next backdrop inside Cog’s forever loop, so the lights never stop.</p><p>Answer: Jive repeat 8; Rumba forever [turn right 15, wait 0.3, turn left 15, wait 0.3]; Cog’s second script repeat 6 [next backdrop, wait 0.5 seconds].</p>' },
      { min: 12, title: 'Which loop?', html: '<p>Read out jobs. Pupils show R (repeat) or F (forever): a countdown from 10; music that plays for the whole game; three cheers; a fish that swims across a screensaver; knocking on a door twice; the big wheel turning all evening. <b>Ask:</b> how did you decide? (Do I know how many times?)</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> why can no block join underneath a forever block? (Nothing after it would ever run.) Thumbs for each “I can”. Next lesson: a sign where every letter has its own loop.</p>' }
    ],
    support: 'Work on one dancer at a time and leave the challenge. Ask pupils to count Jive’s hops aloud so they see what the count does.',
    stretch: 'Make Jive spin once after her hops (repeat 12 with turn right 30 degrees). Give Rumba a second script so he also changes costume for ever.',
    assess: ['Changes the count of a repeat loop to meet a given result', 'Chooses forever for actions that should not stop and repeat for a known count', 'Explains that the three dancers’ scripts run at the same time'],
    steps: [
      { t: 'Predict', d: 'Click each dancer and read the blocks. Who will stop first? Who will never stop?' },
      { t: 'Run it', d: 'Press Run and watch for 10 seconds. Press Stop. Were you right?' },
      { t: 'Jive hops 8 times', d: 'Click Jive. Change one number so Jive hops exactly 8 times. Run it and count.' },
      { t: 'Rumba sways all night', d: 'Click Rumba. From Control, put a forever block under the green flag block. Move the four sway blocks inside it.' },
      { t: 'Flash the lights', d: 'Click Cog. Add a second “when green flag clicked”. Under it put repeat 6 with “next backdrop” and “wait 0.5 seconds” inside.' },
      { t: 'Test', d: 'Press Run. Do the lights change 6 times while everyone dances? Which loops stopped? Which are still going?' },
      { t: 'Challenge', d: 'Make Jive spin after her hops: a repeat 12 with turn right 30 degrees inside.' }
    ]
  },
  {
    id: 'tc4b-3-sign', unit: u(3), title: 'Light up the sign', ...B, tc: tc(3, 'Animate your name'),
    summary: 'Loops that run at the same time. The fairground sign spells FAIR, but only the F is flashing. Pupils design a different repeated action for each letter, build the loops, check that they all run together, and then add a letter of their own name.',
    objective: 'We are learning to design an animation with two or more loops that run at the same time.',
    success: ['I can choose an action to repeat for each letter.', 'I can explain what each repeated action should look like.', 'I can say how well my loops work and make them better.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['design', 'a plan of what the program will do, made before building it'], ['animation', 'pictures that seem to move'], ['costume', 'one of the pictures a sprite can wear'], ['at the same time', 'two or more loops running together'], ['evaluate', 'decide how well something works and how to improve it']],
    need: [...DEV, 'A planning sheet: one row for each letter (letter, action to repeat, blocks)'],
    plan: [
      { min: 8, title: 'One letter is lit', html: '<p>Open the starter and press <b>Run</b>. Only the F flashes. Click F and read its script: a <b>forever</b> loop with next costume and a wait. <b>Ask:</b> why does it never stop? What would the sign look like if every letter did something different, all together?</p>' },
      { min: 12, title: 'Design', html: '<p>Show the planning table. For each letter pupils choose one action to repeat and write what it should look like: for example A grows and shrinks, I hops, R rocks from side to side. They write the blocks they think they need. <b>Ask:</b> how will each letter get back to where it started, so the loop can go round again?</p>' },
      { min: 25, title: 'Build', html: '<p>Pupils follow the Lesson card and build one loop for each letter, testing after each one. Every letter needs its own green flag block and its own forever loop.</p><p>Common slips: no wait blocks, so nothing seems to happen; change size by 20 without the matching −20, so the letter keeps growing; building every loop on the same sprite.</p><p>Example answer: A forever [change size by 20, wait 0.3, change size by −20, wait 0.3]; I forever [change y by 30, wait 0.2, change y by −30, wait 0.2]; R forever [turn right 15, wait 0.2, turn left 15, wait 0.2].</p>' },
      { min: 10, title: 'Evaluate, then your name', html: '<p>Pairs watch each other’s sign. <b>Ask:</b> does every loop do what the design says? Which action is too fast or too slow? Pupils change one value and say why. Then they add a new sprite, type a letter of their own name in the paint editor with the Text tool and give it a loop.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> how many loops are running at once in your sign? How do you know they run together and not one after the other? Thumbs for each “I can”. Next lesson: changing the loops in a game.</p>' }
    ],
    support: 'Give the three example loops on a card, one for each letter. Pupils build them, then change one number in each.',
    stretch: 'Spell your whole name with new sprites. Give one letter two scripts, so it flashes and moves at the same time.',
    assess: ['Chooses a repeated action for each sprite and records it in a design', 'Builds two or more loops that run at the same time', 'Evaluates the loops against the design and improves a value'],
    steps: [
      { t: 'Look', d: 'Press Run. Only the F flashes. Click F and read its forever loop.' },
      { t: 'Plan', d: 'Choose a different action to repeat for A, I and R. Write each one on your planning sheet.' },
      { t: 'Build A', d: 'Click A. Add “when green flag clicked” and a forever block. Put your action inside with waits, for example change size by 20, wait 0.3 seconds, change size by -20, wait 0.3 seconds.' },
      { t: 'Build I and R', d: 'Give I and R their own green flag block and forever loop, with a different action in each.' },
      { t: 'Test', d: 'Press Run. Do all four letters move at the same time? Does each one get back to where it started?' },
      { t: 'Improve', d: 'Change a wait or another number to make one letter better. Tell your partner what you changed and why.' },
      { t: 'Your name', d: 'Press Add for a new sprite. Click Costume, then Edit in the paint editor. Use Text to type a letter of your name. Give it a loop too.' }
    ]
  },
  {
    id: 'tc4b-4-lanterns', unit: u(4), title: 'Catch the lanterns', ...B, tc: tc(4, 'Modifying a game'),
    summary: 'Changing the loops in a game that is already made. Paper lanterns float over the fair and the player clicks them to score before Cog’s clock runs out. Pupils match the game to its design, change the Gold lantern’s infinite loop, then re-use the code on the Blue lantern and change it.',
    objective: 'We are learning to change an infinite loop in a game that is already made.',
    success: ['I can find the parts of a loop that can be changed.', 'I can explain what my change did.', 'I can re-use code on another sprite.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['modify', 'change a program that already works'], ['infinite loop', 'a loop that never stops by itself'], ['re-use', 'use code again in a new place'], ['variable', 'a named number the program remembers, like score or time'], ['design', 'the plan that says what each sprite should do']],
    need: [...DEV, 'The game design table on the board (it is on the slides)'],
    plan: [
      { min: 8, title: 'Play and spot', html: '<p>Open the starter and play it on the board. Click a lantern: the score goes up and it jumps away. <b>Ask:</b> what repeats in this game? (The lanterns keep moving. The clock counts down.) Which lantern does nothing yet?</p>' },
      { min: 10, title: 'Match the design', html: '<p>Show the design table. Click the Red lantern and read its two scripts. Match each row of the design to blocks: <b>forever</b> [move 4 steps, if on edge, bounce] is the floating; <b>when this sprite clicked</b> is the catching. <b>Ask:</b> which parts of the loop could we change? (The number of steps. We could also add blocks inside.) Look at Cog: his countdown is a <b>repeat 30</b>, a count-controlled loop.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. First they make the Gold lantern match the design: move 8 steps inside the loop and set size to 60 % above it. Then they build Red’s two scripts again on the Blue lantern and change them: move 6 steps, turn right 3 degrees inside the loop, and 2 points for a catch.</p><p>Common slips: set size inside the forever loop (it works, but it is done again and again for no reason); turn right outside the loop, so Blue only turns once; forgetting the bounce.</p><p>Ask pupils to explain each change: “I changed 4 to 8, so the lantern moves twice as far each time round the loop.”</p>' },
      { min: 10, title: 'Explain your changes', html: '<p>Pairs play each other’s game and check it against the design table. Each pupil explains one change and its effect. <b>Ask:</b> what would happen if the wait in Cog’s loop was 0.5 seconds? (The clock would run twice as fast.)</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> why was it quicker to re-use Red’s code than to start again? Thumbs for each “I can”. Next lesson: you look at one more project, then design your own game.</p>' }
    ],
    support: 'Do the Gold lantern together. For the Blue lantern, give a printed picture of Red’s two scripts to build from.',
    stretch: 'Change Cog’s countdown to 20 seconds. Make the Red lantern change size by 1 each time round its loop. What happens, and how could you stop it getting too big?',
    assess: ['Identifies the values and blocks inside a loop that can be changed', 'Explains the effect of a change to an infinite loop', 'Re-uses a script on a new sprite and modifies it'],
    steps: [
      { t: 'Play', d: 'Press Run and click the lanterns. Watch score and time. Which lantern does nothing?' },
      { t: 'Match the design', d: 'Click Red lantern. Find the forever loop. Which blocks match each line of the design on the board?' },
      { t: 'Fix Gold', d: 'Click Gold lantern. The design says smaller and faster. Change move 4 steps to move 8 steps. Add “set size to 60 %” above the forever block.' },
      { t: 'Test', d: 'Press Run. Is Gold smaller and faster? Tell your partner what each change did.' },
      { t: 'Code for Blue', d: 'Click Blue lantern. It has no code. Build the same two scripts that Red lantern has. Use go to x 250 y 60.' },
      { t: 'Change Blue’s loop', d: 'Make it move 6 steps. Add “turn right 3 degrees” inside the forever loop. Make a click change score by 2.' },
      { t: 'Test again', d: 'Play the whole game. Does every lantern match the design?' },
      { t: 'Challenge', d: 'Click Cog. Change one number so the game lasts 20 seconds. Is that loop infinite or count-controlled?' }
    ]
  },
  {
    id: 'tc4b-5-flyers', unit: u(5), title: 'Design a night flyers game', ...B, tc: tc(5, 'Designing a game'),
    summary: 'A design lesson. Pupils explore a model project in which a rocket, a balloon and a kite each fly with an infinite loop. They say how repetition is used, try one idea out on the Owl, choose the parts they want to borrow and design their own fairground game on paper.',
    objective: 'We are learning to design a project that uses repetition.',
    success: ['I can say how repetition is used in a project.', 'I can choose parts of a project to use in my own design.', 'I can write a design that explains what my game will do.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['model project', 'a finished example to learn from'], ['algorithm', 'the steps a sprite will follow, written in words'], ['design', 'the plan for a project: what it looks like and what each sprite does'], ['infinite loop', 'a loop that never stops by itself'], ['count-controlled loop', 'a loop that repeats a set number of times']],
    need: [...DEV, 'A game design sheet for each pupil: a box to draw the game, and for each sprite “What it does again and again”, “Which loop” and “What the player does”'],
    plan: [
      { min: 8, title: 'Watch the model', html: '<p>Open the starter and press <b>Run</b>. A rocket, a balloon and a kite fly over the fair. The Owl waits in the corner. <b>Ask:</b> how do you think each one keeps moving? Would a repeat 10 be enough?</p>' },
      { min: 12, title: 'How is repetition used?', html: '<p>Click each flyer in turn and read its loop. Fill in the table together: Rocket, forever [move 7 steps, if on edge, bounce]; Balloon, forever [glide 3 secs to random position]; Kite, forever with two repeat 20 loops inside (up, then down). <b>Ask:</b> why does the Kite need count-controlled loops inside its infinite loop? Which flyer would be hardest to catch?</p>' },
      { min: 10, title: 'Try an idea', html: '<p>Pupils follow the first four steps of the Lesson card: they give the Owl a forever loop, borrowing blocks from the other flyers, and test it. A good try-out has a forever loop, a Motion block inside it and one part borrowed from another flyer. Example: forever [go to x −440 y 180, repeat 50 [next costume, change x by 16, wait 0.1 seconds]].</p>' },
      { min: 20, title: 'Design your game', html: '<p>Hand out the design sheets. Pupils design a fairground game for next lesson. It must have at least two sprites that keep moving with a forever loop, one repeat loop, something the player does (a click or a key) and a score or a message. For each sprite they write the algorithm in words: “For ever: move 5 steps, bounce off the edge. When clicked: score goes up by 1.”</p><p>Tell pupils that next lesson’s starter has the Owl, the Balloon, a Lantern and Cog ready to use, and that they can add more sprites.</p>' },
      { min: 10, title: 'Share and improve', html: '<p>Pairs explain their designs to each other. The listener asks: “What repeats? Which loop will you use? How do I score?” Pupils improve one thing on their sheet. Collect the sheets for next lesson. Thumbs for each “I can”.</p>' }
    ],
    support: 'Offer a part-filled design sheet for a catching game: two flyers and a score are written in, and pupils choose the movement for each flyer from the model.',
    stretch: 'Add a second level to the design: what changes after 10 points? Write the algorithm for a sprite that is worth more points because it is harder to catch.',
    assess: ['Explains how infinite and count-controlled loops are used in the model project', 'Selects loops from the model to use in their own design', 'Produces a design with an algorithm for each sprite'],
    steps: [
      { t: 'Watch', d: 'Press Run. Watch the Rocket, the Balloon and the Kite. The Owl is not flying yet.' },
      { t: 'Find the loops', d: 'Click each flyer and find its loop. Which use forever? Which one has repeat loops inside?' },
      { t: 'Try an idea', d: 'Click the Owl. Add a forever block under its blocks. Borrow blocks from another flyer to make it fly, for example next costume, change x by 16 and wait 0.1 seconds.' },
      { t: 'Test', d: 'Press Run. Does the Owl keep flying? Change one number and see what it does.' },
      { t: 'Choose your parts', d: 'Which loops will you use in your own game? Write them on your design sheet.' },
      { t: 'Design', d: 'Draw your game. For each sprite write what it does again and again, and what the player does to score.' },
      { t: 'Share', d: 'Explain your design to a partner. Change one thing to make it clearer.' }
    ]
  },
  {
    id: 'tc4b-6-game', unit: u(6), title: 'Project: build your fairground game', ...B, tc: tc(6, 'Creating your games'),
    summary: 'The unit project. Pupils build the game they designed last lesson: sprites that keep moving with infinite loops, a count-controlled loop, something for the player to do and a score. They follow their algorithms, fix mistakes, improve the design as they go, then showcase and evaluate.',
    objective: 'We are learning to create a project that uses repetition.',
    success: ['I can improve the algorithm in my design.', 'I can build a program that follows my design.', 'I can say what went well in the steps I followed and what I would change.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['refine', 'make a design or a program a little better'], ['algorithm', 'the steps a sprite will follow, written in words'], ['debug', 'find and fix a mistake'], ['evaluate', 'decide how well something works and how to improve it'], ['showcase', 'show your finished work to others']],
    need: [...DEV, 'Each pupil’s game design sheet from last lesson', 'A short evaluation slip: what went well, what I would change'],
    plan: [
      { min: 5, title: 'Designs out', html: '<p>Hand back the design sheets. Share the success criteria: two sprites with a forever loop, a repeat loop, something the player does, and a score or a message. Pupils read their own algorithms and fix anything that is not clear. That is <b>refining</b> the design.</p>' },
      { min: 5, title: 'Show me', html: '<p>Open the starter: the fairground with the Owl, the Balloon, a Lantern and Cog, all without code. Build one sprite from a design on the board: “For ever: move 5 steps, bounce off the edge” becomes <b>when green flag clicked</b>, <b>forever</b> [move 5 steps, if on edge, bounce]. Run it. Show <b>change score by 1</b> in Variables: the score variable is already made.</p>' },
      { min: 30, title: 'Build and test', html: '<p>Pupils follow the Lesson card and build from their design, one sprite at a time, testing after each. If a pupil changes their mind, they change the design sheet too.</p><p>Ask as you go round: “Which loop is this? When does it stop? Show me where your design says that.” A good start for Cog is set score to 0, show variable score, then a repeat loop that waits 1 second each time as the game clock.</p>' },
      { min: 12, title: 'Showcase', html: '<p>Half the class stay at their devices and half visit, then swap. Visitors play a game and tell the maker one loop they spotted and one thing they liked.</p>' },
      { min: 8, title: 'Evaluate', html: '<p>Pupils fill in the evaluation slip: which steps went well, what was hard to debug, and what they would change next time. Thumbs for each “I can”. <b>Ask:</b> where did you use an infinite loop and where a count-controlled loop, and why?</p>' }
    ],
    support: 'Build the example game together as a base (a flyer with a forever loop and a click to score). Pupils then change the numbers and add one idea from their own design.',
    stretch: 'Add a countdown with a time variable, like Cog’s clock in Catch the lanterns. Make a flyer that gets a little faster every time it is caught.',
    assess: ['Refines the algorithm in the design before and during building', 'Builds a program with infinite and count-controlled loops that follows the design', 'Evaluates the steps followed and suggests an improvement'],
    steps: [
      { t: 'Check your design', d: 'Read your design sheet. Is each sprite’s algorithm clear? Pick the first sprite to build.' },
      { t: 'First loop', d: 'Click that sprite. Add “when green flag clicked” and a forever block with its movement inside. Press Run.' },
      { t: 'Second loop', d: 'Give another sprite its own forever loop. Press Run. Do both move at the same time?' },
      { t: 'The player', d: 'Add “when this sprite clicked” to a flyer. Under it use “change score by 1” from Variables.' },
      { t: 'A repeat loop', d: 'Use a repeat block for something that happens a set number of times, like a countdown or a wobble when a flyer is caught.' },
      { t: 'Test and fix', d: 'Play your game. If something is wrong, change one thing and test again.' },
      { t: 'Showcase', d: 'Swap with a partner and play. Tell them one loop you spotted in their game.' },
      { t: 'Evaluate', d: 'What went well? What would you change next time?' }
    ]
  }
];

export const SLIDES = {
  'tc4b-1-shapes': [
    { t: 'Again and again', q: 'Which part repeats? How many times?', b: ['Clap, stamp, clap, stamp, clap, stamp, bow', 'Repeat 3 times: clap, stamp. Then bow.'], notes: 'Act it out. Pairs think of an everyday task with a part that repeats and say it with the word repeat.' },
    { t: 'Glim the firefly', pic: true, q: 'What will Glim draw?', notes: 'Open the starter and read the blocks aloud. Pupils write a prediction before you press Run.' },
    { t: 'A count-controlled loop', code: 'repeat 3\n    move 160 steps\n    turn right 120 degrees\n    wait 0.3 seconds', notes: 'Three sides, three turns: a triangle. The loop stops after 3 goes. The wait lets us watch each side appear.' },
    { use: 'steps' },
    { t: 'Predict, then check', table: [['Code', 'Shape?'], ['repeat 5: move 120, turn right 72', '?'], ['repeat 8: move 80, turn right 45', '?']], notes: 'Whiteboards first, then test one on the board. A pentagon and an octagon. Sides times turn is always 360.' },
    { t: 'Think', q: 'What would repeat 3 with a turn of 90 draw?', notes: 'Three sides of a square. It does not close. Next lesson: loops that never stop.' }
  ],
  'tc4b-2-dancers': [
    { t: 'Stop or never stop', b: ['Clap 4 times', 'Keep clapping until I say stop'], q: 'What is different?', notes: 'In the first you know the count. Name the two kinds: count-controlled and infinite.' },
    { t: 'Two kinds of loop', table: [['Loop', 'Block', 'Stops?'], ['Count-controlled', 'repeat 4', 'After 4 goes'], ['Infinite', 'forever', 'Only when you press Stop']], notes: 'Point to each block in the Control blocks.' },
    { t: 'On the bandstand', pic: true, q: 'Who will stop first? Who will never stop?', notes: 'Read each dancer’s script, predict, then run for ten seconds. All three scripts start together.' },
    { use: 'steps' },
    { t: 'Which loop?', b: ['A countdown from 10', 'Music for the whole game', 'Three cheers', 'The big wheel turning all evening'], notes: 'Pupils show R for repeat or F for forever. The test: do I know how many times?' },
    { t: 'Think', q: 'Why can no block join underneath forever?', notes: 'Nothing after it would ever run. Next lesson: a sign where every letter has its own loop.' }
  ],
  'tc4b-3-sign': [
    { t: 'The fairground sign', pic: true, q: 'Which letter is lit? Why does it never stop?', notes: 'Run the starter. F has a forever loop with next costume and a wait.' },
    { t: 'Design first', table: [['Letter', 'Action to repeat', 'Blocks I need'], ['F', 'flash', 'next costume, wait'], ['A', '?', '?'], ['I', '?', '?'], ['R', '?', '?']], notes: 'Pupils choose a different action for each letter. Ideas: grow and shrink, hop, rock, spin.' },
    { t: 'There and back', code: 'forever\n    change y by 30\n    wait 0.2 seconds\n    change y by -30\n    wait 0.2 seconds', q: 'Why does the hop need both changes?', notes: 'The letter must get back to the start so the loop can go round again. Without the waits it is too quick to see.' },
    { use: 'steps' },
    { t: 'Evaluate', b: ['Does each loop do what the design says?', 'Is anything too fast or too slow?', 'What will you change?'], notes: 'Pairs watch each other’s sign and change one value.' },
    { t: 'Think', q: 'How many loops are running at once in your sign?', notes: 'One for each letter, all started by the green flag. Next lesson: changing the loops in a game.' }
  ],
  'tc4b-4-lanterns': [
    { t: 'Catch the lanterns', pic: true, q: 'What repeats in this game?', notes: 'Play it on the board. The lanterns keep moving and the clock counts down. The Blue lantern does nothing yet.' },
    { t: 'The design', table: [['Sprite', 'Again and again', 'When clicked'], ['Red lantern', 'move 4 steps, bounce', 'score up 1, jump away'], ['Gold lantern', 'smaller (60 %), move 8 steps, bounce', 'score up 1, jump away'], ['Blue lantern', 'move 6 steps, turn right 3, bounce', 'score up 2, jump away'], ['Cog', 'counts time down from 30', '']], notes: 'Keep this slide up while pupils work. Red already matches. Gold and Blue do not.' },
    { t: 'Inside the loop', code: 'forever\n    move 4 steps\n    if on edge, bounce', q: 'Which parts could we change?', notes: 'The number of steps. We can also add blocks inside. Cog’s clock is a repeat 30: count-controlled.' },
    { use: 'steps' },
    { t: 'Explain your change', b: ['I changed … to …', 'So now the lantern …'], notes: 'Each pupil explains one change and its effect to a partner.' },
    { t: 'Think', q: 'Why was it quicker to re-use Red’s code?', notes: 'It already works, so only the differences need changing. Next lesson: design your own game.' }
  ],
  'tc4b-5-flyers': [
    { t: 'Night flyers', pic: true, q: 'How does each one keep moving?', notes: 'Run the model project. Three flyers move. The Owl waits for your idea.' },
    { t: 'How is repetition used?', table: [['Flyer', 'Loop', 'What repeats'], ['Rocket', 'forever', 'move 7 steps, bounce'], ['Balloon', 'forever', 'glide to a random place'], ['Kite', 'forever with two repeats inside', 'up 20 times, down 20 times']], notes: 'Click each flyer and fill the table in together. The Kite has count-controlled loops inside an infinite loop.' },
    { use: 'steps' },
    { t: 'Your game must have', b: ['Two sprites that keep moving (forever)', 'A repeat loop', 'Something the player does: a click or a key', 'A score or a message'], notes: 'These are next lesson’s success criteria. Pupils write an algorithm in words for each sprite.' },
    { t: 'An algorithm in words', b: ['For ever: move 5 steps, bounce off the edge', 'When clicked: score goes up by 1'], notes: 'Model one sprite’s row of the design sheet.' },
    { t: 'Share', q: 'What repeats? Which loop? How do I score?', notes: 'Partners ask these three questions. Pupils improve one thing. Collect the sheets.' }
  ],
  'tc4b-6-game': [
    { t: 'Your game must have', b: ['Two sprites that keep moving (forever)', 'A repeat loop', 'Something the player does: a click or a key', 'A score or a message'], notes: 'Pupils check their design against these before they start.' },
    { t: 'From design to blocks', pic: true, code: 'when green flag clicked\nforever\n    move 5 steps\n    if on edge, bounce', notes: 'Build one sprite from a design on the board. Show change score by 1 in Variables.' },
    { use: 'steps' },
    { t: 'Stuck? Debug it', b: ['Run it and watch one sprite', 'Read its blocks aloud', 'Change one thing', 'Test again'], notes: 'Remind pupils to change the design sheet if they change their mind.' },
    { t: 'Showcase', q: 'Which loops can you spot in your partner’s game?', notes: 'Half the class visit, half stay, then swap.' },
    { t: 'Evaluate', b: ['Which steps went well?', 'What was hard to debug?', 'What would you change next time?'], notes: 'Pupils fill in the evaluation slip. Where did you use each kind of loop, and why?' }
  ]
};
