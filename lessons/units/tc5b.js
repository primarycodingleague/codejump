// Selection in quizzes — a Stage Lab unit that follows the Teach Computing Curriculum unit "Year 5, Programming B: Selection in
// quizzes" lesson by lesson (same order, same learning objectives, six lessons). See lessons/units/README.md.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government Licence v3.0.
// Rewritten for CodeJump; not endorsed by them.
// Our own setting and cast: the school quiz club, run by Quill the owl (the quizmaster), with two contestants, Nettle the
// hedgehog and Pogo the frog. 1 conditions in a corridor maze · 2 if then else on the buzzers · 3 ask, answer and two branches ·
// 4 design a quiz · 5 build and test it · 6 evaluate and improve it (setup, similar answers, a score).
// Starters, answers and success criteria: lessons/builds/tc5b/unit.mjs; test: tests/unit-tc5b.test.mjs.
const N = 'Selection in quizzes';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const Y5 = { ks: 'ks2', years: 'Year 5', minutes: 60, type: 'stage', tool: 'Stage Lab blocks' };
const tc = (lesson, title) => ({ year: 5, unit: 'Programming B: Selection in quizzes', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc5b-1-corridors', unit: u(1), title: 'Find the quiz club', ...Y5, tc: tc(1, 'Exploring conditions'),
    summary: 'The first Selection in quizzes lesson. Pogo the frog is late for quiz club and has to find his way along the school corridors. His program is full of conditions, but two of them are joined to the wrong actions. Pupils find every condition, say what it checks, swap the two that are wrong and add a new condition of their own.',
    objective: 'We are learning to explain how selection is used in computer programs.',
    success: ['I can say how a condition is used in selection.', 'I can find the conditions in a program.', 'I can change a condition and say what difference it makes.'],
    curriculum: ['ssr', 'reason'],
    words: [['condition', 'something the computer checks that is either true or false'], ['selection', 'when a program chooses what to do by checking a condition'], ['true', 'the condition is met'], ['false', 'the condition is not met'], ['if … then', 'do these actions only when the condition is true']],
    need: [...DEV],
    plan: [
      { min: 8, title: 'Warm up: stand up if …', html: '<p>Play a quick game. “<b>If</b> you are wearing a jumper, <b>then</b> stand up.” “If your name has an E in it, then wave.” After each one <b>ask:</b> what did you check? Was it true or false for you? Explain that the thing we check is a <b>condition</b>, and choosing what to do by checking a condition is called <b>selection</b>.</p><p>Introduce the unit: the school quiz club is run by Quill the owl. By the end of the unit everyone will have programmed their own quiz.</p>' },
      { min: 10, title: 'Show me: Pogo is late', html: '<p>Open the starter on the board and press <b>Run</b>. Move Pogo the frog with the arrow keys. Walk him into a dark blue wall. He says “You found quiz club!” and walks straight through. Then steer him to the gold door: he jumps back to the start. Something is wrong.</p><p>Click Pogo in the sprite list and look at his three scripts. Point to the pointed blocks inside the <b>if then</b> blocks. <b>Ask:</b> what is each one checking? These are the conditions. Count them together: four key conditions and two colour conditions.</p>' },
      { min: 7, title: 'Condition and action', html: '<p>Draw a two-column table on the board: <b>condition</b> and <b>what happens when it is true</b>. Fill it in together for the six conditions. <b>Ask:</b> which two rows are joined to the wrong action? Why does every if sit inside a <b>forever</b> block? (So the condition is checked again and again, not only once.)</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They swap the two <b>touching colour</b> conditions, then add a new condition for the spilt ink: <b>if touching colour black then go to x −420 y 190</b>. On the colour chooser, black is the last square in the top row.</p><p>Common bugs: the new if is outside the forever, so it is only checked once; the wrong square (a dark grey) is picked instead of black; the two conditions are swapped twice.</p><p>Circulate and ask: “What is this condition checking? What happens when it is true? What happens when it is false?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>Two pupils show their program. <b>Ask:</b> how many conditions does Pogo’s program have now? Which condition did you change, and what difference did it make? What does the computer do when a condition is false? (Nothing: it skips the actions inside the if.) Next lesson: giving the computer something to do when the condition is false as well.</p>' }
    ],
    support: 'Do the swap together on the board, then let pupils add the ink condition. A printed copy of the condition table helps pupils who find the scripts hard to read.',
    stretch: 'Change the key conditions so Pogo is steered with W, A, S and D. Add a condition of your own: if key space pressed then say something. Change the 5s so Pogo is quicker. Is the maze easier or harder?',
    assess: ['Points to the conditions in a program and says what each one checks', 'Explains that the actions in an if only run when the condition is true', 'Changes a condition and describes the effect'],
    steps: [
      { t: 'Walk the corridors', d: 'Press Run. Move Pogo with the arrow keys. Walk into a dark blue wall. What does Pogo say? Is that right?' },
      { t: 'Find the conditions', d: 'Click Pogo in the sprite list. Look for the pointed blocks inside the “if then” blocks. Each one is a condition. Count them.' },
      { t: 'What is wrong?', d: 'Read the two scripts that use “touching colour”. Which colour sends Pogo back to the start? Which colour makes him say You found quiz club?' },
      { t: 'Swap the conditions', d: 'Drag the two “touching colour” blocks out of their if blocks and swap them over. Press Run. Test a wall, then find the gold door.' },
      { t: 'A new condition', d: 'The black splodge is spilt ink. In the script that checks the walls, add another “if then” (Control) inside the forever. Put “touching colour ?” (Sensing) in it. Click its colour square and choose black, the last square in the top row.' },
      { t: 'The action', d: 'Inside your new if, add “go to x -420 y 190” (Motion). Press Run and step in the ink. Does Pogo go back to the start?' },
      { t: 'Challenge', d: 'Change the key conditions so Pogo moves with W, A, S and D. Use the little arrow on each “key pressed?” block.' }
    ]
  },
  {
    id: 'tc5b-2-buzzers', unit: u(2), title: 'Fingers on buzzers', ...Y5, tc: tc(2, 'Selecting outcomes'),
    summary: 'If … then … else. Nettle the hedgehog and Pogo the frog practise on the quiz club buzzers. Nettle’s condition is only checked once, so her buzzer never works. Pupils put the selection inside a forever loop so it is checked again and again, then use if then else to give each contestant two outcomes: one for true and one for false.',
    objective: 'We are learning to show how a conditional statement connects a condition to an outcome.',
    success: ['I can use selection in a forever loop so the condition keeps being checked.', 'I can point to the condition and the two outcomes in an if then else block.', 'I can make a program that uses selection to give different outcomes.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['outcome', 'what happens after the computer checks a condition'], ['if … then … else', 'do one set of actions if the condition is true, and a different set if it is false'], ['forever loop', 'a loop that never stops, also called an infinite loop'], ['condition', 'something the computer checks that is either true or false']],
    need: [...DEV],
    plan: [
      { min: 8, title: 'Warm up: heads or tails', html: '<p>Flip a coin. “<b>If</b> it is heads <b>then</b> stand up, <b>else</b> sit on the floor.” Play a few rounds. <b>Ask:</b> what is the condition? How many outcomes are there? Could both happen on one flip? Recap last lesson: an if then block has one outcome and does nothing when the condition is false. An <b>if then else</b> has two.</p>' },
      { min: 10, title: 'Show me: a buzzer that does not buzz', html: '<p>Open the starter, press <b>Run</b> and hold the A key. Nettle should buzz, but nothing happens. Click Nettle in the sprite list. <b>Ask:</b> when does the computer check “key A pressed?” (Once, the moment Run is pressed. Nobody is that quick.)</p><p>Drag the if inside the loose <b>forever</b> block and join the forever under the flag. Run again and hold A: Buzz! But she never stops saying it. <b>Ask:</b> what should happen when the key is not pressed? That is the second outcome.</p>' },
      { min: 7, title: 'Read an if then else', html: '<p>Write on the board: <b>if key A pressed then say Buzz! else think Hmm…</b> Ask pupils to underline the condition and circle the two outcomes. Act it out: one pupil is the key, one is Nettle. Stress that the loop makes the computer choose again many times a second.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: fix Nettle’s buzzer with a forever loop, change it to an if then else, then write Pogo’s buzzer from nothing (key L; grow to 130% when pressed, back to 100% when not).</p><p>Common bugs: the if then else is left outside the forever; both outcomes are the same; the two set size blocks are in the wrong branches, so Pogo is big until the key is pressed.</p><p>Pairs then play: one on A, one on L. Call out a question and see who buzzes first.</p>' },
      { min: 10, title: 'Plenary', html: '<p>Show a pupil’s Pogo program. <b>Ask:</b> what is the condition? What is the outcome when it is true? When it is false? What would happen without the forever block? Next lesson: the condition will be an answer that somebody types.</p>' }
    ],
    support: 'Leave Nettle’s finished if then else on the board. Pupils copy its shape for Pogo and change only the key and the two outcomes.',
    stretch: 'Give Quill an if then else too: if key space pressed then say Next question! else think of something. Give Pogo a sound when he buzzes. What happens if both keys are held together?',
    assess: ['Puts selection inside a forever loop and explains why', 'Identifies the condition and both outcomes in an if then else', 'Writes a program with two different outcomes'],
    steps: [
      { t: 'Press the buzzer', d: 'Press Run and hold the A key. Nettle should buzz. Does she? Press Stop.' },
      { t: 'Checked once', d: 'Click Nettle in the sprite list. Her “if then” sits straight under the flag, so the condition is checked only once, at the very start.' },
      { t: 'Check it forever', d: 'Drag the “if then” block inside the loose “forever” block. Join the forever under “when green flag clicked”. Press Run and hold A.' },
      { t: 'Two outcomes', d: 'Now she never stops buzzing. Drag in an “if then else” (Control). Move “key A pressed?” and the say block into it and delete the old if. In “else” add think Hmm… (Looks).' },
      { t: 'Test both outcomes', d: 'Press Run. Hold A, then let go. What happens when the condition is true? What happens when it is false?' },
      { t: 'Pogo’s buzzer', d: 'Click Pogo. Build: forever, with an “if then else” inside. Condition: key L pressed? Then: set size to 130 %. Else: set size to 100 %.' },
      { t: 'Play', d: 'Play with a partner. One of you is Nettle on A, the other is Pogo on L. Who buzzes first?' },
      { t: 'Challenge', d: 'Give Pogo a second outcome of your own, like a sound or a colour effect, when his buzzer is pressed.' }
    ]
  },
  {
    id: 'tc5b-3-question', unit: u(3), title: 'Quill asks a question', ...Y5, tc: tc(3, 'Asking questions'),
    summary: 'Selection directs the flow of a program. Quill the owl asks a yes or no question but gives everyone the same reply. Pupils read Nettle’s finished program to see how the flow branches on an answer, plan Quill’s two branches as an algorithm, then build them with ask, answer and if then else, and test that both branches can be reached.',
    objective: 'We are learning to explain how selection directs the flow of a program.',
    success: ['I can explain that the flow of a program can branch when a condition is checked.', 'I can design the flow of a program that uses if then else.', 'I can show that a condition sends the program one of two ways.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['program flow', 'the path the computer takes through the blocks'], ['branch', 'a place where the flow can go one of two ways'], ['input', 'information that goes into a program, like a typed answer'], ['answer', 'the block that holds what the user typed'], ['binary question', 'a question with only two possible answers, like yes or no']],
    need: [...DEV, 'Paper or a whiteboard per pair, to draw the two branches'],
    plan: [
      { min: 8, title: 'Warm up: yes or no', html: '<p>Ask some questions with only two answers: “Is today Monday?” “Does a triangle have three sides?” Pupils walk to the left wall for yes and the right wall for no. <b>Ask:</b> what decided which way you walked? Explain that a yes or no question gives a program two paths. The answer is the <b>condition</b>, and each path is a <b>branch</b>.</p>' },
      { min: 10, title: 'Show me: follow the flow', html: '<p>Open the starter, press <b>Run</b> and click Nettle. She asks “Shall I jump?” Type <b>yes</b> in the box over the stage and press Enter. Click her again and type <b>no</b>.</p><p>Click Nettle in the sprite list. Trace her program with a finger: the flow comes down to the <b>if then else</b>, then goes one of two ways. <b>Ask:</b> which blocks run for yes? Which for no? Do the two branches ever both run? What happens if you type “maybe”?</p>' },
      { min: 10, title: 'Design Quill’s branches', html: '<p>Click Quill on the stage. He asks “Is a spider an insect?” and says “Thank you for your answer.” whatever you type. On paper, pairs draw the flow he should have: the question at the top, a diamond with the condition <b>answer = no</b>, and two arrows labelled <b>true</b> and <b>false</b>, each ending in what Quill says. Share two designs.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card to build their design. The condition is the green <b>=</b> block from Operators with <b>answer</b> (Sensing) on the left and a text block saying no on the right.</p><p>They must test <b>both</b> branches: run once answering no and once answering yes.</p><p>Common bugs: the answer block is missing, so the computer compares 0 with no; the if then else is not joined under the ask block; the two say blocks are in the wrong branches.</p>' },
      { min: 10, title: 'Plenary', html: '<p>Show a pupil’s program next to their paper design. <b>Ask:</b> where does the flow branch? What is the condition? How did you prove both branches work? What happens if someone types “No” with a capital letter? (It counts as wrong. Keep that thought for lesson 6.) Next lesson: designing a whole quiz.</p>' }
    ],
    support: 'Give pupils the two say blocks ready-typed on the board. They build the if then else and the condition, and focus on testing both answers.',
    stretch: 'Give Pogo his own yes or no question with “when this sprite clicked”. Make one of the outcomes more than a say block: a jump, a sound or a size change.',
    assess: ['Traces the two paths through an if then else', 'Draws a design with a condition and two labelled branches', 'Tests the program with both answers and reports what happened'],
    steps: [
      { t: 'Ask Nettle', d: 'Press Run and click Nettle. Type yes in the box over the stage and press Enter. Click her again and type no.' },
      { t: 'Follow the flow', d: 'Click Nettle in the sprite list and read her program. Trace it with your finger. Which blocks run for yes? Which run for no?' },
      { t: 'Quill’s question', d: 'On the stage, click Quill and answer him. He says the same thing every time. Click Quill in the sprite list to see why.' },
      { t: 'Make a branch', d: 'From Control, drag “if then else” under “ask … and wait”. Drag the say Thank you block away.' },
      { t: 'The condition', d: 'From Operators, drag the “0 = 10” block into the if. Put “answer” (Sensing) in the left side. Drag the empty text block "" onto the right side and type no.' },
      { t: 'Two outcomes', d: 'In “then” add say Correct! A spider has eight legs. for 2 secs. In “else” add a different say block for a wrong answer.' },
      { t: 'Test both branches', d: 'Press Run and click Quill. Answer no. Click him again and answer yes. Did the program go the way you planned each time?' },
      { t: 'Challenge', d: 'Click Pogo. Give him a yes or no question of his own that starts with “when this sprite clicked”.' }
    ]
  },
  {
    id: 'tc5b-4-design', unit: u(4), title: 'Plan your quiz', ...Y5, tc: tc(4, 'Designing a quiz'),
    summary: 'A design lesson. Quill needs a new quiz for quiz club: three yes or no questions on one topic, with one outcome for a right answer and a different one for a wrong answer. Pupils say what the task needs, plan their questions and outcomes on a design sheet, show the selection as an algorithm, and then put question 1 into the quiz frame to check the design works.',
    objective: 'We are learning to design a program that uses selection.',
    success: ['I can say what the task is asking for.', 'I can plan my quiz on a design sheet.', 'I can say which outcome my algorithm gives for an answer.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['design', 'a plan made before building'], ['algorithm', 'a set of steps or rules, in order, written for a person to read'], ['task', 'the job the program has to do'], ['outcome', 'what happens after the computer checks a condition'], ['user', 'the person who uses the program']],
    need: [...DEV, 'A design sheet per pupil: a table with three rows (question 1, 2, 3) and four columns (question, right answer, outcome if right, outcome if wrong)'],
    plan: [
      { min: 8, title: 'The task', html: '<p>Read the task aloud: “Quill needs a quiz for quiz club. It must ask three questions with yes or no answers, all on one topic. A right answer and a wrong answer must have different outcomes.” <b>Ask:</b> who is the user? What must the program do? What will we need that we learnt last lesson? Write the class’s list on the board (ask a question, check the answer, two outcomes, do it three times).</p>' },
      { min: 10, title: 'One question as an algorithm', html: '<p>Model one question on the board as an algorithm: <b>ask</b> “Is the Sun a star?” · <b>if</b> answer = yes <b>then</b> say Correct! and play a sound <b>else</b> say Not quite. <b>Ask:</b> what happens if the user types yes? No? “maybe”? Pupils show the outcome with thumbs: up for then, down for else.</p><p>Point out that a wrong outcome can still be kind and can teach the right answer.</p>' },
      { min: 17, title: 'Fill in the design sheet', html: '<p>Pupils choose a topic they know well (a sport, an animal, a book, a times table). On the design sheet they write three yes or no questions, the right answer to each, and the outcome for right and for wrong. Outcomes can use say, a sound, a size change, a jump or a colour effect.</p><p>Check that at least one right answer is “no”, so the quiz cannot be beaten by typing yes every time.</p>' },
      { min: 17, title: 'Your turn: question 1', html: '<p>Pupils follow the Lesson card and put question 1 from their sheet into the frame in the starter: the topic in the welcome, the question in the ask block, the right answer in the condition, and the two outcomes. They run it twice to check it against the design, then press <b>Save</b>.</p><p>Common bugs: the right answer typed with a capital letter or a space after it; both outcomes the same.</p>' },
      { min: 8, title: 'Plenary: what will happen?', html: '<p>Pupils swap design sheets. The partner picks a question, chooses an answer and says which outcome the algorithm gives. <b>Ask:</b> did anyone find a question that was not really yes or no? How did you fix it? Next lesson: building and testing the whole quiz.</p>' }
    ],
    support: 'Give a topic and a bank of yes or no facts to choose from. Pupils can draw the outcome instead of writing it.',
    stretch: 'Plan a fourth question. Plan outcomes that use Nettle or Pogo as well as Quill. Draw one question as a flow diagram with a diamond for the condition.',
    assess: ['Explains what the task requires', 'Completes a design with questions, right answers and two outcomes for each', 'Predicts the outcome of an answer from the algorithm'],
    steps: [
      { t: 'The task', d: 'Quill needs a quiz: three yes or no questions on one topic. A right answer and a wrong answer must have different outcomes. Choose your topic.' },
      { t: 'Fill in your design sheet', d: 'For each question write the question, the right answer (yes or no), what happens if the user is right and what happens if they are wrong.' },
      { t: 'Look at the frame', d: 'Click Quill in the sprite list. His program is a frame: a welcome, an ask and an “if then else”. The dots show where your design goes.' },
      { t: 'Question 1', d: 'Click the words in the welcome block and type your topic. Click the dots in the ask block and type your first question. End it with (yes or no).' },
      { t: 'The condition', d: 'In the green = block, click the dots and type the right answer: yes or no. Use small letters.' },
      { t: 'Two outcomes', d: 'In “then”, add the blocks from your design for a right answer. In “else”, add the blocks for a wrong answer.' },
      { t: 'Check it against your design', d: 'Press Run and give the right answer. Run again and give a wrong one. Does each outcome match your sheet? Press Save.' }
    ]
  },
  {
    id: 'tc5b-5-testing', unit: u(5), title: 'Build and test your quiz', ...Y5, tc: tc(5, 'Testing a quiz'),
    summary: 'Pupils turn their design into a working quiz. They build question 1 and test it with a right answer and a wrong answer before going on, because a quiz that marks right answers wrong is no fun. The starter has a space quiz whose first question was never tested and has a bug. Pupils debug, build the other questions, then swap with a partner and give feedback.',
    objective: 'We are learning to create a program that uses selection.',
    success: ['I can turn the first part of my algorithm into a program.', 'I can test my program and fix what is wrong.', 'I can share my program and give helpful feedback.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['implement', 'turn a design into a working program'], ['test', 'run a program on purpose to check that it does what the design says'], ['debug', 'find and fix a mistake in a program'], ['feedback', 'helpful comments from someone who has used your program']],
    need: [...DEV, 'Pupils’ design sheets from last lesson', 'A test table per pupil: question, answer typed, what should happen, what did happen'],
    plan: [
      { min: 7, title: 'Why test?', html: '<p>Show the starter on the board. Tell the class Quill’s helper built question 1 of a space quiz but never tested it. Press <b>Run</b> and answer <b>yes</b> to “Is the Sun a star?”. Quill says “Not quite.” <b>Ask:</b> is the question wrong, or the program? How could the helper have found this? Agree a rule: test every question with a right answer <b>and</b> a wrong answer.</p>' },
      { min: 8, title: 'Show me: test, then build', html: '<p>Fill in a test table on the board for question 1: answer typed, what should happen, what did happen. Find the bug together (the two outcomes are in the wrong branches) and fix it. Test both answers again.</p><p>Then show how to build question 2 quickly: add another <b>ask</b> under the if then else, right-click the first if then else and choose <b>Duplicate</b>, join the copy underneath and change the words.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils open their own quiz from last lesson (My projects) or use the starter, and follow the Lesson card with their design sheet beside them. They build one question at a time and test both branches before starting the next, then add a goodbye.</p><p>Common bugs: the condition still has the first question’s answer after duplicating; a new ask joined inside a branch instead of underneath the if then else; a capital letter in the condition.</p>' },
      { min: 12, title: 'Swap and play', html: '<p><b>Ask:</b> why is it useful to let someone else use your program? (They do things you did not think of.) Pupils swap devices and play a partner’s quiz twice: once trying to get everything right, once getting everything wrong. They give feedback: one thing that works well and one thing to improve.</p>' },
      { min: 6, title: 'Plenary', html: '<p><b>Ask:</b> what bug did you find by testing? What did your partner type that surprised you? Collect any “nearly right” answers the quiz marked wrong (Yes, YES, y). Next lesson: making the quiz better.</p>' }
    ],
    support: 'Pupils use the starter and its space questions, so they can concentrate on building, duplicating and testing. Two questions that work are better than three that do not.',
    stretch: 'Add a fourth question. Give Nettle or Pogo a part in an outcome using “broadcast” (Events) and “when I receive”. Add a wait so the quiz does not feel rushed.',
    assess: ['Builds a question from the design: ask, condition, two outcomes', 'Tests both branches of every question and fixes errors', 'Gives and receives feedback on a quiz'],
    steps: [
      { t: 'Open your quiz', d: 'Open your quiz from last lesson in My projects. Or use this starter: Quill’s space quiz, with question 1 built but never tested.' },
      { t: 'Test question 1', d: 'Press Run and type the right answer. Run again and type a wrong answer. Write what happened in your test table.' },
      { t: 'Debug', d: 'If a right answer gets the wrong outcome, look at “then” and “else”. Swap the blocks over, then test both answers again.' },
      { t: 'Question 2', d: 'Add another “ask … and wait” under the if then else. Right-click the first “if then else”, choose Duplicate and join the copy underneath. Change the words and the right answer.' },
      { t: 'Test as you go', d: 'Press Run and test question 2 with a right answer and a wrong answer before you build any more.' },
      { t: 'Question 3 and goodbye', d: 'Build and test question 3 the same way. Finish with a say block that thanks the user for playing.' },
      { t: 'Swap and play', d: 'Swap with a partner and play their quiz. Tell them one thing that works well and one thing to make better.' }
    ]
  },
  {
    id: 'tc5b-6-improve', unit: u(6), title: 'Make your quiz better', ...Y5, tc: tc(6, 'Evaluating a quiz'),
    summary: 'The last lesson of the unit. Pupils evaluate a finished quiz and improve it. They find out what goes wrong for the second player and write setup code to put things back, accept answers that are nearly the same (yes and Yes) with an or block, and extend the quiz with a score. They finish by checking their quiz against the task and saying what went well and what they would do next.',
    objective: 'We are learning to evaluate a program and improve it.',
    success: ['I can find ways to make my program better.', 'I can say what setup code my program needs and add it.', 'I can extend my program with something new.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['evaluate', 'judge how well something does its job'], ['setup', 'blocks at the start of a program that put everything back ready for a new go'], ['improve', 'change something to make it better'], ['or', 'a block that is true when one side or the other is true'], ['score', 'a number that counts the right answers']],
    need: [...DEV, 'Pupils’ quizzes and the feedback from last lesson'],
    plan: [
      { min: 8, title: 'Show me: the second player', html: '<p>Open the starter (a finished space quiz) on the board. Press <b>Run</b> and get a question wrong on purpose: Quill shrinks. At the end the lights go down. Do <b>not</b> press Stop. Hand the keyboard to a pupil and press <b>Run</b> again. <b>Ask:</b> is it fair for the second player? What is different from the first go? (Quill is still small and the backdrop still says see you next week.)</p><p>Introduce <b>setup</b>: blocks at the very start that put everything back, so every user gets the same quiz.</p>' },
      { min: 8, title: 'Nearly right', html: '<p>Run again and answer question 1 with <b>Yes</b>, with a capital letter. Quill says “Not quite.” <b>Ask:</b> is that fair? Why did it happen? (The computer compares the answer exactly.) Show the <b>and</b> block in Operators and change it to <b>or</b>: <b>answer = yes or answer = Yes</b>. <b>Ask:</b> when is the whole condition true?</p>' },
      { min: 26, title: 'Your turn', html: '<p>Pupils improve their own quiz from last lesson, or the starter, following the Lesson card: setup code (switch backdrop, set size, set score to 0), an or block in each condition, and a score that goes up by 1 in each “then”. They test each improvement, including playing twice without pressing Stop.</p><p>Common bugs: setup blocks at the end instead of the start; the or block holding the same spelling twice; change score put in “else”.</p><p>Pupils who finish use their partner’s feedback from last lesson to choose one more improvement.</p>' },
      { min: 10, title: 'Evaluate', html: '<p>Pupils check their quiz against the task from lesson 4 (three yes or no questions, one topic, different outcomes) and the success criteria. In their books or with a partner they complete three sentences: “My quiz works well because …”, “I improved it by …”, “Next I would …”.</p>' },
      { min: 8, title: 'Plenary: the unit', html: '<p>Two pupils present their quiz and their three sentences. <b>Ask:</b> what is selection? What is a condition? What does if then else let a program do? Where else do programs you use every day make a choice from something you type or tap? Celebrate the quizzes: quiz club is open.</p>' }
    ],
    support: 'Pupils use the starter. Do the setup together, then let them add one or block and one change score. A list of the three improvements on the board helps them keep track.',
    stretch: 'After the last question, use the score in a final if then else: if score = 3 then say Full marks! else say Have another go. Accept a third spelling such as y. Make Nettle and Pogo cheer when the quiz ends.',
    assess: ['Identifies what could be better in a program', 'Adds setup code and explains why it is needed', 'Extends the program and tests the change'],
    steps: [
      { t: 'Play it twice', d: 'Press Run and get one question wrong on purpose. When the quiz ends, do not press Stop. Press Run again. What is wrong for the second player?' },
      { t: 'Setup code', d: 'Click Quill. Straight under “when green flag clicked”, add “switch backdrop to Quiz hall” and “set size to 100 %” (Looks). Play twice again.' },
      { t: 'Nearly right', d: 'Press Run and answer the first question with Yes, with a capital Y. Quill marks it wrong. The computer compares the letters exactly.' },
      { t: 'Accept both', d: 'From Operators, drag the “and” block and change and to or. Move “answer = yes” into its left side. Right-click it, choose Duplicate, put the copy in the right side and change it to Yes. Put the whole block back in the if.' },
      { t: 'Every question', d: 'Do the same for the other questions. Test each one with a capital letter and without.' },
      { t: 'Keep score', d: 'Inside each “then”, add “change score by 1” (Score). In your setup code add “set score to 0”. Play again and watch the score.' },
      { t: 'Evaluate', d: 'Check your quiz against the task. Finish three sentences: My quiz works well because… I improved it by… Next I would…' }
    ]
  }
];

export const SLIDES = {
  'tc5b-1-corridors': [
    { t: 'Late for quiz club', pic: true, b: ['Pogo the frog has to find the gold door', 'The arrow keys move him', 'Something in his program is wrong'], notes: 'Run the starter. Walk into a wall, then reach the door. A wall cheers and the door sends Pogo back.' },
    { t: 'Conditions', lead: 'A condition is something the computer checks. It is either true or false.', b: ['key right arrow pressed?', 'touching colour dark blue?'], notes: 'Find the pointed blocks inside the if then blocks in Pogo’s program. Count six.' },
    { t: 'Condition and action', table: [['Condition', 'When it is true'], ['key right arrow pressed?', 'change x by 5'], ['touching the wall colour?', '?'], ['touching the door colour?', '?']], notes: 'Fill in the last two rows from the starter, then ask what they should be.' },
    { use: 'steps' },
    { t: 'Think', q: 'What does the computer do when a condition is false?', notes: 'Nothing: it skips the blocks inside the if. Next lesson gives it something to do for false as well.' }
  ],
  'tc5b-2-buzzers': [
    { t: 'Fingers on buzzers', pic: true, b: ['Nettle buzzes with the A key', 'Pogo buzzes with the L key', 'Nettle’s buzzer does not work'], notes: 'Run the starter and hold A. Nothing happens. Ask when the condition is checked.' },
    { t: 'Checked once, or for ever?', code: 'when green flag clicked\nforever\n    if key A pressed? then\n        say Buzz!', notes: 'Without the forever the condition is checked once, as the flag is clicked. Inside the loop it is checked again and again.' },
    { t: 'If … then … else', code: 'if key A pressed? then\n    say Buzz!\nelse\n    think Hmm…', b: ['One condition', 'Two outcomes'], notes: 'Underline the condition. Circle the two outcomes. Only one of them happens each time the computer checks.' },
    { t: 'Which outcome?', table: [['Key A', 'Condition', 'Nettle'], ['held down', 'true', 'says Buzz!'], ['not pressed', 'false', '?']], notes: 'Pupils predict the last cell, then test it.' },
    { use: 'steps' },
    { t: 'Think', q: 'What would Pogo do if you took his blocks out of the forever loop?', notes: 'He would check the key once and never again. Next lesson: a typed answer as the condition.' }
  ],
  'tc5b-3-question': [
    { t: 'Yes or no?', pic: true, b: ['Click Nettle and answer yes', 'Click her again and answer no', 'Quill always says the same thing'], notes: 'Run the starter. Show Nettle’s two outcomes, then Quill’s single reply.' },
    { t: 'The flow branches', code: 'ask Shall I jump? (yes or no) and wait\nif answer = yes then\n    jump\nelse\n    say OK, I will keep still.', notes: 'Trace the flow with a finger. It comes down to the if then else and goes one of two ways, never both.' },
    { t: 'Design Quill’s branches', table: [['Answer typed', 'answer = no', 'Quill says'], ['no', 'true', 'Correct! A spider has eight legs.'], ['yes', 'false', '?']], notes: 'Pairs draw the question, the condition and two labelled arrows on paper before building.' },
    { use: 'steps' },
    { t: 'Test both branches', lead: 'One test is not enough. Run it once for each branch.', notes: 'Ask pupils how many tests a program with one if then else needs.' },
    { t: 'Think', q: 'What happens if someone types No with a capital letter?', notes: 'The condition is false, so the else branch runs. The computer compares exactly. We fix this in lesson 6.' }
  ],
  'tc5b-4-design': [
    { t: 'The task', lead: 'Quill needs a quiz for quiz club.', b: ['Three questions on one topic', 'Each has a yes or no answer', 'Right and wrong answers get different outcomes'], notes: 'Ask who the user is and what the program must do. List what we already know how to build.' },
    { t: 'One question as an algorithm', code: 'ask Is the Sun a star? (yes or no)\nif answer = yes then\n    say Correct!\n    play a sound\nelse\n    say Not quite. The Sun is a star.', notes: 'Ask what happens for yes, for no and for maybe. Pupils show then or else with their thumbs.' },
    { t: 'Your design sheet', table: [['Question', 'Right answer', 'If right', 'If wrong'], ['Is the Sun a star?', 'yes', 'say Correct! and a coin sound', 'say Not quite. and a boing sound'], ['?', '?', '?', '?']], notes: 'At least one right answer should be no, so typing yes every time does not win.' },
    { t: 'The quiz frame', pic: true, b: ['A welcome', 'An ask block', 'An if then else, waiting for your design'], notes: 'The dots in the starter show where question 1 from the design sheet goes.' },
    { use: 'steps' },
    { t: 'What will happen?', q: 'Pick a question on your partner’s sheet. Choose an answer. Which outcome does the algorithm give?', notes: 'Pupils predict from the design, not from the program.' }
  ],
  'tc5b-5-testing': [
    { t: 'Never tested', pic: true, q: 'Is the Sun a star? We type yes. What should Quill say?', notes: 'Run the starter and answer yes. Quill says Not quite. The question is fine; the program has a bug.' },
    { t: 'A test table', table: [['Answer typed', 'Should happen', 'Did happen'], ['yes', 'Correct!', '?'], ['no', 'Not quite.', '?']], notes: 'Test every question with a right answer and a wrong answer. Fill in the table for the starter.' },
    { t: 'Build a bit, test a bit', b: ['Build one question', 'Test both branches', 'Fix it', 'Then build the next one'], notes: 'Show Duplicate on the if then else to build question 2 quickly. Change the words and the right answer.' },
    { use: 'steps' },
    { t: 'Swap and play', b: ['Play your partner’s quiz twice', 'One thing that works well', 'One thing to make better'], notes: 'Other people type things you did not expect. Collect any nearly right answers that were marked wrong.' }
  ],
  'tc5b-6-improve': [
    { t: 'The second player', pic: true, q: 'Play the quiz. Get one wrong. Press Run again without pressing Stop. What is different?', notes: 'Quill is still small and the backdrop is still the dark one. The first player changed the quiz for the second.' },
    { t: 'Setup', code: 'when green flag clicked\nswitch backdrop to Quiz hall\nset size to 100 %\nset score to 0', lead: 'Setup puts everything back at the start.', notes: 'Setup code goes straight under the flag, before the welcome.' },
    { t: 'Nearly right', table: [['Answer typed', 'answer = yes', 'answer = yes or answer = Yes'], ['yes', 'true', 'true'], ['Yes', 'false', 'true'], ['no', 'false', 'false']], notes: 'The or block is true when one side or the other is true.' },
    { use: 'steps' },
    { t: 'Evaluate', b: ['My quiz works well because …', 'I improved it by …', 'Next I would …'], notes: 'Pupils check their quiz against the task from lesson 4 before they write.' },
    { t: 'Think', q: 'Where do programs you use make a choice from something you type or tap?', notes: 'Passwords, search boxes, games, quizzes. All of them check a condition and select an outcome.' }
  ]
};
