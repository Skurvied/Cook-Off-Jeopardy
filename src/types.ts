// types.ts
export type HBMConstruct =
  | "Perceived Susceptibility"
  | "Perceived Severity"
  | "Perceived Benefits"
  | "Perceived Barriers"
  | "Cues to Action"
  | "Self-Efficacy";

export type ClueType = "open" | "mc";

export interface Clue {
  id: string;
  points: number;              // 100–500
  type: ClueType;
  prompt: string;              // phrased as an answer in Jeopardy style
  answer: string;              // expected “What is …”
  options?: string[];          // present only for mc
  correctOptionIndex?: number; // present only for mc
  construct?: HBMConstruct;    // optional for Cooking Skills 101
  rationale?: string;          // 1–2 sentence teach-back
  resourceIds?: string[];      // link ids from resources[]
  isDailyDouble?: boolean;
}

export interface Category {
  id: string;
  title: string;
  clues: Clue[]; // exactly 5 at 100,200,300,400,500
}

export interface FinalJeopardy {
  prompt: string;
  answer: string;
  construct: HBMConstruct | "Mixed";
  rationale: string;
  resourceIds?: string[];
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  note?: string;
}

export interface GamePack {
  meta: {
    title: string;
    audience: string;
    version: string;
  };
  categories: Category[];
  finalJeopardy: FinalJeopardy;
  resources: ResourceLink[];
}