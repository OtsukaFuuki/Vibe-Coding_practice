# データ構造定義書

## 問題データの構造

### JSONファイル形式

問題データは `data/questions.json` に保存されます。

### ルート構造

```json
{
  "questions": [
    {
      "id": "string",
      "question": "string",
      "choices": ["string", "string", "string", "string"],
      "correctAnswer": 0,
      "difficulty": "beginner" | "intermediate" | "advanced",
      "category": "string",
      "explanation": "string",
      "tags": {
        "characters": ["string"],
        "abilities": ["string"]
      }
    }
  ]
}
```

## フィールド詳細

### Question オブジェクト

| フィールド名 | 型 | 必須 | 説明 |
|------------|-----|------|------|
| `id` | `string` | ✅ | 問題の一意な識別子（例: "q001", "hunter-exam-001"） |
| `question` | `string` | ✅ | 問題文 |
| `choices` | `string[]` | ✅ | 選択肢の配列<br>- 4択の場合: 4つの要素<br>- ○×の場合: 2つの要素（["○", "×"] または ["はい", "いいえ"]） |
| `correctAnswer` | `number` | ✅ | 正解のインデックス（0始まり）<br>- `choices[correctAnswer]` が正解 |
| `difficulty` | `"beginner" \| "intermediate" \| "advanced"` | ✅ | 難易度<br>- `beginner`: 初級<br>- `intermediate`: 中級<br>- `advanced`: 上級 |
| `category` | `string` | ✅ | 編（カテゴリー）<br>- "ハンター試験編"<br>- "ヨークシン編"<br>- "グリードアイランド編"<br>- "キメラアント編"<br>- "暗黒大陸編"<br>- その他 |
| `explanation` | `string` | ✅ | 解説文（結果画面で表示） |
| `tags` | `object` | ❌ | タグ情報（オプション） |
| `tags.characters` | `string[]` | ❌ | 関連キャラクター名の配列 |
| `tags.abilities` | `string[]` | ❌ | 関連能力（ネン）名の配列 |

## TypeScript型定義

```typescript
// types/question.ts

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type Category = 
  | 'ハンター試験編'
  | 'ヨークシン編'
  | 'グリードアイランド編'
  | 'キメラアント編'
  | '暗黒大陸編'
  | 'その他'

export interface QuestionTags {
  characters?: string[]
  abilities?: string[]
}

export interface Question {
  id: string
  question: string
  choices: string[]
  correctAnswer: number
  difficulty: Difficulty
  category: Category
  explanation: string
  tags?: QuestionTags
}

export interface QuestionsData {
  questions: Question[]
}
```

## データ例

### 4択問題の例

```json
{
  "id": "q001",
  "question": "ゴンの父親の名前は？",
  "choices": [
    "ジン・フリークス",
    "キルア・ゾルディック",
    "クラピカ",
    "レオリオ"
  ],
  "correctAnswer": 0,
  "difficulty": "beginner",
  "category": "ハンター試験編",
  "explanation": "ゴンの父親はジン・フリークスです。ゴンはハンター試験を受ける目的の一つとして、父親に会うことを目指していました。",
  "tags": {
    "characters": ["ゴン", "ジン・フリークス"]
  }
}
```

### ○×問題の例

```json
{
  "id": "q002",
  "question": "ネンは生命エネルギーである。",
  "choices": [
    "○",
    "×"
  ],
  "correctAnswer": 0,
  "difficulty": "beginner",
  "category": "ハンター試験編",
  "explanation": "ネン（念）は生命エネルギーであり、ハンター×ハンターの世界における超能力の基礎となる概念です。",
  "tags": {
    "abilities": ["ネン"]
  }
}
```

### 中級問題の例

