'use client';

import { useState, useEffect } from 'react';
import { QuizState } from '@/types/quiz';

export function useTimer(quizState: QuizState | null) {
  const [timeRemaining, setTimeRemaining] = useState(30);

  useEffect(() => {
    if (!quizState || !quizState.is_active || !quizState.start_time) {
      setTimeRemaining(quizState?.time_limit ?? 30);
      return;
    }

    const calculateTime = () => {
      const elapsed = Math.floor((Date.now() - quizState.start_time!) / 1000);
      const remaining = Math.max(0, quizState.time_limit - elapsed);
      setTimeRemaining(remaining);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 100);

    return () => clearInterval(interval);
  }, [quizState]);

  return timeRemaining;
}
