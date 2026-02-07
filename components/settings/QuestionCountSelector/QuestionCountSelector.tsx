import React from 'react';
import { QuestionCount } from '@/types/quizConfig';
import styles from './QuestionCountSelector.module.css';

interface QuestionCountSelectorProps {
  value: QuestionCount;
  onChange: (value: QuestionCount) => void;
}

export const QuestionCountSelector: React.FC<QuestionCountSelectorProps> = ({
  value,
  onChange,
}) => {
  const options: QuestionCount[] = [10, 20, 30];

  return (
    <div className={styles.container}>
      <label className={styles.label}>問題数</label>
      <div className={styles.options}>
        {options.map((count) => (
          <button
            key={count}
            className={`${styles.option} ${value === count ? styles.active : ''}`}
            onClick={() => onChange(count)}
            type="button"
          >
            {count}問
          </button>
        ))}
      </div>
    </div>
  );
};

