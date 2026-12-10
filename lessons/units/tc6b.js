// Sensing movement — a Stage Lab unit of six lessons for Year 6, taught on the on-screen micro:bit. See
// lessons/units/README.md. lessons.js merges it in.
// It follows the Teach Computing Curriculum unit "Year 6 – Programming B: Sensing movement" lesson by lesson: the same
// order, the same learning objectives, and for every lesson a ready-made starter that does the job of that unit's pupil
// activities, made in CodeJump with our own setting and artwork.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
// HONEST ABOUT THE KIT: the Teach Computing unit is taught with real micro:bits. This version is taught on screen, on the
// micro:bit in Stage Lab (buttons, shake and a compass slider on the stage). Every lesson's "need" says so, and says how
// a school that owns micro:bits can send the same program to a real one.
// OUR SETTING: Trail Club, a Year 6 walking club getting ready for a hill walk. Rowan the bear leads the walk.
// 1 Hello, micro:bit (first programs, buttons) · 2 Which path? (if, then, else with a random number) · 3 The bird tally
// (inputs change a variable) · 4 Which way is north? (compare the compass heading with values, in order) · 5 Project:
// design a step counter · 6 Project: make a step counter.
// Starters + answers: lessons/builds/tc6b/unit.mjs; test: tests/unit-tc6b.test.mjs.
const N = 'Sensing movement';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const Y6 = { ks: 'ks2', years: 'Year 6', minutes: 60, type: 'stage', tool: 'Stage Lab micro:bit blocks' };
const tc = (lesson, title) => ({ year: 6, unit: 'Programming B: Sensing movement', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];
const SCREEN = 'No kit is needed. The Teach Computing unit uses real micro:bits. This lesson works entirely on the on-screen micro:bit in Stage Lab.';
const REAL = 'Optional, if your school has micro:bit V2 boards and USB leads: the micro:bit button above the sprite list turns the blocks into a program for a real board. Chrome or Edge can send it down the lead. Other browsers download a .hex file to drag onto the MICROBIT drive. Try it on one board before the lesson.';

export const LESSONS = [
  {
    id: 'tc6b-1-hello', unit: u(1), title: 'Hello, micro:bit', ...Y6, tc: tc(1, 'The micro:bit'),
    summary: 'Pupils meet the micro:bit, a small computer with lights, buttons and sensors. They use what they know about programming in a new set of blocks: a picture when the program starts, words when button A is pressed and their own picture for button B. They test every part on the on-screen micro:bit, and learn how a program is sent to a real one.',
    objective: 'We are learning to create a program that runs on a controllable device.',
    success: ['I can use what I know about programming in a new set of blocks.', 'I can test my program on the on-screen micro:bit.', 'I can explain how a program gets onto a real micro:bit.'],
    curriculum: ['ssr', 'design'],
    words: [['micro:bit', 'a small computer you can program, with lights, buttons and sensors'], ['input', 'something the device senses, like a button press'], ['output', 'something the device does, like lighting its lights'], ['emulator', 'a copy of a device on the screen, used to test a program'], ['transfer', 'send a program from the computer to the device']],
    need: [...DEV, SCREEN, REAL, 'Optional: one real micro:bit, or a photo of one, to pass round'],
    plan: [
      { min: 8, title: 'A computer in your hand', html: '<p>Show a micro:bit or a photo of one. <b>Ask:</b> is this a computer? What can you see on it? Find the 25 lights, the two buttons A and B and the gold strip. Sort them: buttons are <b>inputs</b>, lights are <b>outputs</b>.</p><p>Say that the class will program a micro:bit on the screen. It behaves like the real one, so a program can be tested before it is sent to a real board.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Click the <b>micro:bit</b> sprite and read its code: <b>on start</b>, <b>show icon</b>. <b>Ask:</b> which blocks have you used before that do the same job? (When the green flag is clicked. Switch costume or say.) Press <b>Run</b>. A heart shows on the lights.</p><p>Click button A on the picture of the micro:bit. Nothing happens. Open the <b>micro:bit</b> group of blocks, then <b>Input</b>, and drag out <b>on button A pressed</b>. Add <b>show string</b> from <b>Basic</b>. Run it and press A.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They change the start picture, make button A scroll a word and make button B show a picture they design in the <b>show leds</b> grid. They test each event on the on-screen micro:bit.</p><p>Common slips: blocks left loose and not joined under an event; two <b>on button A pressed</b> blocks; a long word that takes a while to scroll, so pupils think nothing is happening.</p>' },
      { min: 10, title: 'From screen to device', html: '<p><b>Ask:</b> where is the program now? (On this computer.) How could it get onto a real micro:bit? Explain <b>transfer</b>: the blocks are turned into a file, and the file is sent down a USB lead to the board. Click the <b>micro:bit</b> button above the sprite list to show the program written for a real board.</p><p>If you have real micro:bits, send one pupil’s program to a board now and compare it with the screen.</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> what was the same as programming you have done before? What was new? Name one input and one output. Thumbs up, sideways or down for each “I can”. Next lesson: a program that chooses.</p>' }
    ],
    support: 'Give button A its event together on the board. Pupils choose the word and test it, then copy the idea for button B with a ready-made icon instead of their own picture.',
    stretch: 'Make a short animation on start: two pictures with a wait block from Control between them, inside a repeat. Add “on button A+B pressed” with a surprise.',
    assess: ['Joins blocks under the right event in a new set of blocks', 'Tests each event on the on-screen micro:bit and fixes what is wrong', 'Explains that the program is sent to a real device as a file down a lead'],
    steps: [
      { t: 'Run it', d: 'Press Run. A heart shows on the micro:bit. Click button A on the picture of the micro:bit. Does anything happen?' },
      { t: 'Read the code', d: 'Click the micro:bit sprite. Find “on start” and “show icon”. Which blocks you know do the same job?' },
      { t: 'Change the start', d: 'Click the word heart in “show icon” and choose a different picture. Press Run to test.' },
      { t: 'Code button A', d: 'Open the micro:bit blocks and choose Input. Drag out “on button A pressed”. From Basic add “show string” and type a word.' },
      { t: 'Test button A', d: 'Press Run. Click button A on the micro:bit. Your word slides across the lights.' },
      { t: 'Code button B', d: 'Drag out another “on button A pressed” and change A to B. Add “show leds” from Basic. Click the squares to draw your own picture.' },
      { t: 'Test everything', d: 'Press Run. Check the start, button A and button B. Fix anything that is wrong.' },
      { t: 'Explain', d: 'Tell your partner one input and one output of your program. How would it get onto a real micro:bit?' }
    ]
  },
  {
    id: 'tc6b-2-path', unit: u(2), title: 'Which path?', ...Y6, tc: tc(2, 'Go with the flow'),
    summary: 'The trail splits in two and Trail Club cannot decide. Pupils shake the micro:bit to choose. The starter stores a random number in a variable, but only shows the number. Pupils add an if, then, else block so the program follows one of two routes and shows an arrow. They trace the flow on a flowchart.',
    objective: 'We are learning to explain that selection can control the flow of a program.',
    success: ['I can spot conditions in real life.', 'I can use a variable in an if, then, else block to choose what a program does.', 'I can trace which route a program takes.'],
    curriculum: ['ssr', 'reason'],
    words: [['selection', 'when a program chooses what to do next'], ['condition', 'a question that is true or false'], ['if, then, else', 'do one thing if the condition is true, another if it is false'], ['flow', 'the route a program takes through its instructions'], ['random', 'chosen by chance, so you cannot predict it']],
    need: [...DEV, SCREEN, REAL, 'Paper for a flowchart, one sheet per pair'],
    plan: [
      { min: 10, title: 'If, then, else', html: '<p>Give real conditions: <b>if</b> it is raining <b>then</b> we stay in <b>else</b> we go out. Pupils make their own for the school day and say them aloud. <b>Ask:</b> what are the only two answers to a condition? (True or false.)</p><p>Draw one as a flowchart: a diamond for the condition with two arrows leaving it. Only one route is followed each time.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. Click <b>Shake</b> under the micro:bit a few times. A 1 or a 2 shows. Read the code: <b>on shake</b>, <b>set path to random integer from 1 to 2</b>, <b>show number path</b>. <b>Ask:</b> which block makes the number? Where is it kept?</p><p>From <b>Control</b> drag in <b>if then else</b>. Build the condition <b>path = 1</b> with the <b>=</b> block from Operators. Put <b>show arrow West</b> in then and <b>show arrow East</b> in else. Shake again.</p>' },
      { min: 23, title: 'Your turn', html: '<p>Pupils follow the Lesson card to build the selection themselves, then test until they have seen both arrows. On paper they draw the flowchart of their program and trace it with a finger for path = 1 and path = 2.</p><p>Common slips: the variable dropped into the condition without the = block; both arrows put in then; the if block left outside <b>on shake</b>.</p>' },
      { min: 10, title: 'Trace the flow', html: '<p>Show a pupil’s program. Say “path is 2”. Pupils point to each block that runs, in order, and to the block that is skipped. <b>Ask:</b> could both arrows ever show after one shake? Why not?</p><p>Change the 1 in the condition to 3. <b>Predict:</b> what happens now? (The condition is never true, so it is always East.)</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> what does selection do to the flow of a program? Thumbs for each “I can”. Next lesson: buttons and movement that change a variable.</p>' }
    ],
    support: 'Build the condition path = 1 together on the board and leave it up. Pupils add the two arrows and test. Give the flowchart with the diamond already drawn.',
    stretch: 'Give the trail three paths: “random integer from 1 to 3”, and put a second if then else inside the else. Or turn it into a fortune teller that scrolls one of three answers with show string.',
    assess: ['Gives a real-life condition with two outcomes', 'Uses a variable in the condition of an if, then, else block', 'Traces which blocks run for a given value'],
    steps: [
      { t: 'Shake it', d: 'Press Run. Click Shake under the micro:bit a few times. Which numbers do you see?' },
      { t: 'Read the code', d: 'Click the micro:bit sprite. Find “set path to random integer from 1 to 2”. What does the variable path hold?' },
      { t: 'Add selection', d: 'From Control drag “if then else” under “set path to”. Drag “show number” to the bin.' },
      { t: 'Build the condition', d: 'From Operators drag the = block into the gap after if. Put path (from Variables) on the left and type 1 on the right.' },
      { t: 'Two routes', d: 'From the micro:bit blocks, Basic, put “show arrow” in then and choose West. Put another in else and choose East.' },
      { t: 'Test it', d: 'Press Run and shake again and again. Keep going until you have seen both arrows.' },
      { t: 'Draw the flow', d: 'On paper draw your program as a flowchart. Trace it with your finger when path is 1, then when path is 2.' },
      { t: 'Predict', d: 'Change the 1 in your condition to 3. What will happen? Test it, then change it back.' }
    ]
  },
  {
    id: 'tc6b-3-tally', unit: u(3), title: 'The bird tally', ...Y6, tc: tc(3, 'Sensing inputs'),
    summary: 'Trail Club counts the birds it spots. The micro:bit holds a variable called tally, but nothing changes it. Pupils make button A add one, button B take one away only if the tally is above 0, and a shake start the count again. They see that checking a variable does not change its value.',
    objective: 'We are learning to update a variable with a user input.',
    success: ['I can use a condition to change a variable.', 'I can try out different inputs on the micro:bit.', 'I can explain that checking a variable does not change its value.'],
    curriculum: ['ssr', 'reason'],
    words: [['variable', 'a named value that a program remembers and can change'], ['input', 'something the device senses, like a button or a shake'], ['accelerometer', 'the sensor in a micro:bit that feels movement'], ['condition', 'a question that is true or false'], ['check', 'look at a value without changing it']],
    need: [...DEV, SCREEN, REAL, 'A hand tally counter or a photo of one, if you have it'],
    plan: [
      { min: 8, title: 'Counting by hand', html: '<p>Show a tally counter, or mime one. Click it as you count the window panes or the coats on the pegs. <b>Ask:</b> what does the device remember? (One number.) What changes it? (A press.) What sets it back to 0? Link to the last unit: the number is a <b>variable</b> and the press is an <b>input</b>.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. The micro:bit shows 0. Press A. Nothing changes. Read the code: <b>on start</b>, <b>set tally to 0</b>, <b>show number tally</b>.</p><p>Add <b>on button A pressed</b> with <b>change tally by 1</b> and <b>show number tally</b>. Run and press A three times. <b>Ask:</b> why do we need show number again? (The lights only change when the program tells them to.)</p>' },
      { min: 24, title: 'Your turn', html: '<p>Pupils follow the Lesson card. Button A adds one. Button B takes one away, but only <b>if tally &gt; 0</b>, so the count can never go below zero. A shake sets the tally back to 0. Tell pupils the real micro:bit feels a shake with its <b>accelerometer</b>.</p><p>Common bugs: change by 1 instead of -1 for button B; the show number block put inside the if, so nothing new shows at 0; set tally to 0 placed under a button, so the count never rises.</p>' },
      { min: 11, title: 'Checking is not changing', html: '<p>Set the tally to 3 on the board. Point to <b>if tally &gt; 0</b>. <b>Ask:</b> the program has just checked tally. What is its value now? (Still 3.) Which blocks change the value? (Only set and change.) Pupils sort the blocks of their program into “checks tally” and “changes tally”.</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> name three inputs you used today. Which one used a condition? Thumbs for each “I can”. Next lesson: a sensor that tells us which way we are facing.</p>' }
    ],
    support: 'Do button A together. Pupils copy the idea for button B with change by -1 and add the condition only when the counting works.',
    stretch: 'Use “on tilt left” and “on tilt right” (Input: drag out “on shake” and change shake) to change the tally by 5. Run the program and use the buttons that appear in the micro:bit sensors panel to test them. Stop the tally going above 20 with another condition.',
    assess: ['Changes a variable from a button press and a shake', 'Uses a condition so the variable is only changed when it should be', 'Says which blocks check a variable and which change it'],
    steps: [
      { t: 'Run it', d: 'Press Run. The micro:bit shows 0. Click button A. Does the number change?' },
      { t: 'Button A adds one', d: 'From the micro:bit blocks, Input, drag “on button A pressed”. From Variables add “change tally by 1”. From Basic add “show number” and drag tally into it.' },
      { t: 'Test it', d: 'Press Run. Click button A three times. The micro:bit should show 3.' },
      { t: 'Button B takes one away', d: 'Make “on button B pressed” with “change tally by -1” and “show number tally”. Test it. Can you get below 0?' },
      { t: 'Add a condition', d: 'From Control drag “if then” round “change tally by -1”. Use the = block from Operators, change = to >, and build tally > 0.' },
      { t: 'Shake to start again', d: 'From Input drag “on shake”. Add “set tally to 0” and “show number tally”. Run it, count some birds, then click Shake.' },
      { t: 'Check or change?', d: 'Point to a block that checks tally and a block that changes it. Tell your partner the difference.' }
    ]
  },
  {
    id: 'tc6b-4-compass', unit: u(4), title: 'Which way is north?', ...Y6, tc: tc(4, 'Finding your way'),
    summary: 'A micro:bit has a compass sensor that gives a heading from 0 to 359 degrees. The starter shows a North arrow for some headings and nothing for the rest. Pupils compare the heading with one value after another, in the right order, to turn it into a navigation device that shows North, East, South or West.',
    objective: 'We are learning to use a condition to compare a variable with a value.',
    success: ['I can use <, > or = in an if, then block.', 'I can explain why the order of the conditions matters.', 'I can change a program so that it does something different.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['compass', 'a sensor that tells which way the device is facing'], ['heading', 'a direction as a number of degrees, from 0 to 359'], ['compare', 'test one value against another with <, > or ='], ['operator', 'a symbol such as <, > or = used to compare'], ['else', 'what happens when the condition is false']],
    need: [...DEV, SCREEN, REAL + ' A real micro:bit asks you to tilt it in a circle to set up its compass the first time.', 'A compass rose on the board with 0, 90, 180 and 270 degrees marked', 'Paper to plan the conditions'],
    plan: [
      { min: 8, title: 'Headings', html: '<p>Draw a compass rose: North 0, East 90, South 180, West 270. Pupils stand and face the headings you call out. <b>Ask:</b> you are facing 100 degrees. Which is nearest: North, East, South or West? What about 350?</p><p>Agree the rule: East is everything from 45 up to 135. South is 135 up to 225. West is 225 up to 315. North is the rest, at both ends of the numbers.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. A <b>micro:bit sensors</b> panel appears on the stage. Drag its <b>Compass</b> slider. The arrow shows for small headings only. Read the code: forever, <b>set heading to compass heading</b>, <b>if heading &lt; 45 then show arrow North else clear screen</b>.</p><p><b>Ask:</b> what does &lt; mean? Is 350 North? What does the program show for 350? This program needs more conditions.</p>' },
      { min: 24, title: 'Your turn', html: '<p>Pupils follow the Lesson card. In the <b>else</b> they put another <b>if then else</b> that asks <b>heading &lt; 135</b> and shows East. Inside that else, South for <b>heading &lt; 225</b>. Inside that, West for <b>heading &lt; 315</b>. The last else is North again. They test with the slider.</p><p>Common bugs: a new if placed under the first one and not inside its else; &gt; used for &lt;; the last else left empty, so 350 shows the wrong arrow.</p>' },
      { min: 11, title: 'Does the order matter?', html: '<p>On the board, swap two conditions so the program asks <b>heading &lt; 225</b> before <b>heading &lt; 135</b>. <b>Predict:</b> what shows at 100? (South, because the first true condition wins and the rest are skipped.) Test it.</p><p>Pupils explain to a partner why the conditions go from the smallest number to the largest.</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> which values did you compare the heading with? Why does checking heading four times not change it? Thumbs for each “I can”. Next lesson: design a step counter.</p>' }
    ],
    support: 'Give pupils the East condition already built on the board to copy. They add South and West by changing the number and the arrow. A printed table of headings and directions helps.',
    stretch: 'Make the device guide the walk to the summit, which is to the East: show a tick (the yes icon) when the heading is between 45 and 135 and a cross for everything else, using “and” from Operators. Or add the four in-between directions.',
    assess: ['Uses < to compare a variable with a value in a condition', 'Explains that the first true condition is followed and the rest are skipped', 'Changes the program to show four directions and tests each one'],
    steps: [
      { t: 'Try the compass', d: 'Press Run. Find the micro:bit sensors panel on the stage and drag the Compass slider. When does the arrow show?' },
      { t: 'Read the code', d: 'Click the micro:bit sprite. Find “if heading < 45”. What happens when that is false?' },
      { t: 'Add East', d: 'Drag “clear screen” to the bin. From Control put a new “if then else” inside else. Build heading < 135 and put “show arrow East” in its then.' },
      { t: 'Add South', d: 'Inside the new else put another “if then else”: heading < 225, show arrow South.' },
      { t: 'Add West', d: 'Inside that else put one more: heading < 315, show arrow West.' },
      { t: 'North again', d: 'In the very last else put “show arrow North”. Which headings end up here?' },
      { t: 'Test every direction', d: 'Press Run. Slide the Compass to 20, 90, 180, 270 and 350. Is each arrow right?' },
      { t: 'Change the order', d: 'What if the program asked heading < 225 first? Predict what 100 would show. Tell your partner why order matters.' }
    ]
  },
  {
    id: 'tc6b-5-design', unit: u(5), title: 'Project: design a step counter', ...Y6, tc: tc(5, 'Designing a step counter'),
    summary: 'How many steps is it to the top of the hill? Pupils work as designers. They pick out what a step counter does, match each feature to an input or output of the micro:bit, choose their variables and write the algorithm and the program flow on paper. They then build the first part of their design to check that it can be made.',
    objective: 'We are learning to design a project that uses inputs and outputs on a controllable device.',
    success: ['I can decide which variables my project needs.', 'I can design the algorithm for my project.', 'I can design the flow of my program.'],
    curriculum: ['design', 'reason'],
    words: [['design', 'a plan of what a program should do, made before the code'], ['algorithm', 'the steps or rules that solve a problem'], ['program flow', 'the order the instructions run in, and where the program chooses'], ['accelerometer', 'the sensor in a micro:bit that feels movement'], ['prototype', 'a first simple version, made to test an idea']],
    need: [...DEV, SCREEN, REAL, 'A design sheet per pupil or pair: a table (What should happen? Input or output? Variable?) and space for a flowchart', 'A step counter, fitness band or phone step count to look at, if you have one'],
    plan: [
      { min: 10, title: 'What does a step counter do?', html: '<p>Show a step counter or describe one. Pairs list what it does. Collect: it counts each step, shows the count, can be set back to 0, and may cheer when you reach a goal. <b>Ask:</b> how does it know you took a step? (It feels the movement.)</p><p>Match each feature to the micro:bit: the <b>accelerometer</b> feels a shake, the lights show a number, the buttons give the walker control.</p>' },
      { min: 10, title: 'From task to design', html: '<p>Model the design sheet on the board for one feature. What should happen: a step is counted. Input: shake. Variable: steps, changed by 1. Output: the number on the lights. <b>Ask:</b> what must happen when the program starts? (Set steps to 0. Show that it is ready.)</p><p>Draw the start of the flowchart: start, set steps to 0, show a tick. Then a separate one: on shake, change steps by 1, show steps.</p>' },
      { min: 20, title: 'Your design', html: '<p>Pupils complete their own design sheet: the variables and what each is for, the algorithm in their own words, and the program flow as flowcharts, one for each event. They decide how the walker sees the count and how it is reset. Designs can differ.</p><p>Circulate and ask: which input starts this? What changes the variable? Where does your program choose?</p>' },
      { min: 13, title: 'Build the first part', html: '<p>Pupils open the starter and follow the Lesson card to build a <b>prototype</b> of the core of their design: a variable with a clear name, set to 0 on start, changed by 1 on shake and shown on the lights. They test it with the <b>Shake</b> button. It will be finished next lesson.</p>' },
      { min: 7, title: 'Plenary', html: '<p>Pairs swap designs. <b>Ask:</b> could you build your partner’s step counter from their design alone? What is missing? Thumbs for each “I can”. Keep the design sheets for next lesson.</p>' }
    ],
    support: 'Give a part-filled design sheet with the shake row done. Pupils add the rows for showing the count and for the reset, and copy the start of the flowchart from the board.',
    stretch: 'Add a goal to the design: a second variable, and a condition that compares steps with the goal. Design how the micro:bit celebrates.',
    assess: ['Chooses variables with clear names and says what each is for', 'Writes an algorithm that names the inputs and outputs', 'Draws the program flow, with an event at the start of each part'],
    steps: [
      { t: 'What should it do?', d: 'On your design sheet list what a step counter does. Next to each, write the micro:bit input or output you will use.' },
      { t: 'Choose your variables', d: 'What does the program need to remember? Give each variable a clear name, such as steps.' },
      { t: 'Draw the flow', d: 'Draw a flowchart for each event: on start, on shake, and each button you use.' },
      { t: 'Make the variable', d: 'Click the micro:bit sprite. In Variables press Make a Variable and type your name for it, such as steps.' },
      { t: 'Code the start', d: 'From the micro:bit blocks, Basic, drag “on start”. Add “set steps to 0” from Variables. Add “show icon” and choose a picture that says the counter is ready.' },
      { t: 'Count a step', d: 'From the micro:bit blocks, Input, drag “on shake”. Add “change steps by 1”. From Basic add “show number” and drag steps into it.' },
      { t: 'Test it', d: 'Press Run. Click Shake five times. Does the micro:bit show 5? Does your prototype match your design?' }
    ]
  },
  {
    id: 'tc6b-6-steps', unit: u(6), title: 'Project: make a step counter', ...Y6, tc: tc(6, 'Making a step counter'),
    summary: 'Pupils turn their design into a finished step counter. It counts a step for each shake, shows the count when a button is pressed, starts again with another button and tells the walker when a goal is reached. They test the program against their design, find and fix bugs, and send it to a real micro:bit if the school has them.',
    objective: 'We are learning to develop a program that uses inputs and outputs on a controllable device.',
    success: ['I can create a program from my design.', 'I can test my program against my design.', 'I can find and fix bugs in different ways.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['test', 'try a program to see if it does what the design says'], ['bug', 'a mistake that stops a program doing what it should'], ['debug', 'find and fix a bug'], ['goal', 'the number of steps the walker is aiming for'], ['selection', 'when a program chooses what to do next']],
    need: [...DEV, SCREEN, REAL + ' With real boards and battery packs, pupils can walk with their step counter.', 'The design sheets from last lesson', 'A test table per pair: What I did, What should happen, What happened'],
    plan: [
      { min: 8, title: 'Back to the design', html: '<p>Pupils re-read their design sheet and tick what the prototype already does. Open the starter: it is the prototype from last lesson. It counts shakes and shows the number each time. <b>Ask:</b> what does your design say that this does not do yet?</p><p>Share the success criteria for the project.</p>' },
      { min: 27, title: 'Make it', html: '<p>Pupils follow the Lesson card and their own design. Button A shows the steps. Button B sets them back to 0. A second variable, <b>goal</b>, is set on start, and after each step the program checks <b>if steps ≥ goal</b> and shows a happy face. Pupils whose design differs build their own version.</p><p>Common bugs: the goal check placed under on start, so it only runs once; set steps to 0 inside on shake; = used where ≥ is needed, so the celebration only happens on one exact step.</p>' },
      { min: 12, title: 'Test and debug', html: '<p>Pairs fill in the test table: shake three times and press A; press B and press A; shake up to the goal. For each bug they say how they found it: reading the code aloud, running one event at a time, or watching the variable. Teach the tip: add <b>show variable steps</b> from Variables to watch the value on the stage while testing.</p>' },
      { min: 6, title: 'On a real micro:bit', html: '<p>Show how the finished program is sent to a real board with the <b>micro:bit</b> button above the sprite list. If you have boards and battery packs, pupils walk ten steps and check the count. If not, discuss: what would be different on a real walk? (A real shake is less tidy than a click.)</p>' },
      { min: 7, title: 'Plenary', html: '<p>Pupils show their step counter to another pair and check it against the criteria. <b>Ask:</b> which inputs and outputs did you use? Where are sequence, selection and a variable in your program? Thumbs for each “I can”.</p>' }
    ],
    support: 'Build “on button A pressed, show number steps” together. Pupils then add the reset. Leave the goal for pairs who are ready, or give them the if block ready-made to place.',
    stretch: 'Play a tune when the goal is reached (micro:bit blocks, Music). Show a bar of lights that grows towards the goal with “plot bar graph of steps up to goal” (LED). Count a second walker with another micro:bit sprite.',
    assess: ['Builds a program that matches their design', 'Tests each feature and records what happened', 'Finds a bug and explains how they fixed it'],
    steps: [
      { t: 'Check the prototype', d: 'Press Run and click Shake a few times. Tick what your design sheet says that already works.' },
      { t: 'A button shows the steps', d: 'From Input drag “on button A pressed”. Add “show number” with steps in it. Drag the “show number” in “on shake” to the bin.' },
      { t: 'A button starts again', d: 'Make “on button B pressed” with “set steps to 0” and a “show icon”.' },
      { t: 'Set a goal', d: 'Make a variable called goal. Under “on start” add “set goal to 10”.' },
      { t: 'Reach the goal', d: 'In “on shake”, under “change steps by 1”, add “if then” from Control. Use the = block, change = to ≥, and build steps ≥ goal. Put “show icon happy” inside.' },
      { t: 'Test against your design', d: 'Press Run. Shake three times and press A. Press B, then A. Shake up to your goal. Write what happened in your test table.' },
      { t: 'Debug', d: 'Fix anything that does not match your design. Tip: “show variable steps” from Variables lets you watch the value on the stage.' },
      { t: 'Make it yours', d: 'Add something from your own design: a tune at the goal, a different picture, or a bigger goal.' }
    ]
  }
];

export const SLIDES = {
  'tc6b-1-hello': [
    { t: 'A computer in your hand', q: 'Is this a computer? What can you see on it?', notes: 'Show a micro:bit or a photo. Find the 25 lights, buttons A and B, and the gold strip along the bottom.' },
    { t: 'Inputs and outputs', table: [['Part', 'Input or output?'], ['Button A', 'input'], ['Button B', 'input'], ['25 lights', 'output'], ['Movement sensor', 'input']], notes: 'An input is something the device senses. An output is something it does.' },
    { t: 'The on-screen micro:bit', pic: true, b: ['It behaves like the real one', 'Test here first, then send the program to a real board'], notes: 'Run the starter. A heart shows. Click button A on the picture: nothing yet. This copy on the screen is called an emulator.' },
    { t: 'New blocks, same ideas', code: 'on start\n    show icon heart\n\non button A pressed\n    show string "Hello"', notes: 'on start does the job of the green flag. on button A pressed is an event, like a key press.' },
    { use: 'steps' },
    { t: 'From screen to device', q: 'Where is your program now? How could it get onto a real micro:bit?', notes: 'The blocks are turned into a file and sent down a USB lead. Show the micro:bit button above the sprite list. Next lesson: a program that chooses.' }
  ],
  'tc6b-2-path': [
    { t: 'If, then, else', lead: 'If it is raining then we stay in, else we go out.', q: 'Make one of your own for the school day.', notes: 'A condition is a question with two answers: true or false. Only one route is followed.' },
    { t: 'Left or right?', pic: true, b: ['The trail splits in two', 'Shake the micro:bit to choose'], notes: 'Run the starter and click Shake. A 1 or a 2 shows. Read the code together: the random number is kept in the variable path.' },
    { t: 'Selection', code: 'on shake\n    set path to random integer from 1 to 2\n    if path = 1 then\n        show arrow West\n    else\n        show arrow East', notes: 'The condition uses the variable. West points left on the lights and East points right.' },
    { use: 'steps' },
    { t: 'Trace the flow', q: 'path is 2. Which blocks run? Which block is skipped?', notes: 'Pupils point to each block in order. Both arrows can never show after one shake.' },
    { t: 'Predict', q: 'The condition is changed to path = 3. What happens now?', notes: 'path is only ever 1 or 2, so the condition is never true. It is always East. Next lesson: inputs that change a variable.' }
  ],
  'tc6b-3-tally': [
    { t: 'Counting by hand', q: 'What does a tally counter remember? What changes it?', notes: 'It remembers one number. A press changes it. Another control sets it back to 0. The number is a variable and the press is an input.' },
    { t: 'The bird tally', pic: true, b: ['The micro:bit shows 0', 'Pressing A does nothing yet'], notes: 'Run the starter. Read the code: set tally to 0, show number tally. Add button A together.' },
    { t: 'An input changes a variable', code: 'on button A pressed\n    change tally by 1\n    show number tally', notes: 'The lights only change when the program tells them to, so show number is needed again.' },
    { t: 'Only if', code: 'on button B pressed\n    if tally > 0 then\n        change tally by -1\n    show number tally', notes: 'The condition stops the tally going below zero. show number sits outside the if.' },
    { use: 'steps' },
    { t: 'Check or change?', q: 'tally is 3. The program checks “tally > 0”. What is tally now?', notes: 'Still 3. Checking a variable does not change its value. Only set and change do. Next lesson: the compass.' }
  ],
  'tc6b-4-compass': [
    { t: 'Headings', table: [['Direction', 'Heading'], ['North', '0'], ['East', '90'], ['South', '180'], ['West', '270']], q: 'You are facing 100 degrees. Which direction is nearest?', notes: 'Use the compass rose on the board. Pupils stand and face the headings you call out. Try 350 as well.' },
    { t: 'A compass on the micro:bit', pic: true, b: ['Drag the Compass slider on the stage', 'The arrow shows for small headings only'], notes: 'Run the starter. The micro:bit sensors panel appears on the stage. Read the code: if heading < 45 then show arrow North else clear screen.' },
    { t: 'Compare, in order', code: 'if heading < 45 then show arrow North\nelse if heading < 135 then show arrow East\nelse if heading < 225 then show arrow South\nelse if heading < 315 then show arrow West\nelse show arrow North', notes: 'Each new if then else goes inside the else of the one before. The last else catches 315 to 359.' },
    { use: 'steps' },
    { t: 'Does the order matter?', q: 'The program asks “heading < 225” first. What shows at 100?', notes: 'South. The first true condition is followed and the rest are skipped. That is why the values go from smallest to largest.' },
    { t: 'Explain', q: 'The program checks heading four times. Does heading change?', notes: 'No. Checking does not change a variable. Only “set heading to compass heading” does. Next lesson: design a step counter.' }
  ],
  'tc6b-5-design': [
    { t: 'A step counter', q: 'What does a step counter do? How does it know you took a step?', notes: 'It counts each step, shows the count, can be set back to 0 and may cheer at a goal. It feels the movement.' },
    { t: 'Match it to the micro:bit', table: [['What should happen', 'micro:bit'], ['Count a step', 'shake (accelerometer)'], ['Show the count', 'the lights'], ['Start again', 'a button']], notes: 'Each feature needs an input or an output. Pupils may choose differently.' },
    { t: 'Design before code', b: ['Task: what is needed', 'Design: what it should do', 'Code: how it is done', 'Run: what it does'], notes: 'Today is mostly the design level: variables, algorithm and program flow on paper.' },
    { t: 'Program flow', code: 'on start\n    set steps to 0\n    show a tick\n\non shake\n    change steps by 1\n    show steps', notes: 'Model the design sheet with this part. Pupils draw a flowchart for each event.' },
    { use: 'steps' },
    { t: 'Swap designs', pic: true, q: 'Could you build your partner’s step counter from their design alone?', notes: 'Pairs say what is clear and what is missing. Keep the design sheets for next lesson.' }
  ],
  'tc6b-6-steps': [
    { t: 'Back to the design', pic: true, q: 'What does your design say that the prototype does not do yet?', notes: 'The starter is the prototype from last lesson: it counts shakes and shows the number each time.' },
    { t: 'Success criteria', b: ['Steps are counted in a variable that starts at 0', 'A button shows the number of steps', 'A button sets the steps back to 0', 'The program compares the steps with a goal', 'The walker is told when the goal is reached'], notes: 'Pupils check their own design against these before they start.' },
    { t: 'Reaching the goal', code: 'on shake\n    change steps by 1\n    if steps ≥ goal then\n        show icon happy', notes: 'The check goes after each step. With = the celebration would only happen on one exact step.' },
    { use: 'steps' },
    { t: 'Test and debug', table: [['What I did', 'What should happen', 'What happened'], ['Shake 3 times, press A', 'shows 3', ''], ['Press B, press A', 'shows 0', ''], ['Shake up to the goal', 'happy face', '']], notes: 'Ways to find a bug: read the code aloud, run one event at a time, watch the variable with show variable steps.' },
    { t: 'Look back', q: 'Where are sequence, selection and a variable in your program? Which inputs and outputs did you use?', notes: 'This is the last programming unit of Key Stage 2. Pupils name each idea in their own code.' }
  ]
};
