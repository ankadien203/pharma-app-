import questionsData from '../data/questions.json';
import {
  Question,
  QuestionLevel,
  QuizResult,
} from '../types/question';

const questions = questionsData as Question[];

// Trộn ngẫu nhiên danh sách câu hỏi
export function shuffleQuestions<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Lấy câu hỏi theo chủ đề
export function getQuestionsByCategory(
  categoryId: string
): Question[] {
  return questions.filter(
    question => question.categoryId === categoryId
  );
}

// Lấy câu hỏi theo cấp độ
export function getQuestionsByLevel(
  level: QuestionLevel
): Question[] {
  return questions.filter(
    question => question.level === level
  );
}

// Lấy toàn bộ câu hỏi
export function getAllQuestions(): Question[] {
  return [...questions];
}

// Tạo đề thi

export function createQuiz(
  count: number,
  categoryId?: string,
  level?: QuestionLevel
): Question[] {
  let pool = [...questions];

  if (categoryId) {
    pool = pool.filter(q => q.categoryId === categoryId);
  }

  if (level) {
    pool = pool.filter(q => q.level === level);
  }

  const safeCount = Math.max(0, Math.min(count, pool.length));

  // Trộn thứ tự câu hỏi
  const selectedQuestions = shuffleQuestions(pool).slice(0, safeCount);

  // Trộn vị trí đáp án trong từng câu
  return selectedQuestions.map(question => {
    if (!question.options || question.options.length < 2) {
      return { ...question };
    }

    const originalCorrectOption = question.options.find(
      option => option.id === question.correctAnswer
    );

    const shuffledOptions = shuffleQuestions(question.options);
    const labels = ['A', 'B', 'C', 'D'];

    const newOptions = shuffledOptions.map((option, index) => ({
      ...option,
      id: labels[index],
    }));

    const newCorrectAnswer = originalCorrectOption
      ? labels[
          shuffledOptions.findIndex(
            option => option.id === originalCorrectOption.id
          )
        ]
      : undefined;

    return {
      ...question,
      options: newOptions,
      correctAnswer: newCorrectAnswer,
    };
  });
}


// Kiểm tra câu trả lời
export function checkAnswer(
  question: Question,
  answer: string
): boolean {
  if (question.type === 'multiple_choice') {
    return answer === question.correctAnswer;
  }

  if (question.type === 'fill_blank') {
    return (question.acceptedAnswers ?? []).some(
      item =>
        item.trim().toLowerCase() ===
        answer.trim().toLowerCase()
    );
  }

  return false;
}

// Tính kết quả bài thi
export function calculateResult(
  quizQuestions: Question[],
  answers: Record<number, string>
) {
  let correctAnswers = 0;
  let unanswered = 0;

  quizQuestions.forEach(question => {
    const answer = answers[question.id];

    if (!answer) {
      unanswered++;
      return;
    }

    if (checkAnswer(question, answer)) {
      correctAnswers++;
    }
  });

  const totalQuestions = quizQuestions.length;

  return {
    totalQuestions,
    correctAnswers,
    unanswered,
    wrongAnswers: totalQuestions - correctAnswers - unanswered,
    score:
      totalQuestions === 0
        ? 0
        : Math.round(
            (correctAnswers / totalQuestions) * 100
          ),
  };
}
