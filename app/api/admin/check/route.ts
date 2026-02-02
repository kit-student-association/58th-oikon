import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    if (!adminAuth || !adminDb) {
      return NextResponse.json({ approved: false, error: 'Firebase Admin 未設定' }, { status: 500 });
    }

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ approved: false, error: 'Missing token' }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(token);
    const snapshot = await adminDb.ref(`adminApprovals/${decoded.uid}`).get();

    return NextResponse.json({ approved: snapshot.exists() });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ approved: false, error: 'Unauthorized' }, { status: 401 });
  }
}
