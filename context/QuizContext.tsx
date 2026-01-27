'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useQuizState } from '@/hooks/useQuizState';
import { useQuizQuestions } from '@/hooks/useQuizQuestions';
import { useTimer } from '@/hooks/useTimer';
import { QuizState, QuizQuestion } from '@/types/quiz';

interface QuizContextType {
  // User state
  userId: string | null;
  nickname: string | null;
  isNicknameLoading: boolean;

  // Quiz state from Firebase
  quizState: QuizState;
  currentQuestion: QuizQuestion | null;
  timeRemaining: number;
  loading: boolean;

  // Answer state
  hasAnsweredCurrent: boolean;
  answeredQuestions: number[];

  // Actions
  setNickname: (name: string) => Promise<{ success: boolean; error?: string }>;
  submitAnswer: (answer: number) => Promise<{ success: boolean; error?: string }>;
  checkNickname: () => Promise<boolean>;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

function generateUserId(): string {
  return 'user_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [nickname, setNicknameState] = useState<string | null>(null);
  const [isNicknameLoading, setIsNicknameLoading] = useState(true);
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [lastQuestionNumber, setLastQuestionNumber] = useState(0);

  const { quizState, loading: stateLoading } = useQuizState();
  const { questions, loading: questionsLoading } = useQuizQuestions();
  const timeRemaining = useTimer(quizState);

  // Initialize userId from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      let storedUserId = localStorage.getItem('quiz_user_id');
      if (!storedUserId) {
        storedUserId = generateUserId();
        localStorage.setItem('quiz_user_id', storedUserId);
      }
      setUserId(storedUserId);
    }
  }, []);

  // Check nickname when userId is set
  useEffect(() => {
    if (userId) {
      checkNicknameFromServer();
    }
  }, [userId]);

  // Reset hasAnsweredCurrent when question changes
  useEffect(() => {
    if (quizState && quizState.current_question !== lastQuestionNumber) {
      setLastQuestionNumber(quizState.current_question);
      // Check if already answered this question
      if (answeredQuestions.includes(quizState.current_question)) {
        setHasAnsweredCurrent(true);
      } else {
        setHasAnsweredCurrent(false);
      }
    }
  }, [quizState, lastQuestionNumber, answeredQuestions]);

  const checkNicknameFromServer = async () => {
    if (!userId) return false;

    setIsNicknameLoading(true);
    try {
      const res = await fetch(`/api/quiz/nickname?userId=${userId}`);
      const data = await res.json();

      if (data.hasNickname) {
        setNicknameState(data.nickname);
        setIsNicknameLoading(false);
        return true;
      }
    } catch (error) {
      console.error('Error checking nickname:', error);
    }
    setIsNicknameLoading(false);
    return false;
  };

  const checkNickname = useCallback(async (): Promise<boolean> => {
    return checkNicknameFromServer();
  }, [userId]);

  const setNickname = useCallback(async (name: string): Promise<{ success: boolean; error?: string }> => {
    if (!userId) {
      return { success: false, error: 'User ID not initialized' };
    }

    try {
      const res = await fetch('/api/quiz/nickname', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: name, userId }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setNicknameState(data.nickname);
        return { success: true };
      }

      return { success: false, error: data.error || 'Failed to set nickname' };
    } catch (error) {
      console.error('Error setting nickname:', error);
      return { success: false, error: 'Network error' };
    }
  }, [userId]);

  const submitAnswer = useCallback(async (answer: number): Promise<{ success: boolean; error?: string }> => {
    if (!userId) {
      return { success: false, error: 'User ID not initialized' };
    }

    if (!quizState || !quizState.is_active) {
      return { success: false, error: 'Quiz is not active' };
    }

    if (hasAnsweredCurrent) {
      return { success: false, error: 'Already answered this question' };
    }

    try {
      const res = await fetch('/api/quiz/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          questionNumber: quizState.current_question,
          answer,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setHasAnsweredCurrent(true);
        setAnsweredQuestions(prev => [...prev, quizState.current_question]);
        return { success: true };
      }

      return { success: false, error: data.error || 'Failed to submit answer' };
    } catch (error) {
      console.error('Error submitting answer:', error);
      return { success: false, error: 'Network error' };
    }
  }, [userId, quizState, hasAnsweredCurrent]);

  const currentQuestion = quizState && questions
    ? questions[quizState.current_question] || null
    : null;

  const loading = stateLoading || questionsLoading;

  return (
    <QuizContext.Provider
      value={{
        userId,
        nickname,
        isNicknameLoading,
        quizState,
        currentQuestion,
        timeRemaining,
        loading,
        hasAnsweredCurrent,
        answeredQuestions,
        setNickname,
        submitAnswer,
        checkNickname,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
