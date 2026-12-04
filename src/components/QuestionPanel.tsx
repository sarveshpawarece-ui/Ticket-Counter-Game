import React from 'react';
import type { AnswerFeedback } from '../hooks/useTicketCounterGame';
import type { Customer, DSAQuestion } from '../types/game';

interface QuestionPanelProps {
  frontCustomer: Customer | null;
  question: DSAQuestion | null;
  questionNumber: number;
  feedback: AnswerFeedback | null;
  isPaused: boolean;
  onSubmitAnswer: (index: number) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const QuestionPanel: React.FC<QuestionPanelProps> = ({
  frontCustomer,
  question,
  questionNumber,
  feedback,
  isPaused,
  onSubmitAnswer,
}) => {
  if (!frontCustomer || !question) {
    return (
      <section className="question-panel-card" aria-label="Question Panel">
        <div className="question-empty">Waiting for the next customer in queue...</div>
      </section>
    );
  }

  const isLocked = isPaused || frontCustomer.status !== 'being_served';

  return (
    <section
      className={`question-panel-card ${
        feedback?.type === 'correct'
          ? 'panel-correct'
          : feedback?.type === 'wrong'
            ? 'panel-wrong'
            : ''
      }`}
      aria-label="Customer DSA Question"
    >
      <div className="question-header">
        <div className="question-badges">
          <span className="q-num-badge">Question #{questionNumber}</span>
          <span className="q-topic-badge">{question.topic}</span>
        </div>
        <span className="asking-customer-tag">
          Asked by <strong>{frontCustomer.name}</strong> ({frontCustomer.id})
        </span>
      </div>

      <div className="speech-bubble">
        <p className="question-text">{question.question}</p>
      </div>

      <div className="options-grid">
        {question.options.map((opt, idx) => {
          const isSelected = feedback?.selectedIndex === idx;
          const isCorrectHighlight =
            feedback?.type === 'correct' && idx === question.correctIndex;
          const isWrongHighlight = feedback?.type === 'wrong' && isSelected;

          return (
            <button
              key={`${question.id}-${idx}`}
              type="button"
              disabled={isLocked}
              onClick={() => onSubmitAnswer(idx)}
              className={`option-btn ${isCorrectHighlight ? 'opt-correct' : ''} ${
                isWrongHighlight ? 'opt-wrong' : ''
              }`}
            >
              <span className="option-letter">{OPTION_LABELS[idx]}</span>
              <span className="option-label">{opt}</span>
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          className={`feedback-banner ${
            feedback.type === 'correct' ? 'feedback-success' : 'feedback-error'
          }`}
          role="status"
        >
          {feedback.message}
        </div>
      )}
    </section>
  );
};
