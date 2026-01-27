'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { UserResponses } from '@/types/quiz';

export function useUserResponses() {
  const [responses, setResponses] = useState<UserResponses | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !database) {
      setLoading(false);
      return;
    }

    const responsesRef = ref(database, 'user_responses');

    const unsubscribe = onValue(
      responsesRef,
      (snapshot) => {
        setResponses(snapshot.val());
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => off(responsesRef);
  }, []);

  return { responses, loading, error };
}
