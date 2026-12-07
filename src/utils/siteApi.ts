import {
  type User as FirebaseUser,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
import {
  auth,
  db,
  googleProvider,
  isAuthorizedAdminEmail,
  isFirebaseConfigured,
  storage,
} from '../lib/firebase';
import type { AuthUser, CallbackRequest, SiteData } from '../types';

const LOCAL_CACHE_KEY = 'mugil_sounds_site_cache_v2';
const PREVIEW_USER_KEY = 'mugil_sounds_preview_user_v2';
const PREVIEW_CALLBACKS_KEY = 'mugil_sounds_preview_callbacks_v1';
const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/jpg', 'image/webp']);
const SITE_COLLECTION = 'siteConfig';
const SITE_DOC_ID = 'public';
const CALLBACKS_COLLECTION = 'callbackRequests';

function loadCachedSiteData(): SiteData {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (raw) return JSON.parse(raw) as SiteData;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SITE_DATA;
}

function saveCachedSiteData(data: SiteData): void {
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

export function subscribeToSiteData(
  onData: (data: SiteData) => void
): () => void {
  if (!isFirebaseConfigured || !db) {
    onData(loadCachedSiteData());
    return () => {};
  }

  const docRef = doc(db, SITE_COLLECTION, SITE_DOC_ID);
  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as SiteData;
        saveCachedSiteData(data);
        onData(data);
      } else {
        onData(loadCachedSiteData());
      }
    },
    () => {
      onData(loadCachedSiteData());
    }
  );
  return unsubscribe;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const pendingNameByEmail = new Map<string, string>();

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

function mapFirebaseAuthError(err: unknown): Error {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return new Error('AUTH_INVALID_EMAIL');
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return new Error('AUTH_INVALID_CREDENTIALS');
    case 'auth/email-already-in-use':
      return new Error('AUTH_EMAIL_IN_USE');
    case 'auth/weak-password':
      return new Error('AUTH_WEAK_PASSWORD');
    case 'auth/too-many-requests':
      return new Error('AUTH_TOO_MANY_REQUESTS');
    case 'auth/network-request-failed':
      return new Error('AUTH_NETWORK_ERROR');
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return new Error('AUTH_POPUP_CLOSED');
    case 'auth/popup-blocked':
      return new Error('AUTH_POPUP_BLOCKED');
    case 'auth/operation-not-allowed':
      return new Error('AUTH_OPERATION_NOT_ALLOWED');
    case 'auth/unauthorized-domain':
      return new Error('AUTH_UNAUTHORIZED_DOMAIN');
    case 'auth/user-disabled':
      return new Error('AUTH_USER_DISABLED');
    default:
      return err instanceof Error && err.message.startsWith('AUTH_')
        ? err
        : new Error('AUTH_UNKNOWN');
  }
}

function buildAuthUser(
  email: string,
  displayName?: string | null,
  extra?: Partial<Omit<AuthUser, 'email' | 'displayName' | 'isAdmin'>>
): AuthUser {
  const cleanEmail = email.trim().toLowerCase();
  return {
    email: cleanEmail,
    displayName: displayName?.trim() || cleanEmail.split('@')[0],
    isAdmin: isAuthorizedAdminEmail(cleanEmail),
    ...extra,
  };
}

function buildAuthUserFromFirebase(fbUser: FirebaseUser): AuthUser {
  const cleanEmail = (fbUser.email ?? '').trim().toLowerCase();
  const resolvedName =
    fbUser.displayName?.trim() || pendingNameByEmail.get(cleanEmail) || null;
  return buildAuthUser(cleanEmail, resolvedName, {
    uid: fbUser.uid,
    photoURL: fbUser.photoURL ?? null,
    emailVerified: fbUser.emailVerified,
    providerId: fbUser.providerData[0]?.providerId,
  });
}

