import { createContext, useContext, useEffect, useState } from 'react'
import { collection, doc, getDoc, onSnapshot, orderBy, query, addDoc, updateDoc, deleteDoc, setDoc, writeBatch, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuth } from './AuthContext'
import { useToast } from '../components/Toast'
const D = createContext()
export const useData = () => useContext(D)
const DEFAULT_CATS = ['อาหาร', 'ค่าเดินทาง', 'ช้อปปิ้ง', 'ค่าเล่าเรียน', 'เงินออม', 'อื่น ๆ']

export function DataProvider({ children }) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [tx, setTx] = useState([])
  const [cats, setCats] = useState([])
  const [budgets, setBudgets] = useState({})
  const [loading, setLoading] = useState(true)
  const base = `users/${user.uid}`

  useEffect(() => {
    const err = e => toast('โหลดข้อมูลไม่สำเร็จ: ' + e.message, 'error')
    ;(async () => {
      try {
        const uref = doc(db, 'users', user.uid)
        if (!(await getDoc(uref)).exists()) {
          const b = writeBatch(db)
          b.set(uref, { seeded: true, createdAt: serverTimestamp() })
          DEFAULT_CATS.forEach((name, i) => b.set(doc(collection(db, base, 'categories')), { name, isSaving: name === 'เงินออม', order: i }))
          await b.commit()
        }
      } catch (e) { err(e) }
    })()
    const u1 = onSnapshot(query(collection(db, base, 'transactions'), orderBy('date', 'desc')), s => { setTx(s.docs.map(d => ({ id: d.id, ...d.data() }))); setLoading(false) }, err)
    const u2 = onSnapshot(collection(db, base, 'categories'), s => setCats(s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order ?? 99) - (b.order ?? 99))), err)
    const u3 = onSnapshot(collection(db, base, 'budgets'), s => setBudgets(Object.fromEntries(s.docs.map(d => [d.id, d.data().amount]))), err)
    return () => { u1(); u2(); u3() }
  }, [user.uid])

  const clean = f => ({ date: f.date, type: f.type, amount: Number(f.amount), note: f.note.trim(), categoryId: f.type === 'expense' ? f.categoryId : null })
  const api = {
    tx, cats, budgets, loading,
    addTx: f => addDoc(collection(db, base, 'transactions'), { ...clean(f), createdAt: serverTimestamp() }),
    updateTx: (id, f) => updateDoc(doc(db, base, 'transactions', id), clean(f)),
    delTx: id => deleteDoc(doc(db, base, 'transactions', id)),
    addCat: name => addDoc(collection(db, base, 'categories'), { name, isSaving: false, order: Date.now() }),
    renameCat: (id, name) => updateDoc(doc(db, base, 'categories', id), { name }),
    delCat: async id => {
      if (tx.some(t => t.categoryId === id)) throw new Error('หมวดหมู่นี้มีรายการใช้งานอยู่ ลบไม่ได้')
      await deleteDoc(doc(db, base, 'categories', id))
    },
    setBudget: (month, catId, amount) => setDoc(doc(db, base, 'budgets', `${month}_${catId}`), { month, categoryId: catId, amount: Number(amount) }),
  }
  return <D.Provider value={api}>{children}</D.Provider>
}
