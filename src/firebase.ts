import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  deleteDoc,
  collection,
  query,
  limit,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { ExternalGameProvider, Game, ImageVerificationStatus, Platform } from './types';
import { getCanonicalGameId, inferGameEdition } from './utils/imageVerification';

export const BOOTSTRAP_ADMIN_EMAIL = 'sharankishore733@gmail.com';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// CRITICAL: Always bind explicitly to the provisioned named Firestore database
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity test (detects offline / misconfigured database ID)
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration: client is offline.');
    }
  }
}
void testConnection();

export async function signInWithGoogle(): Promise<User | null> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export { onAuthStateChanged };
export type { User };

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists() && adminSnap.data()?.role === 'admin';
  } catch {
    return false;
  }
}

export interface FirestoreGameDoc {
  gameId: string;
  externalProvider: ExternalGameProvider;
  externalGameId: string | null;
  gameTitle: string;
  gameEdition: string;
  releaseYear: number;
  releaseDate: string;
  gameCover: string;
  gameLogo: string;
  gameIcon: string;
  screenshots: string[];
  developer: string;
  publisher: string;
  category: string;
  subcategory?: string;
  platform: Platform[];
  description: string;
  imageVerificationStatus: ImageVerificationStatus;
  trailerUrl?: string;
  officialUrl?: string;
  price?: string;
  priceType?: 'Free' | 'Paid' | 'Free to Play';
  rating?: number;
  ageRating?: string;
  featured?: boolean;
  updatedBy?: string;
}

export function mapFirestoreDocToGame(data: FirestoreGameDoc, existing?: Game): Game {
  const gameId = data.gameId;
  const numericMatch = gameId.match(/^SBG-(\d+)$/);
  const id = existing?.id ?? (numericMatch ? Number(numericMatch[1]) : gameId);
  const name = data.gameTitle || existing?.name || 'Untitled Game';
  const slug =
    existing?.slug ||
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + `-${gameId.toLowerCase()}`;
  const platforms: Platform[] =
    Array.isArray(data.platform) && data.platform.length > 0
      ? data.platform
      : existing?.platforms || ['PC'];

  const screenshots = Array.isArray(data.screenshots) ? data.screenshots.slice(0, 6) : [];
  const priceType = data.priceType || existing?.pricing?.type || 'Paid';
  const price = data.price || existing?.pricing?.price || (priceType === 'Free to Play' ? 'Free to Play' : '$29.99');

  return {
    ...(existing || {}),
    id,
    gameId,
    externalProvider: data.externalProvider || 'None',
    externalGameId: data.externalGameId ?? null,
    name,
    gameTitle: name,
    title: name,
    gameEdition: data.gameEdition || inferGameEdition(name),
    slug,
    category: data.category || existing?.category || 'Action',
    subcategory: data.subcategory || existing?.subcategory || 'General',
    description: data.description || existing?.description || '',
    developer: data.developer || existing?.developer || 'Unknown Studio',
    publisher: data.publisher || existing?.publisher || 'Unknown Publisher',
    releaseDate: data.releaseDate || existing?.releaseDate || `${data.releaseYear || 2024}-01-01`,
    releaseYear: data.releaseYear || existing?.releaseYear || 2024,
    rating: typeof data.rating === 'number' ? data.rating : existing?.rating ?? 4.5,
    reviewCount: existing?.reviewCount ?? 1000,
    ratingSource: existing?.ratingSource || 'Verified Players',
    ageRating: data.ageRating || existing?.ageRating || 'Teen',
    pricing: {
      type: priceType,
      price,
      currency: 'USD',
    },
    platforms,
    platform: platforms,
    stores: {
      ...(existing?.stores || {}),
      officialWebsite: data.officialUrl || existing?.stores?.officialWebsite || null,
    },
    images: {
      logo: data.gameLogo || '',
      icon: data.gameIcon || data.gameCover || '',
      poster: data.gameCover || '',
      banner: data.gameCover || '',
      screenshots,
    },
    gameCover: data.gameCover || '',
    gameLogo: data.gameLogo || '',
    gameIcon: data.gameIcon || data.gameCover || '',
    poster: data.gameCover || '',
    logo: data.gameLogo || '',
    screenshots,
    trailerUrl: data.trailerUrl ?? existing?.trailerUrl ?? undefined,
    officialUrl: data.officialUrl ?? existing?.officialUrl ?? undefined,
    imageVerificationStatus: data.imageVerificationStatus || 'Pending verification',
    featured: typeof data.featured === 'boolean' ? data.featured : existing?.featured ?? false,
    popular: existing?.popular ?? true,
    tags: existing?.tags || [data.category || 'Action'],
    updatedBy: data.updatedBy,
    _isFirebaseSynced: true,
  };
}

