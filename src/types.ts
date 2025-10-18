export  interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  category: string;
}

export interface QuizState {
  currentQuestion: number;
  score: number;
  answers: number[];
  isComplete: boolean;
  timeLeft: number;
}
 