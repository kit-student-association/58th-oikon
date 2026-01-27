import { NextResponse } from 'next/server';
import { ref, get, set } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { QuizState } from '@/types/quiz';

const defaultState: QuizState = {
  current_question: 0,
  is_active: false,
  start_time: null,
  time_limit: 30,
  status: 'waiting',
};

export async function GET() {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json(defaultState);
  }

  try {
    const snapshot = await get(ref(database, 'quiz_state'));
    const data = snapshot.val();

    if (!data) {
      return NextResponse.json(defaultState);
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching quiz state:', error);
    return NextResponse.json({ error: 'Failed to fetch quiz state' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    const body: QuizState = await request.json();
    await set(ref(database, 'quiz_state'), body);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating quiz state:', error);
    return NextResponse.json({ error: 'Failed to update quiz state' }, { status: 500 });
  }
}
