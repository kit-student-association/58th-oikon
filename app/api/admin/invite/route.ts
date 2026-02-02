import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';
import { requireAdmin } from '@/lib/adminAuthServer';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (!adminAuth || !adminDb) {
      return NextResponse.json({ error: 'Firebase Admin 未設定' }, { status: 500 });
    }

    await requireAdmin(request);

    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json({ error: 'メールアドレスが必要です。' }, { status: 400 });
    }

    let user = await adminAuth.getUserByEmail(email).catch(() => null);
    if (!user) {
      user = await adminAuth.createUser({
        email,
        emailVerified: false,
      });
    }

    await adminDb.ref(`adminApprovals/${user.uid}`).set({
      email,
      invitedAt: new Date().toISOString(),
      invitedBy: 'admin',
    });

    return NextResponse.json({ ok: true, email });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : 'invite failed';
    if (message === 'missing token' || message === 'not approved') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: '招待に失敗しました。' }, { status: 500 });
  }
}
