// Server-only: builds on the answer key in cytivaDayQuiz.ts.
import type { CytivaScorecard } from '@/lib/api';
import { CYTIVA_DAY_QUESTIONS, MARKS_PER_QUESTION } from '@/lib/cytivaDayQuiz';

// Competency bands, highest first. Change the cut-offs or names here only.
export const COMPETENCY_LEVELS = [
  { min: 80, label: 'Proficient' },
  { min: 60, label: 'Competent' },
  { min: 0, label: 'Needs Development' },
] as const;

export const SCORECARD_CATEGORIES = [...new Set(CYTIVA_DAY_QUESTIONS.map((q) => q.category))];

interface ScorecardSource {
  _id: unknown;
  name: string;
  status: 'in-progress' | 'completed';
  answers: { question: number; selectedOption: number | null; correct: boolean }[];
  totalTimeSeconds: number;
  completedAt?: Date;
}

function levelFor(percent: number) {
  return COMPETENCY_LEVELS.find((l) => percent >= l.min)!.label;
}

// Answers are stored by question index, so entries from an earlier question set would be
// credited to the wrong categories. Their stored result disagrees with today's answer key.
function matchesCurrentQuiz(entry: ScorecardSource) {
  return entry.answers.every((a) => {
    const q = CYTIVA_DAY_QUESTIONS[a.question];
    return q !== undefined && a.correct === (a.selectedOption === q.correctIndex);
  });
}

// One scorecard per participant, ranked by score then time. Unanswered questions count as
// not correct. No level is given until the participant's quiz has finished.
export function buildScorecards(entries: ScorecardSource[]): { scorecards: CytivaScorecard[]; excluded: number } {
  const current = entries.filter(matchesCurrentQuiz);
  const scorecards = current
    .map((entry) => {
      const finished = entry.status === 'completed';
      const byQuestion = new Map(entry.answers.map((a) => [a.question, a]));
      const categories = SCORECARD_CATEGORIES.map((category) => {
        let correct = 0;
        let answered = 0;
        let total = 0;
        CYTIVA_DAY_QUESTIONS.forEach((q, i) => {
          if (q.category !== category) return;
          total += 1;
          const answer = byQuestion.get(i);
          if (answer && answer.selectedOption !== null) answered += 1;
          if (answer?.correct) correct += 1;
        });
        const percent = Math.round((correct / total) * 100);
        return { category, correct, answered, total, percent, level: finished ? levelFor(percent) : null };
      });
      const correct = categories.reduce((sum, c) => sum + c.correct, 0);
      const total = CYTIVA_DAY_QUESTIONS.length;
      const percent = Math.round((correct / total) * 100);
      return {
        id: String(entry._id),
        rank: 0,
        name: entry.name,
        status: entry.status,
        categories,
        correct,
        answered: categories.reduce((sum, c) => sum + c.answered, 0),
        total,
        score: correct * MARKS_PER_QUESTION,
        maxScore: total * MARKS_PER_QUESTION,
        percent,
        level: finished ? levelFor(percent) : null,
        totalTimeSeconds: entry.totalTimeSeconds,
        completedAt: entry.completedAt ? entry.completedAt.toISOString() : null,
      };
    })
    .sort((a, b) => b.score - a.score || a.totalTimeSeconds - b.totalTimeSeconds)
    .map((card, i) => ({ ...card, rank: i + 1 }));

  return { scorecards, excluded: entries.length - current.length };
}
