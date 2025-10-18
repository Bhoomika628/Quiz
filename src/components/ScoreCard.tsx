import  { Award, RefreshCw, Star } from 'lucide-react';

interface ScoreCardProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ScoreCard({ score, totalQuestions, onRestart }: ScoreCardProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600', bg: 'bg-green-50' };
    if (percentage >= 80) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-50' };
    if (percentage >= 70) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (percentage >= 60) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { grade: 'D', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const { grade, color, bg } = getGrade();

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${bg} mb-4`}>
        <Award className={`w-8 h-8 ${color}`} />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
      
      <div className="mb-6">
        <div className="text-4xl font-bold text-gray-800 mb-2">
          {score}/{totalQuestions}
        </div>
        <div className={`text-2xl font-semibold ${color} mb-2`}>
          {percentage}% - Grade {grade}
        </div>
        <div className="flex justify-center items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < Math.floor((score / totalQuestions) * 5)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mx-auto"
      >
        <RefreshCw size={20} />
        Try Again
      </button>
    </div>
  );
}
 