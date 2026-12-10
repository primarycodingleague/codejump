// Selection in physical computing — a Brick Lab unit that follows the Teach Computing Curriculum unit "Year 5, Programming A:
// Selection in physical computing" lesson by lesson (same order, same learning objectives, six lessons). See lessons/units/README.md.
// Based on the Teach Computing Curriculum (Raspberry Pi Foundation and STEM Learning), used under the Open Government Licence v3.0.
// Rewritten for CodeJump; not endorsed by them.
// Their unit uses a small controller board wired to a coloured light, a motor and a push switch. Ours is taught on screen in the
// Brick Lab with the pretend hub (a motor on port A, the hub's own light, and a tilt or distance sensor on port B playing the
// part of the switch); a school with a hub the Brick Lab can connect to can run the same programs on the real thing.
// 1 control the light, and an infinite loop · 2 light and motor in a count-controlled loop · 3 a loop that stops on a condition ·
// 4 selection inside a forever loop · 5 design a machine for the school fair · 6 write the algorithm, build it and test it.
// Starters, answers and success criteria: lessons/builds/tc5a/unit.mjs; test: tests/unit-tc5a.test.mjs.
const NAME = 'Selection in physical computing';
const u = m => `${NAME} · Block 1 · Lesson ${m}`;
const Y5 = { ks: 'ks2', years: 'Year 5', minutes: 60, type: 'bricklab', tool: 'Brick Lab blocks' };
const tc = (lesson, title) => ({ year: 5, unit: 'Programming A: Selection in physical computing', lesson, title });
const DEV = ['A device per pupil or pair, with CodeJump open', 'The board, to show the class'];
const KIT = 'Optional: real kit. The Teach Computing unit is written for a controller board wired to a light, a motor and a switch. This version needs no kit: it uses the pretend hub on screen. If you have hubs that the Brick Lab can connect to (the hub panel says which), pupils can press Stop pretending, then Connect, and run the same program on a real motor and light';
const REAL = ' If you own the controller kits from the Teach Computing unit, a group can build the same program on them alongside and compare.';

