// Repetition in shapes — the Turtle Lab unit that follows the Teach Computing Curriculum's Year 4 "Programming A: Repetition
// in shapes" lesson by lesson (lessons/units/tc4a.js). One place for every lesson's starter program (STARTERS) and its intended
// answer (ANSWERS), so the starters (lessons/builds/tc4a-*.mjs → make-starters.mjs) and the tests (tests/unit-tc4a.test.mjs)
// can never drift apart. This folder is not a lesson: make-starters.mjs only reads the *.mjs files directly in builds/.
// Coordinates are the Turtle Lab's: (0,0) in the middle, y up, the canvas is −300…300. The TCC unit has no pupil files, so
// each starter is our own: a part-written program to finish, wrong numbers to change, or a long-way program to shorten.

export const IDS = ['tc4a-1-commands', 'tc4a-2-letters', 'tc4a-3-repeats', 'tc4a-4-shapes', 'tc4a-5-procedures', 'tc4a-6-project'];

export const STARTERS = {
  'tc4a-1-commands': `; FIRST COMMANDS
; The turtle starts in the middle, facing up.
; Each grey square is 50 steps.
; Job 1: reach the gold square.
; Job 2: go on to the purple square.

; ---- The grid: leave this part alone ----
ht setpensize 1 setpencolor "lightgray
repeat 11 [pu setxy -300 + repcount * 50 -300 seth 0 pd fd 600]
repeat 11 [pu setxy -300 -300 + repcount * 50 seth 90 pd fd 600]
setpensize 4
setpencolor "gold pu setxy -10 140 seth 0 pd repeat 4 [fd 20 rt 90]
setpencolor "purple pu setxy 190 140 seth 0 pd repeat 4 [fd 20 rt 90]
pu home st pd
setpencolor "red

; ---- Your commands go under here ----
fd 100
`,
  'tc4a-2-letters': `; PROGRAMMING LETTERS
; The algorithm for the letter L:
;   down 200, turn left, along 100
; The algorithm for the letter T:
;   up 200, turn left, along 50, back 100

; ---- The start (leave this part alone) ----
pu setxy -150 100 seth 180 pd
setpensize 6 setpencolor "blue

; Letter 1: L (done for you)
fd 200
lt 90
fd 100

; Move to the next letter without drawing a line


; Letter 2: T

`,
  'tc4a-3-repeats': `; PATTERNS AND REPEATS
; Part 1 draws a square the long way.
; Part 2 starts a staircase. It should have 6 steps.
; Find the pattern that repeats.
; Then use repeat to make each part shorter.

setpensize 4

; Part 1: a square, the long way
pu setxy -250 -60 seth 0 pd
setpencolor "blue
fd 120
rt 90
fd 120
rt 90
fd 120
rt 90
fd 120
rt 90

; Part 2: a staircase. Only 2 of the 6 steps are here.
pu setxy -50 -150 seth 0 pd
setpencolor "red
fd 40
rt 90
fd 40
lt 90
fd 40
rt 90
fd 40
lt 90
`,
  'tc4a-4-shapes': `; USING LOOPS TO CREATE SHAPES
; Each loop should draw a closed shape.
; But the numbers are wrong!
; The rule: the turn is 360 divided by the sides.

setpensize 4

; Shape 1: a triangle (3 sides). The turn is wrong.
pu setxy -250 0 seth 0 pd
setpencolor "red
repeat 3 [fd 100 rt 90]

; Shape 2: a hexagon (6 sides). The count is wrong.
pu setxy -60 0 seth 0 pd
setpencolor "blue
repeat 4 [fd 60 rt 60]

; Shape 3: an octagon (8 sides). Change both numbers.
pu setxy 120 0 seth 0 pd
setpencolor "purple
repeat 4 [fd 50 rt 90]
`,
  'tc4a-5-procedures': `; BREAKING THINGS DOWN
; The job: a street of 4 houses.
; One house is a square with a triangle roof.
; Break the job into parts and give each part a name.

; Part 1: the square (done for you)
to square
  repeat 4 [fd 80 rt 90]
end

; Part 2: the triangle (each side 80, turn 120)


; Part 3: the house
; (square, then fd 80 rt 30,
;  then triangle, then lt 30 bk 80)


; The street starts here
pu setxy -250 -100 seth 0 pd
setpensize 4 setpencolor "brown
square
`,
  'tc4a-6-project': `; PROJECT: WRAPPING PAPER
; Design wrapping paper with a pattern of shapes.
; Success criteria:
;   at least 2 different shapes, each drawn with repeat
;   the shapes make a pattern (at least 8 shapes)
;   at least 2 colours (not black)
;   everything stays on the paper

; The edge of the paper (leave this part alone)
ht setpensize 4 setpencolor "black
pu setxy -280 -280 seth 0 pd repeat 4 [fd 560 rt 90]

; Your wrapping paper starts here
setpensize 3
`
};

