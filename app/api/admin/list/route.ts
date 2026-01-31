import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import { requireAdmin } from '@/lib/adminAuthServer';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    if (!adminDb) {
      return NextResponse.json({ error: 'Firebase Admin 未設定' }, { status: 500 });
    }

    const snapshot = await adminDb.ref('adminApprovals').get();
    const value = snapshot.val() as Record<string, { email?: string; approvedAt?: string }>
      | null;

    const admins = value
      ? Object.entries(value).map(([uid, data]) => ({
          uid,
          email: data?.email ?? null,
          approvedAt: data?.approvedAt ?? null,
        }))
      : [];

    admins.sort((a, b) => (a.email || '').localeCompare(b.email || ''));

    return NextResponse.json({ admins });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : 'list failed';
    if (message === 'missing token' || message === 'not approved') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to list admins' }, { status: 500 });
  }
}
