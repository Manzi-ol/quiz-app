# Quiz App

> Project #08 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

A timed multiple-choice quiz built with React and Vite. Ten questions, one score,
and a full answer review at the end.

## Features

- One question at a time with a 20-second timer per question
- Progress bar and live score
- Instant feedback after answering (correct answer highlighted)
- Keyboard shortcuts: `1`-`4` to answer, `Enter` for the next question
- Final review with your answer, the correct answer and an explanation
- Restart without reloading

## Run it

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

```
src/
  App.jsx      quiz state machine and UI
  main.jsx     React entry point
  styles.css   layout and themes
```

## Add your own questions

Edit the `QUESTIONS` array in `src/App.jsx`:

```js
{
  question: "What does HTML stand for?",
  options: ["HyperText Markup Language", "..."],
  answer: 0,
  explanation: "HTML describes the structure of web pages."
}
```

`answer` is the zero-based index of the correct option.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 1: Foundations.