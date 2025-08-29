import quizCompletedImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions.js";

export default function Summary({ userAnswer, onRestart }) {
  const skippedCount = userAnswer.filter((answer) => answer === null).length;
  const correctCount = userAnswer.filter(
    (answer, index) => answer === QUESTIONS[index].answers[0]
  ).length;

  const skippedPercentage = Math.round(
    (skippedCount / userAnswer.length) * 100
  );
  const correctPercentage = Math.round(
    (correctCount / userAnswer.length) * 100
  );
  const wrongPercentage = 100 - skippedPercentage - correctPercentage;

  const score = (correctCount / userAnswer.length) * 100;

  let message = "";
  let color = "";

  if (score >= 80) {
    message = "🎉 Excellent! You're a React pro!";
    color = "#06592a";
  } else if (score >= 60) {
    message = "👏 Good job! Solid knowledge.";
    color = "#a58d2b";
  } else {
    message = "💡 Keep learning — you'll get there!";
    color = "#86103f";
  }

  return (
    <div id="summary">
      <img src={quizCompletedImg} alt="Trophy Icon" />
      <h2>Quiz Completed!</h2>
      <p
        style={{
          fontSize: "1.5rem",
          margin: "1rem 0",
          fontWeight: "bold",
          color: color,
          textAlign: "center",
        }}
      >
        {message}
      </p>

      <div id="summary-stats">
        <p>
          <span className="number">{skippedPercentage}%</span>
          <span className="text">skipped</span>
        </p>

        <p>
          <span className="number">{correctPercentage}%</span>
          <span className="text">answered correctly</span>
        </p>

        <p>
          <span className="number">{wrongPercentage}%</span>
          <span className="text">answered incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswer.map((answer, index) => {
          let cssClass = "user-answer";

          if (answer === null) {
            cssClass += " skipped";
          } else if (answer === QUESTIONS[index].answers[0]) {
            cssClass += " correct";
          } else {
            cssClass += " wrong";
          }

          return (
            <li key={index}>
              <h3>{index + 1}</h3>
              <p className="question">{QUESTIONS[index].text}</p>
              <p className={cssClass}>{answer ?? "Skipped"}</p>
            </li>
          );
        })}
      </ol>
      <button onClick={onRestart} className="restart-button">
        Restart Quiz
      </button>
    </div>
  );
}
