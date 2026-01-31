import { NextRequest } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';

export type AdminCheckResult = {
  uid: string;
  email: string | null;
};

const getBearerToken = (req: NextRequest): string | null => {
  const header = req.headers.get('authorization');
  if (!header) return null;
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) return null;
  return token;
};

export const requireAdmin = async (req: NextRequest): Promise<AdminCheckResult> => {
  if (!adminAuth || !adminDb) {
    throw new Error('firebase-admin is not configured');
  }

  const token = getBearerToken(req);
  if (!token) {
    throw new Error('missing token');
  }

  const decoded = await adminAuth.verifyIdToken(token);
  const snapshot = await adminDb.ref(`adminApprovals/${decoded.uid}`).get();
  if (!snapshot.exists()) {
    throw new Error('not approved');
  }

  return { uid: decoded.uid, email: decoded.email ?? null };
};
