import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../services/firebase'
const C = createContext()
export const useAuth = () => useContext(C)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  useEffect(() => onAuthStateChanged(auth, u => { setUser(u); setReady(true) }), [])
  const v = {
    user, ready,
    login: (e, p) => signInWithEmailAndPassword(auth, e, p),
    register: (e, p) => createUserWithEmailAndPassword(auth, e, p),
    reset: e => sendPasswordResetEmail(auth, e),
    logout: () => signOut(auth),
  }
  return <C.Provider value={v}>{children}</C.Provider>
}
