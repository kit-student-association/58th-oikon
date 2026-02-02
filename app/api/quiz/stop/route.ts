import { NextResponse, NextRequest } from 'next/server';
import { ref, update } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';
import { requireAdmin } from '@/lib/adminAuthServer';

export async function POST(request: NextRequest) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    await requireAdmin(request);
    await update(ref(database, 'quiz_state'), {
      is_active: false,
      status: 'timeup',
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error stopping question:', error);
    const message = error instanceof Error ? error.message : 'Failed to stop question';
    if (message === 'missing token' || message === 'not approved') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to stop question' }, { status: 500 });
  }
}
