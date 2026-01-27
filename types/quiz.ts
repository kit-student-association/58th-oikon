export type QuizStatus = 'waiting' | 'active' | 'timeup' | 'complete';

export interface QuizState {
  current_question: number;
  is_active: boolean;
  start_time: number | null;
  time_limit: number;
  status: QuizStatus;
}

export interface QuizQuestion {
  question: string;
  options: {
    1: string;
    2: string;
    3: string;
    4: string;
  };
  correct_answer: number;
}

export interface QuizQuestions {
  [key: number]: QuizQuestion;
}

export interface UserAnswer {
  answer: number;
  timestamp: number;
}

export interface UserResponse {
  nickname: string;
  created_at: number;
  answers: Record<number, UserAnswer>;
}

export interface UserResponses {
  [userId: string]: UserResponse;
}
