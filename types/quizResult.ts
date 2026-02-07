import { Question } from './question';

export interface Answer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface QuizResult {
  questions: Question[];
  answers: Answer[];
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  correctRate: number;
}

