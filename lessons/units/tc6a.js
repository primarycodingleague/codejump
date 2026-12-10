// Variables in games — a Stage Lab unit of six lessons for Year 6. See lessons/units/README.md. lessons.js merges it in.
// It follows the Teach Computing Curriculum unit "Year 6 – Programming A: Variables in games" lesson by lesson: the same
// order, the same learning objectives, and for every lesson a ready-made starter that does the job of that unit's pupil
// files, made in CodeJump with our own setting and artwork.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government
// Licence v3.0. Rewritten for CodeJump; not endorsed by them.
// OUR SETTING: sports day at school, and the games stall at the edge of the field. Hattie the bunny runs the stall, Fitz the
// robot keeps the scoreboard and Skip the dog runs the relay.
// 1 Points at the stall (what a variable is) · 2 The scoreboard (name, value, one value at a time) · 3 The relay game
// (where to change a variable, events that set it, using its value) · 4 Be a games designer (explore an example, design
// your own) · 5 Project: build your game · 6 Project: improve and share.
// Starters + answers: lessons/builds/tc6a/unit.mjs; test: tests/unit-tc6a.test.mjs.
const N = 'Variables in games';
const u = m => `${N} · Block 1 · Lesson ${m}`;
const Y6 = { ks: 'ks2', years: 'Year 6', minutes: 60, type: 'stage', tool: 'Stage Lab blocks' };
const tc = (lesson, title) => ({ year: 6, unit: 'Programming A: Variables in games', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];

export const LESSONS = [
  {
    id: 'tc6a-1-points', unit: u(1), title: 'Points at the games stall', ...Y6, tc: tc(1, 'Introducing variables'),
    summary: 'Pupils meet variables. At Hattie’s sports day stall, clicking a beanbag, a hoop or a cone changes one variable, points, by a different amount. Pupils read the code, give the hoop its own rule, then make a second variable that holds letters instead of a number.',
    objective: 'We are learning to explain that a variable is something that can change.',
    success: ['I can give examples of information that changes.', 'I can explain that a program decides how a variable changes.', 'I can show that a variable can hold a number or letters.'],
    curriculum: ['ssr', 'reason'],
    words: [['variable', 'a named value that a program remembers and can change'], ['value', 'what the variable holds right now'], ['set', 'give a variable a value'], ['change', 'add to a variable, or take away from it'], ['text', 'letters and words, not a number']],
    need: [...DEV, 'A whiteboard or large sheet to use as a class scoreboard in the warm-up'],
    plan: [
      { min: 8, title: 'What changes at sports day?', html: '<p>Draw a simple scoreboard on the board: Reds 0, Blues 0, Race 1. Act out two races and update it each time by rubbing out the old number. <b>Ask:</b> which things on the board changed? Which stayed the same (the team names)? What else changes during a sports day (the time, the temperature, who is in the lead)?</p><p>Introduce <b>variable</b>: a named value that can change. The name stays the same. The value changes.</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter and press <b>Run</b>. Click the Beanbag and the Cone and watch the <b>points</b> box at the top of the stage. <b>Ask:</b> what does each target do to points? Click the Beanbag sprite and read its script: <b>change points by 1</b>. Read the Cone’s: <b>change points by -2</b>. The program decides exactly how the variable changes.</p><p>Click the Hoop on the stage. Nothing happens. It has no code yet.</p>' },
      { min: 22, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They read the two scripts, give the Hoop its own “when this sprite clicked” script that changes points by 5, and predict the total before they test.</p><p>Then they make a second variable called <b>player</b> and set it to their team name with the text block from Operators. Common slips: choosing the wrong name in the block’s drop-down; putting the set block under a click instead of the green flag.</p>' },
      { min: 12, title: 'Numbers and letters', html: '<p>Show one pupil’s project. <b>Ask:</b> what is the value of points now? What is the value of player? Which one is a number and which is text? Could we use “change player by 1”? (No. You can only add to a number.)</p><p>Pairs list three variables a football match would need and say if each holds a number or text.</p>' },
      { min: 8, title: 'Plenary', html: '<p><b>Ask:</b> what is a variable? What is the difference between its name and its value? Thumbs up, sideways or down for each “I can”. Next lesson: a scoreboard for two teams.</p>' }
    ],
    support: 'Give the Hoop its click event together on the board. Pupils choose the number and test it. Leave the player variable for pairs who are ready.',
    stretch: 'Make a variable called clicks that goes up by 1 whenever any target is clicked. Add a rule of your own: a target that takes away 10 points.',
    assess: ['Names things that vary and things that stay the same', 'Reads a script and says how it changes the variable', 'Makes a variable that holds text and one that holds a number'],
    steps: [
      { t: 'Play at the stall', d: 'Press Run. Click the Beanbag and the Cone on the stage. Watch the points box at the top.' },
      { t: 'Read the code', d: 'Click the Beanbag sprite, then the Cone sprite. Find the block that changes points. How much is each target worth?' },
      { t: 'Code the Hoop', d: 'Click the Hoop sprite. From Events drag “when this sprite clicked”. From Variables add “change points by 1” and make the number 5.' },
      { t: 'Predict, then test', d: 'You will click each target once. What will points be? Press Run and try it.' },
      { t: 'A variable for letters', d: 'Click Hattie. In Variables press Make a Variable and call it player.' },
      { t: 'Set it and show it', d: 'Under Hattie’s green flag add “set player to”. From Operators drag the text block into the gap and type your team name. Add “show variable player”.' },
      { t: 'Change the rules', d: 'Change what each target is worth. What does a minus number do to points?' }
    ]
  },
  {
    id: 'tc6a-2-scoreboard', unit: u(2), title: 'The sports day scoreboard', ...Y6, tc: tc(2, 'Variables in programming'),
    summary: 'Fitz the robot looks after a scoreboard for the Reds and the Blues, but it remembers nothing. Pupils make two variables with clear names, set them when the program starts and change them when a rosette is clicked. They see that a variable holds one value at a time and that a new value replaces the old one.',
    objective: 'We are learning to explain why a program uses a variable.',
    success: ['I can explain that a variable is a place in memory for one value.', 'I can say what a variable’s name is and what its value is.', 'I can write code that changes the value of a variable.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['variable', 'a named place in the computer’s memory that holds one value'], ['name', 'the label we give a variable so we know what it is for'], ['value', 'what the variable holds right now'], ['initialise', 'set a variable’s starting value'], ['replace', 'put a new value in, so the old one is gone']],
    need: [...DEV, 'Two small boxes or envelopes labelled reds and blues, and slips of paper', 'One unlabelled box'],
    plan: [
      { min: 10, title: 'One slip in the box', html: '<p>Hold up the two labelled boxes. Put a slip saying 0 in each. A pupil is the “program”: when the Reds win a race they take out the slip, read it, throw it away and put in a new slip with one more. <b>Ask:</b> how many slips are in the box now? (Always one.) Where did the old value go?</p><p>Hold up the unlabelled box with a slip saying 7. <b>Ask:</b> seven what? Why does a variable need a good name?</p>' },
      { min: 10, title: 'Show me', html: '<p>Open the starter. Press <b>Run</b> and click the rosettes: a pop, but nothing is remembered. Click Fitz. In Variables press <b>Make a Variable</b> and type <b>reds</b>. Add <b>set reds to 0</b> and <b>show variable reds</b> under the green flag. Run it: the value appears on the stage.</p><p>Explain <b>initialise</b>: the program gives the variable its starting value every time it starts.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: make <b>reds</b> and <b>blues</b>, set both to 0 and show them under Fitz’s green flag, then add <b>change reds by 1</b> to the Red rosette and <b>change blues by 1</b> to the Blue rosette. The Whistle starts a new sports day by setting both back to 0.</p><p>Common bugs: both rosettes changing the same variable; the set blocks placed in a click script, so the score never goes above 1; a variable that is never shown.</p>' },
      { min: 10, title: 'Name and value', html: '<p>Pairs test each other’s scoreboards: click red three times and blue twice, then say the name and value of each variable. <b>Ask:</b> what happens to the old value when the score changes? What happens when you press Run again, and why?</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> why does this program need variables? Would the names a and b work? Would they be good names? Next lesson: adding variables to a game.</p>' }
    ],
    support: 'Make reds together on the board and give pupils a printed copy of Fitz’s finished green flag script. They add the change blocks.',
    stretch: 'A relay win is worth 3 points: add “when R key pressed, change reds by 3” and the same for the Blues with B. Make a variable called races that counts every race.',
    assess: ['Makes variables with names that say what they are for', 'Initialises the variables when the program starts', 'Explains that a new value replaces the old one'],
    steps: [
      { t: 'Nothing is remembered', d: 'Press Run and click the two rosettes. You hear a pop, but what is the score?' },
      { t: 'Make two variables', d: 'Click Fitz. In Variables press Make a Variable and call it reds. Make another called blues.' },
      { t: 'Start at zero', d: 'Under Fitz’s green flag add “set reds to 0” and “set blues to 0”. Then add “show variable reds” and “show variable blues”.' },
      { t: 'Reds win a race', d: 'Click the Red rosette sprite. Under “when this sprite clicked” add “change reds by 1”.' },
      { t: 'Blues win a race', d: 'Click the Blue rosette sprite. Add “change blues by 1” to its click script.' },
      { t: 'Test it', d: 'Press Run. Click red 3 times and blue twice. Do the boxes say 3 and 2? Press Run again. What happened to the old values?' },
      { t: 'A new sports day', d: 'Click the Whistle sprite. Add “when this sprite clicked”, then “set reds to 0” and “set blues to 0”.' },
      { t: 'Challenge', d: 'A relay win is worth 3. Add “when R key pressed” with “change reds by 3”.' }
    ]
  },
  {
    id: 'tc6a-3-relay', unit: u(3), title: 'Improve the relay game', ...Y6, tc: tc(3, 'Improving a game'),
    summary: 'Skip the dog runs round the field collecting batons, but the game keeps no score and never ends. Pupils predict what one “change” block does in three different places, choose the right one, then add a countdown that is set by an event and used by the program to stop the game.',
    objective: 'We are learning to choose how to improve a game by using variables.',
    success: ['I can decide where in a program to change a variable.', 'I can use an event to set a variable.', 'I can use the value of a variable to control what a program does.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['variable', 'a named value that a program remembers and can change'], ['event', 'something that starts a script, like the green flag or a key'], ['condition', 'a question the program checks that is true or false'], ['predict', 'say what you think will happen before you run it'], ['countdown', 'a variable that goes down by 1 every second']],
    need: [...DEV, 'The three “where does the block go?” options written on the board'],
    plan: [
      { min: 8, title: 'A game with no score', html: '<p>Open the starter and play it on the board: the arrow keys move Skip and the baton jumps somewhere new when he reaches it. <b>Ask:</b> is it a good game yet? What is missing? Collect ideas: a score, a time limit, a way to win. <b>Ask:</b> which of these need a variable?</p>' },
      { min: 12, title: 'Where does the block go?', html: '<p>Click the Baton and make a variable called <b>batons</b>. Hold up one block: <b>change batons by 1</b>. Point to three places it could go: A under the green flag, B inside forever but outside the if, C inside “if touching Skip”. Pairs write a prediction for each place.</p><p>Test A and B on the board (A changes once; B races up many times a second). Leave C for pupils to find out.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They set batons to 0 under the green flag, show it, and put the change block where it counts each baton once. Then on Skip they start a second green flag script: set <b>time</b> to 20, and <b>repeat until time = 0</b> with a 1 second wait and <b>change time by -1</b> inside, then say Time’s up! and <b>stop all</b>.</p><p>Common bugs: the set block inside the loop, so the value never moves; change time by 1 instead of -1; the compare block with a number on both sides instead of the time variable.</p>' },
      { min: 10, title: 'Explain your choices', html: '<p>Pairs join another pair and explain: where did you put each variable block and why? Which event sets each variable? Where does the program use the value of time? <b>Ask:</b> what would change if time started at 60?</p>' },
      { min: 5, title: 'Plenary', html: '<p>Three questions on the board: where is batons changed? Which event sets time? Where is the value of time used? Next lesson: you become the games designer.</p>' }
    ],
    support: 'Do the batons score together as a class after the prediction task. Give pupils the countdown script as a picture to copy and test.',
    stretch: 'When batons reaches 10, make the Baton say New record! Add “when space key pressed, set time to 20” so the player can start again. Paint a puddle sprite that takes a baton away.',
    assess: ['Predicts what a change block does in different places and tests the prediction', 'Sets a variable from an event', 'Uses a variable’s value in a condition to end the game'],
    steps: [
      { t: 'Play the game', d: 'Press Run. Move Skip with the arrow keys and collect the baton. Is there a score? Does the game ever end?' },
      { t: 'Make a score', d: 'Click the Baton sprite. Make a Variable called batons. At the top of its green flag script add “set batons to 0” and “show variable batons”.' },
      { t: 'Predict', d: 'Take one “change batons by 1” block. Try it under the flag, then inside forever, then inside the if. Predict each time before you press Run.' },
      { t: 'Choose the best place', d: 'Put “change batons by 1” inside “if touching Skip then”. Now each baton counts once.' },
      { t: 'Start a countdown', d: 'Click Skip. Make a Variable called time. Start a new script: “when green flag clicked”, “set time to 20”, “show variable time”.' },
      { t: 'Use the value', d: 'Add “repeat until” (Control). From Operators put the = block in it: time = 0. Inside the loop: “wait 1 seconds” and “change time by -1”.' },
      { t: 'End the game', d: 'After the loop add “say Time’s up!” and “stop all”. Press Run. Does the game stop when time reaches 0?' },
      { t: 'Explain', d: 'Tell a partner where you put each variable block and why it belongs there.' }
    ]
  },
  {
    id: 'tc6a-4-designer', unit: u(4), title: 'Be a games designer', ...Y6, tc: tc(4, 'Becoming a games designer'),
    summary: 'Pupils work as games designers. They explore an example catching game with a score and a countdown, check it against its design notes, and correct the two rules that do not match. Then they design their own game on paper: the artwork, the variables and an algorithm for every sprite.',
    objective: 'We are learning to design a game that builds on an example.',
    success: ['I can choose the artwork for my game.', 'I can write algorithms for my game.', 'I can explain my design choices.'],
    curriculum: ['design', 'reason', 'ssr'],
    words: [['design', 'a plan for what something will look like and how it will work'], ['algorithm', 'a set of steps or rules, written in order'], ['artwork', 'the pictures a game uses: its sprites and backdrop'], ['hazard', 'something in a game the player should avoid'], ['bonus', 'something in a game that gives extra points']],
    need: [...DEV, 'A game design sheet per pupil: theme, sprites to draw, variables (name and starting value) and a box for each sprite’s algorithm', 'The design notes for the example game on the board (see the slides)'],
    plan: [
      { min: 8, title: 'What does a designer do?', html: '<p>Explain that a games designer decides how a game looks and what its rules are before anybody writes code. Show the design notes for today’s example: catch a beanbag for 1 point, a medal for 5, a wet sponge loses 2, and the game lasts 30 seconds. <b>Ask:</b> which of these are numbers the game must remember? What would you call each variable?</p>' },
      { min: 12, title: 'Explore the example', html: '<p>Open the starter and play it on the board. Click each sprite and find its variable blocks together: <b>score</b> is set by the Bucket and changed by the falling sprites; <b>time</b> is set and counted down by Hattie, who stops the game at 0.</p><p><b>Ask:</b> does the game do what the design says? Let pupils play to find out. (The medal gives nothing and the sponge adds 2.)</p>' },
      { min: 10, title: 'Make it match the design', html: '<p>Pupils follow the first steps of the Lesson card: they add <b>change score by 5</b> to the Medal and change the Sponge’s 2 to -2, then test every rule against the design notes. <b>Ask:</b> how did the notes help you find the mistakes?</p>' },
      { min: 22, title: 'Design your own', html: '<p>Hand out the design sheets. Pupils choose a theme for their own catching game, sketch the artwork (the catcher, what falls, a hazard, a bonus, the backdrop), name their variables with starting values, and write an algorithm for each sprite in sentences such as “When the flag is clicked, go to the top. Fall. If I touch the catcher, change score by 1 and go back to the top.”</p><p>Ask: “Why that name? Why that many points?”</p>' },
      { min: 8, title: 'Explain your design', html: '<p>Pairs present their sheets to each other and explain two choices. Partners ask one question. Collect the sheets: pupils build from them next lesson.</p>' }
    ],
    support: 'Give a design sheet with the example game’s algorithms already written. Pupils change the theme, the artwork and the numbers.',
    stretch: 'Design a second variable, such as lives or level, and write the rule that uses its value: “If lives = 0 then the game stops.”',
    assess: ['Finds where an example program sets, changes and uses its variables', 'Plans artwork and names variables for a game of their own', 'Writes an algorithm for each sprite and explains the choices'],
    steps: [
      { t: 'Play the example', d: 'Press Run. Move the Bucket with the left and right arrow keys. Catch things and watch score and time.' },
      { t: 'Find the variables', d: 'Click each sprite in turn. Which script sets score? Which sprites change it? Who counts time down?' },
      { t: 'Check the design', d: 'The design says: beanbag 1 point, medal 5 points, sponge loses 2 points. Play again. Which two rules are wrong?' },
      { t: 'Fix the Medal', d: 'Click the Medal sprite. Inside “if touching Bucket then” add “change score by 1” and make the number 5.' },
      { t: 'Fix the Sponge', d: 'Click the Sponge sprite. Find “change score by 2” and make it -2. Press Run and test every rule.' },
      { t: 'Design your artwork', d: 'On your design sheet choose a theme. Draw your catcher, the thing that falls, a hazard and a bonus.' },
      { t: 'Write your algorithms', d: 'Name your variables and give each a starting value. Write the rules for each sprite in order.' },
      { t: 'Explain', d: 'Show a partner your design. Explain two of your choices.' }
    ]
  },
  {
    id: 'tc6a-5-build', unit: u(5), title: 'Project: build your game', ...Y6, tc: tc(5, 'Design to code'),
    summary: 'Pupils turn last lesson’s design into a working game. The starter is the catching game as a template with no variables: things fall and the bucket moves. Pupils make their artwork, create a variable with a name that says what it is for, set it, change it by the amounts in their design and test each rule.',
    objective: 'We are learning to use a design to make a game.',
    success: ['I can make the artwork for my game.', 'I can choose a name that says what a variable is for.', 'I can test the code that I have written.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['template', 'a project with the basics ready, for you to build on'], ['implement', 'turn a design into working code'], ['variable name', 'the label that says what a variable is for'], ['test', 'run the program to check it does what the design says'], ['debug', 'find and fix mistakes']],
    need: [...DEV, 'Pupils’ design sheets from last lesson', 'The success criteria on the board'],
    plan: [
      { min: 7, title: 'From design to code', html: '<p>Hold up a design sheet. <b>Ask:</b> what is the difference between a design and a program? Explain that today pupils <b>implement</b> their designs. Show the template on the board: things fall and the bucket moves, but there are no variables. Share the success criteria.</p>' },
      { min: 8, title: 'What’s in a name?', html: '<p>Write three variable names on the board: <b>x</b>, <b>thing</b> and <b>score</b>. <b>Ask:</b> which would you want to find in somebody else’s program? Why? Pupils check the names on their own design sheets and improve any that are not clear.</p>' },
      { min: 30, title: 'Build and test', html: '<p>Pupils follow the Lesson card. They change the artwork with the <b>Costume</b> button to match their design, make their variable, set and show it under the Bucket’s green flag, and add a change block inside each falling sprite’s “if touching Bucket then”, using the amounts they planned.</p><p>Insist on testing one rule at a time. Ask: “What should happen when you catch that? Show me.”</p>' },
      { min: 10, title: 'Test against the design', html: '<p>Pairs swap seats with the design sheet next to the screen. The tester plays and ticks each rule that works. Builders fix one thing.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> did your code match your design the first time? What did testing find? Pupils save their games. Next lesson: improve and share.</p>' }
    ],
    support: 'Pupils keep the artwork as it is and build the example design: score, beanbag 1, medal 5, sponge -2.',
    stretch: 'Add the second variable from your design, such as a countdown or lives, and a rule that uses its value.',
    assess: ['Creates artwork that matches the design', 'Names a variable for its role, initialises it and changes it in the right place', 'Tests each rule against the design and fixes what does not match'],
    steps: [
      { t: 'Open the template', d: 'Press Run. The Bucket moves with the arrow keys and things fall, but nothing is counted. Put your design sheet next to you.' },
      { t: 'Make your artwork', d: 'Click a sprite and press Costume. Change the picture to match your design. Do the same for the others.' },
      { t: 'Name your variable', d: 'In Variables press Make a Variable. Use the name from your design. It should say what the value is for, like score.' },
      { t: 'Set it and show it', d: 'Click the Bucket. Under “when green flag clicked” add “set score to 0” and “show variable score”.' },
      { t: 'Change it', d: 'Click a falling sprite. Inside “if touching Bucket then” add “change score by” with the amount from your design. Do this for each one.' },
      { t: 'Test each rule', d: 'Press Run. Catch one thing at a time. Does the score change by the right amount? Fix one thing at a time.' },
      { t: 'Check the list', d: 'A clear name, set at the flag, changed when you catch, shown on the stage, different amounts. Have you got them all?' }
    ]
  },
  {
    id: 'tc6a-6-share', unit: u(6), title: 'Project: improve and share', ...Y6, tc: tc(6, 'Improving and sharing'),
    summary: 'The final lesson. Pupils play their game, decide what would make it better and make small changes. They add a second variable by themselves, such as a countdown or lives, and use its value to end the game. Then they swap games and tell each other what they liked and what could be better.',
    objective: 'We are learning to evaluate and improve a game.',
    success: ['I can find ways to make my game better.', 'I can add a variable to extend my game.', 'I can share my game and give helpful feedback.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['evaluate', 'judge how well something works and how to make it better'], ['improve', 'make a small change that makes the game better'], ['extend', 'add something new to a program'], ['condition', 'a question the program checks that is true or false'], ['feedback', 'what somebody tells you about your work to help you']],
    need: [...DEV, 'Pupils’ saved games from last lesson (or the starter, which has a score already)', 'A feedback slip per pupil: two things I liked, one thing to improve'],
    plan: [
      { min: 8, title: 'What makes a game good?', html: '<p>Play the starter on the board for 20 seconds. <b>Ask:</b> what would make this better? Sort ideas into “needs a new variable” (a time limit, lives, a level, a best score) and “small changes” (speeds, points, artwork, sounds). Share the success criteria.</p>' },
      { min: 7, title: 'Plan one improvement', html: '<p>Pupils open their own game, or the starter, and play it. They write down two things to improve and choose one new variable: its name, its starting value, what changes it and what happens when it reaches a certain value.</p>' },
      { min: 25, title: 'Improve it', html: '<p>Pupils follow the Lesson card. A countdown: set time to 30 under a green flag, then repeat until time = 0 with wait 1 seconds and change time by -1, then say Time’s up! and stop all. Lives: set lives to 3, change lives by -1 when the hazard is caught, and if lives &lt; 1 then say Game over! and stop all.</p><p>This time pupils choose and place the blocks themselves. Ask: “Which event sets it? Where does the program use its value?”</p>' },
      { min: 15, title: 'Share and evaluate', html: '<p>Pupils save their games and swap seats. Each plays a partner’s game and fills in a feedback slip: two things I liked and one thing that could be better. Back at their own game, pupils read the slip and make one change if there is time.</p>' },
      { min: 5, title: 'Plenary', html: '<p><b>Ask:</b> what is a variable? Name three variables you have used in this unit and what changed each one. Thumbs up, sideways or down for each “I can” of the unit.</p>' }
    ],
    support: 'Pupils add the countdown from lesson 3 by following a picture of the finished script, then change the starting time.',
    stretch: 'Add a best variable that is not set to 0 at the flag. When the game ends, if score > best then set best to score. Make the game harder as the score rises.',
    assess: ['Identifies improvements and carries out at least one', 'Adds a second variable independently, set by an event', 'Uses the variable’s value in a condition', 'Gives and uses specific feedback'],
    steps: [
      { t: 'Open your game', d: 'Open the game you saved last lesson. If you have not got one, use this starter. It has a score already.' },
      { t: 'Play and judge', d: 'Press Run and play. Write down two things that would make your game better.' },
      { t: 'Add a new variable', d: 'Make a Variable with a clear name, such as time or lives. Set it under a green flag and add “show variable”.' },
      { t: 'Change it', d: 'For time: “repeat until time = 0” with “wait 1 seconds” and “change time by -1” inside. For lives: “change lives by -1” when the Sponge is caught.' },
      { t: 'Use its value', d: 'End the game when it runs out. After the loop, or inside “if lives < 1 then”, add a say block and “stop all”.' },
      { t: 'Test and debug', d: 'Play again. Does the new variable start at the right value every time? Does the game end when it should?' },
      { t: 'Share', d: 'Save your game and swap seats with a partner. Tell them two things you liked and one thing to improve.' }
    ]
  }
];

export const SLIDES = {
  'tc6a-1-points': [
    { t: 'Sports day', q: 'What changes during a sports day? What stays the same?', notes: 'Use the class scoreboard from the warm-up. The team names stay the same. The scores, the race number and the time change.' },
    { t: 'Variable', lead: 'A variable is a named value that can change.', b: ['The name stays the same: points', 'The value changes: 0, then 1, then 6 …'], notes: 'Point to a score on the board: the label is the name, the number is the value.' },
    { t: 'Hattie’s games stall', pic: true, b: ['Click a target and points changes', 'Each target changes it by a different amount'], notes: 'Run the starter. Click the Beanbag and the Cone. Read both scripts. The Hoop has no code yet.' },
    { use: 'steps' },
    { t: 'Numbers or letters', table: [['Variable', 'Value', 'Number or text?'], ['points', '6', 'number'], ['player', 'Reds', 'text'], ['time', '30', 'number']], notes: 'A variable can hold a number or text. You can only add to a number.' },
    { t: 'Think', q: 'A football match needs variables. Name three. Is each a number or text?', notes: 'For example: home goals, away goals, minutes played (numbers); the name of the scorer (text). Next lesson: a scoreboard.' }
  ],
  'tc6a-2-scoreboard': [
    { t: 'One slip in the box', lead: 'A variable holds one value at a time.', b: ['Put a new value in', 'The old value is gone'], notes: 'The two labelled boxes from the warm-up. Take the old slip out before the new one goes in.' },
    { t: 'Seven what?', q: 'A box with no label holds the number 7. What does it mean?', notes: 'Nobody can tell. A variable needs a name that says what the value is for: reds, blues, races.' },
    { t: 'The scoreboard', pic: true, b: ['Click a rosette when that team wins', 'Nothing is remembered yet'], notes: 'Run the starter and click the rosettes. Make the reds variable together.' },
    { t: 'Set, then change', code: 'when green flag clicked\n    set reds to 0\n    set blues to 0\n    show variable reds\n    show variable blues\n\nwhen this sprite clicked\n    change reds by 1', notes: 'Initialise at the start. Change on each click. The click script belongs to the Red rosette.' },
    { use: 'steps' },
    { t: 'Think', q: 'You press Run again. What happens to the old scores? Why?', notes: 'The set blocks replace them with 0. Next lesson: variables in a game.' }
  ],
  'tc6a-3-relay': [
    { t: 'The relay game', pic: true, q: 'What is this game missing?', notes: 'Play the starter with the arrow keys. No score, no time limit, no ending.' },
    { t: 'Where does the block go?', b: ['A: under the green flag', 'B: inside forever, outside the if', 'C: inside “if touching Skip then”'], q: 'Predict what “change batons by 1” does in each place.', notes: 'Pairs write three predictions. Test A and B on the board. A changes once. B counts many times a second.' },
    { t: 'An event sets a variable', code: 'when green flag clicked\n    set time to 20\n    show variable time', notes: 'The green flag is an event. A key press could set a variable too.' },
    { t: 'The program uses the value', code: 'repeat until time = 0\n    wait 1 seconds\n    change time by -1\nsay Time’s up!\nstop all', notes: 'The loop checks the value of time each time round. When it is 0 the loop ends and the game stops.' },
    { use: 'steps' },
    { t: 'Explain', q: 'Where is batons changed? Which event sets time? Where is the value of time used?', notes: 'Pairs explain to another pair. Next lesson: be the designer.' }
  ],
  'tc6a-4-designer': [
    { t: 'Games designer', lead: 'A designer decides how a game looks and what its rules are before anyone writes code.', notes: 'Two parts to a design: the artwork and the algorithms.' },
    { t: 'The design notes', table: [['Catch this', 'What happens'], ['Beanbag', 'score goes up by 1'], ['Medal', 'score goes up by 5'], ['Wet sponge', 'score goes down by 2'], ['Time', 'starts at 30, the game stops at 0']], notes: 'Keep this slide up while pupils explore the example. Ask what each variable should be called.' },
    { t: 'The example game', pic: true, q: 'Does the game do what the design says?', notes: 'Play it. Two rules are wrong: the medal gives nothing and the sponge adds 2.' },
    { use: 'steps' },
    { t: 'An algorithm for a sprite', b: ['When the flag is clicked, go to the top', 'Keep falling', 'If I touch the catcher, change score by 1 and go back to the top', 'If I reach the grass, go back to the top'], notes: 'A model for the design sheet. Pupils write one of these for each of their sprites.' },
    { t: 'Explain your design', q: 'Why did you choose that name? Why that many points?', notes: 'Pairs present. Keep the sheets for next lesson.' }
  ],
  'tc6a-5-build': [
    { t: 'From design to code', lead: 'Today you implement your design.', pic: true, notes: 'The template: things fall and the bucket moves. No variables yet.' },
    { t: 'What’s in a name?', q: 'x, thing or score: which name helps the next programmer?', notes: 'A name should say what the value is for. Pupils check the names on their sheets.' },
    { t: 'Success criteria', b: ['A variable with a name that says what it is for', 'It is set when the green flag is clicked', 'It changes when something is caught', 'It is shown on the stage', 'Different things change it by different amounts'], notes: 'Pupils tick these off as they build.' },
    { use: 'steps' },
    { t: 'Test against the design', lead: 'Swap seats. Play with the design sheet next to you. Tick each rule that works.', notes: 'Builders fix one thing. Everyone saves their game for next lesson.' }
  ],
  'tc6a-6-share': [
    { t: 'What makes a game good?', pic: true, q: 'What would make this game better?', notes: 'Sort the ideas: needs a new variable, or a small change.' },
    { t: 'A new variable', table: [['Name', 'Starts at', 'Changed by', 'Used for'], ['time', '30', 'going down 1 every second', 'stop when time = 0'], ['lives', '3', 'going down 1 for each sponge', 'stop when lives < 1']], notes: 'Pupils choose one, or think of their own. They plan the four columns before they code.' },
    { t: 'Success criteria', b: ['At least two variables with clear names', 'Each variable is set by an event', 'The program uses a variable’s value in a condition', 'The game ends or changes because of that value', 'The player is told what happened'], notes: 'Pupils tick these off.' },
    { use: 'steps' },
    { t: 'Share', lead: 'Two things I liked. One thing that could be better.', notes: 'Pupils swap seats, play and fill in a feedback slip.' },
    { t: 'Looking back', q: 'What is a variable? Name three you have used in this unit.', notes: 'points, player, reds, blues, batons, time, score, lives. Each has a name and one value that the program can change and use.' }
  ]
};
