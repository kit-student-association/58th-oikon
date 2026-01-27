import { NextResponse } from 'next/server';
import { ref, update } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';

export async function POST(request: Request) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    const { question_number } = await request.json();

    if (!question_number || question_number < 1 || question_number > 8) {
      return NextResponse.json({ error: 'Invalid question number' }, { status: 400 });
    }

    await update(ref(database, 'quiz_state'), {
      current_question: question_number,
      is_active: true,
      start_time: Date.now(),
      status: 'active',
    });

    return NextResponse.json({ success: true, question_number });
  } catch (error) {
    console.error('Error starting question:', error);
    return NextResponse.json({ error: 'Failed to start question' }, { status: 500 });
  }
}
