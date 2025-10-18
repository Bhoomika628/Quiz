import  { useState, useEffect } from 'react';
import { questions } from './data/questions';
import { QuizState } from './types';
import QuizCard from './components/QuizCard';
import ScoreCard from './components/ScoreCard';
import { Play, ArrowRight } from 'lucide-react';

export default function App() {
  const [quiz, setQuiz] = useState<QuizState>({
    currentQuestion: 0,
    score: 0,
    answers: [],
    isComplete: false,
    timeLeft: 300 // 5 minutes
  });
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (!showWelcome && !quiz.isComplete && quiz.timeLeft > 0) {
      const timer = setInterval(() => {
        setQuiz(prev => {
          if (prev.timeLeft <= 1) {
            return { ...prev, timeLeft: 0, isComplete: true };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showWelcome, quiz.isComplete, quiz.timeLeft]);

  const startQuiz = () => {
    setShowWelcome(false);
    setQuiz({
      currentQuestion: 0,
      score: 0,
      answers: [],
      isComplete: false,
      timeLeft: 300
    });
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...quiz.answers, selectedAnswer];
    const newScore = selectedAnswer === questions[quiz.currentQuestion].correct 
      ? quiz.score + 1 
      : quiz.score;

    if (quiz.currentQuestion + 1 >= questions.length) {
      setQuiz(prev => ({
        ...prev,
        score: newScore,
        answers: newAnswers,
        isComplete: true
      }));
    } else {
      setQuiz(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        score: newScore,
        answers: newAnswers
      }));
      setSelectedAnswer(null);
    }
  };

  const restartQuiz = () => {
    setShowWelcome(true);
    setSelectedAnswer(null);
  };

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg w-full text-center">
          <img 
            src="https://images.unsplash.com/photo-1581726690015-c9861fa5057f?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwyfHxxdWl6JTIwZWR1Y2F0aW9uJTIwbGVhcm5pbmclMjBzdHVkZW50c3xlbnwwfHx8fDE3NjA3Njg2MDJ8MA&ixlib=rb-4.1.0&fit=fillmax&h=600&w=1200"
            alt="Students in classroom"
            className="w-full h-48 object-cover rounded-lg mb-6"
          />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Interactive Quiz</h1>
          <p className="text-gray-600 mb-6">
            Test your knowledge across multiple subjects. You'll have 5 minutes to answer {questions.length} questions.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="font-semibold text-blue-800">{questions.length}</div>
              <div className="text-blue-600">Questions</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="font-semibold text-green-800">5:00</div>
              <div className="text-green-600">Time Limit</div>
            </div>
          </div>
          <button
            onClick={startQuiz}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mx-auto"
          >
            <Play size={20} />
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (quiz.isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <ScoreCard 
          score={quiz.score}
          totalQuestions={questions.length}
          onRestart={restartQuiz}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <QuizCard
        question={questions[quiz.currentQuestion]}
        currentIndex={quiz.currentQuestion}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswer}
        timeLeft={quiz.timeLeft}
        onAnswerSelect={handleAnswerSelect}
      />
      
      <div className="mt-6 flex justify-end max-w-2xl w-full">
        <button
          onClick={handleNextQuestion}
          disabled={selectedAnswer === null}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
            selectedAnswer === null
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {quiz.currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
 