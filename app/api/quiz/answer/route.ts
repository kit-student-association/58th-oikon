import { NextResponse } from 'next/server';
import { ref, update, get } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';

export async function POST(request: Request) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    const { userId, questionNumber, answer } = await request.json();

    if (!userId || !questionNumber || !answer) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (answer < 1 || answer > 4) {
      return NextResponse.json({ error: 'Invalid answer' }, { status: 400 });
    }

    // Check if quiz is active and question matches
    const stateSnapshot = await get(ref(database, 'quiz_state'));
    const state = stateSnapshot.val();

    if (!state) {
      return NextResponse.json({ error: 'Quiz not initialized' }, { status: 400 });
    }

    if (!state.is_active) {
      return NextResponse.json({ error: 'Quiz is not active' }, { status: 400 });
    }

    if (state.current_question !== questionNumber) {
      return NextResponse.json({ error: 'Wrong question number' }, { status: 400 });
    }

    // Check time remaining
    if (state.start_time) {
      const elapsed = Math.floor((Date.now() - state.start_time) / 1000);
      if (elapsed >= state.time_limit) {
        return NextResponse.json({ error: 'Time expired' }, { status: 400 });
      }
    }

    // Save answer
    await update(ref(database, `user_responses/${userId}/answers/${questionNumber}`), {
      answer,
      timestamp: Date.now(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error submitting answer:', error);
    return NextResponse.json({ error: 'Failed to submit answer' }, { status: 500 });
  }
}
