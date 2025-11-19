
export enum QuestionCategory {
  SOCRATIC = 'SOCRATIC',
  GROUNDING = 'GROUNDING',
  AMU = 'AMU' // Awareness, Mindfulness, Understanding
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  RATING = 'RATING',
  OPEN_ENDED = 'OPEN_ENDED',
  VISUAL = 'VISUAL'
}

export interface Question {
  id: string;
  text: string;
  category: QuestionCategory;
  type: QuestionType;
  options?: string[]; // For Multiple Choice
  imageUrl?: string; // For Visual prompts
  helperText?: string; // Gentle nudge
}

export interface UserAnswer {
  questionId: string;
  questionText: string;
  answer: string | number;
  category: QuestionCategory;
}

export interface VibeCheckEntry {
  questionIndex: number;
  mood: number; // 1-5
}

export interface ChartDataPoint {
  name: string;
  value: number; // 0-100
  fill: string;
}

export interface LifePathData {
  visualDesc: string;
  interpretation: string;
}

export interface AnalysisResult {
  summary: string;
  stats: ChartDataPoint[];
  lifePath: LifePathData;
  healingRoadmap: string[];
  deepDive: string;
  realityCheck: string;
  vibeCheckSummary: string;
  childhoodActivity: string; // Something fun based on their answers
}
