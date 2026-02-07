import React from 'react';
import { QuizType } from '@/types/quizConfig';
import styles from './QuizTypeSelector.module.css';

interface QuizTypeSelectorProps {
  value: QuizType;
  onChange: (value: QuizType) => void;
}

export const QuizTypeSelector: React.FC<QuizTypeSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className={styles.container}>
      <label className={styles.label}>クイズ形式</label>
      <div className={styles.options}>
        <button
          className={`${styles.option} ${value === 'multiple-choice' ? styles.active : ''}`}
          onClick={() => onChange('multiple-choice')}
          type="button"
        >
          4択
        </button>
        <button
          className={`${styles.option} ${value === 'true-false' ? styles.active : ''}`}
          onClick={() => onChange('true-false')}
          type="button"
        >
          ○×
        </button>
      </div>
    </div>
  );
};

