import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (process.env.NEXT_PUBLIC_STATE !== 'develop') {
      return NextResponse.json({ error: 'Not allowed' }, { status: 403 });
    }
    if (!adminAuth || !adminDb) {
      return NextResponse.json({ error: 'Firebase Admin 未設定' }, { status: 500 });
    }

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: 'Missing token' }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(token);
    await adminDb.ref(`adminApprovals/${decoded.uid}`).set({
      email: decoded.email ?? null,
      approvedAt: new Date().toISOString(),
      approvedVia: 'dev-self',
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Approval failed' }, { status: 500 });
  }
}
