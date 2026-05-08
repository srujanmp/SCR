import './App.css';
import { useEffect, useState } from 'react';
import UnitSelector from './components/UnitSelector';
import QuizScreen from './components/QuizScreen';
import { questionsData } from './data/questions';

const SECS_STORAGE_KEY = 'quizWaitSecs';

export default function App() {
  const [secs, setSecs] = useState(() => {
    if (typeof window === 'undefined') return 3;
    const savedValue = Number(window.localStorage.getItem(SECS_STORAGE_KEY));
    if (Number.isFinite(savedValue) && savedValue >= 1 && savedValue <= 30) {
      return savedValue;
    }
    return 3;
  });
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(SECS_STORAGE_KEY, String(secs));
  }, [secs]);

  const units = [
    { id: 'unit1', name: 'Unit 1 (MSE-I)', count: questionsData.unit1.length },
    { id: 'unit2', name: 'Unit 2 (MSE-II)', count: questionsData.unit2.length },
    { id: 'unit3', name: 'Unit 3', count: questionsData.unit3.length },
  ];

  const currentQuestions = selectedUnit ? questionsData[selectedUnit] : [];
  const currentQuestion = currentQuestions[currentQuestionIndex];

  const handleSelectUnit = (unitId) => {
    setSelectedUnit(unitId);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizComplete(false);
  };

  const handleSelectAnswer = (option) => {
    if (answered) return;
    
    setSelectedAnswer(option);
    setAnswered(true);

    if (option === currentQuestion.correctAnswer) {
      setScore((previousScore) => previousScore + 1);
    }

    // Auto-advance after the user-defined wait time.
    setTimeout(() => {
      if (currentQuestionIndex + 1 < currentQuestions.length) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setAnswered(false);
      } else {
        setQuizComplete(true);
      }
    }, secs * 1000);
  };

  const handleSecsChange = (event) => {
    const nextValue = Number(event.target.value);

    if (!Number.isFinite(nextValue)) return;

    const clampedValue = Math.min(30, Math.max(1, nextValue));
    setSecs(clampedValue);
  };

  const handleRestart = () => {
    setSelectedUnit(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setQuizComplete(false);
  };

  const pageContent = !selectedUnit ? (
    <UnitSelector units={units} onSelectUnit={handleSelectUnit} />
  ) : quizComplete ? (
    <div className="completion-screen">
      <h1>Quiz Complete!</h1>
      <div className="score-display">
        <h2>Your Score</h2>
        <p className="score">{score} / {currentQuestions.length}</p>
        <p className="percentage">{((score / currentQuestions.length) * 100).toFixed(1)}%</p>
      </div>
      <button onClick={handleRestart} className="btn btn-restart">
        Select Another Unit
      </button>
    </div>
  ) : (
    <QuizScreen
      question={currentQuestion}
      currentQuestionNumber={currentQuestionIndex + 1}
      totalQuestions={currentQuestions.length}
      selectedAnswer={selectedAnswer}
      answered={answered}
      correctAnswer={currentQuestion?.correctAnswer}
      onSelectAnswer={handleSelectAnswer}
      score={score}
      unitName={units.find(u => u.id === selectedUnit)?.name}
      waitSeconds={secs}
    />
  );

  return (
    <div className="app-container">
      {pageContent}
      <div className="secs-footer">
        <label htmlFor="secs-input">secs</label>
        <input
          id="secs-input"
          type="number"
          min="1"
          max="30"
          step="1"
          value={secs}
          onChange={handleSecsChange}
          aria-label="Seconds to wait before auto-advancing"
        />
      </div>
    </div>
  );
}
