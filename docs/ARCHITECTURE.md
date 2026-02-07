# アーキテクチャ設計書

## システム概要

ハンター×ハンタークイズアプリは、Next.js（App Router）を使用したクライアントサイドのみで動作するSPA（Single Page Application）です。

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: CSS Modules + カスタムCSS
- **データ管理**: JSONファイル（フロントエンド完結）
- **デプロイ**: Vercel

## ディレクトリ構造

```
hxhquestion/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # ルートレイアウト
│   ├── page.tsx                 # 設定画面（トップページ）
│   ├── quiz/
│   │   └── page.tsx             # クイズ画面
│   ├── result/
│   │   └── page.tsx             # 結果画面
│   └── globals.css              # グローバルスタイル
│
├── components/                   # Reactコンポーネント
│   ├── common/                  # 共通コンポーネント
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.module.css
│   │   ├── Card/
│   │   │   ├── Card.tsx
│   │   │   └── Card.module.css
│   │   └── ProgressBar/
│   │       ├── ProgressBar.tsx
│   │       └── ProgressBar.module.css
│   │
│   ├── quiz/                    # クイズ関連コンポーネント
│   │   ├── QuestionCard/
│   │   ├── ChoiceButton/
│   │   └── FeedbackMark/
│   │
│   └── settings/                # 設定画面関連コンポーネント
│       ├── QuizTypeSelector/
│       ├── QuestionCountSelector/
│       ├── CategorySelector/
│       ├── DifficultySelector/
│       └── StartButton/
│
├── data/                         # データファイル
│   └── questions.json           # 問題データ
│
├── lib/                          # ユーティリティ関数
│   ├── questions.ts             # 問題データの読み込み・フィルタリング
│   ├── shuffle.ts               # シャッフル関数
│   └── calculateScore.ts        # スコア計算
│
├── types/                        # TypeScript型定義
│   ├── question.ts              # 問題データの型
│   ├── quizConfig.ts            # クイズ設定の型
│   └── quizResult.ts            # クイズ結果の型
│
└── styles/                       # グローバルスタイル
    ├── variables.css            # CSS変数（カラーパレットなど）
    └── animations.css           # アニメーション定義
```

## 画面フロー

```
設定画面 (/)
    ↓ [クイズ開始]
クイズ画面 (/quiz)
    ↓ [全問回答完了]
結果画面 (/result)
    ↓ [もう一度挑戦] → クイズ画面 (/quiz)
    ↓ [トップに戻る] → 設定画面 (/)
```

## データフロー

### 1. 設定画面 → クイズ画面

```typescript
// 設定画面でユーザーが選択した設定
const quizConfig: QuizConfig = {
  quizType: 'multiple-choice' | 'true-false',
  questionCount: 10 | 20 | 30,
  category: 'ハンター試験編' | 'ヨークシン編' | ...,
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  randomMode: boolean
}

// URLパラメータまたは状態管理でクイズ画面に渡す
// または、クライアントサイドの状態管理（Context API等）を使用
```

### 2. クイズ画面での処理

```typescript
// 1. 問題データの読み込み
const allQuestions = loadQuestions()

// 2. 設定に基づいてフィルタリング
const filteredQuestions = filterQuestions(allQuestions, quizConfig)

// 3. シャッフル
const shuffledQuestions = shuffle(filteredQuestions)

// 4. 指定された問題数まで取得
const selectedQuestions = shuffledQuestions.slice(0, quizConfig.questionCount)

// 5. クイズ実行
const answers: Answer[] = []
// ユーザーが回答するたびに answers に追加

// 6. 結果画面に渡すデータ
const result: QuizResult = {
  questions: selectedQuestions,
  answers: answers,
  score: calculateScore(selectedQuestions, answers)
}
```

## 状態管理

### クライアントサイドの状態管理

Next.js App Routerでは、以下の方法で状態を管理します：

1. **URLパラメータ（推奨）**
   - クイズ設定をURLパラメータとして渡す
   - ブラウザの戻る/進むボタンに対応

2. **Context API**
   - クイズの進行状況を管理
   - 複数画面で共有する必要がある場合

3. **Local State（useState）**
   - 各画面内でのみ使用する状態

### 推奨アプローチ

```typescript
// app/quiz/page.tsx
'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function QuizPage() {
  const searchParams = useSearchParams()
  const quizConfig = parseConfigFromParams(searchParams)
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  // ...
}
```

## コンポーネント設計

### コンポーネントの責務

1. **共通コンポーネント（components/common/）**
   - 再利用可能なUIコンポーネント
   - プロジェクト全体で使用

2. **機能コンポーネント（components/quiz/, components/settings/）**
   - 特定の機能に特化したコンポーネント
   - 画面固有のロジックを含む

3. **ページコンポーネント（app/）**
   - 画面全体のレイアウトとルーティング
   - データ取得と状態管理の統合

### コンポーネントの例

```typescript
// components/common/Button/Button.tsx
interface ButtonProps {
  children: React.ReactNode
  onClick: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false 
}) => {
  return (
    <button 
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
```

## スタイリング戦略

### CSS Modules

各コンポーネントに専用のCSS Moduleファイルを作成：

```typescript
// components/Button/Button.module.css
.button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.primary {
  background-color: var(--color-primary);
  color: white;
}

.secondary {
  background-color: var(--color-secondary);
  color: var(--color-text);
}
```

### CSS変数

グローバルなCSS変数でテーマを管理：

```css
/* styles/variables.css */
:root {
  /* カラーパレット */
  --color-primary: #2c3e50;
  --color-secondary: #ecf0f1;
  --color-success: #a8e6cf; /* 薄い黄緑色 */
  --color-error: #ff6b6b; /* 赤色 */
  
  /* その他の変数 */
  --spacing-unit: 8px;
  --border-radius: 8px;
  --transition-duration: 0.3s;
}
```

## パフォーマンス最適化

1. **コード分割**
   - Next.jsの自動コード分割を活用
   - 動的インポートで必要に応じて分割

2. **画像最適化**
   - Next.jsのImageコンポーネントを使用（必要に応じて）

3. **バンドルサイズ**
   - UIライブラリを使用しないことで軽量化
   - 不要な依存関係の削除

## セキュリティ

- クライアントサイドのみで動作（サーバーサイドの脆弱性なし）
- 問題データはJSONファイルとして管理（外部API不要）
- XSS対策：Reactの自動エスケープを活用

## デプロイ

### Vercelへのデプロイ

1. GitHubリポジトリにプッシュ
2. Vercelでプロジェクトをインポート
3. 自動デプロイが設定される

### 環境変数

現在、環境変数は不要（フロントエンド完結）

## 今後の拡張性

将来的に追加可能な機能：

- バックエンドAPIの追加
- データベース連携
- ユーザー認証
- ランキング機能
- 進捗保存機能

これらの機能を追加する際は、このアーキテクチャを拡張する形で実装します。

