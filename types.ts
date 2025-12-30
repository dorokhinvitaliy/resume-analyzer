
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  company: string;
}

export interface Resume {
  id: string;
  title: string;
  fileName: string;
  uploadDate: string;
  author: string;
}

export interface Question {
  id: string;
  questionText: string;
  answerText?: string;
  analysis?: string;
}

export interface Inconsistency {
  id: string;
  text: string;
  highlightedContent: string;
}
