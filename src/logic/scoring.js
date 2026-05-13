import { anchorOrder, anchors } from '../data/anchors';
import { questions } from '../data/questions';

export function calculateScores(answers) {
  const scores = anchorOrder.reduce((acc, anchorId) => {
    acc[anchorId] = 0;
    return acc;
  }, {});

  questions.forEach((question) => {
    scores[question.anchor] += Number(answers[question.id] || 0);
  });

  const ranked = anchorOrder
    .map((anchorId) => ({
      id: anchorId,
      ...anchors[anchorId],
      score: scores[anchorId],
      percentage: Math.round((scores[anchorId] / 15) * 100)
    }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  return {
    scores,
    ranked,
    primary: ranked[0],
    secondary: ranked[1],
    completionRate: Math.round((Object.keys(answers).length / questions.length) * 100)
  };
}

export function isAssessmentComplete(answers) {
  return questions.every((question) => answers[question.id]);
}
