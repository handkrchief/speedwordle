# Speed Wordle 🕐

## Overview

**Speed Wordle** is a fast-paced word guessing game inspired by the popular game Wordle. Players have 60 seconds to guess as many 5-letter words as possible. Each correct guess earns points, and players receive color-coded feedback on letter placement and correctness.

This project was created as part of a class assignment to demonstrate frontend development using JavaScript, jQuery, and HTML/CSS.

---

## Features

- Countdown timer (60 seconds)
- Instant feedback for each guess
  - 🟩 Green: Correct letter, correct position
  - 🟨 Yellow: Correct letter, wrong position
  - ⬛ Gray: Incorrect letter
- Score tracking for multiple rounds
- Styled using [Bootswatch Sketchy](https://bootswatch.com/sketchy/)
- Keyboard + click input support
- Responsive and minimal design

---

## How to Play

1. Open `index.html` in a web browser (Live Server in VS Code works great).
2. Enter a 5-letter word and press Enter.
3. Continue guessing until the timer runs out.
4. Your score increases with each correct word.

---

## Notes

- The word list is predefined and contained in the JavaScript file.
- Invalid or non-5-letter guesses trigger an error alert.
- This game is designed for local use only and does not require any backend or deployment setup.

---

## License

This project is for academic and demonstration purposes only. It is not licensed for reuse or distribution.
