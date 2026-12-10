// Moving a robot — a picture-block unit of six lessons for Year 1. See lessons/units/README.md. lessons.js merges it in.
// It follows the Teach Computing Curriculum unit "Year 1, Programming A: Moving a robot" lesson by lesson: the same order,
// the same learning objectives and the same kind of activity in each lesson, with a ready-made starter for each.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
//
// The Teach Computing unit is taught with a floor robot that has buttons on its back. This version is taught on screen:
// DIGBY, a little teal rover seen from above, drives over floor mats (a garden, a picnic, a farm, a town) in the Key Stage 1
// picture-block editor. Pupils program him with four blocks: forwards, backwards, quarter turn right, quarter turn left.
// One block number is one square of the mat. A school that owns floor robots can use them alongside (each plan says where).
// 1 one command at a time · 2 following and giving directions · 3 forwards and backwards · 4 turns as well ·
// 5 plan a program · 6 project: two routes to the same place. Starters + answers: lessons/builds/tc1a/unit.mjs;
// test: tests/unit-tc1a.test.mjs.
const N = 'Moving a robot';
const TC = 'Programming A: Moving a robot';
const base = (m, tcTitle) => ({ unit: `${N} · Block 1 · Lesson ${m}`, ks: 'ks1', years: 'Year 1', minutes: 60, type: 'stage', tool: 'Picture blocks (Stage)',
  tc: { year: 1, unit: TC, lesson: m, title: tcTitle } });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];
const KIT = 'Optional: floor robots, if your school has them. The Teach Computing unit uses a floor robot; this lesson is taught on screen with Digby, and the real robots can be used alongside';
const CARDS = 'Command cards: forwards, backwards, turn left, turn right (a set per pair; draw an arrow on each)';