```json
{
  "id": "q003",
  "question": "キルアが使用するネンの系統は？",
  "choices": [
    "変化系",
    "操作系",
    "放出系",
    "具現化系"
  ],
  "correctAnswer": 0,
  "difficulty": "intermediate",
  "category": "ヨークシン編",
  "explanation": "キルアは変化系のネン使いです。電気を操る能力「神速」を使用します。",
  "tags": {
    "characters": ["キルア"],
    "abilities": ["ネン", "変化系", "神速"]
  }
}
```

### 上級問題の例

```json
{
  "id": "q004",
  "question": "グリードアイランドで、ゴンが最初に取得したカードの名前は？",
  "choices": [
    "同行",
    "磁力",
    "一坪の海岸線",
    "リターン"
  ],
  "correctAnswer": 1,
  "difficulty": "advanced",
  "category": "グリードアイランド編",
  "explanation": "ゴンが最初に取得したカードは「磁力」です。このカードは特定の人物の元へ瞬間移動できるカードです。",
  "tags": {
    "characters": ["ゴン"],
    "abilities": ["グリードアイランド"]
  }
}
```

## データ管理のベストプラクティス

### IDの命名規則

- 一意であること
- 読みやすい形式（例: `hunter-exam-001`, `yorknew-char-001`）
- カテゴリーや難易度を含めても良い

### 問題文の書き方

- 明確で簡潔に
- ネタバレを避ける（必要に応じて）
- 選択肢と整合性があること

### 選択肢の順序

- 正解の位置をランダムにする（偏りを避ける）
- 選択肢の長さを揃える（可能な限り）

### 解説の書き方

- 簡潔で分かりやすく
- 関連情報を含める
- ネタバレに注意

## データのフィルタリング

### フィルタリング条件

```typescript
interface FilterOptions {
  category?: Category | 'all'
  difficulty?: Difficulty | 'all'
  quizType?: 'multiple-choice' | 'true-false' | 'all'
}

function filterQuestions(
  questions: Question[],
  options: FilterOptions
): Question[] {
  return questions.filter(q => {
    // カテゴリーでフィルタ
    if (options.category && options.category !== 'all') {
      if (q.category !== options.category) return false
    }
    
    // 難易度でフィルタ
    if (options.difficulty && options.difficulty !== 'all') {
      if (q.difficulty !== options.difficulty) return false
    }
    
    // クイズ形式でフィルタ
    if (options.quizType && options.quizType !== 'all') {
      if (options.quizType === 'true-false' && q.choices.length !== 2) {
        return false
      }
      if (options.quizType === 'multiple-choice' && q.choices.length !== 4) {
        return false
      }
    }
    
    return true
  })
}
```

## データのシャッフル

```typescript
// lib/shuffle.ts
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
```

## データの読み込み

```typescript
// lib/questions.ts
import questionsData from '@/data/questions.json'
import { Question, QuestionsData } from '@/types/question'

export function loadQuestions(): Question[] {
  const data = questionsData as QuestionsData
  return data.questions
}

export function getQuestionsByConfig(
  category?: string,
  difficulty?: string,
  quizType?: string,
  count?: number
): Question[] {
  let questions = loadQuestions()
  
  // フィルタリング
  if (category && category !== 'all') {
    questions = questions.filter(q => q.category === category)
  }
  
  if (difficulty && difficulty !== 'all') {
    questions = questions.filter(q => q.difficulty === difficulty)
  }
  
  if (quizType) {
    const expectedLength = quizType === 'true-false' ? 2 : 4
    questions = questions.filter(q => q.choices.length === expectedLength)
  }
  
  // シャッフル
  questions = shuffle(questions)
  
  // 問題数を制限
  if (count) {
    questions = questions.slice(0, count)
  }
  
  return questions
}
```

## データの拡張

将来的に追加可能なフィールド：

- `imageUrl`: 問題に関連する画像URL
- `hint`: ヒント文（現在は未使用）
- `source`: 出典（漫画の巻数、アニメの話数など）
- `createdAt`: 作成日時
- `updatedAt`: 更新日時

これらのフィールドを追加する場合は、型定義も更新してください。

