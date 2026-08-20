import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getDatabase, Database } from 'firebase/database';
import { getAuth, Auth } from 'firebase/auth';

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  databaseURL: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

function resolveEnvDatabaseUrl(): string {
  const customRtdb = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || process.env.FIREBASE_DATABASE_URL;
  if (customRtdb && customRtdb.trim()) {
    return customRtdb.trim();
  }

  const genericDb = process.env.DATABASE_URL;
  if (genericDb && (genericDb.startsWith('http://') || genericDb.startsWith('https://'))) {
    return genericDb.trim();
  }

  return 'https://yevia-f7b62-default-rtdb.firebaseio.com';
}

function resolveProjectId(dbUrl: string): string {
  const envProjectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (envProjectId && envProjectId !== 'yevia-app') {
    return envProjectId;
  }
  try {
    const url = new URL(dbUrl);
    const hostParts = url.hostname.split('.');
    if (hostParts[0]) {
      return hostParts[0].replace(/-default-rtdb$/, '');
    }
  } catch (e) {}
  return envProjectId || 'yevia-f7b62';
}

const resolvedDbUrl = resolveEnvDatabaseUrl();
const resolvedProjectId = resolveProjectId(resolvedDbUrl);

const DEFAULT_FIREBASE_CONFIG: FirebaseClientConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyBlv45LcZ3sFYkmvrJfthB600_B5rvjBoA',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || `${resolvedProjectId}.firebaseapp.com`,
  databaseURL: resolvedDbUrl,
  projectId: resolvedProjectId,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || `${resolvedProjectId}.firebasestorage.app`,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '641776027617',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:641776027617:web:11303659034238ad9af4a0',
  measurementId: 'G-1QB6MHVYHW',
};

export function getActiveFirebaseConfig(): FirebaseClientConfig {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('yevia_firebase_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.databaseURL || parsed.apiKey) {
          return { ...DEFAULT_FIREBASE_CONFIG, ...parsed };
        }
      }
    } catch (e) {}
  }
  return DEFAULT_FIREBASE_CONFIG;
}

const initialConfig = getActiveFirebaseConfig();

// Initialize Firebase App (Singleton Pattern)
export const firebaseApp: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(initialConfig);

// Initialize Realtime Database with resolved Database URL
export const realtimeDb: Database = getDatabase(firebaseApp, initialConfig.databaseURL);

// Initialize Firebase Auth
export const firebaseAuth: Auth = getAuth(firebaseApp);
