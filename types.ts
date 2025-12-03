export type QuestionType = 'binary' | 'choice' | 'text' | 'complex';

export interface Option {
  label: string;
  value: string;
}

export interface Question {
  id: number;
  category: string;
  text: string;
  type: QuestionType;
  options?: Option[]; // For binary (Yes/No) or multiple choice
  hasTextInput?: boolean; // For complex types that need a follow-up
  textInputPlaceholder?: string;
  maxChars?: number;
}

export interface UserAnswer {
  questionId: number;
  selectedOption?: string | string[]; // Can be multiple for checklist
  textResponse?: string;
}

export interface AnalysisResult {
  archetype: {
    name: string; // e.g., "The Visionary Creator"
    description: string;
    traits: string[];
  };
  matrix: {
    x: number; // -10 to 10 (Introvert vs Extrovert / Stability vs Change)
    y: number; // -10 to 10 (Feeling vs Thinking / Process vs Result)
    labelX: string;
    labelY: string;
  };
  radar: {
    subject: string;
    A: number; // 0-100
    fullMark: number;
  }[];
}

export interface StoryScene {
  title: string;
  description: string;
  phase: string; // e.g., "Call to Adventure"
}

export interface VisionBoardData {
  jobRecommendations: {
    title: string;
    description: string;
  }[];
  shortTermGoal: string;
  longTermGoal: string;
  milestones: string[];
  futureSelfImagePrompt: string; // Used to generate or describe the image
}
