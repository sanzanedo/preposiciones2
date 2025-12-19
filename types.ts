
export interface VerbData {
  id: string;
  spanish: string;
  preposition: string;
  italian: string;
  italianPreposition: string;
  example: string;
  translation: string;
  note: string;
}

export interface Exercise {
  sentence: string; // "Pienso ___ ti cada día."
  answer: string;   // "en"
  options: string[]; // ["en", "a", "de", "con"]
  explanation: string;
}

export type TabType = 'learn' | 'practice' | 'stats';
