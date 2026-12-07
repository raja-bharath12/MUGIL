import { type Analytics, getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { type FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { type Auth, GoogleAuthProvider, getAuth } from 'firebase/auth';
import { type Firestore, getFirestore } from 'firebase/firestore';
import { type FirebaseStorage, getStorage } from 'firebase/storage';

export const AUTHORIZED_ADMIN_EMAIL = 'mugilsounds72@gmail.com';

export function isAuthorizedAdminEmail(email: string | null | undefined): boolean {
  return (email ?? '').trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;
}

export function isAuthorizedAdminAccount(params: {
  email: string | null | undefined;
  emailVerified?: boolean;
  providerIds?: string[];
}): boolean {
  if (!isAuthorizedAdminEmail(params.email)) return false;
  const usesGoogle = (params.providerIds ?? []).includes('google.com');
  return Boolean(params.emailVerified) && usesGoogle;
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.storageBucket
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let googleProvider: GoogleAuthProvider | null = null;
let analytics: Analytics | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({
    prompt: 'select_account',
  });

  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    void isAnalyticsSupported()
      .then((supported) => {
        if (supported && app) {
          analytics = getAnalytics(app);
        }
      })
      .catch(() => {
        // Ignore analytics initialization errors when blocked by the browser
      });
  }
}

export { analytics, auth, db, googleProvider, storage };
