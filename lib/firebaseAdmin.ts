import admin from 'firebase-admin';

type ServiceAccount = {
  project_id: string;
  client_email: string;
  private_key: string;
};

const getServiceAccount = (): ServiceAccount | null => {
  const json = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON;
  if (json) {
    try {
      return JSON.parse(json) as ServiceAccount;
    } catch (error) {
      console.error('Invalid FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON:', error);
      return null;
    }
  }

  const path = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_PATH;
  if (!path) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require(path) as ServiceAccount;
  } catch (error) {
    console.error('Failed to load FIREBASE_ADMIN_SERVICE_ACCOUNT_PATH:', error);
    return null;
  }
};

const serviceAccount = getServiceAccount();

if (!admin.apps.length) {
  if (!serviceAccount) {
    console.warn('Firebase Admin is not configured.');
  } else {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    });
  }
}

const adminAuth = admin.apps.length ? admin.auth() : null;
const adminDb = admin.apps.length ? admin.database() : null;

export { adminAuth, adminDb };
