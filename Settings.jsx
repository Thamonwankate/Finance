import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useToast } from '../components/Toast'
export default function Settings() {
  const { user } = useAuth()
  const { cats, addCat, renameCat, delCat } = useData()
  const { toast } = useToast()
  const [name, setName] = useState('')
  const [edit, setEdit] = useState({})
  const run = async (fn, ok) => { try { await fn(); toast(ok) } catch (e) { toast(e.message, 'error') } }
  return (
    <div className="space-y-4 max-w-lg">
      <h1 className="text-2xl font-bold">ตั้งค่า</h1>
      <div className="card">บัญชี: <b>{user.email}</b></div>
      <div className="card space-y-3">
        <h2 className="font-medium">หมวดหมู่รายจ่าย</h2>
        {cats.map(c => (
          <div key={c.id} className="flex gap-2">
            <input className="inp" value={edit[c.id] ?? c.name} onChange={e => setEdit({ ...edit, [c.id]: e.target.value })} />
            <button className="btn2" onClick={() => { const n = (edit[c.id] ?? c.name).trim(); if (!n) return toast('ชื่อหมวดหมู่ว่างไม่ได้', 'error'); run(() => renameCat(c.id, n), 'แก้ไขแล้ว') }}>บันทึก</button>
            <button className="btn2 !text-red-600" onClick={() => window.confirm(`ลบหมวดหมู่ “${c.name}” ?`) && run(() => delCat(c.id), 'ลบแล้ว')}>ลบ</button>
          </div>
        ))}
        <form className="flex gap-2" onSubmit={e => { e.preventDefault(); const n = name.trim(); if (!n) return; run(() => addCat(n), 'เพิ่มหมวดหมู่แล้ว'); setName('') }}>
          <input className="inp" placeholder="ชื่อหมวดหมู่ใหม่" value={name} onChange={e => setName(e.target.value)} /><button className="btn">เพิ่ม</button>
        </form>
      </div>
    </div>
  )
}
