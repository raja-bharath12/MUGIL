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
  getDoc,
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
  isAuthorizedAdminAccount,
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
const SITE_IMAGES_COLLECTION = 'siteImages';
const FSIMG_PREFIX = 'fsimg://';
const MAX_INLINE_DOC_BYTES = 950_000;
const USE_FIREBASE_STORAGE = import.meta.env.VITE_ENABLE_FIREBASE_STORAGE === 'true';
const CALLBACKS_COLLECTION = 'callbackRequests';

const imageDataUrlCache = new Map<string, string>();
const savedImageIds = new Set<string>();

function hashStringPair(value: string): string {
  let h1 = 2166136261;
  let h2 = 5381;
  for (let i = 0; i < value.length; i += 1) {
    const c = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = (Math.imul(h2, 33) ^ c) >>> 0;
  }
  return `img-${h1.toString(36)}-${h2.toString(36)}-${value.length.toString(36)}`;
}

function transformStringsDeep(value: unknown, mapper: (str: string) => string): unknown {
  if (typeof value === 'string') {
    return mapper(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => transformStringsDeep(item, mapper));
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = transformStringsDeep(v, mapper);
    }
    return out;
  }
  return value;
}

function collectStringsDeep(value: unknown, predicate: (str: string) => boolean, out: Set<string>): void {
  if (typeof value === 'string') {
    if (predicate(value)) out.add(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      collectStringsDeep(item, predicate, out);
    }
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const v of Object.values(value)) {
      collectStringsDeep(v, predicate, out);
    }
  }
}

async function hydrateSiteDataImages(raw: SiteData): Promise<SiteData> {
  if (!db) return raw;
  const refs = new Set<string>();
  collectStringsDeep(raw, (s) => s.startsWith(FSIMG_PREFIX), refs);
  if (refs.size === 0) return raw;

  const missingIds = Array.from(refs)
    .map((r) => r.slice(FSIMG_PREFIX.length))
    .filter((id) => id && !imageDataUrlCache.has(id));

  if (missingIds.length > 0) {
    const firestoreDb = db;
    await Promise.all(
      missingIds.map(async (id) => {
        try {
          const snap = await getDoc(doc(firestoreDb, SITE_IMAGES_COLLECTION, id));
          if (snap.exists()) {
            const dataUrl = snap.data()?.dataUrl;
            if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
              imageDataUrlCache.set(id, dataUrl);
              savedImageIds.add(id);
            }
          }
        } catch {
          // ignore individual image fetch failure
        }
      })
    );
  }

  return transformStringsDeep(raw, (str) => {
    if (!str.startsWith(FSIMG_PREFIX)) return str;
    const id = str.slice(FSIMG_PREFIX.length);
    return imageDataUrlCache.get(id) ?? str;
  }) as SiteData;
}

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

  let snapshotSeq = 0;
  const docRef = doc(db, SITE_COLLECTION, SITE_DOC_ID);
  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      const seq = ++snapshotSeq;
      if (snapshot.exists()) {
        const rawData = snapshot.data() as SiteData;
        void hydrateSiteDataImages(rawData)
          .then((hydrated) => {
            if (seq !== snapshotSeq) return;
            saveCachedSiteData(hydrated);
            onData(hydrated);
          })
          .catch(() => {
            if (seq !== snapshotSeq) return;
            onData(loadCachedSiteData());
          });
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
  extra?: Partial<Omit<AuthUser, 'email' | 'displayName'>>
): AuthUser {
  const cleanEmail = email.trim().toLowerCase();
  const { isAdmin, ...rest } = extra ?? {};
  return {
    email: cleanEmail,
    displayName: displayName?.trim() || cleanEmail.split('@')[0],
    isAdmin: isAdmin ?? isAuthorizedAdminEmail(cleanEmail),
    ...rest,
  };
}

function isCurrentFirebaseUserAdmin(): boolean {
  const current = auth?.currentUser;
  if (!current) return false;
  return isAuthorizedAdminAccount({
    email: current.email,
    emailVerified: current.emailVerified,
    providerIds: current.providerData.map((p) => p.providerId),
  });
}

