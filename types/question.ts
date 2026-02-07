export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Category =
  | 'ハンター試験編'
  | 'ヨークシン編'
  | 'グリードアイランド編'
  | 'キメラアント編'
  | '暗黒大陸編'
  | 'その他';

export interface QuestionTags {
  characters?: string[];
  abilities?: string[];
}

export interface Question {
  id: string;
  question: string;
  choices: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  category: Category;
  explanation: string;
  imageUrl?: string; // 問題画像のURL
  tags?: QuestionTags;
}

export interface QuestionsData {
  questions: Question[];
}

