import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import { requireAdmin } from '@/lib/adminAuthServer';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const me = await requireAdmin(request);
    if (!adminDb) {
      return NextResponse.json({ error: 'Firebase Admin 未設定' }, { status: 500 });
    }

    const body = (await request.json()) as { uid?: string };
    const uid = body.uid?.trim();
    if (!uid) {
      return NextResponse.json({ error: 'uid が必要です' }, { status: 400 });
    }

    if (uid === me.uid) {
      return NextResponse.json({ error: '自分自身は削除できません。' }, { status: 403 });
    }

    await adminDb.ref(`adminApprovals/${uid}`).remove();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : 'revoke failed';
    if (message === 'missing token' || message === 'not approved') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to revoke admin' }, { status: 500 });
  }
}
