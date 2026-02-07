import { Category, Difficulty } from './question';

export type QuestionCount = 5 | 10 | 15 | 20 | 25 | 30;

export interface QuizConfig {
  questionCount: QuestionCount;
  category: Category | 'all';
  difficulty: Difficulty;
}

