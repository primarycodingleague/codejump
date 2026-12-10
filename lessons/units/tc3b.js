// Events and actions in programs — a Stage Lab unit of six lessons for Year 3. See lessons/units/README.md.
// It follows the Teach Computing Curriculum unit "Programming B: Events and actions in programs" (Year 3) lesson by lesson:
// same order, same learning objectives, six lessons. Each lesson has a ready-made starter that does the same job as the
// original unit's pupil files, made in CodeJump with our own characters and artwork.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
//
// OUR OWN SETTING: a garden. Skitter the beetle is steered through hedge mazes with the arrow keys. Doodle the crayon draws
// with the Pen blocks. Shelby the snail is the second player in lesson 1, the Sponge wipes the drawing and a Strawberry
// waits at the end of each maze. Starters + answers: lessons/builds/tc3b/unit.mjs; test: tests/unit-tc3b.test.mjs.
const N = 'Events and actions in programs';
const TC = 'Programming B: Events and actions in programs';
const base = (m, title) => ({ unit: `${N} · Block 1 · Lesson ${m}`, ks: 'ks2', years: 'Year 3', minutes: 60, type: 'stage', tool: 'Stage Lab blocks',
  tc: { year: 3, unit: TC, lesson: m, title } });
const DEV = ['A device with a keyboard per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc3b-1-keys', title: 'Keys for Skitter', ...base(1, 'Moving a sprite'),
    summary: 'Skitter the beetle moves when keys are pressed, but two of the keys are badly chosen. Pupils find out how an event (a key press) causes an action (a move), improve the keys, then choose keys for a second sprite so two players can share the keyboard.',
    objective: 'We are learning to explain how a sprite moves in a program that has already been made.',
    success: ['I can explain how an event causes an action.', 'I can choose which keys to use for actions and say why.', 'I can find a way to make a program better.'],
    curriculum: ['reason', 'ssr', 'design'],
    words: [['event', 'something that happens and starts some code, like a key press'], ['action', 'what the sprite does when the event happens'], ['sprite', 'a character or object you can program'], ['improve', 'change something to make it better']],
    need: [...DEV],
    plan: [
      { min: 8, title: 'When I clap', html: '<p>Play a quick game. “When I clap, stand up. When I tap the table, sit down.” Play a few rounds, then add a silly one: “When I touch my nose, jump.” <b>Ask:</b> what started each thing you did? Introduce the words: the clap is the <b>event</b>, standing up is the <b>action</b>. An event causes an action.</p>' },
      { min: 10, title: 'Meet Skitter', html: '<p>Open the starter on the board and press <b>Run</b>. Ask a pupil to press the arrow keys. Skitter the beetle moves right and left, but not up or down. Click Skitter and read the four scripts together. Each one is an event block (<b>when … key pressed</b>) with an action block under it.</p><p><b>Ask:</b> which keys move Skitter up and down? (Z and M.) Are they good choices? Why not? Which keys would be better?</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They test the starter, change Z and M to the up and down arrows, then give Shelby the snail four scripts of her own. They choose Shelby’s keys themselves. Many will pick W, A, S and D, or four keys that sit in a cross shape.</p><p>As you walk round, ask: “What is the event here? What is the action?” and “Why did you choose that key?”</p>' },
      { min: 12, title: 'Two players', html: '<p>Pairs share one keyboard. One steers Skitter and the other steers Shelby. Race from the stepping stones to the pond. <b>Ask:</b> do your hands get in each other’s way? Would different keys be better? Let pairs change a key and try again.</p>' },
      { min: 8, title: 'Plenary', html: '<p>Show two versions on the board. <b>Ask:</b> what was wrong with the first program? How did you make it better? Finish the sentence together: “When the ___ is pressed, the sprite ___.” Next lesson: steering Skitter through a maze.</p>' }
    ],
    support: 'Do Skitter’s two changes together on the board. For Shelby, give pupils the four keys to use (W up, S down, A left, D right) and build the first script with them.',
    stretch: 'Make the up and down moves bigger or smaller than the left and right moves. What is that like to play? Add a script so the space key sends Skitter back to the middle with “go to x 0 y 0”.',
    assess: ['Names the event and the action in a script', 'Chooses keys and gives a reason', 'Says what was wrong with the first program and how they improved it'],
    steps: [
      { t: 'Press Run', d: 'Press Run above the stage. Now press the arrow keys. Which way can Skitter the beetle move?' },
      { t: 'Find the odd keys', d: 'Click Skitter and read the four scripts. Press Z and press M. What do they do?' },
      { t: 'Choose better keys', d: 'On the Z script, click the key name and choose up arrow. Change M to down arrow.' },
      { t: 'Test it', d: 'Press Run and try all four arrow keys. Does each key match the way Skitter moves?' },
      { t: 'Wake up Shelby', d: 'Click Shelby the snail. Drag “when … key pressed” from Events. Put “change x by 10” from Motion under it. Pick a key for moving right.' },
      { t: 'Three more keys', d: 'Make three more scripts for Shelby: left is change x by -10, up is change y by 10, down is change y by -10. Pick a key for each.' },
      { t: 'Two players', d: 'Press Run. One of you steers Skitter and one steers Shelby. Race to the pond!' },
      { t: 'Explain', d: 'Tell your partner: which event starts each action? Why did you choose your keys?' }
    ]
  },
  {
    id: 'tc3b-2-maze', title: 'Through the hedge maze', ...base(2, 'Maze movement'),
    summary: 'Pupils program a sprite to move up, down, left and right through a hedge maze. They choose a character, pick a size that fits the paths, build the code for one direction, then copy and change it for the other three.',
    objective: 'We are learning to make a program that moves a sprite in four directions.',
    success: ['I can choose a character for my project.', 'I can choose a good size for a character in a maze.', 'I can program a sprite to move in four directions.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['maze', 'a puzzle of paths with one way through'], ['direction', 'the way something moves: up, down, left or right'], ['duplicate', 'make a copy of a block or a script'], ['modify', 'change something a little'], ['size', 'how big the sprite is']],
    need: [...DEV, 'A design sheet per pair: a table with two columns, “Event” and “Action” (optional)'],
    plan: [
      { min: 8, title: 'Four directions', html: '<p>Draw a cross on the board and label it up, down, left and right. Explain that the stage uses two numbers. <b>x</b> is how far across a sprite is. <b>y</b> is how far up it is. So “change x by 10” moves right and “change x by -10” moves left. “Change y by 10” moves up and “change y by -10” moves down. Pupils point the way as you call out each block.</p>' },
      { min: 10, title: 'Design first', html: '<p>Open the starter. Show the maze, the strawberry at the end and Skitter the beetle. <b>Ask:</b> what is the task? (Steer a sprite through the maze.) What is wrong with Skitter? (Too big for the paths.)</p><p>Write the design as a table: Event | Action. “When the right arrow is pressed | move right.” Pupils fill in the other three rows. Show <b>set size to … %</b> in Looks and try two or three sizes until the beetle fits between the hedges.</p>' },
      { min: 27, title: 'Build it', html: '<p>Pupils follow the Lesson card. They may keep Skitter or click <b>Add</b> to choose a character of their own. They build the set-up script (size, then start position), then one movement script. They test it, then duplicate it three times and modify the key and the action each time.</p><p>Common slip: a copied script where only the key was changed. Ask: “Read me this script. What is the event? What should the action be?”</p>' },
      { min: 10, title: 'Test in the maze', html: '<p>Pupils steer from the start stone to the strawberry without crossing a hedge. If the sprite does not fit, they change the size number and test again. While a key is held down its script runs again and again, so 10 steps at a time is quick. Pupils who find it hard to steer change each 10 to 5 and each -10 to -5. Quick finishers click <b>Backdrops</b>, choose <b>Hedge maze 2</b> and try that one too.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> which block did you copy? What did you have to change each time? Then ask: how could we prove that a sprite really went all the way through the maze? Take ideas. Next lesson we will leave a line behind us.</p>' }
    ],
    support: 'Give pupils the finished design table. Build the right arrow script together, then let them duplicate it. A card showing “x: left and right, y: up and down” helps.',
    stretch: 'Add a script for the strawberry: “when this sprite clicked” then “say Well done! for 2 secs”. Hold two arrow keys down together. What happens, and why?',
    assess: ['Chooses a character and a size that fits the paths', 'Builds one movement script, then duplicates and modifies it', 'Tests all four directions and fixes any that are wrong'],
    steps: [
      { t: 'Look at the maze', d: 'Your job: steer a sprite from the start stone to the strawberry. Use Skitter the beetle, or click Add to choose your own character.' },
      { t: 'Make it fit', d: 'Skitter is too big for the paths. Drag “when green flag clicked” from Events. Put “set size to 100 %” from Looks under it. Change 100 to 50.' },
      { t: 'Go to the start', d: 'Add “go to x 0 y 0” from Motion under your size block. Change it to x -360 y 160. Press Run. Does the sprite fit on the start stone?' },
      { t: 'Move right', d: 'Drag “when … key pressed” from Events and choose right arrow. Put “change x by 10” under it. Press Run and test it.' },
      { t: 'Duplicate it', d: 'Right-click the “when right arrow key pressed” block and choose Duplicate. Do this three times.' },
      { t: 'Modify the copies', d: 'Left arrow: change x by -10. Up arrow: change y by 10. Down arrow: change y by -10. Remember to change the key as well.' },
      { t: 'Through the maze', d: 'Press Run. Steer to the strawberry without touching a hedge. Too fast? Change each 10 to 5 and each -10 to -5.' },
      { t: 'Challenge', d: 'Click Backdrops and choose Hedge maze 2. Can you get through that one too?' }
    ]
  },
  {
    id: 'tc3b-3-lines', title: 'Doodle draws a line', ...base(3, 'Drawing lines'),
    summary: 'Pupils meet the Pen blocks. Doodle the crayon already moves with the arrow keys, using the code from last lesson. Pupils make it draw with “pen down”, decide how the program should set itself up when Run is pressed, and program a sponge that wipes the drawing.',
    objective: 'We are learning to change a program so that it works in a new setting.',
    success: ['I can use the Pen blocks to draw lines.', 'I can think about real pens when I make design choices.', 'I can choose blocks to set up my program.'],
    curriculum: ['ssr', 'design', 'reason'],
    words: [['pen down', 'put the tip on the page, so moving draws a line'], ['pen up', 'lift the tip off the page, so moving draws nothing'], ['erase all', 'wipe away every line that has been drawn'], ['set up', 'get everything ready at the start of a program']],
    need: [...DEV, 'A crayon and a sheet of paper, to show pen up and pen down'],
    plan: [
      { min: 8, title: 'A real crayon', html: '<p>Hold a crayon just above a sheet of paper and move it. <b>Ask:</b> why is there no line? Now touch the paper and move. Explain that <b>pen down</b> means the tip is down on the page, not that you have put the pen down on the table. <b>Pen up</b> means the tip is lifted. Pupils say “pen up” or “pen down” as you move the crayon.</p>' },
      { min: 10, title: 'Same code, new job', html: '<p>Open the starter and press <b>Run</b>. Doodle the crayon moves with the arrow keys. <b>Ask:</b> where have we seen this code before? (It is the maze code from last lesson, in a new place. The steps are 5 instead of 10, so drawing is neater.) Does Doodle draw? Open the <b>Pen</b> blocks and read their names. Predict what “pen down” will do, then add it under a “when green flag clicked” block and test.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: pen down, then a set-up that sends Doodle to the middle of the patio first, then a colour, then the Sponge. Leave time for free drawing: a house, a name, a snail.</p><p>Ask: “What should happen every time Run is pressed? Which blocks do that?”</p>' },
      { min: 12, title: 'Order matters', html: '<p>On the board, put “pen down” <b>above</b> “go to x 0 y 0” and press Run. A line shoots out of the crayon pot. <b>Ask:</b> why? (The tip was already down when Doodle moved.) Swap the two blocks and run again. Pupils check the order in their own set-up.</p><p>Note: pressing Run wipes old lines for you. “Erase all” is for wiping while the program is still running, which is the Sponge’s job.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> what does your program do to set up? Why does a drawing program need “pen down” at the start? Where else do people set things up before they begin (a board game, a football match)? Next lesson: more Pen tricks.</p>' }
    ],
    support: 'Give pupils the set-up script on a card: when green flag clicked, go to x 0 y 0, pen down. Let them act it out with a real crayon before they build it.',
    stretch: 'Add “set pen size to 8” to the set-up. Draw your initials. Which letters are hard to draw with four directions, and why?',
    assess: ['Uses pen down so that moving draws a line', 'Explains pen up and pen down using a real pen', 'Chooses set-up blocks and puts them in a sensible order'],
    steps: [
      { t: 'Move Doodle', d: 'Press Run. Move Doodle the crayon with the arrow keys. It moves, but does it draw?' },
      { t: 'Pen down', d: 'Drag “when green flag clicked” from Events. Put “pen down” from Pen under it. Press Run and move Doodle. Now it draws!' },
      { t: 'Out of the pot', d: 'Doodle starts in the crayon pot. Add “go to x 0 y 0” from Motion to your flag script, under pen down. Press Run. Where did that long line come from?' },
      { t: 'Fix the order', d: 'The pen was down when Doodle moved. Drag “go to x 0 y 0” ABOVE “pen down”. Press Run. The long line has gone.' },
      { t: 'Pick a colour', d: 'Add “set pen colour to” from Pen to your set-up. Click the colour square and choose a colour you like.' },
      { t: 'The Sponge', d: 'Click the Sponge. Give it “when this sprite clicked” from Events with “erase all” from Pen under it.' },
      { t: 'Draw!', d: 'Press Run. Draw a house or your first letter. Click the Sponge to wipe it and start again.' }
    ]
  },
  {
    id: 'tc3b-4-features', title: 'Crayon tricks', ...base(4, 'Adding features'),
    summary: 'Pupils develop their drawing program with more Pen blocks: lifting the pen, changing the line’s size and colour, and wiping the page. They predict what each block does, choose a sensible key for each feature, build the scripts and test them.',
    objective: 'We are learning to develop a program by adding features to it.',
    success: ['I can say what new blocks could add to my program.', 'I can choose good keys to turn on new features.', 'I can build more sequences of blocks to make my design work.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['feature', 'one useful thing a program can do'], ['develop', 'make a program better, bit by bit'], ['predict', 'say what you think will happen'], ['pen size', 'how thick the line is']],
    need: [...DEV, 'A design sheet per pair: a table with two columns, “Key” and “What it does” (optional)'],
    plan: [
      { min: 8, title: 'Predict', html: '<p>Open the starter and press <b>Run</b>. Doodle draws as before. Point to the six loose Pen blocks: pen up, pen down, change pen size by 1, change pen size by -1, set pen colour to, erase all. They do nothing yet, because no event starts them. For each one, pupils tell a partner what they think it will do.</p>' },
      { min: 10, title: 'One feature', html: '<p>Model one feature. Drag out <b>when … key pressed</b>, choose a key and join <b>pen up</b> under it. <b>Ask:</b> which key is a good choice? Why? (U for up is easy to remember.) Run it, press the key, then move. No line. Check the prediction. Explain that each new event and action is a <b>feature</b> of the program.</p>' },
      { min: 7, title: 'Design', html: '<p>Pairs fill in a table: Key | What it does. One row for each loose block. They should be able to say why they chose each key. Remind them that the arrow keys are already taken.</p>' },
      { min: 25, title: 'Build and test', html: '<p>Pupils follow the Lesson card, adding one feature at a time and testing each before moving on. Ask: “Show me that feature working. How do you know it works?”</p><p>Pupils then use their features to draw a picture that needs gaps, such as a dotted path, a face or their name.</p>' },
      { min: 10, title: 'Set up again', html: '<p>Ask a pupil to make the line very thick, press Stop and then Run. The line is still thick. <b>Ask:</b> how can we make every drawing start with the same line? Add <b>set pen size to 4</b> to the set-up, above pen down. Pupils add it, then show a partner their favourite feature. <b>Ask:</b> which key choices were easy to remember?</p>' }
    ],
    support: 'Give pupils a filled-in table: U pen up, D pen down, B bigger, S smaller, C colour, space erase all. Build the first two features together.',
    stretch: 'Add colour keys: R for red, G for green, Y for yellow, each with its own “set pen colour to” block. Add a key that sends Doodle home with pen up, go to x 0 y 0, then pen down.',
    assess: ['Predicts what a new block will do, then tests it', 'Chooses keys and explains the choice', 'Builds several event and action scripts that work'],
    steps: [
      { t: 'Run it', d: 'Press Run and draw with the arrow keys. Look at the six loose Pen blocks. What do you think each one does?' },
      { t: 'Lift the pen', d: 'Drag “when … key pressed” from Events. Choose the key U. Join the loose “pen up” block under it.' },
      { t: 'Pen down again', d: 'Make another key event and choose D. Join “pen down” under it. Press Run. Draw a line, press U, move, press D, draw again.' },
      { t: 'Bigger and smaller', d: 'Choose a key for “change pen size by 1” and a key for “change pen size by -1”. Build both scripts and test them.' },
      { t: 'Colour and wipe', d: 'Choose a key for “set pen colour to” and a key for “erase all”. Build them. Click the colour square to pick your colour.' },
      { t: 'Same start every time', d: 'Add “set pen size to 4” to your flag script, above pen down. Now every drawing starts with the same line.' },
      { t: 'Draw with your features', d: 'Press Run. Draw a dotted path or a face. You will need pen up and pen down for the gaps.' },
      { t: 'Explain your keys', d: 'Tell your partner which key does what. Why did you choose each key?' }
    ]
  },
  {
    id: 'tc3b-5-debug', title: 'Debug the garden path', ...base(5, 'Debugging movement'),
    summary: 'Pupils predict what a sequence will do, then test a drawing program against its design. The program has four bugs: a stray line at the start, an arrow key that goes the wrong way, an action that has come away from its event and a key that does the wrong thing. They find and fix each one, then add set-up blocks of their own.',
    objective: 'We are learning to find and fix bugs in a program.',
    success: ['I can test a program against a design.', 'I can match a piece of code to what it does.', 'I can change a program so that it matches its design.'],
    curriculum: ['reason', 'ssr', 'design'],
    words: [['bug', 'a mistake in a program'], ['debug', 'find and fix the mistakes'], ['design', 'the plan that says what the program should do'], ['test', 'run the program to check it'], ['sequence', 'blocks that run in order, one after another']],
    need: [...DEV, 'The design table for each pair (from the slides), with a column to tick'],
    plan: [
      { min: 8, title: 'Predict the sequence', html: '<p>Open the starter but do not press Run. Click Skitter and read the script aloud together, one block at a time. Remind pupils that “change y by -80” moves down one square. <b>Ask:</b> which flower will Skitter stop on: red, yellow or blue? Vote, then press <b>Run</b>. Talk about the block that moved Skitter back up. A sequence runs in order, and every block counts.</p>' },
      { min: 10, title: 'Test against the design', html: '<p>Show the design for Doodle (on the slides): Run starts Doodle on the start stone with no line drawn yet. Each arrow key moves that way. U lifts the pen. D puts it down. Press Run and test one row at a time. Tick or cross each row. Do not fix anything yet.</p>' },
      { min: 25, title: 'Debug it', html: '<p>Pupils follow the Lesson card, fixing one bug and testing before the next. The bugs: <b>the set-up</b> has pen down above go to, so a line is drawn across the garden. <b>Left arrow</b> has change x by 5 and should be -5. <b>Up arrow</b> has no action, because change y by 5 has come loose. <b>U</b> has pen down and should be pen up.</p><p>Ask: “Which row of the design is this script for? Read it to me. Does it match?”</p>' },
      { min: 12, title: 'Develop it', html: '<p>Pupils add set-up blocks of their own choice, such as set pen colour and set pen size, then trace the garden path from the start stone to the far end without the line crossing a hedge. Pairs swap seats and test each other’s program against the design.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> which bug was hardest to find? How did the design help? Agree some steps for debugging: test, compare with the design, fix one thing, test again. Next lesson: design and make your own maze project.</p>' }
    ],
    support: 'Tell pupils which script each bug is in and let them work out the fix. Cover up all but one row of the design at a time.',
    stretch: 'Add a key that makes the line bigger and a key that makes it smaller, then write the two new rows on the design. Put one new bug in the program for a partner to find.',
    assess: ['Tests each row of the design and records what really happens', 'Matches a script to the row of the design it belongs to', 'Fixes one bug at a time and tests again'],
    steps: [
      { t: 'Predict', d: 'Click Skitter and read the script. Do not press Run yet! Which flower will Skitter stop on? Tell your partner. Now press Run.' },
      { t: 'Read the design', d: 'Doodle should: start on the start stone with no line yet. Move the way of each arrow key. Lift the pen on U. Put it down on D.' },
      { t: 'Test it', d: 'Click Doodle. Press Run and try every key. Which parts do not match the design?' },
      { t: 'Bug 1: the stray line', d: 'Look at the flag script. The pen goes down before Doodle moves to the start. Drag “pen down” below “go to x -360 y 160”.' },
      { t: 'Bug 2: left', d: 'The left arrow moves Doodle right. In its script, change the 5 to -5.' },
      { t: 'Bug 3: up', d: 'The up arrow does nothing. Find the loose “change y by 5” block and join it under “when up arrow key pressed”.' },
      { t: 'Bug 4: the U key', d: 'U should lift the pen. Drag its “pen down” block away and put “pen up” from Pen in its place.' },
      { t: 'Test again', d: 'Press Run and check every row of the design. Then draw along the path from the start stone to the far end.' },
      { t: 'Develop it', d: 'Add set-up blocks of your own, such as “set pen colour to” and “set pen size to”, to the flag script above pen down.' }
    ]
  },
  {
    id: 'tc3b-6-project', title: 'Project: my maze challenge', ...base(6, 'Making a project'),
    summary: 'The design project. Pupils design and make their own maze challenge: a sprite that moves in four directions through a hedge maze, starts in the right place, and leaves a pen trail to show where it has been. They explain their design choices, build the project and evaluate it.',
    objective: 'We are learning to design and make a maze challenge.',
    success: ['I can make design choices and explain them.', 'I can build my design.', 'I can evaluate my project.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['design', 'a plan for what a program should do'], ['set up', 'get everything ready at the start of a program'], ['trail', 'a line that shows where a sprite has been'], ['evaluate', 'decide what works well and what could be better']],
    need: [...DEV, 'A design sheet per pair: which maze, which sprite and size, a table of keys and actions, and the set-up'],
    plan: [
      { min: 8, title: 'The brief', html: '<p>Open the starter. There are three mazes (click <b>Backdrops</b>), Skitter the beetle, Doodle the crayon and a strawberry. Nothing has any code. Share the <b>success criteria</b>: four keys move the sprite. A set-up script sends it to the start. It leaves a pen trail, and old lines can be wiped. There is one extra feature on a key of its own. Show the trail as proof that the sprite went all the way through.</p>' },
      { min: 12, title: 'Design', html: '<p>Pairs fill in the design sheet before they touch the blocks. Which maze? Which sprite, and what size? Where does it start? (The start stone is at x -360 y 160.) Which key does what? How big is each step? What is the extra feature? Each pair tells another pair one choice and the reason for it. Check designs before pupils begin.</p>' },
      { min: 25, title: 'Make it', html: '<p>Pupils build from their design, following the Lesson card. Remind them of the unit so far: events and actions (lesson 1), four directions and size (lesson 2), pen down and set-up (lesson 3), features on keys (lesson 4) and testing against a design (lesson 5).</p><p>Ask: “Show me where your design says that. Does the program match?”</p>' },
      { min: 10, title: 'Evaluate', html: '<p>Pairs swap seats and play each other’s maze. They tick the success criteria, then give a star (something that works well) and a wish (something to improve). Pupils make one change from their wish.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> which design choice are you most pleased with? What would you add with more time? Look back at the unit. An event causes an action, and a good set-up makes a program start the same way every time.</p>' }
    ],
    support: 'Give pupils a part-made design: Skitter at size 50, starting at x -360 y 160, with the arrow keys and steps of 5. They choose the pen colour, the pen size and the extra feature.',
    stretch: 'Give the strawberry a script: “when this sprite clicked”, then “say You made it! for 2 secs”. Make a two-player race with a second sprite, its own keys and its own pen colour.',
    assess: ['Explains design choices: sprite, size, keys and set-up', 'Builds a working program from the design', 'Evaluates the project against the success criteria and improves it'],
    steps: [
      { t: 'Design it', d: 'Choose a maze (click Backdrops) and a sprite. Write down your keys, your set-up and one extra feature.' },
      { t: 'Set up', d: 'Click your sprite. Start with “when green flag clicked”. Add “set size to … %” and “go to x -360 y 160” so it fits on the start stone.' },
      { t: 'Four directions', d: 'Make four “when … key pressed” scripts with “change x by” and “change y by”. Choose your step size: 5 and -5 are easy to steer.' },
      { t: 'Leave a trail', d: 'Add “set pen colour to” and “pen down” to the end of your set-up. Now the sprite shows where it has been.' },
      { t: 'Wipe the lines', d: 'Choose a key for “erase all” and build that script, so you can wipe the trail and try again.' },
      { t: 'An extra feature', d: 'Add one more idea on a key of its own: pen up, pen down, a bigger line or a new colour.' },
      { t: 'Test it', d: 'Press Run. Steer from the start stone to the strawberry. Does the trail stay on the path? Fix anything that does not match your design.' },
      { t: 'Evaluate', d: 'Swap with another pair and play their maze. Give a star and a wish. Then make one thing better in yours.' }
    ]
  }
];

export const SLIDES = {
  'tc3b-1-keys': [
    { t: 'Events and actions', lead: 'An event causes an action.', b: ['Event: I clap', 'Action: you stand up'], notes: 'Play the clapping game first. Then name the two parts: the event is what happens, the action is what it causes.' },
    { t: 'Meet Skitter', pic: true, q: 'Which keys move Skitter the beetle?', notes: 'Press Run on the board and let a pupil try keys. The arrows only move Skitter left and right. Z moves up and M moves down.' },
    { t: 'Good keys, bad keys', table: [['Event', 'Action', 'A good key?'], ['right arrow pressed', 'move right', '?'], ['left arrow pressed', 'move left', '?'], ['Z pressed', 'move up', '?'], ['M pressed', 'move down', '?']], notes: 'Fill in the last column together. Ask which keys would be better for up and down, and why.' },
    { use: 'steps' },
    { t: 'Two players', q: 'Which keys did you choose for Shelby, and why?', notes: 'Pairs share a keyboard. Good choices keep the two players’ hands apart and match the direction, such as W, A, S and D.' },
    { t: 'Think', lead: 'When the ___ is pressed, the sprite ___.', notes: 'Pupils finish the sentence for one of their own scripts. Next lesson: a maze.' }
  ],
  'tc3b-2-maze': [
    { t: 'Four directions', table: [['Block', 'Which way?'], ['change x by 10', 'right'], ['change x by -10', 'left'], ['change y by 10', 'up'], ['change y by -10', 'down']], notes: 'x is across, y is up and down. Cover the second column and let pupils point the way.' },
    { t: 'The hedge maze', pic: true, q: 'What is wrong with Skitter?', notes: 'The task: steer a sprite from the start stone to the strawberry. Skitter is too big for the paths.' },
    { t: 'Design first', table: [['Event', 'Action'], ['right arrow pressed', 'move right'], ['left arrow pressed', '?'], ['up arrow pressed', '?'], ['down arrow pressed', '?']], notes: 'Pupils fill in the three missing actions before building. This is the design.' },
    { t: 'Copy and change', b: ['Build one script and test it', 'Duplicate it three times', 'Change the key', 'Change the action'], notes: 'Show right-click, Duplicate. The usual slip is to change the key and forget the action.' },
    { use: 'steps' },
    { t: 'Think', q: 'How could we prove a sprite went all the way through the maze?', notes: 'Take ideas. Next lesson the sprite will leave a line behind it.' }
  ],
  'tc3b-3-lines': [
    { t: 'A real crayon', b: ['Pen down: the tip is on the page', 'Pen up: the tip is lifted'], q: 'When does a crayon draw?', notes: 'Show it with a real crayon and paper. Pen down does not mean putting the pen on the table.' },
    { t: 'Same code, new job', pic: true, q: 'Where have we seen this code before?', notes: 'Doodle moves with the same four scripts as the maze sprite. It does not draw yet.' },
    { t: 'Set up', lead: 'What should happen every time Run is pressed?', b: ['Go to the middle', 'Pen down', 'Choose a colour'], notes: 'These are the set-up blocks. They go under “when green flag clicked”.' },
    { use: 'steps' },
    { t: 'Order matters', code: 'when green flag clicked\npen down\ngo to x 0 y 0', q: 'What will this draw?', notes: 'A line from the crayon pot to the middle, because the tip was down when Doodle moved. Swap the two blocks to fix it.' },
    { t: 'Think', q: 'Why does a drawing program need a set-up?', notes: 'So that it starts the same way every time. Next lesson: more Pen blocks.' }
  ],
  'tc3b-4-features': [
    { t: 'Six new blocks', pic: true, q: 'What do you think each loose block does?', notes: 'Pen up, pen down, change pen size by 1, change pen size by -1, set pen colour to, erase all. They do nothing yet because no event starts them.' },
    { t: 'A feature', lead: 'A feature is one useful thing a program can do.', b: ['Event: a key is pressed', 'Action: a Pen block runs'], notes: 'Model one: when U key pressed, pen up. Ask why U is a good key for this.' },
    { t: 'Design your keys', table: [['Key', 'What it does'], ['U', 'pen up'], ['?', 'pen down'], ['?', 'bigger line'], ['?', 'smaller line'], ['?', 'new colour'], ['?', 'erase all']], notes: 'Pairs choose and say why. The arrow keys are already used.' },
    { use: 'steps' },
    { t: 'Same start every time', q: 'The line is still thick after Stop and Run. How can we fix that?', notes: 'Add “set pen size to 4” to the set-up, above pen down.' },
    { t: 'Think', q: 'Which of your keys was easiest to remember? Why?', notes: 'Keys that match the first letter of the action are easy to remember. Next lesson: debugging.' }
  ],
  'tc3b-5-debug': [
    { t: 'Predict', pic: true, q: 'Which flower will Skitter stop on?', notes: 'Read Skitter’s script together before running it. Change y by -80 is one square down. The last move goes back up, so Skitter stops on the yellow flower.' },
    { t: 'The design', table: [['Event', 'Action'], ['Run is clicked', 'go to the start stone, no line drawn yet'], ['an arrow key', 'move that way'], ['U', 'pen up'], ['D', 'pen down']], notes: 'This is what Doodle’s program should do.' },
    { t: 'Test against the design', table: [['Row', 'Works?'], ['Run', '?'], ['right arrow', '?'], ['left arrow', '?'], ['up arrow', '?'], ['down arrow', '?'], ['U', '?'], ['D', '?']], notes: 'Test one row at a time. Tick or cross. Do not fix anything yet. Four rows fail.' },
    { use: 'steps' },
    { t: 'How to debug', b: ['Test', 'Compare with the design', 'Fix one thing', 'Test again'], notes: 'Ask which bug was hardest to find and how the design helped.' }
  ],
  'tc3b-6-project': [
    { t: 'My maze challenge', pic: true, b: ['Three mazes', 'Skitter, Doodle and a strawberry', 'No code yet'], notes: 'The project for the unit. Click Backdrops to show the three mazes.' },
    { t: 'Success criteria', b: ['Four keys move your sprite', 'A set-up sends it to the start', 'It leaves a pen trail, and you can wipe it', 'One extra feature on a key of its own'], notes: 'Pupils tick these off as they build.' },
    { t: 'Design', b: ['Which maze?', 'Which sprite? What size?', 'Which key does what?', 'What happens when Run is pressed?'], q: 'Why did you choose that?', notes: 'Check designs before building. The start stone is at x -360 y 160.' },
    { use: 'steps' },
    { t: 'Evaluate', lead: 'A star (something that works well) and a wish (something to improve).', notes: 'Pairs play each other’s maze and check the success criteria.' },
    { t: 'Think', q: 'Which design choice are you most pleased with?', notes: 'End of the unit: an event causes an action, and a set-up makes a program start the same way every time.' }
  ]
};
