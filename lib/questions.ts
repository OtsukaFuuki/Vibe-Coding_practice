import { Question, Difficulty, Category } from '@/types/question';
import { QuizConfig } from '@/types/quizConfig';
import questionsData from '@/data/questions.json';
import { shuffle } from './shuffle';

/**
 * 問題データを読み込む
 */
export function loadQuestions(): Question[] {
  const data = questionsData as { questions: Question[] };
  return data.questions;
}

/**
 * クイズ設定に基づいて問題をフィルタリング・取得する
 * 常に4択問題のみ、常にランダムで出題
 */
export function getQuestionsByConfig(config: QuizConfig): Question[] {
  let questions = loadQuestions();

  // 4択問題のみにフィルタリング
  questions = questions.filter((q) => q.choices.length === 4);

  // カテゴリーでフィルタリング
  if (config.category && config.category !== 'all') {
    questions = questions.filter((q) => q.category === config.category);
  }

  // 難易度でフィルタリング
  questions = questions.filter((q) => q.difficulty === config.difficulty);

  // 常にランダムでシャッフル
  questions = shuffle(questions);

  // 問題数を制限
  if (config.questionCount) {
    questions = questions.slice(0, config.questionCount);
  }

  return questions;
}

/**
 * カテゴリー一覧を取得
 */
export function getCategories(): Category[] {
  const questions = loadQuestions();
  const categories = new Set<Category>();
  questions.forEach((q) => categories.add(q.category));
  return Array.from(categories);
}

/**
 * 難易度一覧を取得
 */
export function getDifficulties(): Difficulty[] {
  return ['beginner', 'intermediate', 'advanced'];
}

