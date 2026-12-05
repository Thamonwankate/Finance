import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useToast } from '../components/Toast'
import { today } from '../services/utils'
export default function TxForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const { tx, cats, loading, addTx, updateTx } = useData()
  const { toast } = useToast()
  const old = id && tx.find(t => t.id === id)
  const [f, setF] = useState({ date: today(), type: 'expense', amount: '', note: '', categoryId: '' })
  const [busy, setBusy] = useState(false)
  useEffect(() => { if (old) setF({ date: old.date, type: old.type, amount: String(old.amount), note: old.note || '', categoryId: old.categoryId || '' }) }, [old?.id])
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    if (busy) return
    if (!(Number(f.amount) > 0)) return toast('จำนวนเงินต้องมากกว่า 0', 'error')
    if (!f.date) return toast('กรุณาเลือกวันที่', 'error')
    if (f.type === 'expense' && !f.categoryId) return toast('กรุณาเลือกหมวดหมู่รายจ่าย', 'error')
    setBusy(true)
    try {
      id ? await updateTx(id, f) : await addTx(f)
      toast('บันทึกสำเร็จ')
      nav('/history')
    } catch (err) { toast('บันทึกไม่สำเร็จ: ' + err.message, 'error'); setBusy(false) }
  }
  if (id && !old) return <p className="text-slate-500">{loading ? 'กำลังโหลดรายการ...' : 'ไม่พบรายการนี้'}</p>
  return (
    <form onSubmit={submit} className="card max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">{id ? 'แก้ไขรายการ' : 'เพิ่มรายการ'}</h1>
      <div className="grid grid-cols-2 gap-2">
        {[['expense', 'รายจ่าย'], ['income', 'รายรับ']].map(([v, l]) => <button type="button" key={v} onClick={() => setF({ ...f, type: v })} className={`py-2 rounded-xl border ${f.type === v ? (v === 'income' ? 'bg-emerald-600 text-white' : 'bg-red-500 text-white') : 'bg-white'}`}>{l}</button>)}
      </div>
      <label className="block text-sm">วันที่<input type="date" className="inp mt-1" value={f.date} onChange={set('date')} required /></label>
      <label className="block text-sm">จำนวนเงิน (฿)<input type="number" inputMode="decimal" step="0.01" min="0.01" className="inp mt-1" value={f.amount} onChange={set('amount')} required /></label>
      {f.type === 'expense' && <label className="block text-sm">หมวดหมู่<select className="inp mt-1" value={f.categoryId} onChange={set('categoryId')}><option value="">-- เลือกหมวดหมู่ --</option>{cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
      <label className="block text-sm">รายละเอียด<input className="inp mt-1" maxLength={200} value={f.note} onChange={set('note')} /></label>
      <div className="flex gap-2"><button className="btn" disabled={busy}>{busy ? 'กำลังบันทึก...' : 'บันทึก'}</button><button type="button" className="btn2" onClick={() => nav(-1)}>ยกเลิก</button></div>
    </form>
  )
}
