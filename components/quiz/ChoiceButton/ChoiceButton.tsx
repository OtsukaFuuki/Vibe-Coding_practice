import React from 'react';
import styles from './ChoiceButton.module.css';

interface ChoiceButtonProps {
  choice: string;
  index: number;
  isSelected: boolean;
  isAnswered: boolean;
  isCorrect: boolean;
  onClick: () => void;
}

export const ChoiceButton: React.FC<ChoiceButtonProps> = ({
  choice,
  index,
  isSelected,
  isAnswered,
  isCorrect,
  onClick,
}) => {
  const getLabel = () => {
    const labels = ['A', 'B', 'C', 'D'];
    return labels[index] || String(index + 1);
  };

  const getStatusClass = () => {
    if (!isAnswered) return '';
    if (isSelected && isCorrect) return styles.correct;
    if (isSelected && !isCorrect) return styles.incorrect;
    if (!isSelected && isCorrect) return styles.correctAnswer;
    return '';
  };

  return (
    <button
      className={`${styles.choiceButton} ${isSelected ? styles.selected : ''} ${getStatusClass()}`}
      onClick={onClick}
      disabled={isAnswered}
      type="button"
    >
      <span className={styles.label}>{getLabel()}</span>
      <span className={styles.choice}>{choice}</span>
      {isAnswered && isSelected && (
        <span className={styles.feedback}>
          {isCorrect ? '○' : '×'}
        </span>
      )}
    </button>
  );
};