export const LESSONS = [
  {
    id: 'tc1a-1-meet', title: 'Meet Digby the rover', ...base(1, 'Buttons'),
    summary: 'Pupils meet Digby, a little rover on a garden mat. They try one command at a time: forwards, backwards, quarter turn right and quarter turn left. Each time they guess what Digby will do, press GO to see, and press STOP to send him back to the start.',
    objective: 'We are learning to explain what a command will do.',
    success: ['I can guess what a command will do before I run it.', 'I can match a command to what Digby does.', 'I can run a command by pressing GO.'],
    curriculum: ['alg', 'predict'],
    words: [['robot', 'a machine that follows commands'], ['command', 'one instruction, like forwards'], ['forwards', 'the way you are facing'], ['backwards', 'the other way, without turning round'], ['turn', 'stay on the spot and face a new way'], ['run', 'make the program start']],
    need: [...DEV, CARDS, KIT + ': let groups press each button on the real robot in the warm-up.'],
    plan: [
      { min: 8, title: 'Robots follow commands', html: '<p>Tell the class that a <b>robot</b> is a machine that does what it is told. It cannot guess. Each thing we tell it is a <b>command</b>.</p><p>Be the robot yourself. Hold up the four command cards one at a time: forwards, backwards, turn left, turn right. The class calls the command and you do exactly one step or one turn. <b>Ask:</b> did I move to a new place when I turned? (No. A turn stays on the spot.)</p><p>Be honest with the class: some schools do this with a toy robot that has buttons on its back. We are using a robot on the screen. His name is Digby. If you have floor robots, pass them round now and let pupils find the same four buttons.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter on the board. Point to Digby on his start square. His orange arrow and his two lamps show the <b>front</b>. Press <b>GO</b>. Nothing happens. <b>Ask:</b> why? (His program has only the flag. He has no command.)</p><p>Tap the blue <b>Move</b> tab. Show the four robot blocks: <b>forwards</b> (a dot with an arrow going up), <b>backwards</b> (a dot with an arrow going down), <b>quarter turn right</b> and <b>quarter turn left</b> (bent arrows). Tap forwards. <b>Ask:</b> where will Digby go? Press GO. Then press <b>STOP</b>: Digby goes back to the start.</p><p>Show how to take a block away: tap the red cross on it. If the flag goes by mistake, add it again from the yellow <b>Start</b> tab.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils work through the <b>Lesson</b> card in the corner of the screen. It can read itself aloud. They try one block at a time. Each time they guess first, press GO, then press STOP.</p><p>Walk round and ask: “What will Digby do?” <b>before</b> they press GO. Listen for “forwards”, “backwards” and “turn”.</p><p>What each block does: forwards = one square towards the yellow square. Backwards = one square towards the blue square. Quarter turn right = Digby faces the house. Quarter turn left = Digby faces the tree.</p>' },
      { min: 10, title: 'Match it', html: '<p>Bring the class together. Run one block on the board with the blocks hidden behind your hand or a piece of paper. Pupils hold up the command card that matches what Digby did. Do all four.</p><p>Then do it the other way round: hold up a card and pupils point to where Digby will go or what he will face.</p>' },
      { min: 7, title: 'Share and think', html: '<p><b>Ask:</b> what does GO do? (It runs the program.) What does STOP do? (It sends Digby back to the start.) What is the red cross for? (It takes a block away.)</p><p><b>Ask:</b> if Digby goes the wrong way, whose mistake is it? Agree that Digby only does what his program says. Next lesson: giving and following directions.</p>' }
    ],
    support: 'Work in pairs: one pupil guesses and points, the other presses GO. Keep the four command cards on the table and match each card to its block. If you have floor robots, let pupils press the same button on the real robot first, then find the block on screen.',
    stretch: 'Tap + on the forwards block. What does the number 2 do? Find the block and the number that take Digby to the top of the mat.',
    assess: ['Guesses what a command will do before running it', 'Matches each of the four blocks to what Digby does', 'Runs a command with GO and sends Digby back with STOP'],
    steps: [
      { t: 'Meet Digby', d: 'This is Digby the rover. Press GO. Does Digby move?' },
      { t: 'Forwards', d: 'Tap the blue Move tab. Tap the forwards block. It has a dot and an arrow going up.' },
      { t: 'Guess, then GO', d: 'Where will Digby go? Point to the square. Now press GO.' },
      { t: 'Back to the start', d: 'Press STOP. Digby goes back to his start square.' },
      { t: 'Backwards', d: 'Tap the red cross on your block. Add the backwards block. Guess. Press GO, then STOP.' },
      { t: 'Turn right', d: 'Swap your block for quarter turn right. Press GO. What is Digby looking at?' },
      { t: 'Turn left', d: 'Press STOP. Now try quarter turn left. What is Digby looking at now?' },
      { t: 'Yellow square', d: 'Which block puts Digby on the yellow square? Show a friend.' }
    ]
  },
  {
    id: 'tc1a-2-directions', title: 'Follow my directions', ...base(2, 'Directions'),
    summary: 'Pupils act out direction words and give directions to a partner, finding out how exact the words need to be. Then they read Digby’s program as a set of directions, act it out, guess where he will stop, and give him one more direction to reach the picnic rug.',
    objective: 'We are learning to follow directions and to give directions.',
    success: ['I can follow an instruction.', 'I can say direction words that can be acted out.', 'I can give directions to a partner and to Digby.'],
    curriculum: ['alg', 'predict'],
    words: [['directions', 'words that tell you which way to go'], ['instruction', 'something you are told to do'], ['forwards', 'the way you are facing'], ['backwards', 'the other way, without turning round'], ['left and right', 'the two ways you can turn'], ['exact', 'clear, with nothing left to guess']],
    need: [...DEV, 'A clear floor space (the hall or the carpet) and a few hoops or chairs to walk to', CARDS, KIT + ': a pupil can give the same directions to a real robot in the partner activity.'],
    plan: [
      { min: 8, title: 'Robot says', html: '<p>In a clear space, play “Robot says”. Call one direction word at a time and the class acts it out: <b>forwards</b> one step, <b>backwards</b> one step, <b>turn left</b>, <b>turn right</b>. Remind them that a turn stays on the spot.</p><p><b>Ask:</b> which words can we act out? Collect them on the board. Try a vague one: “Go over there.” <b>Ask:</b> why is that hard to follow?</p>' },
      { min: 12, title: 'Partner robots', html: '<p>Put hoops or chairs around the space. In pairs, one pupil is the robot and one gives directions to reach a hoop: “Forwards 3. Turn right. Forwards 2.” The robot does exactly what is said and nothing more. Then they swap.</p><p>Stop the class once. <b>Ask:</b> what happened when the directions were not exact? Agree that good directions say <b>which way</b> and <b>how many</b>.</p>' },
      { min: 8, title: 'Show me: Digby follows directions too', html: '<p>Open the starter on the board. Tell the class that the Teach Computing lesson uses a floor robot here. We use Digby on the screen, and he follows directions just like a partner robot.</p><p>Read Digby’s program aloud as directions: “Forwards 2. Quarter turn right.” Choose a pupil to act it out on the floor. <b>Ask:</b> where will Digby stop? Which way will he face? Press <b>GO</b> to check, then <b>STOP</b>.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the <b>Lesson</b> card. They act out Digby’s program, guess, and check. Then they tell their partner the next direction and give it to Digby as a block: <b>forwards</b>, with the number 3.</p><p>Common mistakes: adding a turn when Digby already faces the rug; leaving the number at 1. Answer: flag, forwards 2, quarter turn right, forwards 3.</p><p>Pairs who finish make up new directions for each other and build them for Digby.</p>' },
      { min: 10, title: 'Share and think', html: '<p>A pair reads their finished program aloud as directions while another pupil acts it out on the floor. <b>Ask:</b> did the pupil and Digby do the same thing? What made the directions easy to follow?</p><p>Next lesson: programs that use forwards and backwards.</p>' }
    ],
    support: 'Wear a sticker on the right hand in the floor games. On screen, turn the device or stand behind it so that you face the same way as Digby before choosing a turn.',
    stretch: 'Give Digby directions to drive on from the rug to the tree. Say them to your partner first, then add the blocks.',
    assess: ['Follows a spoken direction exactly', 'Uses direction words that can be acted out', 'Gives a direction that says which way and how many'],
    steps: [
      { t: 'Digby’s directions', d: 'Look at Digby’s program. It says: forwards 2, then quarter turn right.' },
      { t: 'Act it out', d: 'Stand up. Be Digby. Do what the program says.' },
      { t: 'Guess', d: 'Where will Digby stop? Put your finger on the square.' },
      { t: 'Check', d: 'Press GO. Were you right? Now press STOP.' },
      { t: 'One more direction', d: 'Digby wants the red square by the picnic rug. Tell your partner what he must do next.' },
      { t: 'Give it to Digby', d: 'Tap the blue Move tab. Tap the forwards block. Tap + until it says 3.' },
      { t: 'Test it', d: 'Press GO. Is Digby on the red square?' }
    ]
  },
  {
    id: 'tc1a-3-line', title: 'Forwards and backwards', ...base(3, 'Forwards and backwards'),
    summary: 'Digby drives along a straight garden path. Pupils compare forwards and backwards, learn that every run starts from the same square, and guess where a forwards and backwards program will end before they run it. They build a sequence that takes Digby to the apple tree and back to the shed.',
    objective: 'We are learning to join forwards and backwards commands to make a sequence.',
    success: ['I can say how forwards and backwards are different.', 'I can start my program from the same place each time.', 'I can guess what a forwards and backwards program will do.'],
    curriculum: ['alg', 'predict', 'create1'],
    words: [['sequence', 'commands in order, one after another'], ['forwards', 'the way Digby is facing'], ['backwards', 'the other way, without turning round'], ['program', 'the commands we give to a computer or robot'], ['start', 'where Digby is before the program runs'], ['predict', 'make a careful guess before you try']],
    need: [...DEV, 'A number line or a row of squares on the floor for the warm-up', KIT + ': run the same forwards and backwards programs on a real robot along a strip of paper squares.'],
    plan: [
      { min: 8, title: 'Warm up: along the line', html: '<p>Stand a pupil on a floor number line or a row of squares. Call “forwards 3”, then “backwards 2”. <b>Ask:</b> where did they stop? Did they turn round to go backwards? (No. They still face the same way.)</p><p>Do it again from a different starting square. <b>Ask:</b> why did they end in a new place? Agree: the same commands from a different start give a different end.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter on the board. Tell the class that the Teach Computing lesson uses a floor robot; we use Digby on the screen. Digby is on a straight path and faces up the screen. Press <b>GO</b>: forwards 2. Press <b>STOP</b>: Digby goes back to the start square. Press GO again. <b>Ask:</b> where did he start from? Where did he stop? (The same squares as before.)</p><p>Every run starts from the start square, so the same program always ends in the same place. That is why we can guess what will happen. A real floor robot is different: it sets off from wherever it is, so you have to carry it back to the start yourself.</p><p>Point out that forwards 1 is always exactly one square. A robot does the same thing every time.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the <b>Lesson</b> card. They change forwards to 4 to reach the green square by the apple tree. Then they add <b>backwards</b> after it, guess where backwards 2 will end, and change the number to reach the orange square by the shed.</p><p>Answer: flag, forwards 4, backwards 6. Common mistakes: counting the start square as 1; forgetting STOP before GO; putting backwards in front of forwards.</p><p>Ask pairs: “Read me your program. Where will Digby be after the first block?”</p>' },
      { min: 10, title: 'Guess my program', html: '<p>On the board, build three short programs one at a time, for example forwards 3, backwards 1. Pupils point to the square where Digby will stop, then you press GO. Use the words <b>sequence</b> and <b>predict</b>.</p>' },
      { min: 7, title: 'Share and think', html: '<p><b>Ask:</b> how are forwards and backwards the same? How are they different? Why does the same program always end in the same place? Next lesson: Digby learns to turn corners.</p>' }
    ],
    support: 'Count the squares with a finger on the screen, starting from the square after Digby. Build and test one block at a time. With a real robot, mark the start with a piece of tape and put the robot back on it before every run.',
    stretch: 'Make a longer sequence that visits the shed first and ends at the apple tree. How many squares is it from the shed to the tree?',
    assess: ['Explains that backwards moves the other way without turning round', 'Sends Digby back to the start with STOP before each run', 'Predicts where a forwards and backwards sequence will end'],
    steps: [
      { t: 'The path', d: 'Digby is on the garden path. Press GO. He goes forwards 2 squares.' },
      { t: 'Same start', d: 'Press STOP. Digby goes back to the start. Every run starts from there.' },
      { t: 'To the apple tree', d: 'The tree is by the green square. Count the squares. Tap + on your block. Test it.' },
      { t: 'Add backwards', d: 'Tap the blue Move tab. Tap the backwards block. It has a dot and an arrow going down.' },
      { t: 'Guess', d: 'Tap + to make backwards 2. Where will Digby stop? Point, then press GO.' },
      { t: 'To the shed', d: 'The shed is by the orange square. Change the backwards number so Digby stops there.' },
      { t: 'Say it', d: 'Read your program to a partner. Say each block in order.' }
    ]
  },
  {
    id: 'tc1a-4-turns', title: 'Turn and go', ...base(4, 'Four directions'),
    summary: 'Pupils add quarter turns to their forwards and backwards commands so Digby can turn corners on the farm mat. They try things out to reach the pond, compare a left turn with a right turn, and guess where a program of up to four commands will take Digby before they run it.',
    objective: 'We are learning to join forwards, backwards and turn commands to make a sequence.',
    success: ['I can say how a left turn and a right turn are different.', 'I can try out turn and move blocks to drive Digby.', 'I can guess what a program of up to four commands will do.'],
    curriculum: ['create1', 'predict', 'alg'],
    words: [['turn', 'stay on the spot and face a new way'], ['quarter turn', 'a turn from one side of a square to the next'], ['left and right', 'the two ways you can turn'], ['sequence', 'commands in order, one after another'], ['predict', 'make a careful guess before you try']],
    need: [...DEV, CARDS, KIT + ': set out a few objects on the floor and drive the real robot to them with the same four commands.'],
    plan: [
      { min: 8, title: 'Warm up: quarter turns', html: '<p>Everyone stands and faces the board. Call “quarter turn right”, “quarter turn left”, “forwards 1”. <b>Ask:</b> after a turn, are you in a new place? (No.) What changed? (The way you face.)</p><p>Now call “quarter turn right, forwards 2”. <b>Ask:</b> which way did forwards take you this time? Agree: forwards always means the way you are facing now.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter on the board. As before, the Teach Computing lesson uses a floor robot and we use Digby on the screen. Press <b>GO</b>: forwards 2. Press <b>STOP</b>.</p><p>Add <b>quarter turn right</b>. <b>Ask:</b> will Digby move to a new square? Press GO: he turns on the spot and faces the pond. Add <b>forwards</b> and press GO. He stops short. <b>Ask:</b> what shall we change? Do not fix it. Pupils will.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the <b>Lesson</b> card and try things out. This lesson is trial and error on purpose; planning comes next lesson. To the pond: flag, forwards 2, quarter turn right, forwards 3.</p><p>Then they read a new program (forwards 2, quarter turn left, forwards 2), tell their partner where Digby will stop, and build it to check. It ends on the orange square by the shed.</p><p>Common mistakes: left and right mixed up; expecting a turn to move Digby along; pressing GO without STOP.</p>' },
      { min: 12, title: 'Where will Digby stop?', html: '<p>On the board, show three programs of up to four commands, one at a time (use the slide). Pupils trace the route with a finger in the air and point to the place. Run each one to check. Ask a pupil to match each block to one part of the route.</p>' },
      { min: 8, title: 'Share and think', html: '<p><b>Ask:</b> how is a left turn different from a right turn? What stays the same? Did anyone reach the house? Read the program aloud. Next lesson: we plan a program before we build it.</p>' }
    ],
    support: 'Stand behind the device, or turn a toy or a paper arrow on the table the way Digby faces, before choosing left or right. Add one block, test, then add the next.',
    stretch: 'Drive Digby to the red square by the house. Then try to bring him home again using backwards.',
    assess: ['Explains that left and right turns face opposite ways and stay on the spot', 'Experiments with turn and move blocks to reach a place', 'Predicts where a program of up to four commands will end'],
    steps: [
      { t: 'The farm', d: 'Digby is on the farm mat. Press GO. He goes forwards 2. Press STOP.' },
      { t: 'Add a turn', d: 'Tap the blue Move tab. Tap quarter turn right. Press GO. Did Digby move to a new square?' },
      { t: 'To the pond', d: 'The pond is by the blue square. Add forwards. Change the number until Digby gets there.' },
      { t: 'Guess this one', d: 'A new program: forwards 2, quarter turn left, forwards 2. Where will Digby stop? Tell your partner.' },
      { t: 'Check', d: 'Swap the turn for quarter turn left. Make the last block 2. Press GO. Were you right?' },
      { t: 'Your choice', d: 'Choose a place. Try turn and move blocks until Digby gets there.' }
    ]
  },
  {
    id: 'tc1a-5-plan', title: 'Plan it, then drive it', ...base(5, 'Getting there'),
    summary: 'Pupils choose a place on the town mat for Digby to visit and say what their program should do. They plan the order of the commands with cards, build the program, test it, and find and fix any mistakes.',
    objective: 'We are learning to plan a simple program.',
    success: ['I can say what my program should do.', 'I can choose the order of the commands in my sequence.', 'I can find and fix a mistake in my program.'],
    curriculum: ['alg', 'create1', 'debug1'],
    words: [['plan', 'working out the steps before you start'], ['algorithm', 'a set of steps in the right order'], ['program', 'the commands we give to a computer or robot'], ['order', 'what comes first, next and last'], ['debug', 'find and fix a mistake']],
    need: [...DEV, CARDS, 'A planning strip for each pair: a row of empty boxes to put the cards in', KIT + ': pairs can test the same plan on a real robot and a floor mat with the same four commands.'],
    plan: [
      { min: 8, title: 'What should it do?', html: '<p>Open the starter on the board: the town mat with a shop, a tree, a house and a pond. Tell the class that programmers decide what a program should do <b>before</b> they build it.</p><p>Choose the tree. Say the job as a sentence: “Digby will drive to the green square by the tree.” Pupils say the sentence for the other places.</p>' },
      { min: 10, title: 'Show me: plan with cards', html: '<p>Trace the route to the tree with a finger. Lay command cards in order on the planning strip: forwards, forwards, turn right, forwards, forwards, forwards. Call this plan an <b>algorithm</b>: the steps in the right order.</p><p>Build it with a mistake on purpose: put <b>quarter turn left</b> instead of right. Press <b>GO</b>. <b>Ask:</b> did Digby do something wrong? Agree: no, he did what the program said. The mistake is in the program. Find the wrong block together and fix it. That is <b>debugging</b>.</p><p>Remind the class that the Teach Computing lesson uses a floor robot; a plan made with cards works for Digby and for a real robot.</p>' },
      { min: 27, title: 'Your turn', html: '<p>Pairs follow the <b>Lesson</b> card: choose a place, say the job, plan with cards, build, test and debug. Check each plan before the pair builds it. Ask: “Read me your algorithm.”</p><p>Routes: shop = forwards 5. Tree = forwards 2, quarter turn right, forwards 3. Pond = quarter turn right, forwards 5. House = forwards 6, quarter turn right, forwards 5.</p><p>Praise pupils who find their own bug. Ask: “Which block was wrong? How did you know?”</p>' },
      { min: 10, title: 'Share', html: '<p>Two pairs show their plan and their program side by side on the board. The class checks that the blocks are in the same order as the cards. Run it. <b>Ask:</b> did anyone have to debug? What did you change?</p>' },
      { min: 5, title: 'Think', html: '<p><b>Ask:</b> why does planning first help? Next lesson is our project: finding more than one route to the same place.</p>' }
    ],
    support: 'Suggest the shop (one block) or the pond (two blocks). Give the cards already in order for the tree and let pupils match each card to a block.',
    stretch: 'Plan one program that visits two places, one after the other. Or plan the way back home from the house.',
    assess: ['Says what the program should do before building it', 'Puts the commands in an order that matches the plan', 'Finds and fixes a mistake by comparing the program with the plan'],
    steps: [
      { t: 'Choose', d: 'Look at the town mat. Choose a place for Digby: the shop, the tree, the house or the pond.' },
      { t: 'Say it', d: 'Tell your partner: Digby will drive to the …' },
      { t: 'Plan', d: 'Put your command cards in order. Count the squares.' },
      { t: 'Build', d: 'Tap the blue Move tab. Add your blocks in the same order as your cards.' },
      { t: 'Test', d: 'Press GO. Does Digby stop on the coloured square?' },
      { t: 'Debug', d: 'Not right? Press STOP. Find the block that is wrong. Fix it and test again.' },
      { t: 'Another place', d: 'Choose a new place. Plan it, then build it.' }
    ]
  },
  {
    id: 'tc1a-6-routes', title: 'Project: two ways to the picnic', ...base(6, 'Routes'),
    summary: 'The design project. Digby wants to get to the picnic rug, but there is a pond in the middle of the mat. Pupils find more than one route, plan two programs, and build one on each page so that two different programs take Digby to the same place.',
    objective: 'We are learning to find more than one way to solve a problem.',
    success: ['I can find more than one route to the same place.', 'I can plan two programs.', 'I can use two different programs to get Digby to the same place.'],
    curriculum: ['alg', 'create1', 'debug1'],
    words: [['route', 'the way you go to get somewhere'], ['plan', 'working out the steps before you start'], ['algorithm', 'a set of steps in the right order'], ['program', 'the commands we give to a computer or robot'], ['debug', 'find and fix a mistake']],
    need: [...DEV, 'A printed picture of the pond mat for each pair (print the lesson picture) and two coloured pencils', CARDS, KIT + ': pairs can drive both routes on a real floor mat round a paper pond.'],
    plan: [
      { min: 8, title: 'More than one way', html: '<p><b>Ask:</b> how do you get from our classroom to the hall? Is there another way? Agree that there is often more than one way to get to the same place, and no single way is the right one.</p><p>Open the starter on the board. Digby must get to the red square by the picnic rug. He must not drive into the pond. Share the <b>success criteria</b> (on the slide).</p>' },
      { min: 10, title: 'Plan two routes', html: '<p>On their printed mat, pairs draw one route in one colour and a different route in another colour. Under each route they lay out or draw the command cards in order. Check that each pair has two plans that go different ways and stay out of the pond.</p><p>Tell the class that the Teach Computing lesson does this on a floor mat with a floor robot. Our mat is on the screen, and it has two pages: one for each program.</p>' },
      { min: 5, title: 'Show me: two pages', html: '<p>Show the two page buttons at the right of the screen: <b>1</b> and <b>2</b>. Each page has the same mat and its own Digby at the start. Build one block on page 1, tap <b>2</b>, and show that page 2 is still empty. Program 1 goes on page 1. Program 2 goes on page 2.</p>' },
      { min: 25, title: 'Make and test', html: '<p>Pupils build route 1 on page 1 and route 2 on page 2 from their plans, pressing STOP then GO to test. They debug by comparing the blocks with their cards.</p><p>An example that meets every criterion: page 1 — flag, forwards 4, quarter turn right, forwards 4. Page 2 — flag, quarter turn right, forwards 4, quarter turn left, forwards 4.</p><p>Ask pairs: “How do you know these are different routes? Which uses more blocks?”</p>' },
      { min: 12, title: 'Share and think', html: '<p>Pairs show both pages to another pair, who check the success criteria. On the board, run two different pairs’ programs. <b>Ask:</b> did both get Digby to the picnic? Is one of them wrong? (No. Both solve the problem.)</p><p>End of the unit: you can say what each command does, give exact directions, make sequences, plan a program, debug it, and find more than one solution.</p>' }
    ],
    support: 'Give a printed mat with one route already drawn; pupils find the other. Build and test route 1 fully before touching page 2.',
    stretch: 'Find a third route. Which of your routes uses the fewest blocks? Add a speech bubble from the Looks tab when Digby arrives.',
    assess: ['Identifies at least two different routes to the same place', 'Plans both programs before building them', 'Builds two different programs that both reach the picnic rug'],
    steps: [
      { t: 'The picnic', d: 'Digby wants the red square by the picnic rug. He must not drive into the pond!' },
      { t: 'Find two ways', d: 'Draw two different routes on your plan. Use two colours.' },
      { t: 'Program 1', d: 'This is page 1. Build your first route. Press GO to test it. Then press STOP.' },
      { t: 'Page 2', d: 'Tap the 2 at the right of the screen. Here is Digby at the start again.' },
      { t: 'Program 2', d: 'Build your second route here. It must go a different way.' },
      { t: 'Test and fix', d: 'Press GO. Does Digby reach the picnic and stay dry? Fix any mistakes.' },
      { t: 'Show', d: 'Show a partner both pages. Which route uses fewer blocks?' }
    ]
  }
];

