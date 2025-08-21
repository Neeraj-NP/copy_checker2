
export enum AppState {
  UPLOAD,
  EVALUATING,
  REVIEW,
}

export interface FeedbackItem {
  type: 'Missing Point' | 'Factual Error' | 'Logical Gap' | 'Grammar';
  description: string;
}

export interface EvaluationResult {
  score: number;
  maxScore: number;
  overallFeedback: string;
  detailedFeedback: FeedbackItem[];
  rewrittenAnswer: string;
  improvementTips: string[];
}
