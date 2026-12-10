# Lesson units, one file per lab

Each file exports `LESSONS` (in unit order) and `SLIDES` (id → slides), in exactly the same format as `lessons/lessons.js`
(see the comment at its top). `lessons.js` appends every unit's lessons after its own, in the order below, and attaches the
slides. Lessons in a unit carry `unit: '<Unit name> · Block N · Lesson M'`; the Lesson card's Next lesson button and the
library's Before this / Next links follow the order the lessons appear in.

To fold an EXISTING lesson (one in lessons.js) into a unit, put `{ adopt: '<existing id>', unit: '…', …overrides }` at its place
in the unit's `LESSONS`: lessons.js moves that lesson object there and applies the overrides (its id, starter and slides stay).

## Units that follow the Teach Computing Curriculum (`tc*.js`)

`tc1a.js` Moving a robot · `tc1b.js` Programming animations · `tc2a.js` Robot algorithms · `tc2b.js` Programming quizzes (all four
in the KS1 picture blocks) · `tc3a.js` Sequencing sounds · `tc3b.js` Events and actions in programs · `tc4a.js` Repetition in shapes
(Turtle Lab) · `tc4b.js` Repetition in games · `tc5a.js` Selection in physical computing (Brick Lab, pretend hub) · `tc5b.js`
Selection in quizzes · `tc6a.js` Variables in games · `tc6b.js` Sensing movement (the Stage Lab's on-screen micro:bit). Each follows
the Teach Computing (and Oak National Academy) programming unit of the same name lesson by lesson: same order, same learning
objectives, six lessons, one block, a single year group. Every lesson carries
`tc: { year, unit: 'Programming A|B: <unit title>', lesson, title: '<their lesson title>' }`; the library's **Teach Computing**
chip lists these units and each lesson shows which lesson it follows with the credit line (`LS_TC_CREDIT` in build-and-play.html).

The curriculum is Open Government Licence v3.0 (credit: Raspberry Pi Foundation and STEM Learning), so its structure and
objectives may be reused with that credit. Its pupil projects are not: they are on scratch.mit.edu under other terms and
use Scratch's artwork. So every starter here is our own project with our own characters, doing the same programming job;
all teacher and pupil text is our own; and lesson text never names another product (the `tc` field is the one exception).
Starters, answers and pictures: `lessons/builds/tc??/unit.mjs`; tests: `tests/unit-tc??.test.mjs`.
