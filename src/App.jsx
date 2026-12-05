import { useEffect, useMemo, useState } from "react";

const TIME_PER_QUESTION = 20;

const QUESTIONS = [
  {
    question: "Which React hook stores state between renders?",
    options: ["useEffect", "useState", "useMemo", "useRef"],
    answer: 1,
    explanation: "useState returns the current value and a setter that survives re-renders."
  },
  {
    question: "What does the 'M' in MERN stand for?",
    options: ["MySQL", "MongoDB", "Mongoose", "Markdown"],
    answer: 1,
    explanation: "MERN is MongoDB, Express, React and Node.js."
  },
  {
    question: "Which Python keyword defines a function?",
    options: ["func", "define", "def", "lambda"],
    answer: 2,
    explanation: "def creates a named function; lambda creates an anonymous one."
  },
  {
    question: "In CSS, which property controls space inside an element's border?",
    options: ["margin", "padding", "gap", "outline"],
    answer: 1,
    explanation: "Padding is inside the border; margin is outside it."
  },
  {
    question: "What status code means 'Not Found'?",
    options: ["200", "301", "404", "500"],
    answer: 2,
    explanation: "404 tells the client the requested resource does not exist."
  },
  {
    question: "Which Git command creates a new branch and switches to it?",
    options: ["git branch", "git switch -c", "git merge", "git remote"],
    answer: 1,
    explanation: "git switch -c <name> creates and checks out a branch in one step."
  },
  {
    question: "What is the time complexity of binary search?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: 2,
    explanation: "Binary search halves the search space each step, giving O(log n)."
  },
  {
    question: "Which SQL clause filters grouped rows?",
    options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    answer: 1,
    explanation: "HAVING filters after GROUP BY; WHERE filters before grouping."
  },
  {
    question: "What does an HTTP POST request usually do?",
    options: ["Read data", "Create data", "Delete data", "Cache data"],
    answer: 1,
    explanation: "POST submits data to be processed, often creating a resource."
  },
  {
    question: "Which file tells Node.js about a project's dependencies?",
    options: ["index.html", "package.json", "tsconfig.json", ".env"],
    answer: 1,
    explanation: "package.json lists dependencies, scripts and project metadata."
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(TIME_PER_QUESTION);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = QUESTIONS[index];
  const picked = answers[index];

  const score = useMemo(
    () => answers.reduce((total, answer, i) => total + (answer === QUESTIONS[i].answer ? 1 : 0), 0),
    [answers]
  );

  useEffect(() => {
    if (finished || locked) return;
    if (secondsLeft <= 0) {
      setLocked(true);
      setAnswers((prev) => [...prev, null]);
      return;
    }
    const id = setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft, locked, finished]);

  function choose(optionIndex) {
    if (locked) return;
    setLocked(true);
    setAnswers((prev) => [...prev, optionIndex]);
  }

  function next() {
    if (index + 1 >= QUESTIONS.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setLocked(false);
    setSecondsLeft(TIME_PER_QUESTION);
  }

  function restart() {
    setIndex(0);
    setAnswers([]);
    setSecondsLeft(TIME_PER_QUESTION);
    setLocked(false);
    setFinished(false);
  }

  useEffect(() => {
    function onKey(event) {
      if (finished) return;
      if (!locked && ["1", "2", "3", "4"].includes(event.key)) {
        choose(Number(event.key) - 1);
      }
      if (locked && event.key === "Enter") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locked, finished, index]);

  if (finished) {
    const percent = Math.round((score / QUESTIONS.length) * 100);
    return (
      <main className="app">
        <section className="card">
          <p className="eyebrow">Result</p>
          <h1>{score} / {QUESTIONS.length}</h1>
          <p className="lead">
            You scored {percent}%. {percent >= 70 ? "Strong work." : "Keep practising and run it back."}
          </p>

          <div className="review">
            {QUESTIONS.map((item, i) => {
              const yourAnswer = answers[i];
              const correct = yourAnswer === item.answer;
              return (
                <details key={item.question} className={correct ? "review-item ok" : "review-item bad"}>
                  <summary>
                    <span>{correct ? "Correct" : "Missed"}</span>
                    {item.question}
                  </summary>
                  <p><strong>Your answer:</strong> {yourAnswer === null ? "No answer (time up)" : item.options[yourAnswer]}</p>
                  <p><strong>Correct answer:</strong> {item.options[item.answer]}</p>
                  <p className="muted">{item.explanation}</p>
                </details>
              );
            })}
          </div>

          <button className="primary" onClick={restart}>Try again</button>
        </section>
      </main>
    );
  }

  const progress = ((index + (locked ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <main className="app">
      <section className="card">
        <div className="topline">
          <span className="eyebrow">Question {index + 1} of {QUESTIONS.length}</span>
          <span className={secondsLeft <= 5 ? "timer danger" : "timer"}>{secondsLeft}s</span>
        </div>

        <div className="progress" aria-hidden="true">
          <div className="progress-fill" style={{ width: progress + "%" }} />
        </div>

        <h1>{question.question}</h1>

        <div className="options">
          {question.options.map((option, optionIndex) => {
            let className = "option";
            if (locked && optionIndex === question.answer) className += " correct";
            if (locked && optionIndex === picked && optionIndex !== question.answer) className += " wrong";
            return (
              <button
                key={option}
                className={className}
                onClick={() => choose(optionIndex)}
                disabled={locked}
              >
                <span className="key">{optionIndex + 1}</span>
                {option}
              </button>
            );
          })}
        </div>

        {locked && (
          <div className="feedback">
            <p>{picked === question.answer ? "Correct." : "Not quite."} {question.explanation}</p>
            <button className="primary" onClick={next}>
              {index + 1 === QUESTIONS.length ? "See results" : "Next question"}
            </button>
          </div>
        )}

        <p className="muted small">Keys 1-4 answer - Enter continues</p>
      </section>
    </main>
  );
}