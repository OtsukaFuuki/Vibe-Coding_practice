'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Layout } from '@/components/common/Layout/Layout';
import { Card } from '@/components/common/Card/Card';
import { Button } from '@/components/common/Button/Button';
import { WrongQuestionList } from '@/components/result/WrongQuestionList/WrongQuestionList';
import { Question } from '@/types/question';
import { Answer } from '@/types/quizResult';
import { calculateScore } from '@/lib/calculateScore';
import styles from './page.module.css';

export default function ResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [result, setResult] = useState<{
    score: number;
    totalQuestions: number;
    correctCount: number;
    correctRate: number;
    questions: Question[];
    answers: Answer[];
  } | null>(null);

  useEffect(() => {
    // URLパラメータから結果データを取得
    const score = parseInt(searchParams.get('score') || '0', 10);
    const total = parseInt(searchParams.get('total') || '0', 10);
    const correctCount = parseInt(searchParams.get('correctCount') || '0', 10);
    const answersJson = searchParams.get('answers');
    const questionsJson = searchParams.get('questions');

    if (!answersJson || !questionsJson) {
      alert('結果データが見つかりませんでした。トップに戻ります。');
      router.push('/');
      return;
    }

    try {
      const answers: Answer[] = JSON.parse(answersJson);
      const questions: Question[] = JSON.parse(questionsJson);
      const calculatedResult = calculateScore(questions, answers);

      setResult({
        score: calculatedResult.score,
        totalQuestions: calculatedResult.totalQuestions,
        correctCount: calculatedResult.correctCount,
        correctRate: calculatedResult.correctRate,
        questions,
        answers,
      });
    } catch (error) {
      console.error('Failed to parse result data:', error);
      alert('結果データの読み込みに失敗しました。トップに戻ります。');
      router.push('/');
    }
  }, [searchParams, router]);

  const handleRetry = () => {
    // 同じ設定で再挑戦（クイズ画面に戻る）
    // ブラウザの履歴から前のページ（クイズ画面）に戻る
    if (window.history.length > 1) {
      router.back();
    } else {
      // 履歴がない場合はトップに戻る
      router.push('/');
    }
  };

  const handleBackToTop = () => {
    router.push('/');
  };

  if (!result) {
    return (
      <Layout>
        <div className={styles.loading}>読み込み中...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.container}>
        <Card className={styles.scoreCard}>
          <div className={styles.scoreHeader}>
            <h2 className={styles.title}>結果</h2>
            <div className={styles.scoreMain}>
              <span className={styles.scoreNumber}>{result.correctCount}</span>
              <span className={styles.scoreDivider}>/</span>
              <span className={styles.scoreTotal}>{result.totalQuestions}</span>
            </div>
          </div>
          <div className={styles.scoreRate}>
            正答率: {result.correctRate}%
          </div>
        </Card>

        <WrongQuestionList
          questions={result.questions}
          answers={result.answers}
        />

        <div className={styles.actions}>
          <Button onClick={handleRetry} variant="secondary" fullWidth>
            もう一度挑戦
          </Button>
          <Button onClick={handleBackToTop} fullWidth>
            トップに戻る
          </Button>
        </div>
      </div>
    </Layout>
  );
}
