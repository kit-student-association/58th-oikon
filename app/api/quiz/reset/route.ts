import { NextResponse, NextRequest } from 'next/server';
import { ref, set, remove } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { QuizState } from '@/types/quiz';
import { requireAdmin } from '@/lib/adminAuthServer';

export async function POST(request: NextRequest) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    await requireAdmin(request);
    const defaultState: QuizState = {
      current_question: 0,
      is_active: false,
      start_time: null,
      time_limit: 30,
      status: 'waiting',
    };

    await set(ref(database, 'quiz_state'), defaultState);
    await remove(ref(database, 'user_responses'));
    await remove(ref(database, 'nicknames'));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resetting quiz:', error);
    const message = error instanceof Error ? error.message : 'Failed to reset quiz';
    if (message === 'missing token' || message === 'not approved') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to reset quiz' }, { status: 500 });
  }
}
