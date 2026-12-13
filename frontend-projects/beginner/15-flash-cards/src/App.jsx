import { useState } from "react";
import { cards } from "./cards";
import "./App.css";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const total = cards.length;
  const card = cards[currentIndex];
  const percent = Math.round(((currentIndex + 1) / total) * 100);

  function goPrev() {
    if (currentIndex === 0) return;
    setCurrentIndex(currentIndex - 1);
    setShowAnswer(false);
  }

  function goNext() {
    if (currentIndex === total - 1) return;
    setCurrentIndex(currentIndex + 1);
    setShowAnswer(false);
  }

  function toggleAnswer() {
    setShowAnswer(!showAnswer);
  }

  return (
    <main className="app">
      <h1>Flash Cards</h1>

      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Flash card progress"
      >
        <div className="progress-side">
          <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
          />
          <span className="progress-percent">{percent}%</span>
        </div>
        <span className="progress-count">
          {currentIndex + 1} of {total}
        </span>
      </div>
      <div className="panel">
        <section className="card" aria-live="polite">
          <p className={`card-text ${showAnswer ? "is-answer" : "is-question"}`}>
            {showAnswer ? card.answer : card.question}
          </p>
        </section>

        <div className="controls">
          <button type="button" onClick={goPrev} disabled={currentIndex === 0}>
            &lt; Previous
          </button>
          <button type="button" className="toggle" onClick={toggleAnswer}>
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex === total - 1}
          >
            Next &gt;
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;