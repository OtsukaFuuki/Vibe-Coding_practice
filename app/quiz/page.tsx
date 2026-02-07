'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Layout } from '@/components/common/Layout/Layout';
import { ProgressBar } from '@/components/common/ProgressBar/ProgressBar';
import { Button } from '@/components/common/Button/Button';
import { QuestionCard } from '@/components/quiz/QuestionCard/QuestionCard';
import { ChoiceButton } from '@/components/quiz/ChoiceButton/ChoiceButton';
import { QuizConfig } from '@/types/quizConfig';
import { Question } from '@/types/question';
import { Answer } from '@/types/quizResult';
import { getQuestionsByConfig } from '@/lib/questions';
import { checkAnswer, calculateScore } from '@/lib/calculateScore';
import styles from './page.module.css';

export default function QuizPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    // URLパラメータから設定を取得
    const config: QuizConfig = {
      questionCount: parseInt(searchParams.get('questionCount') || '10', 10) as 5 | 10 | 15 | 20 | 25 | 30,
      category: (searchParams.get('category') as any) || 'all',
      difficulty: (searchParams.get('difficulty') as any) || 'beginner',
    };

    // 問題を取得
    const loadedQuestions = getQuestionsByConfig(config);
    if (loadedQuestions.length === 0) {
      alert('問題が見つかりませんでした。設定画面に戻ります。');
      router.push('/');
      return;
    }

    setQuestions(loadedQuestions);
  }, [searchParams, router]);

  const currentQuestion = questions[currentQuestionIndex];

  const handleChoiceClick = (index: number) => {
    if (isAnswered || !currentQuestion) return;

    setSelectedAnswer(index);
    setIsAnswered(true);

    const isCorrect = checkAnswer(currentQuestion, index);
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      selectedAnswer: index,
      isCorrect,
    };

    setAnswers((prevAnswers) => [...prevAnswers, newAnswer]);
  };

  // 回答後に自動で次の問題へ進む
  useEffect(() => {
    if (!isAnswered || answers.length === 0) return;

    const timer = setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        // 最後の問題の場合は結果画面へ
        const calculatedResult = calculateScore(questions, answers);

        const params = new URLSearchParams();
        params.set('score', calculatedResult.score.toString());
        params.set('total', calculatedResult.totalQuestions.toString());
        params.set('correctCount', calculatedResult.correctCount.toString());
        params.set('answers', JSON.stringify(answers));
        params.set('questions', JSON.stringify(questions));

        router.push(`/result?${params.toString()}`);
      }
    }, 1300);

    return () => clearTimeout(timer);
  }, [isAnswered, answers, currentQuestionIndex, questions, router]);

  if (!currentQuestion) {
    return (
      <Layout>
        <div className={styles.loading}>読み込み中...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.container}>
        <div className={styles.header}>
          <button
            onClick={() => router.push('/')}
            className={styles.backButton}
            type="button"
            aria-label="トップに戻る"
          >
            <span className={styles.backIcon}>←</span>
            <span className={styles.backText}>TOP</span>
          </button>
          <div className={styles.headerContent}>
            <div className={styles.questionNumber}>
              {currentQuestionIndex + 1} / {questions.length}
            </div>
            <ProgressBar
              current={currentQuestionIndex + 1}
              total={questions.length}
              showLabel={false}
            />
          </div>
        </div>

        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
        />

        <div className={styles.choices}>
          {currentQuestion.choices.map((choice, index) => {
            const isCorrect = currentQuestion.correctAnswer === index;
            return (
              <ChoiceButton
                key={index}
                choice={choice}
                index={index}
                isSelected={selectedAnswer === index}
                isAnswered={isAnswered}
                isCorrect={isCorrect}
                onClick={() => handleChoiceClick(index)}
              />
            );
          })}
        </div>

      </div>
    </Layout>
  );
}
