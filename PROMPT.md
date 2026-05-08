# Build Prompt: SCR Quiz Website (From Scratch)

Build a complete React quiz website from scratch using Vite and JavaScript. The app must be production-ready, mobile-friendly, visually polished, and fully functional with all quiz logic.

## Tech Stack

- React with Vite
- JavaScript (not TypeScript)
- CSS (single theme file is fine)
- No backend required

## Source Data

Use these three source files as the question bank:

- questions-SCR1-MSE-I-20250906-1241.txt
- questions-SCR1-MSE-II-20250906-1242.txt
- questions-SCR1-Unit-III-20250906-1242.txt

Treat units as:

- Unit 1 = MSE-I
- Unit 2 = MSE-II
- Unit 3 = Unit-III

All questions from all three files must be included with no omissions.

## Data Parsing Rules

Implement a parser that reads plain-text blocks in this format:

- Question text (can be long)
- A) option
- B) option
- C) option
- D) option
- ANSWER: X

Requirements:

- Parse every question into a normalized object:
	- question: string
	- options: array of 4 strings
	- correctAnswer: string (must match one of the option strings exactly)
- Convert ANSWER letter (A/B/C/D) into the actual full option text.
- Handle odd punctuation, smart quotes, extra spaces, and multiline question text robustly.
- Ensure final counts are exactly:
	- Unit 1: 114 questions
	- Unit 2: 102 questions
	- Unit 3: 26 questions
	- Total: 242 questions

## Core Functional Features

### 1) Unit Selection Screen

- Show 3 selectable unit cards:
	- Unit 1 (MSE-I)
	- Unit 2 (MSE-II)
	- Unit 3
- Display question count on each unit card.
- On click, start that unit quiz from question 1.

### 2) Quiz Screen

- Show one question at a time.
- Show all 4 options.
- Show progress text: Question X of Y.
- Show visual progress bar.
- Show current score badge.

### 3) Option Shuffling

- Shuffle options for each question so correct answer is not always first.
- Correctness must remain accurate after shuffle.
- Shuffle independently per question.

### 4) Answer Interaction and Feedback

When user clicks an option:

- Lock further selection for that question.
- If correct:
	- highlight selected option as correct (green style)
	- show a clear "Correct" badge/icon
	- increment score
- If wrong:
	- highlight selected option as wrong (red style)
	- also highlight actual correct option as correct (green)
	- show both wrong and correct badges/icons
	- do not increment score

### 5) Auto-Advance Timer

- After an answer is selected, show message: "Next question in 3 seconds..."
- Auto-advance after 3 seconds.
- Continue until last question.

### 6) Completion Screen

- Show "Quiz Complete" state.
- Display:
	- final score
	- total questions
	- percentage
- Provide button to return and select another unit.

## UI/UX Requirements

Design must not look generic or template-like. Make it feel intentional and modern.

### Theme

- Use a very dark theme.
- Use rich layered backgrounds (gradients, subtle glows, atmosphere), not flat colors.
- Ensure strong contrast and readability.

### Visual Quality

- Mobile-first responsive design.
- Cards and panels with clean depth and hierarchy.
- Distinct styling for:
	- normal option
	- hover option
	- correct option
	- incorrect option
- Clear visual states for score, progress, and feedback badges.

### Typography

- Use purposeful fonts (not default browser look).
- Strong heading style + readable body style.

### Animation

Add tasteful, meaningful animations:

- card/screen entrance animation
- option hover movement
- answer badge pop/reveal
- smooth progress updates

Keep motion subtle and clean, not noisy.

## Accessibility and Usability

- Touch-friendly targets on mobile.
- Keyboard-friendly interactions where practical.
- Maintain legibility across small screens.
- Avoid cramped spacing on phones.

## Suggested File Structure

- src/App.jsx
- src/App.css
- src/components/UnitSelector.jsx
- src/components/QuizScreen.jsx
- src/data/questions.js
- src/main.jsx

## Logic Constraints

- Preserve the exact question text and option text from source files.
- Do not alter quiz content semantics.
- Do not skip malformed-looking lines unless impossible to parse.
- Prevent score race conditions on rapid clicks.

## Acceptance Criteria (Must Pass)

1. App runs with npm install and npm run dev.
2. Unit selection works for all 3 units.
3. Question counts are 114, 102, 26 (total 242).
4. Options are shuffled and correct answer detection remains accurate.
5. Correct and wrong answer highlighting works exactly as specified.
6. Auto-advance happens after 3 seconds.
7. Completion screen shows correct score and percentage.
8. Dark mobile-friendly UI looks polished on phone and desktop.

## Final Output Expectation

Deliver complete source code implementing everything above so another developer can clone, run, and use the quiz app immediately without additional setup.