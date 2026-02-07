import React from 'react';
import { Difficulty } from '@/types/question';
import styles from './DifficultySelector.module.css';

interface DifficultySelectorProps {
  value: Difficulty | 'all';
  onChange: (value: Difficulty | 'all') => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  value,
  onChange,
}) => {
  const difficulties: (Difficulty | 'all')[] = [
    'all',
    'beginner',
    'intermediate',
    'advanced',
  ];

  const getDifficultyLabel = (difficulty: Difficulty | 'all'): string => {
    switch (difficulty) {
      case 'all':
        return 'すべて';
      case 'beginner':
        return '初級';
      case 'intermediate':
        return '中級';
      case 'advanced':
        return '上級';
      default:
        return difficulty;
    }
  };

  return (
    <div className={styles.container}>
      <label className={styles.label}>難易度</label>
      <div className={styles.options}>
        {difficulties.map((difficulty) => (
          <button
            key={difficulty}
            className={`${styles.option} ${value === difficulty ? styles.active : ''}`}
            onClick={() => onChange(difficulty)}
            type="button"
          >
            {getDifficultyLabel(difficulty)}
          </button>
        ))}
      </div>
    </div>
  );
};

