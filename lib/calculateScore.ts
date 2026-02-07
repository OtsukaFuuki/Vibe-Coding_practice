import { Question } from '@/types/question';
import { Answer, QuizResult } from '@/types/quizResult';

/**
 * スコアを計算する
 */
export function calculateScore(
  questions: Question[],
  answers: Answer[]
): QuizResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;

  answers.forEach((answer) => {
    if (answer.isCorrect) {
      correctCount++;
    } else {
      incorrectCount++;
    }
  });

  const correctRate =
    totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;

  return {
    questions,
    answers,
    score: correctCount,
    totalQuestions,
    correctCount,
    incorrectCount,
    correctRate: Math.round(correctRate * 10) / 10, // 小数点第1位まで
  };
}

/**
 * 問題に対する回答が正解かどうかを判定する
 */
export function checkAnswer(
  question: Question,
  selectedAnswer: number
): boolean {
  return question.correctAnswer === selectedAnswer;
}

