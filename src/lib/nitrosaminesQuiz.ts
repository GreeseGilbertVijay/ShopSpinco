// Server-only: correct answers live here so they never reach the client bundle.
// Do not import this file from a 'use client' component.

export interface NitrosaminesQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export const MARKS_PER_QUESTION = 10;

export const NITROSAMINES_QUESTIONS: NitrosaminesQuestion[] = [
  {
    question: 'Which structural feature in APIs is most prone to form Nitrosamine impurities?',
    options: ['Aromatic ring', 'Secondary or tertiary amines', 'Primary alcohols', 'Carboxylic acid'],
    correctIndex: 1,
  },
  {
    question: 'What is the main health concern associated with Nitrosamines?',
    options: ['Teratogenicity', 'Mutagenicity and carcinogenicity', 'Hepatotoxicity only', 'Neurotoxicity'],
    correctIndex: 1,
  },
  {
    question: 'Which regulatory guideline provides control strategy recommendations for Nitrosamines in APIs and drug products?',
    options: ['ICH Q3C', 'ICH M7', 'ICH Q9', 'ICH Q8'],
    correctIndex: 1,
  },
  {
    question: 'According to regulatory agencies, what is the acceptable intake limit for NDMA in drug products?',
    options: ['26.5 ng/day', '96 ng/day', '1000 ng/day', '0.1 ppm'],
    correctIndex: 1,
  },
  {
    question: 'What is the main reason LC-MS/MS is preferred over GC-MS for NDSRI analysis?',
    options: [
      'Higher resolution',
      'Lower matrix effect',
      'Ability to analyse non-volatile, high molecular weight compounds',
      'Faster analysis time',
    ],
    correctIndex: 2,
  },
  {
    question: 'What is one common LC-MS/MS strategy to improve sensitivity for high-molecular-weight NDSRIs?',
    options: [
      'Use of APCI instead of ESI',
      'Switching to negative ion mode',
      'Optimization of mobile phase modifiers',
      'Using only water as mobile phase',
    ],
    correctIndex: 2,
  },
  {
    question: 'Which matrix effect is most critical when analysing NDSRIs in finished products using LC-MS/MS?',
    options: [
      'Retention time drift',
      'Ion suppression from excipients',
      'Detector saturation',
      'Co-elution of isobaric species',
    ],
    correctIndex: 1,
  },
  {
    question: 'What chromatographic adjustment is often required for separating structurally similar NDSRIs?',
    options: [
      'Reducing column temperature',
      'Switching from C18 to phenyl-hexyl or polar embedded columns',
      'Using high pH mobile phases',
      'Shortening column length',
    ],
    correctIndex: 1,
  },
  {
    question: 'In regulatory submissions, what is the common concern with LC-MS/MS analysis of NDSRIs?',
    options: [
      'Short retention times',
      'False positives due to in-source formation of nitrosamines',
      'Excessive peak tailing',
      'High back pressure in column',
    ],
    correctIndex: 1,
  },
  {
    question: 'In common NSA analysis, if the extra peak appears near NDMA RT, What is the most likely cause?',
    options: [
      'Column contamination',
      'DMF Coelution with NDMA',
      'Mobile phase additive interference',
      'Degradation during sample prep',
    ],
    correctIndex: 1,
  },
];

export interface NitrosaminesQuestionView {
  index: number;
  total: number;
  question: string;
  options: string[];
}

export function sanitizeQuestion(index: number): NitrosaminesQuestionView | null {
  const q = NITROSAMINES_QUESTIONS[index];
  if (!q) return null;
  return {
    index,
    total: NITROSAMINES_QUESTIONS.length,
    question: q.question,
    options: q.options,
  };
}
