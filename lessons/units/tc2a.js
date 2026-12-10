// Robot algorithms — a unit of six lessons for Year 2, in the Key Stage 1 picture-block editor. See lessons/units/README.md.
// It follows the Teach Computing Curriculum unit "Programming A: Robot algorithms" (Year 2) lesson by lesson: same order,
// same learning objectives, six lessons. The original unit uses a physical floor robot on a paper mat. This version is
// taught on screen: every lesson has a ready-made starter with a robot of our own on a mat of our own.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
//
// OUR OWN SETTING: Zippy, a small delivery robot seen from above, takes parcels round three mats: Parcel Lane, Four Ways and
// Parcel Town (a depot, a bakery, a school, a farm, a post office and a pond). Zippy is programmed with four Move blocks:
// move forwards, move backwards, quarter turn right and quarter turn left. One road square on a mat is one step.
// Starters + answers: lessons/builds/tc2a/unit.mjs; test: tests/unit-tc2a.test.mjs.
const N = 'Robot algorithms';
const TC = 'Programming A: Robot algorithms';
const base = (m, title) => ({ unit: `${N} · Block 1 · Lesson ${m}`, ks: 'ks1', years: 'Year 2', minutes: 60, type: 'stage', tool: 'Picture blocks (Stage)',
  tc: { year: 2, unit: TC, lesson: m, title } });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];
const KIT = 'The Teach Computing unit this follows uses a floor robot on a paper mat. This version is taught on screen. If your school has floor robots, use them alongside (see Support)';

