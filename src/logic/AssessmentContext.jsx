import { createContext, useContext, useMemo, useState } from 'react';
import { calculateScores } from './scoring';

const AssessmentContext = createContext(null);

export function AssessmentProvider({ children }) {
  const [answers, setAnswers] = useState({});

  const results = useMemo(() => calculateScores(answers), [answers]);

  function answerQuestion(questionId, value) {
    setAnswers((current) => ({
      ...current,
      [questionId]: value
    }));
  }

  function resetAssessment() {
    setAnswers({});
  }

  return (
    <AssessmentContext.Provider value={{ answers, answerQuestion, resetAssessment, results }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used inside AssessmentProvider');
  }
  return context;
}
