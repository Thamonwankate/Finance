import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useToast } from '../components/Toast'
import { fmt, sum, thMonth, today } from '../services/utils'
function Item({ c, month, spent, amount }) {
  const { setBudget } = useData()
  const { toast } = useToast()
  const [v, setV] = useState(amount ?? '')
  const [busy, setBusy] = useState(false)
  const pct = amount > 0 ? (spent / amount) * 100 : 0
  const save = async () => {
    if (busy) return
    if (v === '' || Number(v) < 0) return toast('กรุณากรอกงบประมาณ (ตั้งแต่ 0 ขึ้นไป)', 'error')
    setBusy(true)
    try { await setBudget(month, c.id, v); toast('บันทึกงบประมาณแล้ว') } catch (e) { toast('บันทึกไม่สำเร็จ: ' + e.message, 'error') } finally { setBusy(false) }
  }
  return (
    <div className="card space-y-2">
      <div className="flex justify-between"><b>{c.name}</b>{amount > 0 && <span className="text-sm">{pct.toFixed(0)}%</span>}</div>
      <div className="flex gap-2"><input type="number" min="0" className="inp" placeholder="งบประมาณ (฿/เดือน)" value={v} onChange={e => setV(e.target.value)} /><button className="btn" disabled={busy} onClick={save}>บันทึก</button></div>
      {amount > 0 && <>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full ${pct > 100 ? 'bg-red-500' : pct >= 80 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: Math.min(pct, 100) + '%' }} /></div>
        <div className="text-sm text-slate-600">ใช้ไป {fmt(spent)} / งบ {fmt(amount)} · เหลือ {fmt(amount - spent)}</div>
        {pct > 100 && <div className="text-sm text-red-600">⚠ เกินงบ {fmt(spent - amount)}</div>}
        {pct >= 80 && pct <= 100 && <div className="text-sm text-amber-600">⚠ ใกล้เต็มงบแล้ว</div>}
      </>}
    </div>
  )
}
export default function Budget() {
  const { tx, cats, budgets } = useData()
  const [month, setMonth] = useState(today().slice(0, 7))
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">งบประมาณ</h1>
      <input type="month" className="inp max-w-xs" value={month} onChange={e => e.target.value && setMonth(e.target.value)} />
      <p className="text-slate-500 text-sm">งบประมาณของ{thMonth(month)}</p>
      <div className="grid md:grid-cols-2 gap-3">
        {cats.map(c => <Item key={c.id + month + (budgets[`${month}_${c.id}`] ?? '')} c={c} month={month} amount={budgets[`${month}_${c.id}`]}
          spent={sum(tx.filter(x => x.type === 'expense' && x.categoryId === c.id && x.date.startsWith(month)), x => x.amount)} />)}
      </div>
    </div>
  )
}
