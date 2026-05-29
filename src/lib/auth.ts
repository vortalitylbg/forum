import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInAnonymously,
  updateProfile,
  User,
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'
import type { KryvoxUser } from '@/types'

export async function loginWithEmail(email: string, password: string) {
  const result = await signInWithEmailAndPassword(auth, email, password)
  await ensureUserDoc(result.user)
  return result.user
}

export async function registerWithEmail(email: string, password: string, displayName: string) {
  const result = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(result.user, { displayName })
  await createUserDoc(result.user, displayName)
  return result.user
}

export async function loginAnonymously() {
  const result = await signInAnonymously(auth)
  await ensureUserDoc(result.user)
  return result.user
}

export async function logout() {
  await signOut(auth)
}

async function ensureUserDoc(user: User) {
  const docRef = doc(db, 'users', user.uid)
  const snap = await getDoc(docRef)
  if (!snap.exists()) {
    await createUserDoc(user, user.displayName || `Anonyme_${user.uid.slice(0, 6)}`)
  }
}

async function createUserDoc(user: User, displayName: string) {
  const userData: KryvoxUser = {
    id: user.uid,
    displayName,
    email: user.email,
    photoURL: user.photoURL,
    bio: '',
    createdAt: Date.now(),
    reputation: {},
    isAnonymous: user.isAnonymous,
    badgeCount: 0,
  }
  await setDoc(doc(db, 'users', user.uid), userData)
}

export function getUserData(uid: string): Promise<KryvoxUser | null> {
  return getDoc(doc(db, 'users', uid)).then(s => s.exists() ? (s.data() as KryvoxUser) : null)
}
