'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { QuizQuestions } from '@/types/quiz';

export function useQuizQuestions() {
  const [questions, setQuestions] = useState<QuizQuestions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !database) {
      setLoading(false);
      return;
    }

    const questionsRef = ref(database, 'quiz_questions');

    const unsubscribe = onValue(
      questionsRef,
      (snapshot) => {
        setQuestions(snapshot.val());
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => off(questionsRef);
  }, []);

  return { questions, loading, error };
}
