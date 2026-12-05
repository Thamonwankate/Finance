import { createContext, useContext, useState, useCallback } from 'react'
const T = createContext()
export const useToast = () => useContext(T)
export function ToastProvider({ children }) {
  const [list, setList] = useState([])
  const toast = useCallback((msg, kind = 'ok') => {
    const id = Math.random()
    setList(l => [...l, { id, msg, kind }])
    setTimeout(() => setList(l => l.filter(x => x.id !== id)), 3500)
  }, [])
  return (
    <T.Provider value={{ toast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {list.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded-xl shadow-lg text-white ${t.kind === 'error' ? 'bg-red-600' : 'bg-emerald-600'}`}>{t.msg}</div>
        ))}
      </div>
    </T.Provider>
  )
}
