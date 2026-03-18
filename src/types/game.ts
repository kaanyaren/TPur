export interface Question {
  category: string;
  question: string;
  correctAnswer: string;
  options: string[];
}

export interface QuestionFile {
  id: string;
  name: string;
  file: string;
  color: string;
}
