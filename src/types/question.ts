export type QuestionLevel = 1 | 2 | 3;

export type QuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'true_false'
  | 'matching';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  categoryId: string;
  lesson?: string;
  level: QuestionLevel;
  type: QuestionType;
  question: string;

  // Dùng cho câu trắc nghiệm
  options?: QuestionOption[];
  correctAnswer?: string;

  // Dùng cho câu điền khuyết
  acceptedAnswers?: string[];

  // Dùng cho câu đúng/sai hoặc nhiều nhận định
  statements?: {
    id: string;
    text: string;
    correct: boolean;
  }[];

  explanation?: string;

  // Đánh dấu nguồn và trạng thái xác minh đáp án
  source: string;
  answerVerified: boolean;
}

export interface QuizResult {
  id: string;
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  categoryId: string;
}
