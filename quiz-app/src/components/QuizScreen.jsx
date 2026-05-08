export default function QuizScreen({
  question,
  currentQuestionNumber,
  totalQuestions,
  selectedAnswer,
  answered,
  correctAnswer,
  onSelectAnswer,
  score,
  unitName,
  waitSeconds,
}) {
  const progressPercentage = (currentQuestionNumber / totalQuestions) * 100;

  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <div>
          <h2>{unitName}</h2>
          <p className="question-number">
            Question {currentQuestionNumber} of {totalQuestions}
          </p>
        </div>
        <div className="progress-info">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <span className="score-badge">Score: {score}</span>
        </div>
      </div>

      <div className="question-text">{question.question}</div>

      <div className="options-container">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === correctAnswer;
          const isIncorrect = isSelected && !isCorrect;

          let className = 'option';
          if (answered) {
            if (isCorrect) className += ' correct';
            if (isIncorrect) className += ' incorrect';
          }

          return (
            <div
              key={index}
              className={className}
              onClick={() => onSelectAnswer(option)}
            >
              <div className="option-text">
                <span className="option-label">{option.split(')')[0]})</span>
                <span>{option.split(')')[1]?.trim()}</span>
              </div>
              {answered && isCorrect && (
                <span className="answer-badge">✓ Correct</span>
              )}
              {answered && isIncorrect && (
                <span className="answer-badge incorrect">✗ Wrong</span>
              )}
            </div>
          );
        })}
      </div>

      {answered && (
        <div className="next-up">
          <p>⏱️ Next question in {waitSeconds} seconds...</p>
        </div>
      )}
    </div>
  );
}