export const LESSONS = [
  {
    id: 'tc2a-1-lane', title: 'Parcel Lane', ...base(1, 'Giving instructions'),
    summary: 'Pupils follow and give spoken instructions, and find out that they must be clear and in order. Then they meet Zippy the delivery robot on screen and build a sequence of five instructions that takes a parcel along Parcel Lane to the bakery.',
    objective: 'We are learning to describe a series of instructions as a sequence.',
    success: ['I can follow instructions given by someone else.', 'I can choose instructions that can be acted out as a sequence.', 'I can give clear instructions.'],
    curriculum: ['alg', 'create1'],
    words: [['instruction', 'one thing you are told to do'], ['sequence', 'instructions in order, one after another'], ['algorithm', 'a clear set of instructions, in order, for doing a job'], ['quarter turn', 'a turn that leaves you facing the next side of the room']],
    need: [...DEV, 'A clear space to walk in, and four word cards for each pair: forwards, backwards, quarter turn left, quarter turn right', KIT],
    plan: [
      { min: 10, title: 'Robot teacher', html: '<p>Tell the class you are a robot. You only do exactly what you are told. Ask them to get you to the door. Take vague instructions literally: for “go over there” look puzzled, for “turn” spin right round. <b>Ask:</b> what went wrong? Agree what a robot needs: small, clear instructions such as “forwards 3 steps” and “quarter turn left”.</p>' },
      { min: 10, title: 'A sequence', html: '<p>Give each pair the four word cards. One pupil lays out three or four cards in a line. The partner is the robot and acts them out, one card at a time, from left to right. Swap over.</p><p>Introduce the word <b>sequence</b>: instructions in order, one after another. <b>Ask:</b> did your robot end up where you wanted? Was any card not clear enough? (How far forwards?)</p>' },
      { min: 8, title: 'Meet Zippy', html: '<p>Open the starter on the board. This is Zippy, a delivery robot seen from above. The orange bumper and the white arrow show the front. Zippy has a parcel for the bakery. Press <b>GO</b>: Zippy moves forwards 5 squares and stops. Press <b>STOP</b> and Zippy goes back to the yellow start square.</p><p>Read the instructions on the slide together. Show the blue <b>Move</b> blocks: move forwards, move backwards, quarter turn right, quarter turn left. A computer follows the blocks in order, just like the robot game.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card, which can read itself aloud. They add four more blocks, one at a time and in order: quarter turn left, forwards 4, quarter turn right, forwards 3. Zippy should stop on the pink square by the bakery.</p><p>As you walk round, ask pupils to read their blocks aloud as a sequence. If Zippy ends in the wrong place, ask: “Which instruction did Zippy follow that you did not mean?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>A pupil reads their program aloud while another walks it at the front. <b>Ask:</b> what is a sequence? What happens if an instruction is missing? Tell the class that a clear set of instructions in order is called an <b>algorithm</b>. Thumbs up, sideways or down for each “I can”.</p>' }
    ],
    support: 'Print the five instructions as a strip so pupils can tick each one off as they add its block. If you have floor robots, pairs can enter the same sequence on a real robot on the floor and compare it with Zippy on screen.',
    stretch: 'Take Zippy to the pond instead, then to the school at the top of the lane. Say your sequence aloud to a partner before you build it.',
    assess: ['Follows a spoken sequence of instructions, one at a time', 'Builds the five instructions as blocks in the right order', 'Describes their program as a sequence, reading the blocks in order'],
    steps: [
      { t: 'Meet Zippy', d: 'Zippy is a delivery robot. Press GO. Where does Zippy stop? Then press STOP.' },
      { t: 'Turn left', d: 'Tap the blue Move blocks. Add quarter turn left to the end of the program.' },
      { t: 'Forwards 4', d: 'Add a move forwards block. Tap + until it says 4.' },
      { t: 'Turn right', d: 'Add quarter turn right.' },
      { t: 'Forwards 3', d: 'Add one more move forwards block. Make it 3.' },
      { t: 'Press GO', d: 'Does Zippy stop on the pink square by the bakery? If not, press STOP and check the order.' },
      { t: 'Challenge', d: 'Change your sequence. Can you take Zippy to the pond?' }
    ]
  },
  {
    id: 'tc2a-2-order', title: 'Same blocks, new order', ...base(2, 'Same but different'),
    summary: 'Zippy has three blocks that reach the bakery. Pupils put the same three blocks in a different order, predict where Zippy will stop and test it. They find that four different orders reach four different places.',
    objective: 'We are learning to explain what happens when we change the order of instructions.',
    success: ['I can use the same instructions to make different algorithms.', 'I can turn an algorithm into a program for a robot.', 'I can show how two sequences made of the same instructions end differently.'],
    curriculum: ['alg', 'predict'],
    words: [['order', 'which instruction comes first, next and last'], ['sequence', 'instructions in order, one after another'], ['algorithm', 'a clear set of instructions, in order, for doing a job'], ['program', 'an algorithm that a computer can follow'], ['outcome', 'what happens at the end']],
    need: [...DEV, 'Three cards for each pair: forwards 6, forwards 3, quarter turn left', 'A recording sheet: four rows, each with space for three blocks and the place Zippy reached', KIT],
    plan: [
      { min: 8, title: 'Getting dressed', html: '<p>Read out: “Put on your shoes. Put on your socks. Put on your trousers.” <b>Ask:</b> what is wrong? The instructions are all fine. The <b>order</b> is wrong. Let pupils fix it. Today we find out what order does to a robot.</p>' },
      { min: 10, title: 'Three cards', html: '<p>Lay the three cards on the floor: forwards 6, quarter turn left, forwards 3. A pupil walks them from a starting spot (use small steps). Mark where they end. Now swap the two forwards cards and walk it again from the same spot. <b>Ask:</b> same cards, so why a different place?</p><p>An algorithm is the instructions <b>and</b> their order.</p>' },
      { min: 8, title: 'Four Ways', html: '<p>Open the starter on the board. Read Zippy’s three blocks aloud, then press <b>GO</b>: Zippy stops by the bakery. Press <b>STOP</b>. Show how to drag a block along the program to a new position. Do not add or delete any blocks.</p><p>Before pressing GO again, ask pupils to trace the route with a finger and point to the square where Zippy will stop.</p>' },
      { min: 24, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They reorder the same three blocks to reach the school, then the farm, then the pond. For each order they write or draw the three blocks on the recording sheet, predict, then press GO.</p><p>The four orders: forwards 6, turn, forwards 3 (bakery) · forwards 3, turn, forwards 6 (school) · turn, forwards 6, forwards 3 (farm) · forwards 6, forwards 3, turn (pond).</p>' },
      { min: 10, title: 'Plenary', html: '<p>Show two programs side by side on the board. <b>Ask:</b> what is the same? What is different? Why does Zippy end somewhere else? Finish the sentence together: “When we change the order, the outcome …”. Thumbs for each “I can”.</p>' }
    ],
    support: 'Do the school together on the board. Give pupils the three cards to move about on the table first, then copy the order into the program. If you have floor robots, pairs can enter two of the orders on a real robot from the same starting spot and mark where each one ends.',
    stretch: 'Change the quarter turn left to a quarter turn right. Where could Zippy go now? Add one more forwards block and find all the places Zippy can reach.',
    assess: ['Reorders the same three blocks to make a different program', 'Predicts where Zippy will stop before pressing GO', 'Explains that the same instructions in a different order give a different outcome'],
    steps: [
      { t: 'Press GO', d: 'Zippy has three blocks. Press GO. Which place does Zippy reach? Then press STOP.' },
      { t: 'Swap the order', d: 'Drag the forwards 3 block to the front, before forwards 6. Do not add new blocks.' },
      { t: 'Predict', d: 'Where will Zippy stop now? Point to the square.' },
      { t: 'Test it', d: 'Press GO. Were you right? Zippy should be at the school. Press STOP.' },
      { t: 'Find the farm', d: 'Use the same three blocks. Put them in a new order to reach the farm.' },
      { t: 'Find the pond', d: 'One more order takes Zippy to the pond. Can you find it?' },
      { t: 'Tell a partner', d: 'The blocks stayed the same. What changed? What happened?' }
    ]
  },
  {
    id: 'tc2a-3-predict', title: 'Where will Zippy stop?', ...base(3, 'Making predictions'),
    summary: 'Pupils read a finished program one block at a time, mark the square where they think Zippy will stop with a guess pin, then run it and compare. A second program should carry on to the school, but its last number is wrong. Pupils reason out the right number before they test it.',
    objective: 'We are learning to use logical reasoning to predict the outcome of a program.',
    success: ['I can follow a sequence one step at a time.', 'I can predict the outcome of a sequence.', 'I can compare my prediction with what the program does.'],
    curriculum: ['predict', 'debug1'],
    words: [['predict', 'say what you think will happen, and why'], ['reason', 'think it through step by step'], ['outcome', 'what happens at the end'], ['compare', 'look at two things to see if they match']],
    need: [...DEV, 'A printed picture of the Parcel Town mat and a counter for each pair (the starter picture from the slides)', KIT],
    plan: [
      { min: 8, title: 'Guess or prediction?', html: '<p>Hold a closed box. <b>Ask:</b> what is inside? Any answer is a guess, because there are no clues. Now show three cards in a line: forwards 2, quarter turn right, forwards 1. <b>Ask:</b> where will a robot end up? This time we can work it out. A <b>prediction</b> is not a guess. We reason it out one step at a time.</p>' },
      { min: 12, title: 'Trace it together', html: '<p>Open the starter on the board. Do <b>not</b> press GO. Read Zippy’s first program (the one that starts with the green flag) one block at a time. A pupil moves a finger along the mat on the board for each block, counting squares aloud.</p><p>Drag the orange <b>Guess</b> pin to the square the class predicts. Press <b>GO</b> and compare. (It stops on the red square by the farm.) <b>Ask:</b> how did we know?</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They trace program 1 on the paper mat with a counter, place the Guess pin, run and compare. Then they read program 2, which starts when you tap Zippy and carries on from the farm. It should end at the school but stops two squares short. Pupils work out the right last number (3) before they change it.</p><p>Insist on a finger or counter on the mat for every block. Ask: “Which way is Zippy facing now?” after each turn.</p>' },
      { min: 8, title: 'Swap programs', html: '<p>Pairs change the numbers in program 1, then swap devices. The other pair predicts with the Guess pin before pressing GO. One point for every correct prediction.</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> what is the difference between a guess and a prediction? What did you do when your prediction did not match? (Went back and traced it again.) Thumbs for each “I can”.</p>' }
    ],
    support: 'Turn the paper mat so that it faces the same way as Zippy after each turn. Trace only as far as the first turn, predict that square, and test with a shorter program. If you have floor robots, pupils can predict with a counter on the real mat before pressing the robot’s go button.',
    stretch: 'Write a program on paper that ends at the pond. Give it to a partner to predict. Then build it and check.',
    assess: ['Traces a program one block at a time, keeping track of which way Zippy faces', 'Gives a reason for a prediction', 'Compares the prediction with the outcome and explains any difference'],
    steps: [
      { t: 'Do not press GO yet', d: 'Read Zippy’s first program. It starts with the green flag.' },
      { t: 'Trace it', d: 'Move your finger along the road for each block. Count the squares.' },
      { t: 'Make a prediction', d: 'Drag the orange Guess pin to the square where you think Zippy will stop.' },
      { t: 'Press GO', d: 'Were you right? Leave Zippy there. Do not press STOP.' },
      { t: 'Read program 2', d: 'It starts when you tap Zippy. It should end at the blue square by the school. Trace it.' },
      { t: 'Fix the number', d: 'The last forwards number is wrong. Work out the right number and change it.' },
      { t: 'Test it', d: 'Tap Zippy. Does Zippy reach the school?' }
    ]
  },
  {
    id: 'tc2a-4-mat', title: 'Make a town mat', ...base(4, 'Mats and routes'),
    summary: 'A programming project needs artwork as well as code. Pupils design their own town mat by placing the bakery, school, farm, post office and pond beside the roads, then test that the mat is usable by finding two different routes from the depot to one of the places.',
    objective: 'We are learning to explain that programming projects can have code and artwork.',
    success: ['I can explain the choices I made for my mat design.', 'I can find different routes around my mat.', 'I can test my mat to make sure it is usable.'],
    curriculum: ['create1', 'alg'],
    words: [['design', 'planning what you will make'], ['artwork', 'the pictures in a project'], ['mat', 'the map a robot drives on'], ['route', 'the way from one place to another'], ['test', 'try it out to see if it works']],
    need: [...DEV, 'Paper and pencils for sketching a mat', KIT],
    plan: [
      { min: 8, title: 'Code and artwork', html: '<p>Show last lesson’s Parcel Town. <b>Ask:</b> what did someone have to make before Zippy could deliver anything? Collect ideas: the program, and also the pictures of the roads, the places and Zippy. A project has <b>code</b> and <b>artwork</b>. Today you are the artist.</p>' },
      { min: 10, title: 'What makes a good mat?', html: '<p>Open the starter on the board. The roads are ready but the town is empty. The places wait on the sand. Drag the pond right on top of a road. <b>Ask:</b> is that a good place for it? Why not? Agree the rules: places go on the grass, beside a road, not on top of each other, and not covering the depot.</p><p>Pupils sketch their mat on paper first and tell a partner one choice they made. (“The school is far from the pond so nobody falls in.”)</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They drag the five places onto the grass, then choose one place and build a program that drives Zippy from the depot to the road square beside it. Then they find a second, different route to the same place.</p><p>If a pupil drags Zippy by mistake, drag it back to the yellow start square. Remind pupils to press <b>Save</b> so they can use their mat next lesson.</p>' },
      { min: 12, title: 'Test a friend’s mat', html: '<p>Pairs swap devices. Each pair writes a program to drive Zippy to a place on the other pair’s mat. <b>Ask:</b> could Zippy get there? Is anything in the way? The designers then move anything that needs to change.</p>' },
      { min: 8, title: 'Plenary', html: '<p>Two pupils show their mats and explain one choice each. <b>Ask:</b> why do we test a mat before we use it? What two things does a project need? Thumbs for each “I can”.</p>' }
    ],
    support: 'Place two places only, then program a route to the nearer one. Count the road squares together before choosing each number. If you have floor robots, pupils can draw their mat on large squared paper instead (squares the size of one robot step), then test it with a real robot.',
    stretch: 'Tap the paintbrush on a character and choose Paint new to draw a place of your own, such as a park or a shop. Add it to your mat and plan a route to it.',
    assess: ['Places the artwork so that every place can be reached by road', 'Explains a design choice', 'Finds two different routes to the same place and tests them'],
    steps: [
      { t: 'Look at the mat', d: 'The roads are ready. The places are waiting on the sand at the bottom.' },
      { t: 'Build your town', d: 'Drag each place onto the grass, next to a road. Do not cover a road.' },
      { t: 'Tell a partner', d: 'Why did you put each place there?' },
      { t: 'Choose a place', d: 'Zippy will drive there from the depot. Trace a route with your finger.' },
      { t: 'Program the route', d: 'Tap Zippy. Add blue Move blocks after the green flag. Press GO to test.' },
      { t: 'Another route', d: 'Press STOP. Can you find a different route to the same place?' },
      { t: 'Save your mat', d: 'Press Save. You will use your town again.' }
    ]
  },
  {
    id: 'tc2a-5-design', title: 'Plan the post round', ...base(5, 'Algorithm design'),
    summary: 'Pupils design before they code. They say what the task is (start at the depot, finish at the post office), design an algorithm on paper with arrow cards, then turn their algorithm into a program and test it. There is more than one right answer.',
    objective: 'We are learning to design an algorithm.',
    success: ['I can explain what my algorithm should achieve.', 'I can create an algorithm to meet my goal.', 'I can use my algorithm to create a program.'],
    curriculum: ['alg', 'create1', 'debug1'],
    words: [['task', 'the job that needs doing'], ['design', 'planning before you make'], ['algorithm', 'a clear set of instructions, in order, for doing a job'], ['program', 'an algorithm that a computer can follow'], ['start and finish', 'where the route begins and where it ends']],
    need: [...DEV, 'A design sheet for each pair: a picture of the Parcel Town mat, a box for “Start” and “Finish”, and a row of empty boxes for the algorithm', 'Pencils', KIT],
    plan: [
      { min: 8, title: 'Task, design, code', html: '<p>Tell the class the job: Zippy must take a sack of letters from the depot to the post office. <b>Ask:</b> should we start dragging blocks straight away? What should we do first? Introduce three steps: the <b>task</b> (what is needed), the <b>design</b> (our algorithm) and the <b>code</b> (the program).</p>' },
      { min: 10, title: 'What is the task?', html: '<p>Open the starter on the board. Find the start (the yellow square by the depot) and the finish (the purple square by the post office). Pupils write or draw both on the design sheet. <b>Ask:</b> how will we know the algorithm works? (Zippy stops on the purple square and stays on the road.)</p>' },
      { min: 12, title: 'Design the algorithm', html: '<p>Pairs draw a route on the paper mat, then write the algorithm in the boxes: an arrow and a number for each move, a curved arrow for each quarter turn. They walk a counter along the route to check it. No devices yet.</p><p>Two routes that work: forwards 2, turn left, forwards 4, turn right, forwards 6 · forwards 8, turn left, forwards 4.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card and build the program from their design, one box at a time. They press GO to test. If the program does not do the task, they go back to the design, fix it there, then fix the blocks.</p><p>Pupils who saved a town mat last lesson can open it and design a route on their own mat instead.</p>' },
      { min: 8, title: 'Plenary', html: '<p>Show two different programs that both reach the post office. <b>Ask:</b> can two different algorithms do the same task? Which is shorter? Why did we design first? Thumbs for each “I can”.</p>' }
    ],
    support: 'Give a design sheet with the route already drawn on the mat, so pupils only write the algorithm. If you have floor robots, pairs can also test their paper algorithm on a real robot and a mat with the same layout.',
    stretch: 'Design a second algorithm for the same task that uses a different route. Then design one that goes to the post office and comes home again.',
    assess: ['Says where the route starts and finishes before designing', 'Writes an algorithm on paper that reaches the post office', 'Builds the program from the design and tests it'],
    steps: [
      { t: 'The task', d: 'Zippy must take letters from the depot to the post office. Find the purple square.' },
      { t: 'Design first', d: 'Draw your route on paper. Write your algorithm in the boxes.' },
      { t: 'Check it', d: 'Move a counter along the paper mat. Does your algorithm reach the post office?' },
      { t: 'Build it', d: 'Tap the blue Move blocks. Add a block for each box of your algorithm.' },
      { t: 'Press GO', d: 'Does Zippy stop on the purple square? Does Zippy stay on the road?' },
      { t: 'Fix it', d: 'If not, press STOP. Change your design, then change your blocks.' },
      { t: 'Say it', d: 'Tap the purple Looks blocks. Add a speech bubble at the end: Post for you!' }
    ]
  },
  {
    id: 'tc2a-6-round', title: 'Project: the delivery round', ...base(6, 'Debugging'),
    summary: 'The design project for the unit. Zippy has three deliveries: letters to the post office, hay to the farm and books to the school. Pupils break the job into three parts. Part 1 is written but has two bugs to find and fix. They design, build and test parts 2 and 3 one at a time, then run the whole round.',
    objective: 'We are learning to create and debug a program that we have written.',
    success: ['I can plan algorithms for different parts of a task.', 'I can test and debug each part of my program.', 'I can put together the different parts of my program.'],
    curriculum: ['debug1', 'alg', 'create1'],
    words: [['bug', 'a mistake in a program'], ['debug', 'find and fix the mistakes'], ['part', 'one small piece of a big job'], ['test', 'run it to check'], ['algorithm', 'a clear set of instructions, in order, for doing a job']],
    need: [...DEV, 'A design sheet for each pair: the Parcel Town mat and three rows of boxes, labelled Part 1, Part 2 and Part 3', KIT],
    plan: [
      { min: 8, title: 'A big job', html: '<p>Show the starter. Zippy has three deliveries today: letters to the post office, hay to the farm and books to the school. <b>Ask:</b> is that one job or three? Break it into parts: depot to post office, post office to farm, farm to school. Small parts are easier to plan and to test. Share the success criteria (next slide).</p>' },
      { min: 10, title: 'It did what we told it', html: '<p>Part 1 is already written. Press <b>GO</b>: Zippy stops too soon, turns the wrong way and drives onto the grass. <b>Ask:</b> did Zippy get it wrong? No. Zippy did exactly what the program said. The mistake is in the program. A mistake is a <b>bug</b>, and finding and fixing it is <b>debugging</b>.</p><p>Trace part 1 together, one block at a time, until the class spots the first bug. Leave the second for them.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They fix the two bugs in part 1 (forwards 3 should be 4, and the second turn should be a quarter turn right). Then they design part 2 on paper, add its blocks to the end of the program and test. Then part 3. A speech bubble at each stop shows the delivery was made.</p><p>An example that meets every criterion: forwards 2, turn left, forwards 4, turn right, forwards 6, say “Post!” · turn right, forwards 8, turn right, forwards 3, say “Hay!” · forwards 3, turn right, forwards 4, turn right, forwards 9, say “Books!”.</p>' },
      { min: 8, title: 'Show and check', html: '<p>Pairs run their whole round for another pair, who tick off the success criteria. <b>Ask the audience:</b> did Zippy stay on the road? Did it reach all three stops?</p>' },
      { min: 7, title: 'Plenary', html: '<p><b>Ask:</b> what bug did you find today? How did you find it? Why did we build one part at a time? This is the end of the unit: you can now write algorithms, predict what a program will do, design before you code, and debug. Thumbs for each “I can”.</p>' }
    ],
    support: 'Fix the first bug together. Give the route for part 2 already drawn on the mat. Pupils who finish two parts have met the objective. If you have floor robots, pairs can run each part on a real robot too: clear its memory, enter one part, test, then enter the next.',
    stretch: 'Add a part 4 that brings Zippy home to the depot. Can you make the whole round with fewer blocks by choosing different routes?',
    assess: ['Finds and fixes the bugs in part 1 by tracing the program', 'Plans an algorithm for each part before building it', 'Tests each part before adding the next, and joins the parts into one program'],
    steps: [
      { t: 'Press GO', d: 'Part 1 should take Zippy to the purple square by the post office. What goes wrong? Press STOP.' },
      { t: 'Find the bugs', d: 'Trace the program with your finger. There are two bugs: a number and a turn.' },
      { t: 'Fix part 1', d: 'Change the number. Swap the wrong turn for the right one. Press GO to test.' },
      { t: 'Plan part 2', d: 'Next stop: the red square by the farm. Write your algorithm on paper first.' },
      { t: 'Build part 2', d: 'Add your blocks to the end of the program. Add a speech bubble. Press GO to test.' },
      { t: 'Part 3', d: 'Last stop: the blue square by the school. Plan it, build it and test it.' },
      { t: 'Run the round', d: 'Press GO. Does Zippy make all three deliveries and stay on the road?' },
      { t: 'Show a partner', d: 'Tell them about a bug you found and how you fixed it.' }
    ]
  }
];

export const SLIDES = {
  'tc2a-1-lane': [
    { t: 'Robot teacher', lead: 'Your teacher is a robot. Robots do exactly what they are told.', q: 'Can you get the robot to the door?', notes: 'Take vague instructions literally. Agree that a robot needs small, clear instructions.' },
    { t: 'A sequence', lead: 'A sequence is instructions in order, one after another.', b: ['forwards', 'backwards', 'quarter turn left', 'quarter turn right'], notes: 'Pairs lay out the word cards and act them out, one card at a time.' },
    { t: 'Meet Zippy', pic: true, b: ['Zippy is a delivery robot', 'The orange bumper is the front', 'Zippy has a parcel for the bakery'], notes: 'Open the starter. Press GO: Zippy moves forwards 5 and stops. Press STOP to send Zippy back to the start.' },
    { t: 'Zippy’s instructions', table: [['Step', 'Instruction'], ['1', 'forwards 5'], ['2', 'quarter turn left'], ['3', 'forwards 4'], ['4', 'quarter turn right'], ['5', 'forwards 3']], notes: 'Read them aloud together. The first one is already in the program.' },
    { use: 'steps' },
    { t: 'Think', q: 'What is a sequence? What happens if one instruction is missing?', notes: 'A clear set of instructions in order is called an algorithm. Next lesson: the same blocks in a different order.' }
  ],
  'tc2a-2-order': [
    { t: 'Getting dressed', b: ['Put on your shoes', 'Put on your socks', 'Put on your trousers'], q: 'What is wrong?', notes: 'The instructions are fine. The order is wrong.' },
    { t: 'Three cards', b: ['forwards 6', 'quarter turn left', 'forwards 3'], q: 'If we swap two cards, will we end in the same place?', notes: 'Walk both orders from the same starting spot and mark where each one ends.' },
    { t: 'Four Ways', pic: true, lead: 'Zippy has three blocks. Use the same three blocks every time.', notes: 'Press GO: Zippy reaches the bakery. Show how to drag a block to a new position in the program.' },
    { t: 'Predict first', b: ['Trace the route with your finger', 'Point to the square where Zippy will stop', 'Then press GO'], notes: 'Pupils record each order and its outcome on the sheet.' },
    { use: 'steps' },
    { t: 'Think', table: [['Order', 'Zippy reaches'], ['forwards 6, turn, forwards 3', 'the bakery'], ['forwards 3, turn, forwards 6', 'the school'], ['turn, forwards 6, forwards 3', 'the farm'], ['forwards 6, forwards 3, turn', 'the pond']], q: 'Same blocks. Why a different place?', notes: 'An algorithm is the instructions and their order. Next lesson: predicting.' }
  ],
  'tc2a-3-predict': [
    { t: 'Guess or prediction?', lead: 'A prediction is not a guess. We work it out, one step at a time.', notes: 'A closed box: any answer is a guess. Three instruction cards: we can reason it out.' },
    { t: 'Program 1', pic: true, table: [['Block', 'What Zippy does'], ['1', 'forwards 2'], ['2', 'quarter turn right'], ['3', 'forwards 4'], ['4', 'quarter turn left'], ['5', 'forwards 3']], q: 'Where will Zippy stop?', notes: 'Do not press GO. Trace it on the board with a finger. Answer: the red square by the farm.' },
    { t: 'How to predict', b: ['Read one block', 'Move your finger', 'Which way is Zippy facing now?', 'Read the next block'], notes: 'After a turn, Zippy is in the same square but faces a new way.' },
    { use: 'steps' },
    { t: 'Program 2', q: 'It should end at the school. What should the last number be?', notes: 'It carries on from the farm: forwards 3, quarter turn left, forwards 4, quarter turn right, forwards 1. The last number should be 3.' },
    { t: 'Think', q: 'What did you do when your prediction did not match?', notes: 'Go back and trace again. Next lesson: designing a mat.' }
  ],
  'tc2a-4-mat': [
    { t: 'Code and artwork', lead: 'A project needs code and artwork.', b: ['Code: the program', 'Artwork: the roads, the places and Zippy'], notes: 'Show last lesson’s town. Someone had to draw all of it.' },
    { t: 'An empty town', pic: true, q: 'Where would you put the bakery? Why?', notes: 'The roads are ready. The five places wait on the sand at the bottom.' },
    { t: 'A good mat', b: ['Places go on the grass', 'Every place is beside a road', 'Nothing covers a road or the depot', 'No place sits on top of another'], notes: 'Drag the pond onto a road to show why it matters. Pupils sketch on paper first.' },
    { use: 'steps' },
    { t: 'Test a friend’s mat', q: 'Can Zippy get to every place? Is there more than one route?', notes: 'Pairs swap devices and program a route on each other’s mat.' },
    { t: 'Think', q: 'Why do we test a mat before we use it?', notes: 'A mat that cannot be used is a bug in the artwork. Next lesson: designing an algorithm.' }
  ],
  'tc2a-5-design': [
    { t: 'Task, design, code', table: [['Step', 'What it means'], ['Task', 'what is needed'], ['Design', 'our algorithm, on paper'], ['Code', 'the program']], notes: 'Designers think before they build.' },
    { t: 'The task', pic: true, lead: 'Take the letters from the depot to the post office.', b: ['Start: the yellow square', 'Finish: the purple square'], notes: 'Pupils write the start and finish on the design sheet.' },
    { t: 'Design the algorithm', b: ['Draw your route on the paper mat', 'Write an arrow and a number for each move', 'Write a curved arrow for each quarter turn', 'Check it with a counter'], notes: 'No devices yet. There is more than one right answer.' },
    { use: 'steps' },
    { t: 'Think', q: 'Can two different algorithms do the same task?', notes: 'Yes. Compare two routes. Next lesson: the delivery round.' }
  ],
  'tc2a-6-round': [
    { t: 'The delivery round', pic: true, b: ['Letters to the post office', 'Hay to the farm', 'Books to the school'], notes: 'A big job. Break it into three parts.' },
    { t: 'Success criteria', b: ['Zippy stays on the road all the way', 'Part 1: Zippy gets to the post office', 'Part 2: Zippy gets to the farm', 'Part 3: Zippy gets to the school', 'Zippy says something at a stop'], notes: 'Pupils tick these off as they build.' },
    { t: 'It did what we told it', lead: 'A robot only does what the program says. If it goes wrong, the bug is in the program.', notes: 'Press GO on the starter. Zippy stops too soon and turns the wrong way. Trace part 1 to find the bugs.' },
    { t: 'One part at a time', b: ['Plan the part on paper', 'Build it', 'Test it', 'Fix it', 'Then start the next part'], notes: 'Testing each part makes bugs easy to find.' },
    { use: 'steps' },
    { t: 'Think', q: 'What bug did you find? How did you find it?', notes: 'End of the unit: algorithms, order, prediction, design and debugging.' }
  ]
};
