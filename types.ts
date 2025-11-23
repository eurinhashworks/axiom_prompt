export interface CriterionScore {
  name: string;
  score: number; // 0-100
  feedback: string;
  icon?: string;
}

export interface AnalysisResult {
  overallScore: number;
  summary: string;
  criteria: CriterionScore[];
  improvedPrompt: string;
  explanation: string; // Why the changes were made
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface HistoryItem {
  id: string;
  original: string;
  timestamp: number;
  score: number;
}