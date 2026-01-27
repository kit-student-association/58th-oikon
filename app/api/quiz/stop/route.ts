import { NextResponse } from 'next/server';
import { ref, update } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';

export async function POST() {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    await update(ref(database, 'quiz_state'), {
      is_active: false,
      status: 'timeup',
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error stopping question:', error);
    return NextResponse.json({ error: 'Failed to stop question' }, { status: 500 });
  }
}