export const LESSONS = [
  {
    id: 'tc5a-1-light', unit: u(1), title: 'Light show', ...Y5, tc: tc(1, 'Connecting Crumbles'),
    summary: 'The first Selection in physical computing lesson. Pupils meet the hub: a small computer that follows a program and controls things plugged into it. On the pretend hub they see what is in each port, program its light to switch on, change colour and switch off, then put the pattern in a forever loop so it repeats until they press Stop.',
    objective: 'We are learning to control a simple circuit connected to a computer.',
    success: ['I can say what is connected to the hub and what each part does.', 'I can program the hub to switch its light on, change its colour and switch it off.', 'I can explain what an infinite loop does.'],
    curriculum: ['design', 'ssr'],
    words: [['hub', 'a small computer that follows a program and controls the things plugged into it'], ['output', 'something the hub controls, such as a light or a motor'], ['port', 'a socket on the hub where a motor or a sensor plugs in'], ['program', 'the instructions the hub follows, in order'], ['infinite loop', 'a loop that repeats for ever, until the program is stopped']],
    need: [...DEV, KIT],
    plan: [
      { min: 8, title: 'Warm up: computers in disguise', html: '<p><b>Ask:</b> which things at home or in school have a small computer hidden inside? (A washing machine, traffic lights, a toy that lights up, an automatic door.) Explain that these small computers follow a program and control real things such as lights and motors. This is called <b>physical computing</b>.</p><p>Be open with the class: many schools teach this unit with a real controller board and wires. We are using a <b>pretend hub</b> on screen. The programming ideas are exactly the same.</p>' },
      { min: 10, title: 'Show me: meet the hub', html: '<p>Open the starter on the board. Point to the two halves of the screen: the program on the left, <b>Your hub</b> on the right. Read the panel together: it says <b>Connected</b> and <b>Pretend hub</b>. Port A has a <b>motor</b>. Port B has a <b>tilt sensor</b>. Above the ports is the <b>hub light</b>.</p><p>Press <b>Run</b>. The hub light turns red. <b>Ask:</b> which block did that? Press <b>Stop</b>. Click the colour square on the block, choose another colour and run again.</p>' },
      { min: 7, title: 'Sequence, then loop', html: '<p>Build on the board: <b>set light colour to</b> red, <b>wait 1 seconds</b>, <b>set light colour to</b> green. Run it. <b>Ask:</b> what would happen without the wait? (The colours change too quickly to see.)</p><p>Now ask how to make the pattern carry on all lesson. Show the <b>forever</b> block in Control. A loop with no end is an <b>infinite loop</b>. It only stops when we press Stop.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They add waits and two more colours, add <b>turn light off</b>, then put the whole pattern inside a <b>forever</b> loop.</p><p>Common bugs: no wait after the last block, so it flashes past as the loop goes round; the forever block left loose instead of joined under <b>when Run clicked</b>; a wait of 0 seconds.</p><p>Circulate and ask: “What is the hub controlling? Which block is running now? How long will this program run for?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>Two pupils show their light patterns. <b>Ask:</b> what is the output in this lesson? What does the forever loop do? When does an infinite loop stop? Where have you seen lights that repeat a pattern for ever? (Traffic lights, a lighthouse, fairy lights.) Next lesson: a second output, the motor.</p>' }
    ],
    support: 'Build the first two colours together on the board, then let pupils add the third and the loop. Pupils who find dragging hard can work in a pair with one building and one reading the Lesson card.' + REAL,
    stretch: 'Make a pattern with five colours. Make the light blink twice in each colour. Change the waits so the pattern speeds up. In the hub panel, change what is plugged into port B and see how the panel changes.',
    assess: ['Names the hub, its light and what is plugged into each port', 'Builds a sequence that switches the light on, changes its colour and switches it off', 'Explains that an infinite loop repeats until the program is stopped'],
    steps: [
      { t: 'Meet the hub', d: 'Look at “Your hub” on the right. It is a pretend hub. What is plugged into port A? What is plugged into port B? Find the hub light.' },
      { t: 'Run it', d: 'Press Run at the top. What colour is the hub light? Press Stop.' },
      { t: 'A second colour', d: 'Open Control and join “wait 1 seconds” under the red block. Open WeDo and join another “set light colour to” under that. Click its colour square and choose green. Press Run.' },
      { t: 'A third colour', d: 'Add another wait, then a third “set light colour to” in blue, then another wait. Press Run and watch the pattern.' },
      { t: 'Lights out', d: 'Join “turn light off” (WeDo) at the end, with a wait after it. Run it. The light shows three colours and then goes dark.' },
      { t: 'Loop it for ever', d: 'Drag “forever” (Control) under “when Run clicked”. Put all your light and wait blocks inside it. Press Run. When does the pattern stop?' },
      { t: 'Challenge', d: 'Change the numbers in the waits to make the pattern faster. Add two more colours of your own.' }
    ]
  },
  {
    id: 'tc5a-2-spin', unit: u(2), title: 'Spin and shine', ...Y5, tc: tc(2, 'Combining output components'),
    summary: 'Two outputs working together. The starter switches the light on, spins the motor for one second and switches the light off, but only once. Pupils plan a sequence for the light and the motor, then use a count-controlled loop to repeat it an exact number of times.',
    objective: 'We are learning to write a program that includes count-controlled loops.',
    success: ['I can control two outputs, a light and a motor, in one program.', 'I can use a count-controlled loop to repeat a sequence a set number of times.', 'I can plan a sequence of actions before I build it.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['motor', 'an output that turns when the hub switches it on'], ['count-controlled loop', 'a loop that repeats a set number of times, then stops'], ['sequence', 'instructions that run one after another, in order'], ['power', 'how strongly the motor turns, from 0 to 100'], ['output', 'something the hub controls, such as a light or a motor']],
    need: [...DEV, 'Paper or whiteboards for planning a sequence', KIT],
    plan: [
      { min: 8, title: 'Warm up: do it three times', html: '<p>Give an instruction: “Clap, stamp, clap. Do that three times.” Then: “Clap, stamp, clap. Do that for ever.” <b>Ask:</b> what is the difference? Last lesson’s forever loop had no end. A loop that repeats a set number of times is a <b>count-controlled loop</b>.</p>' },
      { min: 10, title: 'Show me: two outputs', html: '<p>Open the starter and point to port A in the hub panel: the <b>motor</b>. Press <b>Run</b>. The light turns yellow, the motor turns for one second, then the light goes off. Read the program together and match each block to what happened.</p><p><b>Ask:</b> what does <b>set motor power to 50</b> do? Change it to 100 and run again. The panel shows the motor turning faster.</p>' },
      { min: 7, title: 'Plan, then loop', html: '<p>Say: a ride at the fair should do this three times. <b>Ask:</b> could we copy the blocks three times? What is the smarter way? Drag <b>repeat 4 times</b> from Control, put the light and motor blocks inside, and change 4 to 3. Count the spins aloud as it runs.</p><p>Show how to plan first. On the board write: repeat 3 times: light yellow, motor on for 1 second, light off, wait half a second.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They put the starter’s sequence in a count-controlled loop, then write their own plan on paper and build it.</p><p>Common bugs: <b>set motor power</b> put inside the loop when it only needs doing once; the wait left outside the loop, so the spins run into each other; counting the repeats wrongly.</p><p>Circulate and ask: “How many times will the motor spin? Which blocks are repeated? Which block runs only once?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>Swap plans with a partner and predict what their program will do before running it. <b>Ask:</b> how is a count-controlled loop different from an infinite loop? When would you choose each one? Next lesson: a loop that stops when something happens.</p>' }
    ],
    support: 'Give pupils a planning frame: repeat __ times: light ____, motor on for __ seconds, light off, wait __ seconds. Build the loop together, then let them change the numbers.' + REAL,
    stretch: 'Use “set motor direction to reverse” inside the loop so the motor swaps direction each time. Put one loop after another: three slow spins, then three fast ones.',
    assess: ['Controls the light and the motor in one program', 'Uses a count-controlled loop and says how many times it repeats', 'Writes a plan and builds a program that matches it'],
    steps: [
      { t: 'Run it', d: 'Press Run. Watch the hub light and the motor on port A. What happens, and how many times?' },
      { t: 'Read the program', d: 'Match each block to what you saw. Which block sets how strongly the motor turns?' },
      { t: 'Add a loop', d: 'Open Control and drag “repeat 4 times” under “set motor power to 50”. Change 4 to 3.' },
      { t: 'Fill the loop', d: 'Drag the yellow light block into the loop. The blocks joined under it come too. Press Run and count the spins.' },
      { t: 'Change the count', d: 'Change 3 to 5 and run again. Did the motor spin five times?' },
      { t: 'Your own sequence', d: 'On paper, plan a new sequence for the light and the motor and how many times to repeat it. Then build it and test it.' },
      { t: 'Challenge', d: 'Add “set motor direction to reverse” (WeDo) inside your loop. What does the motor do now?' }
    ]
  },
  {
    id: 'tc5a-3-until', unit: u(3), title: 'The stop button', ...Y5, tc: tc(3, 'Controlling with conditions'),
    summary: 'Conditions. A fair ride spins and flashes three times and then stops, whatever happens. Pupils meet the tilt sensor, an input that gives the hub a condition that is true or false, and swap the count-controlled loop for one that repeats until the sensor is tilted. The tilt sensor plays the part of a switch: tilted means pressed.',
    objective: 'We are learning to explain that a loop can stop when a condition is met.',
    success: ['I can explain that a condition is either true or false.', 'I can design a loop that stops when a condition is met.', 'I can program the hub to respond to an input.'],
    curriculum: ['ssr', 'reason'],
    words: [['condition', 'something the computer checks that is either true or false'], ['input', 'something that sends information to the hub, such as a sensor or a switch'], ['sensor', 'an input that measures something, such as tilt or distance'], ['true', 'the condition is met'], ['false', 'the condition is not met'], ['repeat until', 'a loop that keeps going until its condition is true']],
    need: [...DEV, KIT],
    plan: [
      { min: 8, title: 'Warm up: true or false?', html: '<p>Say some statements and ask pupils to stand for true and sit for false: “It is raining.” “The door is open.” “There are more than 25 people in this room.” Explain that a statement that is either true or false is a <b>condition</b>.</p><p>Then play: “Pat your head <b>until</b> I raise my hand.” <b>Ask:</b> what was the condition? When did you check it? (Again and again.)</p>' },
      { min: 10, title: 'Show me: an input', html: '<p>Open the starter and press <b>Run</b>. The motor spins and the light flashes three times, then everything stops. Now find <b>Tilt it</b> in the hub panel. Press an arrow: the panel says <b>Tilted</b>. Press <b>Level</b>. The tilt sensor is an <b>input</b>: it sends information to the hub.</p><p>Run again and tilt the hub while it flashes. Nothing changes. <b>Ask:</b> why not? (The program never looks at the sensor.) Explain that on some kits this would be a push switch. Ours is the tilt sensor: tilted means pressed.</p>' },
      { min: 7, title: 'Repeat until', html: '<p>In Control, show the <b>repeat while</b> block and use its little arrow to change it to <b>repeat until</b>. It has a space for a condition. From WeDo, drop in <b>tilted any way ?</b>.</p><p>Write the design on the board: motor on. Repeat until tilted: flash the light. Motor off. <b>Ask:</b> how many times will it flash? (We cannot say. It depends on when the condition becomes true.)</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They move the flashing blocks into a <b>repeat until</b> loop with the tilt condition, then add a red light to show the ride has stopped.</p><p>Common bugs: the old repeat block left in the program, so it still stops after three; the block left as <b>repeat while</b>, so nothing flashes at all; forgetting to press <b>Level</b> before running again, so the condition is already true.</p><p>Circulate and ask: “What is the condition? Is it true or false right now? What happens when it becomes true?”</p>' },
      { min: 10, title: 'Plenary', html: '<p><b>Ask:</b> what is the input in your program, and what are the outputs? What is the difference between repeat 3 times and repeat until? The loop only checks the condition at the top of each time round: did anyone notice the ride finish its flash before stopping? Next lesson: checking a condition for ever.</p>' }
    ],
    support: 'Give the design as three cards to put in order: “motor on”, “repeat until tilted: flash”, “motor off”. Change the loop’s arrow to “until” together before pupils fill it.' + REAL,
    stretch: 'Change the condition to “tilted forward ?” so only one direction stops the ride. In the hub panel, plug a distance sensor into port B instead and stop the ride when distance is less than 30. You will need the “=” block from Operators, changed to “<”.',
    assess: ['Says whether a condition is true or false and what changes it', 'Builds a loop that stops when the sensor’s condition is met', 'Names the input and the outputs in the program'],
    steps: [
      { t: 'Run it', d: 'Press Run. The motor spins and the light flashes. How many flashes before it stops?' },
      { t: 'Find the input', d: 'Under “Tilt it” in the hub panel, press an arrow. What does port B say now? Press Level. Run again and tilt the hub. Does the ride take any notice?' },
      { t: 'A new loop', d: 'Open Control and drag out “repeat while”. Click its little arrow and choose “until”.' },
      { t: 'The condition', d: 'Open WeDo and drag “tilted any way ?” into the space next to “repeat until”.' },
      { t: 'Swap the loops', d: 'Drag the four light and wait blocks out of “repeat 3 times” and into your new loop. Put the new loop where the old one was, between “turn motor on” and “turn motor off”. Drag the empty old loop to the bin.' },
      { t: 'Test it', d: 'Press Level, then Run. Let it flash more than three times. Now tilt the hub. Does the motor stop?' },
      { t: 'Show it has stopped', d: 'Join “set light colour to” red under “turn motor off”. Press Level and test again.' },
      { t: 'Challenge', d: 'Use the arrow on “tilted any way ?” to choose one direction. Test all four arrows on the tilt pad. Which one stops the ride now?' }
    ]
  },
  {
    id: 'tc5a-4-check', unit: u(4), title: 'Keep checking', ...Y5, tc: tc(4, 'Starting with selection'),
    summary: 'Selection. The ride should run while its lever is held (the hub tilted) and stop when it is let go. The starter has an if block, but it is only checked once, at the moment Run is pressed. Pupils find the condition and the action, put the selection inside a forever loop so it is checked again and again, and use if … else to give the hub something to do when the condition is false.',
    objective: 'We are learning to explain that a loop can be used to repeatedly check whether a condition has been met.',
    success: ['I can explain that a condition being met can start an action.', 'I can point to the condition and the action in my program.', 'I can use selection (an if … then … block) inside a loop to control what the program does.'],
    curriculum: ['ssr', 'reason', 'design'],
    words: [['selection', 'when a program chooses what to do by checking a condition'], ['condition', 'something the computer checks that is either true or false'], ['action', 'what the program does when the condition is met'], ['if … then …', 'do these actions only when the condition is true'], ['else', 'what to do instead when the condition is false'], ['infinite loop', 'a loop that repeats for ever, until the program is stopped']],
    need: [...DEV, KIT],
    plan: [
      { min: 8, title: 'Warm up: if … then …', html: '<p>Play: “<b>If</b> I hold up the green card <b>then</b> jog on the spot.” Hold it up once, very briefly, while most pupils are not looking. Then say: “This time, keep watching me.” <b>Ask:</b> what was different? (You kept checking.) Choosing what to do by checking a condition is called <b>selection</b>.</p>' },
      { min: 10, title: 'Show me: checked once', html: '<p>Open the starter and read it together. Find the <b>condition</b> (tilted any way ?) and the <b>actions</b> (green light, motor on). Press <b>Run</b>, then tilt the hub. The light stays red and the motor stays off.</p><p><b>Ask:</b> when did the hub check the condition? (Once, the moment we pressed Run. It was false, so it carried on and the program ended.) Prove it: tilt first, then press Run. Now it works, but it never stops.</p>' },
      { min: 7, title: 'Check it for ever', html: '<p>Drag a <b>forever</b> block under the red light block and put the <b>if</b> inside. Run and tilt: the motor starts. Press Level: it keeps going. <b>Ask:</b> why? (Nothing tells it what to do when the condition is false.)</p><p>Show the second if block in Control, the one with <b>else</b>. Write the algorithm on the board: forever: if tilted then green light, motor on, else red light, motor off.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: forever loop, then an if … else with both outcomes, then a test for true and for false.</p><p>Common bugs: the if left outside the forever; the red light left above the loop only, so the light never goes back to red; both outcomes put in the top half of the if … else.</p><p>Circulate and ask: “What is the condition? What is the action when it is true? When it is false? How often is it checked?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>Compare with last lesson. <b>Ask:</b> repeat until checked a condition to <b>stop</b> something. What does selection in a forever loop let us do? (Start and stop, again and again.) Why must the if be inside an infinite loop? Where is selection checked for ever in real life? (A lift door, a security light, a hand dryer.)</p>' }
    ],
    support: 'Give pupils the algorithm as a frame to fill in: forever: if ______ then ______ else ______. Build the forever and the if … else together, then let pupils fill the two outcomes.' + REAL,
    stretch: 'Change the condition to “tilted forward ?” and add a second if for “tilted back ?” that runs the motor the other way. Make the light flash while the motor is running.',
    assess: ['Points to the condition and the actions in the program', 'Explains that the if must be in a loop so the condition keeps being checked', 'Builds selection with different outcomes for true and false, and tests both'],
    steps: [
      { t: 'Run it', d: 'Press Run, then press an arrow under “Tilt it”. Does the motor start? Press Level and Stop.' },
      { t: 'Condition and action', d: 'Find the “if” block. The pointed block next to “if” is the condition. The blocks inside are the actions. When does the hub check the condition?' },
      { t: 'Check it for ever', d: 'Open Control and drag “forever” under the red light block. Drag the “if” block inside it. Run, then tilt. The motor starts. Press Level. Does it stop?' },
      { t: 'If … else', d: 'In Control, find the if block that has “else” and drag it into the forever loop. Move “tilted any way ?” into its space. Move the green light and “turn motor on” into its top half. Bin the old if.' },
      { t: 'The other outcome', d: 'In the “else” half, put “set light colour to” red and “turn motor off”.' },
      { t: 'Test true and false', d: 'Press Run. Tilt the hub: green light, motor on. Press Level: red light, motor off. Try it three times.' },
      { t: 'Challenge', d: 'Use the arrow on “tilted any way ?” to choose “forward”. Now only one arrow on the tilt pad starts the ride. Which one?' }
    ]
  },
  {
    id: 'tc5a-5-design', unit: u(5), title: 'Design a fair machine', ...Y5, tc: tc(5, 'Drawing designs'),
    summary: 'A design lesson. The school fair needs a machine that uses a motor, a light and a sensor, and makes a choice. Pupils find real-world examples of a condition starting an action, explore the distance sensor on the pretend hub, try out the condition their machine will use with the light, then draw a labelled design showing the model and what plugs in where.',
    objective: 'We are learning to design a physical project that includes selection.',
    success: ['I can give a real-world example of a condition starting an action.', 'I can describe what my project will do.', 'I can draw a detailed, labelled design of my project.'],
    curriculum: ['design', 'reason'],
    words: [['design', 'a plan that shows what you will make and how it will work'], ['distance sensor', 'an input that measures how far away something is'], ['condition', 'something the computer checks that is either true or false'], ['selection', 'when a program chooses what to do by checking a condition'], ['requirement', 'something the finished project must do']],
    need: [...DEV, 'Plain paper, pencils and rulers for the design drawing', 'Optional: junk-modelling or construction materials if pupils will build a model of their machine', KIT],
    plan: [
      { min: 8, title: 'Warm up: spot the selection', html: '<p>Show or describe: automatic doors, a security light, a pedestrian crossing, a hand dryer. For each one <b>ask:</b> what is the condition? What action does it start? What happens when the condition is false? Write one on the board as “if … then … else …”.</p>' },
      { min: 10, title: 'Show me: the task', html: '<p>Set the task: design a machine for the school fair. The <b>requirements</b>: it uses a motor, the hub light and a sensor, and it uses selection. Share ideas: a roundabout that stops when someone steps too close, a prize wheel that spins when a hand waves at it, a fan for the cake stall that comes on when a customer arrives.</p><p>Open the starter. Port B now has a <b>distance sensor</b>. Move the <b>Distance</b> slider under <b>Move your hand</b> and watch the number on port B: small means close.</p>' },
      { min: 7, title: 'Try out a condition', html: '<p>Build the condition on the board. From Operators take the block that says <b>0 = 50</b>. Change = to <b>&lt;</b>, drop <b>distance</b> (WeDo) into the first space and type 40 in the second: <b>distance &lt; 40</b>. Put it in an if … else inside the forever loop: red light if true, green if false. Move the slider and find the number where the light changes.</p><p>Show a finished design drawing: the model, labels for motor, light and sensor, the ports, and the sentence “If … then … else …”.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card. They explore the sensor, try out their own condition with the light (about 10 minutes), then spend the rest of the time on their design drawing.</p><p>Look for designs that say what the machine does for <b>true</b> and for <b>false</b>. A pupil who prefers a tilt switch can change port B in the hub panel to a tilt sensor and use “tilted any way ?” instead.</p><p>Circulate and ask: “What is your condition? What starts when it is true? What does the motor do? Where does each part plug in?”</p>' },
      { min: 10, title: 'Plenary', html: '<p>Pupils explain their design to a partner, who checks it against the requirements: motor, light, sensor, selection. <b>Ask:</b> what will your machine do when the condition is false? Keep the drawings safe. Next lesson they turn the design into an algorithm and a working program.</p>' }
    ],
    support: 'Offer the three example machines and let pupils choose one to design. Give a design sheet with boxes already labelled: my machine, motor, light, sensor, “If … then … else …”.' + REAL,
    stretch: 'Add a second condition to the design, for example a different light colour when something is very close (distance less than 15). Label how the model’s moving part is joined to the motor.',
    assess: ['Gives a real-world example of a condition starting an action', 'Describes what the project will do for true and for false', 'Produces a labelled drawing showing the motor, light, sensor and where they connect'],
    steps: [
      { t: 'The task', d: 'Design a machine for the school fair. It must use a motor, the hub light and a sensor, and it must make a choice.' },
      { t: 'Explore the sensor', d: 'Port B has a distance sensor. Move the Distance slider under “Move your hand”. Watch the number on port B. What is it when your hand is close?' },
      { t: 'Build a condition', d: 'Open Operators and drag out “0 = 50”. Change = to <. Drag “distance” (WeDo) into the first space and type 40 in the second.' },
      { t: 'Try it with the light', d: 'Put an if block that has “else” (Control) inside the forever loop. Put your condition in its space. Add a red light for true and a green light for false. Press Run and move the slider.' },
      { t: 'Choose your machine', d: 'What will your machine be? What is its condition? What will the motor and the light do when it is true? And when it is false?' },
      { t: 'Draw your design', d: 'On paper, draw your machine. Label the motor, the light and the sensor, and the port each one plugs into.' },
      { t: 'Write the choice', d: 'Under your drawing write: If ______ then ______ else ______. Explain your design to a partner.' }
    ]
  },
  {
    id: 'tc5a-6-build', unit: u(6), title: 'Build and test it', ...Y5, tc: tc(6, 'Writing and testing algorithms'),
    summary: 'The make lesson. Pupils turn last lesson’s design into an algorithm, build it in the frame the starter gives them (a forever loop with an empty if … else), then test it with the pretend hub, fix any bugs and say how well it meets the requirements.',
    objective: 'We are learning to create a program that controls a physical computing project.',
    success: ['I can write an algorithm that describes what my machine will do.', 'I can use selection to make my machine do what I planned.', 'I can test my project and fix the bugs I find.'],
    curriculum: ['design', 'ssr', 'reason'],
    words: [['algorithm', 'a set of clear steps for solving a problem, written before the program'], ['test', 'to run a program on purpose to check it does what it should'], ['debug', 'to find and fix mistakes in a program'], ['selection', 'when a program chooses what to do by checking a condition'], ['evaluate', 'to decide how well something meets its requirements']],
    need: [...DEV, 'Last lesson’s design drawings', 'Paper for the algorithm and a test table', KIT],
    plan: [
      { min: 8, title: 'Warm up: from design to algorithm', html: '<p>Hold up a design from last lesson (or the example: a roundabout that stops when someone is too close). Write its algorithm on the board together:</p><p>set motor power to 60<br>forever:<br>&nbsp;&nbsp;if distance &lt; 40 then motor off, red light<br>&nbsp;&nbsp;else motor on, green light</p><p><b>Ask:</b> which line is the condition? Which lines are actions? Which line happens only once?</p>' },
      { min: 10, title: 'Show me: build and test', html: '<p>Open the starter: a forever loop with an empty if … else. Build the example from the algorithm, one line at a time. Before running, draw a <b>test table</b>: what I do, what should happen, what did happen. Row 1: slider far away. Row 2: slider close. Row 3: far away again.</p><p>Run each test. Make one deliberate mistake (motor on in both halves) and let the table catch it.</p>' },
      { min: 7, title: 'The success criteria', html: '<p>Share the criteria: a forever loop; an if … else with a sensor in its condition; the motor on for one outcome and off for the other; a different light for each; a set-up block before the loop.</p><p>Pupils write the algorithm for their own machine on paper before they touch the blocks.</p>' },
      { min: 25, title: 'Your turn', html: '<p>Pupils follow the Lesson card: algorithm, build, test table, debug. If their design uses a tilt switch, they change port B in the hub panel to a tilt sensor.</p><p>Common bugs: the comparison left as = instead of &lt;; <b>distance</b> not dropped into the condition, so it compares 0 with 40; the outcomes the wrong way round; no “turn motor off”, so the motor never stops.</p><p>Circulate and ask: “Show me the line of your algorithm this block comes from. Which test failed? What did you change?”</p>' },
      { min: 10, title: 'Plenary: evaluate', html: '<p>Pairs demonstrate their machine and tick the criteria for each other. <b>Ask:</b> does it meet every requirement? Which bug took longest to find, and how did you find it? What would you add with more time? Finish the unit: what is selection, and why does it need a loop?</p>' }
    ],
    support: 'Give the example algorithm on a card and let pupils build that machine, then change the numbers and colours to make it their own. A printed test table with the first row filled in helps pupils test in order.' + REAL,
    stretch: 'Add a second if inside the else: if distance is less than 70, show an orange warning light. Make the motor slow down instead of stopping. Add a count-controlled loop that flashes the light before the forever loop starts.',
    assess: ['Writes an algorithm with a condition and two outcomes', 'Builds a program with selection in a loop that matches the algorithm', 'Tests both outcomes, finds a bug and explains the fix'],
    steps: [
      { t: 'Write your algorithm', d: 'Look at your design. On paper write: forever: if ______ then ______ else ______. Say what the motor and the light do each time.' },
      { t: 'Set up', d: 'Under “when Run clicked”, above the forever loop, add “set motor power to” (WeDo). Choose a power from 30 to 100.' },
      { t: 'The condition', d: 'Build your condition, such as distance < 40, and put it in the space next to “if”. Use “0 = 50” from Operators, change = to <, and drop in “distance” from WeDo.' },
      { t: 'When it is true', d: 'In the top half of the if block, add what your machine does when the condition is true: a light colour, and the motor on or off.' },
      { t: 'When it is false', d: 'In the “else” half, add the other outcome. The motor should do the opposite and the light should be a different colour.' },
      { t: 'Test it', d: 'Draw a test table: what I do, what should happen, what did happen. Press Run. Move the Distance slider close, then far away, then close again.' },
      { t: 'Debug', d: 'If a test fails, check your program against your algorithm one line at a time. Fix it and test again.' },
      { t: 'Evaluate', d: 'Does your machine use the motor, the light and the sensor? Does it choose? Tell a partner one thing that works well and one thing you would improve.' }
    ]
  }
];

export const SLIDES = {
  'tc5a-1-light': [
    { t: 'Meet the hub', pic: true, b: ['A hub is a small computer', 'It follows a program', 'It controls the things plugged into it'], notes: 'Say that many schools use a real controller board for this unit. Ours is a pretend hub on screen. Point out the program on the left and the hub panel on the right.' },
    { t: 'What is connected?', table: [['Where', 'What', 'What it does'], ['Port A', 'Motor', 'Turns'], ['Port B', 'Tilt sensor', 'Feels which way the hub is tipped'], ['On the hub', 'Light', 'Shines in any colour']], notes: 'Read the hub panel together. The light and the motor are outputs: the hub controls them.' },
    { t: 'A sequence', code: 'when Run clicked\nset light colour to red\nwait 1 seconds\nset light colour to green\nwait 1 seconds\nturn light off', notes: 'Ask what would happen without the waits. Build it on the board and run it.' },
    { t: 'An infinite loop', code: 'when Run clicked\nforever\n    set light colour to red\n    wait 1 seconds\n    set light colour to green\n    wait 1 seconds', lead: 'A forever loop has no end. It stops when you press Stop.', notes: 'Ask where pupils have seen a light pattern that repeats for ever.' },
    { use: 'steps' },
    { t: 'Think', q: 'What would happen if the last block in the loop had no wait after it?', notes: 'It would flash past too quickly to see, because the loop goes straight back to the first colour.' }
  ],
  'tc5a-2-spin': [
    { t: 'Two outputs', pic: true, b: ['The light', 'The motor on port A', 'One program controls both'], notes: 'Run the starter. Match each block to what the light and the motor do.' },
    { t: 'Once is not enough', q: 'The ride should spin three times. How could we change the program?', notes: 'Take ideas. Copying the blocks three times works, but a loop is shorter and easier to change.' },
    { t: 'A count-controlled loop', code: 'set motor power to 50\nrepeat 3 times\n    set light colour to yellow\n    turn motor on for 1 seconds\n    turn light off\n    wait 0.5 seconds', b: ['Repeats a set number of times', 'Then stops'], notes: 'Ask which block runs only once, and why it is outside the loop.' },
    { t: 'Plan first', table: [['Repeat', 'Light', 'Motor', 'Wait'], ['3 times', 'yellow, then off', 'on for 1 second', 'half a second'], ['?', '?', '?', '?']], notes: 'Pupils fill in the second row for their own sequence before building it.' },
    { use: 'steps' },
    { t: 'Think', q: 'When would you choose a count-controlled loop, and when an infinite loop?', notes: 'Count-controlled when you know how many times. Infinite when it should carry on until someone stops it.' }
  ],
  'tc5a-3-until': [
    { t: 'True or false?', lead: 'A condition is a statement that is either true or false.', b: ['The door is open', 'The hub is tilted', 'The button is pressed'], notes: 'For each one ask: true or false right now? What would change it?' },
    { t: 'An input', pic: true, b: ['The tilt sensor is on port B', 'It tells the hub which way it is tipped', 'Tilted means pressed'], notes: 'Press the arrows under Tilt it and read port B. On some kits this would be a push switch.' },
    { t: 'The ride will not stop', q: 'We tilt the hub while it flashes. Why does nothing change?', notes: 'The program counts to three and never looks at the sensor.' },
    { t: 'Repeat until', code: 'turn motor on\nrepeat until tilted any way ?\n    set light colour to purple\n    wait 0.5 seconds\n    turn light off\n    wait 0.5 seconds\nturn motor off', notes: 'Ask how many times it will flash. We cannot say: it depends on when the condition becomes true.' },
    { use: 'steps' },
    { t: 'Think', q: 'The ride finishes its flash before it stops. Why?', notes: 'The condition is only checked at the top of the loop, each time round.' }
  ],
  'tc5a-4-check': [
    { t: 'Hold the lever', pic: true, b: ['Tilted: the ride should run', 'Level: the ride should stop', 'It does neither'], notes: 'Run the starter, then tilt. Nothing happens. Then tilt first and run: it starts, but never stops.' },
    { t: 'Condition and action', code: 'if tilted any way ? then\n    set light colour to green\n    turn motor on', b: ['Condition: tilted any way ?', 'Actions: green light, motor on'], notes: 'This is selection. Ask when the hub checks the condition in the starter: once, as Run is pressed.' },
    { t: 'Keep checking', code: 'forever\n    if tilted any way ? then\n        set light colour to green\n        turn motor on\n    else\n        set light colour to red\n        turn motor off', notes: 'The infinite loop makes the hub check again and again. The else gives it something to do when the condition is false.' },
    { t: 'Which outcome?', table: [['The hub is', 'Condition', 'Light', 'Motor'], ['tilted', 'true', 'green', 'on'], ['level', 'false', '?', '?']], notes: 'Pupils predict the last row, then test it.' },
    { use: 'steps' },
    { t: 'Think', q: 'Why does selection need to be inside a loop?', notes: 'Without the loop the condition is checked once. In the loop it is checked for as long as the program runs.' }
  ],
  'tc5a-5-design': [
    { t: 'Selection all around us', table: [['Machine', 'Condition', 'Action'], ['Automatic door', 'someone is close', 'open'], ['Security light', 'something moves', 'switch on'], ['Hand dryer', '?', '?']], notes: 'Ask for more examples, and what each machine does when the condition is false.' },
    { t: 'The task', lead: 'Design a machine for the school fair.', b: ['It uses a motor', 'It uses the hub light', 'It uses a sensor', 'It makes a choice: selection'], notes: 'These are the requirements. Share ideas: a roundabout with a safety sensor, a prize wheel, a fan for the cake stall.' },
    { t: 'The distance sensor', pic: true, b: ['Port B now has a distance sensor', 'Move the slider: small numbers mean close', 'distance < 40 is a condition'], notes: 'Build the condition from the = block in Operators. Change = to < and drop in distance.' },
    { t: 'A design drawing', b: ['A picture of the machine', 'Labels: motor, light, sensor', 'Which port each part plugs into', 'If … then … else …'], notes: 'Show an example you have drawn. The sentence at the bottom is the selection.' },
    { use: 'steps' },
    { t: 'Think', q: 'What will your machine do when its condition is false?', notes: 'Every design needs an answer for both true and false.' }
  ],
  'tc5a-6-build': [
    { t: 'From design to algorithm', code: 'set motor power to 60\nforever\n    if distance < 40 then\n        turn motor off, red light\n    else\n        turn motor on, green light', notes: 'This is the roundabout with a safety sensor. Ask which line is the condition and which line runs only once.' },
    { t: 'The frame', pic: true, b: ['A forever loop', 'An empty if … else', 'Your algorithm fills it in'], notes: 'Build the example one line of the algorithm at a time.' },
    { t: 'A test table', table: [['What I do', 'What should happen', 'What did happen'], ['Slider far away', 'motor on, green', '?'], ['Slider close', 'motor off, red', '?'], ['Far away again', 'motor on, green', '?']], notes: 'Fill in the last column as you run each test. Make one deliberate mistake and let the table catch it.' },
    { t: 'Success criteria', b: ['A forever loop', 'An if … else with a sensor in its condition', 'Motor on for one outcome, off for the other', 'A different light for each outcome', 'A set-up block before the loop'], notes: 'Pupils tick these for a partner at the end.' },
    { use: 'steps' },
    { t: 'Evaluate', q: 'Does your machine meet every requirement? What would you add with more time?', notes: 'Finish the unit by asking what selection is, and why it needs a loop.' }
  ]
};
