export type ActionItem = { title: string; reason: string };
export type SourceItem = { name: string; rank: number; mentions: string; trend: string };
export type BreakdownItem = { label: string; value: number };

export type Flag = {
  id: number;
  title: string;
  category: string;
  owner: string;
  horizon: 'Immediate' | 'Next quarter' | 'Watch';
  score: number;
  summary: string;
  why: string;
  actions: ActionItem[];
  evidence: string[];
  sources: SourceItem[];
  breakdown: BreakdownItem[];
  quotes: string[];
};

export type AnalysisRequest = {
  brandName: string;
  website: string;
  goal: string;
  context: string;
  uploads: { name: string; type: string; content?: string }[];
};

export type AnalysisResponse = {
  summary: string;
  flags: Flag[];
};
