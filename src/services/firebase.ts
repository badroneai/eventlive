import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
  type Auth,
  type AuthProvider,
} from 'firebase/auth'
import {
  getFirestore,
  enableIndexedDbPersistence,
  type Firestore,
} from 'firebase/firestore'
import { getStorage, type FirebaseStorage } from 'firebase/storage'

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY
const hasValidConfig =
  typeof apiKey === 'string' &&
  apiKey.length > 0 &&
  apiKey !== 'YOUR_API_KEY'

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let storage: FirebaseStorage | null = null
let googleProvider: GoogleAuthProvider | null = null

if (hasValidConfig) {
  const firebaseConfig = {
    apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId:             import.meta.env.VITE_FIREBASE_APP_ID,
  }
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
  storage = getStorage(app)
  googleProvider = new GoogleAuthProvider()
  enableIndexedDbPersistence(db).catch(() => {
    // Persistence not available — ignore
  })
}

export const isFirebaseEnabled = (): boolean => !!app
export { auth, db, storage, googleProvider }

// Auth helpers — when Firebase is disabled, no-op or reject so UI works in mock mode
export const loginWithEmail = (email: string, password: string) => {
  if (!auth) return Promise.reject(new Error('وضع المعاينة: لا يوجد اتصال بـ Firebase'))
  return signInWithEmailAndPassword(auth, email, password)
}

export const registerWithEmail = (email: string, password: string) => {
  if (!auth) return Promise.reject(new Error('وضع المعاينة: لا يوجد اتصال بـ Firebase'))
  return createUserWithEmailAndPassword(auth, email, password)
}

export const loginWithGoogle = () => {
  if (!auth || !googleProvider) return Promise.reject(new Error('وضع المعاينة: لا يوجد اتصال بـ Firebase'))
  return signInWithPopup(auth, googleProvider as unknown as AuthProvider)
}

export const logout = () => {
  if (!auth) return Promise.resolve()
  return signOut(auth)
}

export const onAuthChange = (callback: (user: User | null) => void) => {
  if (!auth) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}
