# 開発ガイドライン

## コーディング規約

### TypeScript

- 型安全性を重視する
- `any` 型の使用は避ける
- インターフェースと型エイリアスを適切に使用する
- 関数の戻り値の型を明示する

```typescript
// ✅ Good
function calculateScore(questions: Question[], answers: Answer[]): number {
  // ...
}

// ❌ Bad
function calculateScore(questions: any, answers: any) {
  // ...
}
```

### React

- 関数コンポーネントを使用する
- カスタムフックでロジックを分離する
- Propsの型定義を必ず行う
- `useState`, `useEffect` などのフックを適切に使用する

```typescript
// ✅ Good
interface ButtonProps {
  children: React.ReactNode
  onClick: () => void
}

export const Button: React.FC<ButtonProps> = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>
}
```

### CSS Modules

- 各コンポーネントに専用のCSS Moduleファイルを作成
- クラス名はキャメルケースで記述
- グローバルスタイルは `globals.css` に記述
- CSS変数を使用してテーマを管理

```css
/* ✅ Good */
.button {
  padding: var(--spacing-unit);
  background-color: var(--color-primary);
}

/* ❌ Bad */
.btn {
  padding: 8px;
  background-color: #2c3e50;
}
```

## ファイル命名規則

### コンポーネント

- パスカルケース: `Button.tsx`, `QuestionCard.tsx`
- ディレクトリ名とファイル名を一致させる

```
components/
  Button/
    Button.tsx
    Button.module.css
```

### ユーティリティ関数

- キャメルケース: `shuffle.ts`, `calculateScore.ts`
- 1つのファイルに1つの主要な機能

### 型定義

- キャメルケース: `question.ts`, `quizConfig.ts`
- 関連する型は同じファイルにまとめる

## コンポーネント設計原則

### 単一責任の原則

各コンポーネントは1つの責任のみを持つ。

```typescript
// ✅ Good: ボタンコンポーネントはクリック処理のみ
export const Button: React.FC<ButtonProps> = ({ onClick, children }) => {
  return <button onClick={onClick}>{children}</button>
}

// ❌ Bad: 複数の責任を持つ
export const ComplexComponent = () => {
  // データ取得、状態管理、UI描画が混在
}
```

### 再利用性

共通のUI要素はコンポーネント化する。

### Props設計

- 必要なPropsのみを受け取る
- デフォルト値を設定する
- オプショナルなPropsは `?` で明示

```typescript
interface CardProps {
  title: string           // 必須
  description?: string    // オプション
  onClick?: () => void    // オプション
}
```

## 状態管理

### ローカル状態

コンポーネント内でのみ使用する状態は `useState` を使用。

```typescript
const [isOpen, setIsOpen] = useState(false)
```

### グローバル状態

複数の画面で共有する状態は Context API または URLパラメータを使用。

```typescript
// URLパラメータで状態を管理（推奨）
const searchParams = useSearchParams()
const config = parseConfig(searchParams)
```

## エラーハンドリング

### データ読み込み

```typescript
try {
  const questions = await loadQuestions()
} catch (error) {
  console.error('Failed to load questions:', error)
  // エラー画面を表示
}
```

### バリデーション

```typescript
function validateQuizConfig(config: QuizConfig): boolean {
  if (!config.questionCount || config.questionCount < 1) {
    return false
  }
  // その他のバリデーション
  return true
}
```

## パフォーマンス最適化

### メモ化

重い計算や再レンダリングを避けるために `useMemo`, `useCallback` を使用。

```typescript
const filteredQuestions = useMemo(() => {
  return filterQuestions(allQuestions, config)
}, [allQuestions, config])
```

### コード分割

大きなコンポーネントは動的インポートで分割。

```typescript
const ResultPage = dynamic(() => import('@/components/ResultPage'))
```

## テスト

### コンポーネントテスト

各コンポーネントの動作を確認する。

### ユニットテスト

ユーティリティ関数のテストを書く。

```typescript
describe('shuffle', () => {
  it('should shuffle array', () => {
    const array = [1, 2, 3, 4, 5]
    const shuffled = shuffle(array)
    expect(shuffled).not.toEqual(array)
    expect(shuffled.length).toBe(array.length)
  })
})
```

## Git運用

### コミットメッセージ

- 明確で簡潔に
- 変更内容を説明する

```
feat: クイズ画面の実装
fix: 正解判定のバグ修正
style: ボタンのスタイル調整
refactor: 問題データの読み込み処理をリファクタリング
```

### ブランチ戦略

- `main`: 本番環境
- `develop`: 開発環境
- `feature/*`: 機能追加
- `fix/*`: バグ修正

## デバッグ

### 開発ツール

- React DevTools
- Chrome DevTools
- TypeScriptの型チェック

### ログ

開発時のみコンソールログを出力。

```typescript
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data)
}
```

## ドキュメント

### コメント

複雑なロジックにはコメントを追加。

```typescript
// フィッシャー・イェーツのシャッフルアルゴリズムを使用
function shuffle<T>(array: T[]): T[] {
  // ...
}
```

### README

各コンポーネントやユーティリティ関数には簡潔な説明を追加。

## セキュリティ

### XSS対策

Reactの自動エスケープを活用。ユーザー入力は必ずサニタイズ。

### データ検証

外部データ（JSONファイルなど）の読み込み時は型チェックを行う。

## アクセシビリティ

### セマンティックHTML

適切なHTMLタグを使用。

```typescript
// ✅ Good
<button onClick={handleClick}>開始</button>

// ❌ Bad
<div onClick={handleClick}>開始</div>
```

### キーボード操作

キーボードで操作可能にする。

### ARIA属性

必要に応じてARIA属性を追加。

```typescript
<button 
  aria-label="クイズを開始"
  onClick={handleStart}
>
  開始
</button>
```

## 参考資料

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [CSS Modules](https://github.com/css-modules/css-modules)

