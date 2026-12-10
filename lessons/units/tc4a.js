// Repetition in shapes — a unit that follows the Teach Computing Curriculum unit of the same name, lesson by lesson. See lessons/units/README.md.
// It follows Teach Computing Year 4, Programming A: Repetition in shapes: the same six lessons, in the same order, with the
// same learning objectives, taught with typed Logo in the Turtle Lab. Each lesson carries tc: { year, unit, lesson, title }.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
// 1 first commands and accuracy · 2 letters (algorithm, then code, pen up and pen down) · 3 the long way, then repeat ·
// 4 change the count and the turn for other shapes · 5 decomposition and procedures · 6 project: wrapping paper.
// The original unit has no pupil files, so every starter is our own. Starters + answers: lessons/builds/tc4a/unit.mjs;
// test: tests/unit-tc4a.test.mjs.
const N = 'Repetition in shapes';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const T = { ks: 'ks2', years: 'Year 4', minutes: 60, type: 'turtle', tool: 'Turtle Lab (typed Logo)' };
const tc = (lesson, title) => ({ year: 4, unit: 'Programming A: Repetition in shapes', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc4a-1-commands', unit: u(1), title: 'First commands', ...T, tc: tc(1, 'Programming a screen turtle'),
    summary: 'Pupils meet the Turtle Lab and type their first Logo commands: fd, bk, rt and lt. They change a number to reach the gold square, add a turn to reach the purple square, and find out what happens when a command is not typed exactly.',
    objective: 'We are learning to program a screen turtle by typing exact commands.',
    success: ['I can program a computer by typing commands.', 'I can explain what happens when I change the number in a command.', 'I can write commands that take the turtle to a place.'],
    curriculum: ['design', 'reason'],
    words: [['command', 'one instruction for the computer'], ['program', 'commands the computer can follow, in order'], ['fd and bk', 'forward and back, then a number of steps'], ['rt and lt', 'turn right and turn left, then a number of degrees'], ['accurate', 'exactly right, with nothing missing']],
    need: [...DEV, 'Squared paper (optional, for planning a route)'],
    plan: [
      { min: 8, title: 'Be the turtle', html: '<p>Choose a pupil to be the turtle. The class gives commands: “forward 3 steps”, “turn right a quarter turn”. Now say “go over there” and “fowad 3”. The turtle does nothing. <b>Ask:</b> why not? A computer only follows commands it knows, typed exactly.</p><p>Explain that a quarter turn is <b>90 degrees</b>, and that the turtle turns on the spot. Turning does not move it along.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. Point out the code on the left and the drawing on the right. The turtle starts in the middle, facing up. Each grey square is 50 steps. The last line is <code>fd 100</code>, so the red line is two squares long.</p><p>Show the four commands: <code>fd 100</code>, <code>bk 100</code>, <code>rt 90</code>, <code>lt 90</code>. Change <code>fd 100</code> to <code>fd 50</code> and ask pupils to <b>predict</b> before you press Run. Then type <code>fd100</code> with no space. Read the message under the buttons together.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They change the number to reach the gold square (<code>fd 150</code>), then add <code>rt 90</code> and <code>fd 200</code> to reach the purple square. They make a mistake on purpose and read the message.</p><p>Ask as you walk round: “What will the turtle do when you press Run?” <b>before</b> they press it. Common slips: no space (<code>rt90</code>), a letter O for a zero, <code>rt 9</code> instead of <code>rt 90</code>, and thinking that <code>rt 90</code> moves the turtle to the right.</p>' },
      { min: 10, title: 'Read and write', html: '<p>Write three short programs on the board, such as <code>fd 100 rt 90 fd 100</code>. Pairs trace each one on squared paper, then type it to check. Then give a purpose: “draw a capital L” or “draw a step”. Pairs write the commands.</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> what happened when a command was not typed exactly? What changed when you made the number bigger? Next lesson: we program letters.</p>' }
    ],
    support: 'Give a card with the four commands and a picture of each. Pupils count the grey squares with a finger and multiply by 50 with a partner.',
    stretch: 'Bring the turtle back to the middle by a different route. Then draw a rectangle round both squares without going through them.',
    assess: ['Types commands with the space and the number in the right place', 'Predicts the effect of changing a number before running the program', 'Writes a short sequence of commands that takes the turtle to a chosen place'],
    steps: [
      { t: 'Press Run', d: 'Press Run. The turtle starts in the middle, facing up. The last line, fd 100, draws the red line.' },
      { t: 'Change the number', d: 'Each grey square is 50 steps. Change fd 100 so the turtle stops on the gold square. Press Run.' },
      { t: 'Turn', d: 'On a new line type: rt 90. Press Run. The turtle turns on the spot. It does not move along.' },
      { t: 'Reach the purple square', d: 'Add one more fd command to reach the purple square. How many squares is it? Press Run.' },
      { t: 'Break it on purpose', d: 'Take the space out of one command, like fd150. Press Run and read the message. Then fix it.' },
      { t: 'Back and left', d: 'Try bk 100 and lt 90 at the end. What does each one do?' },
      { t: 'Challenge', d: 'Add commands to bring the turtle back to the middle by a different route.' }
    ]
  },
  {
    id: 'tc4a-2-letters', unit: u(2), title: 'Letters', ...T, tc: tc(2, 'Programming letters'),
    summary: 'Pupils turn an algorithm into code. The starter draws a letter L. Pupils lift the pen to move along, write the code for a letter T from its algorithm, then plan and program their own initials, fixing bugs as they go.',
    objective: 'We are learning to write an algorithm for a letter and turn it into a program.',
    success: ['I can draw a plan of what my program should do.', 'I can write an algorithm for a letter.', 'I can turn my algorithm into code, test it and fix it.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['algorithm', 'exact steps, in order, to do a job'], ['code', 'the algorithm written as commands the computer knows'], ['pu and pd', 'pen up (move without drawing) and pen down (draw again)'], ['debug', 'find and fix the mistakes']],
    need: [...DEV, 'Squared paper and a pencil for each pupil (one square = 50 steps)'],
    plan: [
      { min: 8, title: 'Letters from lines', html: '<p>Draw a capital L and a capital T on squared paper on the board. <b>Ask:</b> where does the pen start? Which way does it go first? How many squares? Write the algorithm for the L in words: down 4 squares, turn left, along 2 squares.</p><p>Explain: an <b>algorithm</b> is the plan in our own words. The <b>code</b> is the same plan in commands the computer knows.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. The turtle starts at the top of the L, facing down. Match each line of code to the algorithm in the comment at the top: <code>fd 200</code> is “down 200”.</p><p>Type <code>fd 150</code> under the move comment and run it. A line joins the letters. Put <code>pu</code> before it and <code>pd</code> after it. <b>Ask:</b> what do pu and pd do? Act it out with a pen lifted off the board.</p>' },
      { min: 12, title: 'The letter T', html: '<p>Pupils follow the Lesson card: pen up, move 150, turn to face up, pen down. Then they write the code for the T from its algorithm: <code>fd 200</code>, <code>lt 90</code>, <code>fd 50</code>, <code>bk 100</code>. They run the program after each new line.</p>' },
      { min: 25, title: 'My initials', html: '<p>Pupils draw their own initials on squared paper with straight lines only (curved letters become boxy ones). They mark the start, write the algorithm for each letter, then change the code. Remind them to run the program often, and to compare what they planned with what they got.</p><p>Common bugs: turning the wrong way, forgetting <code>pd</code> so nothing is drawn, and forgetting which way the turtle faces at the end of a letter.</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> how did the plan on paper help? What bug did you find, and how did you fix it? Next lesson: patterns that repeat.</p>' }
    ],
    support: 'Give the letters I, L and T as finished plans on squared paper. Pupils write the code for one of them and use the starter’s move between letters as it is.',
    stretch: 'Use turns of 45 degrees for letters with sloping lines, such as N, V or K. Give each letter its own colour with setpencolor "red.',
    assess: ['Draws a plan and writes an algorithm for a letter before coding', 'Uses pu and pd to move between letters without a line', 'Compares the result with the plan and debugs the code'],
    steps: [
      { t: 'Read the L', d: 'Press Run. Read the algorithm for L at the top. Find the three lines of code that draw it.' },
      { t: 'Pen up', d: 'Under the comment about moving, type four lines: pu, fd 150, lt 90, pd. Press Run. No line joins the letters.' },
      { t: 'Write the T', d: 'Under Letter 2, turn the algorithm for T into code: fd 200, lt 90, fd 50, bk 100. Press Run.' },
      { t: 'Plan your initials', d: 'Draw your initials on squared paper with straight lines. One square is 50 steps. Write the algorithm for each.' },
      { t: 'Code your initials', d: 'Change the code so it draws your letters. Press Run after every line or two.' },
      { t: 'Debug', d: 'Does the drawing match your plan? Find the line that is wrong, change it and test again.' },
      { t: 'Challenge', d: 'Give each letter a colour, like setpencolor "red. Try a letter with a sloping line: turn 45.' }
    ]
  },
  {
    id: 'tc4a-3-repeats', unit: u(3), title: 'The long way and the short way', ...T, tc: tc(3, 'Patterns and repeats'),
    summary: 'Pupils look for patterns that repeat. They find the repeated commands in a square drawn the long way and replace them with one repeat line, then use a count-controlled loop to finish a staircase of six steps.',
    objective: 'We are learning to explain what repeat means and to use a count-controlled loop.',
    success: ['I can spot things that repeat in everyday life.', 'I can find the pattern that repeats in a list of commands.', 'I can use repeat to draw a shape the short way.'],
    curriculum: ['ssr', 'reason'],
    words: [['pattern', 'something that happens again and again'], ['repeat', 'do the same commands again'], ['count-controlled loop', 'a loop that repeats a set number of times'], ['loop', 'commands that are repeated']],
    need: [...DEV, 'A few everyday patterns to show: a bead string, a wallpaper border, a clapping rhythm'],
    plan: [
      { min: 8, title: 'Spot the repeat', html: '<p>Clap a rhythm three times. Show a bead string or a border pattern. <b>Ask:</b> which part happens again and again? How many times? Ask for more: brushing teeth, days of the week, a chorus, tiles on a floor.</p><p>Say: a computer is very good at repeating. We just need to tell it <b>what</b> to repeat and <b>how many times</b>.</p>' },
      { min: 12, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. Part 1 draws a blue square with eight lines of code. Read them aloud together. <b>Ask:</b> what is the pattern? (<code>fd 120 rt 90</code>.) How many times? (4.)</p><p>Replace the eight lines with <code>repeat 4 [fd 120 rt 90]</code>. Run it. Same square. Name the parts: the <b>count</b> (4) and the commands in the <b>square brackets</b>. This is a <b>count-controlled loop</b>.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They shorten the square, then look at Part 2: a red staircase that should have 6 steps but only has 2. They find the pattern for one step (<code>fd 40 rt 90 fd 40 lt 90</code>) and write <code>repeat 6 [ … ]</code>.</p><p>Common bugs: a missing <code>]</code> (the message under the buttons says so), only half of the step inside the brackets, and leaving the old lines in as well as the loop.</p>' },
      { min: 10, title: 'Change the count', html: '<p>Pupils change the count on the staircase to 3, then 8, predicting first. <b>Ask:</b> what happens to the square if the count is 8? (It draws over itself. Nothing new appears.) What about 2? (Half a square.)</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> what does repeat mean? Why is the short way better? (Less typing, fewer mistakes, one number to change.) Next lesson: other shapes with loops.</p>' }
    ],
    support: 'Print the eight lines of the square. Pupils draw a box round each fd 120 rt 90 pair and count the boxes before typing the loop.',
    stretch: 'Make the staircase come back down: add a second loop of 6 steps that goes down the other side. Draw a row of 5 squares with one loop.',
    assess: ['Names the commands that repeat and how many times', 'Writes a count-controlled loop with the count and the brackets in the right place', 'Predicts what changing the count will do'],
    steps: [
      { t: 'The long way', d: 'Press Run. Part 1 draws a blue square with 8 lines of code. Which two commands repeat?' },
      { t: 'The short way', d: 'Delete those 8 lines. Type one line in their place: repeat 4 [fd 120 rt 90]. Press Run. Same square!' },
      { t: 'Find the step', d: 'Look at Part 2. The red staircase has 2 steps. Which four commands draw one step?' },
      { t: 'Six steps', d: 'Change Part 2 to one repeat line that draws 6 steps: repeat 6 [fd 40 rt 90 fd 40 lt 90]. Press Run.' },
      { t: 'Change the count', d: 'What will repeat 3 draw? What about repeat 8? Say what you think, then test it.' },
      { t: 'Challenge', d: 'Add a second loop so the staircase comes back down the other side.' }
    ]
  },
  {
    id: 'tc4a-4-shapes', unit: u(4), title: 'Loops for shapes', ...T, tc: tc(4, 'Using loops to create shapes'),
    summary: 'Three loops should draw a triangle, a hexagon and an octagon, but their numbers are wrong. Pupils trace the code, predict what it will draw, and decide which value to change: the count, the turn, or both.',
    objective: 'We are learning to change a count-controlled loop so it draws the shape we want.',
    success: ['I can say what changing the count in a loop will do.', 'I can predict what a program with a loop will draw.', 'I can choose which numbers to change in a loop.'],
    curriculum: ['ssr', 'reason'],
    words: [['count-controlled loop', 'a loop that repeats a set number of times'], ['value', 'a number in a command that you can change'], ['predict', 'say what you think will happen'], ['trace', 'follow the code one step at a time'], ['regular shape', 'a shape with equal sides and equal turns']],
    need: [...DEV, 'Paper and a pencil for tracing code', 'A table of shapes to fill in: sides, turn (optional)'],
    plan: [
      { min: 8, title: 'Loops in real life', html: '<p>Give a loop to act out: “repeat 4 times: clap, step forward”. Change the count to 6. <b>Ask:</b> what changed? What stayed the same? Now change the command inside instead. <b>Ask:</b> which number did I change that time?</p><p>Recap last lesson: <code>repeat 4 [fd 120 rt 90]</code> draws a square. Four sides, four turns of 90. 4 × 90 = 360, one full turn.</p>' },
      { min: 12, title: 'Trace and predict', html: '<p>Open the starter but <b>do not press Run yet</b>. Read Shape 1: <code>repeat 3 [fd 100 rt 90]</code>. Pupils trace it on paper and predict. Then run it. It draws three sides of a square, not a triangle.</p><p><b>Ask:</b> the count is right, so what is wrong? Work out the rule together: a full turn is 360, and a triangle has 3 turns, so each turn is 360 ÷ 3 = <b>120</b>.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. Shape 1 needs a new <b>turn</b>. Shape 2, the hexagon, has the right turn but the wrong <b>count</b>. Shape 3, the octagon, needs <b>both</b> numbers changed. They predict before every Run and fill in the table of sides and turns.</p><p>Ask as you walk round: “Which value will you change? Why that one?” A shape that does not join up has the wrong turn or the wrong count.</p>' },
      { min: 10, title: 'More shapes', html: '<p>Pupils add a shape of their own under the others: a pentagon (5 sides, turn 72), a decagon (10 sides, turn 36), or a shape with 36 sides and a turn of 10. <b>Ask:</b> what does that last one look like? (Nearly a circle.)</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> what does the count change? What does the turn change? How do you work out the turn? Next lesson: breaking a picture into parts.</p>' }
    ],
    support: 'Give the table with the turns already worked out (3 sides 120, 6 sides 60, 8 sides 45). Pupils decide which number in each loop does not match the table.',
    stretch: 'Draw all the shapes from 3 to 8 sides starting from the same spot. Then try repeat 5 [fd 100 rt 144]. What is it, and why does it still close?',
    assess: ['Predicts the drawing from a loop before running it', 'Explains what the count and the turn each control', 'Chooses and changes the right value to make a closed shape'],
    steps: [
      { t: 'Predict first', d: 'Read Shape 1 before you run it: repeat 3 [fd 100 rt 90]. Draw what you think it will make. Then press Run.' },
      { t: 'Fix the triangle', d: 'The count is right but the turn is wrong. 360 divided by 3 is 120. Change the turn and press Run.' },
      { t: 'Fix the hexagon', d: 'Shape 2 has the right turn but it stops too soon. A hexagon has 6 sides. Change the count.' },
      { t: 'Make the octagon', d: 'Shape 3 draws a square. Change both numbers: 8 sides, and 360 divided by 8 for the turn.' },
      { t: 'Check', d: 'Press Run. Does every shape join up where it started? If not, which value is wrong?' },
      { t: 'Your own shape', d: 'Add a loop for a pentagon (5 sides). Work out the turn first.' },
      { t: 'Challenge', d: 'Try repeat 36 [fd 15 rt 10]. What shape does it look like?' }
    ]
  },
  {
    id: 'tc4a-5-procedures', unit: u(5), title: 'Parts with names', ...T, tc: tc(5, 'Breaking things down'),
    summary: 'Pupils decompose a street of houses into parts: a square, a triangle and a house. They write each part as a named procedure, use one procedure inside another, and call the house again and again with a loop.',
    objective: 'We are learning to break a task into smaller parts and give each part a name.',
    success: ['I can break a task into smaller chunks.', 'I can make a procedure and use it in a program.', 'I can explain that a computer can call a procedure again and again.'],
    curriculum: ['design', 'ssr'],
    words: [['decompose', 'break a big job into smaller parts'], ['procedure', 'a set of commands with a name'], ['to … end', 'how you teach the turtle a new procedure'], ['call', 'use a procedure by typing its name']],
    need: [...DEV, 'Paper for breaking a picture into parts'],
    plan: [
      { min: 8, title: 'Chunks', html: '<p><b>Ask:</b> what are the parts of getting ready for school? (Get dressed, eat breakfast, brush teeth, pack a bag.) Each part has a name and its own steps. We say “brush your teeth”, not every step each time.</p><p>Show a simple picture of a house. <b>Ask:</b> what parts is it made of? (A square and a triangle.) This is <b>decomposition</b>.</p>' },
      { min: 12, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. One brown square. Find <code>to square … end</code> in the code: it teaches the turtle a new word. Nothing is drawn until the word <code>square</code> is used on the last line. That is a <b>call</b>.</p><p>Add a new last line: <code>rt 90 square</code>. The turtle draws another one. Take that line out again. Write <code>to triangle</code> together: <code>repeat 3 [fd 80 rt 120]</code> then <code>end</code>. Call it to test it.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They write <code>triangle</code>, then <code>house</code>, which calls <code>square</code>, moves to the top of the wall, calls <code>triangle</code> and goes back to where it started. They test each part on its own before using it.</p><p>Then they call <code>house</code> four times with a loop, moving along 120 steps between houses with the pen up. Common bugs: a missing <code>end</code> (the turtle stops with a message under the buttons), and a house that does not finish where it started, so the next one is in the wrong place.</p>' },
      { min: 10, title: 'Change one part', html: '<p>Pupils change the number in <code>square</code> and <code>triangle</code> from 80 to 60 (and the <code>fd 80</code> and <code>bk 80</code> in <code>house</code>). Every house changes. <b>Ask:</b> why was that so quick? Pupils can add a new part, such as a door.</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> how did breaking the job into parts help? How many times did the computer call <code>square</code>? (Four, once in each house.) Next lesson: design your own wrapping paper.</p>' }
    ],
    support: 'Give the triangle and house procedures on a card to copy. Pupils call house once, then add the loop with a partner.',
    stretch: 'Write to door and call it inside house. Draw a second street above the first one in a different colour.',
    assess: ['Breaks a picture into named parts', 'Writes a procedure with to and end, and calls it', 'Calls a procedure more than once, in a loop or inside another procedure'],
    steps: [
      { t: 'One part', d: 'Press Run. Find to square and end in the code. The word square on the last line calls it.' },
      { t: 'Write the triangle', d: 'Under Part 2 type three lines: to triangle, then repeat 3 [fd 80 rt 120], then end.' },
      { t: 'Test the triangle', d: 'Change the last line from square to triangle. Press Run. Do you get a triangle?' },
      { t: 'Write the house', d: 'Under Part 3 type: to house, then square, then fd 80 rt 30, then triangle, then lt 30 bk 80, then end.' },
      { t: 'Call the house', d: 'Change the last line to house. Press Run. A square with a roof!' },
      { t: 'A street', d: 'Change the last line to: repeat 4 [house pu rt 90 fd 120 lt 90 pd]. Press Run.' },
      { t: 'Challenge', d: 'Write to door and call it inside house. Every house gets a door.' }
    ]
  },
  {
    id: 'tc4a-6-project', unit: u(6), title: 'Project: wrapping paper', ...T, tc: tc(6, 'Creating a program'),
    summary: 'The design project. Pupils design wrapping paper with a pattern of at least two shapes, sketch it and write the algorithm, then write the program with count-controlled loops. They debug as they go and check their work against the success criteria.',
    objective: 'We are learning to design and make a program that uses count-controlled loops.',
    success: ['I can design a program that uses count-controlled loops.', 'I can use my design to write my program.', 'I can improve my program by debugging it.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['design', 'planning what you will make before you make it'], ['count-controlled loop', 'a loop that repeats a set number of times'], ['procedure', 'a set of commands with a name'], ['debug', 'find and fix the mistakes'], ['evaluate', 'say what went well and what to improve']],
    need: [...DEV, 'A design sheet or plain paper: a sketch, the shapes and their loops', 'Coloured pencils', 'A piece of real wrapping paper to look at (optional)'],
    plan: [
      { min: 8, title: 'The brief', html: '<p>Show some wrapping paper. <b>Ask:</b> what repeats? (A few shapes, again and again, in rows.) Open the starter: the edge of the paper is drawn. Read the <b>success criteria</b> in its comments: at least 2 different shapes, each drawn with repeat; the shapes make a pattern of at least 8 shapes; at least 2 colours, not black; everything stays on the paper.</p><p>Show an example quickly: rows of red squares and blue triangles.</p>' },
      { min: 12, title: 'Design', html: '<p>Pupils sketch their paper. They choose two or more shapes and write the loop for each (sides and turn: 360 ÷ sides). They write the algorithm for one row in words: shape, move along, shape, move along. They decide how many times it repeats and how far to move, so the row fits. The paper is 560 steps wide.</p>' },
      { min: 25, title: 'Make, test, debug', html: '<p>Pupils type under “Your wrapping paper starts here”. They build in small parts: one shape and test, the next shape and test, then the move along, then the loop round them. Procedures (<code>to square … end</code>) make this easier but are not needed.</p><p>Ask as you walk round: “Which part are you on? What should it look like? What does it look like?” Remind them that <code>pu</code> and <code>pd</code> stop lines joining the shapes.</p>' },
      { min: 10, title: 'Gallery', html: '<p>Leave the papers on screen. Pupils walk round with the success criteria and give two stars and a wish. Choose two programs to show: where is the count-controlled loop? What would changing its count do?</p>' },
      { min: 5, title: 'Evaluate', html: '<p><b>Ask:</b> does your paper match your design? Which bug are you most pleased to have fixed? What would you add with more time? End of the unit: you can type commands, write algorithms, use count-controlled loops and procedures.</p>' }
    ],
    support: 'Give a part-finished design: a square and a triangle with their loops written, and the move between them. Pupils choose colours and the number of repeats.',
    stretch: 'Make every other row different. Put one shape inside another. Use three or more shapes and a procedure for each.',
    assess: ['Designs a pattern and writes the algorithm before coding', 'Uses count-controlled loops for the shapes and for the pattern', 'Tests and debugs the program', 'Evaluates the program against the success criteria'],
    steps: [
      { t: 'Design', d: 'Sketch your wrapping paper. Choose at least 2 shapes and 2 colours. Write the loop for each shape.' },
      { t: 'Jump to the start', d: 'Under “Your wrapping paper starts here” type: pu setxy -240 180 pd. The turtle jumps to the top left.' },
      { t: 'First shape', d: 'Set a colour, like setpencolor "red. Type the loop for your first shape. Press Run.' },
      { t: 'Second shape', d: 'Move along with pu rt 90 fd 60 lt 90 pd. Set a new colour and draw your second shape. Press Run.' },
      { t: 'Make a row', d: 'Put a repeat round your shapes and moves so they make a row. Does the row fit on the paper?' },
      { t: 'More rows', d: 'Jump to a new place with pu setxy -240 70 pd and draw the row again. Fill the paper.' },
      { t: 'Debug', d: 'Press Run. Does it match your design? Fix any bugs, one at a time.' },
      { t: 'Check the criteria', d: '2 shapes with repeat, a pattern of 8 or more shapes, 2 colours, all on the paper. Tick them off.' }
    ]
  }
];

export const SLIDES = {
  'tc4a-1-commands': [
    { t: 'Meet the turtle', pic: true, b: ['You type commands on the left', 'The turtle draws on the right', 'It starts in the middle, facing up'], notes: 'Open the starter and press Run. Each grey square is 50 steps. The red line is the turtle’s path.' },
    { t: 'Four commands', table: [['Command', 'What it does'], ['fd 100', 'forward 100 steps'], ['bk 100', 'back 100 steps'], ['rt 90', 'turn right 90 degrees'], ['lt 90', 'turn left 90 degrees']], notes: 'Act them out. A quarter turn is 90 degrees. Turning happens on the spot. The full words forward, back, right and left work too.' },
    { t: 'Change the number', code: 'fd 100', q: 'What happens if the number is 50? What about 150?', notes: 'Pupils predict, then you run it. A bigger number means a longer line.' },
    { t: 'Be exact', code: 'fd100\nfowad 100\nfd 1OO', q: 'Why won’t these work?', notes: 'No space, a spelling mistake, and the letter O instead of zero. The computer cannot guess what we mean. Show the message under the buttons.' },
    { use: 'steps' },
    { t: 'Think', q: 'What happened when a command was not typed exactly?', b: ['What did changing the number do?'], notes: 'Accuracy matters: the computer follows exactly what is typed. Next lesson: letters.' }
  ],
  'tc4a-2-letters': [
    { t: 'Letters from lines', pic: true, b: ['The L is done', 'The T is your job', 'Then your own initials'], notes: 'Run the starter. The turtle starts at the top of the L, facing down.' },
    { t: 'Algorithm, then code', table: [['Algorithm', 'Code'], ['down 200', 'fd 200'], ['turn left', 'lt 90'], ['along 100', 'fd 100']], notes: 'The algorithm is the plan in our own words. The code is the same plan in commands. The turtle faces down at the start, so forward goes down.' },
    { t: 'Pen up, pen down', code: 'pu\nfd 150\nlt 90\npd', b: ['pu: move without drawing', 'pd: draw again'], notes: 'Run it without pu first to show the line that joins the letters. Then put pu and pd back.' },
    { t: 'Plan your initials', b: ['Straight lines only', 'One square = 50 steps', 'Mark where the pen starts', 'Write the algorithm for each letter'], notes: 'Curved letters become boxy ones. Pupils plan on squared paper before they type.' },
    { use: 'steps' },
    { t: 'Think', q: 'What bug did you find, and how did you fix it?', notes: 'Compare the plan with the drawing, find the line that is wrong, change it, test again. Next lesson: patterns and repeats.' }
  ],
  'tc4a-3-repeats': [
    { t: 'Spot the repeat', q: 'What happens again and again? How many times?', b: ['A clapping rhythm', 'Beads on a string', 'Tiles on a floor'], notes: 'Clap a rhythm three times. Collect more everyday examples from the class.' },
    { t: 'The long way', pic: true, code: 'fd 120\nrt 90\nfd 120\nrt 90\nfd 120\nrt 90\nfd 120\nrt 90', q: 'What is the pattern?', notes: 'Run the starter. Read the eight lines aloud. The pattern is fd 120 rt 90, four times.' },
    { t: 'The short way', code: 'repeat 4 [fd 120 rt 90]', b: ['4 is the count', 'The commands to repeat go in [ ]'], notes: 'A count-controlled loop: we say how many times before it starts. Run it to show the same square.' },
    { t: 'A staircase', code: 'fd 40\nrt 90\nfd 40\nlt 90', q: 'This draws one step. How do we get 6 steps?', notes: 'repeat 6 [fd 40 rt 90 fd 40 lt 90]. All four commands go inside the brackets.' },
    { use: 'steps' },
    { t: 'Think', q: 'What does repeat mean? Why is the short way better?', notes: 'Less typing, fewer mistakes, one number to change. Next lesson: other shapes with loops.' }
  ],
  'tc4a-4-shapes': [
    { t: 'Loops in real life', lead: 'Repeat 4 times: clap, step forward.', q: 'What changes if the count is 6?', notes: 'Act it out. Changing the count changes how many times. Changing the command changes what happens each time.' },
    { t: 'Trace and predict', code: 'repeat 3 [fd 100 rt 90]', q: 'What will this draw?', notes: 'Pupils trace it on paper before you run the starter. It draws three sides of a square, not a triangle.' },
    { t: 'What went wrong?', pic: true, b: ['Shape 1: the turn is wrong', 'Shape 2: the count is wrong', 'Shape 3: both need to change'], notes: 'Run the starter. None of the three shapes is the shape its comment asks for.' },
    { t: 'The rule: turn = 360 ÷ sides', table: [['Shape', 'Sides', 'Turn'], ['triangle', '3', '120'], ['square', '4', '90'], ['hexagon', '6', '?'], ['octagon', '8', '?']], notes: 'The turtle makes one full turn, 360 degrees, on its way round. Hexagon 60, octagon 45.' },
    { use: 'steps' },
    { t: 'Think', q: 'What does the count change? What does the turn change?', notes: 'The count is the number of sides. The turn decides whether the shape joins up. Next lesson: breaking things down.' }
  ],
  'tc4a-5-procedures': [
    { t: 'Chunks', q: 'What are the parts of getting ready for school?', b: ['Each part has a name', 'Each part has its own steps'], notes: 'We say “brush your teeth”, not every step. Breaking a job into parts is decomposition.' },
    { t: 'A street of houses', pic: true, q: 'What parts is one house made of?', notes: 'Run the starter: one square so far. A house is a square and a triangle. A street is a house, again and again.' },
    { t: 'Teach a new word', code: 'to square\n  repeat 4 [fd 80 rt 90]\nend\n\nsquare', b: ['to … end makes a procedure', 'Typing its name calls it'], notes: 'Nothing is drawn by to … end. The drawing happens when the name is used.' },
    { t: 'Parts inside parts', code: 'to house\n  square\n  fd 80 rt 30\n  triangle\n  lt 30 bk 80\nend', q: 'Why does the house go back to where it started?', notes: 'So the next house starts in the right place. fd 80 rt 30 gets the turtle to the top of the wall, ready for the roof.' },
    { use: 'steps' },
    { t: 'Think', q: 'How many times did the computer call square?', notes: 'Four times, once inside each house. A computer can call a procedure again and again. Next lesson: the project.' }
  ],
  'tc4a-6-project': [
    { t: 'Wrapping paper', pic: true, lead: 'Design wrapping paper with a pattern of shapes.', notes: 'The design project. The edge of the paper is drawn in the starter. Show real wrapping paper if you have some.' },
    { t: 'Success criteria', b: ['At least 2 different shapes, each drawn with repeat', 'The shapes make a pattern (at least 8 shapes)', 'At least 2 colours (not black)', 'Everything stays on the paper'], notes: 'Pupils tick these off as they build. They are in the starter’s comments too.' },
    { t: 'Design first', b: ['Sketch the paper', 'Write the loop for each shape', 'Write the algorithm for one row', 'How many times? How far apart?'], notes: 'The paper is 560 steps wide. Eight shapes 60 steps apart fill a row.' },
    { t: 'Build in small parts', code: 'setpencolor "red\nrepeat 4 [fd 40 rt 90]\npu rt 90 fd 60 lt 90 pd\nsetpencolor "blue\nrepeat 3 [fd 40 rt 120]', notes: 'One shape, test. Move along, test. The next shape, test. Then put a repeat round all of it.' },
    { use: 'steps' },
    { t: 'Two stars and a wish', q: 'Where is the count-controlled loop? What would changing its count do?', notes: 'Gallery walk with the success criteria. End of the unit.' }
  ]
};