function buildAuthUserFromFirebase(fbUser: FirebaseUser): AuthUser {
  const cleanEmail = (fbUser.email ?? '').trim().toLowerCase();
  const resolvedName =
    fbUser.displayName?.trim() || pendingNameByEmail.get(cleanEmail) || null;
  const providerIds = fbUser.providerData.map((p) => p.providerId);
  return buildAuthUser(cleanEmail, resolvedName, {
    uid: fbUser.uid,
    photoURL: fbUser.photoURL ?? null,
    emailVerified: fbUser.emailVerified,
    providerId: providerIds[0],
    isAdmin: isAuthorizedAdminAccount({
      email: cleanEmail,
      emailVerified: fbUser.emailVerified,
      providerIds,
    }),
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
      isAdmin: false,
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

export async function refreshCurrentAuthUser(): Promise<AuthUser | null> {
  if (!isFirebaseConfigured || !auth?.currentUser) {
    return null;
  }
  await auth.currentUser.reload();
  await auth.currentUser.getIdToken(true);
  return auth.currentUser.email ? buildAuthUserFromFirebase(auth.currentUser) : null;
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

export function buildTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (!cleaned) return 'tel:';
  if (cleaned.startsWith('+')) {
    const digits = cleaned.slice(1).replace(/\D/g, '');
    return `tel:+${digits}`;
  }
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length === 10) return `tel:+91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `tel:+91${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export function buildWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

export function buildWhatsappUrl(raw: string, text?: string): string {
  const digits = buildWhatsappDigits(raw);
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatWhatsappDisplay(raw: string): string {
  const digits = buildWhatsappDigits(raw);
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return digits ? `+${digits}` : raw;
}

export function buildInstagramUrl(urlOrHandle: string, fallbackHandle = ''): string {
  const raw = urlOrHandle.trim() || fallbackHandle.trim();
  if (!raw) return 'https://instagram.com/';
  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }
  if (/instagram\.com/i.test(raw)) {
    return `https://${raw.replace(/^\/+/, '')}`;
  }
  const cleanHandle = raw.replace(/^@+/, '').replace(/\s+/g, '');
  return `https://instagram.com/${cleanHandle}`;
}

export function formatInstagramHandle(handle: string, url = ''): string {
  const trimmed = handle.trim();
  if (trimmed) {
    return `@${trimmed.replace(/^@+/, '')}`;
  }
  const match = url.match(/instagram\.com\/([^/?#]+)/i);
  if (match && match[1]) {
    return `@${match[1].replace(/^@+/, '')}`;
  }
  return '@instagram';
}

async function sendCallbackNotificationEmail(payload: {
  ownerEmail?: string;
  userEmail: string;
  name: string;
  phone: string;
  purposeLabel: string;
  message: string;
}): Promise<boolean> {
  const cleanOwnerEmail = (payload.ownerEmail ?? '').trim();
  if (!isValidEmail(cleanOwnerEmail)) {
    return false;
  }

  try {
    const apiRes = await withTimeout(
      fetch('/api/callback-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerEmail: cleanOwnerEmail,
          userEmail: payload.userEmail,
          name: payload.name,
          phone: payload.phone,
          purposeLabel: payload.purposeLabel,
          message: payload.message,
        }),
      }),
      4500,
      'Email API timeout'
    );
    if (apiRes.ok) {
      const json = (await apiRes.json()) as { sent?: boolean };
      if (json.sent) return true;
    }
  } catch {
    // Fall back to FormSubmit
  }

  try {
    const formRes = await withTimeout(
      fetch(`https://formsubmit.co/ajax/${encodeURIComponent(cleanOwnerEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          phone: payload.phone,
          customerEmail: payload.userEmail,
          purpose: payload.purposeLabel,
          message: payload.message,
          _subject: `MUGIL SOUNDS Callback Request — ${payload.name} (${payload.phone})`,
          _replyto: payload.userEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      }),
      8000,
      'FormSubmit timeout'
    );
    if (formRes.ok) {
      const json = (await formRes.json()) as { success?: boolean | string };
      return json.success === true || json.success === 'true';
    }
  } catch {
    // Email delivery unavailable; Firestore + mailto fallback still work
  }

  return false;
}

export interface CallbackSubmitResult extends CallbackRequest {
  emailDelivered: boolean;
}

export async function submitCallbackRequest(input: {
  userEmail: string;
  name: string;
  phone: string;
  purpose: 'sale' | 'rent' | 'both';
  message: string;
  ownerEmail?: string;
  purposeLabel?: string;
}): Promise<CallbackSubmitResult> {
  const createdAt = new Date().toISOString();
  const baseFields = {
    userEmail: input.userEmail,
    name: input.name,
    phone: input.phone,
    purpose: input.purpose,
    message: input.message,
  };

  let entry: CallbackRequest;
  if (isFirebaseConfigured && db && auth?.currentUser) {
    const resolvedUserEmail = auth.currentUser.email ?? input.userEmail;
    const docRef = await withTimeout(
      addDoc(collection(db, CALLBACKS_COLLECTION), {
        ...baseFields,
        userEmail: resolvedUserEmail,
        createdAt,
        serverTs: serverTimestamp(),
      }),
      10000,
      'Could not save callback request. Please check your connection.'
    );
    entry = {
      id: docRef.id,
      ...baseFields,
      userEmail: resolvedUserEmail,
      createdAt,
    };
  } else {
    entry = {
      id: `cb-${Date.now()}`,
      ...baseFields,
      createdAt,
    };
    try {
      const raw = window.localStorage.getItem(PREVIEW_CALLBACKS_KEY);
      const list = raw ? (JSON.parse(raw) as CallbackRequest[]) : [];
      window.localStorage.setItem(PREVIEW_CALLBACKS_KEY, JSON.stringify([entry, ...list]));
    } catch {
      // ignore
    }
  }

  const emailDelivered = await sendCallbackNotificationEmail({
    ownerEmail: input.ownerEmail,
    userEmail: entry.userEmail,
    name: entry.name,
    phone: entry.phone,
    purposeLabel: input.purposeLabel ?? input.purpose,
    message: entry.message,
  });

  return {
    ...entry,
    emailDelivered,
  };
}

function loadPreviewCallbacks(): CallbackRequest[] {
  try {
    const raw = window.localStorage.getItem(PREVIEW_CALLBACKS_KEY);
    return raw ? (JSON.parse(raw) as CallbackRequest[]) : [];
  } catch {
    return [];
  }
}

export function subscribeToCallbackRequests(
  onData: (items: CallbackRequest[]) => void,
  onError?: (err: Error) => void
): () => void {
  if (isFirebaseConfigured && db && auth) {
    if (!isCurrentFirebaseUserAdmin()) {
      onError?.(new Error('UNAUTHORIZED_ACCOUNT'));
      return () => {};
    }
    const q = query(collection(db, CALLBACKS_COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => {
        onData(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CallbackRequest, 'id'>),
          }))
        );
      },
      (err) => {
        onError?.(err instanceof Error ? err : new Error('CALLBACKS_LOAD_FAILED'));
      }
    );
  }

  queueMicrotask(() => onData(loadPreviewCallbacks()));
  return () => {};
}

export async function fetchCallbackRequests(): Promise<CallbackRequest[]> {
  if (isFirebaseConfigured && db && auth) {
    if (!isCurrentFirebaseUserAdmin()) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    const q = query(collection(db, CALLBACKS_COLLECTION), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CallbackRequest, 'id'>),
    }));
  }

  return loadPreviewCallbacks();
}

export async function deleteCallbackRequest(id: string): Promise<void> {
  if (isFirebaseConfigured && db && auth) {
    if (!isCurrentFirebaseUserAdmin()) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    await deleteDoc(doc(db, CALLBACKS_COLLECTION, id));
    return;
  }
  try {
    const list = loadPreviewCallbacks();
    window.localStorage.setItem(
      PREVIEW_CALLBACKS_KEY,
      JSON.stringify(list.filter((c) => c.id !== id))
    );
  } catch {
    // ignore
  }
}

function stripUndefinedDeep<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function withTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error(timeoutMessage));
    }, ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function formatAdminFirebaseError(err: unknown, fallback: string): Error {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  if (code === 'permission-denied' || code === 'storage/unauthorized') {
    return new Error(
      'Permission denied by Firebase Rules. Please publish firestore.rules and storage.rules in Firebase Console.'
    );
  }
  if (code === 'unavailable' || code === 'deadline-exceeded') {
    return new Error(
      'Could not reach Firebase Firestore. Check your internet connection and verify Firestore Database is enabled.'
    );
  }
  if (err instanceof Error && err.message) {
    return err;
  }
  return new Error(fallback);
}

async function offloadDataImagesToFirestore(data: SiteData): Promise<SiteData> {
  if (!db) return data;
  const dataUrls = new Set<string>();
  collectStringsDeep(data, (s) => s.startsWith('data:image/'), dataUrls);
  if (dataUrls.size === 0) return data;

  const firestoreDb = db;
  const urlToRef = new Map<string, string>();
  let collectionDenied = false;

  for (const dataUrl of dataUrls) {
    const id = hashStringPair(dataUrl);
    imageDataUrlCache.set(id, dataUrl);
    if (savedImageIds.has(id)) {
      urlToRef.set(dataUrl, `${FSIMG_PREFIX}${id}`);
      continue;
    }
    if (collectionDenied) continue;

    try {
      await withTimeout(
        setDoc(doc(firestoreDb, SITE_IMAGES_COLLECTION, id), {
          dataUrl,
          updatedAt: serverTimestamp(),
        }),
        8000,
        'Image upload timed out.'
      );
      savedImageIds.add(id);
      urlToRef.set(dataUrl, `${FSIMG_PREFIX}${id}`);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      if (code === 'permission-denied') {
        collectionDenied = true;
      }
    }
  }

  if (urlToRef.size === 0) {
    return data;
  }

  return transformStringsDeep(data, (str) => urlToRef.get(str) ?? str) as SiteData;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

function encodeCanvasCompact(
  canvas: HTMLCanvasElement,
  preferredQualities: number[]
): string {
  for (const quality of preferredQualities) {
    const webp = canvas.toDataURL('image/webp', quality);
    if (webp.startsWith('data:image/webp') && webp.length <= 135_000) {
      return webp;
    }
    const jpeg = canvas.toDataURL('image/jpeg', quality);
    if (jpeg.length <= 135_000) {
      return jpeg;
    }
  }
  const fallbackWebp = canvas.toDataURL('image/webp', 0.5);
  return fallbackWebp.startsWith('data:image/webp')
    ? fallbackWebp
    : canvas.toDataURL('image/jpeg', 0.55);
}

async function compressImageToDataUrl(file: File): Promise<string> {
  if (file.size <= 40 * 1024) {
    return await readFileAsDataUrl(file);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode image file'));
      el.src = objectUrl;
    });

    const renderScaled = (maxDim: number, qualities: number[]) => {
      const maxSide = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height, 1);
      const scale = Math.min(1, maxDim / maxSide);
      const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
      const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas 2D context unavailable');
      }
      ctx.drawImage(img, 0, 0, width, height);
      return encodeCanvasCompact(canvas, qualities);
    };

    const firstPass = renderScaled(960, [0.8, 0.68, 0.56, 0.45]);
    if (firstPass.length <= 145_000) {
      return firstPass;
    }
    return renderScaled(720, [0.65, 0.52, 0.42]);
  } catch {
    return await readFileAsDataUrl(file);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function adminSaveSiteData(data: SiteData): Promise<SiteData> {
  const sanitized = stripUndefinedDeep(data);
  if (isFirebaseConfigured && db && auth) {
    if (!isCurrentFirebaseUserAdmin()) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    try {
      const payloadForFirestore = await offloadDataImagesToFirestore(sanitized);
      const encodedBytes = new TextEncoder().encode(JSON.stringify(payloadForFirestore)).length;
      if (encodedBytes > MAX_INLINE_DOC_BYTES) {
        throw new Error(
          'Too much inline image data for a single Firestore document (1 MB limit). Add the siteImages rule in Firebase Console -> Firestore Rules to store unlimited photos for free, or use image URLs.'
        );
      }

      await withTimeout(
        setDoc(doc(db, SITE_COLLECTION, SITE_DOC_ID), {
          ...payloadForFirestore,
          updatedAt: serverTimestamp(),
        }),
        12000,
        'Save timed out waiting for Firestore. Publish firestore.rules in Firebase Console and check your network.'
      );
    } catch (err) {
      throw formatAdminFirebaseError(err, 'Failed to save changes to Firestore');
    }
  }
  saveCachedSiteData(sanitized);
  return sanitized;
}

export async function adminUploadImage(
  file: File,
  folder: 'products' | 'hero' = 'products'
): Promise<string> {
  if (!ALLOWED_MIME.has(file.type.toLowerCase())) {
    throw new Error('Only PNG, JPG, or WEBP images are supported');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Image must be smaller than 15 MB');
  }

  if (USE_FIREBASE_STORAGE && isFirebaseConfigured && storage && auth) {
    if (!isCurrentFirebaseUserAdmin()) {
      throw new Error('UNAUTHORIZED_ACCOUNT');
    }
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeExt = ['png', 'jpg', 'jpeg', 'webp'].includes(ext) ? ext : 'jpg';
      const fileRef = ref(
        storage,
        `mugil-sounds/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`
      );
      await withTimeout(
        uploadBytes(fileRef, file, { contentType: file.type }),
        30000,
        'Image upload timed out. Publish storage.rules in Firebase Console and check your network.'
      );
      return await getDownloadURL(fileRef);
    } catch (err) {
      throw formatAdminFirebaseError(err, 'Failed to upload image to Firebase Storage');
    }
  }

  if (isFirebaseConfigured && auth && !isCurrentFirebaseUserAdmin()) {
    throw new Error('UNAUTHORIZED_ACCOUNT');
  }

  return await compressImageToDataUrl(file);
}

export async function adminResetSiteData(): Promise<SiteData> {
  return await adminSaveSiteData(DEFAULT_SITE_DATA);
}