// ───────────────────────────── the intended answers ─────────────────────────────
const S = STARTERS;
const after = (text, find, add) => text.replace(find, find + add); // insert pupils' lines after a line of the starter

export const ANSWERS = {
  'tc4a-1-commands': S['tc4a-1-commands'].replace(/fd 100\n$/, 'fd 150\nrt 90\nfd 200\n'),
  'tc4a-2-letters': after(after(S['tc4a-2-letters'], 'without drawing a line\n', 'pu\nfd 150\nlt 90\npd\n'), '; Letter 2: T\n', 'fd 200\nlt 90\nfd 50\nbk 100\n'),
  'tc4a-3-repeats': S['tc4a-3-repeats']
    .replace('fd 120\nrt 90\nfd 120\nrt 90\nfd 120\nrt 90\nfd 120\nrt 90\n', 'repeat 4 [fd 120 rt 90]\n')
    .replace('fd 40\nrt 90\nfd 40\nlt 90\nfd 40\nrt 90\nfd 40\nlt 90\n', 'repeat 6 [fd 40 rt 90 fd 40 lt 90]\n'),
  'tc4a-4-shapes': S['tc4a-4-shapes'].replace('repeat 3 [fd 100 rt 90]', 'repeat 3 [fd 100 rt 120]').replace('repeat 4 [fd 60 rt 60]', 'repeat 6 [fd 60 rt 60]')
    .replace('repeat 4 [fd 50 rt 90]', 'repeat 8 [fd 50 rt 45]'),
  'tc4a-5-procedures': after(after(S['tc4a-5-procedures'], '(each side 80, turn 120)\n', 'to triangle\n  repeat 3 [fd 80 rt 120]\nend\n'),
    ' then triangle, then lt 30 bk 80)\n', 'to house\n  square\n  fd 80 rt 30\n  triangle\n  lt 30 bk 80\nend\n')
    .replace(/square\n$/, 'repeat 4 [\n  house\n  pu rt 90 fd 120 lt 90 pd\n]\n'),
  // the project's example: rows of red squares and blue triangles
  'tc4a-6-project': S['tc4a-6-project'] + `to square
  repeat 4 [fd 40 rt 90]
end
to triangle
  repeat 3 [fd 40 rt 120]
end
; One row: square, move along, triangle, move along, 4 times
to row
  repeat 4 [
    setpencolor "red
    square
    pu rt 90 fd 60 lt 90 pd
    setpencolor "blue
    triangle
    pu rt 90 fd 60 lt 90 pd
  ]
end
; Four rows, one under the other
pu setxy -240 180 seth 0 pd
repeat 4 [
  row
  pu lt 90 fd 480 lt 90 fd 110 rt 180 pd
]
`
};

// The project's success criteria, as the lesson, its slides and the starter's comments state them.
export const criteria = ['At least 2 different shapes, each drawn with repeat', 'The shapes make a pattern (at least 8 shapes)', 'At least 2 colours (not black)', 'Everything stays on the paper'];

// make-starters.mjs presses Run for ids starting tc4a- before it takes the card picture, so the build only loads the program.
export const args = id => ({ code: STARTERS[id] });
export const build = async ({ code }) => {
  startNewTurtle('ks2');
  turtleCode = code;
  document.getElementById('turtle-code').value = turtleCode;
};
