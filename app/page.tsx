'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout } from '@/components/common/Layout/Layout';
import { Card } from '@/components/common/Card/Card';
import { Button } from '@/components/common/Button/Button';
import { Dialog } from '@/components/common/Dialog/Dialog';
import { Select } from '@/components/settings/Select/Select';
import { QuizConfig } from '@/types/quizConfig';
import { getQuestionsByConfig, getCategories } from '@/lib/questions';
import styles from './page.module.css';

export default function Home() {
  const router = useRouter();
  const [config, setConfig] = useState<QuizConfig>({
    questionCount: 10,
    category: 'all',
    difficulty: 'beginner',
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const categories = getCategories();
  const categoryOptions = [
    { value: 'all', label: 'すべて' },
    ...categories.map((cat) => ({ value: cat, label: cat })),
  ];

  const questionCountOptions = [
    { value: '5', label: '5問' },
    { value: '10', label: '10問' },
    { value: '15', label: '15問' },
    { value: '20', label: '20問' },
    { value: '25', label: '25問' },
    { value: '30', label: '30問' },
  ];

  const difficultyOptions = [
    { value: 'beginner', label: '初級' },
    { value: 'intermediate', label: '中級' },
    { value: 'advanced', label: '上級' },
  ];

  const handleStartQuizClick = () => {
    // バリデーション: 問題が存在するか確認
    try {
      const questions = getQuestionsByConfig(config);
      if (questions.length === 0) {
        alert('選択した条件に該当する問題がありません。条件を変更してください。');
        return;
      }

      // ダイアログを表示
      setIsDialogOpen(true);
    } catch (error) {
      console.error('Failed to start quiz:', error);
      alert('クイズの開始に失敗しました。もう一度お試しください。');
    }
  };

  const handleConfirmQuiz = () => {
    // 問題数が取得可能な問題数より多い場合は調整
    const questions = getQuestionsByConfig(config);
    const actualQuestionCount = Math.min(questions.length, config.questionCount);

    // URLパラメータとして設定を渡す
    const params = new URLSearchParams({
      questionCount: actualQuestionCount.toString(),
      category: config.category,
      difficulty: config.difficulty,
    });

    setIsDialogOpen(false);
    router.push(`/quiz?${params.toString()}`);
  };

  const getConfigLabel = (key: keyof QuizConfig): string => {
    switch (key) {
      case 'questionCount':
        return `${config.questionCount}問`;
      case 'category':
        return config.category === 'all' ? 'すべて' : config.category;
      case 'difficulty':
        if (config.difficulty === 'beginner') return '初級';
        if (config.difficulty === 'intermediate') return '中級';
        if (config.difficulty === 'advanced') return '上級';
        return config.difficulty;
      default:
        return '';
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <Card className={`${styles.card} white`}>
          <h2 className={styles.title}>クイズ設定</h2>
          <div className={styles.settings}>
            <Select
              label="問題数"
              value={config.questionCount.toString()}
              options={questionCountOptions}
              onChange={(value) => setConfig({ ...config, questionCount: parseInt(value, 10) as 5 | 10 | 15 | 20 | 25 | 30 })}
            />
            <Select
              label="編（カテゴリー）"
              value={config.category}
              options={categoryOptions}
              onChange={(value) => setConfig({ ...config, category: value as any })}
            />
            <Select
              label="難易度"
              value={config.difficulty}
              options={difficultyOptions}
              onChange={(value) => setConfig({ ...config, difficulty: value as any })}
            />
          </div>
          <div className={styles.actions}>
            <Button onClick={handleStartQuizClick} fullWidth>
              クイズを開始
            </Button>
          </div>
        </Card>

        <Dialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onConfirm={handleConfirmQuiz}
          title="クイズ設定の確認"
          confirmText="問題へ進む"
          cancelText="戻る"
        >
          <div className={styles.dialogContent}>
            <div className={styles.configItem}>
              <strong>問題数:</strong> {getConfigLabel('questionCount')}
            </div>
            <div className={styles.configItem}>
              <strong>編（カテゴリー）:</strong> {getConfigLabel('category')}
            </div>
            <div className={styles.configItem}>
              <strong>難易度:</strong> {getConfigLabel('difficulty')}
            </div>
            <div className={styles.configItem}>
              <strong>出題方法:</strong> ランダム
            </div>
          </div>
        </Dialog>
      </div>
    </Layout>
  );
}
