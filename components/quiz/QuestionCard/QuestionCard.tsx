import React from 'react';
import { Question } from '@/types/question';
import { Card } from '@/components/common/Card/Card';
import styles from './QuestionCard.module.css';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
}) => {
  return (
    <Card className={styles.card}>
      <h2 className={styles.questionText}>{question.question}</h2>
      <div className={styles.imageContainer}>
        {question.imageUrl ? (
          <img
            src={question.imageUrl}
            alt="問題画像"
            className={styles.questionImage}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>画像なし</span>
          </div>
        )}
      </div>
    </Card>
  );
};