/**
 * Subscribe to verified game overrides & additions stored in Firestore `/games`.
 */
export function subscribeToFirebaseGames(
  onUpdate: (records: FirestoreGameDoc[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const gamesQuery = query(collection(db, 'games'), limit(500));
  return onSnapshot(
    gamesQuery,
    (snapshot) => {
      const list: FirestoreGameDoc[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data() as FirestoreGameDoc;
        if (d && d.gameId) {
          list.push(d);
        }
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Firestore /games listener error:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Save or update a verified game record in Firestore `/games/{gameId}`.
 * Admin-only (enforced by Firestore Security Rules).
 */
export async function saveGameToFirebase(game: Partial<Game>): Promise<string> {
  const canonicalId = getCanonicalGameId(game);
  const path = `games/${canonicalId}`;
  const safeTitle = (game.gameTitle || game.name || game.title || '').trim();
  const safeYear = Number(game.releaseYear) || new Date().getFullYear();
  const safePlatforms: Platform[] =
    Array.isArray(game.platforms) && game.platforms.length > 0
      ? game.platforms.slice(0, 12)
      : ['PC'];
  const safeScreenshots = (game.screenshots || game.images?.screenshots || [])
    .filter((s) => typeof s === 'string' && s.trim().length > 0)
    .slice(0, 6);

  const payload = {
    gameId: canonicalId,
    externalProvider: game.externalProvider || 'None',
    externalGameId: game.externalGameId ? String(game.externalGameId).trim() : null,
    gameTitle: safeTitle.slice(0, 200),
    gameEdition: (game.gameEdition || inferGameEdition(safeTitle)).slice(0, 120),
    releaseYear: Math.min(2035, Math.max(1970, Math.round(safeYear))),
    releaseDate: (game.releaseDate || `${safeYear}-01-01`).slice(0, 40),
    gameCover: (game.gameCover ?? game.images?.poster ?? '').slice(0, 260000),
    gameLogo: (game.gameLogo ?? game.images?.logo ?? '').slice(0, 260000),
    gameIcon: (game.gameIcon ?? game.images?.icon ?? game.gameCover ?? '').slice(0, 260000),
    screenshots: safeScreenshots,
    developer: (game.developer || 'Unknown Studio').trim().slice(0, 160),
    publisher: (game.publisher || game.developer || 'Unknown Publisher').trim().slice(0, 160),
    category: String(game.category || 'Action').slice(0, 80),
    subcategory: String(game.subcategory || 'General').slice(0, 100),
    platform: safePlatforms,
    description: (game.description || `${safeTitle} official game listing.`).trim().slice(0, 3000),
    imageVerificationStatus: (game.imageVerificationStatus || 'Pending verification') as ImageVerificationStatus,
    trailerUrl: (game.trailerUrl || '').trim().slice(0, 500),
    officialUrl: (game.officialUrl || game.stores?.officialWebsite || '').trim().slice(0, 500),
    price: String(game.pricing?.price || 'Free to Play').slice(0, 40),
    priceType: (game.pricing?.type || 'Free to Play') as 'Free' | 'Paid' | 'Free to Play',
    rating: Math.min(5, Math.max(0, Number(game.rating ?? 4.5))),
    ageRating: String(game.ageRating || 'Teen').slice(0, 40),
    featured: Boolean(game.featured),
    updatedBy: auth.currentUser?.email || auth.currentUser?.uid || 'admin',
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'games', canonicalId), payload);
    return canonicalId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

/**
 * Remove a custom or overridden game record from Firestore `/games/{gameId}`.
 */
export async function deleteGameFromFirebase(gameId: string): Promise<void> {
  const path = `games/${gameId}`;
  try {
    await deleteDoc(doc(db, 'games', gameId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

/**
 * Load user bookmarks from `/users/{uid}`.
 */
export async function loadUserBookmarksFromFirebase(user: User): Promise<string[] | null> {
  const path = `users/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const b = snap.data()?.bookmarks;
      return Array.isArray(b) ? b.map(String) : [];
    }
    return null;
  } catch (err) {
    console.warn('Could not load user bookmarks from Firestore:', path, err);
    return null;
  }
}

/**
 * Save user bookmarks to `/users/{uid}`.
 */
export async function saveUserBookmarksToFirebase(
  user: User,
  bookmarks: (string | number)[]
): Promise<void> {
  if (!user.email) return;
  const path = `users/${user.uid}`;
  try {
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || 'Gamer',
      bookmarks: bookmarks.map(String).slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Could not persist bookmarks to Firestore:', path, err);
  }
}
