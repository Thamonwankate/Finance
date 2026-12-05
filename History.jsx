import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useToast } from '../components/Toast'
import { Row } from './Dashboard'
export default function History() {
  const { tx, cats, delTx } = useData()
  const { toast } = useToast()
  const [q, setQ] = useState(''), [type, setType] = useState(''), [cat, setCat] = useState(''), [from, setFrom] = useState(''), [to, setTo] = useState('')
  const [del, setDel] = useState(null), [busy, setBusy] = useState(false)
  const catName = id => cats.find(c => c.id === id)?.name || 'ไม่ระบุ'
  const list = tx.filter(x => (!q || (x.note || '').toLowerCase().includes(q.toLowerCase())) && (!type || x.type === type) && (!cat || x.categoryId === cat) && (!from || x.date >= from) && (!to || x.date <= to))
  const confirmDel = async () => {
    if (busy) return
    setBusy(true)
    try { await delTx(del.id); toast('ลบรายการแล้ว'); setDel(null) } catch (e) { toast('ลบไม่สำเร็จ: ' + e.message, 'error') } finally { setBusy(false) }
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประวัติรายการ</h1>
      <div className="card grid grid-cols-2 md:grid-cols-5 gap-2">
        <input className="inp col-span-2 md:col-span-1" placeholder="ค้นหารายละเอียด" value={q} onChange={e => setQ(e.target.value)} />
        <select className="inp" value={type} onChange={e => setType(e.target.value)}><option value="">ทุกประเภท</option><option value="income">รายรับ</option><option value="expense">รายจ่าย</option></select>
        <select className="inp" value={cat} onChange={e => setCat(e.target.value)}><option value="">ทุกหมวดหมู่</option>{cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <input type="date" className="inp" value={from} onChange={e => setFrom(e.target.value)} aria-label="ตั้งแต่วันที่" />
        <input type="date" className="inp" value={to} onChange={e => setTo(e.target.value)} aria-label="ถึงวันที่" />
      </div>
      <div className="card">
        {list.length === 0 && <p className="text-slate-400">ไม่พบรายการ <Link to="/add" className="text-emerald-700">เพิ่มรายการ</Link></p>}
        {list.map(x => <Row key={x.id} x={x} catName={catName}>
          <Link to={`/add/${x.id}`} aria-label="แก้ไข" className="text-slate-500"><Pencil size={16} /></Link>
          <button onClick={() => setDel(x)} aria-label="ลบ" className="text-red-500"><Trash2 size={16} /></button>
        </Row>)}
      </div>
      {del && <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"><div className="card max-w-sm w-full space-y-4"><p>ต้องการลบรายการ “{del.note || 'ไม่มีรายละเอียด'}” ใช่หรือไม่?</p><div className="flex gap-2 justify-end"><button className="btn2" onClick={() => setDel(null)}>ยกเลิก</button><button className="btn !bg-red-600" disabled={busy} onClick={confirmDel}>ลบ</button></div></div></div>}
    </div>
  )
}
