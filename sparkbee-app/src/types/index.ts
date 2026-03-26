export interface Outcome {
  fw: string;
  text: string;
}

export interface VocabTerm {
  term: string;
  def: string;
}

export interface ComponentItem {
  name: string;
  spec: string;
  qty: number;
}

export interface PinMapping {
  pin: string;
  connect: string;
}

export interface ProcedureStep {
  step: string;
  detail: string;
}

export interface ObservationTable {
  headers: string[];
  rows: string[][];
}

export interface ModChallenge {
  variable: string;
  before: string;
  after: string;
  totalBefore: string;
  totalAfter: string;
}

export interface AnalysisQuestion {
  label: string;
  q: string;
}

export interface RubricRow {
  criterion: string;
  e: string;
  d: string;
  p: string;
  a: string;
}

export interface Extension {
  level: string;
  text: string;
}

export interface TeacherAnswers {
  [key: string]: string;
}

export interface Activity {
  id: number;
  name: string;
  grade: string;
  duration: string;
  level: string;
  concept: string;
  ib: string;
  ngss: string;
  nep: string;
  outcomes: Outcome[];
  context: string;
  vocabulary: VocabTerm[];
  components: ComponentItem[];
  preInquiry: string[];
  hypothesisPrompt: string;
  pinMapping: PinMapping[];
  procedure: ProcedureStep[];
  code: string;
  observationTable: ObservationTable;
  modChallenge: ModChallenge;
  analysisQs: AnalysisQuestion[];
  conclusionTemplate: string;
  selfAssessment: string[];
  extensions: Extension[];
  teacherAnswers: TeacherAnswers;
  teacherNotes: string;
  rubric: RubricRow[];
}
