import React from 'react';
import { Question } from '@/types/question';
import { Answer } from '@/types/quizResult';
import { Card } from '@/components/common/Card/Card';
import styles from './WrongQuestionList.module.css';

interface WrongQuestionListProps {
  questions: Question[];
  answers: Answer[];
}

export const WrongQuestionList: React.FC<WrongQuestionListProps> = ({
  questions,
  answers,
}) => {
  const wrongAnswers = answers.filter((answer) => !answer.isCorrect);
  const wrongQuestions = wrongAnswers
    .map((answer) => {
      const question = questions.find((q) => q.id === answer.questionId);
      return question ? { question, answer } : null;
    })
    .filter((item): item is { question: Question; answer: Answer } => item !== null);

  if (wrongQuestions.length === 0) {
    return (
      <div className={styles.empty}>
        <p>全問正解です！素晴らしい！</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>間違えた問題</h3>
      <div className={styles.wrongQuestionsContainer}>
        {wrongQuestions.map(({ question, answer }, index) => {
        if (!question) return null;

        const getLabel = (index: number) => {
          const labels = ['A', 'B', 'C', 'D'];
          return labels[index] || String(index + 1);
        };

        return (
          <Card key={question.id} className={`${styles.questionCard} white`}>
            <div className={styles.questionHeader}>
              <span className={styles.questionNumber}>問題 {index + 1}</span>
            </div>
            <h4 className={styles.questionText}>{question.question}</h4>
            <div className={styles.choices}>
              {question.choices.map((choice, choiceIndex) => {
                const isCorrect = choiceIndex === question.correctAnswer;
                const isSelected = choiceIndex === answer.selectedAnswer;
                return (
                  <div
                    key={choiceIndex}
                    className={`${styles.choice} ${
                      isCorrect ? styles.correct : ''
                    } ${isSelected && !isCorrect ? styles.incorrect : ''}`}
                  >
                    <span className={styles.choiceLabel}>
                      {getLabel(choiceIndex)}
                    </span>
                    <span className={styles.choiceText}>{choice}</span>
                  </div>
                );
              })}
            </div>
            <div className={styles.explanation}>
              <strong>解説:</strong>
              <p>{question.explanation}</p>
            </div>
          </Card>
        );
      })}
      </div>
    </div>
  );
};

