import React from 'react';
import { Category } from '@/types/question';
import { getCategories } from '@/lib/questions';
import styles from './CategorySelector.module.css';

interface CategorySelectorProps {
  value: Category | 'all';
  onChange: (value: Category | 'all') => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  value,
  onChange,
}) => {
  const categories = getCategories();
  const allCategories: (Category | 'all')[] = ['all', ...categories];

  const getCategoryLabel = (category: Category | 'all'): string => {
    if (category === 'all') return 'すべて';
    return category;
  };

  return (
    <div className={styles.container}>
      <label className={styles.label}>編（カテゴリー）</label>
      <div className={styles.options}>
        {allCategories.map((category) => (
          <button
            key={category}
            className={`${styles.option} ${value === category ? styles.active : ''}`}
            onClick={() => onChange(category)}
            type="button"
          >
            {getCategoryLabel(category)}
          </button>
        ))}
      </div>
    </div>
  );
};

