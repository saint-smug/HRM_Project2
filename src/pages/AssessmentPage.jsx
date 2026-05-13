import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import Button from '../components/Button';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import { questions } from '../data/questions';
import { useAssessment } from '../logic/AssessmentContext';
import { isAssessmentComplete } from '../logic/scoring';

const scale = [
  [1, 'Strongly Disagree'],
  [2, 'Disagree'],
  [3, 'Neutral'],
  [4, 'Agree'],
  [5, 'Strongly Agree']
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const { answers, answerQuestion, resetAssessment, results } = useAssessment();
  const [currentIndex, setCurrentIndex] = useState(0);
  const question = questions[currentIndex];
  const complete = useMemo(() => isAssessmentComplete(answers), [answers]);
  const selectedValue = answers[question.id];

  function moveNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((index) => index + 1);
      return;
    }
    if (complete) {
      navigate('/results');
    }
  }

  function handleAnswer(value) {
    answerQuestion(question.id, value);
    if (currentIndex < questions.length - 1) {
      window.setTimeout(() => setCurrentIndex((index) => index + 1), 180);
    }
  }

  return (
    <div className="min-h-screen bg-steel-50">
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-navy-800">
              Question {currentIndex + 1} of {questions.length}
            </p>
            <p className="text-sm font-semibold text-steel-500">{results.completionRate}% complete</p>
          </div>
          <ProgressBar value={results.completionRate} />
        </div>

        <section className="panel overflow-hidden">
          <div className="border-b border-steel-200 bg-white px-6 py-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-wide text-signal-600">Career Anchors Questionnaire</p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              {question.text}
            </h1>
          </div>
          <div className="p-6 sm:p-8">
            <div className="grid gap-3">
              {scale.map(([value, label]) => {
                const active = selectedValue === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleAnswer(value)}
                    className={`focus-ring flex items-center justify-between rounded-lg border px-4 py-4 text-left transition ${
                      active
                        ? 'border-navy-700 bg-navy-50 text-navy-900'
                        : 'border-steel-200 bg-white text-steel-700 hover:border-navy-200 hover:bg-steel-50'
                    }`}
                  >
                    <span className="font-bold">{label}</span>
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full text-sm font-extrabold ${
                        active ? 'bg-navy-800 text-white' : 'bg-steel-100 text-steel-600'
                      }`}
                    >
                      {value}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                variant="secondary"
                onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
                disabled={currentIndex === 0}
              >
                <ArrowLeft size={17} /> Previous
              </Button>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="subtle"
                  onClick={() => {
                    resetAssessment();
                    setCurrentIndex(0);
                  }}
                >
                  <RotateCcw size={17} /> Reset
                </Button>
                <Button onClick={moveNext} disabled={!selectedValue || (currentIndex === questions.length - 1 && !complete)}>
                  {currentIndex === questions.length - 1 ? 'View Results' : 'Next'} <ArrowRight size={17} />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
