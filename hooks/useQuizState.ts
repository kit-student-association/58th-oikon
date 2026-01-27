'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { QuizState } from '@/types/quiz';

const defaultQuizState: QuizState = {
  current_question: 0,
  is_active: false,
  start_time: null,
  time_limit: 30,
  status: 'waiting',
};

export function useQuizState() {
  const [quizState, setQuizState] = useState<QuizState>(defaultQuizState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !database) {
      setLoading(false);
      return;
    }

    const quizStateRef = ref(database, 'quiz_state');

    const unsubscribe = onValue(
      quizStateRef,
      (snapshot) => {
        const data = snapshot.val();
        setQuizState(data || defaultQuizState);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => off(quizStateRef);
  }, []);

  return { quizState, loading, error };
}
