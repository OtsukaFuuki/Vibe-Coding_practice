import React from 'react';
import styles from './RandomModeSelector.module.css';

interface RandomModeSelectorProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

export const RandomModeSelector: React.FC<RandomModeSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className={styles.container}>
      <label className={styles.label}>出題方法</label>
      <div className={styles.options}>
        <button
          className={`${styles.option} ${!value ? styles.active : ''}`}
          onClick={() => onChange(false)}
          type="button"
        >
          条件指定
        </button>
        <button
          className={`${styles.option} ${value ? styles.active : ''}`}
          onClick={() => onChange(true)}
          type="button"
        >
          ランダム
        </button>
      </div>
    </div>
  );
};

