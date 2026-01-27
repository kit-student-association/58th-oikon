import { NextResponse } from 'next/server';
import { ref, get, set } from 'firebase/database';
import { database, isFirebaseConfigured } from '@/lib/firebase';

export async function POST(request: Request) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 });
  }

  try {
    const { nickname, userId } = await request.json();

    if (!nickname || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (nickname.length > 20) {
      return NextResponse.json({ error: 'Nickname too long' }, { status: 400 });
    }

    // Check if nickname exists
    const nicknameRef = ref(database, `nicknames/${nickname}`);
    const snapshot = await get(nicknameRef);

    if (snapshot.exists()) {
      const existingUserId = snapshot.val();
      if (existingUserId !== userId) {
        return NextResponse.json({ error: 'Nickname already taken' }, { status: 400 });
      }
      // Same user, allow re-registration
      return NextResponse.json({ success: true, nickname });
    }

    // Set nickname
    await set(nicknameRef, userId);
    await set(ref(database, `user_responses/${userId}`), {
      nickname,
      created_at: Date.now(),
      answers: {},
    });

    return NextResponse.json({ success: true, nickname });
  } catch (error) {
    console.error('Error setting nickname:', error);
    return NextResponse.json({ error: 'Failed to set nickname' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  if (!isFirebaseConfigured || !database) {
    return NextResponse.json({ hasNickname: false });
  }

  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'userId required' }, { status: 400 });
    }

    const snapshot = await get(ref(database, `user_responses/${userId}/nickname`));

    if (snapshot.exists()) {
      return NextResponse.json({ hasNickname: true, nickname: snapshot.val() });
    }

    return NextResponse.json({ hasNickname: false });
  } catch (error) {
    console.error('Error checking nickname:', error);
    return NextResponse.json({ error: 'Failed to check nickname' }, { status: 500 });
  }
}
