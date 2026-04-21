export type QuestionType = 'mcq' | 'matching' | 'ordering' | 'scenario';

export interface MCQOption {
  id: string;
  text: string;
}

export interface MatchingPair {
  id: string;
  item: string;
  match: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: MCQOption[];
  correctAnswer?: string | string[]; // For MCQ it's the id, for ordering it's the ordered ids
  pairs?: MatchingPair[]; // For matching (Add & Drop)
  feedback?: string;
}

export interface SectionContent {
  id: string;
  title: string;
  notes?: string[];
  examples?: string[];
  questions: Question[];
  answers: { [key: string]: string | string[] };
}

export interface ModuleData {
  A: SectionContent;
  B: SectionContent;
  C: SectionContent;
  D: SectionContent;
}
