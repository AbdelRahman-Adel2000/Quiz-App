import quizLogo from "../assets/quiz-logo.png";

export default function Header() {
  return (
    <header>
      <img src={quizLogo} alt="Quiz Logo" />
      <h1>Quiz App</h1>
      <p>Test your knowledge with our fun quizzes!</p>
    </header>
  );
}
