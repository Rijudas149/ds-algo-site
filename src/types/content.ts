export type SectionType = 'ds-algo' | 'patterns';

export type Platform = 'Codeforces' | 'CodeChef' | 'AtCoder';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface ComplexityRow {
  operation: string;
  average: string;
  worst: string;
  space: string;
  notes?: string;
}

export interface SubConcept {
  title: string;
  summary: string;
  details: string[];
  keyTakeaway?: string;
}

export interface WorkedExample {
  title: string;
  problemStatement: string;
  input: string;
  output: string;
  steps: string[];
  explanation: string;
}

export interface CodeSnippet {
  title: string;
  description?: string;
  cpp: string;
  python: string;
}

export interface CPProblem {
  id: string;
  title: string;
  platform: Platform;
  url: string;
  rating: string;
  subtopic: string;
  hint: string;
}

export interface TopicReference {
  topicId: string;
  label: string;
  reason: string;
}

export interface DeepDiveSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface ApproachDetail {
  title: string;
  /** Several paragraphs: what the method does, why it is correct, where it breaks, and how the complexity is derived. */
  explanation: string[];
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string;
  cpp: string;
  python: string;
}

export interface SubPatternLesson {
  title: string;
  /** What this sub-pattern is, the invariant it relies on, and when to reach for it. */
  whatItIs: string[];
  bruteForce: ApproachDetail;
  improved: ApproachDetail;
  questions: {
    question: string;
    idea: string;
  }[];
}

export interface PatternWalkthrough {
  /** Textbook explanation of the pattern as a whole, before any sub-pattern. */
  whatIsPattern: string[];
  subpatterns: SubPatternLesson[];
}

export interface Topic {
  id: string;
  section: SectionType;
  category: string;
  title: string;
  tagline: string;
  difficulty: Difficulty;
  interviewFrequency: 'Very High' | 'High' | 'Medium' | 'CP-Focused';
  overview: string[];
  deepDive?: DeepDiveSection[];
  patternWalkthrough?: PatternWalkthrough;
  whenToUse: string[];
  commonPitfalls: string[];
  subConcepts: SubConcept[];
  complexities: ComplexityRow[];
  pseudocodeTitle?: string;
  pseudocode: string;
  example: WorkedExample;
  code: CodeSnippet;
  references: TopicReference[];
  problems: CPProblem[];
}