export function subscribeToAuthUser(
  onUser: (user: AuthUser | null) => void
): () => void {
  if (!isFirebaseConfigured || !auth) {
    try {
      const saved = window.sessionStorage.getItem(PREVIEW_USER_KEY);
      onUser(saved ? (JSON.parse(saved) as AuthUser) : null);
    } catch {
      onUser(null);
    }
    return () => {};
  }

  return onAuthStateChanged(auth, (fbUser) => {
    if (fbUser?.email) {
      onUser(buildAuthUserFromFirebase(fbUser));
    } else {
      onUser(null);
    }
  });
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<AuthUser> {
  const cleanEmail = email.trim().toLowerCase();
  if (!isValidEmail(cleanEmail)) {
    throw new Error('AUTH_INVALID_EMAIL');
  }
  if (!password) {
    throw new Error('AUTH_INVALID_CREDENTIALS');
  }

  if (!isFirebaseConfigured || !auth) {
    const user = buildAuthUser(cleanEmail, undefined, { emailVerified: true });
    try {
      window.sessionStorage.setItem(PREVIEW_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
    return user;
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    return buildAuthUserFromFirebase(cred.user);
  } catch (err) {
    throw mapFirebaseAuthError(err);
  }
}

export async function registerWithEmail(
  email: string,
  password: string,
  fullName = ''
): Promise<AuthUser> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = fullName.trim();
  if (cleanName.length < 2) {
    throw new Error('AUTH_NAME_REQUIRED');
  }
  if (!isValidEmail(cleanEmail)) {
    throw new Error('AUTH_INVALID_EMAIL');
  }
  if (password.length < 6) {
    throw new Error('AUTH_WEAK_PASSWORD');
  }

  if (!isFirebaseConfigured || !auth) {
    const user = buildAuthUser(cleanEmail, cleanName, { emailVerified: false });
    try {
      window.sessionStorage.setItem(PREVIEW_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
    return user;
  }

  pendingNameByEmail.set(cleanEmail, cleanName);
  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    await updateProfile(cred.user, { displayName: cleanName });
    void sendEmailVerification(cred.user).catch(() => {
      // Verification link failure should not block account creation
    });
    return buildAuthUser(cleanEmail, cleanName, {
      uid: cred.user.uid,
      photoURL: cred.user.photoURL ?? null,
      emailVerified: cred.user.emailVerified,
      providerId: cred.user.providerData[0]?.providerId ?? 'password',
    });
  } catch (err) {
    throw mapFirebaseAuthError(err);
  } finally {
    pendingNameByEmail.delete(cleanEmail);
  }
}

export async function signInWithGoogle(): Promise<AuthUser> {
  if (!isFirebaseConfigured || !auth || !googleProvider) {
    throw new Error('FIREBASE_NOT_CONFIGURED');
  }
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    if (!cred.user.email) {
      throw new Error('AUTH_INVALID_CREDENTIALS');
    }
    return buildAuthUserFromFirebase(cred.user);
  } catch (err) {
    throw mapFirebaseAuthError(err);
  }
}

export async function requestPasswordReset(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!isValidEmail(cleanEmail)) {
    throw new Error('AUTH_INVALID_EMAIL');
  }

  if (!isFirebaseConfigured || !auth) {
    return;
  }

  try {
    await sendPasswordResetEmail(auth, cleanEmail);
  } catch (err) {
    throw mapFirebaseAuthError(err);
  }
}

export async function resendVerificationEmail(): Promise<void> {
  if (!isFirebaseConfigured || !auth?.currentUser) {
    return;
  }
  try {
    await sendEmailVerification(auth.currentUser);
  } catch (err) {
    throw mapFirebaseAuthError(err);
  }
}

export async function signOutUser(): Promise<void> {
  if (!isFirebaseConfigured || !auth) {
    try {
      window.sessionStorage.removeItem(PREVIEW_USER_KEY);
    } catch {
      // ignore
    }
    return;
  }
  await signOut(auth);
}

export async function submitCallbackRequest(input: {
  userEmail: string;
  name: string;
  phone: string;
  purpose: 'sale' | 'rent' | 'both';
  message: string;
}): Promise<CallbackRequest> {
  const createdAt = new Date().toISOString();

  if (isFirebaseConfigured && db && auth?.currentUser) {
    const docRef = await addDoc(collection(db, CALLBACKS_COLLECTION), {
      ...input,
      userEmail: auth.currentUser.email,
      createdAt,
      serverTs: serverTimestamp(),
    });
    return {
      id: docRef.id,
      ...input,
      createdAt,
    };
  }

  const entry: CallbackRequest = {
    id: `cb-${Date.now()}`,
    ...input,
    createdAt,
  };
  try {
    const raw = window.localStorage.getItem(PREVIEW_CALLBACKS_KEY);
    const list = raw ? (JSON.parse(raw) as CallbackRequest[]) : [];
    window.localStorage.setItem(PREVIEW_CALLBACKS_KEY, JSON.stringify([entry, ...list]));
  } catch {
    // ignore
  }
  return entry;
}

export async function fetchCallbackRequests(): Promise<CallbackRequest[]> {
  if (isFirebaseConfigured && db && auth) {
    if (!isAuthorizedAdminEmail(auth.currentUser?.email)) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    const q = query(collection(db, CALLBACKS_COLLECTION), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CallbackRequest, 'id'>),
    }));
  }

  try {
    const raw = window.localStorage.getItem(PREVIEW_CALLBACKS_KEY);
    return raw ? (JSON.parse(raw) as CallbackRequest[]) : [];
  } catch {
    return [];
  }
}

export async function deleteCallbackRequest(id: string): Promise<void> {
  if (isFirebaseConfigured && db && auth) {
    if (!isAuthorizedAdminEmail(auth.currentUser?.email)) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    await deleteDoc(doc(db, CALLBACKS_COLLECTION, id));
    return;
  }
  try {
    const raw = window.localStorage.getItem(PREVIEW_CALLBACKS_KEY);
    const list = raw ? (JSON.parse(raw) as CallbackRequest[]) : [];
    window.localStorage.setItem(
      PREVIEW_CALLBACKS_KEY,
      JSON.stringify(list.filter((c) => c.id !== id))
    );
  } catch {
    // ignore
  }
}

export async function adminSaveSiteData(data: SiteData): Promise<SiteData> {
  if (isFirebaseConfigured && db && auth) {
    if (!isAuthorizedAdminEmail(auth.currentUser?.email)) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    await setDoc(doc(db, SITE_COLLECTION, SITE_DOC_ID), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  }
  saveCachedSiteData(data);
  return data;
}

export async function adminUploadImage(
  file: File,
  folder: 'products' | 'hero' = 'products'
): Promise<string> {
  if (!ALLOWED_MIME.has(file.type.toLowerCase())) {
    throw new Error('Only PNG, JPG, or WEBP images are supported');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image must be smaller than 10 MB');
  }

  if (isFirebaseConfigured && storage && auth) {
    if (!isAuthorizedAdminEmail(auth.currentUser?.email)) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const safeExt = ['png', 'jpg', 'jpeg', 'webp'].includes(ext) ? ext : 'jpg';
    const fileRef = ref(
      storage,
      `mugil-sounds/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`
    );
    await uploadBytes(fileRef, file, { contentType: file.type });
    return await getDownloadURL(fileRef);
  }

  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

export async function adminResetSiteData(): Promise<SiteData> {
  return await adminSaveSiteData(DEFAULT_SITE_DATA);
}