export const SLIDES = {
  'tc1a-1-meet': [
    { t: 'Meet Digby', pic: true, b: ['Digby is a rover: a little robot on wheels', 'His orange arrow shows his front', 'He only moves when we give him a command'], notes: 'Open the starter and press GO: nothing happens, because the program has no command yet. Say that some schools use a toy robot with buttons; ours is on the screen.' },
    { t: 'Four commands', table: [['Command', 'What Digby does'], ['forwards', 'moves one square the way he is facing'], ['backwards', 'moves one square the other way'], ['quarter turn right', 'stays on his square and turns right'], ['quarter turn left', 'stays on his square and turns left']], notes: 'Act each one out yourself with the command cards before pupils try the blocks.' },
    { t: 'Guess first', lead: 'Guess. Press GO. Press STOP.', q: 'What will Digby do?', notes: 'Model the routine: point to where Digby will go, press GO to run the command, press STOP to send him back to the start.' },
    { use: 'steps' },
    { t: 'Match it', q: 'Which command did Digby follow?', b: ['He is on the yellow square', 'He is on the blue square', 'He is looking at the house', 'He is looking at the tree'], notes: 'Answers: forwards, backwards, quarter turn right, quarter turn left. Pupils hold up the matching command card.' },
    { t: 'Think', q: 'If Digby goes the wrong way, whose mistake is it?', notes: 'Digby only does what the program says. If something is wrong, we change the program. Next lesson: directions.' }
  ],
  'tc1a-2-directions': [
    { t: 'Robot says', b: ['Forwards', 'Backwards', 'Turn left', 'Turn right'], q: 'Can you act out each word?', notes: 'Play the game in a clear space. One step or one turn for each word. A turn stays on the spot.' },
    { t: 'Good directions', lead: 'Good directions say which way and how many.', q: 'What is wrong with “go over there”?', notes: 'Link to the partner robot game: the robot does exactly what is said and nothing more.' },
    { t: 'Digby follows directions too', pic: true, b: ['Read his program aloud', 'Act it out', 'Guess where he will stop'], notes: 'Forwards 2, quarter turn right. He stops two squares up, facing the picnic rug. Press GO to check, then STOP.' },
    { use: 'steps' },
    { t: 'Think', q: 'Did Digby and your partner do the same thing?', notes: 'Yes, when the directions are exact. A program is a set of directions for a robot. Next lesson: forwards and backwards.' }
  ],
  'tc1a-3-line': [
    { t: 'Along the line', q: 'Forwards 3, backwards 2. Where do you stop?', notes: 'Use a floor number line. Going backwards does not mean turning round.' },
    { t: 'The garden path', pic: true, b: ['The apple tree is in front of Digby', 'The shed is behind him', 'One block number is one square'], notes: 'Press GO: forwards 2. Press STOP, then GO again, to show that he starts from the same square and stops on the same square.' },
    { t: 'The same start', lead: 'Every run starts from the same place.', notes: 'STOP sends Digby back to the start square, and GO always sets off from it. So we can guess what the program will do.' },
    { use: 'steps' },
    { t: 'Guess my program', table: [['Program', 'Where will Digby stop?'], ['forwards 3, backwards 1', '?'], ['forwards 1, backwards 2', '?'], ['forwards 2, backwards 2', '?']], notes: 'Answers: 2 squares in front of the start; 1 square behind the start; back on the start square. Build each on the board and run it.' },
    { t: 'Think', q: 'How are forwards and backwards different?', notes: 'They go opposite ways. Digby faces the same way for both. Next lesson: turning corners.' }
  ],
  'tc1a-4-turns': [
    { t: 'Quarter turns', lead: 'A turn changes the way you face. It does not move you to a new square.', notes: 'Stand up and try it: quarter turn right, quarter turn left, then forwards 1.' },
    { t: 'The farm mat', pic: true, b: ['The pond is by the blue square', 'The shed is by the orange square', 'The house is by the red square'], notes: 'Press GO: forwards 2. Digby needs to turn a corner to reach any of the places.' },
    { t: 'Left or right?', q: 'Digby faces up the screen. Which turn makes him face the pond?', notes: 'Right. Then forwards goes towards the pond, because forwards means the way he is facing now.' },
    { use: 'steps' },
    { t: 'Where will Digby stop?', table: [['Program', 'Place'], ['forwards 2, quarter turn right, forwards 3', '?'], ['forwards 2, quarter turn left, forwards 2', '?'], ['forwards 5, quarter turn right, forwards 3', '?']], notes: 'Answers: the pond, the shed, the house. Pupils trace each route in the air before you run it.' },
    { t: 'Think', q: 'How is a left turn different from a right turn?', notes: 'They face opposite ways. Both stay on the spot. Next lesson: planning.' }
  ],
  'tc1a-5-plan': [
    { t: 'Getting there', pic: true, q: 'Where shall Digby go?', b: ['The shop', 'The tree', 'The house', 'The pond'], notes: 'Pupils say the job as a sentence: Digby will drive to the …' },
    { t: 'Plan with cards', lead: 'forwards, forwards, turn right, forwards, forwards, forwards', q: 'Where does this plan take Digby?', notes: 'To the tree. The plan is an algorithm: steps in the right order. On screen it becomes forwards 2, quarter turn right, forwards 3.' },
    { t: 'Debug', lead: 'Digby does what the program says. If it goes wrong, fix the program.', b: ['Press STOP', 'Find the block that is wrong', 'Fix it and test again'], notes: 'Show the wrong-turn program and fix it together.' },
    { use: 'steps' },
    { t: 'Think', q: 'Why does planning first help?', notes: 'We know what the program should do, so we can tell when it is wrong. Next lesson: more than one route.' }
  ],
  'tc1a-6-routes': [
    { t: 'Two ways to the picnic', pic: true, b: ['Digby wants to get to the picnic rug', 'There is a pond in the middle', 'Can you find more than one route?'], notes: 'There is often more than one way to solve a problem, and no single right way.' },
    { t: 'Success criteria', b: ['The program on page 1 takes Digby to the picnic rug', 'The program on page 2 takes Digby to the picnic rug', 'The two programs go different ways', 'Digby stays dry: neither route goes through the pond'], notes: 'Pupils tick these off with a partner at the end.' },
    { t: 'Plan two routes', b: ['Draw route 1 in one colour', 'Draw route 2 in another colour', 'Put the command cards in order for each'], notes: 'Plans first. Check each pair has two plans before they build.' },
    { t: 'Two pages', lead: 'Page 1 for program 1. Page 2 for program 2.', notes: 'The page buttons are at the right of the screen. Each page has its own Digby at the start.' },
    { use: 'steps' },
    { t: 'Share', q: 'Both programs get Digby to the picnic. Is one of them wrong?', notes: 'No. Both solve the problem. One may use fewer blocks. Celebrate the end of the unit.' }
  ]
};
